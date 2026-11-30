<template>
  <MarketingLayout>
    <div class="about-page">
      <section class="about-hero" aria-labelledby="about-hero-title">
        <div class="about-hero__media">
          <img
            :src="heroImage.src"
            :srcset="heroImage.srcset"
            :sizes="heroImage.sizes"
            :width="heroImage.width"
            :height="heroImage.height"
            :alt="t('trust.aboutImageAlt')"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
        </div>
        <div class="about-hero__copy">
          <p class="about-kicker">{{ t('trust.aboutKicker') }}</p>
          <p class="about-brand">{{ t('trust.aboutBrand') }}</p>
          <h1 id="about-hero-title" class="about-title">{{ t('trust.aboutTitle') }}</h1>
          <p class="about-lead">{{ t('trust.aboutLead') }}</p>
          <div class="about-hero__cta">
            <LhButton as="router-link" :to="buyerRoutes.marketplace" variant="primary" size="lg" with-well>
              {{ t('trust.aboutCtaShop') }}
            </LhButton>
            <LhButton as="router-link" :to="buyerRoutes.merchant" variant="ghost" size="lg">
              {{ t('trust.aboutCtaSell') }}
            </LhButton>
          </div>
          <p class="about-hero__meta">
            <span>{{ t('trust.aboutBadgeLabel') }}</span>
            <strong>{{ t('trust.aboutBadgeTitle') }}</strong>
          </p>
        </div>
      </section>

      <section class="about-section" aria-labelledby="about-story-title">
        <p class="about-kicker">{{ t('trust.aboutStoryKicker') }}</p>
        <h2 id="about-story-title" class="about-section__title">{{ t('trust.aboutStoryTitle') }}</h2>
        <p class="about-section__lead">{{ t('trust.aboutStoryBody') }}</p>
      </section>

      <section class="about-section about-section--band" aria-labelledby="about-build-title">
        <p class="about-kicker">{{ t('trust.aboutWhatTitle') }}</p>
        <h2 id="about-build-title" class="about-section__title">{{ t('trust.aboutBuildTitle') }}</h2>
        <p class="about-section__lead">{{ t('trust.aboutWhatBody') }}</p>
        <ul class="about-pillars" role="list">
          <li v-for="item in buildItems" :key="item.title" class="about-pillar">
            <span class="about-pillar__icon" aria-hidden="true">
              <Icon :icon="item.icon" width="22" height="22" />
            </span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.copy }}</p>
            </div>
          </li>
        </ul>
      </section>

      <section class="about-section" aria-labelledby="about-promise-title">
        <p class="about-kicker">{{ t('trust.aboutWhyTitle') }}</p>
        <h2 id="about-promise-title" class="about-section__title">{{ t('trust.aboutPromiseTitle') }}</h2>
        <p class="about-section__lead">{{ t('trust.aboutWhyBody') }}</p>
        <ol class="about-promise" role="list">
          <li v-for="(item, i) in promiseItems" :key="item.title">
            <span class="about-promise__num" aria-hidden="true">{{ i + 1 }}</span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.copy }}</p>
            </div>
          </li>
        </ol>
        <RouterLink class="about-link" :to="buyerRoutes.safety">{{ t('trust.aboutSafetyLink') }}</RouterLink>
      </section>

      <section class="about-section about-section--band" aria-labelledby="about-cities-title">
        <p class="about-kicker">{{ t('trust.coverageKicker') }}</p>
        <h2 id="about-cities-title" class="about-section__title">{{ t('trust.aboutCitiesTitle') }}</h2>
        <p class="about-section__lead">{{ t('trust.aboutCitiesLead') }}</p>
        <ul class="about-cities" role="list">
          <li v-for="city in featuredCities" :key="city.name">
            <strong>{{ city.name }}</strong>
            <span :data-status="city.status">{{ t(`trust.coverageStatus.${city.status}`) }}</span>
          </li>
        </ul>
        <RouterLink class="about-link" :to="buyerRoutes.coverage">{{ t('trust.aboutCoverageLink') }}</RouterLink>
      </section>

      <section class="about-section about-section--cta" aria-labelledby="about-cta-title">
        <div class="about-cta">
          <p class="about-kicker about-kicker--on-dark">{{ t('trust.aboutCtaKicker') }}</p>
          <h2 id="about-cta-title" class="about-cta__title">{{ t('trust.aboutCtaTitle') }}</h2>
          <p class="about-cta__lead">{{ t('trust.aboutCtaLead') }}</p>
          <div class="about-cta__actions">
            <LhButton as="router-link" :to="buyerRoutes.careers" variant="on-dark" size="lg" with-well>
              {{ t('trust.aboutCtaCareers') }}
            </LhButton>
            <LhButton
              as="router-link"
              :to="buyerRoutes.partnerRegister"
              variant="ghost"
              size="lg"
              class="lh-cta__ghost"
            >
              {{ t('trust.aboutCtaPartners') }}
            </LhButton>
          </div>
        </div>
        <p class="about-entity">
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
import { Icon } from '@iconify/vue'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import LhButton from '@/views/marketing/partials/house/LhButton.vue'
import { companyLegal, coverageCities } from '@/config/company-trust'
import { buyerRoutes } from '@/config/landing-links'
import { landingHeroImage } from '@/config/landing-images'

const { t } = useI18n()

/** Distinct from Merchant shop portrait — city/commerce billboard asset. */
const heroImage = landingHeroImage

const buildItems = computed(() =>
  [1, 2, 3].map((n) => ({
    icon: ['solar:bag-smile-linear', 'solar:shop-2-linear', 'solar:delivery-linear'][n - 1] as string,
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
.about-page {
  --about-pad-x: clamp(1.25rem, 4vw, 2.5rem);
  --about-pad-y: clamp(2.5rem, 6vw, 4.5rem);
  --about-gap: clamp(1.25rem, 3vw, 2rem);
  width: min(100% - var(--about-pad-x) * 2, var(--lh-content-max, 72rem));
  margin-inline: auto;
  padding-block: clamp(1.5rem, 4vw, 2.5rem) var(--about-pad-y);
  color: var(--lh-text, #1a1a1a);
}

.about-kicker {
  margin: 0 0 0.65rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lh-eyebrow, #3b1a5a);
}

.about-kicker--on-dark {
  color: var(--lh-eyebrow-on-dark, rgba(255, 255, 255, 0.78));
}

.about-brand {
  margin: 0 0 0.35rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--lh-primary, #5c308f);
}

.about-title {
  margin: 0 0 0.85rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.85rem, 4.5vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.05;
  max-width: 16ch;
  color: var(--lh-text, #1a1a1a);
}

.about-lead,
.about-section__lead {
  margin: 0;
  max-width: 38rem;
  font-size: clamp(0.98rem, 1.6vw, 1.08rem);
  line-height: 1.55;
  color: var(--lh-text-muted, #3d3d3d);
}

.about-hero {
  display: grid;
  gap: var(--about-gap);
  margin-bottom: clamp(2.5rem, 7vw, 4.5rem);
}

.about-hero__media {
  margin: 0;
  overflow: hidden;
  border-radius: var(--lh-radius-xl, 2rem);
  background: var(--lh-media-fallback, #e8e8e8);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  aspect-ratio: 16 / 9;
  min-height: 14rem;
}

.about-hero__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.about-hero__copy {
  display: grid;
  gap: 0;
  padding-block: 0.25rem;
}

.about-hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.35rem;
}

.about-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.65rem;
  align-items: baseline;
  margin: 1.15rem 0 0;
  font-size: 0.85rem;
  color: var(--lh-text-muted, #3d3d3d);
}

.about-hero__meta strong {
  color: var(--lh-text, #1a1a1a);
  font-weight: 700;
}

@media (min-width: 960px) {
  .about-hero {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    align-items: end;
    gap: clamp(1.75rem, 4vw, 3rem);
  }

  .about-hero__media {
    order: 2;
    aspect-ratio: 4 / 5;
    min-height: 26rem;
    max-height: 34rem;
  }

  .about-hero__copy {
    order: 1;
    padding-bottom: 0.5rem;
  }
}

.about-section {
  padding-block: var(--about-pad-y);
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-section--band {
  margin-inline: calc(var(--about-pad-x) * -1);
  padding-inline: var(--about-pad-x);
  background: color-mix(in srgb, var(--lh-bg, #f2f2f2) 88%, var(--lh-text, #1a1a1a) 12%);
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  border-bottom: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-section__title {
  margin: 0 0 0.75rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.55rem, 3.2vw, 2.35rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.1;
  max-width: 18ch;
  color: var(--lh-text, #1a1a1a);
}

.about-section__lead {
  margin-bottom: 1.75rem;
}

.about-pillars {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.85rem;
}

.about-pillar {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.9rem;
  align-items: start;
  padding: 1.1rem 1.15rem;
  border-radius: var(--lh-radius-lg, 1.5rem);
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  color: var(--lh-text, #1a1a1a);
}

.about-pillar__icon {
  display: grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  border-radius: 0.75rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 12%, transparent);
  color: var(--lh-primary, #5c308f);
}

.about-pillar h3,
.about-promise h3 {
  margin: 0 0 0.35rem;
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--lh-text, #1a1a1a);
}

.about-pillar p,
.about-promise p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--lh-text-muted, #3d3d3d);
}

@media (min-width: 800px) {
  .about-pillars {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.about-promise {
  list-style: none;
  margin: 0 0 1.25rem;
  padding: 0;
  display: grid;
  gap: 1rem;
  max-width: 40rem;
}

.about-promise li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: start;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.about-promise li:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.about-promise__num {
  display: grid;
  place-items: center;
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--lh-primary-fg, #fff);
  background: var(--lh-primary, #5c308f);
}

.about-cities {
  list-style: none;
  margin: 0 0 1.25rem;
  padding: 0;
  display: grid;
  gap: 0;
  max-width: 28rem;
}

.about-cities li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: baseline;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  font-size: 0.98rem;
}

.about-cities strong {
  font-weight: 700;
  color: var(--lh-text, #1a1a1a);
}

.about-cities span {
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--lh-text-muted, #3d3d3d);
}

.about-cities span[data-status='live'] {
  color: var(--lh-success, #10b981);
}

.about-link {
  display: inline-block;
  margin-top: 0.25rem;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--lh-primary, #5c308f);
  text-decoration: none;
}

.about-link:hover {
  text-decoration: underline;
  color: var(--lh-primary-hover, #3b1a5a);
}

.about-section--cta {
  border-top: 0;
  padding-top: clamp(2rem, 5vw, 3rem);
}

.about-cta {
  padding: clamp(1.75rem, 4vw, 2.75rem);
  border-radius: var(--lh-radius-shell, 2.5rem);
  background: var(--lh-inverse, #3b1a5a);
  color: var(--lh-inverse-fg, #fff);
  border: 1px solid var(--lh-inverse-border, rgba(255, 255, 255, 0.2));
}

.about-cta__title {
  margin: 0 0 0.65rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.45rem, 3vw, 2.1rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.1;
  color: var(--lh-inverse-fg, #fff);
  max-width: 18ch;
}

.about-cta__lead {
  margin: 0;
  max-width: 36rem;
  font-size: 0.98rem;
  line-height: 1.5;
  color: var(--lh-inverse-muted, #f3eef8);
}

.about-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.35rem;
}

.about-entity {
  margin: 1.35rem 0 0;
  max-width: 40rem;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--lh-text-muted, #3d3d3d);
}

/* Ghost on inverse CTA needs readable contrast in both themes */
.about-cta :deep(.lh-btn--ghost) {
  background: transparent;
  color: var(--lh-inverse-fg, #fff);
  border-color: var(--lh-inverse-border, rgba(255, 255, 255, 0.35));
}

.about-cta :deep(.lh-btn--ghost:hover) {
  background: rgba(255, 255, 255, 0.1);
}
</style>
