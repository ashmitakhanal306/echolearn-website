// ============================================
// EchoLearn — Lesson Content Page
// ============================================

import { languages } from '../data/languages.js';
import { lessonContent } from '../data/lessons.js';
import { state } from '../state.js';
import { animateFadeInUp, setupNavbarScroll } from '../utils/animations.js';
import { WavyLines } from '../utils/wavyLines.js';
import { formatText } from '../utils/textFormatter.js';

let wavyBackground = null;

export function renderLesson(params) {
  const lang = languages.find(l => l.id === params.id);
  const lessonIndex = parseInt(params.lesson);

  if (!lang || isNaN(lessonIndex)) {
    return '<div class="container" style="padding-top: 8rem;"><h1>Lesson not found</h1></div>';
  }

  const content = lessonContent[lang.id]?.[lessonIndex];
  const lessonMeta = lang.lessons[lessonIndex];
  
  if (!content || !lessonMeta) {
    return '<div class="container" style="padding-top: 8rem;"><h1>Lesson not found</h1></div>';
  }

  const isCompleted = state.isLessonCompleted(lang.id, lessonIndex);
  const prevLesson = lessonIndex > 0 ? lessonIndex - 1 : null;
  const nextLesson = lessonIndex < lang.lessons.length - 1 ? lessonIndex + 1 : null;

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

    <div class="lesson-page isidor-theme">
      <canvas id="wavy-canvas" style="position:fixed; top:0; left:0; width:100%; height:100%; z-index:0; pointer-events:none;"></canvas>
      <div class="container-narrow">
        <div class="lesson-breadcrumb">
          <a href="#/dashboard">Dashboard</a>
          <span>→</span>
          <a href="#/language/${lang.id}">${lang.name}</a>
          <span>→</span>
          <span style="color: var(--text-primary);">Lesson ${lessonIndex + 1}</span>
        </div>

        <div class="lesson-content">
          <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-md);">
            <span class="badge badge-purple">Lesson ${lessonIndex + 1} of ${lang.lessons.length}</span>
            ${isCompleted ? '<span class="badge badge-green">✅ Completed</span>' : ''}
          </div>
          
          <h1>${formatText(content.title)}</h1>

          ${content.content}

          <div class="lesson-summary-box">
            <h3>📝 Summary</h3>
            <p>${formatText(content.summary)}</p>
          </div>

          <div style="text-align: center; margin: var(--space-2xl) 0; display: flex; flex-direction: column; align-items: center; gap: var(--space-lg);">
            <a href="#/practice/${lang.id}/${lessonIndex}" class="btn btn-primary btn-lg" style="background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple)); border: none; padding: 1rem 2.5rem; font-size: 1.25rem; letter-spacing: 1px; box-shadow: 0 8px 32px rgba(62, 184, 255, 0.25);">
              LET'S CODE ⟨/⟩
            </a>
            
            <p style="color: var(--text-tertiary); font-size: 0.9rem;">Ready to apply what you've learned? Try ${lang.practiceQuestions.filter(q => q.lessonIndex === lessonIndex).length || 5} practice questions.</p>

            <div style="margin-top: var(--space-md);">
              ${isCompleted ? `
                <div style="color: var(--accent-green); font-weight: 600;">✅ You've completed this lesson!</div>
              ` : `
                <button class="btn btn-ghost" id="markCompleteBtn" style="opacity: 0.7;">
                  Mark as Complete ✓
                </button>
              `}
            </div>
          </div>

          <div class="lesson-nav">
            ${prevLesson !== null ? `
              <a class="btn btn-secondary" href="#/lesson/${lang.id}/${prevLesson}" id="btn-prev-lesson">
                ← ${lang.lessons[prevLesson].title}
              </a>
            ` : '<div></div>'}
            ${nextLesson !== null ? `
              <a class="btn btn-primary" href="#/lesson/${lang.id}/${nextLesson}" id="btn-next-lesson">
                ${lang.lessons[nextLesson].title} →
              </a>
            ` : `
              <a class="btn btn-primary" href="#/practice/${lang.id}" id="btn-go-practice">
                Practice Questions →
              </a>
            `}
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    setupNavbarScroll();
    animateFadeInUp('.lesson-content', 0.1);

    const canvas = document.getElementById('wavy-canvas');
    if (canvas) {
      if (wavyBackground) wavyBackground.destroy();
      wavyBackground = new WavyLines(canvas);
    }

    const completeBtn = document.getElementById('markCompleteBtn');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        state.completeLesson(lang.id, lessonIndex);
        completeBtn.textContent = '✅ Completed!';
        completeBtn.style.background = 'var(--accent-green)';
        completeBtn.style.boxShadow = '0 4px 20px rgba(16, 185, 129, 0.3)';
        
        setTimeout(() => {
          if (nextLesson !== null) {
            location.hash = `/lesson/${lang.id}/${nextLesson}`;
          } else {
            location.hash = `/language/${lang.id}`;
          }
        }, 800);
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
  }, 100);

  return html;
}
