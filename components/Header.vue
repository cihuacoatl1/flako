<template>
  <header class="header">
    <div class="header-content">
      <h1>DeclaraNOT en Línea</h1>
      <div class="user-menu">
        <span>Bienvenido, {{ user?.name }}</span>
        <button @click="logout" class="btn btn-secondary">Cerrar Sesión</button>
      </div>
    </div>
  </header>
</template>

<script>
import { useAuthStore } from '../store'
import { authService } from '../services/auth'

export default {
  name: 'Header',
  data() {
    return {
      user: null
    }
  },
  async mounted() {
    const authStore = useAuthStore()
    this.user = authStore.user
  },
  methods: {
    async logout() {
      try {
        await authService.logout()
        const authStore = useAuthStore()
        authStore.logout()
        this.$router.push('/login')
      } catch (error) {
        console.error('Error al cerrar sesión:', error)
      }
    }
  }
}
</script>

<style scoped>
.header {
  background-color: #2c3e50;
  color: white;
  padding: 15px 0;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 15px;
}

.header h1 {
  font-size: 1.5rem;
  margin: 0;
}
</style>