import api from './api'

export const clientesService = {
  getClients: async () => {
    const response = await api.get('/clientes')
    return response.data
  },
  createClient: async (client) => {
    const response = await api.post('/clientes', client)
    return response.data
  },
  updateClient: async (id, client) => {
    const response = await api.put(`/clientes/${id}`, client)
    return response.data
  },
  deleteClient: async (id) => {
    const response = await api.delete(`/clientes/${id}`)
    return response.data
  }
}