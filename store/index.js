import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token')
  }),
  actions: {
    setAuth(token, user) {
      this.token = token
      this.user = user
      this.isAuthenticated = true
      localStorage.setItem('token', token)
    },
    logout() {
      this.token = null
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('token')
    }
  }
})

export const useFormStore = defineStore('form', {
  state: () => ({
    enajenacionData: {},
    adquisicionData: {},
    omisionData: {},
    identificacionData: {},
    actividadesVulnerablesData: {}
  }),
  actions: {
    saveEnajenacionData(data) {
      this.enajenacionData = data
    },
    saveAdquisicionData(data) {
      this.adquisicionData = data
    },
    saveOmisionData(data) {
      this.omisionData = data
    },
    saveIdentificacionData(data) {
      this.identificacionData = data
    },
    saveActividadesVulnerablesData(data) {
      this.actividadesVulnerablesData = data
    }
  }
})