import { watch, onMounted, onUnmounted } from 'vue'
import { i18n, type LocaleCode } from '@/i18n'

type Pair = { sw: string; fr: string }

const EXACT_PHRASES: Record<string, Pair> = {
  // Discover Group Packages & Ticket Bill Split
  'group packages': { sw: 'Vifurushi vya vikundi', fr: 'Packs de groupe' },
  'group packages · split bill': { sw: 'Vifurushi vya vikundi · Gawana bili', fr: 'Packs de groupe · Partage de facture' },
  'split bill available': { sw: 'Kugawana bili kunapatikana', fr: 'Partage de facture disponible' },
  'number of packages': { sw: 'Idadi ya vifurushi', fr: 'Nombre de packs' },
  'your full name': { sw: 'Jina lako kamili', fr: 'Votre nom complet' },
  'pay full bill': { sw: 'Lipa bili yote', fr: 'Payer la totalité' },
  'pay with mobile or card': { sw: 'Lipa kwa Simu au Kadi', fr: 'Payer par Mobile ou Carte' },
  'split bill with friends': { sw: 'Gawana bili na marafiki', fr: 'Partager avec des amis' },
  'equal split': { sw: 'Gawana sawa', fr: 'Partage égal' },
  'custom amounts': { sw: 'Kiasi maalum', fr: 'Montants personnalisés' },
  'people:': { sw: 'Watu:', fr: 'Personnes :' },
  'you (host)': { sw: 'Wewe (Mwenyeji)', fr: 'Vous (Organisateur)' },
  'phone (optional)': { sw: 'Simu (hiari)', fr: 'Téléphone (optionnel)' },
  '+ add friend': { sw: '+ Ongeza rafiki', fr: '+ Ajouter un ami' },
  'matches total ✓': { sw: 'Inalingana na jumla ✓', fr: 'Correspond au total ✓' },
  'my split ticket bills': { sw: 'Bili Zangu za Kugawana Tiketi', fr: 'Mes factures de billets partagées' },
  'open split tracker →': { sw: 'Fungua ufuatiliaji wa bili →', fr: 'Ouvrir le suivi du partage →' },
  'copy invite link': { sw: 'Nakili kiungo cha mwaliko', fr: 'Copier le lien d’invitation' },
  'share on whatsapp': { sw: 'Shiriki WhatsApp', fr: 'Partager sur WhatsApp' },
  'refresh': { sw: 'Onyesha upya', fr: 'Actualiser' },
  'close': { sw: 'Funga', fr: 'Fermer' },
  'all shares paid!': { sw: 'Sehemu zote zimelipwa!', fr: 'Toutes les parts sont payées !' },
  'official gate ticket code:': { sw: 'Msimbo rasmi wa tiketi mlangoni:', fr: 'Code officiel du billet d’entrée :' },
  'host': { sw: 'Mwenyeji', fr: 'Organisateur' },
  'you': { sw: 'Wewe', fr: 'Vous' },
  'open friend slot': { sw: 'Nafasi wazi ya rafiki', fr: 'Place libre pour un ami' },
  'paid ✓': { sw: 'Imelipwa ✓', fr: 'Payé ✓' },
  'pay my share': { sw: 'Lipa sehemu yangu', fr: 'Payer ma part' },
  'pay share': { sw: 'Lipa sehemu', fr: 'Payer la part' },
  'opening…': { sw: 'Inafungua…', fr: 'Ouverture…' },
  'claiming…': { sw: 'Inachukua…', fr: 'Réclamation…' },
  'claim & pay': { sw: 'Chukua na lipa', fr: 'Réclamer et payer' },
  'pending': { sw: 'Inasubiri', fr: 'En attente' },
  'event tickets': { sw: 'Tiketi za Matukio', fr: 'Billets d’événements' },

  // Courier / Riders page
  'sending a package instead?': { sw: 'Unatuma kifurushi badala yake?', fr: 'Vous envoyez plutôt un colis ?' },
  'send a parcel': { sw: 'Tuma kifurushi', fr: 'Envoyer un colis' },
  'shop for me': { sw: 'Ninunulie', fr: 'Achetez pour moi' },
  'kkooapp riders · dar es salaam': { sw: 'Madereva wa KkooApp · Dar es Salaam', fr: 'Livreurs KkooApp · Dar es Salaam' },
  'earn more on every trip — on your bike or ours.': {
    sw: 'Pata kipato zaidi kwa kila safari — kwa chombo chako au chetu.',
    fr: 'Gagnez plus à chaque trajet — avec votre véhicule ou le nôtre.',
  },
  'apply on whatsapp': { sw: 'Omba kupitia WhatsApp', fr: 'Postuler sur WhatsApp' },
  'get riders app': { sw: 'Pakua App ya Madereva', fr: 'Télécharger l’app Livreurs' },
  'two clear ways to earn': { sw: 'Njia Mbili Wazi za Kupata Kipato', fr: 'Deux options claires pour gagner' },
  'drive your own vehicle or deliver on dedicated routes.': {
    sw: 'Endesha chombo chako au fanya uwasilishaji kwenye njia maalum.',
    fr: 'Conduisez votre véhicule ou livrez sur des tournées dédiées.',
  },
  'track 01 · own vehicle': { sw: 'Njia 01 · Chombo Chako', fr: 'Option 01 · Votre véhicule' },
  'independent riders': { sw: 'Madereva Huru', fr: 'Livreurs indépendants' },
  'track 02 · steady daily routes': { sw: 'Njia 02 · Njia za Kila Siku', fr: 'Option 02 · Tournées régulières' },
  'dedicated delivery partners': { sw: 'Washirika Maalum wa Uwasilishaji', fr: 'Partenaires de livraison dédiés' },
  'onboarding & road safety': { sw: 'Usajili na Usalama Barabarani', fr: 'Inscription & sécurité routière' },
  'what you need to get verified and stay protected on every shift.': {
    sw: 'Unachohitaji ili kuthibitishwa na kulindwa kwenye kila zamu.',
    fr: 'Ce dont vous avez besoin pour être vérifié et protégé à chaque trajet.',
  },
  'get verified in dar es salaam and take your first trip this week.': {
    sw: 'Thibitishwa Dar es Salaam na anza safari yako ya kwanza wiki hii.',
    fr: 'Faites-vous vérifier à Dar es Salaam et démarrez cette semaine.',
  },

  // Merchant page
  'for dar es salaam shops, restaurants & grocers': {
    sw: 'Kwa Maduka, Migahawa na Masoko ya Dar es Salaam',
    fr: 'Pour les boutiques, restaurants et épiceries de Dar es Salaam',
  },
  '0% commission on your yourshop.kkooapp.co.tz store for 90 days.': {
    sw: 'Kamisheni 0% kwenye duka lako la yourshop.kkooapp.co.tz kwa siku 90.',
    fr: '0 % de commission sur votre boutique yourshop.kkooapp.co.tz pendant 90 jours.',
  },
  'launch free store': { sw: 'Fungua Duka Bure', fr: 'Ouvrir ma boutique gratuite' },
  'chat on whatsapp': { sw: 'Zungumza WhatsApp', fr: 'Discuter sur WhatsApp' },
  'already selling? sign in': { sw: 'Tayari unauza? Ingia', fr: 'Déjà vendeur ? Connexion' },
  'transparent dar es salaam economics': { sw: 'Gharama Wazi za Dar es Salaam', fr: 'Tarifs transparents à Dar es Salaam' },
  'see what you keep every month in tzs.': { sw: 'Ona kiasi unachobaki nacho kila mwezi kwa TZS.', fr: 'Calculez vos revenus nets mensuels en TZS.' },
  'built for every dar business': { sw: 'Imeundwa kwa Kila Biashara Dar', fr: 'Conçu pour chaque commerce' },
  'one dashboard for online orders and walk-in sales.': {
    sw: 'Dashibodi moja kwa maagizo ya mtandaoni na mauzo ya dukani.',
    fr: 'Un seul tableau de bord pour les commandes en ligne et en boutique.',
  },
  'everything included': { sw: 'Kila Kitu Kimejumuishwa', fr: 'Tout est inclus' },
  'no monthly software fees. just tools that move stock.': {
    sw: 'Hakuna ada za programu za kila mwezi. Zana za kuongeza mauzo tu.',
    fr: 'Aucun abonnement mensuel. Uniquement des outils pour vendre plus.',
  },
  'go live today': { sw: 'Anza Leo', fr: 'Lancez-vous aujourd’hui' },
  'from instagram dms to verified selcom orders in 4 steps.': {
    sw: 'Kutoka ujumbe wa Instagram hadi maagizo yaliyolipiwa Selcom kwa hatua 4.',
    fr: 'Des messages Instagram aux commandes vérifiées Selcom en 4 étapes.',
  },
  'questions answered': { sw: 'Maswali Yanayoulizwa', fr: 'Questions fréquentes' },
  'straight answers before you open your store.': { sw: 'Majibu ya wazi kabla hujafungua duka lako.', fr: 'Des réponses claires avant de démarrer.' },
  'claim your free yourshop.kkooapp.co.tz link today.': {
    sw: 'Chukua kiungo chako cha bure cha yourshop.kkooapp.co.tz leo.',
    fr: 'Réservez votre lien gratuit yourshop.kkooapp.co.tz dès aujourd’hui.',
  },

  // Coverage page
  'coverage & expansion · tanzania & east africa': {
    sw: 'Maeneo Tunayohudumia · Tanzania na Afrika Mashariki',
    fr: 'Couverture & expansion · Tanzanie & Afrique de l’Est',
  },
  'built dense in dar es salaam first — expanding city by city.': {
    sw: 'Tumeanza kwa nguvu Dar es Salaam — tukipanuka mji kwa mji.',
    fr: 'Implanté d’abord à Dar es Salaam — en expansion ville par ville.',
  },
  'dar es salaam live zones': { sw: 'Maeneo Yanayofanya Kazi Dar es Salaam', fr: 'Zones actives à Dar es Salaam' },
  'check if your neighborhood is covered right now.': { sw: 'Angalia kama mtaa wako unahudumiwa sasa hivi.', fr: 'Vérifiez si votre quartier est déjà couvert.' },
  'expansion roadmap': { sw: 'Mpango wa Upanuzi', fr: 'Feuille de route d’expansion' },
  'honest rollout across tanzania & east africa.': { sw: 'Upanuzi wa kweli kote Tanzania na Afrika Mashariki.', fr: 'Déploiement progressif en Tanzanie et en Afrique de l’Est.' },
  'request your neighborhood or city next.': { sw: 'Omba mtaa au mji wako ufuatie.', fr: 'Demandez votre quartier ou ville ensuite.' },
  'you are on the kkooapp launch list.': { sw: 'Umeingizwa kwenye orodha ya uzinduzi ya KkooApp.', fr: 'Vous êtes sur la liste de lancement KkooApp.' },

  // Safety page
  'trust & safety · dar es salaam': { sw: 'Uaminifu na Usalama · Dar es Salaam', fr: 'Confiance & sécurité · Dar es Salaam' },
  'safety built into every order, ride, and message.': {
    sw: 'Usalama umejengwa kwenye kila oda, safari na ujumbe.',
    fr: 'La sécurité intégrée à chaque commande, trajet et message.',
  },
  'how kkooapp protects everyone': { sw: 'Jinsi KkooApp Inavyolinda Kila Mtu', fr: 'Comment KkooApp protège chacun' },
  'six safety standards across shopping, delivery, and rides.': {
    sw: 'Viwango sita vya usalama kwenye ununuzi, uwasilishaji na safari.',
    fr: 'Six normes de sécurité pour les achats, livraisons et trajets.',
  },
  'need urgent help or want to report abuse?': {
    sw: 'Unahitaji msaada wa haraka au kuripoti tatizo?',
    fr: 'Besoin d’aide urgente ou signaler un abus ?',
  },

  // Share & Earn page
  'kkooapp share & earn': { sw: 'Shiriki na Pata Kipato · KkooApp', fr: 'Partagez & Gagnez · KkooApp' },
  'share products you love. get paid in mobile money.': {
    sw: 'Shiriki bidhaa unazozipenda. Lipwa kwa Pesa ya Simu.',
    fr: 'Partagez vos produits préférés. Soyez payé par Mobile Money.',
  },
  'monthly earnings calculator': { sw: 'Kikokotoo cha Mapato ya Mwezi', fr: 'Simulateur de revenus mensuels' },
  'see what consistent sharing pays every month.': {
    sw: 'Ona kiasi unachoweza kupata kila mwezi kwa kushiriki.',
    fr: 'Estimez vos gains mensuels en partageant régulièrement.',
  },
  'three ways to earn': { sw: 'Njia Tatu za Kupata Kipato', fr: 'Trois façons de gagner' },
  'turn everyday recommendations into real income.': {
    sw: 'Geuza mapendekezo yako ya kila siku kuwa kipato halisi.',
    fr: 'Transformez vos recommandations quotidiennes en revenus réels.',
  },
  'how tracking & payouts work': { sw: 'Jinsi Ufuatiliaji na Malipo Yanavyofanya Kazi', fr: 'Comment fonctionnent le suivi et les paiements' },
  'clear rules, verified tracking, zero hidden fees.': {
    sw: 'Sheria wazi, ufuatiliaji sahihi, hakuna makato yaliyofichwa.',
    fr: 'Règles claires, suivi vérifié, zéro frais cachés.',
  },
  'create your free kkooapp account and grab your first link.': {
    sw: 'Fungua akaunti yako ya bure ya KkooApp na chukua kiungo chako cha kwanza.',
    fr: 'Créez votre compte KkooApp gratuit et obtenez votre premier lien.',
  },

  // Account deleted banner
  'dismiss': { sw: 'Funga', fr: 'Fermer' },
}

type PatternRule = {
  re: RegExp
  sw: (...groups: string[]) => string
  fr: (...groups: string[]) => string
}

const PATTERN_RULES: PatternRule[] = [
  {
    re: /^Split Ticket Bill · (.+)$/i,
    sw: (c) => `Gawana Bili ya Tiketi · ${c}`,
    fr: (c) => `Partage de billets · ${c}`,
  },
  {
    re: /^Group of (\d+)$/i,
    sw: (n) => `Kikundi cha watu ${n}`,
    fr: (n) => `Groupe de ${n}`,
  },
  {
    re: /^· Group of (\d+)$/i,
    sw: (n) => `· Kikundi cha watu ${n}`,
    fr: (n) => `· Groupe de ${n}`,
  },
  {
    re: /^· Hosted by (.+)$/i,
    sw: (h) => `· Mwenyeji: ${h}`,
    fr: (h) => `· Organisé par ${h}`,
  },
  {
    re: /^(\d+) of (\d+) friends paid$/i,
    sw: (a, b) => `Marafiki ${a} kati ya ${b} wamelipa`,
    fr: (a, b) => `${a} amis sur ${b} ont payé`,
  },
  {
    re: /^(\d+)\/(\d+) paid$/i,
    sw: (a, b) => `${a}/${b} wamelipa`,
    fr: (a, b) => `${a}/${b} payés`,
  },
  {
    re: /^Group packages from (.+)$/i,
    sw: (p) => `Vifurushi vya vikundi kuanzia ${p}`,
    fr: (p) => `Packs de groupe dès ${p}`,
  },
  {
    re: /^(.+) \/ person$/i,
    sw: (p) => `${p} / mtu`,
    fr: (p) => `${p} / pers.`,
  },
  {
    re: /^Create split bill \((.+)\)$/i,
    sw: (p) => `Unda bili ya kugawana (${p})`,
    fr: (p) => `Créer le partage (${p})`,
  },
  {
    re: /^Remaining:\s*(.+)$/i,
    sw: (p) => `Baki: ${p}`,
    fr: (p) => `Reste : ${p}`,
  },
  {
    re: /^Friend (\d+)$/i,
    sw: (n) => `Rafiki ${n}`,
    fr: (n) => `Ami ${n}`,
  },
  {
    re: /^Includes (.+) gift card$/i,
    sw: (p) => `Inajumuisha kadi ya zawadi ya ${p}`,
    fr: (p) => `Inclut une carte cadeau de ${p}`,
  },
  {
    re: /^\+(\d+) points when you check in$/i,
    sw: (n) => `+Pointi ${n} utakapothibitisha mlangoni`,
    fr: (n) => `+${n} points à l’enregistrement`,
  },
]

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'KBD', 'TEXTAREA', 'NOSCRIPT', 'SVG'])
const originalTextMap = new WeakMap<Text, string>()
const lastAppliedTextMap = new WeakMap<Text, string>()
const originalAttrMap = new WeakMap<Element, Record<string, string>>()
const lastAppliedAttrMap = new WeakMap<Element, Record<string, string>>()

function translateString(raw: string, lang: LocaleCode): string {
  if (lang === 'en') return raw
  const match = raw.match(/^(\s*)([\s\S]*?)(\s*)$/)
  if (!match) return raw
  const [, lead, core, trail] = match
  if (!core || core.length > 260) return raw

  const exact = EXACT_PHRASES[core.toLowerCase()]
  if (exact) return `${lead}${exact[lang]}${trail}`

  for (const rule of PATTERN_RULES) {
    const m = core.match(rule.re)
    if (m) {
      const translated = lang === 'sw' ? rule.sw(...m.slice(1)) : rule.fr(...m.slice(1))
      return `${lead}${translated}${trail}`
    }
  }
  return raw
}

function isSkippedElement(el: Element | null): boolean {
  let cur: Element | null = el
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true
    if (cur.hasAttribute('data-no-translate') || cur.classList.contains('no-translate')) return true
    cur = cur.parentElement
  }
  return false
}

function processTextNode(node: Text, lang: LocaleCode): void {
  if (!node.parentElement || isSkippedElement(node.parentElement)) return
  const current = node.nodeValue ?? ''
  if (!current.trim()) return

  const lastApplied = lastAppliedTextMap.get(node)
  let source = originalTextMap.get(node)
  if (source === undefined || (lastApplied !== undefined && current !== lastApplied && current !== source)) {
    source = current
    originalTextMap.set(node, source)
  }

  const next = lang === 'en' ? source : translateString(source, lang)
  if (next !== current) {
    lastAppliedTextMap.set(node, next)
    node.nodeValue = next
  } else {
    lastAppliedTextMap.set(node, current)
  }
}

const TRANSLATABLE_ATTRS = ['placeholder', 'aria-label'] as const

function processElementAttrs(el: Element, lang: LocaleCode): void {
  if (isSkippedElement(el)) return
  let orig = originalAttrMap.get(el)
  let last = lastAppliedAttrMap.get(el)
  for (const attr of TRANSLATABLE_ATTRS) {
    if (!el.hasAttribute(attr)) continue
    const val = el.getAttribute(attr) ?? ''
    if (!val.trim()) continue
    if (!orig) {
      orig = {}
      originalAttrMap.set(el, orig)
    }
    if (!last) {
      last = {}
      lastAppliedAttrMap.set(el, last)
    }
    if (orig[attr] === undefined || (last[attr] !== undefined && val !== last[attr] && val !== orig[attr])) {
      orig[attr] = val
    }
    const next = lang === 'en' ? orig[attr] : translateString(orig[attr], lang)
    if (next !== val) {
      last[attr] = next
      el.setAttribute(attr, next)
    } else {
      last[attr] = val
    }
  }
}

function translateSubtree(root: Node, lang: LocaleCode): void {
  if (root.nodeType !== Node.ELEMENT_NODE) return
  const rootEl = root as Element
  if (isSkippedElement(rootEl)) return
  processElementAttrs(rootEl, lang)
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
  let cur: Node | null = walker.nextNode()
  while (cur) {
    if (cur.nodeType === Node.TEXT_NODE) {
      processTextNode(cur as Text, lang)
    } else if (cur.nodeType === Node.ELEMENT_NODE) {
      processElementAttrs(cur as Element, lang)
    }
    cur = walker.nextNode()
  }
}

function activeLang(): LocaleCode {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const loc = (i18n.global as any).locale
  const v = typeof loc === 'object' && loc && 'value' in loc ? String(loc.value) : String(loc ?? 'en')
  return v === 'sw' || v === 'fr' ? v : 'en'
}

export function useAutoPageTranslate(): void {
  let observer: MutationObserver | null = null
  let rafId: number | null = null
  let applying = false

  const applyAll = () => {
    if (typeof document === 'undefined' || !document.body) return
    applying = true
    try {
      const lang = activeLang()
      const root = document.getElementById('app') ?? document.body
      translateSubtree(root, lang)
    } finally {
      applying = false
    }
  }

  const scheduleApply = () => {
    if (rafId !== null) return
    rafId = window.requestAnimationFrame(() => {
      rafId = null
      applyAll()
    })
  }

  watch(
    () => activeLang(),
    () => {
      scheduleApply()
    },
  )

  onMounted(() => {
    applyAll()
    observer = new MutationObserver((mutations) => {
      if (applying) return
      if (activeLang() === 'en') return
      for (const m of mutations) {
        if ((m.type === 'childList' && m.addedNodes.length > 0) || m.type === 'characterData') {
          scheduleApply()
          break
        }
      }
    })
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    })
  })

  onUnmounted(() => {
    observer?.disconnect()
    observer = null
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
      rafId = null
    }
  })
}
