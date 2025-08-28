<template>
  <div class="form-container">
    <h2>Enajenación de Bienes</h2>
    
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
        </div>
      </div>

      <!-- Sección de pago -->
      <div class="form-section">
        <h3 class="form-title">Detalle del Pago</h3>
        <div class="form-grid">
          <div class="form-group">
            <label for="montoOperacion">Monto de la Operación *</label>
            <input
              type="number"
              id="montoOperacion"
              v-model="formData.pago.montoOperacion"
              required
              step="0.01"
            />
          </div>
          <div class="form-group">
            <label for="tipoPago">Tipo de Pago *</label>
            <select
              id="tipoPago"
              v-model="formData.pago.tipoPago"
              required
            >
              <option value="1">Efectivo</option>
              <option value="2">Cheque</option>
              <option value="3">Transferencia</option>
              <option value="9">Otro</option>
            </select>
          </div>
          <div class="form-group" v-if="formData.pago.tipoPago === '2' || formData.pago.tipoPago === '3'">
            <label for="institucionFinanciera">Institución Financiera *</label>
            <select
              id="institucionFinanciera"
              v-model="formData.pago.institucionFinanciera"
              required
            >
              <option value="1">Banco 1</option>
              <option value="2">Banco 2</option>
              <!-- Más opciones según catálogo -->
            </select>
          </div>
          <div class="form-group" v-if="formData.pago.institucionFinanciera">
            <label for="numeroCuenta">Número de Cuenta *</label>
            <input
              type="text"
              id="numeroCuenta"
              v-model="formData.pago.numeroCuenta"
              required
            />
          </div>
          <div class="form-group" v-if="formData.pago.tipoPago === '9'">
            <label for="otroTipoPago">Otro Tipo de Pago *</label>
            <input
              type="text"
              id="otroTipoPago"
              v-model="formData.pago.otroTipoPago"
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
import { enajenacionService } from '../services/enajenacion'
import { useFormStore } from '../store'

export default {
  name: 'EnajenacionForm',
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
          valorAvaluo: 0
        },
        pago: {
          montoOperacion: 0,
          tipoPago: '',
          institucionFinanciera: '',
          numeroCuenta: '',
          otroTipoPago: ''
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
        // Guardar datos en el store
        const formStore = useFormStore()
        formStore.saveEnajenacionData(this.formData)
        
        // Generar archivo TXT
        const response = await enajenacionService.generateTxt(this.formData)
        
        // Descargar archivo
        this.downloadFile(response.content, `enajenacion_${this.formData.configuracion.ejercicio}.txt`)
        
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
          valorAvaluo: 0
        },
        pago: {
          montoOperacion: 0,
          tipoPago: '',
          institucionFinanciera: '',
          numeroCuenta: '',
          otroTipoPago: ''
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