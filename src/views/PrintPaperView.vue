<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import HomeHeader from '@/components/home/HomeHeader.vue'
import PrintJobRow from '@/components/print/PrintJobRow.vue'
import { PENDING_PRINT_COUNT, PRINT_JOBS } from '@/constants/printJobs'
import { CURRENT_USER_NAME } from '@/constants/session'

defineOptions({ name: 'PrintPaperView' })

const router = useRouter()
const selectedIds = ref<string[]>(PRINT_JOBS[0] ? [PRINT_JOBS[0].id] : [])

function goBack(): void {
  void router.push({ name: 'home' })
}

function toggleJob(id: string): void {
  const current = selectedIds.value
  selectedIds.value = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id]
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
      <div class="heading">
        <h1 class="title fangyuan">试卷打印</h1>
        <p class="pending">待打印：{{ PENDING_PRINT_COUNT }}份</p>
      </div>
      <div class="list">
        <PrintJobRow
          v-for="job in PRINT_JOBS"
          :key="job.id"
          :job="job"
          :selected="selectedIds.includes(job.id)"
          @select="toggleJob(job.id)"
        />
      </div>
      <button class="print" type="button">打印</button>
    </div>
  </main>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  width: 1920px;
  height: 1080px;
  padding: 60px 100px 72px;
  background: linear-gradient(180deg, #ecf4ff 0%, #eef6ff 16%, #f4f9ff 42%, #fbfcff 72%, #ffffff 100%);
}

.body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  min-height: 0;
  margin-top: 8px;
}

.heading {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 88px;
}

.title {
  margin: 0;
  color: #222222;
  font-size: 58px;
  line-height: 1;
}

.pending {
  position: absolute;
  right: 0;
  margin: 0;
  color: #222222;
  font-size: 30px;
  font-weight: 400;
  line-height: 1;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  margin-top: 28px;
}

.print {
  width: 600px;
  height: 160px;
  margin-top: auto;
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
