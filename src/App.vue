<script setup lang="ts">
import DesignStage from '@/components/DesignStage.vue'

defineOptions({ name: 'App' })
</script>

<template>
  <DesignStage>
    <RouterView />
  </DesignStage>
</template>
