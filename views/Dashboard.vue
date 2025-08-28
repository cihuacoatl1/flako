<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    <div class="stats-grid">
      <div class="stat-card">
        <h3>Enajenaciones</h3>
        <p class="stat-number">15</p>
        <p class="stat-description">Registros este mes</p>
      </div>
      <div class="stat-card">
        <h3>Adquisiciones</h3>
        <p class="stat-number">8</p>
        <p class="stat-description">Registros este mes</p>
      </div>
      <div class="stat-card">
        <h3>Clientes</h3>
        <p class="stat-number">24</p>
        <p class="stat-description">Clientes activos</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Dashboard'
}
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #4a90e2;
  margin: 10px 0;
}

.stat-description {
  color: #666;
  margin: 0;
}
</style>