<template>
  <div class="form-container">
    <h2>Adquisición de Bienes</h2>
    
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
            <label for="fechaFirma">Fecha de Firma de la Escritura *</label>
            <input
              type="date"
              id="fechaFirma"
              v-model="formData.datosOperacion.fechaFirma"
              required
            />
          </div>
          <div class="form-group">
            <label for="tipoInmueble">Tipo de Inmueble *</label>
            <select
              id="tipoInmueble"
              v-model="formData.datosOperacion.tipoInmueble"
              required
            >
              <option value="1">Casa habitación</option>
              <option value="2">Departamento</option>
              <option value="3">Local comercial</option>
              <option value="4">Bodega</option>
              <option value="5">Terreno</option>
              <option value="9">Otros</option>
            </select>
          </div>
          <div class="form-group" v-if="formData.datosOperacion.tipoInmueble === '9'">
            <label for="especificaTipoInmueble">Especifica Tipo de Inmueble *</label>
            <input
              type="text"
              id="especificaTipoInmueble"
              v-model="formData.datosOperacion.especificaTipoInmueble"
              required
            />
          </div>
          <div class="form-group">
            <label for="valorAvaluo">Valor del Avalúo del Inmueble *</label>
            <input
              type="number"
              id="valorAvaluo"
              v-model="formData.datosOperacion.valorAvaluo"
              required
              step="0.01"
            />
          </div>
          <div class="form-group">
            <label for="montoOperacion">Monto de la Operación *</label>
            <input
              type="number"
              id="montoOperacion"
              v-model="formData.datosOperacion.montoOperacion"
              required
              step="0.01"
            />
          </div>
        </div>
      </div>

      <!-- Sección de adquirente -->
      <div class="form-section">
        <h3 class="form-title">Datos del Adquirente</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="tipoAdquirente">Tipo de Adquirente *</label>
            <select
              id="tipoAdquirente"
              v-model="formData.adquirente.tipoAdquirente"
              required
            >
              <option value="1">Persona Física</option>
              <option value="2">Persona Moral</option>
            </select>
          </div>
          <div class="form-group">
            <label for="rfcAdquirente">RFC</label>
            <input
              type="text"
              id="rfcAdquirente"
              v-model="formData.adquirente.rfc"
            />
          </div>
          <div class="form-group" v-if="!formData.adquirente.rfc || formData.adquirente.rfc.startsWith('EXT')">
            <label for="nombreAdquirente">Nombre *</label>
            <input
              type="text"
              id="nombreAdquirente"
              v-model="formData.adquirente.nombre"
              :required="!formData.adquirente.rfc || formData.adquirente.rfc.startsWith('EXT')"
            />
          </div>
          <div class="form-group" v-if="!formData.adquirente.rfc || formData.adquirente.rfc.startsWith('EXT')">
            <label for="apellidoPaternoAdquirente">Apellido Paterno *</label>
            <input
              type="text"
              id="apellidoPaternoAdquirente"
              v-model="formData.adquirente.apellidoPaterno"
              :required="!formData.adquirente.rfc || formData.adquirente.rfc.startsWith('EXT')"
            />
          </div>
          <div class="form-group" v-if="!formData.adquirente.rfc || formData.adquirente.rfc.startsWith('EXT')">
            <label for="apellidoMaternoAdquirente">Apellido Materno</label>
            <input
              type="text"
              id="apellidoMaternoAdquirente"
              v-model="formData.adquirente.apellidoMaterno"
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
import { adquisicionService } from '../services/adquisicion'
import { useFormStore } from '../store'

export default {
  name: 'AdquisicionForm',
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
          fechaFirma: '',
          tipoInmueble: '',
          especificaTipoInmueble: '',
          valorAvaluo: 0,
          montoOperacion: 0
        },
        adquirente: {
          tipoAdquirente: '',
          rfc: '',
          nombre: '',
          apellidoPaterno: '',
          apellidoMaterno: ''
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
        formStore.saveAdquisicionData(this.formData)
        
        const response = await adquisicionService.generateTxt(this.formData)
        this.downloadFile(response.content, `adquisicion_${this.formData.configuracion.ejercicio}.txt`)
        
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
          fechaFirma: '',
          tipoInmueble: '',
          especificaTipoInmueble: '',
          valorAvaluo: 0,
          montoOperacion: 0
        },
        adquirente: {
          tipoAdquirente: '',
          rfc: '',
          nombre: '',
          apellidoPaterno: '',
          apellidoMaterno: ''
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