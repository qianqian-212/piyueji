<script setup lang="ts">
import UserAvatar from '@/components/home/UserAvatar.vue'

defineOptions({ name: 'HomeHeader' })

defineProps<{
  /** 当前登录用户姓名 */
  name: string
  /** 右侧按钮文案 */
  actionLabel: string
  /** 右侧按钮文字颜色 */
  actionColor: string
}>()

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <header class="header">
    <div class="user">
      <UserAvatar />
      <span class="name">{{ name }}</span>
    </div>
    <button class="action" type="button" :style="{ color: actionColor }" @click="emit('action')">
      {{ actionLabel }}
    </button>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100px;
}

.user {
  display: flex;
  align-items: center;
  gap: 20px;
}

.name {
  color: #24272b;
  font-size: 44px;
  font-weight: 600;
  line-height: 1;
}

.action {
  height: 72px;
  padding: 0 32px;
  border: 0;
  border-radius: 999px;
  background: #ffffff;
  font: inherit;
  font-size: 28px;
  font-weight: 500;
  line-height: 1;
  box-shadow: 0 8px 24px rgba(170, 186, 214, 0.28);
  cursor: pointer;
}
</style>
