<script setup lang="ts">
import { useRouter } from 'vue-router'
import HomeHeader from '@/components/home/HomeHeader.vue'
import { CURRENT_USER_NAME } from '@/constants/session'

defineOptions({ name: 'RecordQuestionView' })

interface RecordMode {
  id: string
  label: string
}

const RECORD_MODES: RecordMode[] = [
  { id: 'combined', label: '题卡合一' },
  { id: 'separated', label: '题卡分离' },
]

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
      <h1 class="title fangyuan">扫描录题</h1>
      <p class="desc">把练习册/试卷放进取纸口，选择录题方式</p>
      <div class="options">
        <button v-for="mode in RECORD_MODES" :key="mode.id" class="option" type="button">
          <span class="preview" />
          <span class="option-name">{{ mode.label }}</span>
        </button>
      </div>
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
  margin-top: 24px;
}

.title {
  margin: 0;
  color: #222222;
  font-size: 58px;
  line-height: 1;
}

.desc {
  margin: 28px 0 0;
  color: #222222;
  font-size: 30px;
  font-weight: 400;
  line-height: 1;
}

.options {
  display: flex;
  gap: 60px;
  margin-top: 64px;
}

.option {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 600px;
  padding: 80px 0 72px;
  border: 0;
  border-radius: 40px;
  background: #ffffff;
  box-shadow: 0 16px 40px rgba(176, 196, 226, 0.22);
  cursor: pointer;
}

.preview {
  width: 280px;
  height: 280px;
  border-radius: 20px;
  background: #d9d9d9;
}

.option-name {
  margin-top: 48px;
  color: #222222;
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
  font-size: 46px;
  font-weight: 600;
  line-height: 1;
}
</style>
