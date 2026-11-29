import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ExerciceView from '../views/ExerciceView.vue'

const TITRE_SITE = 'Portfolio Floris Doreau'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { titre: TITRE_SITE },
    },
    {
      path: '/projet/:id',
      name: 'projet',
      component: () => import('../views/ProjetView.vue'),
    },
    {
      path: '/exercice',
      name: 'exercice',
      component: ExerciceView,
      meta: { titre: `Exercice | ${TITRE_SITE}` },
    },
    {
      path: '/mentions-legales',
      name: 'mentions-legales',
      component: () => import('../views/MentionsLegalesView.vue'),
      meta: { titre: `Mentions légales | ${TITRE_SITE}`, sansHeader: true },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, top: 70 }
    }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.meta.titre) {
    document.title = to.meta.titre
  }
})

export default router
