<template>
  <div class="test-passage">

    <!-- Header chronomètre -->
    <div class="test-header" :class="{ urgent: tempsRestant < 300 }">
      <div class="test-header-left">
        <button @click="confirmerAbandon" class="btn-abandon">✕ Quitter</button>
        <div class="test-titre">{{ test?.titre }}</div>
      </div>
      <div class="chrono" :class="{ rouge: tempsRestant < 300, orange: tempsRestant < 600 }">
        <span class="chrono-icon">⏱</span>
        {{ formatTemps(tempsRestant) }}
      </div>
      <div class="test-progress-info">
        Question {{ indexQuestion + 1 }} / {{ questions.length }}
      </div>
    </div>

    <!-- Barre de progression -->
    <div class="progress-bar-wrap">
      <div class="progress-bar-fill" :style="{ width: progression + '%' }"></div>
    </div>

    <!-- Contenu principal -->
    <div class="test-body" v-if="!testTermine && questions.length > 0">

      <!-- Question -->
      <div class="question-card">
        <div class="question-meta">
          <span class="question-num">Q{{ indexQuestion + 1 }}</span>
          <span class="question-type">{{ questionCourante?.type }}</span>
          <span class="question-diff" :class="questionCourante?.difficulty">
            {{ questionCourante?.difficulty }}
          </span>
        </div>
        <h2 class="question-text">{{ questionCourante?.text }}</h2>

        <!-- Options QCM / QCU -->
        <div class="options-list" v-if="questionCourante?.type !== 'Vrai/Faux'">
          <label
            v-for="(opt, i) in questionCourante?.options"
            :key="i"
            class="option-item"
            :class="{ selected: isSelected(i) }"
          >
            <input
              :type="questionCourante?.type === 'QCM' ? 'checkbox' : 'radio'"
              :name="'q' + indexQuestion"
              :value="i"
              @change="selectionnerReponse(i)"
              :checked="isSelected(i)"
              class="option-input"
            />
            <span class="option-letter">{{ lettres[i] }}</span>
            <span class="option-text">{{ opt.text }}</span>
          </label>
        </div>

        <!-- Options Vrai/Faux -->
        <div class="vf-options" v-else>
          <button
            @click="selectionnerReponseVF(0)"
            class="vf-btn vrai"
            :class="{ selected: isSelected(0) }"
          >✓ Vrai</button>
          <button
            @click="selectionnerReponseVF(1)"
            class="vf-btn faux"
            :class="{ selected: isSelected(1) }"
          >✗ Faux</button>
        </div>
      </div>

      <!-- Navigation -->
      <div class="nav-actions">
        <button @click="precedent" :disabled="indexQuestion === 0" class="btn-nav btn-prev">
          ← Précédente
        </button>
        <div class="question-dots">
          <div
            v-for="(_, i) in questions"
            :key="i"
            class="dot"
            :class="{
              active: i === indexQuestion,
              answered: reponses[i] !== undefined && reponses[i].length > 0
            }"
            @click="allerA(i)"
          ></div>
        </div>
        <button v-if="indexQuestion < questions.length - 1" @click="suivant" class="btn-nav btn-next">
          Suivante →
        </button>
        <button v-else @click="confirmerSoumission" class="btn-nav btn-submit">
          ✅ Soumettre
        </button>
      </div>
    </div>

    <!-- État vide -->
    <div v-else-if="!testTermine" class="empty-test">
      <div class="empty-icon">📭</div>
      <p>Ce test ne contient pas encore de questions.</p>
      <button @click="$router.push('/candidat')" class="btn-nav btn-next">Retour</button>
    </div>

    <!-- Résultat final -->
    <div v-if="testTermine" class="resultat-final">
      <div class="resultat-card">
        <div class="resultat-icon">🎉</div>
        <h2>Test terminé !</h2>
        <p class="resultat-titre">{{ test?.titre }}</p>

        <div class="score-circle" :class="scoreClass">
          <span class="score-val">{{ scoreFinal }}</span>
          <span class="score-unit">/ 100</span>
        </div>

        <div class="resultat-details">
          <div class="detail-item">
            <span>✅ Bonnes réponses</span>
            <strong>{{ bonnesReponses }} / {{ questions.length }}</strong>
          </div>
          <div class="detail-item">
            <span>⏱ Temps utilisé</span>
            <strong>{{ formatTemps(tempsUtilise) }}</strong>
          </div>
          <div class="detail-item">
            <span>📊 Score minimum</span>
            <strong>{{ test?.scoreMinimum }}%</strong>
          </div>
        </div>

        <div class="verdict" :class="scoreFinal >= (test?.scoreMinimum ?? 60) ? 'reussi' : 'echec'">
          {{ scoreFinal >= (test?.scoreMinimum ?? 60) ? '🏆 Réussi !' : '📚 À améliorer' }}
        </div>

        <div class="resultat-actions">
          <button @click="$router.push('/candidat')" class="btn-nav btn-next">
            Retour au tableau de bord
          </button>
        </div>
      </div>
    </div>

    <!-- Modal confirmation soumission -->
    <div v-if="showModalSoumission" class="modal-overlay" @click.self="showModalSoumission = false">
      <div class="modal-box">
        <div class="modal-icon">📋</div>
        <h3>Soumettre le test ?</h3>
        <p>
          Vous avez répondu à
          <strong>{{ reponsesRemplies }} / {{ questions.length }}</strong> questions.
        </p>
        <p v-if="reponsesRemplies < questions.length" class="modal-warning">
          ⚠️ {{ questions.length - reponsesRemplies }} question(s) sans réponse.
        </p>
        <div class="modal-actions">
          <button class="btn-nav btn-prev" @click="showModalSoumission = false">Annuler</button>
          <button class="btn-nav btn-submit" @click="soumettre">Confirmer</button>
        </div>
      </div>
    </div>

    <!-- Modal confirmation abandon -->
    <div v-if="showModalAbandon" class="modal-overlay" @click.self="showModalAbandon = false">
      <div class="modal-box">
        <div class="modal-icon">⚠️</div>
        <h3>Quitter le test ?</h3>
        <p>Votre progression sera {{ test?.repriseAutorisee ? 'sauvegardée' : 'perdue' }}.</p>
        <div class="modal-actions">
          <button class="btn-nav btn-prev" @click="showModalAbandon = false">Continuer</button>
          <button class="btn-nav btn-abandon-confirm" @click="abandonner">Quitter</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTestsStore } from '@/stores/testsStore'

const route = useRoute()
const router = useRouter()
const testsStore = useTestsStore()

const CANDIDAT_ID = 1 // Remplacer par auth store plus tard
const lettres = ['A', 'B', 'C', 'D', 'E']

// ─── State ───────────────────────────────────────────────────────────────────
const testId = Number(route.params.id)
const test = computed(() => testsStore.getTestById(testId))
const questions = computed(() => test.value?.questions ?? [])

const indexQuestion = ref(0)
const reponses = ref<Record<number, number[]>>({})
const testTermine = ref(false)
const questionCourante = computed(() => questions.value[indexQuestion.value])
const showModalSoumission = ref(false)
const showModalAbandon = ref(false)
const scoreFinal = ref(0)
const bonnesReponses = ref(0)
const tempsUtilise = ref(0)

// ─── Chronomètre ─────────────────────────────────────────────────────────────
const tempsTotal = computed(() => (test.value?.duree ?? 30) * 60)
const tempsRestant = ref(0)
let intervalTimer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  tempsRestant.value = tempsTotal.value
  intervalTimer = setInterval(() => {
    if (tempsRestant.value > 0) {
      tempsRestant.value--
    } else {
      soumettre()
    }
  }, 1000)
})

onUnmounted(() => {
  if (intervalTimer) clearInterval(intervalTimer)
})

// ─── Computed ─────────────────────────────────────────────────────────────────
const progression = computed(() =>
  questions.value.length ? ((indexQuestion.value + 1) / questions.value.length) * 100 : 0
)

const reponsesRemplies = computed(() =>
  Object.values(reponses.value).filter(r => r.length > 0).length
)

const scoreClass = computed(() => {
  if (scoreFinal.value >= 75) return 'excellent'
  if (scoreFinal.value >= 60) return 'bon'
  if (scoreFinal.value >= 40) return 'moyen'
  return 'faible'
})

// ─── Methods ──────────────────────────────────────────────────────────────────
function formatTemps(secondes: number) {
  const m = Math.floor(secondes / 60).toString().padStart(2, '0')
  const s = (secondes % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

function isSelected(optionIndex: number) {
  return reponses.value[indexQuestion.value]?.includes(optionIndex) ?? false
}

function selectionnerReponse(optionIndex: number) {
  const q = questions.value[indexQuestion.value]; if (!q) return
  if (!reponses.value[indexQuestion.value]) reponses.value[indexQuestion.value] = []

  if (q.type === 'QCM') {
    const arr = reponses.value[indexQuestion.value] ?? []
    reponses.value[indexQuestion.value] = arr
    const idx = arr.indexOf(optionIndex)
    if (idx >= 0) arr.splice(idx, 1)
    else arr.push(optionIndex)
  } else {
    reponses.value[indexQuestion.value] = [optionIndex]
  }
}

function selectionnerReponseVF(index: number) {
  reponses.value[indexQuestion.value] = [index]
}

function suivant() {
  if (indexQuestion.value < questions.value.length - 1) indexQuestion.value++
}

function precedent() {
  if (indexQuestion.value > 0) indexQuestion.value--
}

function allerA(i: number) {
  indexQuestion.value = i
}

function confirmerSoumission() {
  showModalSoumission.value = true
}

function confirmerAbandon() {
  showModalAbandon.value = true
}

function abandonner() {
  if (intervalTimer) clearInterval(intervalTimer)
  router.push('/candidat')
}

function soumettre() {
  if (intervalTimer) clearInterval(intervalTimer)
  showModalSoumission.value = false

  tempsUtilise.value = tempsTotal.value - tempsRestant.value

  // Calculer le score
  let correct = 0
  questions.value.forEach((q, i) => {
    const reponsesCandidat = reponses.value[i] ?? []
    const bonnesOptions = q.options
      .map((opt, idx) => opt.isCorrect ? idx : -1)
      .filter(idx => idx >= 0)

    const estCorrect =
      bonnesOptions.length === reponsesCandidat.length &&
      bonnesOptions.every(idx => reponsesCandidat.includes(idx))

    if (estCorrect) correct++
  })

  bonnesReponses.value = correct
  scoreFinal.value = questions.value.length
    ? Math.round((correct / questions.value.length) * 100)
    : 0

  // Sauvegarder dans le store
  testsStore.soumettreResultat({
    testId,
    candidatId: CANDIDAT_ID,
    score: scoreFinal.value,
    datePassage: new Date().toISOString().split('T')[0] ?? '',
    reponses: Object.entries(reponses.value).map(([qi, opts]) => ({
      questionId: questions.value[Number(qi)]?.id ?? 0,
      reponse: opts.join(','),
      correct: false,
    })),
    termine: true,
  })

  testTermine.value = true
}
</script>

<style scoped>
.test-passage {
  min-height: 100vh;
  background: #f0f4f8;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

/* ─── Header ─────────────────────────────────────────────────────────────────── */
.test-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1e293b;
  color: white;
  padding: 14px 24px;
  position: sticky;
  top: 0;
  z-index: 100;
  transition: background 0.3s;
}
.test-header.urgent { background: #7f1d1d; }
.test-header-left { display: flex; align-items: center; gap: 16px; }
.test-titre { font-size: 0.9rem; font-weight: 700; opacity: 0.9; }
.btn-abandon { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 6px 12px; border-radius: 8px; cursor: pointer; font-size: 0.78rem; font-weight: 600; transition: background 0.2s; }
.btn-abandon:hover { background: rgba(239,68,68,0.4); }

.chrono { font-size: 1.4rem; font-weight: 800; font-variant-numeric: tabular-nums; display: flex; align-items: center; gap: 8px; transition: color 0.3s; }
.chrono.orange { color: #fb923c; }
.chrono.rouge { color: #ef4444; animation: pulse 1s infinite; }
.chrono-icon { font-size: 1.1rem; }

@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }

.test-progress-info { font-size: 0.8rem; opacity: 0.7; font-weight: 600; }

/* ─── Progress Bar ───────────────────────────────────────────────────────────── */
.progress-bar-wrap { height: 4px; background: #e2e8f0; }
.progress-bar-fill { height: 100%; background: #3ecf8e; transition: width 0.4s; }

/* ─── Body ───────────────────────────────────────────────────────────────────── */
.test-body { max-width: 720px; margin: 0 auto; padding: 32px 24px; }

.question-card { background: white; border-radius: 18px; padding: 28px; box-shadow: 0 2px 12px rgba(0,0,0,0.07); margin-bottom: 24px; }
.question-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
.question-num { font-size: 0.75rem; font-weight: 800; color: #3ecf8e; background: #e8faf2; padding: 4px 10px; border-radius: 20px; }
.question-type { font-size: 0.72rem; font-weight: 700; color: #64748b; background: #f1f5f9; padding: 4px 10px; border-radius: 20px; }
.question-diff { font-size: 0.72rem; font-weight: 700; padding: 4px 10px; border-radius: 20px; }
.question-diff.facile { background: #dcfce7; color: #16a34a; }
.question-diff.moyen { background: #fef9c3; color: #854d0e; }
.question-diff.difficile { background: #fee2e2; color: #dc2626; }

.question-text { font-size: 1.1rem; font-weight: 700; color: #1e293b; line-height: 1.5; margin: 0 0 24px; }

/* ─── Options ────────────────────────────────────────────────────────────────── */
.options-list { display: flex; flex-direction: column; gap: 10px; }
.option-item { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border: 2px solid #e2e8f0; border-radius: 12px; cursor: pointer; transition: all 0.18s; }
.option-item:hover { border-color: #3ecf8e; background: #f0fdf4; }
.option-item.selected { border-color: #3ecf8e; background: #e8faf2; }
.option-input { display: none; }
.option-letter { width: 28px; height: 28px; border-radius: 8px; background: #f1f5f9; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 800; color: #475569; flex-shrink: 0; }
.option-item.selected .option-letter { background: #3ecf8e; color: white; }
.option-text { font-size: 0.9rem; font-weight: 500; color: #374151; }

/* ─── Vrai/Faux ──────────────────────────────────────────────────────────────── */
.vf-options { display: flex; gap: 16px; }
.vf-btn { flex: 1; padding: 20px; border-radius: 14px; font-size: 1.1rem; font-weight: 800; border: 2px solid #e2e8f0; cursor: pointer; transition: all 0.18s; background: white; }
.vf-btn.vrai:hover, .vf-btn.vrai.selected { background: #dcfce7; border-color: #16a34a; color: #16a34a; }
.vf-btn.faux:hover, .vf-btn.faux.selected { background: #fee2e2; border-color: #dc2626; color: #dc2626; }

/* ─── Navigation ─────────────────────────────────────────────────────────────── */
.nav-actions { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.question-dots { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; flex: 1; }
.dot { width: 10px; height: 10px; border-radius: 50%; background: #e2e8f0; cursor: pointer; transition: all 0.18s; }
.dot.active { background: #3ecf8e; transform: scale(1.3); }
.dot.answered { background: #94a3b8; }
.dot.active.answered { background: #3ecf8e; }

.btn-nav { padding: 10px 20px; border-radius: 10px; font-size: 0.85rem; font-weight: 700; border: none; cursor: pointer; transition: all 0.18s; white-space: nowrap; }
.btn-prev { background: #f1f5f9; color: #475569; }
.btn-prev:hover:not(:disabled) { background: #e2e8f0; }
.btn-prev:disabled { opacity: 0.4; cursor: not-allowed; }
.btn-next { background: #3ecf8e; color: white; }
.btn-next:hover { background: #2db87d; }
.btn-submit { background: #1e293b; color: white; }
.btn-submit:hover { background: #3ecf8e; }
.btn-abandon-confirm { background: #ef4444; color: white; }

/* ─── Résultat ───────────────────────────────────────────────────────────────── */
.resultat-final { display: flex; align-items: center; justify-content: center; min-height: 80vh; padding: 24px; }
.resultat-card { background: white; border-radius: 24px; padding: 40px; max-width: 480px; width: 100%; text-align: center; box-shadow: 0 8px 32px rgba(0,0,0,0.1); }
.resultat-icon { font-size: 3rem; margin-bottom: 12px; }
.resultat-card h2 { font-size: 1.5rem; font-weight: 800; margin: 0 0 6px; }
.resultat-titre { color: #64748b; font-size: 0.9rem; margin-bottom: 24px; }

.score-circle { width: 110px; height: 110px; border-radius: 50%; border: 4px solid; display: flex; flex-direction: column; align-items: center; justify-content: center; margin: 0 auto 24px; }
.score-circle.excellent { border-color: #16a34a; color: #16a34a; }
.score-circle.bon { border-color: #3ecf8e; color: #3ecf8e; }
.score-circle.moyen { border-color: #f59e0b; color: #f59e0b; }
.score-circle.faible { border-color: #ef4444; color: #ef4444; }
.score-val { font-size: 2rem; font-weight: 900; line-height: 1; }
.score-unit { font-size: 0.75rem; opacity: 0.7; }

.resultat-details { background: #f8fafc; border-radius: 12px; padding: 16px; margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px; }
.detail-item { display: flex; justify-content: space-between; font-size: 0.88rem; color: #475569; }

.verdict { padding: 12px 24px; border-radius: 12px; font-weight: 800; font-size: 1rem; margin-bottom: 24px; }
.verdict.reussi { background: #dcfce7; color: #16a34a; }
.verdict.echec { background: #fee2e2; color: #dc2626; }

/* ─── Empty ──────────────────────────────────────────────────────────────────── */
.empty-test { text-align: center; padding: 80px 24px; color: #94a3b8; }
.empty-icon { font-size: 3rem; margin-bottom: 16px; }

/* ─── Modal ──────────────────────────────────────────────────────────────────── */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 200; }
.modal-box { background: white; border-radius: 20px; padding: 32px; width: 360px; text-align: center; box-shadow: 0 20px 60px rgba(0,0,0,0.2); }
.modal-icon { font-size: 2.5rem; margin-bottom: 12px; }
.modal-box h3 { font-size: 1.2rem; font-weight: 800; margin: 0 0 10px; }
.modal-box p { color: #475569; font-size: 0.9rem; margin-bottom: 8px; }
.modal-warning { color: #f59e0b; font-size: 0.82rem; background: #fffbeb; padding: 8px; border-radius: 8px; }
.modal-actions { display: flex; gap: 12px; justify-content: center; margin-top: 20px; }
</style>
