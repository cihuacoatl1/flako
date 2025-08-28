<template>
  <div class="form-container">
    <h2>Identificación de Socios o Accionistas</h2>
    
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

      <!-- Sección de datos de la escritura -->
      <div class="form-section">
        <h3 class="form-title">Datos de la Escritura</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="numeroEscritura">Número de Escritura *</label>
            <input
              type="text"
              id="numeroEscritura"
              v-model="formData.datosEscritura.numeroEscritura"
              required
            />
          </div>
          <div class="form-group">
            <label for="fechaFirma">Fecha de Firma de Escritura *</label>
            <input
              type="date"
              id="fechaFirma"
              v-model="formData.datosEscritura.fechaFirma"
              required
            />
          </div>
        </div>
      </div>

      <!-- Sección de datos de la sociedad -->
      <div class="form-section">
        <h3 class="form-title">Datos de la Sociedad</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="rfcSociedad">RFC de la Sociedad</label>
            <input
              type="text"
              id="rfcSociedad"
              v-model="formData.sociedad.rfc"
            />
          </div>
        </div>
      </div>

      <!-- Sección de domicilio de la sociedad -->
      <div class="form-section">
        <h3 class="form-title">Domicilio de la Sociedad</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="entidadFederativa">Entidad Federativa *</label>
            <select
              id="entidadFederativa"
              v-model="formData.domicilio.entidadFederativa"
              required
            >
              <option value="1">Aguascalientes</option>
              <option value="2">Baja California</option>
              <!-- ... más entidades -->
            </select>
          </div>
          <div class="form-group">
            <label for="calle">Calle *</label>
            <input
              type="text"
              id="calle"
              v-model="formData.domicilio.calle"
              required
            />
          </div>
          <div class="form-group">
            <label for="numeroExterior">Número Exterior *</label>
            <input
              type="text"
              id="numeroExterior"
              v-model="formData.domicilio.numeroExterior"
              required
            />
          </div>
          <div class="form-group">
            <label for="numeroInterior">Número Interior</label>
            <input
              type="text"
              id="numeroInterior"
              v-model="formData.domicilio.numeroInterior"
            />
          </div>
          <div class="form-group">
            <label for="codigoPostal">Código Postal *</label>
            <input
              type="text"
              id="codigoPostal"
              v-model="formData.domicilio.codigoPostal"
              required
            />
          </div>
          <div class="form-group">
            <label for="colonia">Colonia *</label>
            <input
              type="text"
              id="colonia"
              v-model="formData.domicilio.colonia"
              required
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
import { identificacionService } from '../services/identificacion'
import { useFormStore } from '../store'

export default {
  name: 'IdentificacionForm',
  data() {
    return {
      formData: {
        configuracion: {
          ejercicio: new Date().getFullYear(),
          tipoDeclaracion: '001',
          fechaOperacion: new Date().toISOString().split('T')[0]
        },
        datosEscritura: {
          numeroEscritura: '',
          fechaFirma: ''
        },
        sociedad: {
          rfc: ''
        },
        domicilio: {
          entidadFederativa: '',
          calle: '',
          numeroExterior: '',
          numeroInterior: '',
          codigoPostal: '',
          colonia: ''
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
        formStore.saveIdentificacionData(this.formData)
        
        const response = await identificacionService.generateTxt(this.formData)
        this.downloadFile(response.content, `identificacion_${this.formData.configuracion.ejercicio}.txt`)
        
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
        datosEscritura: {
          numeroEscritura: '',
          fechaFirma: ''
        },
        sociedad: {
          rfc: ''
        },
        domicilio: {
          entidadFederativa: '',
          calle: '',
          numeroExterior: '',
          numeroInterior: '',
          codigoPostal: '',
          colonia: ''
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