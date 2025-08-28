import api from './api'

export const adquisicionService = {
  generateTxt: async (data) => {
    const response = await api.post('/adquisicion/generate', data)
    return response.data
  },
  uploadTxt: async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post('/adquisicion/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  },
  getHistory: async () => {
    const response = await api.get('/adquisicion/history')
    return response.data
  }
}