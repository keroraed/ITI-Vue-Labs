import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ContactView from '../views/ContactView.vue'
import AboutView from '../views/AboutView.vue'
import GalleryView from '../views/GalleryView.vue'

const routes = [
  { path: '/',        component: HomeView    },
  { path: '/contact', component: ContactView },
  { path: '/about',   component: AboutView   },
  { path: '/gallery', component: GalleryView },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
