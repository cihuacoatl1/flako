import api from './api'

export const actividadesVulnerablesService = {
  generateTxt: async (data) => {
    const response = await api.post('/actividades-vulnerables/generate', data)
    return response.data
  },
  uploadTxt: async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post('/actividades-vulnerables/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  },
  getHistory: async () => {
    const response = await api.get('/actividades-vulnerables/history')
    return response.data
  }
}