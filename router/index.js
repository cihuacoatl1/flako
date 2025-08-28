import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../store'

// Vistas
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Clients from '../views/Clients.vue'
import Enajenacion from '../views/Enajenacion.vue'
import Adquisicion from '../views/Adquisicion.vue'
import Omision from '../views/Omision.vue'
import Identificacion from '../views/Identificacion.vue'
import ActividadesVulnerables from '../views/ActividadesVulnerables.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/clientes',
    name: 'Clients',
    component: Clients,
    meta: { requiresAuth: true }
  },
  {
    path: '/enajenacion',
    name: 'Enajenacion',
    component: Enajenacion,
    meta: { requiresAuth: true }
  },
  {
    path: '/adquisicion',
    name: 'Adquisicion',
    component: Adquisicion,
    meta: { requiresAuth: true }
  },
  {
    path: '/omision',
    name: 'Omision',
    component: Omision,
    meta: { requiresAuth: true }
  },
  {
    path: '/identificacion',
    name: 'Identificacion',
    component: Identificacion,
    meta: { requiresAuth: true }
  },
  {
    path: '/actividades-vulnerables',
    name: 'ActividadesVulnerables',
    component: ActividadesVulnerables,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.name === 'Login' && authStore.isAuthenticated) {
    next('/')
  } else {
    next()
  }
})

export default router