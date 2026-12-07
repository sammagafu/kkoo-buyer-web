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
  padding-block: clamp(1.25rem, 3vw, 2.5rem);
}

.lh-hero.lh-page {
  width: min(100% - (var(--lh-page-pad, clamp(1rem, 3vw, 1.75rem)) * 2), var(--lh-content-max, 75rem));
  padding-inline: 0;
}

.lh-hero__copy {
  container-type: inline-size;
  gap: clamp(0.95rem, 2vw, 1.45rem);
  padding: clamp(1.35rem, 2.8vw, 2.25rem) clamp(1.35rem, 2.8vw, 2.35rem);
}

.lh-hero__billboard {
  --lh-phi: 1.6180339887;
  --lh-hero-module: clamp(2.05rem, 5.2vw, 3.85rem);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(0.5rem, 1.2vw, 0.9rem);
  font-size: var(--lh-hero-module);
}

.lh-hero__brand {
  margin: 0;
  font-size: calc(1em / var(--lh-phi));
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.08;
  color: var(--kkoo-primary-text, var(--lh-primary, #5C308F));
}

.lh-hero h1 {
  display: block;
  margin: 0;
  max-width: 19ch;
  font-size: 1em;
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.1;
  text-wrap: balance;
}

.lh-hero__close {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.lh-hero__lead {
  margin: 0;
  max-width: 44ch;
  font-size: clamp(0.98rem, 1.35vw, 1.1rem);
  font-weight: 500;
  line-height: 1.58;
}

.lh-hero__cta {
  gap: 0.65rem;
  margin-top: 0.15rem;
}

.lh-hero__assurance {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.45;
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

