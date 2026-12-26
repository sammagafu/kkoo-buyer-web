<template>
  <MarketingLayout>
    <div class="about">
      <!-- 1. Full-bleed editorial open -->
      <section class="about-open" aria-labelledby="about-hero-title">
        <div class="about-open__stage">
          <img
            class="about-open__img"
            :src="heroImage.src"
            :srcset="heroImage.srcset"
            :sizes="'(max-width: 899px) 100vw, 100vw'"
            :width="heroImage.width"
            :height="heroImage.height"
            :alt="t('trust.aboutImageAlt')"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
          <div class="about-open__wash" aria-hidden="true" />
          <div class="about-open__ink">
            <p class="about-open__place">{{ t('trust.aboutBadgeTitle') }}</p>
            <p class="about-open__brand">{{ t('trust.aboutBrand') }}</p>
            <h1 id="about-hero-title" class="about-open__title">{{ t('trust.aboutTitle') }}</h1>
            <p class="about-open__lead">{{ t('trust.aboutLead') }}</p>
            <p class="about-open__note">{{ t('trust.aboutMedicine') }}</p>
            <div class="about-open__cta">
              <LhButton as="router-link" :to="buyerRoutes.marketplace" variant="primary" size="lg" with-well>
                {{ t('trust.aboutCtaShop') }}
              </LhButton>
              <LhButton as="router-link" :to="buyerRoutes.merchant" variant="secondary" size="lg">
                {{ t('trust.aboutCtaSell') }}
              </LhButton>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Dar es Salaam launch story -->
      <section class="about-manifesto" aria-labelledby="about-story-title">
        <p class="about-eyebrow">{{ t('trust.aboutStoryKicker') }}</p>
        <h2 id="about-story-title" class="about-manifesto__title">{{ t('trust.aboutStoryTitle') }}</h2>
        <p class="about-manifesto__body">{{ t('trust.aboutStoryBody') }}</p>

        <dl class="about-facts" aria-label="KkooApp Dar es Salaam launch highlights">
          <div class="about-facts__item">
            <dt>Storefront offer</dt>
            <dd>Free <code>*.kkooapp.co.tz</code> microsite &amp; 0% commission on microsite orders for 90 days</dd>
          </div>
          <div class="about-facts__item">
            <dt>Delivery &amp; Rides</dt>
            <dd>Fast express delivery, low-cost scheduled delivery &amp; 10% off online rides</dd>
          </div>
          <div class="about-facts__item">
            <dt>Registered Office</dt>
            <dd>{{ companyLegal.officeAddress }} · BRELA No. {{ companyLegal.brelaNumber }}</dd>
          </div>
        </dl>
      </section>

      <!-- 3. What we run — numbered index rail -->
      <section class="about-rail" aria-labelledby="about-build-title">
        <div class="about-rail__head">
          <p class="about-eyebrow">{{ t('trust.aboutWhatTitle') }}</p>
          <h2 id="about-build-title">{{ t('trust.aboutBuildTitle') }}</h2>
          <p>{{ t('trust.aboutWhatBody') }}</p>
        </div>
        <ol class="about-rail__list">
          <li v-for="(item, i) in buildItems" :key="item.title" :style="{ '--i': i }">
            <span class="about-rail__index" aria-hidden="true">0{{ i + 1 }}</span>
            <div class="about-rail__copy">
              <h3>{{ item.title }}</h3>
              <p>{{ item.copy }}</p>
            </div>
          </li>
        </ol>
      </section>

      <!-- 4. Trust promises -->
      <section class="about-trust" aria-labelledby="about-promise-title">
        <div class="about-trust__intro">
          <p class="about-eyebrow">{{ t('trust.aboutWhyTitle') }}</p>
          <h2 id="about-promise-title">{{ t('trust.aboutPromiseTitle') }}</h2>
          <p>{{ t('trust.aboutWhyBody') }}</p>
          <RouterLink class="about-text-link" :to="buyerRoutes.safety">{{ t('trust.aboutSafetyLink') }}</RouterLink>
        </div>
        <ul class="about-trust__stack" role="list">
          <li v-for="item in promiseItems" :key="item.title">
            <h3>{{ item.title }}</h3>
            <p>{{ item.copy }}</p>
          </li>
        </ul>
      </section>

      <!-- 5. Honest Dar-first city footprint -->
      <section class="about-pulse" aria-labelledby="about-cities-title">
        <div class="about-pulse__copy">
          <p class="about-eyebrow">{{ t('trust.coverageKicker') }}</p>
          <h2 id="about-cities-title">{{ t('trust.aboutCitiesTitle') }}</h2>
          <p>{{ t('trust.aboutCitiesLead') }}</p>
          <RouterLink class="about-text-link" :to="buyerRoutes.coverage">{{ t('trust.aboutCoverageLink') }}</RouterLink>
        </div>
        <ul class="about-pulse__board" role="list">
          <li v-for="city in featuredCities" :key="city.name" :data-status="city.status">
            <span class="about-pulse__dot" aria-hidden="true" />
            <div class="about-pulse__city">
              <strong>{{ city.name }}</strong>
              <small>{{ city.services.join(' · ') }}</small>
            </div>
            <em>{{ city.phaseLabel || t(`trust.coverageStatus.${city.status}`) }}</em>
          </li>
        </ul>
      </section>

      <!-- 6. Press, Media & Investors contact band -->
      <section id="press" class="about-press" aria-labelledby="about-press-title">
        <div id="investors" class="about-press__head">
          <p class="about-eyebrow">Press, Media &amp; Investors</p>
          <h2 id="about-press-title">Direct contacts at Togo Tower, Dar es Salaam.</h2>
          <p>
            Journalists, institutional investors, and commercial partners can reach our leadership and corporate desk directly below.
          </p>
        </div>

        <div class="about-press__grid">
          <article class="about-press__card">
            <span class="about-press__icon" aria-hidden="true">
              <Icon icon="solar:document-text-bold" width="22" height="22" />
            </span>
            <h3>Press &amp; Brand Inquiries</h3>
            <p>
              For interviews, verified KkooApp brand assets, launch announcements, and official statements.
            </p>
            <a class="about-press__link" :href="`mailto:${companyLegal.pressEmail}`">
              {{ companyLegal.pressEmail }}
              <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
            </a>
          </article>

          <article class="about-press__card">
            <span class="about-press__icon" aria-hidden="true">
              <Icon icon="solar:chart-square-bold" width="22" height="22" />
            </span>
            <h3>Investor Relations</h3>
            <p>
              For company updates, East Africa expansion thesis, and institutional diligence requests.
            </p>
            <a class="about-press__link" :href="`mailto:${companyLegal.investorsEmail}`">
              {{ companyLegal.investorsEmail }}
              <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
            </a>
          </article>

          <article class="about-press__card">
            <span class="about-press__icon" aria-hidden="true">
              <Icon icon="solar:buildings-bold" width="22" height="22" />
            </span>
            <h3>Headquarters &amp; General Desk</h3>
            <p>
              <strong>{{ companyLegal.legalEntity }}</strong> (BRELA No. {{ companyLegal.brelaNumber }})<br />
              {{ companyLegal.officeAddress }} · {{ companyLegal.supportHours }}
            </p>
            <div class="about-press__inline-links">
              <a class="about-press__link" :href="`mailto:${companyLegal.supportEmail}`">{{ companyLegal.supportEmail }}</a>
              <a class="about-press__link" :href="companyLegal.supportPhoneHref">{{ companyLegal.supportPhoneDisplay }}</a>
            </div>
          </article>
        </div>
      </section>

      <!-- 7. Join slab -->
      <section class="about-join" aria-labelledby="about-cta-title">
        <p class="about-eyebrow">{{ t('trust.aboutCtaKicker') }}</p>
        <h2 id="about-cta-title">{{ t('trust.aboutCtaTitle') }}</h2>
        <p>{{ t('trust.aboutCtaLead') }}</p>
        <div class="about-join__actions">
          <LhButton as="router-link" :to="buyerRoutes.careers" variant="primary" size="lg" with-well>
            {{ t('trust.aboutCtaCareers') }}
          </LhButton>
          <LhButton as="router-link" :to="buyerRoutes.partnerRegister" variant="secondary" size="lg">
            {{ t('trust.aboutCtaPartners') }}
          </LhButton>
          <LhButton as="router-link" :to="buyerRoutes.support" variant="ghost" size="lg" class="about-join__ghost">
            Help Center
          </LhButton>
        </div>
        <p class="about-join__legal">
          {{
            t('trust.aboutEntity', {
              entity: companyLegal.legalEntity,
              address: companyLegal.officeAddress,
              brela: companyLegal.brelaNumber,
            })
          }}
        </p>
      </section>
    </div>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { Icon } from '@iconify/vue'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import LhButton from '@/views/marketing/partials/house/LhButton.vue'
import { companyLegal, coverageCities, type CoverageCity } from '@/config/company-trust'
import { buyerRoutes } from '@/config/landing-links'
import { serviceCardImage } from '@/config/landing-images'

const { t } = useI18n()

/** Parcel / city motion — distinct from homepage billboard. */
const heroImage = serviceCardImage('send')

const buildItems = computed(() =>
  [1, 2, 3].map((n) => ({
    title: t(`trust.aboutBuild.${n}.title`),
    copy: t(`trust.aboutBuild.${n}.copy`),
  })),
)

const promiseItems = computed(() =>
  [1, 2, 3].map((n) => ({
    title: t(`trust.aboutPromise.${n}.title`),
    copy: t(`trust.aboutPromise.${n}.copy`),
  })),
)

/** Show Tanzania cities honestly: Dar es Salaam live; Arusha, Mwanza, Dodoma Coming Next. */
const featuredCities = computed<CoverageCity[]>(() => {
  const tzGroup = coverageCities.find((group) => group.countryKey === 'tanzania')
  return tzGroup ? [...tzGroup.cities] : []
})
</script>

<style scoped>
.about {
  --about-gutter: var(--lh-page-pad, clamp(1.25rem, 4.5vw, 3.25rem));
  --about-max: var(--lh-content-max, 75rem);
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
  background:
    radial-gradient(120% 80% at 0% 0%, color-mix(in srgb, var(--lh-accent, #f7a829) 14%, transparent), transparent 55%),
    radial-gradient(90% 60% at 100% 8%, color-mix(in srgb, var(--lh-primary, #5c308f) 16%, transparent), transparent 50%),
    var(--kkoo-canvas, var(--lh-bg, #F7F3EE));
  overflow-x: clip;
}

.about-eyebrow {
  margin: 0 0 0.85rem;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--kkoo-primary-text, var(--lh-eyebrow, #5C308F));
}

.about-text-link {
  display: inline-flex;
  margin-top: 1.25rem;
  font-weight: 700;
  font-size: 0.96rem;
  color: var(--kkoo-primary-text, #5C308F);
  text-decoration: none;
  border-bottom: 2px solid color-mix(in srgb, var(--lh-accent, #f7a829) 80%, transparent);
  padding-bottom: 0.15rem;
  transition: color 180ms ease, border-color 180ms ease;
}

.about-text-link:hover {
  color: var(--lh-primary-hover, #3b1a5a);
  border-color: var(--lh-accent, #f7a829);
}

/* —— OPEN / HERO —— */
.about-open {
  display: block;
}

.about-open__stage {
  position: relative;
  width: 100%;
  min-height: min(84vh, 40rem);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
  background: var(--lh-media-fallback, #e8e8e8);
}

.about-open__img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 32%;
  transform: scale(1.04);
  animation: about-ken 18s ease-in-out infinite alternate;
}

.about-open__wash {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to top,
      var(--lh-bg, #f2f2f2) 0%,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 94%, transparent) 18%,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 78%, transparent) 38%,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 44%, transparent) 58%,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 12%, transparent) 76%,
      transparent 90%
    ),
    linear-gradient(
      108deg,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 90%, transparent) 0%,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 66%, transparent) 30%,
      color-mix(in srgb, var(--lh-primary, #5c308f) 18%, transparent) 50%,
      transparent 70%
    ),
    linear-gradient(
      to bottom,
      color-mix(in srgb, var(--lh-inverse, #3b1a5a) 28%, transparent) 0%,
      transparent 28%
    );
  pointer-events: none;
}

.about-open__ink {
  position: relative;
  z-index: 1;
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto;
  padding: clamp(4.5rem, 11vh, 6.75rem) 0 clamp(1.35rem, 3.5vw, 2.25rem);
}

.about-open__place {
  margin: 0 0 0.5rem;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--kkoo-primary-text, var(--lh-eyebrow, #5C308F));
  text-shadow: 0 1px 0 color-mix(in srgb, var(--lh-bg, #f2f2f2) 70%, transparent);
  animation: about-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.about-open__brand {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(2.85rem, 10vw, 6.2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.05;
  color: var(--kkoo-primary-text, #5C308F);
  text-shadow:
    0 1px 0 color-mix(in srgb, var(--lh-bg, #f2f2f2) 85%, transparent),
    0 10px 28px color-mix(in srgb, var(--lh-bg, #f2f2f2) 55%, transparent);
  animation: about-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) 60ms both;
}

.about-open__title {
  margin: 0.5rem 0 0;
  max-width: 20ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.6rem, 4vw, 2.65rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
  text-shadow: 0 1px 0 color-mix(in srgb, var(--lh-bg, #f2f2f2) 75%, transparent);
  animation: about-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both;
}

.about-open__lead {
  margin: 0.85rem 0 0;
  max-width: 40rem;
  font-size: clamp(1rem, 1.55vw, 1.125rem);
  font-weight: 500;
  line-height: 1.58;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
  text-shadow: 0 1px 0 color-mix(in srgb, var(--lh-bg, #f2f2f2) 70%, transparent);
  animation: about-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
}
.about-open__note {
  margin: 0.7rem 0 0;
  max-width: 40rem;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.5;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-open__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 1.2rem;
  animation: about-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) 240ms both;
}

/* —— MANIFESTO —— */
.about-manifesto {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 3.25rem) 0 clamp(2.5rem, 6vw, 4rem);
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-manifesto__title {
  margin: 0;
  max-width: 24ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.85rem, 4.8vw, 3.2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.14;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-manifesto__body {
  margin: 1.35rem 0 0;
  max-width: 48rem;
  font-size: clamp(1rem, 1.8vw, 1.16rem);
  font-weight: 500;
  line-height: 1.65;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.about-facts {
  display: grid;
  gap: 1rem;
  margin: 2rem 0 0;
}

@media (min-width: 780px) {
  .about-facts {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.about-facts__item {
  padding: 1.15rem 1.25rem;
  border-radius: 1rem;
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-facts__item dt {
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--kkoo-primary-text, var(--lh-eyebrow, #5C308F));
  margin-bottom: 0.45rem;
}

.about-facts__item dd {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 500;
  line-height: 1.55;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-facts__item code {
  font-size: 0.88em;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
}

/* —— INDEX RAIL —— */
.about-rail {
  width: 100%;
  padding: clamp(3rem, 8vw, 5rem) 0;
  background:
    linear-gradient(
      160deg,
      color-mix(in srgb, var(--lh-inverse, #3b1a5a) 92%, #000) 0%,
      color-mix(in srgb, var(--lh-primary, #5c308f) 88%, #1a0a2e) 100%
    );
  color: var(--lh-inverse-fg, #fff);
}

.about-rail__head,
.about-rail__list {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin-inline: auto;
}

.about-rail__head .about-eyebrow {
  color: var(--lh-accent, #f7a829);
}

.about-rail__head h2 {
  margin: 0 0 0.85rem;
  max-width: 20ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.8rem, 4vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.14;
  color: #fff;
}

.about-rail__head p {
  margin: 0;
  max-width: 38rem;
  font-size: 1rem;
  font-weight: 500;
  color: rgba(245, 242, 250, 0.9);
  line-height: 1.6;
}

.about-rail__list {
  list-style: none;
  margin: 2.25rem auto 0;
  padding: 0;
  display: grid;
  gap: 0;
}

.about-rail__list li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: clamp(1rem, 3vw, 2rem);
  align-items: start;
  padding: 1.35rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.about-rail__list li:last-child {
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.about-rail__list li:hover {
  transform: translateX(0.35rem);
}

.about-rail__index {
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(2.2rem, 5.5vw, 3.6rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.05;
  color: var(--lh-accent, #f7a829);
}

.about-rail__copy h3 {
  margin: 0.25rem 0 0.5rem;
  font-size: clamp(1.15rem, 2vw, 1.38rem);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: #fff;
}

.about-rail__copy p {
  margin: 0;
  max-width: 34rem;
  font-size: 0.96rem;
  font-weight: 500;
  color: rgba(245, 242, 250, 0.9);
  line-height: 1.6;
}

@media (min-width: 900px) {
  .about-rail__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .about-rail__list li {
    grid-template-columns: 1fr;
    border: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
    padding-top: 1.5rem;
  }

  .about-rail__list li:last-child {
    border-bottom: 0;
  }
}

/* —— TRUST —— */
.about-trust {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto;
  padding: clamp(3rem, 8vw, 5.25rem) 0;
  display: grid;
  gap: 2rem;
}

@media (min-width: 900px) {
  .about-trust {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: start;
    gap: 3rem;
  }
}

.about-trust__intro h2 {
  margin: 0 0 0.85rem;
  max-width: 16ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.8rem, 4vw, 2.7rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.14;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-trust__intro p {
  margin: 0;
  font-size: 1rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  line-height: 1.62;
  max-width: 34rem;
}

.about-trust__stack {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0;
}

.about-trust__stack li {
  padding: 1.15rem 0;
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-trust__stack li:last-child {
  border-bottom: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-trust__stack h3 {
  margin: 0 0 0.4rem;
  font-size: 1.15rem;
  font-weight: 800;
  line-height: 1.28;
  letter-spacing: -0.02em;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-trust__stack p {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  line-height: 1.6;
}

/* —— CITIES PULSE —— */
.about-pulse {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto clamp(2rem, 5vw, 3.25rem);
  padding: clamp(1.75rem, 4.5vw, 2.75rem);
  display: grid;
  gap: 1.75rem;
  border-radius: 1.35rem;
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

@media (min-width: 860px) {
  .about-pulse {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
    gap: 2.5rem;
    align-items: center;
  }
}

.about-pulse__copy h2 {
  margin: 0 0 0.75rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.7rem, 3.5vw, 2.35rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.16;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-pulse__copy p {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  line-height: 1.62;
  max-width: 34rem;
}

.about-pulse__board {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.6rem;
}

.about-pulse__board li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.8rem;
  align-items: center;
  padding: 0.9rem 1rem;
  border-radius: 0.9rem;
  background: var(--lh-bg, #f6f5f9);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  color: var(--lh-text, #1a1a1a);
}

.about-pulse__city {
  display: grid;
  gap: 0.15rem;
  min-width: 0;
}

.about-pulse__city small {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.about-pulse__dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: var(--lh-accent, #f7a829);
}

.about-pulse__board li[data-status='live'] .about-pulse__dot {
  background: var(--lh-success, #10b981);
  animation: about-pulse 1.8s ease-out infinite;
}

.about-pulse__board strong {
  font-weight: 700;
  letter-spacing: -0.015em;
}

.about-pulse__board em {
  font-style: normal;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 0.28rem 0.65rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 18%, transparent);
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
  white-space: nowrap;
}

.about-pulse__board li[data-status='live'] em {
  background: color-mix(in srgb, #10b981 18%, transparent);
  color: #047857;
}

/* —— PRESS, MEDIA & INVESTORS —— */
.about-press {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto;
  padding: clamp(1rem, 3vw, 2rem) 0 clamp(2.5rem, 6vw, 4rem);
}

.about-press__head h2 {
  margin: 0 0 0.75rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.7rem, 3.6vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.16;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-press__head p {
  margin: 0;
  max-width: 42rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  line-height: 1.62;
}

.about-press__grid {
  display: grid;
  gap: 1.15rem;
  margin-top: 1.6rem;
}

@media (min-width: 860px) {
  .about-press__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.about-press__card {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1.4rem;
  border-radius: 1.15rem;
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-press__icon {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 12%, transparent);
  color: var(--lh-primary, #5c308f);
}

.about-press__card h3 {
  margin: 0.25rem 0 0;
  font-size: 1.12rem;
  font-weight: 800;
  line-height: 1.28;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-press__card p {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.6;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  flex: 1;
}

.about-press__link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.4rem;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  text-decoration: none;
  word-break: break-word;
}

.about-press__link:hover {
  text-decoration: underline;
}

.about-press__inline-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-top: 0.25rem;
}

/* —— JOIN —— */
.about-join {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 3.5rem) 0 clamp(3.5rem, 8vw, 5.25rem);
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-join h2 {
  margin: 0 0 0.85rem;
  max-width: 20ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.85rem, 4.6vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.14;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.about-join > p {
  margin: 0;
  max-width: 40rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  line-height: 1.62;
}

.about-join__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 1.6rem;
}

.about-join > p.about-join__legal {
  margin-top: 1.75rem;
  font-size: 0.875rem;
}

.about-join :deep(.about-join__ghost.lh-btn--ghost) {
  background: var(--lh-surface, #fff);
}

/* Dark mode polish */
:global([data-bs-theme='dark']) .about-facts__item code,
:global([data-bs-theme='dark']) .about-press__link,
:global([data-bs-theme='dark']) .about-text-link {
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .about-press__icon {
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 16%, transparent);
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .about-pulse__board li[data-status='live'] em {
  color: #6ee7b7;
}

@keyframes about-rise {
  from {
    opacity: 0;
    transform: translateY(1.1rem);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes about-ken {
  from {
    transform: scale(1.04) translate3d(0, 0, 0);
  }
  to {
    transform: scale(1.1) translate3d(-1.5%, -1%, 0);
  }
}

@keyframes about-pulse {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--lh-success, #10b981) 45%, transparent);
  }
  70% {
    box-shadow: 0 0 0 0.55rem transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-open__img,
  .about-open__place,
  .about-open__brand,
  .about-open__title,
  .about-open__lead,
  .about-open__note,
  .about-open__cta,
  .about-pulse__board li[data-status='live'] .about-pulse__dot,
  .about-rail__list li {
    animation: none !important;
    transform: none !important;
  }
}
</style>
