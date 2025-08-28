<template>
  <div class="form-container">
    <h2>Omisión de Presentación</h2>
    
    <form @submit.prevent="handleSubmit">
      <!-- Sección de configuración -->
      <div class="form-section">
        <h3 class="form-title">Configuración</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="ejercicio">Ejercicio *</label>
            <input
              type="number"
              id="ejercicio"
              v-model="formData.configuracion.ejercicio"
              required
              min="2009"
            />
          </div>
          <div class="form-group">
            <label for="tipoDeclaracion">Tipo de Declaración *</label>
            <select
              id="tipoDeclaracion"
              v-model="formData.configuracion.tipoDeclaracion"
              required
            >
              <option value="001">001 - Normal</option>
              <option value="002">002 - Complementaria</option>
            </select>
          </div>
          <div class="form-group">
            <label for="fechaOperacion">Fecha de Operación *</label>
            <input
              type="date"
              id="fechaOperacion"
              v-model="formData.configuracion.fechaOperacion"
              required
            />
          </div>
        </div>
      </div>

      <!-- Sección de datos de la operación -->
      <div class="form-section">
        <h3 class="form-title">Datos de la Operación</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="numeroEscritura">Número de Escritura *</label>
            <input
              type="text"
              id="numeroEscritura"
              v-model="formData.datosOperacion.numeroEscritura"
              required
            />
          </div>
          <div class="form-group">
            <label for="fechaEscritura">Fecha de Firma de Escritura *</label>
            <input
              type="date"
              id="fechaEscritura"
              v-model="formData.datosOperacion.fechaEscritura"
              required
            />
          </div>
          <div class="form-group">
            <label for="tipoOperacion">Tipo de Operación *</label>
            <select
              id="tipoOperacion"
              v-model="formData.datosOperacion.tipoOperacion"
              required
            >
              <option value="I">Inscripción</option>
              <option value="C">Cesación</option>
              <option value="L">Liquidación</option>
              <option value="F">Fusión</option>
              <option value="E">Escisión</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Sección de persona moral -->
      <div class="form-section">
        <h3 class="form-title">Datos de la Persona Moral</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="rfcPM">RFC de la Persona Moral</label>
            <input
              type="text"
              id="rfcPM"
              v-model="formData.personaMoral.rfc"
            />
          </div>
          <div class="form-group" v-if="!formData.personaMoral.rfc">
            <label for="razonSocialPM">Razón Social *</label>
            <input
              type="text"
              id="razonSocialPM"
              v-model="formData.personaMoral.razonSocial"
              :required="!formData.personaMoral.rfc"
            />
          </div>
        </div>
      </div>

      <!-- Botones de acción -->
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" @click="resetForm">
          Cancelar
        </button>
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Generando...' : 'Generar Archivo TXT' }}
        </button>
      </div>

      <div v-if="message" :class="['alert', messageType === 'success' ? 'alert-success' : 'alert-error']">
        {{ message }}
      </div>
    </form>
  </div>
</template>

<script>
import { omisionService } from '../services/omision'
import { useFormStore } from '../store'

export default {
  name: 'OmisionForm',
  data() {
    return {
      formData: {
        configuracion: {
          ejercicio: new Date().getFullYear(),
          tipoDeclaracion: '001',
          fechaOperacion: new Date().toISOString().split('T')[0]
        },
        datosOperacion: {
          numeroEscritura: '',
          fechaEscritura: '',
          tipoOperacion: ''
        },
        personaMoral: {
          rfc: '',
          razonSocial: ''
        }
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
        const formStore = useFormStore()
        formStore.saveOmisionData(this.formData)
        
        const response = await omisionService.generateTxt(this.formData)
        this.downloadFile(response.content, `omision_${this.formData.configuracion.ejercicio}.txt`)
        
        this.message = 'Archivo generado correctamente'
        this.messageType = 'success'
      } catch (error) {
        this.message = error.response?.data?.message || 'Error al generar el archivo'
        this.messageType = 'error'
      } finally {
        this.loading = false
      }
    },
    resetForm() {
      this.formData = {
        configuracion: {
          ejercicio: new Date().getFullYear(),
          tipoDeclaracion: '001',
          fechaOperacion: new Date().toISOString().split('T')[0]
        },
        datosOperacion: {
          numeroEscritura: '',
          fechaEscritura: '',
          tipoOperacion: ''
        },
        personaMoral: {
          rfc: '',
          razonSocial: ''
        }
      }
      this.message = ''
    },
    downloadFile(content, filename) {
      const blob = new Blob([content], { type: 'text/plain' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      link.click()
      window.URL.revokeObjectURL(url)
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