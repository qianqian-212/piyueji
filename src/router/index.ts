import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import RecordQuestionView from '@/views/RecordQuestionView.vue'
import PrintPaperView from '@/views/PrintPaperView.vue'
import ScanPaperView from '@/views/ScanPaperView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'login', component: LoginView },
    { path: '/home', name: 'home', component: HomeView },
    { path: '/record', name: 'record', component: RecordQuestionView },
    { path: '/scan-paper', name: 'scan-paper', component: ScanPaperView },
    { path: '/print', name: 'print', component: PrintPaperView },
  ],
})
