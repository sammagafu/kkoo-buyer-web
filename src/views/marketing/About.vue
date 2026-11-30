<template>
  <MarketingLayout>
    <div class="about">
      <!-- 1. Full-bleed cinematic open -->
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

      <!-- 2. Manifesto / story -->
      <section class="about-manifesto" aria-labelledby="about-story-title">
        <p class="about-eyebrow">{{ t('trust.aboutStoryKicker') }}</p>
        <h2 id="about-story-title" class="about-manifesto__title">{{ t('trust.aboutStoryTitle') }}</h2>
        <p class="about-manifesto__body">{{ t('trust.aboutStoryBody') }}</p>
      </section>

      <!-- 3. What we run — giant index rail -->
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

      <!-- 4. Trust promises as a long statement -->
      <section class="about-trust" aria-labelledby="about-promise-title">
        <div class="about-trust__intro">
          <p class="about-eyebrow">{{ t('trust.aboutWhyTitle') }}</p>
          <h2 id="about-promise-title">{{ t('trust.aboutPromiseTitle') }}</h2>
          <p>{{ t('trust.aboutWhyBody') }}</p>
        </div>
        <ul class="about-trust__stack" role="list">
          <li v-for="item in promiseItems" :key="item.title">
            <h3>{{ item.title }}</h3>
            <p>{{ item.copy }}</p>
          </li>
        </ul>
        <RouterLink class="about-text-link" :to="buyerRoutes.safety">{{ t('trust.aboutSafetyLink') }}</RouterLink>
      </section>

      <!-- 5. Cities pulse -->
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
            <strong>{{ city.name }}</strong>
            <em>{{ t(`trust.coverageStatus.${city.status}`) }}</em>
          </li>
        </ul>
      </section>

      <!-- 6. Join slab -->
      <section class="about-join" aria-labelledby="about-cta-title">
        <p class="about-eyebrow about-eyebrow--inverse">{{ t('trust.aboutCtaKicker') }}</p>
        <h2 id="about-cta-title">{{ t('trust.aboutCtaTitle') }}</h2>
        <p>{{ t('trust.aboutCtaLead') }}</p>
        <div class="about-join__actions">
          <LhButton as="router-link" :to="buyerRoutes.careers" variant="on-dark" size="lg" with-well>
            {{ t('trust.aboutCtaCareers') }}
          </LhButton>
          <LhButton as="router-link" :to="buyerRoutes.partnerRegister" variant="ghost" size="lg" class="about-join__ghost">
            {{ t('trust.aboutCtaPartners') }}
          </LhButton>
        </div>
        <p class="about-join__legal">
          {{
            t('trust.aboutEntity', {
              entity: companyLegal.legalEntity,
              place: companyLegal.jurisdiction,
              brela: companyLegal.brela,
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
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import LhButton from '@/views/marketing/partials/house/LhButton.vue'
import { companyLegal, coverageCities } from '@/config/company-trust'
import { buyerRoutes } from '@/config/landing-links'
import { serviceCardImage } from '@/config/landing-images'

const { t } = useI18n()

/** Parcel / city motion — not Merchant shop, not homepage billboard. */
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

const featuredCities = computed(() =>
  coverageCities
    .flatMap((group) => group.cities)
    .filter((c) => c.status === 'live' || c.status === 'expanding')
    .slice(0, 4),
)
</script>

<style scoped>
.about {
  --about-gutter: clamp(1.25rem, 4.5vw, 3.25rem);
  --about-max: 74rem;
  color: var(--lh-text, #1a1a1a);
  background:
    radial-gradient(120% 80% at 0% 0%, color-mix(in srgb, var(--lh-accent, #f7a829) 14%, transparent), transparent 55%),
    radial-gradient(90% 60% at 100% 8%, color-mix(in srgb, var(--lh-primary, #5c308f) 16%, transparent), transparent 50%),
    var(--lh-bg, #f2f2f2);
  overflow-x: clip;
}

.about-eyebrow {
  margin: 0 0 0.85rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lh-eyebrow, #3b1a5a);
}

.about-eyebrow--inverse {
  color: var(--lh-eyebrow-on-dark, rgba(255, 255, 255, 0.78));
}

.about-text-link {
  display: inline-flex;
  margin-top: 1.25rem;
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--lh-primary, #5c308f);
  text-decoration: none;
  border-bottom: 2px solid color-mix(in srgb, var(--lh-accent, #f7a829) 80%, transparent);
  padding-bottom: 0.1rem;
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
  min-height: min(88vh, 42rem);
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
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 78%, transparent) 36%,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 42%, transparent) 56%,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 12%, transparent) 74%,
      transparent 88%
    ),
    linear-gradient(
      108deg,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 88%, transparent) 0%,
      color-mix(in srgb, var(--lh-bg, #f2f2f2) 62%, transparent) 28%,
      color-mix(in srgb, var(--lh-primary, #5c308f) 18%, transparent) 48%,
      transparent 68%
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
  padding: clamp(4.5rem, 12vh, 7rem) 0 clamp(1.35rem, 3.5vw, 2.25rem);
}

.about-open__place {
  margin: 0 0 0.5rem;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--lh-eyebrow, #3b1a5a);
  text-shadow: 0 1px 0 color-mix(in srgb, var(--lh-bg, #f2f2f2) 70%, transparent);
  animation: about-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.about-open__brand {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(2.85rem, 11vw, 6.75rem);
  font-weight: 800;
  letter-spacing: -0.06em;
  line-height: 0.88;
  color: var(--lh-primary, #5c308f);
  text-shadow:
    0 1px 0 color-mix(in srgb, var(--lh-bg, #f2f2f2) 85%, transparent),
    0 10px 28px color-mix(in srgb, var(--lh-bg, #f2f2f2) 55%, transparent);
  animation: about-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) 60ms both;
}

.about-open__title {
  margin: 0.4rem 0 0;
  max-width: 14ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.55rem, 4.2vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.05;
  color: var(--lh-text, #1a1a1a);
  text-shadow: 0 1px 0 color-mix(in srgb, var(--lh-bg, #f2f2f2) 75%, transparent);
  animation: about-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both;
}

.about-open__lead {
  margin: 0.75rem 0 0;
  max-width: 34rem;
  font-size: clamp(0.98rem, 1.6vw, 1.12rem);
  line-height: 1.45;
  color: var(--lh-text, #1a1a1a);
  text-shadow: 0 1px 0 color-mix(in srgb, var(--lh-bg, #f2f2f2) 70%, transparent);
  animation: about-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
}

.about-open__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 1.1rem;
  animation: about-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) 240ms both;
}

/* —— MANIFESTO —— */
.about-manifesto {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto;
  padding: clamp(1.75rem, 4.5vw, 2.75rem) 0 clamp(2.25rem, 5.5vw, 3.5rem);
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-manifesto__title {
  margin: 0;
  max-width: 16ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(2rem, 5.5vw, 3.6rem);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1.02;
  color: var(--lh-text, #1a1a1a);
}

.about-manifesto__body {
  margin: 1.5rem 0 0;
  max-width: 42rem;
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  line-height: 1.55;
  color: var(--lh-text-muted, #3d3d3d);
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
  color: var(--lh-eyebrow-on-dark, rgba(255, 255, 255, 0.78));
}

.about-rail__head h2 {
  margin: 0 0 0.75rem;
  max-width: 14ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.05;
}

.about-rail__head p {
  margin: 0;
  max-width: 36rem;
  color: var(--lh-inverse-muted, #f3eef8);
  line-height: 1.5;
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
  font-size: clamp(2.4rem, 6vw, 4rem);
  font-weight: 800;
  letter-spacing: -0.06em;
  line-height: 0.9;
  color: var(--lh-accent, #f7a829);
}

.about-rail__copy h3 {
  margin: 0.2rem 0 0.45rem;
  font-size: clamp(1.15rem, 2.2vw, 1.45rem);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.about-rail__copy p {
  margin: 0;
  max-width: 34rem;
  color: var(--lh-inverse-muted, #f3eef8);
  line-height: 1.5;
}

@media (min-width: 900px) {
  .about-rail__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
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
  padding: clamp(3rem, 8vw, 5.5rem) 0;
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
  margin: 0 0 0.75rem;
  max-width: 12ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.8rem, 4vw, 2.7rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.05;
}

.about-trust__intro p {
  margin: 0;
  color: var(--lh-text-muted, #3d3d3d);
  line-height: 1.55;
  max-width: 32rem;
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
  margin: 0 0 0.35rem;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.about-trust__stack p {
  margin: 0;
  color: var(--lh-text-muted, #3d3d3d);
  line-height: 1.5;
}

/* —— CITIES PULSE —— */
.about-pulse {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto clamp(1rem, 3vw, 2rem);
  padding: clamp(2rem, 5vw, 3rem);
  display: grid;
  gap: 1.75rem;
  border-radius: 0;
  background: color-mix(in srgb, var(--lh-surface, #fff) 70%, var(--lh-bg, #f2f2f2));
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--lh-accent, #f7a829) 35%, transparent);
}

@media (min-width: 860px) {
  .about-pulse {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2.5rem;
    align-items: end;
  }
}

.about-pulse__copy h2 {
  margin: 0 0 0.65rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.7rem, 3.5vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.05;
}

.about-pulse__copy p {
  margin: 0;
  color: var(--lh-text-muted, #3d3d3d);
  line-height: 1.5;
  max-width: 30rem;
}

.about-pulse__board {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.55rem;
}

.about-pulse__board li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.75rem;
  align-items: center;
  padding: 0.85rem 1rem;
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  color: var(--lh-text, #1a1a1a);
}

.about-pulse__dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: var(--lh-text-muted, #3d3d3d);
  box-shadow: 0 0 0 0 color-mix(in srgb, var(--lh-success, #10b981) 40%, transparent);
}

.about-pulse__board li[data-status='live'] .about-pulse__dot {
  background: var(--lh-success, #10b981);
  animation: about-pulse 1.8s ease-out infinite;
}

.about-pulse__board li[data-status='expanding'] .about-pulse__dot {
  background: var(--lh-accent, #f7a829);
}

.about-pulse__board strong {
  font-weight: 700;
  letter-spacing: -0.02em;
}

.about-pulse__board em {
  font-style: normal;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--lh-text-muted, #3d3d3d);
}

/* —— JOIN —— */
.about-join {
  width: min(100% - var(--about-gutter) * 2, var(--about-max));
  margin: 0 auto;
  padding: clamp(2.5rem, 7vw, 4rem) 0 clamp(3.5rem, 9vw, 5.5rem);
}

.about-join h2 {
  margin: 0 0 0.75rem;
  max-width: 16ch;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1.02;
  color: var(--lh-text, #1a1a1a);
}

.about-join > p {
  margin: 0;
  max-width: 34rem;
  color: var(--lh-text-muted, #3d3d3d);
  line-height: 1.5;
}

.about-join__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.about-join__legal {
  margin-top: 1.75rem !important;
  font-size: 0.85rem;
}

.about-join :deep(.about-join__ghost.lh-btn--ghost) {
  background: var(--lh-surface, #fff);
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
  .about-open__cta,
  .about-pulse__board li[data-status='live'] .about-pulse__dot,
  .about-rail__list li {
    animation: none !important;
    transform: none !important;
  }
}
</style>
