<template>
  <div class="landing">

    <!-- Nav -->
    <nav class="landing-nav">
      <div class="nav-inner">
        <div class="nav-logo">
          <img src="@/assets/logo.png" alt="Skillvia" class="logo-img" />
        </div>
        <div class="nav-links">
          <a href="#features">Fonctionnalités</a>
          <a href="#roles">Qui sommes-nous</a>
          <router-link to="/auth/login" class="btn-login">Se connecter</router-link>
          <router-link to="/auth/register" class="btn-register">Commencer →</router-link>
        </div>
      </div>
    </nav>

    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg">
        <div class="hero-blob blob1"></div>
        <div class="hero-blob blob2"></div>
        <div class="hero-grid"></div>
      </div>
      <div class="hero-content">
        <div class="hero-badge">🚀 Plateforme SaaS d'évaluation</div>
        <h1 class="hero-title">
          Évaluez vos candidats<br>
          <span class="hero-accent">avec précision</span>
        </h1>
        <p class="hero-desc">
          Skillvia connecte entreprises, formateurs et candidats dans une plateforme unifiée
          pour des évaluations intelligentes et des résultats fiables.
        </p>
        <div class="hero-actions">
          <router-link to="/auth/register" class="btn-hero-primary">
            Créer un compte gratuit
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
          </router-link>
          <router-link to="/auth/login" class="btn-hero-secondary">
            Se connecter →
          </router-link>
        </div>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-num">500+</span>
            <span class="stat-label">Candidats évalués</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-num">98%</span>
            <span class="stat-label">Satisfaction</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-num">50+</span>
            <span class="stat-label">Entreprises</span>
          </div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="dashboard-preview">
          <div class="preview-header">
            <div class="preview-dots">
              <span></span><span></span><span></span>
            </div>
            <span class="preview-title">Dashboard Formateur</span>
          </div>
          <div class="preview-body">
            <div class="preview-stat">
              <div class="pstat-icon green">📋</div>
              <div>
                <div class="pstat-val">12</div>
                <div class="pstat-label">Tests actifs</div>
              </div>
            </div>
            <div class="preview-stat">
              <div class="pstat-icon blue">👥</div>
              <div>
                <div class="pstat-val">48</div>
                <div class="pstat-label">Candidats</div>
              </div>
            </div>
            <div class="preview-bar-section">
              <div class="pbar-label">Taux de réussite</div>
              <div class="pbar-track"><div class="pbar-fill" style="width: 78%"></div></div>
              <span class="pbar-val">78%</span>
            </div>
            <div class="preview-list">
              <div class="plist-item" v-for="t in previewTests" :key="t.name">
                <div class="plist-dot" :class="t.color"></div>
                <span>{{ t.name }}</span>
                <span class="plist-badge" :class="t.color">{{ t.status }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="features">
      <div class="section-inner">
        <div class="section-header">
          <span class="section-badge">Fonctionnalités</span>
          <h2 class="section-title">Tout ce dont vous avez besoin</h2>
          <p class="section-desc">Une suite complète d'outils pour gérer vos évaluations de A à Z</p>
        </div>
        <div class="features-grid">
          <div class="feature-card" v-for="f in features" :key="f.title">
            <div class="feature-icon">{{ f.icon }}</div>
            <h3 class="feature-title">{{ f.title }}</h3>
            <p class="feature-desc">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Roles -->
    <section id="roles" class="roles">
      <div class="section-inner">
        <div class="section-header">
          <span class="section-badge">Rôles</span>
          <h2 class="section-title">Une plateforme, plusieurs acteurs</h2>
        </div>
        <div class="roles-grid">
          <div class="role-card" v-for="r in roles" :key="r.title" :class="r.color">
            <div class="role-icon">{{ r.icon }}</div>
            <h3 class="role-title">{{ r.title }}</h3>
            <p class="role-desc">{{ r.desc }}</p>
            <ul class="role-features">
              <li v-for="f in r.features" :key="f">✓ {{ f }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta">
      <div class="cta-inner">
        <h2 class="cta-title">Prêt à commencer ?</h2>
        <p class="cta-desc">Rejoignez des centaines d'entreprises qui font confiance à Skillvia</p>
        <div class="cta-actions">
          <router-link to="/auth/register" class="btn-hero-primary">Créer un compte →</router-link>
          <router-link to="/auth/login" class="btn-hero-secondary">Se connecter</router-link>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section class="contact">
      <div class="section-inner">
        <div class="section-header">
          <span class="section-badge">Contact</span>
          <h2 class="section-title">Contactez-nous</h2>
          <p class="section-desc">Notre équipe est disponible pour répondre à vos questions</p>
        </div>
        <div class="contact-cards">
          <div class="contact-card">
            <div class="contact-icon">📧</div>
            <div class="contact-label">Email</div>
            <a href="mailto:skillvia170@gmail.com" class="contact-value">skillvia170@gmail.com</a>
          </div>
          <div class="contact-card">
            <div class="contact-icon">📞</div>
            <div class="contact-label">Téléphone</div>
            <a href="tel:+21671234567" class="contact-value">+216 71 234 567</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="landing-footer">
      <div class="footer-inner">
        <div class="footer-logo">
          <img src="@/assets/logo.png" alt="Skillvia" style="height:28px; width:auto;" />
          <span>Skillvia © 2026</span>
        </div>
        <div class="footer-links">
          <router-link to="/auth/login">Connexion</router-link>
          <router-link to="/auth/register">Inscription</router-link>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup lang="ts">
const previewTests = [
  { name: 'JavaScript Avancé', status: 'Actif', color: 'green' },
  { name: 'React Junior', status: 'Actif', color: 'green' },
  { name: 'Base de données', status: 'Brouillon', color: 'gray' },
]

const features = [
  { icon: '📝', title: 'Création de tests', desc: 'Créez des questionnaires avec QCM, QCU, vrai/faux. Définissez durée, niveau et plages horaires.' },
  { icon: '⏱️', title: 'Chronomètre intégré', desc: 'Les candidats passent les tests avec un chronomètre en temps réel et une progression visible.' },
  { icon: '📊', title: 'Rapports détaillés', desc: 'Analysez les résultats par candidat, par test, et par compétence avec des graphiques clairs.' },
  { icon: '🔒', title: 'Sécurité avancée', desc: 'Authentification par rôle, fenêtres de disponibilité et randomisation des questions.' },
  { icon: '🤖', title: 'Recommandations IA', desc: 'Obtenez des recommandations automatiques basées sur les performances des candidats.' },
  { icon: '🔗', title: 'Intégration backend', desc: 'API .NET connectée à PostgreSQL pour une gestion robuste des données en production.' },
]

const roles = [
  {
    icon: '🏢', title: 'Entreprise', color: 'orange',
    desc: 'Pilotez votre équipe de formateurs et suivez les évaluations de vos candidats',
    features: ['Ajouter et gérer les formateurs', 'Suivre les résultats globaux', 'Tableau de bord entreprise', 'Statistiques avancées']
  },
  {
    icon: '📚', title: 'Formateur', color: 'green',
    desc: 'Créez vos tests et gérez vos candidats de A à Z',
    features: ['Créer des questionnaires', 'Ajouter des candidats', 'Publier et planifier les tests', 'Consulter les rapports']
  },
  {
    icon: '🎓', title: 'Candidat', color: 'blue',
    desc: 'Passez vos évaluations dans les meilleures conditions',
    features: ['Accéder aux tests disponibles', 'Chronomètre intégré', 'Voir ses résultats', 'Suivi de progression']
  },
]
</script>

<style scoped>
.logo-img { height:120x; width: auto; object-fit: contain; }

/* ─── Contact ─────────────────────────────────────────────── */
.contact { padding: 80px 0; background: white; }
.contact-cards { display: flex; gap: 24px; justify-content: center; flex-wrap: wrap; }
.contact-card {
  background: #f8fafc; border: 1px solid #e2e8f0;
  border-radius: 20px; padding: 32px 48px; text-align: center;
  transition: all 0.2s; min-width: 220px;
}
.contact-card:hover { border-color: #3ecf8e; transform: translateY(-4px); }
.contact-icon { font-size: 2rem; margin-bottom: 12px; }
.contact-label { font-size: 0.72rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
.contact-value { font-size: 0.95rem; font-weight: 700; color: #1e293b; text-decoration: none; transition: color 0.2s; }
.contact-value:hover { color: #3ecf8e; }

.landing {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #f8fafc;
  color: #1e293b;
}

/* ─── Nav ─────────────────────────────────────────────────── */
.landing-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e2e8f0;
}
.nav-inner {
  max-width: 1200px; margin: 0 auto;
  padding: 16px 24px;
  display: flex; align-items: center; justify-content: space-between;
}
.nav-logo { display: flex; align-items: center; gap: 10px; }
.logo-icon {
  width: 36px; height: 36px; background: #1e293b;
  border-radius: 10px; display: flex; align-items: center; justify-content: center;
  color: #3ecf8e; font-weight: 900; font-size: 0.75rem; letter-spacing: -1px;
}
.logo-icon.sm { width: 28px; height: 28px; font-size: 0.65rem; }
.logo-text { font-weight: 800; font-size: 1.1rem; color: #1e293b; }
.nav-links { display: flex; align-items: center; gap: 24px; }
.nav-links a { font-size: 0.85rem; font-weight: 600; color: #64748b; text-decoration: none; transition: color 0.2s; }
.nav-links a:hover { color: #1e293b; }
.btn-login {
  padding: 8px 18px; border-radius: 10px; background: #f1f5f9;
  color: #1e293b !important; font-weight: 700; font-size: 0.82rem !important;
}
.btn-register {
  padding: 8px 18px; border-radius: 10px; background: #1e293b;
  color: white !important; font-weight: 700; font-size: 0.82rem !important;
  transition: background 0.2s !important;
}
.btn-register:hover { background: #3ecf8e !important; }

/* ─── Hero ─────────────────────────────────────────────────── */
.hero {
  min-height: 100vh; padding: 120px 24px 80px;
  display: flex; align-items: center; justify-content: center;
  position: relative; overflow: hidden;
  max-width: 1200px; margin: 0 auto; gap: 60px;
}
.hero-bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
.hero-blob {
  position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.12;
}
.blob1 { width: 600px; height: 600px; background: #3ecf8e; top: -200px; right: -100px; }
.blob2 { width: 400px; height: 400px; background: #6366f1; bottom: -100px; left: -100px; }
.hero-grid {
  position: absolute; inset: 0;
  background-image: linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px);
  background-size: 40px 40px; opacity: 0.4;
}
.hero-content { flex: 1; max-width: 540px; position: relative; z-index: 1; }
.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 16px; background: #e8faf2; border: 1px solid #3ecf8e;
  border-radius: 20px; font-size: 0.78rem; font-weight: 700; color: #059669;
  margin-bottom: 20px;
}
.hero-title {
  font-size: 3rem; font-weight: 900; line-height: 1.1;
  color: #0f172a; margin-bottom: 20px;
}
.hero-accent { color: #3ecf8e; }
.hero-desc { font-size: 1rem; color: #64748b; line-height: 1.7; margin-bottom: 32px; }
.hero-actions { display: flex; gap: 14px; margin-bottom: 40px; flex-wrap: wrap; }
.btn-hero-primary {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 14px 28px; background: #1e293b; color: white;
  border-radius: 14px; font-weight: 700; font-size: 0.9rem;
  text-decoration: none; transition: all 0.2s;
}
.btn-hero-primary:hover { background: #3ecf8e; transform: translateY(-2px); }
.btn-hero-secondary {
  display: inline-flex; align-items: center;
  padding: 14px 28px; background: white; color: #1e293b;
  border-radius: 14px; font-weight: 700; font-size: 0.9rem;
  text-decoration: none; border: 2px solid #e2e8f0; transition: all 0.2s;
}
.btn-hero-secondary:hover { border-color: #3ecf8e; }
.hero-stats { display: flex; align-items: center; gap: 24px; }
.stat-item { display: flex; flex-direction: column; gap: 2px; }
.stat-num { font-size: 1.5rem; font-weight: 900; color: #0f172a; }
.stat-label { font-size: 0.75rem; color: #94a3b8; font-weight: 600; }
.stat-divider { width: 1px; height: 36px; background: #e2e8f0; }

/* ─── Dashboard Preview ───────────────────────────────────── */
.hero-visual { flex: 1; max-width: 440px; position: relative; z-index: 1; }
.dashboard-preview {
  background: white; border-radius: 20px; box-shadow: 0 20px 60px rgba(0,0,0,0.12);
  border: 1px solid #e2e8f0; overflow: hidden;
}
.preview-header {
  background: #1e293b; padding: 14px 16px;
  display: flex; align-items: center; gap: 12px;
}
.preview-dots { display: flex; gap: 6px; }
.preview-dots span { width: 10px; height: 10px; border-radius: 50%; background: #475569; }
.preview-dots span:first-child { background: #ef4444; }
.preview-dots span:nth-child(2) { background: #f59e0b; }
.preview-dots span:nth-child(3) { background: #22c55e; }
.preview-title { color: #94a3b8; font-size: 0.75rem; font-weight: 600; }
.preview-body { padding: 20px; display: flex; flex-direction: column; gap: 16px; }
.preview-stat { display: flex; align-items: center; gap: 12px; }
.pstat-icon {
  width: 40px; height: 40px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center; font-size: 1.2rem;
}
.pstat-icon.green { background: #e8faf2; }
.pstat-icon.blue { background: #eff6ff; }
.pstat-val { font-size: 1.4rem; font-weight: 900; color: #0f172a; line-height: 1; }
.pstat-label { font-size: 0.72rem; color: #94a3b8; font-weight: 600; }
.preview-bar-section { display: flex; align-items: center; gap: 10px; }
.pbar-label { font-size: 0.72rem; font-weight: 700; color: #475569; white-space: nowrap; }
.pbar-track { flex: 1; height: 6px; background: #f1f5f9; border-radius: 3px; overflow: hidden; }
.pbar-fill { height: 100%; background: #3ecf8e; border-radius: 3px; }
.pbar-val { font-size: 0.72rem; font-weight: 800; color: #3ecf8e; }
.preview-list { display: flex; flex-direction: column; gap: 8px; }
.plist-item {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 12px; background: #f8fafc; border-radius: 10px;
  font-size: 0.78rem; font-weight: 600; color: #475569;
}
.plist-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.plist-dot.green { background: #3ecf8e; }
.plist-dot.gray { background: #cbd5e1; }
.plist-badge {
  margin-left: auto; font-size: 0.65rem; font-weight: 800;
  padding: 2px 8px; border-radius: 6px;
}
.plist-badge.green { background: #e8faf2; color: #059669; }
.plist-badge.gray { background: #f1f5f9; color: #94a3b8; }

/* ─── Sections communes ───────────────────────────────────── */
.section-inner { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.section-header { text-align: center; margin-bottom: 60px; }
.section-badge {
  display: inline-block; padding: 4px 16px; background: #e8faf2;
  border-radius: 20px; font-size: 0.72rem; font-weight: 800;
  color: #059669; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 12px;
}
.section-title { font-size: 2rem; font-weight: 900; color: #0f172a; margin-bottom: 12px; }
.section-desc { font-size: 0.95rem; color: #64748b; }

/* ─── Features ────────────────────────────────────────────── */
.features { padding: 100px 0; background: white; }
.features-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}
.feature-card {
  padding: 28px; border-radius: 18px; border: 1px solid #f1f5f9;
  background: #f8fafc; transition: all 0.2s;
}
.feature-card:hover { border-color: #3ecf8e; transform: translateY(-4px); box-shadow: 0 12px 32px rgba(62,207,142,0.1); }
.feature-icon { font-size: 2rem; margin-bottom: 14px; }
.feature-title { font-size: 1rem; font-weight: 800; color: #0f172a; margin-bottom: 8px; }
.feature-desc { font-size: 0.85rem; color: #64748b; line-height: 1.6; }

/* ─── Roles ───────────────────────────────────────────────── */
.roles { padding: 100px 0; background: #f8fafc; }
.roles-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}
.role-card {
  padding: 28px; border-radius: 18px; border: 2px solid;
  transition: all 0.2s;
}
.role-card:hover { transform: translateY(-4px); }
.role-card.green { background: #f0fdf4; border-color: #86efac; }
.role-card.blue { background: #eff6ff; border-color: #93c5fd; }
.role-card.purple { background: #f5f3ff; border-color: #c4b5fd; }
.role-card.orange { background: #fff7ed; border-color: #fdba74; }
.role-icon { font-size: 2rem; margin-bottom: 12px; }
.role-title { font-size: 1.1rem; font-weight: 800; color: #0f172a; margin-bottom: 8px; }
.role-desc { font-size: 0.82rem; color: #64748b; margin-bottom: 16px; line-height: 1.5; }
.role-features { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.role-features li { font-size: 0.8rem; font-weight: 600; color: #475569; }

/* ─── CTA ─────────────────────────────────────────────────── */
.cta { padding: 100px 24px; background: #1e293b; text-align: center; }
.cta-inner { max-width: 600px; margin: 0 auto; }
.cta-title { font-size: 2.2rem; font-weight: 900; color: white; margin-bottom: 16px; }
.cta-desc { font-size: 1rem; color: #94a3b8; margin-bottom: 36px; }
.cta-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
.cta .btn-hero-secondary { color: white; border-color: #475569; }
.cta .btn-hero-secondary:hover { border-color: #3ecf8e; color: #3ecf8e; }

/* ─── Footer ──────────────────────────────────────────────── */
.landing-footer { padding: 24px; background: #0f172a; }
.footer-inner {
  max-width: 1200px; margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between;
}
.footer-logo { display: flex; align-items: center; gap: 10px; color: #64748b; font-size: 0.82rem; font-weight: 600; }
.footer-links { display: flex; gap: 20px; }
.footer-links a { color: #64748b; font-size: 0.82rem; text-decoration: none; font-weight: 600; transition: color 0.2s; }
.footer-links a:hover { color: #3ecf8e; }
</style>
