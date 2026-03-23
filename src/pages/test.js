// ============================================
// EchoLearn — AI Test Page
// ============================================

import { languages } from '../data/languages.js';
import { state } from '../state.js';
import { generateTestQuestions } from '../utils/ai.js';
import { renderProgressBar } from '../utils/progress.js';
import { animateFadeInUp, setupNavbarScroll } from '../utils/animations.js';
import gsap from 'gsap';

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

export async function renderTest(params) {
  const lang = languages.find(l => l.id === params.id);
  if (!lang) return '<div class="container" style="padding-top: 8rem;"><h1>Language not found</h1></div>';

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

    <div class="test-page">
      <div class="container-narrow">
        <div class="back-btn" onclick="location.hash='/language/${lang.id}'" id="back-to-lang">
          ← Back to ${lang.name}
        </div>

        <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-xl);">
          <div style="width: 48px; height: 48px; border-radius: 12px; background: ${lang.bgColor}; color: ${lang.color}; display: flex; align-items: center; justify-content: center; font-weight: 700; font-family: var(--font-mono); font-size: 1.1rem; border: 1px solid ${lang.borderColor};">${lang.icon}</div>
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; letter-spacing: -0.02em;">${lang.name} AI Test</h1>
            <p style="font-size: 0.85rem; color: var(--text-tertiary);">Powered by Gemini Flash</p>
          </div>
        </div>

        <div id="testContainer">
          <div class="ai-loading">
            <div class="ai-loading-dots">
              <div class="ai-loading-dot"></div>
              <div class="ai-loading-dot"></div>
              <div class="ai-loading-dot"></div>
            </div>
            <div class="ai-loading-text">Generating your test with Gemini...</div>
            <div class="ai-loading-subtext">Compiling practice topics and formatting questions</div>
            <div class="ai-progress-container" style="width: 100%; max-width: 400px; height: 6px; background: var(--bg-glass); border-radius: 3px; margin-top: var(--space-xl); overflow: hidden; position: relative;">
              <div class="ai-progress-bar" id="aiProgressBar" style="width: 0%; height: 100%; background: linear-gradient(90deg, var(--accent-purple), var(--accent-cyan)); transition: width 0.3s ease-out;"></div>
            </div>
            <div class="ai-progress-text" id="aiProgressText" style="font-size: 0.8rem; color: var(--text-tertiary); margin-top: var(--space-sm); font-family: var(--font-mono);">0%</div>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(async () => {
    setupNavbarScroll();
    
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
      });
    }

    await loadAndStartTest(lang);
  }, 100);

  return html;
}

async function loadAndStartTest(lang) {
  const container = document.getElementById('testContainer');
  const apiKey = state.getApiKey();

  if (!apiKey) {
    container.innerHTML = `
      <div style="background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: var(--space-2xl); text-align: center; max-width: 500px; margin: 0 auto;">
        <div style="font-size: 3rem; margin-bottom: var(--space-md);">🔑</div>
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: var(--space-sm);">Gemini API Key Required</h2>
        <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: var(--space-xl); line-height: 1.6;">
          EchoLearn uses the online Gemini API (gemini-2.5-flash) to dynamically generate custom tests. 
          Your key is saved locally in your browser and is never sent to any other server.
        </p>
        <input type="password" id="apiKeyInput" placeholder="AIzaSy..." style="width: 100%; padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--border-medium); background: var(--bg-body); color: var(--text-primary); font-family: var(--font-mono); font-size: 1rem; margin-bottom: var(--space-md);" />
        <button class="btn btn-primary" id="saveApiKeyBtn" style="width: 100%;">Save Key & Generate Test</button>
      </div>
    `;

    document.getElementById('saveApiKeyBtn').addEventListener('click', () => {
      const key = document.getElementById('apiKeyInput').value.trim();
      if (key) {
        state.saveApiKey(key);
        // Reload test UI by restarting render
        container.innerHTML = `
          <div class="ai-loading">
            <div class="ai-loading-dots">
              <div class="ai-loading-dot"></div>
              <div class="ai-loading-dot"></div>
              <div class="ai-loading-dot"></div>
            </div>
            <div class="ai-loading-text">Generating your test with Gemini...</div>
            <div class="ai-loading-subtext">Compiling practice topics and formatting questions</div>
            <div class="ai-progress-container" style="width: 100%; max-width: 400px; height: 6px; background: var(--bg-glass); border-radius: 3px; margin-top: var(--space-xl); overflow: hidden; position: relative;">
              <div class="ai-progress-bar" id="aiProgressBar" style="width: 0%; height: 100%; background: linear-gradient(90deg, var(--accent-purple), var(--accent-cyan)); transition: width 0.3s ease-out;"></div>
            </div>
            <div class="ai-progress-text" id="aiProgressText" style="font-size: 0.8rem; color: var(--text-tertiary); margin-top: var(--space-sm); font-family: var(--font-mono);">0%</div>
          </div>
        `;
        setTimeout(() => loadAndStartTest(lang), 50);
      }
    });
    return;
  }

  const progressBar = document.getElementById('aiProgressBar');
  const progressText = document.getElementById('aiProgressText');

  // Simulate loading progress
  let progress = 0;
  const loadingInterval = setInterval(() => {
    // Approach 90% asymptoticaly while waiting
    progress += (90 - progress) * 0.1;
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (progressText) progressText.textContent = `${Math.round(progress)}%`;
  }, 500);

  // Try AI generation first
  let questions = await generateTestQuestions(lang.name, lang.topics, 5);

  clearInterval(loadingInterval);
  if (progressBar) progressBar.style.width = '100%';
  if (progressText) progressText.textContent = '100%';

  // Fallback to random subset of practice questions
  if (!questions || questions.length < 5) {
    questions = generateFallbackQuestions(lang);
    container.innerHTML = `
      <div style="padding: var(--space-md); margin-bottom: var(--space-lg); border-radius: var(--radius-md); background: rgba(249, 115, 22, 0.1); border: 1px solid rgba(249, 115, 22, 0.2);">
        <p style="font-size: 0.85rem; color: var(--accent-orange);">
          ⚠️ Could not generate test from Gemini. Using pre-built questions instead.
          <br><span style="font-size: 0.8rem; color: var(--text-tertiary);">Check your API key validity and quota, or your internet connection.</span>
        </p>
      </div>
    `;
    // Append quiz below warning
    const warningHTML = container.innerHTML;
    startTestQuiz(lang, questions, warningHTML);
  } else {
    startTestQuiz(lang, questions, '');
  }
}

function generateFallbackQuestions(lang) {
  // Shuffle and return a subset of practice questions
  const shuffled = [...lang.practiceQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(10, shuffled.length));
}

function startTestQuiz(lang, questions, prefixHTML) {
  const container = document.getElementById('testContainer');
  
  let currentQ = 0;
  let answers = new Array(questions.length).fill(-1);
  const startTime = Date.now();
  const timeLimit = questions.length * 60; // 60 seconds per question
  let timerInterval;
  let timeRemaining = timeLimit;

  function renderTestUI() {
    container.innerHTML = `
      ${prefixHTML}
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-lg); flex-wrap: wrap; gap: var(--space-md);">
        <div class="quiz-progress" style="flex: 1; margin-bottom: 0;">
          <span class="quiz-progress-text" id="tProgressText">${currentQ + 1}/${questions.length}</span>
          ${renderProgressBar((currentQ + 1) / questions.length * 100)}
        </div>
        <div class="timer" id="timer">
          <span class="timer-icon">⏱</span>
          <span id="timerValue">${formatTime(timeRemaining)}</span>
        </div>
      </div>

      <div id="tQuestionArea"></div>

      <div class="quiz-actions" style="margin-top: var(--space-lg);">
        <button class="btn btn-secondary" id="tPrevBtn" ${currentQ === 0 ? 'disabled' : ''}>← Previous</button>
        <div style="display: flex; gap: var(--space-sm); flex-wrap: wrap; justify-content: center;">
          ${questions.map((_, i) => `
            <button class="btn btn-ghost" id="tNavBtn-${i}" style="width: 36px; height: 36px; padding: 0; border-radius: 50%; font-size: 0.8rem; ${answers[i] !== -1 ? 'background: rgba(167, 139, 250, 0.2); color: var(--accent-purple);' : ''} ${i === currentQ ? 'border: 2px solid var(--accent-purple);' : ''}">${i + 1}</button>
          `).join('')}
        </div>
        <button class="btn btn-primary" id="tNextBtn">${currentQ === questions.length - 1 ? 'Submit Test' : 'Next →'}</button>
      </div>
    `;

    renderTestQuestion(currentQ);
    setupTestHandlers();

    // Start/restart timer
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      timeRemaining--;
      const timerEl = document.getElementById('timerValue');
      const timerContainer = document.getElementById('timer');
      if (timerEl) timerEl.textContent = formatTime(timeRemaining);
      
      if (timerContainer) {
        if (timeRemaining <= 30) timerContainer.className = 'timer danger';
        else if (timeRemaining <= 60) timerContainer.className = 'timer warning';
      }

      if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        submitTest();
      }
    }, 1000);
  }

  function renderTestQuestion(index) {
    const q = questions[index];
    const area = document.getElementById('tQuestionArea');
    if (!area) return;

    area.innerHTML = `
      <div class="question-card" id="tQCard">
        <div class="question-number">Question ${index + 1} of ${questions.length}</div>
        <div class="question-text">${escapeHtml(q.question)}</div>
        <div class="options-list">
          ${q.options.map((opt, i) => `
            <div class="option-item ${answers[index] === i ? 'selected' : ''}" data-option="${i}" id="t-option-${index}-${i}">
              <div class="option-marker">${String.fromCharCode(65 + i)}</div>
              <span>${escapeHtml(opt)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    gsap.fromTo('#tQCard', { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.25, ease: 'power2.out' });

    // Option handlers
    document.querySelectorAll('.option-item').forEach(opt => {
      opt.addEventListener('click', () => {
        const optIndex = parseInt(opt.dataset.option);
        answers[index] = optIndex;
        document.querySelectorAll('.option-item').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');

        // Update nav button
        const navBtn = document.getElementById(`tNavBtn-${index}`);
        if (navBtn) {
          navBtn.style.background = 'rgba(167, 139, 250, 0.2)';
          navBtn.style.color = 'var(--accent-purple)';
        }
      });
    });
  }

  function setupTestHandlers() {
    const nextBtn = document.getElementById('tNextBtn');
    const prevBtn = document.getElementById('tPrevBtn');

    nextBtn?.addEventListener('click', () => {
      if (currentQ === questions.length - 1) {
        submitTest();
      } else {
        currentQ++;
        renderTestUI();
      }
    });

    prevBtn?.addEventListener('click', () => {
      if (currentQ > 0) {
        currentQ--;
        renderTestUI();
      }
    });

    // Nav buttons
    questions.forEach((_, i) => {
      const btn = document.getElementById(`tNavBtn-${i}`);
      btn?.addEventListener('click', () => {
        currentQ = i;
        renderTestUI();
      });
    });
  }

  function submitTest() {
    clearInterval(timerInterval);
    
    let correct = 0;
    const details = questions.map((q, i) => {
      const isCorrect = answers[i] === q.correct;
      if (isCorrect) correct++;
      return {
        question: q.question,
        options: q.options,
        userAnswer: answers[i],
        correctAnswer: q.correct,
        isCorrect,
        explanation: q.explanation || ''
      };
    });

    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    const result = {
      score: correct,
      total: questions.length,
      timeTaken,
      details
    };

    const resultId = state.saveTestResult(lang.id, result);
    
    // Navigate to results
    location.hash = `/results/${lang.id}/${resultId}`;
  }

  renderTestUI();
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
