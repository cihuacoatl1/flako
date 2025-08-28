import api from './api'

export const identificacionService = {
  generateTxt: async (data) => {
    const response = await api.post('/identificacion/generate', data)
    return response.data
  },
  uploadTxt: async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post('/identificacion/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  },
  getHistory: async () => {
    const response = await api.get('/identificacion/history')
    return response.data
  }
}