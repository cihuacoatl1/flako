<template>
  <div class="form-container">
    <h2>Actividades Vulnerables</h2>
    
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

      <!-- Sección de datos de identificación -->
      <div class="form-section">
        <h3 class="form-title">Datos de Identificación</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="rfc">RFC de quien realiza la actividad vulnerable</label>
            <input
              type="text"
              id="rfc"
              v-model="formData.identificacion.rfc"
            />
          </div>
          <div class="form-group">
            <label for="claveActividad">Clave de la actividad vulnerable</label>
            <input
              type="text"
              id="claveActividad"
              v-model="formData.identificacion.claveActividad"
            />
          </div>
        </div>
      </div>

      <!-- Sección de datos del aviso -->
      <div class="form-section">
        <h3 class="form-title">Datos del Aviso</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="referenciaAviso">Referencia del aviso *</label>
            <input
              type="text"
              id="referenciaAviso"
              v-model="formData.aviso.referencia"
              required
            />
          </div>
          <div class="form-group">
            <label for="prioridadAviso">Prioridad de aviso *</label>
            <select
              id="prioridadAviso"
              v-model="formData.aviso.prioridad"
              required
            >
              <option value="1">Alta</option>
              <option value="2">Media</option>
              <option value="3">Baja</option>
            </select>
          </div>
          <div class="form-group">
            <label for="tipoAlerta">Tipo de alerta *</label>
            <select
              id="tipoAlerta"
              v-model="formData.aviso.tipoAlerta"
              required
            >
              <option value="1">Alerta 1</option>
              <option value="2">Alerta 2</option>
              <option value="9">Otra alerta</option>
            </select>
          </div>
          <div class="form-group" v-if="formData.aviso.tipoAlerta === '9'">
            <label for="descripcionAlerta">Descripción de alerta *</label>
            <input
              type="text"
              id="descripcionAlerta"
              v-model="formData.aviso.descripcionAlerta"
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
import { actividadesVulnerablesService } from '../services/actividadesVulnerables'
import { useFormStore } from '../store'

export default {
  name: 'ActividadesVulnerablesForm',
  data() {
    return {
      formData: {
        configuracion: {
          ejercicio: new Date().getFullYear(),
          tipoDeclaracion: '001',
          fechaOperacion: new Date().toISOString().split('T')[0]
        },
        identificacion: {
          rfc: '',
          claveActividad: ''
        },
        aviso: {
          referencia: '',
          prioridad: '',
          tipoAlerta: '',
          descripcionAlerta: ''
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
        formStore.saveActividadesVulnerablesData(this.formData)
        
        const response = await actividadesVulnerablesService.generateTxt(this.formData)
        this.downloadFile(response.content, `actividades_vulnerables_${this.formData.configuracion.ejercicio}.txt`)
        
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
        identificacion: {
          rfc: '',
          claveActividad: ''
        },
        aviso: {
          referencia: '',
          prioridad: '',
          tipoAlerta: '',
          descripcionAlerta: ''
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