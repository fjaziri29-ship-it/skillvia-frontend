<template>
  <div class="max-w-5xl mx-auto px-4 pt-10 pb-20 space-y-8">

    <!-- Header -->
    <header class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <div class="w-11 h-11 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shrink-0">
          <span class="text-white text-xl">🏢</span>
        </div>
        <div>
          <h1 class="text-xl font-bold text-gray-900 uppercase tracking-tight">Espace Entreprise</h1>
          <p class="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Tableau de bord</p>
        </div>
      </div>
      <button @click="showAddFormateur = !showAddFormateur"
        class="h-10 px-6 rounded-xl bg-gray-900 text-white font-bold text-[10px] uppercase tracking-widest hover:bg-emerald-600 transition-all">
        {{ showAddFormateur ? '× Fermer' : '+ Ajouter un Formateur' }}
      </button>
    </header>

    <!-- Stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div v-for="s in stats" :key="s.label" class="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <div class="text-2xl mb-2">{{ s.icon }}</div>
        <div class="text-2xl font-900 font-black text-gray-900">{{ s.value }}</div>
        <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{{ s.label }}</div>
      </div>
    </div>

    <!-- Formulaire ajout formateur -->
    <transition name="expand">
      <div v-if="showAddFormateur" class="bg-white p-6 rounded-2xl border border-emerald-100 shadow-xl space-y-4">
        <h3 class="text-[10px] font-bold text-gray-900 uppercase tracking-widest">Nouveau Formateur</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input v-model="newFormateur.nom" type="text" placeholder="NOM & PRÉNOM" class="custom-input" />
          <input v-model="newFormateur.email" type="email" placeholder="EMAIL" class="custom-input" />
          <input v-model="newFormateur.specialite" type="text" placeholder="SPÉCIALITÉ" class="custom-input" />
        </div>
        <div class="flex justify-end">
          <button @click="ajouterFormateur"
            class="px-8 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-gray-900 transition-all">
            Confirmer
          </button>
        </div>
      </div>
    </transition>

    <!-- Liste formateurs -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div class="flex items-center justify-between px-6 py-4 border-b border-gray-50">
        <h2 class="text-[10px] font-bold text-gray-900 uppercase tracking-widest">Mes Formateurs</h2>
        <input v-model="search" type="text" placeholder="Rechercher..."
          class="w-48 px-3 py-1.5 bg-gray-50 rounded-lg text-[10px] font-bold outline-none focus:ring-2 focus:ring-emerald-400" />
      </div>

      <div v-if="formateursFiltres.length === 0" class="text-center py-16 text-gray-300">
        <div class="text-4xl mb-3">👨‍🏫</div>
        <p class="text-sm font-bold">Aucun formateur ajouté</p>
      </div>

      <div v-else class="divide-y divide-gray-50">
        <div v-for="f in formateursFiltres" :key="f.id"
          class="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-all group">
          <div class="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center font-bold text-emerald-700 text-sm shrink-0">
            {{ f.nom.charAt(0).toUpperCase() }}
          </div>
          <div class="flex-1">
            <div class="font-bold text-gray-900 text-sm uppercase">{{ f.nom }}</div>
            <div class="text-[9px] text-gray-400 font-bold">{{ f.email }} · {{ f.specialite || 'Général' }}</div>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-[9px] font-bold px-3 py-1 rounded-full"
              :class="f.actif ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-400'">
              {{ f.actif ? '✓ Actif' : 'Inactif' }}
            </span>
            <button @click="toggleActif(f.id)"
              class="opacity-0 group-hover:opacity-100 text-[9px] font-bold px-3 py-1 rounded-lg bg-gray-100 hover:bg-emerald-100 text-gray-600 transition-all">
              {{ f.actif ? 'Désactiver' : 'Activer' }}
            </button>
            <button @click="supprimerFormateur(f.id)"
              class="opacity-0 group-hover:opacity-100 p-1.5 text-gray-300 hover:text-red-500 transition-all">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Résultats globaux -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-50">
        <h2 class="text-[10px] font-bold text-gray-900 uppercase tracking-widest">Résultats des évaluations</h2>
      </div>
      <div class="p-6">
        <div v-if="testsStore.tests.length === 0" class="text-center py-8 text-gray-300">
          <p class="text-sm font-bold">Aucun test disponible</p>
        </div>
        <div v-else class="space-y-4">
          <div v-for="test in testsStore.tests" :key="test.id"
            class="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
            <div class="flex-1">
              <div class="font-bold text-gray-900 text-sm">{{ test.titre }}</div>
              <div class="text-[9px] text-gray-400 font-bold uppercase">{{ test.theme }} · {{ test.niveau }}</div>
            </div>
            <span class="text-[9px] font-bold px-3 py-1 rounded-full"
              :class="test.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'">
              {{ test.status === 'published' ? 'Publié' : 'Brouillon' }}
            </span>
            <div class="text-right">
              <div class="text-sm font-black text-gray-900">{{ test.questions?.length ?? 0 }}</div>
              <div class="text-[9px] text-gray-400 font-bold">questions</div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTestsStore } from '@/stores/testsStore'

const testsStore = useTestsStore()

const showAddFormateur = ref(false)
const search = ref('')
const newFormateur = ref({ nom: '', email: '', specialite: '' })

const formateurs = ref([
  { id: 1, nom: 'Sara Formateur', email: 'formateur@test.com', specialite: 'JavaScript', actif: true },
  { id: 2, nom: 'Karim Slama', email: 'karim@apptest.com', specialite: 'Python', actif: true },
])

const stats = computed(() => [
  { icon: '👨‍🏫', value: formateurs.value.length, label: 'Formateurs' },
  { icon: '✅', value: formateurs.value.filter(f => f.actif).length, label: 'Actifs' },
  { icon: '📋', value: testsStore.tests.length, label: 'Tests créés' },
  { icon: '📊', value: testsStore.tests.filter(t => t.status === 'published').length, label: 'Tests publiés' },
])

const formateursFiltres = computed(() =>
  formateurs.value.filter(f => f.nom.toLowerCase().includes(search.value.toLowerCase()))
)

function ajouterFormateur() {
  if (!newFormateur.value.nom || !newFormateur.value.email) return
  formateurs.value.unshift({
    id: Date.now(),
    nom: newFormateur.value.nom,
    email: newFormateur.value.email,
    specialite: newFormateur.value.specialite,
    actif: true,
  })
  newFormateur.value = { nom: '', email: '', specialite: '' }
  showAddFormateur.value = false
}

function toggleActif(id: number) {
  const f = formateurs.value.find(f => f.id === id)
  if (f) f.actif = !f.actif
}

function supprimerFormateur(id: number) {
  if (confirm('Supprimer ce formateur ?'))
    formateurs.value = formateurs.value.filter(f => f.id !== id)
}
</script>

<style scoped>
.custom-input {
  width: 100%; padding: 0.65rem 1rem;
  background: #f9fafb; border: 1px solid #f3f4f6;
  border-radius: 0.75rem; font-size: 10px; font-weight: 700;
  outline: none; transition: all 0.2s;
  text-transform: uppercase; letter-spacing: 0.05em;
}
.custom-input:focus { box-shadow: 0 0 0 2px #34d399; }
.expand-enter-active, .expand-leave-active { transition: all 0.3s ease; max-height: 500px; }
.expand-enter-from, .expand-leave-to { max-height: 0; opacity: 0; overflow: hidden; }
</style>
