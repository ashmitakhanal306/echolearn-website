import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { languages } from '../data/languages.js';
import { navigate } from '../router.js';
import { animateHeroText, animateFadeInUp, animateCounter, setupScrollAnimations, setupNavbarScroll } from '../utils/animations.js';
import { Starfield } from '../utils/starfield.js';
import { AirBackground } from '../utils/airBackground.js';

gsap.registerPlugin(ScrollTrigger);

let spaceBackground = null;
let airBackground = null;

export function renderLanding() {
  const html = `
    <nav class="navbar" id="navbar">
      <div class="navbar-inner">
        <div class="navbar-logo" onclick="location.hash='/'">
          <div class="navbar-logo-icon">⟨/⟩</div>
          EchoLearn
        </div>
        <div class="navbar-links" id="navLinks">
          <a class="navbar-link" href="#/" id="nav-home">Home</a>
          <a class="navbar-link" href="#/dashboard" id="nav-dashboard">Dashboard</a>
          <a class="navbar-link" href="#/dashboard?scroll=choose-language-section" id="nav-languages">Languages</a>
          <a class="btn btn-primary btn-sm" href="#/dashboard" id="nav-start">Get Started</a>
        </div>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>

    <section class="hero" id="hero-section" style="position:relative; overflow:hidden;">
      <div class="hero-bg" id="hero-bg-stars" style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:0; background: #07070d;">
        <canvas id="starfield-canvas" style="position:absolute; top:0; left:0; width:100%; height:100%; pointer-events:none;"></canvas>
        <div class="hero-grid" style="opacity:0.3;"></div>
      </div>
      <div class="hero-content" style="position:relative; z-index:1;">
        <div class="hero-badge" style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1);">
          <span class="hero-badge-dot"></span>
          AI-Powered Learning
        </div>
        <h1 class="hero-title">
          <span class="hero-title-line"><span class="hero-title-word">Master Code,</span></span>
          <span class="hero-title-line"><span class="hero-title-word text-gradient">Build the Future</span></span>
        </h1>
        <p class="hero-subtitle">Interactive lessons, practice questions, and AI-generated tests across 8 programming languages.</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="javascript:void(0)" id="cta-explore" onclick="document.getElementById('languages-section').scrollIntoView({behavior: 'smooth'})">Explore Languages <span>→</span></a>
          <a class="btn btn-secondary btn-lg" href="#/dashboard" id="cta-dashboard" style="background:rgba(255,255,255,0.05); border-color:rgba(255,255,255,0.1);">View Dashboard</a>
        </div>
        <div class="hero-stats" style="border-top: 1px solid rgba(255,255,255,0.05);">
          <div class="hero-stat">
            <div class="hero-stat-value text-gradient" id="stat-languages">0</div>
            <div class="hero-stat-label">Languages</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value text-gradient" id="stat-lessons">0</div>
            <div class="hero-stat-label">Lessons</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value text-gradient" id="stat-questions">0</div>
            <div class="hero-stat-label">Practice Questions</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value text-gradient" id="stat-ai">∞</div>
            <div class="hero-stat-label">AI Tests</div>
          </div>
        </div>
      </div>
    </section>

    <!-- WATER BACKGROUND WRAPPER -->
    <div id="water-bg-wrapper" style="position: relative; background-image: url('/assets/images/premium_abstract_bg.png'); background-size: cover; background-position: top center; background-color: #07070d; min-height: 100vh;">
      
      <!-- THE PLATFORM (Split Scroll Layout) -->
      <section class="content-section" id="features-section">
        <div class="container container-split">
          <div class="features-sidebar" data-anim="fade-up">
            <div class="section-tag"><span class="section-tag-line"></span>The Platform<span class="section-tag-line"></span></div>
            <h2 class="section-title">Everything You Need to<br><span class="text-gradient">Master Programming</span></h2>
            <p class="section-subtitle">A complete learning ecosystem built for aspiring developers. We give you the tools to practice, learn, and test yourself.</p>
          </div>
          <div class="features-stack" data-anim="stagger">
            ${generateFeatures()}
          </div>
        </div>
      </section>

      <section class="content-section" id="languages-section" style="overflow: visible;">
        <div id="air-bg-container" class="air-bg-container"></div>
        <div class="container" style="position: relative; z-index: 5;">
          <div class="section-header" data-anim="fade-up">
            <div class="section-tag"><span class="section-tag-line"></span>Languages<span class="section-tag-line"></span></div>
            <h2 class="section-title">8 Languages,<br><span class="text-gradient">One Platform</span></h2>
            <p class="section-subtitle">From beginner-friendly Python to systems-level Rust</p>
          </div>
          <div class="languages-grid" data-anim="stagger">
            ${generateLanguages()}
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section class="testimonials-section" id="testimonials-section">
        <div class="container">
          <div class="section-header" data-anim="fade-up">
            <div class="section-tag"><span class="section-tag-line"></span>Testimonials<span class="section-tag-line"></span></div>
            <h2 class="section-title">Loved by <span class="text-gradient">Developers</span></h2>
          </div>
        </div>
        <div class="marquee-wrapper">
          <div class="marquee-track" style="animation-duration: 45s;">
            ${generateTestimonials()}
            ${generateTestimonials()}
          </div>
        </div>
      </section>

      <section class="cta-section" id="cta-section">
        <div class="container">
          <div class="cta-card" data-anim="scale">
            <h2 class="cta-title">Ready to Start <span class="text-gradient">Coding</span>?</h2>
            <p class="cta-desc">Jump into your first lesson and start mastering programming languages with AI-powered learning.</p>
            <a class="btn btn-primary btn-lg" href="#/dashboard" id="cta-bottom">Start Learning Now <span>→</span></a>
          </div>
        </div>
      </section>

      <section class="quote-section" id="quote-section" data-anim="fade-up">
        <div class="container">
          <div class="quote-text-wrapper">
             <h2 class="quote-text">
               In a world of <span class="c-purple">complex</span> coding <span class="c-cyan">platforms</span>, EchoLearn <span class="c-pink">brings</span> <span class="c-orange">clarity</span> and <span class="c-green">confidence</span> to mastering <span class="c-blue">programming</span>.
             </h2>
             <div class="quote-logo">
               EchoLearn
               <svg class="quote-arrow" viewBox="0 0 100 20" preserveAspectRatio="none">
                 <path d="M5,10 Q50,20 95,10" fill="none" stroke="currentColor" stroke-width="2" />
                 <path d="M90,5 L95,10 L90,15" fill="none" stroke="currentColor" stroke-width="2" />
               </svg>
             </div>
          </div>
        </div>
      </section>
    
    </div> <!-- END WATER WRAPPER -->
  `;

  requestAnimationFrame(() => {
    initLandingAnimations();
    setupNavbarScroll();

    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));
    }
  });

  return html;
}

export function cleanupLanding() {
  if (spaceBackground) {
    spaceBackground.destroy();
    spaceBackground = null;
  }
  if (airBackground) {
    airBackground.destroy();
    airBackground = null;
  }
  const globalCanvas = document.getElementById('global-particles');
  if (globalCanvas) {
    globalCanvas.style.display = 'block';
  }
}

function initLandingAnimations() {
  const globalCanvas = document.getElementById('global-particles');
  if (globalCanvas) {
    globalCanvas.style.display = 'none'; // Hide the global particles strictly for the landing page to feature Stars+Water
  }

  const canvas = document.getElementById('starfield-canvas');
  if (canvas) {
    if (spaceBackground) spaceBackground.destroy();
    spaceBackground = new Starfield(canvas);
  }

  const airContainer = document.getElementById('air-bg-container');
  if (airContainer) {
    if (airBackground) airBackground.destroy();
    airBackground = new AirBackground('air-bg-container');
  }

  setTimeout(() => {
    if (window.jQuery && window.jQuery.fn.ripples) {
      try {
        window.jQuery('#water-bg-wrapper').ripples({
          resolution: 1024, // Higher resolution for crisp ripples
          dropRadius: 20,
          perturbance: 0.04
        });
      } catch(e) { console.error('Ripples error:', e); }
    }
  }, 400);

  const heroSection = document.getElementById('hero-section');
  const heroContent = document.querySelector('.hero-content');

  if (heroSection && heroContent) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const moveX = (e.clientX - centerX) / (rect.width / 2);
      const moveY = (e.clientY - centerY) / (rect.height / 2);

      gsap.to(heroContent, {
        x: moveX * 40, // Back to 40
        y: moveY * 40,
        duration: 0.6,
        ease: 'power3.out'
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      gsap.to(heroContent, {
        x: 0,
        y: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.4)'
      });
    });
  }
  // -------------------------------------

  animateHeroText('.hero-title-word');
  animateFadeInUp('.hero-badge', 0.2);
  animateFadeInUp('.hero-subtitle', 0.8);
  animateFadeInUp('.hero-actions', 1.0);

  const totalLessons = languages.reduce((s, l) => s + l.lessons.length, 0);
  const totalQuestions = languages.reduce((s, l) => s + l.practiceQuestions.length, 0);

  setTimeout(() => {
    const langEl = document.getElementById('stat-languages');
    const lessonsEl = document.getElementById('stat-lessons');
    const questionsEl = document.getElementById('stat-questions');
    if (langEl) animateCounter(langEl, languages.length, 1.5);
    if (lessonsEl) animateCounter(lessonsEl, totalLessons, 2);
    if (questionsEl) animateCounter(questionsEl, totalQuestions, 2.5);
  }, 1200);

  setupScrollAnimations();
}

function generateFeatures() {
  const feats = [
    { 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>', 
      color: '#a78bfa', bg: 'rgba(167,139,250,0.25)', shadow: 'rgba(167,139,250,0.6)', 
      title: 'Structured Lessons', desc: 'Carefully crafted lessons with syntax-highlighted code examples and clear explanations.' 
    },
    { 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>', 
      color: '#06b6d4', bg: 'rgba(6,182,212,0.25)', shadow: 'rgba(6,182,212,0.6)', 
      title: 'Practice Questions', desc: 'Multiple-choice questions with instant feedback and detailed explanations.' 
    },
    { 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>', 
      color: '#ec4899', bg: 'rgba(236,72,153,0.25)', shadow: 'rgba(236,72,153,0.6)', 
      title: 'AI-Powered Tests', desc: 'Generate unique tests powered by Gemini AI. Every test is different.' 
    },
    { 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>', 
      color: '#10b981', bg: 'rgba(16,185,129,0.25)', shadow: 'rgba(16,185,129,0.6)', 
      title: 'Progress Tracking', desc: 'Visual progress bars and stats for every language you learn.' 
    },
    { 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>', 
      color: '#f97316', bg: 'rgba(249,115,22,0.25)', shadow: 'rgba(249,115,22,0.6)', 
      title: 'Instant Feedback', desc: 'Know if your answer is correct with animated feedback instantly.' 
    },
    { 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>', 
      color: '#6366f1', bg: 'rgba(99,102,241,0.25)', shadow: 'rgba(99,102,241,0.6)', 
      title: 'Result Analytics', desc: 'Detailed breakdowns showing strengths and areas for improvement.' 
    },
  ];

  return feats.map(f => `
    <div class="feature-card" style="--card-color: ${f.color}; --card-glow: ${f.shadow}">
      <div class="feature-card-glow" style="background: radial-gradient(circle at center, ${f.bg} 0%, transparent 70%);"></div>
      <div class="feature-icon" style="background: linear-gradient(135deg, ${f.bg}, transparent); color: ${f.color}; border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 4px 20px ${f.bg};">
        ${f.icon}
      </div>
      <h3 class="feature-title">${f.title}</h3>
      <p class="feature-desc">${f.desc}</p>
    </div>
  `).join('');
}

function generateLanguages() {
  return languages.map(lang => `
    <a class="language-card" href="#/language/${lang.id}" id="lang-card-${lang.id}" style="--card-glow: ${lang.color}66">
      <div class="language-card-icon" style="background:${lang.bgColor};color:${lang.color};border:1px solid ${lang.borderColor}">
        ${lang.icon}
      </div>
      <div class="language-card-name">${lang.name}</div>
      <div class="language-card-count">${lang.lessons.length} lessons · ${lang.practiceQuestions.length} questions</div>
      <div class="language-card-arrow">→</div>
    </a>
  `).join('');
}

function generateTestimonials() {
  const testimonials = [
    { name: 'Arjun M.', role: 'CS Student', text: 'EchoLearn helped me ace my programming course!', initials: 'AM' },
    { name: 'Sarah K.', role: 'Self-taught Dev', text: 'Combines lessons, practice and testing beautifully.', initials: 'SK' },
    { name: 'David L.', role: 'Bootcamp Grad', text: 'Progress tracking keeps me motivated every day.', initials: 'DL' },
    { name: 'Priya S.', role: 'Software Engineer', text: 'AI-generated tests are an absolute game-changer.', initials: 'PS' },
    { name: 'James R.', role: 'Junior Dev', text: 'Instant feedback helps me learn from mistakes fast.', initials: 'JR' },
    { name: 'Mei W.', role: 'Data Scientist', text: 'From Python basics to production code confidently!', initials: 'MW' },
  ];
  return testimonials.map(t => `
    <div class="testimonial-card marquee-card">
      <div class="testimonial-stars">★★★★★</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.initials}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}
