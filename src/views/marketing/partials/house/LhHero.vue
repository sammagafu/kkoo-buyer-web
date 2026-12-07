<template>
  <section id="top" ref="rootRef" class="lh-hero lh-hero--billboard lh-page lh-reveal is-visible">
    <div class="lh-hero__shell">
      <div class="lh-hero__grid">
        <div class="lh-hero__copy">
          <div class="lh-hero__billboard">
            <p class="lh-hero__brand">{{ t('landingHouse.hero.brand') }}</p>
            <h1>{{ t('landingHouse.hero.title') }}</h1>
          </div>
          <div class="lh-hero__close">
            <p class="lh-hero__lead">{{ t('landingHouse.hero.lead') }}</p>
            <div class="lh-hero__cta">
              <LhButton
                as="router-link"
                :to="buyerRoutes.marketplace"
                variant="primary"
                size="lg"
                with-arrow
              >
                {{ t('landingHouse.ctaPrimary') }}
              </LhButton>
              <LhButton
                as="router-link"
                :to="buyerRoutes.signUp"
                variant="secondary"
                size="lg"
              >
                {{ t('landingHouse.ctaSecondary') }}
              </LhButton>
            </div>
            <p class="lh-hero__assurance">{{ t('landingHouse.hero.assurance') }}</p>
          </div>
        </div>

        <div class="lh-hero__visual">
          <img
            :src="heroImage.src"
            :srcset="heroImage.srcset"
            :sizes="heroImage.sizes"
            :alt="t('landingHouse.hero.imageAlt')"
            :width="heroImage.width"
            :height="heroImage.height"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { houseHeroImage as heroImage } from '@/config/landing-house'
import { buyerRoutes } from '@/config/landing-links'
import LhButton from './LhButton.vue'

const { t } = useI18n()
const rootRef = ref<HTMLElement | null>(null)
</script>

<style scoped>
.lh-hero {
  padding-block: clamp(1rem, 2.8vw, 2.25rem);
}

.lh-hero.lh-page {
  width: min(100% - clamp(1.25rem, 4.5vw, 4rem), var(--lh-content-max, 72rem));
}

.lh-hero__copy {
  container-type: inline-size;
  gap: clamp(0.85rem, 2vw, 1.35rem);
  padding: clamp(1.25rem, 2.6vw, 2.15rem) clamp(1.25rem, 2.6vw, 2.25rem);
}

.lh-hero__billboard {
  --lh-phi: 1.6180339887;
  --lh-hero-module: clamp(2.05rem, 5.2vw, 3.85rem);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(0.45rem, 1.2vw, 0.85rem);
  font-size: var(--lh-hero-module);
}

.lh-hero__brand {
  margin: 0;
  font-size: calc(1em / var(--lh-phi));
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1;
  color: var(--lh-primary, #5c308f);
}

.lh-hero h1 {
  display: block;
  margin: 0;
  max-width: 18ch;
  font-size: 1em;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.08;
  text-wrap: balance;
}

.lh-hero__close {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
}

.lh-hero__lead {
  margin: 0;
  max-width: 44ch;
  font-size: clamp(0.92rem, 1.3vw, 1.04rem);
  line-height: 1.48;
}

.lh-hero__cta {
  gap: 0.5rem;
  margin-top: 0.1rem;
}

.lh-hero__assurance {
  margin: 0;
  font-size: 0.82rem;
}

@media (min-width: 900px) {
  .lh-hero__copy {
    padding: clamp(1.75rem, 3vw, 2.75rem) clamp(1.65rem, 3vw, 2.5rem);
  }

  .lh-hero__grid {
    min-height: clamp(28rem, 62vh, 34rem);
  }
}

@media (max-width: 575px) {
  .lh-hero {
    padding-block: 0.75rem 1.25rem;
  }

  .lh-hero__copy {
    padding: 1.1rem 1.05rem;
    gap: 0.75rem;
  }

  .lh-hero__billboard {
    --lh-hero-module: clamp(1.85rem, 7.6vw, 2.45rem);
  }
}
</style>

