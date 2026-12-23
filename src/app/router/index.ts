import { watch } from 'vue'
import { createRouter, createWebHistory, type RouteLocationNormalizedLoaded } from 'vue-router'

import { i18n } from '../i18n'
import DefaultLayout from '../layouts/DefaultLayout.vue'

const updateMetaTag = (selector: string, content: string): void => {
  const tag = document.querySelector<HTMLMetaElement>(selector)
  tag?.setAttribute('content', content)
}

export const applyPageSeo = (title: string, description: string): void => {
  if (typeof document === 'undefined') return
  document.title = title
  updateMetaTag('meta[name="description"]', description)
  updateMetaTag('meta[property="og:title"]', title)
  updateMetaTag('meta[property="og:description"]', description)
}

const syncRouteMetadata = (route: RouteLocationNormalizedLoaded): void => {
  const titleKey =
    typeof route.meta.titleKey === 'string' ? route.meta.titleKey : 'meta.defaultTitle'
  const descriptionKey =
    typeof route.meta.descriptionKey === 'string'
      ? route.meta.descriptionKey
      : 'meta.defaultDescription'

  const translate = i18n.global.t as (key: string) => string
  const title = translate(titleKey)
  const description = translate(descriptionKey)
  applyPageSeo(title, description)
}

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
          meta: {
            titleKey: 'meta.routes.home.title',
            descriptionKey: 'meta.routes.home.description',
          },
        },
        {
          path: 'a-propos',
          name: 'about',
          component: () => import('../pages/about/AboutPage.vue'),
          meta: {
            titleKey: 'meta.routes.about.title',
            descriptionKey: 'meta.routes.about.description',
          },
        },
        {
          path: 'competences',
          name: 'skills',
          component: () => import('../pages/skills/SkillsPage.vue'),
          meta: {
            titleKey: 'meta.routes.skills.title',
            descriptionKey: 'meta.routes.skills.description',
          },
        },
        {
          path: 'projets',
          name: 'projects',
          component: () => import('../pages/projects/ProjectsPage.vue'),
          meta: {
            titleKey: 'meta.routes.projects.title',
            descriptionKey: 'meta.routes.projects.description',
          },
        },
        {
          path: 'projets/:slug',
          name: 'project-detail',
          component: () => import('../pages/projects/ProjectDetailPage.vue'),
          meta: {
            titleKey: 'meta.routes.projectDetail.title',
            descriptionKey: 'meta.routes.projectDetail.description',
          },
        },
        {
          path: 'nior',
          name: 'nior',
          component: () => import('../pages/vision/VisionPage.vue'),
          meta: {
            titleKey: 'meta.routes.nior.title',
            descriptionKey: 'meta.routes.nior.description',
          },
        },
        {
          path: 'services',
          name: 'services',
          component: () => import('../pages/services/ServicesPage.vue'),
          meta: {
            titleKey: 'meta.routes.services.title',
            descriptionKey: 'meta.routes.services.description',
          },
        },
        {
          path: 'contact',
          name: 'contact',
          component: () => import('../pages/contact/ContactPage.vue'),
          meta: {
            titleKey: 'meta.routes.contact.title',
            descriptionKey: 'meta.routes.contact.description',
          },
        },
        {
          path: 'mentions-legales',
          name: 'legal-notice',
          component: () => import('../pages/legal/LegalNoticePage.vue'),
          meta: {
            titleKey: 'meta.routes.legalNotice.title',
            descriptionKey: 'meta.routes.legalNotice.description',
          },
        },
        {
          path: 'politique-de-confidentialite',
          name: 'privacy-policy',
          component: () => import('../pages/legal/PrivacyPolicyPage.vue'),
          meta: {
            titleKey: 'meta.routes.privacyPolicy.title',
            descriptionKey: 'meta.routes.privacyPolicy.description',
          },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../pages/not-found/NotFoundPage.vue'),
      meta: {
        titleKey: 'meta.routes.notFound.title',
        descriptionKey: 'meta.routes.notFound.description',
      },
    },
  ],
})

router.afterEach((to) => {
  syncRouteMetadata(to)
})

watch(
  () => (i18n.global.locale as unknown as { value: string }).value,
  () => {
    syncRouteMetadata(router.currentRoute.value)
  },
)

export default router
