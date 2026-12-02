<template>
  <div class="buyer-xp buyer-wallet buyer-wallet--retired">
    <header class="buyer-wallet__hero">
      <p class="buyer-wallet__overline">Payments</p>
      <h1 class="buyer-wallet__balance-label">In-app wallet retired</h1>
      <p class="buyer-wallet__tagline">
        KKOO does not hold customer money. Pay at checkout with mobile money or card — funds stay with licensed banks and payment providers.
      </p>
      <RouterLink class="btn btn-primary mt-3" :to="{ name: 'buyer.payments' }">Go to My payments</RouterLink>
    </header>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
