<template>
  <aside class="sidebar">
    <nav class="sidebar-nav">
      <ul>
        <li>
          <router-link to="/" class="nav-link">
            <span>Dashboard</span>
          </router-link>
        </li>
        <li>
          <router-link to="/clientes" class="nav-link">
            <span>Clientes</span>
          </router-link>
        </li>
        <li>
          <router-link to="/enajenacion" class="nav-link">
            <span>Enajenación de Bienes</span>
          </router-link>
        </li>
        <li>
          <router-link to="/adquisicion" class="nav-link">
            <span>Adquisición de Bienes</span>
          </router-link>
        </li>
        <li>
          <router-link to="/omision" class="nav-link">
            <span>Omisión de Presentación</span>
          </router-link>
        </li>
        <li>
          <router-link to="/identificacion" class="nav-link">
            <span>Identificación de Socios</span>
          </router-link>
        </li>
        <li>
          <router-link to="/actividades-vulnerables" class="nav-link">
            <span>Actividades Vulnerables</span>
          </router-link>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script>
export default {
  name: 'Sidebar'
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  background-color: #34495e;
  color: white;
  position: fixed;
  top: 60px;
  left: 0;
  bottom: 0;
  overflow-y: auto;
}

.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-nav li {
  border-bottom: 1px solid #2c3e50;
}

.nav-link {
  display: block;
  padding: 15px 20px;
  color: #ecf0f1;
  text-decoration: none;
  transition: background-color 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background-color: #2c3e50;
}
</style>