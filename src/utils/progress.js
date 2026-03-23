// ============================================
// EchoLearn — Progress Tracking Utilities
// ============================================

import { state } from '../state.js';
import { languages } from '../data/languages.js';

export function getLanguageProgress(langId) {
  const lang = languages.find(l => l.id === langId);
  if (!lang) return 0;
  
  const completed = state.getCompletedLessonsCount(langId);
  return lang.lessons.length > 0 ? Math.round((completed / lang.lessons.length) * 100) : 0;
}

export function getOverallStats() {
  let totalLessons = 0;
  let completedLessons = 0;
  let totalPracticeCorrect = 0;
  let totalPracticeQuestions = 0;
  let totalTests = 0;

  languages.forEach(lang => {
    totalLessons += lang.lessons.length;
    completedLessons += state.getCompletedLessonsCount(lang.id);

    const ps = state.getPracticeScore(lang.id);
    if (ps) {
      totalPracticeCorrect += ps.correct;
      totalPracticeQuestions += ps.total;
    }
  });

  totalTests = state.getAllTestResults().length;

  return {
    totalLessons,
    completedLessons,
    overallProgress: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
    totalPracticeCorrect,
    totalPracticeQuestions,
    practiceAccuracy: totalPracticeQuestions > 0 
      ? Math.round((totalPracticeCorrect / totalPracticeQuestions) * 100) : 0,
    totalTests,
    languageCount: languages.length
  };
}

export function renderProgressBar(percent, cssClass = '') {
  return `
    <div class="progress-bar ${cssClass}">
      <div class="progress-bar-fill" style="width: ${percent}%"></div>
    </div>
  `;
}

export function renderCircularProgress(percent, size = 120, strokeWidth = 8, color = 'url(#progressGrad)') {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;

  return `
    <div class="circular-progress" style="width: ${size}px; height: ${size}px;">
      <svg width="${size}" height="${size}">
        <defs>
          <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#a78bfa" />
            <stop offset="50%" stop-color="#06b6d4" />
            <stop offset="100%" stop-color="#ec4899" />
          </linearGradient>
        </defs>
        <circle
          cx="${size / 2}" cy="${size / 2}" r="${radius}"
          stroke="rgba(255,255,255,0.06)"
          stroke-width="${strokeWidth}"
          fill="none"
        />
        <circle
          class="progress-circle"
          cx="${size / 2}" cy="${size / 2}" r="${radius}"
          stroke="${color}"
          stroke-width="${strokeWidth}"
          fill="none"
          stroke-linecap="round"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${offset}"
          style="transition: stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1);"
        />
      </svg>
      <span class="progress-text text-gradient">${percent}%</span>
    </div>
  `;
}
