// ============================================
// EchoLearn — State Management (LocalStorage)
// ============================================

const STORAGE_KEY = 'echolearn_state';

const defaultState = {
  completedLessons: {},   // { "python_1": true, "js_2": true }
  practiceScores: {},     // { "python": { correct: 5, total: 10 } }
  testResults: {},        // { "python_1234567890": { score: 8, total: 10, ... } }
  geminiApiKey: null,     // Gemini API Key
  lastVisited: null,
  totalTimeSpent: 0
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...defaultState, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.warn('Failed to load state:', e);
  }
  return { ...defaultState };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save state:', e);
  }
}

let _state = loadState();

export const state = {
  get() {
    return _state;
  },

  update(partial) {
    _state = { ...loadState(), ...partial };
    saveState(_state);
    return _state;
  },

  // Lesson completion
  completeLesson(langId, lessonIndex) {
    const s = loadState();
    const key = `${langId}_${lessonIndex}`;
    s.completedLessons[key] = true;
    saveState(s);
    _state = s;
  },

  isLessonCompleted(langId, lessonIndex) {
    const s = loadState();
    return !!s.completedLessons[`${langId}_${lessonIndex}`];
  },

  getCompletedLessonsCount(langId) {
    const s = loadState();
    return Object.keys(s.completedLessons).filter(k => k.startsWith(`${langId}_`)).length;
  },

  // Practice scores
  savePracticeScore(langId, correct, total) {
    const s = loadState();
    s.practiceScores[langId] = { correct, total, date: Date.now() };
    saveState(s);
    _state = s;
  },

  getPracticeScore(langId) {
    const s = loadState();
    return s.practiceScores[langId] || null;
  },

  // Test results
  saveTestResult(langId, result) {
    const s = loadState();
    const key = `${langId}_${Date.now()}`;
    s.testResults[key] = { ...result, date: Date.now(), langId };
    saveState(s);
    _state = s;
    return key;
  },

  getTestResults(langId) {
    const s = loadState();
    return Object.entries(s.testResults)
      .filter(([_, r]) => r.langId === langId)
      .map(([k, v]) => ({ id: k, ...v }))
      .sort((a, b) => b.date - a.date);
  },

  getAllTestResults() {
    const s = loadState();
    return Object.entries(s.testResults)
      .map(([k, v]) => ({ id: k, ...v }))
      .sort((a, b) => b.date - a.date);
  },

  getOverallProgress(languages) {
    const s = loadState();
    let totalLessons = 0;
    let completedLessons = 0;
    
    languages.forEach(lang => {
      totalLessons += lang.lessons.length;
      completedLessons += Object.keys(s.completedLessons)
        .filter(k => k.startsWith(`${lang.id}_`)).length;
    });

    return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  },

  // API Key Management
  saveApiKey(key) {
    const s = loadState();
    s.geminiApiKey = key;
    saveState(s);
    _state = s;
  },

  getApiKey() {
    const s = loadState();
    return s.geminiApiKey;
  },

  reset() {
    _state = { ...defaultState };
    saveState(_state);
  }
};
