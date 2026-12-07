<template>
  <footer id="contacts" ref="rootRef" class="lh-footer lh-page lh-reveal">
    <div class="lh-footer__top">
      <div class="lh-footer__brand">
        <RouterLink to="/" class="lh-footer__logo-link" aria-label="KkooApp Home">
          <img
            :src="brandLogoSrc"
            class="lh-footer__logo"
            :alt="houseCopy.brand"
            width="128"
            height="40"
          />
        </RouterLink>
        <p class="lh-footer__tagline">{{ t('landingHouse.footer.meta') }}</p>
        <a class="lh-footer__phone" :href="houseCopy.phoneHref">{{ houseCopy.phone }}</a>
        <ul class="lh-footer__social" role="list">
          <li v-for="s in companySocialLinks" :key="s.key">
            <a
              :href="s.href"
              class="lh-footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="s.label"
            >
              <Icon :icon="s.icon" width="18" height="18" />
            </a>
          </li>
        </ul>
      </div>

      <div class="lh-footer__columns">
        <nav class="lh-footer__col" :aria-label="t('landing.footerProduct')">
          <h2 class="lh-footer__heading">{{ t('landing.footerProduct') }}</h2>
          <ul role="list">
            <li>
              <RouterLink to="/">Home</RouterLink>
            </li>
            <li v-for="item in productNav" :key="item.id">
              <a :href="sectionHref(item.id)" @click="onFooterNavClick(item.id, $event)">
                {{ t(`landingHouse.nav.${item.id}`) }}
              </a>
            </li>
          </ul>
        </nav>

        <nav class="lh-footer__col" :aria-label="t('landing.footerCompany')">
          <h2 class="lh-footer__heading">{{ t('landing.footerCompany') }}</h2>
          <ul role="list">
            <li v-for="item in companyLinks" :key="item.name">
              <RouterLink :to="{ name: item.name }">{{ t(item.labelKey) }}</RouterLink>
            </li>
          </ul>
        </nav>

        <nav class="lh-footer__col" :aria-label="t('trust.supportHeading')">
          <h2 class="lh-footer__heading">{{ t('trust.supportHeading') }}</h2>
          <ul role="list">
            <li v-for="item in supportLinks" :key="item.name">
              <RouterLink :to="{ name: item.name }">{{ t(item.labelKey) }}</RouterLink>
            </li>
          </ul>
        </nav>

        <nav class="lh-footer__col" :aria-label="t('trust.legalHeading')">
          <h2 class="lh-footer__heading">{{ t('trust.legalHeading') }}</h2>
          <ul role="list">
            <li v-for="item in legalLinks" :key="item.name">
              <RouterLink :to="{ name: item.name }">{{ t(item.labelKey) }}</RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>

    <div class="lh-footer__meta">
      <div class="lh-footer__meta-main">
        <span>{{ t('trust.copyrightLine', { year, entity: companyLegal.legalEntity, brela: companyLegal.brelaNumber }) }}</span>
        <span class="lh-footer__entity">{{ companyLegal.officeAddress }}</span>
      </div>
      <div class="lh-footer__meta-tools">
        <small class="lh-footer__credit">
          {{ t('landing.footerDevelopedBy') }}
          <a href="https://neotelabs.co.tz/" target="_blank" rel="noopener noreferrer">{{
            t('landing.footerAgencyName')
          }}</a>
        </small>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useI18n } from 'vue-i18n'
import { houseCopy, houseLogoDark, houseLogoLight } from '@/config/landing-house'
import { companyLegal, companySocialLinks } from '@/config/company-trust'
import { useLandingScroll } from '@/composables/useLandingScroll'
import { useHouseReveal } from '@/composables/useHouseReveal'
import { useLayoutStore } from '@/stores/layout'

const { t } = useI18n()
const { layout } = storeToRefs(useLayoutStore())
const { sectionHref, onAnchorClick } = useLandingScroll()

const brandLogoSrc = computed(() => (layout.value.theme === 'dark' ? houseLogoDark : houseLogoLight))

const productNav = computed(() =>
  (['buy', 'sell', 'pos', 'business', 'ride', 'earn'] as const).map((id) => ({ id })),
)

const companyLinks = [
  { name: 'pages.about', labelKey: 'trust.navAbout' },
  { name: 'pages.safety', labelKey: 'trust.navSafety' },
  { name: 'pages.coverage', labelKey: 'trust.navCoverage' },
  { name: 'pages.careers', labelKey: 'landing.footerCareers' },
  { name: 'pages.partner-register', labelKey: 'landing.footerPartnerApi' },
] as const

const supportLinks = [
  { name: 'pages.support', labelKey: 'trust.navSupportHub' },
  { name: 'pages.support-buyers', labelKey: 'trust.navSupportBuyers' },
  { name: 'pages.support-sellers', labelKey: 'trust.navSupportSellers' },
  { name: 'pages.support-riders', labelKey: 'trust.navSupportRiders' },
  { name: 'pages.support-restaurants', labelKey: 'trust.navSupportRestaurants' },
  { name: 'pages.community', labelKey: 'landing.navCommunity' },
] as const

const legalLinks = [
  { name: 'pages.terms', labelKey: 'landing.footerTermsOfUse' },
  { name: 'pages.privacy', labelKey: 'landing.footerPrivacyPolicy' },
  { name: 'pages.cookies', labelKey: 'landing.footerCookiePolicy' },
  { name: 'pages.refunds', labelKey: 'landing.footerRefundPolicy' },
  { name: 'pages.acceptable-use', labelKey: 'landing.footerAcceptableUse' },
  { name: 'pages.child-safety', labelKey: 'landing.footerChildSafety' },
  { name: 'pages.data-deletion', labelKey: 'landing.footerDataDeletion' },
] as const

function onFooterNavClick(id: string, event: MouseEvent) {
  onAnchorClick(id, event)
}

const rootRef = ref<HTMLElement | null>(null)
useHouseReveal(rootRef)

const year = new Date().getFullYear()
</script>
