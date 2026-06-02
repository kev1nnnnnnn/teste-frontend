/**
 * router/index.ts
 */

import { createRouter, createWebHistory } from 'vue-router'

import Index from '@/pages/index.vue'
import UsersView from '@/pages/users/users.vue'
import CreateUsersView from '@/pages/users/createUsers.vue'
import ProductVue from '@/pages/products/products.vue'
import CreateProductVue from '@/pages/products/createProducts.vue'
import DashboardVue from '@/pages/dashboard/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Index,
    },
    {
      path: '/users',
      component: UsersView,
    },
    {
      path: '/create-users',
      component: CreateUsersView,
    },
    {
      path: '/users/edit/:id',
      component: () => import('@/pages/users/updateUsers.vue'),
    },
     {
      path: '/products',
      component: ProductVue,
    },
     {
      path: '/create-products',
      component: CreateProductVue,
    },
       {
      path: '/products/edit/:id',
      component: () => import('@/pages/products/updateProducts.vue'),
    },
    {
      path: '/dashboard',
      component: DashboardVue,
    },
  ],
})

export default router