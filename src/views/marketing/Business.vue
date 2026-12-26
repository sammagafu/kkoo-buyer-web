<template>
  <MarketingLayout>
    <VerticalHero
      :eyebrow="t('businessPage.hero.eyebrow')"
      :title="t('business.heroTitle')"
      :title-accent="t('business.heroTitleAccent')"
      :lead="t('business.heroDesc')"
      :image="shopImage.src"
      :srcset="shopImage.srcset"
      :sizes="shopImage.sizes"
      :image-alt="t('businessPage.hero.imageAlt')"
      :badge-label="t('businessPage.hero.overlayKicker')"
      :badge-title="t('businessPage.hero.overlayTitle')"
    >
      <template #actions>
        <LhButton as="a" :href="bizSellerDashboardUrl" variant="primary" size="lg" with-well>
          {{ t('businessPage.hero.ctaRegister') }}
        </LhButton>
        <LhButton as="router-link" :to="buyerRoutes.merchant" variant="ghost" size="lg">
          {{ t('businessPage.hero.ctaExploreMerchantTools') }}
        </LhButton>
      </template>
    </VerticalHero>

    <p class="ex-signin">
      {{ t('businessPage.hero.alreadyRegistered') }}
      <a :href="bizSignInUrl">{{ t('businessPage.hero.signIn') }}</a>
      <span aria-hidden="true"> · </span>
      <span>{{ t('businessPage.hero.otpWhatsApp') }}</span>
    </p>

    <MkSection
      :kicker="t('businessPage.sections.capabilities.kicker')"
      :title="t('businessPage.sections.capabilities.title')"
      :lead="t('businessPage.sections.capabilities.copy')"
      head-mega
    >
      <MkFeatureList :items="capabilities" />
    </MkSection>

    <MkSection
      :kicker="t('businessPage.sections.operatingFlow.kicker')"
      :title="t('businessPage.sections.operatingFlow.title')"
      :lead="t('businessPage.sections.operatingFlow.copy')"
      section-class="mk-band"
      head-mega
    >
      <MkProcessGrid :items="operatingFlowItems" />
    </MkSection>

    <MkSection
      :kicker="t('businessPage.businessTypes.kicker')"
      :title="t('businessPage.businessTypes.title')"
      :lead="t('businessPage.businessTypes.copy')"
      head-mega
    >
      <MkProcessGrid :items="businessTypeItems" :numbered="false" />
    </MkSection>

    <MkSection
      :kicker="t('businessPage.faqs.kicker')"
      :title="t('businessPage.faqs.title')"
      section-class="mk-band"
      head-mega
    >
      <div class="mk-faq">
        <details v-for="faq in faqs" :key="faq.question">
          <summary>{{ faq.question }}</summary>
          <p>{{ faq.answer }}</p>
        </details>
      </div>
    </MkSection>

    <MkSection>
      <MkCtaPanel
        :kicker="t('businessPage.sections.cta.kicker')"
        :title="t('businessPage.sections.cta.title')"
        :lead="t('businessPage.sections.cta.copy')"
      >
        <LhButton as="a" :href="bizSellerDashboardUrl" variant="on-dark" size="lg" with-well>
          {{ t('businessPage.hero.ctaRegister') }}
        </LhButton>
        <LhButton as="router-link" :to="buyerRoutes.merchant" variant="ghost" size="lg" class="lh-cta__ghost">
          {{ t('landing.navSell') }}
        </LhButton>
      </MkCtaPanel>
    </MkSection>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import MarketingLayout from './MarketingLayout.vue'
import VerticalHero from './components/VerticalHero.vue'
import MkSection from './components/toolkit/MkSection.vue'
import MkFeatureList from './components/toolkit/MkFeatureList.vue'
import MkProcessGrid from './components/toolkit/MkProcessGrid.vue'
import MkCtaPanel from './components/toolkit/MkCtaPanel.vue'
import LhButton from './partials/house/LhButton.vue'
import { bizSellerDashboardUrl, bizSignInUrl, buyerRoutes } from '@/config/landing-links'
import { serviceCardImage } from '@/config/landing-images'

const { t } = useI18n()
const shopImage = serviceCardImage('shop')

const capabilities = computed(() => [
  {
    icon: 'solar:shop-2-linear',
    tag: t('businessPage.capabilities.1.tag'),
    title: t('businessPage.capabilities.1.title'),
    copy: t('businessPage.capabilities.1.copy'),
  },
  {
    icon: 'solar:delivery-linear',
    tag: t('businessPage.capabilities.2.tag'),
    title: t('businessPage.capabilities.2.title'),
    copy: t('businessPage.capabilities.2.copy'),
  },
  {
    icon: 'solar:wallet-money-linear',
    tag: t('businessPage.capabilities.3.tag'),
    title: t('businessPage.capabilities.3.title'),
    copy: t('businessPage.capabilities.3.copy'),
  },
  {
    icon: 'solar:chart-square-linear',
    tag: t('businessPage.capabilities.4.tag'),
    title: t('businessPage.capabilities.4.title'),
    copy: t('businessPage.capabilities.4.copy'),
  },
])

const operatingFlowItems = computed(() =>
  [1, 2, 3, 4].map((n) => ({
    key: `flow-${n}`,
    title: t(`businessPage.operatingFlow.${n}.title`),
    copy: t(`businessPage.operatingFlow.${n}.copy`),
    icon: 'solar:arrow-right-linear',
  })),
)

const businessTypeIcons: Record<string, string> = {
  restaurant: 'solar:chef-hat-linear',
  store: 'solar:cart-large-2-linear',
  retail: 'solar:bag-3-linear',
}

const businessTypeItems = computed(() =>
  ['restaurant', 'store', 'retail'].map((key) => ({
    key,
    title: t(`businessPage.businessTypes.${key}.title`),
    copy: t(`businessPage.businessTypes.${key}.copy`),
    icon: businessTypeIcons[key],
  })),
)

const faqs = computed(() =>
  [1, 2, 3, 4, 5].map((n) => ({
    question: t(`businessPage.faqs.${n}.q`),
    answer: t(`businessPage.faqs.${n}.a`),
  })),
)
</script>

<style scoped>
.ex-signin {
  width: min(100% - (var(--lh-page-pad, 1rem) * 2), var(--lh-content-max, 75rem));
  margin: 0 auto;
  padding: 1.25rem 0 0;
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
}

.ex-signin a {
  color: var(--lh-primary, #5c308f);
  font-weight: 600;
  text-decoration: none;
}

.ex-signin a:hover {
  text-decoration: underline;
}

.mk-faq {
  display: grid;
  gap: 0.75rem;
}

.mk-faq details {
  border-radius: 1rem;
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  background: var(--lh-surface, #fff);
}

.mk-faq summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 1.35rem;
  cursor: pointer;
  font-family: var(--lh-font-display, var(--kkoo-font-display));
  font-weight: 600;
  color: var(--lh-text, #1a1a1a);
  list-style: none;
}

.mk-faq summary::-webkit-details-marker {
  display: none;
}

.mk-faq summary::after {
  content: '+';
  flex-shrink: 0;
  display: inline-grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  background: color-mix(in srgb, #5c308f 10%, transparent);
  color: #5c308f;
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1;
}

.mk-faq details[open] summary::after {
  content: '−';
}

.mk-faq p {
  margin: 0;
  padding: 0 1.35rem 1.2rem;
  line-height: 1.65;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
}

:root[data-bs-theme='dark'] .mk-faq summary::after {
  background: rgba(183, 148, 240, 0.14);
  color: #d4b4f7;
}
</style>
