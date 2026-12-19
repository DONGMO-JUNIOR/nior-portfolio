import { createRouter, createWebHistory } from 'vue-router'

import DefaultLayout from '../layouts/DefaultLayout.vue'

const DEFAULT_TITLE = 'DONGMO Junior — Développeur Web'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('../pages/home/HomePage.vue'),
          meta: { title: DEFAULT_TITLE },
        },
        {
          path: 'a-propos',
          name: 'about',
          component: () => import('../pages/about/AboutPage.vue'),
          meta: { title: 'À propos — DONGMO Junior' },
        },
        {
          path: 'competences',
          name: 'skills',
          component: () => import('../pages/skills/SkillsPage.vue'),
          meta: { title: 'Compétences — DONGMO Junior' },
        },
        {
          path: 'projets',
          name: 'projects',
          component: () => import('../pages/projects/ProjectsPage.vue'),
          meta: { title: 'Projets — DONGMO Junior' },
        },
        {
          path: 'projets/:slug',
          name: 'project-detail',
          component: () => import('../pages/projects/ProjectDetailPage.vue'),
          meta: { title: 'Projet — DONGMO Junior' },
        },
        {
          path: 'nior',
          name: 'nior',
          component: () => import('../pages/vision/VisionPage.vue'),
          meta: { title: 'Vision NIOR — DONGMO Junior' },
        },
        {
          path: 'services',
          name: 'services',
          component: () => import('../pages/services/ServicesPage.vue'),
          meta: { title: 'Services — DONGMO Junior' },
        },
        {
          path: 'contact',
          name: 'contact',
          component: () => import('../pages/contact/ContactPage.vue'),
          meta: { title: 'Contact — DONGMO Junior' },
        },
        {
          path: 'mentions-legales',
          name: 'legal-notice',
          component: () => import('../pages/legal/LegalNoticePage.vue'),
          meta: { title: 'Mentions légales — DONGMO Junior' },
        },
        {
          path: 'politique-de-confidentialite',
          name: 'privacy-policy',
          component: () => import('../pages/legal/PrivacyPolicyPage.vue'),
          meta: { title: 'Politique de confidentialité — DONGMO Junior' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../pages/not-found/NotFoundPage.vue'),
      meta: { title: 'Page introuvable — DONGMO Junior' },
    },
  ],
})

router.afterEach((to) => {
  if (typeof to.meta.title === 'string') {
    document.title = to.meta.title
  }
})

export default router
