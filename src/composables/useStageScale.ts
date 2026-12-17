import { onBeforeUnmount, onMounted, ref } from 'vue'
import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'

/**
 * 按视口短边把 1920×1080 画布等比缩放到一屏内。
 * 终端分辨率变化时布局不重排，只改变缩放比。
 */
export function useStageScale() {
  const scale = ref(1)

  function updateScale(): void {
    scale.value = Math.min(
      window.innerWidth / STAGE_WIDTH,
      window.innerHeight / STAGE_HEIGHT,
    )
  }

  onMounted(() => {
    updateScale()
    window.addEventListener('resize', updateScale)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', updateScale)
  })

  return { scale }
}
