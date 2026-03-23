// ============================================
// EchoLearn — Test Results Page
// ============================================

import { languages } from '../data/languages.js';
import { state } from '../state.js';
import { animateFadeInUp, animateScaleIn, animateCircularProgress, setupNavbarScroll } from '../utils/animations.js';
import gsap from 'gsap';

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

export function renderResults(params) {
  const lang = languages.find(l => l.id === params.id);
  const resultId = params.resultId;

  if (!lang) return '<div class="container" style="padding-top: 8rem;"><h1>Language not found</h1></div>';

  const allResults = state.getTestResults(lang.id);
  const result = allResults.find(r => r.id === resultId);

  if (!result) return '<div class="container" style="padding-top: 8rem;"><h1>Result not found</h1></div>';

  const percent = Math.round((result.score / result.total) * 100);
  const timeTaken = result.timeTaken || 0;
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;

  let message, emoji;
  if (percent >= 90) { message = 'Outstanding!'; emoji = '🏆'; }
  else if (percent >= 70) { message = 'Great Job!'; emoji = '🎉'; }
  else if (percent >= 50) { message = 'Good Effort!'; emoji = '👍'; }
  else { message = 'Keep Learning!'; emoji = '📚'; }

  const radius = 70;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;

  const html = `
    <nav class="navbar scrolled">
      <div class="navbar-inner">
        <div class="navbar-logo" onclick="location.hash='/'">
          <div class="navbar-logo-icon">⟨/⟩</div>
          EchoLearn
        </div>
        <div class="navbar-links" id="navLinks">
          <a class="navbar-link" href="#/">Home</a>
          <a class="navbar-link" href="#/dashboard">Dashboard</a>
          <a class="navbar-link" href="#/language/${lang.id}">${lang.name}</a>
        </div>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>

    <div class="results-page">
      <div class="container-narrow">
        <div class="results-hero">
          <div class="results-score-ring">
            <svg width="180" height="180">
              <defs>
                <linearGradient id="resultGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="${percent >= 70 ? '#10b981' : percent >= 50 ? '#f97316' : '#ef4444'}" />
                  <stop offset="100%" stop-color="${percent >= 70 ? '#06b6d4' : percent >= 50 ? '#eab308' : '#ec4899'}" />
                </linearGradient>
              </defs>
              <circle cx="90" cy="90" r="${radius}" stroke="rgba(255,255,255,0.06)" stroke-width="10" fill="none" />
              <circle id="resultCircle" cx="90" cy="90" r="${radius}" stroke="url(#resultGrad)" stroke-width="10" fill="none" stroke-linecap="round"
                stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"
                style="transform: rotate(-90deg); transform-origin: center;" />
            </svg>
            <div class="results-score-value" id="resultScoreText" style="color: ${percent >= 70 ? 'var(--accent-green)' : percent >= 50 ? 'var(--accent-orange)' : 'var(--accent-red)'};">0%</div>
          </div>
          <h1 class="results-title">${emoji} ${message}</h1>
          <p class="results-subtitle">You scored ${result.score} out of ${result.total} on the ${lang.name} test</p>
        </div>

        <div class="results-stats">
          <div class="result-stat-card">
            <div class="result-stat-icon">✅</div>
            <div class="result-stat-value" style="color: var(--accent-green);">${result.score}</div>
            <div class="result-stat-label">Correct</div>
          </div>
          <div class="result-stat-card">
            <div class="result-stat-icon">❌</div>
            <div class="result-stat-value" style="color: var(--accent-red);">${result.total - result.score}</div>
            <div class="result-stat-label">Incorrect</div>
          </div>
          <div class="result-stat-card">
            <div class="result-stat-icon">⏱</div>
            <div class="result-stat-value">${minutes}:${seconds.toString().padStart(2, '0')}</div>
            <div class="result-stat-label">Time Taken</div>
          </div>
        </div>

        ${result.details ? `
          <div class="results-breakdown">
            <h2>Question Breakdown</h2>
            ${result.details.map((d, i) => `
              <div class="breakdown-item ${d.isCorrect ? 'correct' : 'incorrect'}">
                <div class="breakdown-number">Q${i + 1}</div>
                <div class="breakdown-content">
                  <div class="breakdown-question">${escapeHtml(d.question)}</div>
                  <div class="breakdown-answer">
                    Your answer: <span style="color: ${d.isCorrect ? 'var(--accent-green)' : 'var(--accent-red)'};">${d.userAnswer >= 0 ? escapeHtml(d.options[d.userAnswer]) : 'Not answered'}</span>
                    ${!d.isCorrect ? `<br><strong>Correct: ${escapeHtml(d.options[d.correctAnswer])}</strong>` : ''}
                    ${d.explanation ? `<br><span style="color: var(--text-tertiary); font-size: 0.8rem;">${d.explanation}</span>` : ''}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="results-actions">
          <a class="btn btn-primary btn-lg" href="#/test/${lang.id}" id="btn-retake">Take Another Test</a>
          <a class="btn btn-secondary btn-lg" href="#/language/${lang.id}" id="btn-back-language">Back to ${lang.name}</a>
          <a class="btn btn-ghost btn-lg" href="#/dashboard" id="btn-back-dashboard">Dashboard</a>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    setupNavbarScroll();
    
    // Animate score circle
    const circle = document.getElementById('resultCircle');
    const scoreText = document.getElementById('resultScoreText');
    
    if (circle) {
      gsap.to(circle, {
        strokeDashoffset: offset,
        duration: 1.5,
        ease: 'power2.out',
        delay: 0.5
      });
    }

    if (scoreText) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: percent,
        duration: 1.5,
        ease: 'power2.out',
        delay: 0.5,
        onUpdate: () => {
          scoreText.textContent = Math.round(obj.val) + '%';
        }
      });
    }

    animateScaleIn('.result-stat-card', 0.8);
    animateFadeInUp('.breakdown-item', 1.2);

    // Mobile menu
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
      });
    }
  }, 100);

  return html;
}
