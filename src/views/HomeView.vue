<script setup lang="ts">
import { useRouter } from 'vue-router'
import ActionCard from '@/components/home/ActionCard.vue'
import HomeHeader from '@/components/home/HomeHeader.vue'
import { HOME_ACTIONS } from '@/constants/homeActions'
import { CURRENT_USER_NAME } from '@/constants/session'

defineOptions({ name: 'HomeView' })

const router = useRouter()

function logout(): void {
  void router.push({ name: 'login' })
}

function openAction(routeName: string | undefined): void {
  if (!routeName) return
  void router.push({ name: routeName })
}
</script>

<template>
  <main class="home">
    <HomeHeader
      :name="CURRENT_USER_NAME"
      action-label="退出登录"
      action-color="#fa5a6c"
      @action="logout"
    />
    <section class="cards" aria-label="批阅功能">
      <ActionCard
        v-for="action in HOME_ACTIONS"
        :key="action.id"
        :label="action.label"
        :icon="action.icon"
        :gradient="action.gradient"
        @select="openAction(action.routeName)"
      />
    </section>
  </main>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  width: 1920px;
  height: 1080px;
  padding: 60px 100px 100px;
  background: linear-gradient(180deg, #ecf4ff 0%, #eef6ff 16%, #f4f9ff 42%, #fbfcff 72%, #ffffff 100%);
}

.cards {
  display: flex;
  flex: 1;
  gap: 40px;
  min-height: 0;
  margin-top: 60px;
}
</style>
