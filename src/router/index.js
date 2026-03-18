import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/HomePage.vue') },
  { path: '/form/:scene', name: 'Form', component: () => import('../views/NameForm.vue'), props: true },
  { path: '/result', name: 'Result', component: () => import('../views/ResultPage.vue') },
  { path: '/detail/:name', name: 'Detail', component: () => import('../views/DetailPage.vue'), props: true },
  { path: '/score', name: 'Score', component: () => import('../views/ScorePage.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
