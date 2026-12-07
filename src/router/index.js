import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/aboutme',
      name: 'aboutme',
      component: () => import('../views/AboutMeView.vue'),
    },
    {
      path: '/projects',
      name: 'project-list',
      component: () => import('../views/ProjectListView.vue'),
    },
    {
      path: '/projects/:slug',
      name: 'ProjectView',
      component: () => import('../views/ProjectView.vue'),
    },
    {
      path: '/show-cases/sisu',
      name: 'showcase-sisu',
      meta: { hideNav: true },
      component: () => import('../views/show-cases/SisuView.vue'),
    },
  ],
})

export default router
