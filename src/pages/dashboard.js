// ============================================
// EchoLearn — Dashboard Page
// ============================================

import { languages } from '../data/languages.js';
import { state } from '../state.js';
import { getOverallStats, renderProgressBar, renderCircularProgress } from '../utils/progress.js';
import { animateFadeInUp, animateStaggerCards, animateScaleIn, setupNavbarScroll } from '../utils/animations.js';

export function renderDashboard() {
  const stats = getOverallStats();

  const html = `
    <nav class="navbar scrolled" id="navbar">
      <div class="navbar-inner">
        <div class="navbar-logo" onclick="location.hash='/'">
          <div class="navbar-logo-icon">⟨/⟩</div>
          EchoLearn
        </div>
        <div class="navbar-links" id="navLinks">
          <a class="navbar-link" href="#/" id="nav-home">Home</a>
          <a class="navbar-link" href="#/dashboard" id="nav-dashboard" style="color: var(--text-primary);">Dashboard</a>
          <a class="navbar-link" href="#/dashboard?scroll=choose-language-section" id="nav-languages">Languages</a>
        </div>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>

    <div class="dashboard-page" id="dashboard-page">
      <div class="dashboard-bg-glow" id="dashboard-bg-glow"></div>
      <div class="container">
        <div class="dashboard-header">
          <p class="dashboard-greeting">Your Learning Hub</p>
          <h1 class="dashboard-title">Dashboard</h1>
        </div>

        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 0 8px var(--accent-cyan));"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            </div>
            <div class="stat-card-value text-gradient">${stats.overallProgress}%</div>
            <div class="stat-card-label">Overall Progress</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 0 8px var(--accent-green));"><path d="M22 11.08V12a10 10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </div>
            <div class="stat-card-value">${stats.completedLessons}<span style="color: var(--text-tertiary); font-size: 1rem;">/${stats.totalLessons}</span></div>
            <div class="stat-card-label">Lessons Done</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 0 8px var(--accent-orange));"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
            </div>
            <div class="stat-card-value">${stats.practiceAccuracy}%</div>
            <div class="stat-card-label">Practice Accuracy</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 0 8px var(--accent-purple));"><path d="M9 3H15"></path><path d="M10 3V8L3 19C2.46957 19.913 3.125 21 4.19615 21H19.8038C20.875 21 21.5304 19.913 21 19L14 8V3"></path><path d="M3 15H21"></path></svg>
            </div>
            <div class="stat-card-value">${stats.totalTests}</div>
            <div class="stat-card-label">Tests Taken</div>
          </div>
        </div>

        <div class="settings-card" style="margin-bottom: var(--space-3xl); padding: var(--space-xl); background: rgba(167, 139, 250, 0.05); border: 1px solid rgba(167, 139, 250, 0.2); border-radius: var(--radius-lg); position: relative; overflow: hidden;">
          <div style="position: absolute; top:0; right:0; width: 150px; height: 150px; background: radial-gradient(circle, rgba(167, 139, 250, 0.1) 0%, transparent 70%); pointer-events: none;"></div>
          <h2 style="font-size: 1.1rem; font-weight: 700; margin-bottom: var(--space-sm); display: flex; align-items: center; gap: var(--space-sm);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
            AI Tutor Configuration
          </h2>
          <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: var(--space-md);">Enter your Gemini API key from <a href="https://aistudio.google.com/app/apikey" target="_blank" style="color: var(--accent-cyan); text-decoration: underline;">Google AI Studio</a> to enable hints and code-checking.</p>
          <div style="display: flex; gap: var(--space-md);">
            <input type="password" id="gemini-key-input" placeholder="AIza..." value="${state.getApiKey() || ''}" style="flex: 1; background: rgba(0,0,0,0.3); border: 1px solid var(--border-subtle); padding: 0.8rem 1.2rem; border-radius: var(--radius-md); font-family: var(--font-mono); font-size: 0.9rem;">
            <button class="btn btn-primary" id="save-key-btn" style="padding: 0 1.5rem;">Save Key</button>
          </div>
          <div id="settings-feedback" style="margin-top: var(--space-sm); font-size: 0.8rem;"></div>
        </div>

        <div class="lang-cards-section" id="choose-language-section">
          <div class="section-header" style="text-align: left; margin-bottom: var(--space-xl);">
            <h2 class="section-title" style="font-size: 1.5rem;">Choose a Language</h2>
            <p class="section-subtitle" style="margin: 0; font-size: 0.9rem;">Start or continue learning</p>
          </div>
          <div class="lang-cards-grid">
            ${languages.map(lang => {
              const completed = state.getCompletedLessonsCount(lang.id);
              const progress = lang.lessons.length > 0 ? Math.round((completed / lang.lessons.length) * 100) : 0;
              return `
                <div class="lang-card" onclick="location.hash='/language/${lang.id}'" id="dashboard-card-${lang.id}" style="--card-color: ${lang.color}; --card-glow: ${lang.color};">
                  <div class="lang-card-header">
                    <div class="lang-card-icon" style="background: ${lang.bgColor}; color: ${lang.color}; border: 1px solid ${lang.borderColor};">
                      ${lang.icon}
                    </div>
                    <div class="lang-card-info">
                      <h3>${lang.name}</h3>
                      <p>${lang.lessons.length} lessons</p>
                    </div>
                  </div>
                  <p class="lang-card-desc">${lang.description}</p>
                  <div class="lang-card-stats">
                    <div class="lang-card-stat">📖 <span>${lang.lessons.length}</span> Lessons</div>
                    <div class="lang-card-stat">🧩 <span>${lang.practiceQuestions.length}</span> Questions</div>
                  </div>
                  <div class="lang-card-progress">
                    <div class="lang-card-progress-header">
                      <span class="lang-card-progress-label">Progress</span>
                      <span class="lang-card-progress-value">${progress}%</span>
                    </div>
                    ${renderProgressBar(progress)}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        ${renderRecentActivity()}
      </div>
    </div>
  `;

  setTimeout(() => {
    setupNavbarScroll();
    animateFadeInUp('.stat-card', 0.1);
    animateStaggerCards('.lang-card', 0.3);

    // Dashboard Background Glow Tracking
    const dashPage = document.getElementById('dashboard-page');
    if (dashPage) {
      dashPage.addEventListener('mousemove', (e) => {
        const rect = dashPage.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(2);
        const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(2);
        dashPage.style.setProperty('--mouse-x', `${x}%`);
        dashPage.style.setProperty('--mouse-y', `${y}%`);
      });
    }

    // Mobile menu
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
      });
    }

    // API Key Logic
    const keyInput = document.getElementById('gemini-key-input');
    const saveBtn = document.getElementById('save-key-btn');
    const feedback = document.getElementById('settings-feedback');

    if (saveBtn && keyInput) {
      saveBtn.addEventListener('click', () => {
        const key = keyInput.value.trim();
        if (!key) {
          feedback.innerHTML = '<span style="color: var(--accent-red);">Please enter a key.</span>';
          return;
        }
        if (key.startsWith('ghp_')) {
          feedback.innerHTML = '<span style="color: var(--accent-orange);">Warning: This looks like a GitHub token. You need a Google AI Gemini key (starts with AIza).</span>';
        } else {
          state.saveApiKey(key);
          feedback.innerHTML = '<span style="color: var(--accent-green);">Key saved successfully!</span>';
          setTimeout(() => { if(feedback) feedback.innerHTML = ''; }, 3000);
        }
      });
    }
  }, 100);

  return html;
}

function renderRecentActivity() {
  const allResults = state.getAllTestResults().slice(0, 5);
  
  if (allResults.length === 0) {
    return `
      <div class="empty-state">
        <div class="empty-state-icon">🚀</div>
        <h3>Start Your Journey</h3>
        <p>Pick a language above and begin your first lesson!</p>
      </div>
    `;
  }

  return `
    <div style="margin-top: var(--space-2xl);">
      <h2 style="font-size: 1.3rem; font-weight: 700; margin-bottom: var(--space-lg);">Recent Test Results</h2>
      <div style="display: flex; flex-direction: column; gap: var(--space-md);">
        ${allResults.map(r => {
          const lang = languages.find(l => l.id === r.langId);
          const percent = r.total > 0 ? Math.round((r.score / r.total) * 100) : 0;
          return `
            <div class="activity-card" style="padding: var(--space-lg);">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: var(--space-md);">
                  <div style="width: 36px; height: 36px; border-radius: 8px; background: ${lang?.bgColor || 'var(--bg-glass)'}; color: ${lang?.color || 'var(--text-primary)'}; display: flex; align-items: center; justify-content: center; font-size: 0.85rem; font-weight: 700; font-family: var(--font-mono);">${lang?.icon || '?'}</div>
                  <div>
                    <div style="font-weight: 600;">${lang?.name || 'Unknown'} Test</div>
                    <div style="font-size: 0.8rem; color: var(--text-tertiary);">${new Date(r.date).toLocaleDateString()}</div>
                  </div>
                </div>
                <div style="text-align: right;">
                  <div style="font-weight: 700; color: ${percent >= 70 ? 'var(--accent-green)' : percent >= 50 ? 'var(--accent-orange)' : 'var(--accent-red)'};">${percent}%</div>
                  <div style="font-size: 0.75rem; color: var(--text-tertiary);">${r.score}/${r.total}</div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
