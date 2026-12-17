<script setup lang="ts">
import { useRouter } from 'vue-router'
import scanIcon from '@/assets/home/scan.png'
import HomeHeader from '@/components/home/HomeHeader.vue'
import { CURRENT_USER_NAME } from '@/constants/session'

defineOptions({ name: 'ScanPaperView' })

const router = useRouter()

function goBack(): void {
  void router.push({ name: 'home' })
}
</script>

<template>
  <main class="page">
    <HomeHeader
      :name="CURRENT_USER_NAME"
      action-label="返回"
      action-color="#3b86f7"
      @action="goBack"
    />
    <div class="body">
      <img class="illustration" :src="scanIcon" alt="" />
      <h1 class="title fangyuan">扫描学生卷</h1>
      <p class="desc">把学生答卷放进取纸口，机器自动逐张扫描，卷面OCR识别班级、姓名、学号</p>
      <button class="start" type="button">开始扫描</button>
    </div>
  </main>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  width: 1920px;
  height: 1080px;
  padding: 60px 100px 80px;
  background: linear-gradient(180deg, #ecf4ff 0%, #eef6ff 16%, #f4f9ff 42%, #fbfcff 72%, #ffffff 100%);
}

.body {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 36px;
}

.illustration {
  width: 320px;
  height: 280px;
  object-fit: contain;
}

.title {
  margin: 56px 0 0;
  color: #222222;
  font-size: 58px;
  line-height: 1;
}

.desc {
  margin: 32px 0 0;
  color: #222222;
  font-size: 30px;
  font-weight: 400;
  line-height: 1;
}

.start {
  width: 600px;
  height: 160px;
  margin-top: 72px;
  border: 0;
  border-radius: 40px;
  background: #1a73f6;
  color: #ffffff;
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
  font-size: 44px;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
}
</style>
