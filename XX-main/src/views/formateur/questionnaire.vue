<template>
  <div class="min-h-screen bg-[#F8FAFC] p-6">
    <div class="max-w-2xl mx-auto space-y-6 pb-16">

      <!-- Header -->
      <header class="flex items-center gap-3 mb-2">
        <button @click="$router.back()" class="p-2 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-400 hover:text-emerald-600 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        </button>
        <div>
          <h1 class="text-lg font-bold text-gray-900 uppercase tracking-tight italic leading-none">
            Nouveau <span class="text-emerald-600">Questionnaire</span>
          </h1>
          <p class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Configuration de l'évaluation</p>
        </div>
      </header>

      <!-- Toast -->
      <transition name="toast">
        <div v-if="successMessage" class="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 bg-emerald-600 text-white rounded-full shadow-2xl border border-emerald-400 min-w-[300px]">
          <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
          <span class="text-sm font-bold">{{ successMessage }}</span>
        </div>
      </transition>

      <!-- Step Indicator -->
      <div class="flex items-center gap-2">
        <div v-for="(step, i) in steps" :key="i" class="flex items-center gap-2">
          <div class="flex items-center gap-2 cursor-pointer" @click="currentStep = i">
            <div class="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold transition-all"
              :class="currentStep === i ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200' : currentStep > i ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'">
              <svg v-if="currentStep > i" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
              <span v-else>{{ i + 1 }}</span>
            </div>
            <span class="text-[9px] font-bold uppercase tracking-widest hidden sm:block"
              :class="currentStep === i ? 'text-emerald-600' : 'text-gray-300'">{{ step }}</span>
          </div>
          <div v-if="i < steps.length - 1" class="w-8 h-px" :class="currentStep > i ? 'bg-emerald-300' : 'bg-gray-200'"></div>
        </div>
      </div>

      <!-- STEP 1 : Informations générales -->
      <div v-if="currentStep === 0" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <h2 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Informations générales</h2>

        <div>
          <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Titre du questionnaire *</label>
          <input v-model="form.title" type="text" placeholder="ex: Évaluation Frontend Vue.js"
            class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm focus:ring-2 focus:ring-emerald-400 outline-none transition font-medium" />
        </div>

        <div>
          <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Description (optionnel)</label>
          <textarea v-model="form.description" rows="2" placeholder="Instructions pour les candidats..."
            class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm focus:ring-2 focus:ring-emerald-400 outline-none transition resize-none font-medium"></textarea>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Thème</label>
            <select v-model="form.theme" class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition">
              <option value="">Choisir...</option>
              <option v-for="t in themes" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Niveau</label>
            <select v-model="form.niveau" class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition">
              <option value="debutant">Débutant</option>
              <option value="intermediaire">Intermédiaire</option>
              <option value="avance">Avancé</option>
            </select>
          </div>
        </div>

        <!-- Statut -->
        <div>
          <label class="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1 tracking-wider">Statut de publication</label>
          <div class="flex gap-3">
            <button v-for="s in (['draft', 'published'] as const)" :key="s" type="button" @click="form.status = s"
              class="flex-1 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all border uppercase"
              :class="form.status === s
                ? (s === 'draft' ? 'bg-gray-100 border-gray-400 text-gray-900' : 'bg-emerald-50 border-emerald-400 text-emerald-700')
                : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'">
              {{ s === 'draft' ? '📝 Brouillon' : '🚀 Publier' }}
            </button>
          </div>
        </div>
      </div>

      <!-- STEP 2 : Durée & Planification -->
      <div v-if="currentStep === 1" class="space-y-4">

        <!-- Durée -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
          <h2 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <span class="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center text-xs">⏱</span>
            Durée du test
          </h2>

          <div>
            <label class="block text-[10px] font-bold text-gray-500 uppercase mb-3 ml-1 tracking-wider">
              Durée totale : <span class="text-emerald-600">{{ form.duree }} minutes</span>
            </label>
            <input type="range" v-model.number="form.duree" min="5" max="180" step="5"
              class="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-600" />
            <div class="flex justify-between text-[9px] text-gray-300 font-bold mt-1">
              <span>5 min</span><span>1h</span><span>3h</span>
            </div>
          </div>

          <!-- Raccourcis durée -->
          <div class="flex gap-2 flex-wrap">
            <button v-for="d in [15, 30, 45, 60, 90, 120]" :key="d" @click="form.duree = d"
              class="px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border"
              :class="form.duree === d ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-emerald-300'">
              {{ d }} min
            </button>
          </div>

          <div class="flex items-center gap-3 p-3 bg-amber-50 border border-amber-200 rounded-xl">
            <span class="text-lg">⚠️</span>
            <p class="text-[10px] font-medium text-amber-700">Le chronomètre démarre dès que le candidat ouvre le test.</p>
          </div>
        </div>

        <!-- Fenêtre de disponibilité -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
          <h2 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <span class="w-5 h-5 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-xs">📅</span>
            Fenêtre de disponibilité
          </h2>
          <p class="text-[10px] text-gray-400">Définissez la période pendant laquelle les candidats peuvent accéder au test.</p>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Date d'ouverture *</label>
              <input v-model="form.dateDebut" type="datetime-local"
                class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Date de clôture *</label>
              <input v-model="form.dateFin" type="datetime-local"
                class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition" />
            </div>
          </div>

          <!-- Résumé fenêtre -->
          <div v-if="form.dateDebut && form.dateFin" class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
            <p class="text-[10px] font-bold text-emerald-700">
              ✅ Disponible du <strong>{{ formatDate(form.dateDebut) }}</strong> au <strong>{{ formatDate(form.dateFin) }}</strong>
              <span class="ml-1">({{ dureeDisponibilite }})</span>
            </p>
          </div>
        </div>

        <!-- Plages horaires -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
          <div class="flex items-center justify-between">
            <h2 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <span class="w-5 h-5 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center text-xs">🕐</span>
              Plages horaires autorisées
            </h2>
            <label class="flex items-center gap-2 cursor-pointer">
              <div class="relative">
                <input type="checkbox" v-model="form.plagesActives" class="sr-only" />
                <div class="w-9 h-5 rounded-full transition-colors" :class="form.plagesActives ? 'bg-emerald-500' : 'bg-gray-200'"></div>
                <div class="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform" :class="form.plagesActives ? 'translate-x-4' : ''"></div>
              </div>
              <span class="text-[10px] font-bold text-gray-500 uppercase">Activer</span>
            </label>
          </div>

          <div v-if="form.plagesActives" class="space-y-4">
            <p class="text-[10px] text-gray-400">Définissez les créneaux horaires pendant lesquels le test peut être passé.</p>

            <!-- Jours de la semaine -->
            <div>
              <label class="block text-[10px] font-bold text-gray-500 uppercase mb-2 tracking-wider">Jours autorisés</label>
              <div class="flex gap-2 flex-wrap">
                <button v-for="jour in jours" :key="jour.key" @click="toggleJour(jour.key)"
                  class="px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border"
                  :class="form.joursAutorises.includes(jour.key)
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-emerald-300'">
                  {{ jour.label }}
                </button>
              </div>
            </div>

            <!-- Heure début / fin -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Heure d'accès</label>
                <input v-model="form.heureDebut" type="time"
                  class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition" />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Heure limite</label>
                <input v-model="form.heureFin" type="time"
                  class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition" />
              </div>
            </div>

            <!-- Résumé plage -->
            <div v-if="form.joursAutorises.length && form.heureDebut && form.heureFin"
              class="p-3 bg-purple-50 border border-purple-200 rounded-xl">
              <p class="text-[10px] font-bold text-purple-700">
                🕐 Accessible les <strong>{{ joursLabel }}</strong> de <strong>{{ form.heureDebut }}</strong> à <strong>{{ form.heureFin }}</strong>
              </p>
            </div>
          </div>

          <div v-else class="p-3 bg-gray-50 border border-gray-200 rounded-xl">
            <p class="text-[10px] text-gray-400">Sans restriction horaire — le test est accessible à toute heure dans la fenêtre de disponibilité.</p>
          </div>
        </div>

        <!-- Options supplémentaires -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h2 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Options supplémentaires</h2>

          <label class="flex items-center justify-between cursor-pointer p-3 rounded-xl border border-gray-100 hover:border-emerald-200 transition-colors">
            <div>
              <p class="text-xs font-bold text-gray-700">Reprise autorisée</p>
              <p class="text-[10px] text-gray-400 mt-0.5">Le candidat peut reprendre le test après interruption</p>
            </div>
            <div class="relative flex-shrink-0">
              <input type="checkbox" v-model="form.repriseAutorisee" class="sr-only" />
              <div class="w-10 h-6 rounded-full transition-colors" :class="form.repriseAutorisee ? 'bg-emerald-500' : 'bg-gray-200'"></div>
              <div class="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform" :class="form.repriseAutorisee ? 'translate-x-4' : ''"></div>
            </div>
          </label>

          <label class="flex items-center justify-between cursor-pointer p-3 rounded-xl border border-gray-100 hover:border-emerald-200 transition-colors">
            <div>
              <p class="text-xs font-bold text-gray-700">Randomisation des questions</p>
              <p class="text-[10px] text-gray-400 mt-0.5">Mélanger l'ordre des questions pour chaque candidat</p>
            </div>
            <div class="relative flex-shrink-0">
              <input type="checkbox" v-model="form.randomisation" class="sr-only" />
              <div class="w-10 h-6 rounded-full transition-colors" :class="form.randomisation ? 'bg-emerald-500' : 'bg-gray-200'"></div>
              <div class="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform" :class="form.randomisation ? 'translate-x-4' : ''"></div>
            </div>
          </label>

          <label class="flex items-center justify-between cursor-pointer p-3 rounded-xl border border-gray-100 hover:border-emerald-200 transition-colors">
            <div>
              <p class="text-xs font-bold text-gray-700">Afficher le score immédiatement</p>
              <p class="text-[10px] text-gray-400 mt-0.5">Le candidat voit son résultat dès la fin du test</p>
            </div>
            <div class="relative flex-shrink-0">
              <input type="checkbox" v-model="form.scoreImmediat" class="sr-only" />
              <div class="w-10 h-6 rounded-full transition-colors" :class="form.scoreImmediat ? 'bg-emerald-500' : 'bg-gray-200'"></div>
              <div class="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform" :class="form.scoreImmediat ? 'translate-x-4' : ''"></div>
            </div>
          </label>

          <div>
            <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider">Score minimum de réussite (%)</label>
            <div class="flex items-center gap-3">
              <input type="range" v-model.number="form.scoreMinimum" min="0" max="100" step="5"
                class="flex-1 h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-600" />
              <span class="w-12 text-center text-sm font-bold text-emerald-600 bg-emerald-50 py-1 rounded-lg border border-emerald-200">{{ form.scoreMinimum }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- STEP 3 : Récapitulatif -->
      <div v-if="currentStep === 2" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <h2 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Récapitulatif</h2>

        <div class="space-y-3">
          <div class="flex justify-between py-2 border-b border-gray-50">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Titre</span>
            <span class="text-[11px] font-bold text-gray-800">{{ form.title || '—' }}</span>
          </div>
          <div class="flex justify-between py-2 border-b border-gray-50">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Thème / Niveau</span>
            <span class="text-[11px] font-bold text-gray-800">{{ form.theme || '—' }} / {{ form.niveau }}</span>
          </div>
          <div class="flex justify-between py-2 border-b border-gray-50">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Durée</span>
            <span class="text-[11px] font-bold text-emerald-600">{{ form.duree }} minutes</span>
          </div>
          <div class="flex justify-between py-2 border-b border-gray-50">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Disponible du</span>
            <span class="text-[11px] font-bold text-gray-800">{{ form.dateDebut ? formatDate(form.dateDebut) : '—' }}</span>
          </div>
          <div class="flex justify-between py-2 border-b border-gray-50">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Jusqu'au</span>
            <span class="text-[11px] font-bold text-gray-800">{{ form.dateFin ? formatDate(form.dateFin) : '—' }}</span>
          </div>
          <div class="flex justify-between py-2 border-b border-gray-50">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Plages horaires</span>
            <span class="text-[11px] font-bold text-gray-800">
              {{ form.plagesActives ? `${form.heureDebut} – ${form.heureFin}` : 'Toute la journée' }}
            </span>
          </div>
          <div class="flex justify-between py-2 border-b border-gray-50">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Reprise</span>
            <span class="text-[11px] font-bold" :class="form.repriseAutorisee ? 'text-emerald-600' : 'text-gray-400'">
              {{ form.repriseAutorisee ? 'Autorisée' : 'Non autorisée' }}
            </span>
          </div>
          <div class="flex justify-between py-2 border-b border-gray-50">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Randomisation</span>
            <span class="text-[11px] font-bold" :class="form.randomisation ? 'text-emerald-600' : 'text-gray-400'">
              {{ form.randomisation ? 'Activée' : 'Désactivée' }}
            </span>
          </div>
          <div class="flex justify-between py-2">
            <span class="text-[11px] text-gray-400 font-bold uppercase">Score minimum</span>
            <span class="text-[11px] font-bold text-emerald-600">{{ form.scoreMinimum }}%</span>
          </div>
        </div>

        <div class="p-4 rounded-xl border-2 flex items-center gap-3"
          :class="form.status === 'published' ? 'bg-emerald-50 border-emerald-300' : 'bg-gray-50 border-gray-200'">
          <span class="text-xl">{{ form.status === 'published' ? '🚀' : '📝' }}</span>
          <div>
            <p class="text-xs font-bold" :class="form.status === 'published' ? 'text-emerald-700' : 'text-gray-600'">
              {{ form.status === 'published' ? 'Ce questionnaire sera publié immédiatement' : 'Enregistré comme brouillon' }}
            </p>
            <p class="text-[10px] text-gray-400 mt-0.5">
              {{ form.status === 'published' ? 'Les candidats y auront accès dès la date d\'ouverture' : 'Vous pourrez le publier plus tard' }}
            </p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <div class="flex items-center gap-3">
        <button v-if="currentStep > 0" @click="currentStep--"
          class="px-5 h-11 rounded-xl border border-gray-200 text-[10px] font-bold text-gray-500 uppercase tracking-widest hover:border-gray-300 transition-all">
          ← Retour
        </button>
        <button v-if="currentStep < 2" @click="nextStep"
          :disabled="!canProceed"
          class="flex-1 h-11 bg-emerald-600 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest disabled:opacity-30 hover:bg-emerald-500 transition-all">
          Continuer →
        </button>
        <button v-if="currentStep === 2" @click="handleSubmit" :disabled="isLoading"
          class="flex-1 h-11 bg-gray-900 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-emerald-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
          <svg v-if="isLoading" class="animate-spin h-4 w-4 text-emerald-400" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
          <span>{{ isLoading ? 'Enregistrement...' : (form.status === 'published' ? '🚀 Publier' : '💾 Enregistrer') }}</span>
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTestsStore } from '@/stores/testsStore'

const router = useRouter()
const testsStore = useTestsStore()
const currentStep = ref(0)
const isLoading = ref(false)
const successMessage = ref('')

const steps = ['Général', 'Planification', 'Récapitulatif']

const themes = ['Développement Web', 'Base de données', 'Algorithmique', 'DevOps', 'Sécurité', 'Python', 'JavaScript', 'Vue.js', 'React']

const jours = [
  { key: 'lun', label: 'Lun' },
  { key: 'mar', label: 'Mar' },
  { key: 'mer', label: 'Mer' },
  { key: 'jeu', label: 'Jeu' },
  { key: 'ven', label: 'Ven' },
  { key: 'sam', label: 'Sam' },
  { key: 'dim', label: 'Dim' },
]

const form = reactive({
  title: '',
  description: '',
  theme: '',
  niveau: 'intermediaire',
  status: 'draft' as 'draft' | 'published',
  // Durée
  duree: 30,
  // Fenêtre de disponibilité
  dateDebut: '',
  dateFin: '',
  // Plages horaires
  plagesActives: false,
  joursAutorises: ['lun', 'mar', 'mer', 'jeu', 'ven'] as string[],
  heureDebut: '08:00',
  heureFin: '18:00',
  // Options
  repriseAutorisee: false,
  randomisation: true,
  scoreImmediat: true,
  scoreMinimum: 60,
})

const canProceed = computed(() => {
  if (currentStep.value === 0) return form.title.length > 2
  if (currentStep.value === 1) return form.dateDebut && form.dateFin
  return true
})

const dureeDisponibilite = computed(() => {
  if (!form.dateDebut || !form.dateFin) return ''
  const diff = (new Date(form.dateFin).getTime() - new Date(form.dateDebut).getTime()) / (1000 * 60 * 60 * 24)
  if (diff < 1) return 'moins d\'un jour'
  return `${Math.round(diff)} jour(s)`
})

const joursLabel = computed(() =>
  form.joursAutorises.map(k => jours.find(j => j.key === k)?.label).join(', ')
)

function formatDate(dt: string) {
  return new Date(dt).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function toggleJour(key: string) {
  const idx = form.joursAutorises.indexOf(key)
  if (idx >= 0) form.joursAutorises.splice(idx, 1)
  else form.joursAutorises.push(key)
}

function nextStep() {
  if (canProceed.value) currentStep.value++
}

function handleSubmit() {
  isLoading.value = true
  setTimeout(() => {
    // ✅ Sauvegarder dans le store Pinia — visible immédiatement côté candidat
    testsStore.ajouterTest({
      titre: form.title,
      description: form.description,
      theme: form.theme,
      niveau: form.niveau,
      duree: form.duree,
      dateDebut: form.dateDebut,
      dateFin: form.dateFin,
      plagesActives: form.plagesActives,
      joursAutorises: form.joursAutorises,
      heureDebut: form.heureDebut,
      heureFin: form.heureFin,
      repriseAutorisee: form.repriseAutorisee,
      randomisation: form.randomisation,
      scoreImmediat: form.scoreImmediat,
      scoreMinimum: form.scoreMinimum,
      status: form.status,
      questions: [], // Les questions seront ajoutées depuis gestionView
    })
    isLoading.value = false
    successMessage.value = form.status === 'published' ? '🚀 Questionnaire publié ! Visible par les candidats.' : '💾 Brouillon enregistré !'
    setTimeout(() => {
      successMessage.value = ''
      router.push('/formateur')
    }, 2000)
  }, 1200)
}
</script>

<style scoped>
.toast-enter-active { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.toast-enter-from { transform: translate(-50%, -100px); opacity: 0; }
.toast-leave-active { transition: all 0.3s ease-in; }
.toast-leave-to { opacity: 0; transform: translate(-50%, -20px) scale(0.9); }

input[type="range"]::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #059669;
  cursor: pointer;
  box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.2);
}

select {
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 0.8em;
}
</style>
