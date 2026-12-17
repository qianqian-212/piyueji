<script setup lang="ts">
defineOptions({ name: 'ActionCard' })

defineProps<{
  /** 功能名称 */
  label: string
  /** 卡片插图地址 */
  icon: string
  /** 卡片纵向渐变 */
  gradient: string
}>()

const emit = defineEmits<{
  select: []
}>()
</script>

<template>
  <button class="card" type="button" :style="{ background: gradient }" @click="emit('select')">
    <img class="icon" :src="icon" alt="" />
    <span class="label">{{ label }}</span>
  </button>
</template>

<style scoped>
.card {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: 96px 32px 128px;
  border: 0;
  border-radius: 48px;
  box-shadow: 0 18px 40px rgba(80, 110, 170, 0.14);
  cursor: pointer;
}

.icon {
  width: 360px;
  height: 360px;
  object-fit: contain;
}

.label {
  margin-top: auto;
  color: #ffffff;
  font-family: 'Alimama FangYuanTi VF', 'PingFang SC', sans-serif;
  font-size: 68px;
  font-weight: 700;
  font-variation-settings: 'wght' 700, 'BEVL' 100;
  line-height: 1;
  letter-spacing: 1px;
}
</style>
