<template>
  <MarketingLayout>
    <!-- 1. Editorial Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="careers-hero-inner">
          <p class="lh-ed-kicker">
            <Icon icon="solar:case-round-bold" width="16" height="16" aria-hidden="true" />
            <span>{{ tx('eyebrow') }}</span>
          </p>
          <h1 class="lh-ed-h1">
            {{ tx('heroTitle') }}
            <span class="careers-hero-accent">{{ tx('heroAccent') }}</span>
          </h1>
          <p class="lh-ed-lead">{{ tx('heroLead') }}</p>
          <div class="lh-ed-assurance">
            <span class="lh-ed-assurance__item">
              <Icon icon="solar:buildings-bold" width="16" height="16" aria-hidden="true" />
              {{ companyLegal.officeAddress }}
            </span>
            <span class="lh-ed-assurance__item">
              <Icon icon="solar:bolt-bold" width="16" height="16" aria-hidden="true" />
              {{ isHustle ? 'Resume optional · Fast local review' : 'Commerce · EV Logistics · Engineering' }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Why Build at KkooApp (4th Floor, Togo Tower, Dar es Salaam) -->
    <section class="lh-ed-section careers-culture-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Why Build at KkooApp</p>
          <h2 class="lh-ed-h2">Building from 4th Floor, Togo Tower, Dar es Salaam.</h2>
          <p class="lh-ed-sub">
            We are solving everyday trust, electric delivery, and shop operations for real Tanzanian merchants, riders, and shoppers — not slide-deck demos.
          </p>
        </header>

        <div class="careers-culture-grid">
          <article v-for="pillar in culturePillars" :key="pillar.title" class="lh-ed-surface-card careers-culture-card">
            <span class="careers-culture-card__icon" aria-hidden="true">
              <Icon :icon="pillar.icon" width="22" height="22" />
            </span>
            <h3>{{ pillar.title }}</h3>
            <p>{{ pillar.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. Submitted State -->
    <section v-if="submitted" class="lh-ed-section careers-success-section">
      <div class="lh-ed-page">
        <div class="careers-success" role="status" aria-live="polite">
          <div class="careers-success__mark" aria-hidden="true">
            <Icon icon="solar:check-circle-bold" width="40" height="40" />
          </div>
          <p class="careers-success__eyebrow">{{ tx('successEyebrow') }}</p>
          <h2 class="careers-success__title">{{ tx('successTitle') }}</h2>
          <p class="careers-success__copy">{{ tx('successCopy') }}</p>
          <p v-if="submittedRole" class="careers-success__role">
            {{ tx('successRole', { role: submittedRole }) }}
          </p>
          <div class="careers-success__actions">
            <LhButton type="button" variant="primary" size="lg" with-well @click="browseMore">
              {{ tx('successBrowse') }}
            </LhButton>
            <LhButton as="router-link" :to="buyerRoutes.landing" variant="secondary" size="lg">
              {{ tx('successHome') }}
            </LhButton>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Open Roles / Hustles Directory & Application Form -->
    <template v-else>
      <section class="lh-ed-section careers-surface">
        <div class="lh-ed-page">
          <div class="careers-toolbar">
            <div class="careers-filters" role="tablist" aria-label="Filter by role type">
              <button
                v-for="type in employmentTypes"
                :key="type.id"
                type="button"
                role="tab"
                class="careers-filter"
                :class="{ 'careers-filter--active': activeType === type.id }"
                :aria-selected="activeType === type.id"
                @click="activeType = type.id; loadPostings()"
              >
                {{ type.label }}
              </button>
            </div>
            <p v-if="loading" class="careers-note mb-0">{{ tx('loading') }}</p>
            <p v-else-if="error" class="careers-note careers-note--error mb-0">{{ error }}</p>
            <p v-else class="careers-note mb-0">{{ tx('openRoles', { count: postings.length }) }}</p>
          </div>

          <div v-if="postings.length > 0" class="careers-grid">
            <article
              v-for="posting in postings"
              :key="posting.uuid || posting.id"
              class="careers-card"
              :class="{ 'careers-card--active': selectedPosting?.id === posting.id }"
              @click="selectPosting(posting)"
            >
              <div class="careers-card-top">
                <span v-if="posting.department" class="careers-tag">{{ posting.department }}</span>
                <span v-if="posting.employment_type" class="careers-tag careers-tag--soft">
                  {{ formatEmploymentType(posting.employment_type) }}
                </span>
              </div>
              <h3>{{ posting.title }}</h3>
              <p class="careers-card-meta">
                <span v-if="posting.location">
                  <Icon icon="solar:map-point-bold" width="15" height="15" aria-hidden="true" />
                  {{ posting.location }}
                </span>
              </p>
            </article>
          </div>

          <div v-else-if="!loading && !error" class="lh-ed-surface-card careers-empty-box">
            <Icon icon="solar:case-minimalistic-bold-duotone" width="34" height="34" aria-hidden="true" />
            <h3>{{ isHustle ? 'New Dar es Salaam gigs drop regularly' : 'No open salaried roles listed right now' }}</h3>
            <p>{{ tx('empty') }}</p>
            <p class="careers-empty-box__contact">
              Want to introduce yourself anyway? Email
              <a :href="`mailto:${companyLegal.supportEmail}`">{{ companyLegal.supportEmail }}</a>
              or start earning immediately via the programs below.
            </p>
          </div>
        </div>
      </section>

      <section v-if="selectedPosting" class="lh-ed-section careers-detail">
        <div class="lh-ed-page">
          <div class="careers-detail-grid">
            <div class="lh-ed-surface-card">
              <h2 class="careers-detail-title">{{ selectedPosting.title }}</h2>
              <p class="careers-detail-meta">
                <span v-if="selectedPosting.location">{{ selectedPosting.location }}</span>
                <span v-if="selectedPosting.employment_type">
                  · {{ formatEmploymentType(selectedPosting.employment_type) }}
                </span>
              </p>
              <div class="careers-detail-body" v-html="formatBody(selectedPosting.description)" />
              <div v-if="selectedPosting.requirements" class="careers-requirements">
                <h3>{{ tx('requirements') }}</h3>
                <div v-html="formatBody(selectedPosting.requirements)" />
              </div>
            </div>

            <aside class="careers-apply">
              <h3>{{ tx('applyTitle') }}</h3>
              <p class="careers-apply-copy">{{ tx('applyCopy') }}</p>
              <b-form class="lh-apply-form" @submit.prevent="submitApplication">
                <b-form-group :label="tx('form.name')">
                  <b-form-input v-model="form.name" required />
                </b-form-group>
                <b-form-group :label="tx('form.email')">
                  <b-form-input v-model="form.email" type="email" required />
                </b-form-group>
                <b-form-group :label="tx('form.phone')">
                  <b-form-input v-model="form.phone" type="tel" placeholder="+255 7XX XXX XXX" />
                </b-form-group>
                <b-form-group :label="tx('form.coverLetter')">
                  <b-form-textarea v-model="form.coverLetter" rows="4" />
                </b-form-group>
                <b-form-group :label="tx('form.resume')">
                  <b-form-file v-model="resumeFile" accept=".pdf,.doc,.docx,image/*" />
                  <small class="careers-resume-hint">
                    {{ isHustle ? 'Optional for Hustle gigs — attach if you have one.' : 'Optional, though a PDF or photo resume is encouraged.' }}
                  </small>
                </b-form-group>
                <p v-if="applyError" class="small text-danger">{{ applyError }}</p>
                <b-button type="submit" variant="primary" class="w-100" :disabled="applying">
                  {{ applying ? tx('form.submitting') : tx('form.submit') }}
                </b-button>
              </b-form>
            </aside>
          </div>
        </div>
      </section>
    </template>

    <!-- 5. Always-Open Earning Opportunities (prevents empty-state dead ends) -->
    <section class="lh-ed-section careers-earn-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band careers-earn-band">
          <header class="careers-earn-head">
            <p class="lh-ed-kicker lh-ed-kicker--on-dark">Start Earning Today</p>
            <h2 class="lh-ed-h2">Open opportunities across Dar es Salaam right now.</h2>
            <p class="lh-ed-sub">
              You do not have to wait for a corporate posting to earn TZS with KkooApp.
            </p>
          </header>

          <div class="careers-earn-grid">
            <RouterLink :to="buyerRoutes.courier" class="careers-earn-card">
              <span class="careers-earn-card__icon" aria-hidden="true">
                <Icon icon="solar:scooter-bold" width="24" height="24" />
              </span>
              <div class="careers-earn-card__body">
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">Own Vehicle or EV Fleet</span>
                <h3>Ride &amp; Deliver with KkooApp</h3>
                <p>
                  Bring your own Bodaboda, Bajaj, or Car — or apply to ride our owned EV bikes and scheduled EV tricycles across Dar es Salaam with reliable Mobile Money payouts.
                </p>
                <span class="careers-earn-card__cta">
                  Explore Rider Earnings
                  <Icon icon="solar:arrow-right-linear" width="16" height="16" aria-hidden="true" />
                </span>
              </div>
            </RouterLink>

            <RouterLink :to="buyerRoutes.shareEarn" class="careers-earn-card">
              <span class="careers-earn-card__icon" aria-hidden="true">
                <Icon icon="solar:gift-bold" width="24" height="24" />
              </span>
              <div class="careers-earn-card__body">
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">Zero Capital Needed</span>
                <h3>Share &amp; Earn</h3>
                <p>
                  Share trusted Dar es Salaam shops and products on WhatsApp, Instagram, or TikTok — earn live TZS commissions straight to M-Pesa, Airtel Money, or Mixx by Yas.
                </p>
                <span class="careers-earn-card__cta">
                  Start Sharing &amp; Earning
                  <Icon icon="solar:arrow-right-linear" width="16" height="16" aria-hidden="true" />
                </span>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import LhButton from '@/views/marketing/partials/house/LhButton.vue'
import { careersApi, type CareerPosting } from '@/api/careers'
import { companyLegal } from '@/config/company-trust'
import { buyerRoutes } from '@/config/landing-links'
import { formatApiError } from '@/utils/formatApiError'

const { t } = useI18n()
const route = useRoute()

const isHustle = computed(() => route.meta.careersSurface === 'hustle')
const copyNs = computed(() => (isHustle.value ? 'hustle' : 'careers'))

function tx(key: string, params?: Record<string, unknown>) {
  return params ? t(`${copyNs.value}.${key}`, params) : t(`${copyNs.value}.${key}`)
}

const culturePillars = [
  {
    icon: 'solar:shield-check-bold',
    title: 'Trust-First Engineering',
    body: 'Ship escrow payments, real-time GPS tracking, and synced Point of Sale tools that protect everyday Tanzanian buyers and shops.',
  },
  {
    icon: 'solar:bolt-circle-bold',
    title: 'Electric Urban Logistics',
    body: 'Scale our owned EV bike express network and scheduled 10:00, 14:00, and 17:30 EAT EV tricycle waves across Dar es Salaam.',
  },
  {
    icon: 'solar:shop-2-bold',
    title: 'Merchant Empowerment',
    body: 'Help thousands of Kariakoo and neighborhood businesses launch free *.kkooapp.co.tz storefronts and grow real revenue.',
  },
  {
    icon: 'solar:buildings-bold',
    title: 'Togo Tower HQ, Dar es Salaam',
    body: 'Work side by side with operations, rider dispatch, merchant growth, and product teams on the 4th Floor of Togo Tower.',
  },
] as const

const loading = ref(false)
const applying = ref(false)
const submitted = ref(false)
const submittedRole = ref('')
const error = ref('')
const applyError = ref('')
const postings = ref<CareerPosting[]>([])
const selectedPosting = ref<CareerPosting | null>(null)
const activeType = ref('all')
const resumeFile = ref<File | null>(null)

const form = ref({
  name: '',
  email: '',
  phone: '',
  coverLetter: '',
})

const employmentTypes = computed(() => [
  { id: 'all', label: tx('types.all') },
  { id: 'full-time', label: tx('types.fullTime') },
  { id: 'part-time', label: tx('types.partTime') },
  { id: 'contract', label: tx('types.contract') },
  { id: 'internship', label: tx('types.internship') },
])

function formatEmploymentType(value: string) {
  const map: Record<string, string> = {
    'full-time': tx('types.fullTime'),
    'part-time': tx('types.partTime'),
    contract: tx('types.contract'),
    internship: tx('types.internship'),
  }
  return map[value] ?? value
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatBody(text: string) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join('')
}

async function loadPostings() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await careersApi.list({
      employment_type: activeType.value === 'all' ? undefined : activeType.value,
    })
    postings.value = data.results ?? []
    if (!selectedPosting.value && postings.value.length) {
      selectedPosting.value = postings.value[0]
    }
  } catch (e) {
    error.value = formatApiError(e, tx('loadFailed'))
  } finally {
    loading.value = false
  }
}

function selectPosting(posting: CareerPosting) {
  selectedPosting.value = posting
  applyError.value = ''
}

function browseMore() {
  submitted.value = false
  submittedRole.value = ''
  applyError.value = ''
  nextTick(() => {
    document.querySelector('.careers-surface')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

async function submitApplication() {
  if (!selectedPosting.value) return
  if (!form.value.name.trim() || !form.value.email.trim()) {
    applyError.value = 'Please enter your full name and email address.'
    return
  }

  applying.value = true
  applyError.value = ''
  try {
    const refId =
      selectedPosting.value.slug || selectedPosting.value.uuid || String(selectedPosting.value.id)
    const body = new FormData()
    body.append('name', form.value.name.trim())
    body.append('email', form.value.email.trim())
    if (form.value.phone.trim()) body.append('phone', form.value.phone.trim())
    if (form.value.coverLetter.trim()) body.append('cover_letter', form.value.coverLetter.trim())
    if (resumeFile.value) {
      body.append('resume', resumeFile.value)
    }
    await careersApi.apply(refId, body)
    submittedRole.value = selectedPosting.value.title
    form.value = { name: '', email: '', phone: '', coverLetter: '' }
    resumeFile.value = null
    submitted.value = true
    await nextTick()
    document.querySelector('.careers-success-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } catch (e) {
    applyError.value = formatApiError(e, tx('applyFailed'))
  } finally {
    applying.value = false
  }
}

onMounted(loadPostings)
</script>

<style scoped>
.careers-hero-inner {
  max-width: 48rem;
}

.careers-hero-accent {
  color: var(--lh-primary, #5c308f);
}

.careers-culture-grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 640px) {
  .careers-culture-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .careers-culture-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.careers-culture-card {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.careers-culture-card__icon {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.8rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 12%, transparent);
  color: var(--lh-primary, #5c308f);
}

.careers-culture-card h3 {
  margin: 0.15rem 0 0;
  font-size: 1.02rem;
  font-weight: 800;
  color: var(--lh-text, #1a1a1a);
}

.careers-culture-card p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--lh-text-muted, #4a4a4a);
}

.careers-toolbar {
  display: grid;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.careers-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.careers-filter {
  border: 1px solid var(--lh-border-strong, rgba(26, 26, 26, 0.14));
  background: var(--lh-surface, #fff);
  color: var(--lh-text, #1a1a1a);
  border-radius: 999px;
  padding: 0.45rem 0.95rem;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
}

.careers-filter--active {
  background: var(--lh-primary, #5c308f);
  color: #fff;
  border-color: var(--lh-primary, #5c308f);
}

.careers-note {
  font-size: 0.92rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
}

.careers-note--error {
  color: #dc2626;
}

.careers-grid {
  display: grid;
  gap: 0.85rem;
}

@media (min-width: 768px) {
  .careers-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.careers-card {
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  border-radius: 1.05rem;
  padding: 1.1rem 1.2rem;
  background: var(--lh-surface, #fff);
  cursor: pointer;
  color: var(--lh-text, #1a1a1a);
  transition: border-color 180ms ease, box-shadow 180ms ease;
}

.careers-card--active {
  border-color: var(--lh-primary, #5c308f);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--lh-primary, #5c308f) 18%, transparent);
}

.careers-card-top {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-bottom: 0.5rem;
}

.careers-tag {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--lh-eyebrow, #3b1a5a);
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 10%, transparent);
  border-radius: 999px;
  padding: 0.22rem 0.6rem;
}

.careers-tag--soft {
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.68));
  background: color-mix(in srgb, var(--lh-text, #1a1a1a) 6%, transparent);
}

.careers-card h3 {
  font-size: 1.06rem;
  font-weight: 800;
  margin-bottom: 0.35rem;
  color: var(--lh-text, #1a1a1a);
}

.careers-card-meta {
  font-size: 0.85rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.careers-empty-box {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 0.55rem;
  padding: clamp(1.75rem, 4vw, 2.5rem);
  color: var(--lh-text, #1a1a1a);
}

.careers-empty-box svg {
  color: var(--lh-primary, #5c308f);
}

.careers-empty-box h3 {
  margin: 0.2rem 0 0;
  font-size: 1.15rem;
  font-weight: 800;
}

.careers-empty-box p {
  margin: 0;
  max-width: 34rem;
  color: var(--lh-text-muted, #555);
  line-height: 1.55;
}

.careers-empty-box__contact {
  font-size: 0.88rem;
}

.careers-empty-box__contact a {
  font-weight: 700;
  color: var(--lh-primary, #5c308f);
}

.careers-detail-grid {
  display: grid;
  gap: 1.5rem;
  align-items: start;
}

@media (min-width: 992px) {
  .careers-detail-grid {
    grid-template-columns: minmax(0, 1fr) minmax(320px, 0.85fr);
  }
}

.careers-detail-title {
  font-size: clamp(1.45rem, 2.8vw, 1.95rem);
  font-weight: 800;
  margin-bottom: 0.35rem;
  color: var(--lh-text, #1a1a1a);
}

.careers-detail-meta {
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
  margin-bottom: 1rem;
}

.careers-detail-body :deep(p),
.careers-requirements :deep(p) {
  margin-bottom: 0.65rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.7));
  line-height: 1.6;
}

.careers-requirements {
  margin-top: 1.25rem;
}

.careers-requirements h3 {
  font-size: 1rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  color: var(--lh-text, #1a1a1a);
}

.careers-apply {
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  border-radius: 1.25rem;
  padding: 1.35rem;
  background: var(--lh-surface, #fff);
  color: var(--lh-text, #1a1a1a);
}

.careers-apply h3 {
  font-size: 1.08rem;
  font-weight: 800;
  margin-bottom: 0.35rem;
}

.careers-apply-copy {
  margin: 0 0 1rem;
  font-size: 0.9rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.65));
  line-height: 1.48;
}

.careers-resume-hint {
  display: block;
  margin-top: 0.35rem;
  font-size: 0.78rem;
  color: var(--lh-text-muted, #666);
}

/* Success card */
.careers-success {
  max-width: 34rem;
  margin-inline: auto;
  text-align: center;
  display: grid;
  gap: 0.75rem;
  justify-items: center;
  padding: clamp(1.5rem, 4vw, 2.25rem);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  border-radius: 1.35rem;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--lh-success, #10b981) 8%, transparent), transparent 42%),
    var(--lh-surface, #fff);
}

.careers-success__mark {
  display: grid;
  place-items: center;
  width: 4rem;
  height: 4rem;
  border-radius: 999px;
  color: var(--lh-success, #10b981);
  background: color-mix(in srgb, var(--lh-success, #10b981) 14%, transparent);
}

.careers-success__eyebrow {
  margin: 0.25rem 0 0;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
}

.careers-success__title {
  margin: 0;
  font-size: clamp(1.45rem, 3vw, 1.9rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: var(--lh-text, #1a1a1a);
}

.careers-success__copy {
  margin: 0;
  max-width: 28rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
  line-height: 1.5;
}

.careers-success__role {
  margin: 0;
  padding: 0.55rem 0.9rem;
  border-radius: 0.75rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--lh-text, #1a1a1a);
  background: color-mix(in srgb, var(--lh-text, #1a1a1a) 5%, transparent);
}

.careers-success__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  justify-content: center;
  margin-top: 0.5rem;
}

/* Earning Opportunity Cards */
.careers-earn-head {
  margin-bottom: 1.5rem;
}

.careers-earn-grid {
  display: grid;
  gap: 1.15rem;
}

@media (min-width: 760px) {
  .careers-earn-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.careers-earn-card {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  align-items: start;
  padding: 1.35rem;
  border-radius: 1.15rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #ffffff;
  text-decoration: none;
  transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
}

.careers-earn-card:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(247, 168, 41, 0.65);
  color: #ffffff;
}

.careers-earn-card__icon {
  display: grid;
  place-items: center;
  width: 2.9rem;
  height: 2.9rem;
  border-radius: 0.85rem;
  background: rgba(247, 168, 41, 0.22);
  color: #f7a829;
}

.careers-earn-card__body {
  display: grid;
  gap: 0.5rem;
  justify-items: start;
}

.careers-earn-card__body h3 {
  margin: 0.15rem 0 0;
  font-size: 1.15rem;
  font-weight: 800;
  color: #ffffff;
}

.careers-earn-card__body p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.84);
}

.careers-earn-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.2rem;
  font-size: 0.88rem;
  font-weight: 700;
  color: #f7a829;
}

/* Dark mode polish */
:global([data-bs-theme='dark']) .careers-hero-accent,
:global([data-bs-theme='dark']) .careers-empty-box svg,
:global([data-bs-theme='dark']) .careers-empty-box__contact a {
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .careers-culture-card__icon {
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 16%, transparent);
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .careers-filter--active {
  background: var(--lh-accent, #f7a829);
  color: #1a0a2e;
  border-color: var(--lh-accent, #f7a829);
}
</style>
