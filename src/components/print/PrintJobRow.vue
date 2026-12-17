<script setup lang="ts">
import type { PrintJob } from '@/constants/printJobs'

defineOptions({ name: 'PrintJobRow' })

defineProps<{
  /** 一条待打印试卷 */
  job: PrintJob
  /** 当前是否选中 */
  selected: boolean
}>()

const emit = defineEmits<{
  select: []
}>()
</script>

<template>
  <button
    class="row"
    :class="{ 'row--selected': selected }"
    type="button"
    :aria-pressed="selected"
    @click="emit('select')"
  >
    <span class="title">{{ job.title }}</span>
    <span class="time">{{ job.time }}</span>
    <span class="paper">{{ job.paper }}</span>
    <span class="pages">{{ job.pages }}</span>
    <span class="mark" :class="{ 'mark--on': selected }" aria-hidden="true">
      <svg v-if="selected" viewBox="0 0 24 24">
        <path d="M5 12.5 9.2 17 19 7" />
      </svg>
    </span>
  </button>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px 120px 120px 44px;
  column-gap: 20px;
  align-items: center;
  width: 100%;
  height: 98px;
  padding: 0 40px;
  border: 3px solid transparent;
  border-radius: 18px;
  background: #ffffff;
  color: #222222;
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
  font-size: 36px;
  font-weight: 500;
  line-height: 1;
  text-align: left;
  cursor: pointer;
}

.title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row--selected {
  border-color: #2b7fff;
}

.mark {
  justify-self: end;
  width: 44px;
  height: 44px;
  border: 3px solid #d5d8de;
  border-radius: 50%;
}

.mark--on {
  display: grid;
  place-items: center;
  border: 0;
  background: #1a73f6;
}

.mark svg {
  width: 26px;
  height: 26px;
  fill: none;
  stroke: #ffffff;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
