<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const router = useRouter()

function deconnecter() {
  authStore.logout()
  router.push('/auth/login')
}
</script>

<template>
  <div class="main-layout">
    <header>
      <div class="logo">
        <img src="@/assets/logo.png" alt="Skillvia" class="logo-img" />
      </div>
      <nav>
        <RouterLink v-if="authStore.role === 'admin'" to="/admin">Admin</RouterLink>
        <RouterLink v-if="authStore.role === 'entreprise' || authStore.role === 'admin'" to="/entreprise">Entreprise</RouterLink>
        <RouterLink v-if="authStore.role === 'formateur' || authStore.role === 'admin'" to="/formateur">Formateur</RouterLink>
        <RouterLink v-if="authStore.role === 'candidat' || authStore.role === 'admin'" to="/candidat">Candidat</RouterLink>
      </nav>
      <div class="user-actions">
        <span class="user-name" v-if="authStore.user">{{ authStore.user.nom }}</span>
        <button @click="deconnecter" class="btn-deconnexion">Déconnexion</button>
      </div>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 2rem;
  background-color: #ffffff;
  border-bottom: 1px solid #dee2e6;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
  z-index: 50;
}

.logo-img {
  height: 70px;
  width: auto;
  object-fit: contain;
}

nav {
  display: flex;
  gap: 1.5rem;
}

nav a {
  text-decoration: none;
  color: #2c3e50;
  font-weight: 600;
  font-size: 0.9rem;
  transition: color 0.3s;
}

nav a:hover, nav a.router-link-active {
  color: #42b983;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.user-name {
  font-size: 0.82rem;
  font-weight: 700;
  color: #64748b;
}

.btn-deconnexion {
  background: #f1f5f9;
  border: none;
  padding: 7px 16px;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-deconnexion:hover {
  background: #fee2e2;
  color: #ef4444;
}

main {
  background-color: #f8f9fa;
  min-height: calc(100vh - 70px);
}
</style>
