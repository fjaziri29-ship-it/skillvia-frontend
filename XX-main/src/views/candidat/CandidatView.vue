<template>
  <div class="candidat-view">
    <!-- Header Stats Bar -->
    <div class="stats-bar">
      <div class="stat-card">
        <div class="stat-icon">📋</div>
        <div class="stat-info">
          <span class="stat-value">{{ testsDisponibles.length }}</span>
          <span class="stat-label">Tests disponibles</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <span class="stat-value">{{ testsTermines.length }}</span>
          <span class="stat-label">Tests terminés</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📊</div>
        <div class="stat-info">
          <span class="stat-value">{{ moyenneGenerale }}%</span>
          <span class="stat-label">Moyenne générale</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🏆</div>
        <div class="stat-info">
          <span class="stat-value">{{ tauxReussite }}%</span>
          <span class="stat-label">Taux de réussite</span>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <!-- Navigation Tabs -->
      <div class="tab-nav">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          :class="['tab-btn', { active: activeTab === tab.key }]"
          @click="activeTab = tab.key"
        >
          <span class="tab-icon">{{ tab.icon }}</span>
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab: Tests Disponibles -->
      <div v-if="activeTab === 'tests'" class="tab-content">
        <div class="section-header">
          <h2>Tests disponibles</h2>
          <p class="section-subtitle">Passez vos évaluations dans les délais impartis</p>
        </div>

        <div v-if="testsDisponibles.length === 0" class="empty-state">
          <div class="empty-icon">📭</div>
          <p>Aucun test disponible pour le moment.</p>
        </div>

        <div class="tests-grid" v-else>
          <div
            v-for="test in testsDisponibles"
            :key="test.id"
            class="test-card"
            :class="{ urgent: isUrgent(test) }"
          >
            <div class="test-card-header">
              <div class="test-theme-badge">{{ test.theme }}</div>
              <div :class="['test-status-badge', test.statut]">
                {{ statusLabel(test.statut) }}
              </div>
            </div>
            <h3 class="test-title">{{ test.titre }}</h3>
            <p class="test-description">{{ test.description }}</p>
            <div class="test-meta">
              <span class="meta-item">
                <span class="meta-icon">⏱️</span>
                {{ test.duree }} min
              </span>
              <span class="meta-item">
                <span class="meta-icon">❓</span>
                {{ test.nbQuestions }} questions
              </span>
              <span class="meta-item">
                <span class="meta-icon">📅</span>
                Jusqu'au {{ formatDate(test.dateFin) }}
              </span>
            </div>
            <div class="test-progress-bar" v-if="test.statut === 'en_cours'">
              <div class="progress-label">Progression</div>
              <div class="progress-track">
                <div class="progress-fill" :style="{ width: test.progression + '%' }"></div>
              </div>
              <span class="progress-pct">{{ test.progression }}%</span>
            </div>
            <div class="test-actions">
              <button
                v-if="test.statut === 'disponible'"
                class="btn btn-primary"
                @click="commencerTest(test)"
              >
                Commencer
              </button>
              <button
                v-else-if="test.statut === 'en_cours'"
                class="btn btn-warning"
                @click="reprendreTest(test)"
              >
                Reprendre
              </button>
              <button
                v-else-if="test.statut === 'en_attente'"
                class="btn btn-secondary"
                disabled
              >
                Pas encore disponible
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab: Résultats -->
      <div v-if="activeTab === 'resultats'" class="tab-content">
        <div class="section-header">
          <h2>Mes résultats</h2>
          <p class="section-subtitle">Consultez vos performances détaillées</p>
        </div>

        <div v-if="testsTermines.length === 0" class="empty-state">
          <div class="empty-icon">📊</div>
          <p>Aucun résultat disponible. Passez votre premier test !</p>
        </div>

        <div v-else>
          <div
            v-for="resultat in testsTermines"
            :key="resultat.id"
            class="result-card"
          >
            <div class="result-header">
              <div class="result-info">
                <h3>{{ resultat.titre }}</h3>
                <span class="result-date">Passé le {{ formatDate(resultat.datePassage) }}</span>
              </div>
              <div class="result-score-circle" :class="scoreClass(resultat.score)">
                <span class="score-number">{{ resultat.score }}</span>
                <span class="score-unit">/ 100</span>
              </div>
            </div>

            <div class="result-themes">
              <div
                v-for="theme in resultat.themes"
                :key="theme.nom"
                class="theme-score"
              >
                <div class="theme-label">
                  <span>{{ theme.nom }}</span>
                  <span class="theme-pct">{{ theme.score }}%</span>
                </div>
                <div class="theme-bar">
                  <div
                    class="theme-fill"
                    :class="scoreClass(theme.score)"
                    :style="{ width: theme.score + '%' }"
                  ></div>
                </div>
              </div>
            </div>

            <div class="result-footer">
              <div :class="['result-verdict', resultat.score >= 60 ? 'reussi' : 'echec']">
                {{ resultat.score >= 60 ? '✅ Réussi' : '❌ À améliorer' }}
              </div>
              <button class="btn btn-outline" @click="voirDetails(resultat)">
                Voir le détail
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab: Statistiques -->
      <div v-if="activeTab === 'statistiques'" class="tab-content">
        <div class="section-header">
          <h2>Mes statistiques</h2>
          <p class="section-subtitle">Visualisez votre progression</p>
        </div>

        <div class="stats-grid">
          <!-- Radar / Scores par thème -->
          <div class="stat-block">
            <h3 class="stat-block-title">📈 Scores par thème</h3>
            <div class="theme-stats">
              <div
                v-for="theme in statsParTheme"
                :key="theme.nom"
                class="theme-stat-row"
              >
                <span class="theme-name">{{ theme.nom }}</span>
                <div class="theme-bar-wrap">
                  <div class="theme-bar-bg">
                    <div
                      class="theme-bar-val"
                      :class="scoreClass(theme.moyenne)"
                      :style="{ width: theme.moyenne + '%' }"
                    ></div>
                  </div>
                </div>
                <span class="theme-score-val" :class="scoreClass(theme.moyenne)">
                  {{ theme.moyenne }}%
                </span>
              </div>
            </div>
          </div>

          <!-- Historique -->
          <div class="stat-block">
            <h3 class="stat-block-title">📅 Historique des passages</h3>
            <div class="historique-list">
              <div
                v-for="item in historique"
                :key="item.id"
                class="historique-item"
              >
                <div class="hist-dot" :class="scoreClass(item.score)"></div>
                <div class="hist-info">
                  <span class="hist-titre">{{ item.titre }}</span>
                  <span class="hist-date">{{ formatDate(item.date) }}</span>
                </div>
                <span class="hist-score" :class="scoreClass(item.score)">{{ item.score }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab: Recommandations IA -->
      <div v-if="activeTab === 'ia'" class="tab-content">
        <div class="section-header">
          <h2>🤖 Recommandations IA</h2>
          <p class="section-subtitle">Conseils personnalisés basés sur vos performances</p>
        </div>

        <div class="ia-banner">
          <div class="ia-avatar">🧠</div>
          <div class="ia-intro">
            <strong>Votre assistant IA</strong>
            <p>Analyse de vos {{ testsTermines.length }} test(s) terminé(s) — {{ new Date().toLocaleDateString('fr-FR') }}</p>
          </div>
        </div>

        <div v-if="testsTermines.length === 0" class="empty-state">
          <div class="empty-icon">🤖</div>
          <p>Passez au moins un test pour recevoir des recommandations personnalisées.</p>
        </div>

        <div v-else class="ia-cards">
          <div
            v-for="reco in recommandationsIA"
            :key="reco.theme"
            class="ia-card"
            :class="reco.priorite"
          >
            <div class="ia-card-header">
              <span class="ia-priority-badge">{{ prioriteLabel(reco.priorite) }}</span>
              <span class="ia-theme">{{ reco.theme }}</span>
            </div>
            <p class="ia-message">{{ reco.message }}</p>
            <div class="ia-actions-list" v-if="reco.actions.length">
              <div v-for="action in reco.actions" :key="action" class="ia-action-item">
                <span class="ia-check">→</span> {{ action }}
              </div>
            </div>
            <div class="ia-score-info">
              <span>Score actuel : </span>
              <strong :class="scoreClass(reco.score)">{{ reco.score }}%</strong>
              <span> — Objectif : </span>
              <strong>{{ reco.objectif }}%</strong>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal: Confirmation démarrage test -->
    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-box">
        <div class="modal-icon">🚀</div>
        <h3>Démarrer le test</h3>
        <p><strong>{{ testSelectionne?.titre }}</strong></p>
        <div class="modal-info-grid">
          <div class="modal-info-item">
            <span class="mi-icon">⏱️</span>
            <span>{{ testSelectionne?.duree }} minutes</span>
          </div>
          <div class="modal-info-item">
            <span class="mi-icon">❓</span>
            <span>{{ testSelectionne?.nbQuestions }} questions</span>
          </div>
        </div>
        <p class="modal-warning">⚠️ Le chronomètre démarre dès que vous cliquez sur "Commencer".</p>
        <div class="modal-actions">
          <button class="btn btn-secondary" @click="showModal = false">Annuler</button>
          <button class="btn btn-primary" @click="confirmerDemarrage">Commencer</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTestsStore } from '@/stores/testsStore'
import { useRouter } from 'vue-router'

const router = useRouter()
const testsStore = useTestsStore()

// ID candidat connecté (remplacer par auth store plus tard)
const CANDIDAT_ID = 1

// ─── State ───────────────────────────────────────────────────────────────────
const activeTab = ref('tests')
const showModal = ref(false)
const testSelectionne = ref(null)

const tabs = [
  { key: 'tests',        icon: '📋', label: 'Tests disponibles' },
  { key: 'resultats',    icon: '✅', label: 'Mes résultats' },
  { key: 'statistiques', icon: '📊', label: 'Statistiques' },
  { key: 'ia',           icon: '🤖', label: 'Recommandations IA' },
]

// ─── Données depuis le STORE (liaison formateur → candidat) ──────────────────
// Tests disponibles = publiés + dans la fenêtre de dates
const testsDisponibles = computed(() =>
  testsStore.testsDisponiblesPourCandidat.map(t => ({
    id: t.id,
    titre: t.titre,
    description: t.description,
    theme: t.theme,
    duree: t.duree,
    nbQuestions: t.questions.length,
    dateFin: t.dateFin,
    statut: 'disponible',
    progression: 0,
    repriseAutorisee: t.repriseAutorisee,
  }))
)

// Tests terminés depuis les résultats du store
const testsTermines = computed(() => {
  const resultats = testsStore.getResultatsCandidat(CANDIDAT_ID)
  return resultats
    .filter(r => r.termine)
    .map(r => {
      const test = testsStore.getTestById(r.testId)
      return {
        id: r.testId,
        titre: test?.titre ?? 'Test inconnu',
        datePassage: r.datePassage,
        score: r.score,
        themes: [{ nom: test?.theme ?? '—', score: r.score }],
      }
    })
})

const historique = computed(() =>
  testsTermines.value.map((t, i) => ({
    id: i + 1,
    titre: t.titre,
    date: t.datePassage,
    score: t.score,
  }))
)

// ─── Computed ─────────────────────────────────────────────────────────────────
const moyenneGenerale = computed(() => {
  if (!testsTermines.value.length) return 0
  const total = testsTermines.value.reduce((s, t) => s + t.score, 0)
  return Math.round(total / testsTermines.value.length)
})

const tauxReussite = computed(() => {
  if (!testsTermines.value.length) return 0
  const reussis = testsTermines.value.filter(t => t.score >= 60).length
  return Math.round((reussis / testsTermines.value.length) * 100)
})

const statsParTheme = computed(() => {
  const map = {}
  testsTermines.value.forEach(t => {
    t.themes.forEach(th => {
      if (!map[th.nom]) map[th.nom] = { total: 0, count: 0 }
      map[th.nom].total += th.score
      map[th.nom].count++
    })
  })
  return Object.entries(map).map(([nom, v]) => ({
    nom,
    moyenne: Math.round(v.total / v.count),
  }))
})

const recommandationsIA = computed(() => {
  return statsParTheme.value
    .map(theme => {
      const priorite = theme.moyenne < 50 ? 'haute' : theme.moyenne < 70 ? 'moyenne' : 'basse'
      const message =
        theme.moyenne < 50
          ? `Votre score en "${theme.nom}" est critique (${theme.moyenne}%). Une remise à niveau est fortement recommandée avant la prochaine évaluation.`
          : theme.moyenne < 70
          ? `Votre niveau en "${theme.nom}" est moyen. Quelques exercices ciblés amélioreront rapidement votre maîtrise.`
          : `Excellente maîtrise de "${theme.nom}" ! Continuez à pratiquer pour maintenir ce niveau.`
      const actions =
        theme.moyenne < 50
          ? ['Revoir les fondamentaux', 'Pratiquer des exercices guidés', 'Consulter votre formateur']
          : theme.moyenne < 70
          ? ['Faire des exercices pratiques', 'Revoir les points de blocage']
          : ['Approfondir les cas avancés', 'Aider vos collègues']
      return {
        theme: theme.nom,
        score: theme.moyenne,
        objectif: Math.min(100, theme.moyenne + 20),
        priorite,
        message,
        actions,
      }
    })
    .sort((a, b) => a.score - b.score)
})

// ─── Methods ──────────────────────────────────────────────────────────────────
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR')
}

function isUrgent(test) {
  const diff = (new Date(test.dateFin) - new Date()) / (1000 * 60 * 60 * 24)
  return diff <= 3
}

function statusLabel(statut) {
  return { disponible: 'Disponible', en_cours: 'En cours', en_attente: 'À venir' }[statut] ?? statut
}

function scoreClass(score) {
  if (score >= 75) return 'excellent'
  if (score >= 60) return 'bon'
  if (score >= 40) return 'moyen'
  return 'faible'
}

function prioriteLabel(p) {
  return { haute: '🔴 Priorité haute', moyenne: '🟡 Priorité moyenne', basse: '🟢 À maintenir' }[p]
}

function commencerTest(test) {
  testSelectionne.value = test
  showModal.value = true
}

function reprendreTest(test) {
  alert(`Reprise du test : ${test.titre} (à implémenter avec le router)`)
}

function confirmerDemarrage() {
  showModal.value = false
  router.push(`/candidat/test/${testSelectionne.value.id}`)
}

function voirDetails(resultat) {
  router.push(`/candidat/resultats/${resultat.id}`)
}
</script>

<style scoped>
/* ─── Base ──────────────────────────────────────────────────────────────────── */
.candidat-view {
  min-height: 100vh;
  background: #f0f4f8;
  font-family: 'Segoe UI', system-ui, sans-serif;
  color: #1e293b;
  padding: 24px;
}

/* ─── Stats Bar ─────────────────────────────────────────────────────────────── */
.stats-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.stat-card {
  background: #fff;
  border-radius: 14px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  transition: transform 0.15s;
}
.stat-card:hover { transform: translateY(-2px); }

.stat-icon { font-size: 28px; }
.stat-info { display: flex; flex-direction: column; }
.stat-value { font-size: 1.6rem; font-weight: 700; color: #3ecf8e; line-height: 1; }
.stat-label { font-size: 0.75rem; color: #64748b; margin-top: 2px; }

/* ─── Main ──────────────────────────────────────────────────────────────────── */
.main-content {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.07);
  overflow: hidden;
}

/* ─── Tabs ──────────────────────────────────────────────────────────────────── */
.tab-nav {
  display: flex;
  border-bottom: 2px solid #e2e8f0;
  background: #fafafa;
  padding: 0 24px;
  gap: 4px;
}

.tab-btn {
  padding: 14px 20px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 0.88rem;
  font-weight: 500;
  color: #64748b;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}
.tab-btn:hover { color: #3ecf8e; }
.tab-btn.active { color: #3ecf8e; border-bottom-color: #3ecf8e; font-weight: 600; }
.tab-icon { font-size: 1rem; }

/* ─── Tab Content ───────────────────────────────────────────────────────────── */
.tab-content { padding: 28px; }

.section-header { margin-bottom: 24px; }
.section-header h2 { font-size: 1.35rem; font-weight: 700; margin: 0 0 4px; }
.section-subtitle { color: #64748b; font-size: 0.88rem; margin: 0; }

/* ─── Empty State ───────────────────────────────────────────────────────────── */
.empty-state {
  text-align: center;
  padding: 48px;
  color: #94a3b8;
}
.empty-icon { font-size: 3rem; margin-bottom: 12px; }

/* ─── Tests Grid ────────────────────────────────────────────────────────────── */
.tests-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.test-card {
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  padding: 20px;
  transition: box-shadow 0.2s, border-color 0.2s;
  background: #fff;
}
.test-card:hover { box-shadow: 0 4px 16px rgba(62,207,142,0.12); border-color: #3ecf8e; }
.test-card.urgent { border-color: #f97316; background: #fff7ed; }

.test-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}
.test-theme-badge {
  font-size: 0.72rem;
  background: #e8faf2;
  color: #16a34a;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: 500;
}
.test-status-badge {
  font-size: 0.72rem;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: 600;
}
.test-status-badge.disponible { background: #dbeafe; color: #1d4ed8; }
.test-status-badge.en_cours   { background: #fef9c3; color: #854d0e; }
.test-status-badge.en_attente { background: #f1f5f9; color: #64748b; }

.test-title { font-size: 1.05rem; font-weight: 700; margin: 0 0 6px; }
.test-description { font-size: 0.83rem; color: #64748b; margin: 0 0 14px; line-height: 1.5; }

.test-meta { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
.meta-item { font-size: 0.78rem; color: #475569; display: flex; align-items: center; gap: 4px; }
.meta-icon { font-size: 0.9rem; }

.test-progress-bar { margin-bottom: 14px; }
.progress-label { font-size: 0.75rem; color: #64748b; margin-bottom: 4px; }
.progress-track { height: 6px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
.progress-fill { height: 100%; background: #3ecf8e; border-radius: 99px; transition: width 0.4s; }
.progress-pct { font-size: 0.75rem; color: #3ecf8e; font-weight: 600; }

/* ─── Buttons ───────────────────────────────────────────────────────────────── */
.btn {
  padding: 9px 20px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.18s;
}
.btn-primary { background: #3ecf8e; color: #fff; }
.btn-primary:hover { background: #2db87d; }
.btn-warning { background: #f59e0b; color: #fff; }
.btn-warning:hover { background: #d97706; }
.btn-secondary { background: #e2e8f0; color: #475569; }
.btn-secondary:hover { background: #cbd5e1; }
.btn-outline { background: transparent; border: 1.5px solid #3ecf8e; color: #3ecf8e; }
.btn-outline:hover { background: #e8faf2; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }

/* ─── Result Cards ──────────────────────────────────────────────────────────── */
.result-card {
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  padding: 20px;
  margin-bottom: 16px;
  transition: box-shadow 0.2s;
}
.result-card:hover { box-shadow: 0 2px 12px rgba(0,0,0,0.07); }

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}
.result-info h3 { margin: 0 0 4px; font-size: 1.05rem; }
.result-date { font-size: 0.8rem; color: #94a3b8; }

.result-score-circle {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 3px solid;
  flex-shrink: 0;
}
.result-score-circle.excellent { border-color: #16a34a; color: #16a34a; }
.result-score-circle.bon       { border-color: #3ecf8e; color: #3ecf8e; }
.result-score-circle.moyen     { border-color: #f59e0b; color: #f59e0b; }
.result-score-circle.faible    { border-color: #ef4444; color: #ef4444; }

.score-number { font-size: 1.3rem; font-weight: 800; line-height: 1; }
.score-unit { font-size: 0.65rem; }

.result-themes { margin-bottom: 16px; }
.theme-score { margin-bottom: 8px; }
.theme-label {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  color: #475569;
  margin-bottom: 3px;
}
.theme-pct { font-weight: 600; }
.theme-bar { height: 6px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
.theme-fill { height: 100%; border-radius: 99px; transition: width 0.5s; }
.theme-fill.excellent { background: #16a34a; }
.theme-fill.bon       { background: #3ecf8e; }
.theme-fill.moyen     { background: #f59e0b; }
.theme-fill.faible    { background: #ef4444; }

.result-footer { display: flex; justify-content: space-between; align-items: center; }
.result-verdict { font-size: 0.88rem; font-weight: 600; }
.result-verdict.reussi { color: #16a34a; }
.result-verdict.echec  { color: #ef4444; }

/* ─── Stats Page ────────────────────────────────────────────────────────────── */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.stat-block {
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  padding: 20px;
}
.stat-block-title { font-size: 0.95rem; font-weight: 700; margin: 0 0 16px; }

.theme-stat-row {
  display: grid;
  grid-template-columns: 140px 1fr 52px;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.theme-name { font-size: 0.82rem; color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.theme-bar-bg { height: 8px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
.theme-bar-val { height: 100%; border-radius: 99px; }
.theme-bar-val.excellent { background: #16a34a; }
.theme-bar-val.bon       { background: #3ecf8e; }
.theme-bar-val.moyen     { background: #f59e0b; }
.theme-bar-val.faible    { background: #ef4444; }
.theme-score-val { font-size: 0.82rem; font-weight: 700; text-align: right; }
.theme-score-val.excellent { color: #16a34a; }
.theme-score-val.bon       { color: #3ecf8e; }
.theme-score-val.moyen     { color: #f59e0b; }
.theme-score-val.faible    { color: #ef4444; }

.historique-list { display: flex; flex-direction: column; gap: 10px; }
.historique-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #fafafa;
  border-radius: 8px;
}
.hist-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}
.hist-dot.excellent { background: #16a34a; }
.hist-dot.bon       { background: #3ecf8e; }
.hist-dot.moyen     { background: #f59e0b; }
.hist-dot.faible    { background: #ef4444; }
.hist-info { flex: 1; display: flex; flex-direction: column; }
.hist-titre { font-size: 0.85rem; font-weight: 600; }
.hist-date { font-size: 0.75rem; color: #94a3b8; }
.hist-score { font-size: 0.9rem; font-weight: 700; }
.hist-score.excellent { color: #16a34a; }
.hist-score.bon       { color: #3ecf8e; }
.hist-score.moyen     { color: #f59e0b; }
.hist-score.faible    { color: #ef4444; }

/* ─── IA Section ────────────────────────────────────────────────────────────── */
.ia-banner {
  display: flex;
  align-items: center;
  gap: 14px;
  background: linear-gradient(135deg, #e8faf2, #f0fdf4);
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 24px;
  border: 1px solid #bbf7d0;
}
.ia-avatar { font-size: 2.2rem; }
.ia-intro strong { font-size: 1rem; display: block; margin-bottom: 2px; }
.ia-intro p { font-size: 0.8rem; color: #64748b; margin: 0; }

.ia-cards { display: flex; flex-direction: column; gap: 16px; }

.ia-card {
  border-radius: 12px;
  padding: 18px;
  border-left: 4px solid;
}
.ia-card.haute  { background: #fff1f2; border-color: #ef4444; }
.ia-card.moyenne { background: #fffbeb; border-color: #f59e0b; }
.ia-card.basse  { background: #f0fdf4; border-color: #3ecf8e; }

.ia-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}
.ia-priority-badge { font-size: 0.78rem; font-weight: 700; }
.ia-theme { font-size: 0.92rem; font-weight: 700; }

.ia-message { font-size: 0.86rem; color: #374151; margin: 0 0 12px; line-height: 1.5; }

.ia-actions-list { margin-bottom: 12px; display: flex; flex-direction: column; gap: 4px; }
.ia-action-item { font-size: 0.82rem; color: #475569; display: flex; gap: 8px; }
.ia-check { color: #3ecf8e; font-weight: 700; }

.ia-score-info { font-size: 0.82rem; color: #6b7280; }

/* ─── Modal ─────────────────────────────────────────────────────────────────── */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-box {
  background: #fff;
  border-radius: 18px;
  padding: 32px;
  width: 380px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}
.modal-icon { font-size: 2.5rem; margin-bottom: 12px; }
.modal-box h3 { font-size: 1.2rem; margin: 0 0 8px; }
.modal-box p { color: #475569; margin: 0 0 16px; }

.modal-info-grid {
  display: flex;
  justify-content: center;
  gap: 24px;
  background: #f8fafc;
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 16px;
}
.modal-info-item { display: flex; align-items: center; gap: 6px; font-size: 0.88rem; font-weight: 500; }
.mi-icon { font-size: 1rem; }

.modal-warning {
  font-size: 0.8rem;
  color: #f59e0b;
  background: #fffbeb;
  border-radius: 8px;
  padding: 8px 12px;
  margin-bottom: 20px !important;
}
.modal-actions { display: flex; gap: 12px; justify-content: center; }

/* ─── Responsive ────────────────────────────────────────────────────────────── */
@media (max-width: 900px) {
  .stats-bar { grid-template-columns: repeat(2, 1fr); }
  .stats-grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .candidat-view { padding: 12px; }
  .stats-bar { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .tab-nav { overflow-x: auto; padding: 0 12px; }
  .tab-btn { white-space: nowrap; }
  .tab-content { padding: 16px; }
  .tests-grid { grid-template-columns: 1fr; }
  .theme-stat-row { grid-template-columns: 100px 1fr 40px; }
}
</style>
