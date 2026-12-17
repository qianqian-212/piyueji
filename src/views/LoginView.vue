<script setup lang="ts">
import { useRouter } from 'vue-router'
import QrLoginCard from '@/components/login/QrLoginCard.vue'
import { LOGIN_QR_VALUE } from '@/constants/loginQr'

defineOptions({ name: 'LoginView' })

const router = useRouter()

function enterHome(): void {
  void router.push({ name: 'home' })
}
</script>

<template>
  <main class="login">
    <h1 class="title">智慧批阅机</h1>
    <p class="hint">请用手机微信扫码登录</p>
    <QrLoginCard class="qr" :value="LOGIN_QR_VALUE" @scanned="enterHome" />
    <p class="footer">登录后可使用：扫描录题、扫描学生卷、试卷打印。</p>
  </main>
</template>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 1920px;
  height: 1080px;
  padding-top: 122px;
  background: linear-gradient(180deg, #ecf4ff 0%, #eef6ff 16%, #f4f9ff 42%, #fbfcff 72%, #ffffff 100%);
}

.title {
  margin: 0;
  color: #1b72f5;
  font-family: 'Alimama FangYuanTi VF', 'PingFang SC', sans-serif;
  font-size: 96px;
  font-weight: 700;
  font-variation-settings: 'wght' 700, 'BEVL' 100;
  line-height: 1;
  letter-spacing: 1px;
}

.hint {
  margin: 110px 0 0;
  color: #222222;
  font-size: 36px;
  font-weight: 500;
  line-height: 1;
}

.qr {
  margin-top: 40px;
}

.footer {
  margin: 166px 0 0;
  color: #222222;
  font-size: 30px;
  font-weight: 400;
  line-height: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .title,
  .hint,
  .qr,
  .footer {
    animation: rise 0.55s ease both;
  }

  .hint {
    animation-delay: 0.08s;
  }

  .qr {
    animation-delay: 0.14s;
  }

  .footer {
    animation-delay: 0.2s;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
