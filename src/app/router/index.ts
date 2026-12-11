import { createRouter, createWebHistory } from 'vue-router'

import DefaultLayout from '../layouts/DefaultLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('../pages/home/HomePage.vue'),
        },
        {
          path: 'a-propos',
          name: 'about',
          component: () => import('../pages/about/AboutPage.vue'),
        },
        {
          path: 'competences',
          name: 'skills',
          component: () => import('../pages/skills/SkillsPage.vue'),
        },
        {
          path: 'projets',
          name: 'projects',
          component: () => import('../pages/projects/ProjectsPage.vue'),
        },
        {
          path: '/projets/:slug',
          component: () => import('../pages/projects/ProjectDetailPage.vue'),
        },
        {
          path: 'nior',
          name: 'nior',
          component: () => import('../pages/vision/VisionPage.vue'),
        },
        {
          path: 'services',
          name: 'services',
          component: () => import('../pages/services/ServicesPage.vue'),
        },
        {
          path: 'contact',
          name: 'contact',
          component: () => import('../pages/contact/ContactPage.vue'),
        },
        {
          path: 'mentions-legales',
          name: 'legal-notice',
          component: () => import('../pages/legal/LegalNoticePage.vue'),
        },
        {
          path: 'politique-de-confidentialite',
          name: 'privacy-policy',
          component: () => import('../pages/legal/PrivacyPolicyPage.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../pages/not-found/NotFoundPage.vue'),
    },
  ],
})

export default router
