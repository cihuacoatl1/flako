<template>
  <div class="clients">
    <h1>Gestión de Clientes</h1>
    <ClientForm @client-saved="refreshClients" />
    <div class="clients-list">
      <h2>Lista de Clientes</h2>
      <table class="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>RFC</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="client in clients" :key="client.id">
            <td>{{ client.name }}</td>
            <td>{{ client.rfc }}</td>
            <td>{{ client.email }}</td>
            <td>
              <button class="btn btn-secondary">Editar</button>
              <button class="btn btn-danger">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import ClientForm from '../components/ClientForm.vue'
import { clientesService } from '../services/clientes'

export default {
  name: 'Clients',
  components: {
    ClientForm
  },
  data() {
    return {
      clients: []
    }
  },
  async mounted() {
    await this.refreshClients()
  },
  methods: {
    async refreshClients() {
      try {
        const response = await clientesService.getClients()
        this.clients = response.data
      } catch (error) {
        console.error('Error al cargar clientes:', error)
      }
    }
  }
}
</script>

<style scoped>
.clients-list {
  margin-top: 30px;
}
</style>