<template>
  <MarketingLayout>
    <VerticalHero
      :eyebrow="t('trust.aboutKicker')"
      :title="t('trust.aboutBrand')"
      :title-accent="t('trust.aboutTitle')"
      :lead="t('trust.aboutLead')"
      :image="heroImage.src"
      :srcset="heroImage.srcset"
      :sizes="heroImage.sizes"
      :image-alt="t('trust.aboutImageAlt')"
      :badge-label="t('trust.aboutBadgeLabel')"
      :badge-title="t('trust.aboutBadgeTitle')"
    >
      <template #actions>
        <LhButton as="router-link" :to="buyerRoutes.marketplace" variant="primary" size="lg" with-well>
          {{ t('trust.aboutCtaShop') }}
        </LhButton>
        <LhButton as="router-link" :to="buyerRoutes.merchant" variant="ghost" size="lg">
          {{ t('trust.aboutCtaSell') }}
        </LhButton>
      </template>
    </VerticalHero>

    <MkSection
      :kicker="t('trust.aboutStoryKicker')"
      :title="t('trust.aboutStoryTitle')"
      :lead="t('trust.aboutStoryBody')"
      head-mega
    />

    <MkSection
      :kicker="t('trust.aboutWhatTitle')"
      :title="t('trust.aboutBuildTitle')"
      :lead="t('trust.aboutWhatBody')"
      section-class="mk-band"
      head-mega
    >
      <MkFeatureList :items="buildItems" />
    </MkSection>

    <MkSection
      :kicker="t('trust.aboutWhyTitle')"
      :title="t('trust.aboutPromiseTitle')"
      :lead="t('trust.aboutWhyBody')"
      head-mega
    >
      <MkFeatureList :items="promiseItems" />
      <p class="about-note">
        <RouterLink :to="buyerRoutes.safety">{{ t('trust.aboutSafetyLink') }}</RouterLink>
      </p>
    </MkSection>

    <MkSection
      :kicker="t('trust.coverageKicker')"
      :title="t('trust.aboutCitiesTitle')"
      :lead="t('trust.aboutCitiesLead')"
      section-class="mk-band"
      head-mega
    >
      <ul class="about-cities" role="list">
        <li v-for="city in featuredCities" :key="city.name">
          <strong>{{ city.name }}</strong>
          <span>{{ t(`trust.coverageStatus.${city.status}`) }}</span>
        </li>
      </ul>
      <p class="about-note">
        <RouterLink :to="buyerRoutes.coverage">{{ t('trust.aboutCoverageLink') }}</RouterLink>
      </p>
    </MkSection>

    <MkSection>
      <MkCtaPanel
        :kicker="t('trust.aboutCtaKicker')"
        :title="t('trust.aboutCtaTitle')"
        :lead="t('trust.aboutCtaLead')"
      >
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
      </MkCtaPanel>
      <p class="about-entity">
        {{
          t('trust.aboutEntity', {
            entity: companyLegal.legalEntity,
            place: companyLegal.jurisdiction,
            brela: companyLegal.brela,
          })
        }}
      </p>
    </MkSection>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import VerticalHero from '@/views/marketing/components/VerticalHero.vue'
import MkSection from '@/views/marketing/components/toolkit/MkSection.vue'
import MkFeatureList from '@/views/marketing/components/toolkit/MkFeatureList.vue'
import MkCtaPanel from '@/views/marketing/components/toolkit/MkCtaPanel.vue'
import LhButton from '@/views/marketing/partials/house/LhButton.vue'
import { companyLegal, coverageCities } from '@/config/company-trust'
import { buyerRoutes } from '@/config/landing-links'
import { serviceCardImage } from '@/config/landing-images'

const { t } = useI18n()
const heroImage = serviceCardImage('shop')

const buildItems = computed(() =>
  [1, 2, 3].map((n) => ({
    icon: ['solar:bag-smile-linear', 'solar:shop-2-linear', 'solar:delivery-linear'][n - 1],
    title: t(`trust.aboutBuild.${n}.title`),
    copy: t(`trust.aboutBuild.${n}.copy`),
  })),
)

const promiseItems = computed(() =>
  [1, 2, 3].map((n) => ({
    icon: ['solar:shield-check-linear', 'solar:map-point-linear', 'solar:hand-heart-linear'][n - 1],
    title: t(`trust.aboutPromise.${n}.title`),
    copy: t(`trust.aboutPromise.${n}.copy`),
  })),
)

const featuredCities = computed(() =>
  coverageCities.flatMap((group) => group.cities).filter((c) => c.status === 'live' || c.status === 'expanding').slice(0, 4),
)
</script>

<style scoped>
.about-note {
  margin: 1.25rem 0 0;
  font-size: 0.95rem;
  font-weight: 600;
}

.about-note a {
  color: var(--lh-eyebrow, #3b1a5a);
  text-decoration: none;
}

.about-note a:hover {
  text-decoration: underline;
}

.about-cities {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.75rem;
  max-width: 28rem;
}

.about-cities li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  font-size: 0.95rem;
}

.about-cities strong {
  font-weight: 700;
  color: var(--lh-text, #1a1a1a);
}

.about-cities span {
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.55));
  font-weight: 600;
  font-size: 0.85rem;
}

.about-entity {
  margin: 1.5rem 0 0;
  max-width: 40rem;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.55));
}
</style>
