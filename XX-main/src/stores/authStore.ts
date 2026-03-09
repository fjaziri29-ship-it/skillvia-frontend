import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type UserRole = 'candidat' | 'formateur' | 'recruteur' | 'admin' | 'entreprise'

export interface AuthUser {
  id: number
  nom: string
  email: string
  role: UserRole
  avatar?: string
}

export const useAuthStore = defineStore('auth', () => {

  const user = ref<AuthUser | null>(null)
  const token = ref<string | null>(localStorage.getItem('auth_token'))

  const isLoggedIn = computed(() => !!user.value || !!token.value)
  const role = computed(() => user.value?.role ?? null)

  // Route par défaut selon le rôle
  function getHomeRoute(r: UserRole): string {
    const routes: Record<UserRole, string> = {
      candidat:   '/candidat',
      formateur:  '/formateur',
      recruteur:  '/recruteur',
      admin:      '/admin',
      entreprise: '/entreprise',
    }
    return routes[r]
  }

  // Simulation login (à remplacer par appel API .NET)
  async function login(email: string, password: string): Promise<{ success: boolean; route?: string; error?: string }> {
    // Comptes de test temporaires (à supprimer quand backend prêt)
    const mockUsers: Record<string, AuthUser & { password: string }> = {
      'candidat@test.com':   { id: 1, nom: 'Ahmed Ben Ali',   email: 'candidat@test.com',   role: 'candidat',   password: '123456' },
      'formateur@test.com':  { id: 2, nom: 'Sara Formateur',  email: 'formateur@test.com',  role: 'formateur',  password: '123456' },
      'recruteur@test.com':  { id: 3, nom: 'Karim Recruteur', email: 'recruteur@test.com',  role: 'recruteur',  password: '123456' },
      'admin@test.com':      { id: 4, nom: 'Admin Système',   email: 'admin@test.com',      role: 'admin',      password: '123456' },
      'entreprise@test.com': { id: 5, nom: 'Société Générale',email: 'entreprise@test.com', role: 'entreprise', password: '123456' },
    }

    await new Promise(r => setTimeout(r, 1000)) // Simuler délai réseau

    const found = mockUsers[email.toLowerCase()]
    if (!found || found.password !== password) {
      return { success: false, error: 'Email ou mot de passe incorrect.' }
    }

    const { password: _, ...userData } = found
    user.value = userData
    token.value = `mock_token_${userData.id}_${Date.now()}`
    localStorage.setItem('auth_token', token.value)
    localStorage.setItem('auth_user', JSON.stringify(userData))

    return { success: true, route: getHomeRoute(userData.role) }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }

  // Restaurer session au démarrage
  function restoreSession() {
    const saved = localStorage.getItem('auth_user')
    if (saved) {
      try { user.value = JSON.parse(saved) } catch { logout() }
    }
  }

  return { user, token, isLoggedIn, role, login, logout, restoreSession, getHomeRoute }
})
