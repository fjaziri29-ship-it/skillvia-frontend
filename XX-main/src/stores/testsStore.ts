import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface Question {
  id: number
  text: string
  type: 'QCM' | 'QCU' | 'Vrai/Faux'
  options: { text: string; isCorrect: boolean }[]
  difficulty: 'facile' | 'moyen' | 'difficile'
}

export interface Test {
  id: number
  titre: string
  description: string
  theme: string
  niveau: string
  duree: number // minutes
  dateDebut: string
  dateFin: string
  plagesActives: boolean
  joursAutorises: string[]
  heureDebut: string
  heureFin: string
  repriseAutorisee: boolean
  randomisation: boolean
  scoreImmediat: boolean
  scoreMinimum: number
  status: 'draft' | 'published'
  questions: Question[]
  createdAt: string
  formateurId?: number
}

export interface ResultatTest {
  testId: number
  candidatId: number
  score: number
  datePassage: string
  reponses: { questionId: number; reponse: string; correct: boolean }[]
  termine: boolean
}

export const useTestsStore = defineStore('tests', () => {

  // ─── State ───────────────────────────────────────────────────────────────────
  const tests = ref<Test[]>([
    {
      id: 101,
      titre: 'Évaluation Algorithmique Python',
      description: 'Évaluation des structures de données et algorithmes en Python.',
      theme: 'Python',
      niveau: 'intermediaire',
      duree: 45,
      dateDebut: '2026-03-01T08:00',
      dateFin: '2026-03-15T18:00',
      plagesActives: true,
      joursAutorises: ['lun', 'mar', 'mer', 'jeu', 'ven'],
      heureDebut: '08:00',
      heureFin: '18:00',
      repriseAutorisee: false,
      randomisation: true,
      scoreImmediat: true,
      scoreMinimum: 60,
      status: 'published',
      createdAt: '2026-02-28',
      questions: [
        {
          id: 1, text: 'Quelle est la sortie de print(type([])) ?', type: 'QCU', difficulty: 'facile',
          options: [{ text: "<class 'list'>", isCorrect: true }, { text: "<class 'tuple'>", isCorrect: false }, { text: "<class 'dict'>", isCorrect: false }]
        },
        {
          id: 2, text: 'Comment définit-on une fonction en Python ?', type: 'QCU', difficulty: 'facile',
          options: [{ text: 'function foo():', isCorrect: false }, { text: 'def foo():', isCorrect: true }, { text: 'func foo():', isCorrect: false }]
        },
      ]
    },
    {
      id: 102,
      titre: 'Test Intégration React Junior',
      description: 'Concepts de base de React : hooks, Virtual DOM, état.',
      theme: 'JavaScript',
      niveau: 'debutant',
      duree: 30,
      dateDebut: '2026-03-05T09:00',
      dateFin: '2026-03-20T17:00',
      plagesActives: false,
      joursAutorises: ['lun', 'mar', 'mer', 'jeu', 'ven'],
      heureDebut: '09:00',
      heureFin: '17:00',
      repriseAutorisee: true,
      randomisation: false,
      scoreImmediat: true,
      scoreMinimum: 50,
      status: 'published',
      createdAt: '2026-02-25',
      questions: [
        {
          id: 3, text: 'Quel hook React permet de gérer l\'état local ?', type: 'QCU', difficulty: 'facile',
          options: [{ text: 'useEffect', isCorrect: false }, { text: 'useState', isCorrect: true }, { text: 'useContext', isCorrect: false }]
        },
        {
          id: 4, text: 'Le Virtual DOM est :', type: 'QCU', difficulty: 'moyen',
          options: [{ text: 'Une copie légère du DOM réel', isCorrect: true }, { text: 'Un framework CSS', isCorrect: false }, { text: 'Un serveur Node.js', isCorrect: false }]
        },
      ]
    }
  ])

  const resultats = ref<ResultatTest[]>([])

  // ─── Getters ─────────────────────────────────────────────────────────────────

  // Tests publiés visibles par les candidats
  const testsPublies = computed(() =>
    tests.value.filter(t => t.status === 'published')
  )

  // Tests disponibles pour un candidat (dans la fenêtre de dates)
  const testsDisponiblesPourCandidat = computed(() => {
    const now = new Date()
    return testsPublies.value.filter(t => {
      const debut = new Date(t.dateDebut)
      const fin = new Date(t.dateFin)
      return now >= debut && now <= fin
    })
  })

  // Tests à venir
  const testsAVenir = computed(() => {
    const now = new Date()
    return testsPublies.value.filter(t => new Date(t.dateDebut) > now)
  })

  // ─── Actions ─────────────────────────────────────────────────────────────────

  function ajouterTest(data: Omit<Test, 'id' | 'createdAt'>) {
    const newTest: Test = {
      ...data,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0] ?? '',
    }
    tests.value.unshift(newTest)
    return newTest
  }

  function supprimerTest(id: number) {
    tests.value = tests.value.filter(t => t.id !== id)
  }

  function publierTest(id: number) {
    const test = tests.value.find(t => t.id === id)
    if (test) test.status = 'published'
  }

  function getTestById(id: number) {
    return tests.value.find(t => t.id === id)
  }

  function soumettreResultat(resultat: ResultatTest) {
    // Supprimer ancien résultat si existe
    resultats.value = resultats.value.filter(
      r => !(r.testId === resultat.testId && r.candidatId === resultat.candidatId)
    )
    resultats.value.push(resultat)
  }

  function getResultatsCandidat(candidatId: number) {
    return resultats.value.filter(r => r.candidatId === candidatId)
  }

  function getResultatTest(testId: number, candidatId: number) {
    return resultats.value.find(r => r.testId === testId && r.candidatId === candidatId)
  }

  return {
    tests,
    resultats,
    testsPublies,
    testsDisponiblesPourCandidat,
    testsAVenir,
    ajouterTest,
    supprimerTest,
    publierTest,
    getTestById,
    soumettreResultat,
    getResultatsCandidat,
    getResultatTest,
  }
})
