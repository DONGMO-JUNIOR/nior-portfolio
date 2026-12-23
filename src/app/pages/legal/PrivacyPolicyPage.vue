<script setup lang="ts">
import LegalPage from './LegalPage.vue'
import { privacyPolicy } from './legalContent'
</script>

<template>
  <LegalPage :content="privacyPolicy" translation-key="privacy" />
</template>
