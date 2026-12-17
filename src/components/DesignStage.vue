<script setup lang="ts">
import { computed } from 'vue'
import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'
import { useStageScale } from '@/composables/useStageScale'

defineOptions({ name: 'DesignStage' })

const { scale } = useStageScale()

const frameStyle = computed(() => ({
  width: `${STAGE_WIDTH * scale.value}px`,
  height: `${STAGE_HEIGHT * scale.value}px`,
}))

const canvasStyle = computed(() => ({
  width: `${STAGE_WIDTH}px`,
  height: `${STAGE_HEIGHT}px`,
  transform: `scale(${scale.value})`,
}))
</script>

<template>
  <div class="viewport">
    <div class="frame" :style="frameStyle">
      <div class="canvas" :style="canvasStyle">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.viewport {
  display: grid;
  width: 100%;
  height: 100%;
  place-items: center;
  overflow: hidden;
  background: #ecf4ff;
}

.frame {
  position: relative;
  overflow: hidden;
}

.canvas {
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: top left;
}
</style>
