// ============================================
// EchoLearn — Main Entry Point
// ============================================

import './styles/main.css';
import './styles/landing.css';
import './styles/dashboard.css';
import './styles/isidor.css';

import { registerRoute, initRouter } from './router.js';
import { renderLanding } from './pages/landing.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderLanguage } from './pages/language.js';
import { renderLesson } from './pages/lesson.js';
import { renderPractice } from './pages/practice.js';
import { renderTest } from './pages/test.js';
import { renderResults } from './pages/results.js';
import { initBackground } from './utils/background.js';

// Register routes
registerRoute('/', renderLanding);
registerRoute('/dashboard', renderDashboard);
registerRoute('/language/:id', renderLanguage);
registerRoute('/lesson/:id/:lesson', renderLesson);
registerRoute('/practice/:id', renderPractice);
registerRoute('/practice/:id/:lesson', renderPractice);
registerRoute('/test/:id', renderTest);
registerRoute('/results/:id/:resultId', renderResults);

// Initialize the router
initBackground();
initRouter();

console.log('⟨/⟩ EchoLearn initialized');
