/**
 * Chat / Messaging API — SSE-based real-time conversations
 * Docs: https://kkooapp-backend-fiber/docs/INTEGRATION.md#17-chat
 */
import client from './client'
import { resolveApiBaseUrl } from '@/utils/apiBaseUrl'
import type { Conversation, Message } from '../types/chat'

export interface ChatStreamController {
  close: () => void
}

export type CreateConversationPayload =
  | {
      context_type: string
      context_id: number
      initial_message?: string
    }
  | {
      other_user_id: number
      initial_message?: string
    }

type RawConversation = Partial<Conversation> & Record<string, unknown>
type RawMessage = Partial<Message> & Record<string, unknown>

function normalizeConversation(raw: RawConversation): Conversation {
  const contextType = typeof raw.context_type === 'string' ? raw.context_type : undefined
  const contextId = typeof raw.context_id === 'number' ? raw.context_id : undefined
  const rawTitle = typeof raw.title === 'string' ? raw.title.trim() : ''
  const explicitName =
    typeof raw.other_user_display_name === 'string' ? raw.other_user_display_name.trim() : ''

  let displayName = explicitName
  if (!displayName) {
    if (contextType === 'support') {
      displayName = 'KkooApp Support'
    } else if (rawTitle) {
      displayName = rawTitle
    } else if (contextType && contextId) {
      displayName = `${contextType} #${contextId}`
    } else {
      displayName = 'Chat'
    }
  }

  return {
    id: Number(raw.id ?? 0),
    uuid: typeof raw.uuid === 'string' ? raw.uuid : undefined,
    context_type: contextType,
    context_id: contextId,
    title: rawTitle || displayName,
    participant_roles: Array.isArray(raw.participant_roles)
      ? raw.participant_roles.map((r) => String(r))
      : undefined,
    user_id: Number(raw.user_id ?? 0),
    other_user_id: Number(raw.other_user_id ?? 0),
    other_user_display_name: displayName,
    other_user_avatar: typeof raw.other_user_avatar === 'string' ? raw.other_user_avatar : undefined,
    last_message: typeof raw.last_message === 'string' ? raw.last_message : undefined,
    last_message_at: typeof raw.last_message_at === 'string' ? raw.last_message_at : undefined,
    unread_count: Number(raw.unread_count ?? 0),
    is_archived: Boolean(raw.is_archived ?? false),
    created_at: typeof raw.created_at === 'string' ? raw.created_at : '',
    updated_at: typeof raw.updated_at === 'string' ? raw.updated_at : '',
  }
}

function normalizeMessage(raw: RawMessage): Message {
  const body =
    typeof raw.body === 'string'
      ? raw.body
      : typeof raw.text === 'string'
        ? raw.text
        : ''
  const senderId = Number(raw.sender_user_id ?? raw.sender_id ?? 0)
  return {
    id: Number(raw.id ?? 0),
    conversation_id: Number(raw.conversation_id ?? 0),
    sender_id: senderId,
    sender_user_id: senderId,
    text: body,
    body,
    message_type: typeof raw.message_type === 'string' ? raw.message_type : 'text',
    client_message_id:
      typeof raw.client_message_id === 'string' ? raw.client_message_id : undefined,
    is_read: Boolean(raw.is_read ?? false),
    read_at: typeof raw.read_at === 'string' ? raw.read_at : undefined,
    created_at: typeof raw.created_at === 'string' ? raw.created_at : '',
    updated_at: typeof raw.updated_at === 'string' ? raw.updated_at : '',
  }
}

export async function createConversation(
  data: CreateConversationPayload,
): Promise<Conversation> {
  return client
    .post<RawConversation>('/chat/conversations/', data)
    .then((r) => normalizeConversation(r.data))
}

/**
 * Open or resume the current user's live KkooApp Support conversation.
 */
export async function openSupportConversation(currentUserId: number): Promise<Conversation> {
  return createConversation({
    context_type: 'support',
    context_id: currentUserId,
  })
}

export async function listConversations(params?: {
  page?: number
  page_size?: number
  filter?: 'unread' | 'all'
}): Promise<{ results: Conversation[]; total: number }> {
  return client
    .get<{ results?: RawConversation[]; total?: number }>('/chat/conversations/', { params })
    .then((r) => {
      const results = (r.data?.results ?? []).map(normalizeConversation)
      return {
        results,
        total: typeof r.data?.total === 'number' ? r.data.total : results.length,
      }
    })
}

export async function getConversation(conversationId: number): Promise<Conversation> {
  return client
    .get<RawConversation>(`/chat/conversations/${conversationId}/`)
    .then((r) => normalizeConversation(r.data))
}

export async function listMessages(
  conversationId: number,
  params?: { page?: number; page_size?: number; limit?: number; after_id?: number },
): Promise<{ results: Message[]; total: number }> {
  const queryParams = {
    ...params,
    ...(params?.page_size && !params?.limit ? { limit: params.page_size } : {}),
  }
  return client
    .get<{ results?: RawMessage[]; total?: number }>(
      `/chat/conversations/${conversationId}/messages/`,
      { params: queryParams },
    )
    .then((r) => {
      const results = (r.data?.results ?? []).map(normalizeMessage)
      // Fiber returns messages newest-first (id DESC); sort chronologically for chat timelines.
      results.sort((a, b) => a.id - b.id)
      return {
        results,
        total: typeof r.data?.total === 'number' ? r.data.total : results.length,
      }
    })
}

export async function sendMessage(data: {
  conversation_id: number
  text?: string
  body?: string
  client_message_id?: string
}): Promise<Message> {
  const body = (data.body ?? data.text ?? '').trim()
  const payload: { body: string; client_message_id?: string } = { body }
  if (data.client_message_id) {
    payload.client_message_id = data.client_message_id
  }
  return client
    .post<RawMessage>(`/chat/conversations/${data.conversation_id}/messages/`, payload)
    .then((r) => normalizeMessage(r.data))
}

export async function markConversationRead(conversationId: number): Promise<{
  message: string
}> {
  return client
    .post(`/chat/conversations/${conversationId}/read/`, {})
    .then((r) => r.data)
}

/**
 * Header-authenticated SSE stream for live messages in a conversation.
 */
export function openChatStream(
  conversationId: number,
  accessToken: string,
  handlers: {
    onMessage: (message: Message) => void
    onError?: (error: unknown) => void
    onOpen?: () => void
  },
): ChatStreamController {
  const baseURL = resolveApiBaseUrl()
  const url = `${baseURL}/chat/conversations/${conversationId}/stream/`
  const controller = new AbortController()
  const decoder = new TextDecoder()
  let closed = false

  void (async () => {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'text/event-stream',
          Authorization: `Bearer ${accessToken}`,
        },
        cache: 'no-store',
        signal: controller.signal,
      })

      if (!response.ok || !response.body) {
        throw new Error(`Stream request failed with status ${response.status}`)
      }

      handlers.onOpen?.()

      const reader = response.body.getReader()
      let buffer = ''

      while (!closed) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const events = buffer.split('\n\n')
        buffer = events.pop() ?? ''

        for (const rawEvent of events) {
          const payload = rawEvent
            .split('\n')
            .filter((line) => line.startsWith('data:'))
            .map((line) => line.replace(/^data:\s?/, ''))
            .join('\n')

          if (!payload) continue
          handlers.onMessage(normalizeMessage(JSON.parse(payload) as RawMessage))
        }
      }

      if (!closed) {
        handlers.onError?.(new Error('Chat stream closed unexpectedly'))
      }
    } catch (error) {
      if (!closed) handlers.onError?.(error)
    }
  })()

  return {
    close() {
      closed = true
      controller.abort()
    },
  }
}
