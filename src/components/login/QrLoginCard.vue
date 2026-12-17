<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { createQrDataUrl } from '@/utils/createQrDataUrl'

defineOptions({ name: 'QrLoginCard' })

const props = defineProps<{
  /** 编码进二维码的登录内容 */
  value: string
}>()

const emit = defineEmits<{
  /** 扫码成功，进入首页 */
  scanned: []
}>()

const qrSrc = ref('')

async function renderQr(value: string): Promise<void> {
  qrSrc.value = await createQrDataUrl(value)
}

onMounted(() => {
  void renderQr(props.value)
})
</script>

<template>
  <button class="card" type="button" aria-label="微信扫码登录" @click="emit('scanned')">
    <img v-if="qrSrc" class="code" :src="qrSrc" alt="" />
  </button>
</template>

<style scoped>
.card {
  display: grid;
  place-items: center;
  width: 400px;
  height: 400px;
  padding: 20px;
  border: 0;
  border-radius: 36px;
  background: #ffffff;
  box-shadow: 0 10px 28px rgba(176, 198, 226, 0.22);
  cursor: pointer;
}

.code {
  display: block;
  width: 360px;
  height: 360px;
}
</style>
