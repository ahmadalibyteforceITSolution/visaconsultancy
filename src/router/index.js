import { createRouter, createWebHistory } from 'vue-router'
import { usePageLoader } from '@/composables/usePageLoader'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ServicesView from '@/views/ServicesView.vue'
import DestinationsView from '@/views/DestinationsView.vue'
import NewsView from '@/views/NewsView.vue'
import ContactView from '@/views/ContactView.vue'
import PrivacyPolicyView from '@/views/PrivacyPolicyView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Transit Consultancy Services — Visa Consultancy in Faisalabad' }
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
    meta: { title: 'About Us — Transit Consultancy Services' }
  },
  {
    path: '/services',
    name: 'services',
    component: ServicesView,
    meta: { title: 'Visa Services — Work Permits, Study & Visit Visas | Transit Consultancy' }
  },
  {
    path: '/destinations',
    name: 'destinations',
    component: DestinationsView,
    meta: { title: 'Global Destinations — Transit Consultancy Services' }
  },
  {
    path: '/news',
    name: 'news',
    component: NewsView,
    meta: { title: 'Visa Guides & Insights — Transit Consultancy Services' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
    meta: { title: 'Contact Us — Transit Consultancy Services Faisalabad' }
  },
  {
    path: '/privacy-policy',
    name: 'privacy-policy',
    component: PrivacyPolicyView,
    meta: { title: 'Privacy Policy & Disclaimer — Transit Consultancy Services' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

const { startLoading, finishLoading } = usePageLoader()

router.beforeEach((to, from, next) => {
  if (to.path !== from.path) {
    startLoading()
  }
  next()
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
  finishLoading(480)
})

router.onError(() => {
  finishLoading(0)
})

export default router
