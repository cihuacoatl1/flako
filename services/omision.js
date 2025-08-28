import api from './api'

export const omisionService = {
  generateTxt: async (data) => {
    const response = await api.post('/omision/generate', data)
    return response.data
  },
  uploadTxt: async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post('/omision/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  },
  getHistory: async () => {
    const response = await api.get('/omision/history')
    return response.data
  }
}