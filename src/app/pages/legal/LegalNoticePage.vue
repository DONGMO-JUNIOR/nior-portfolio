<script setup lang="ts">
import LegalPage from './LegalPage.vue'
import { legalNotice } from './legalContent'
</script>

<template>
  <LegalPage :content="legalNotice" translation-key="notice" />
</template>
