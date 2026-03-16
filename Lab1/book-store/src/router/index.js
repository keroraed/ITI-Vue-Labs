import { createRouter, createWebHistory } from 'vue-router'
import BooksView from '../views/BooksView.vue'
import ListView from '../views/ListView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: BooksView },
    { path: '/list', component: ListView },
  ],
})

export default router
