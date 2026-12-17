<script setup lang="ts">
defineOptions({ name: 'UserAvatar' })
</script>

<template>
  <svg class="avatar" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill="#e6eaf1" />
    <circle cx="32" cy="25" r="9" fill="#f8f9fb" />
    <path d="M14 54c3.4-12.2 10.2-17.5 18-17.5S46.6 41.8 50 54" fill="#f8f9fb" />
  </svg>
</template>

<style scoped>
.avatar {
  display: block;
  width: 72px;
  height: 72px;
}
</style>
