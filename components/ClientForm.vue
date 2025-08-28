<template>
  <div class="form-container">
    <h2>Nuevo Cliente</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-grid">
        <div class="form-group">
          <label for="name">Nombre *</label>
          <input
            type="text"
            id="name"
            v-model="client.name"
            required
          />
        </div>
        <div class="form-group">
          <label for="rfc">RFC *</label>
          <input
            type="text"
            id="rfc"
            v-model="client.rfc"
            required
          />
        </div>
        <div class="form-group">
          <label for="email">Email *</label>
          <input
            type="email"
            id="email"
            v-model="client.email"
            required
          />
        </div>
        <div class="form-group">
          <label for="phone">Teléfono</label>
          <input
            type="tel"
            id="phone"
            v-model="client.phone"
          />
        </div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" @click="resetForm">
          Cancelar
        </button>
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Guardando...' : 'Guardar Cliente' }}
        </button>
      </div>
      <div v-if="message" :class="['alert', messageType === 'success' ? 'alert-success' : 'alert-error']">
        {{ message }}
      </div>
    </form>
  </div>
</template>

<script>
import { clientesService } from '../services/clientes'

export default {
  name: 'ClientForm',
  emits: ['client-saved'],
  data() {
    return {
      client: {
        name: '',
        rfc: '',
        email: '',
        phone: ''
      },
      loading: false,
      message: '',
      messageType: ''
    }
  },
  methods: {
    async handleSubmit() {
      this.loading = true
      this.message = ''
      
      try {
        await clientesService.createClient(this.client)
        this.message = 'Cliente guardado correctamente'
        this.messageType = 'success'
        this.$emit('client-saved')
        this.resetForm()
      } catch (error) {
        this.message = error.response?.data?.message || 'Error al guardar el cliente'
        this.messageType = 'error'
      } finally {
        this.loading = false
      }
    },
    resetForm() {
      this.client = {
        name: '',
        rfc: '',
        email: '',
        phone: ''
      }
      this.message = ''
    }
  }
}
</script>

<style scoped>
.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>