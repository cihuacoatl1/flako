import api from './api'

export const enajenacionService = {
  generateTxt: async (data) => {
    const response = await api.post('/enajenacion/generate', data)
    return response.data
  },
  uploadTxt: async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post('/enajenacion/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  },
  getHistory: async () => {
    const response = await api.get('/enajenacion/history')
    return response.data
  }
}