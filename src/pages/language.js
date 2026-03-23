// ============================================
// EchoLearn — Language Detail Page
// ============================================

import { languages } from '../data/languages.js';
import { state } from '../state.js';
import { renderProgressBar } from '../utils/progress.js';
import { animateFadeInUp, animateStaggerCards, setupNavbarScroll } from '../utils/animations.js';
import { WavyLines } from '../utils/wavyLines.js';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let wavyBackground = null;

export async function renderLanguage(params) {
  const lang = languages.find(l => l.id === params.id);
  if (!lang) return '<div class="container" style="padding-top: 8rem;"><h1>Language not found</h1></div>';

  const completed = state.getCompletedLessonsCount(lang.id);
  const progress = lang.lessons.length > 0 ? Math.round((completed / lang.lessons.length) * 100) : 0;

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
          <a class="navbar-link" href="#/dashboard" style="color: var(--text-primary);">Languages</a>
        </div>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>

    <div class="language-page isidor-theme" style="position: relative;">
      <canvas id="wavy-canvas" style="position:fixed; top:0; left:0; width:100%; height:100%; z-index:0; pointer-events:none;"></canvas>

      <div class="container-narrow" style="position: relative; z-index: 10;">
        <div class="back-btn" onclick="location.hash='/dashboard'" id="back-to-dashboard">
          ← Back to Dashboard
        </div>

        <div class="language-hero neural-card" style="--lang-color: ${lang.color}; border-bottom: 1px dotted var(--isidor-border-dotted); padding-bottom: 3rem; position: relative; overflow: hidden;">
          <!-- Neural Network Canvas -->
          <canvas class="neural-texture" id="neural-canvas-${lang.id}"></canvas>
          <!-- Cursor-tracking glow overlay -->
          <div class="neural-glow"></div>

          <div style="position:relative;z-index:2;display:contents;">
            <div class="language-hero-icon neural-icon" style="background: rgba(255,255,255,0.05); color: ${lang.color}; border: 1px solid ${lang.color}44; font-size: 2.5rem; width: 80px; height: 80px; box-shadow: 0 0 20px ${lang.color}22;">
              ${lang.icon}
            </div>
            <div class="language-hero-info" style="position:relative;z-index:2;">
              <h1 style="font-size: 3.5rem; letter-spacing: -0.02em; text-shadow: 0 0 40px ${lang.color}33;">${lang.name}</h1>
              <p style="font-size: 1.2rem; color: var(--isidor-text-dim); max-width: 600px;">${lang.description}</p>
              <div style="margin-top: var(--space-md); display: flex; gap: var(--space-lg); flex-wrap: wrap;">
                <span class="badge" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--isidor-cyan);"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg> ${lang.lessons.length} Lessons</span>
                <span class="badge" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--isidor-blue);"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> ${lang.practiceQuestions.length} Questions</span>
                <span class="badge" style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); color: #10b981;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> ${progress}% Complete</span>
              </div>
            </div>
            <div class="language-hero-actions" style="position:relative;z-index:2;">
              <a class="btn btn-primary btn-lg" href="#/practice/${lang.id}" id="btn-practice-${lang.id}" style="background: #fff; color: #000; border: none;">Start Practice</a>
              <a class="btn btn-secondary btn-lg" href="#/test/${lang.id}" id="btn-test-${lang.id}" style="border: 1px solid #fff; color: #fff; background: transparent;">
                 AI Test Tool
              </a>
            </div>
          </div>
        </div>

        <div class="tabs" id="language-tabs">
          <button class="tab active" data-tab="lessons" id="tab-lessons"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: text-bottom; margin-right: 6px;"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg> Lessons</button>
          <button class="tab" data-tab="practice" id="tab-practice"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: text-bottom; margin-right: 6px;"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> Practice</button>
          <button class="tab" data-tab="tests" id="tab-tests"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: text-bottom; margin-right: 6px;"><path d="M9 3H15M10 21H14M12 3V21M7 9l5 5 5-5M12 21A5 5 0 0 0 7 16V9M12 21A5 5 0 0 1 17 16V9"/></svg> Test History</button>
        </div>

        <div id="tab-content">
          ${renderLessonsTab(lang)}
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    setupNavbarScroll();
    animateFadeInUp('.language-hero', 0.1);
    animateStaggerCards('.lesson-item', 0.3);
    // ── Ultra-Glow Curvy Multi-Color Neural Link ────────────────────
    const neuralCanvas = document.getElementById(`neural-canvas-${lang.id}`);
    if (neuralCanvas) {
      const parent = neuralCanvas.parentElement;
      const rect   = parent.getBoundingClientRect();
      const W = neuralCanvas.width  = rect.width;
      const H = neuralCanvas.height = rect.height;
      const ctx = neuralCanvas.getContext('2d');
      
      let mouse = { x: null, y: null, active: false };

      class Particle {
        constructor() {
          this.x = Math.random() * W;
          this.y = Math.random() * H;
          this.vx = (Math.random() - 0.5) * 0.4;
          this.vy = (Math.random() - 0.5) * 0.4;
          this.size = Math.random() * 2.5 + 1.2;
          this.hue = Math.random() * 360;
        }

        update() {
          this.x += this.vx;
          this.y += this.vy;

          if (this.x < 0 || this.x > W) this.vx *= -1;
          if (this.y < 0 || this.y > H) this.vy *= -1;

          if (mouse.active) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 200) {
              this.x += dx * 0.008;
              this.y += dy * 0.008;
            }
          }
        }

        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${this.hue}, 90%, 75%, 0.8)`;
          ctx.fillStyle = `hsla(${this.hue}, 90%, 75%, 0.8)`;
          ctx.fill();
        }
      }

      const particles = Array.from({ length: 45 }, () => new Particle());

      function animate() {
        if (!document.getElementById(`neural-canvas-${lang.id}`)) return;
        
        ctx.clearRect(0, 0, W, H);
        
        particles.forEach(p => {
          p.update();
          p.draw();
        });

        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx*dx + dy*dy);

            if (dist < 130) {
              const opacity = (1 - dist / 130) * 0.25;
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              const cpX = mx + Math.cos(i + j) * 25;
              const cpY = my + Math.sin(i + j) * 25;

              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.quadraticCurveTo(cpX, cpY, p2.x, p2.y);
              
              if (mouse.active) {
                const centerDist = Math.sqrt((mx - mouse.x)**2 + (my - mouse.y)**2);
                if (centerDist < 140) {
                  const energy = (1 - centerDist / 140);
                  const hue = (p1.hue + p2.hue) / 2;
                  
                  // Intense neon glow for active paths
                  ctx.strokeStyle = `hsla(${hue}, 100%, 70%, ${opacity + energy * 0.6})`;
                  ctx.lineWidth = 1.0 + energy * 3;
                  
                  // Larger, hyper-glowing data pulse
                  const time = Date.now() * 0.0018;
                  const t = (time % 1);
                  const px = (1 - t)**2 * p1.x + 2 * (1 - t) * t * cpX + t**2 * p2.x;
                  const py = (1 - t)**2 * p1.y + 2 * (1 - t) * t * cpY + t**2 * p2.y;
                  
                  ctx.stroke(); // Draw line first to avoid shadowing pulse as part of line

                  ctx.beginPath();
                  ctx.arc(px, py, 3.5, 0, Math.PI * 2);
                  ctx.fillStyle = `hsla(${hue}, 100%, 85%, 1)`;
                  ctx.fill();
                } else {
                  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                  ctx.lineWidth = 0.5;
                  ctx.shadowBlur = 0;
                  ctx.stroke();
                }
              } else {
                ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.shadowBlur = 0;
                ctx.stroke();
              }
            }
          }
        }
        requestAnimationFrame(animate);
      }

      animate();

      parent.addEventListener('mousemove', (e) => {
        const r = parent.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
        mouse.active = true;

        const x = (mouse.x / r.width * 100).toFixed(1);
        const y = (mouse.y / r.height * 100).toFixed(1);
        parent.style.setProperty('--mouse-x', `${x}%`);
        parent.style.setProperty('--mouse-y', `${y}%`);
      });

      parent.addEventListener('mouseleave', () => {
        mouse.active = false;
      });
    }
    // ─────────────────────────────────────────────────────────────────

    const canvas = document.getElementById('wavy-canvas');
    if (canvas) {
      if (wavyBackground) wavyBackground.destroy();
      wavyBackground = new WavyLines(canvas);
    }

    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const tabName = tab.dataset.tab;
        const content = document.getElementById('tab-content');
        
        // Kill existing scroll triggers to prevent leaks
        ScrollTrigger.getAll().forEach(t => {
          if (t.vars.trigger === '.lesson-list') t.kill();
        });

        if (tabName === 'lessons') {
          content.innerHTML = renderLessonsTab(lang);
          setTimeout(initTreeAnimation, 50);
        }
        if (tabName === 'practice') content.innerHTML = renderPracticeTab(lang);
        if (tabName === 'tests') content.innerHTML = renderTestsTab(lang);

        if (tabName !== 'lessons') animateStaggerCards('.glass-card', 0);
      });
    });

    // Initialize tree for default lessons tab
    setTimeout(initTreeAnimation, 50);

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

function renderLessonsTab(lang) {
  return `
    <div class="lessons-container-full" style="position: relative; overflow: visible;">
      <!-- TREE ANCHORED BELOW HEADER WITHIN LESSONS -->
      <div class="tree-container" id="language-tree-bg" style="position: absolute; left: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none;">
        ${renderEvolutionaryTree()}
      </div>

      <div class="lesson-list" style="position: relative; z-index: 10;">
        ${lang.lessons.map((lesson, i) => {
          const isCompleted = state.isLessonCompleted(lang.id, i);
          return `
            <div class="lesson-item ${isCompleted ? 'completed' : ''}" onclick="location.hash='/lesson/${lang.id}/${i}'" id="lesson-${lang.id}-${i}">
              <div class="lesson-number">${isCompleted ? '✓' : i + 1}</div>
              <div class="lesson-info">
                <h3>${lesson.title}</h3>
                <p>${lesson.summary}</p>
              </div>
              <span class="lesson-status ${isCompleted ? 'completed' : 'in-progress'}">
                ${isCompleted ? 'Completed' : 'Start →'}
              </span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderEvolutionaryTree() {
  return generateFractalTreeSVG();
}

function generateFractalTreeSVG() {
  let branches = '';
  let leaves = '';
  
  // Seed random deterministically for same tree per render so it doesn't shift
  let seed = 1234567;
  function random() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  function drawBranch(x, y, len, angle, depth) {
    if (depth === 0) {
      // Draw elegant minimal diamond/circle leaves
      const leafColor = random() > 0.5 ? 'var(--accent-green)' : '#10b981';
      const leafR = random() * 3 + 2;
      leaves += `<circle cx="${x}" cy="${y}" r="${leafR}" fill="${leafColor}" class="tree-leaves" style="opacity:0; transform-origin: ${x}px ${y}px;" />`;
      
      if (random() > 0.3) {
        const leafColorSecondary = random() > 0.5 ? 'var(--accent-purple)' : '#38bdf8';
        const leafR2 = random() * 2 + 1;
        leaves += `<circle cx="${x + random()*12 - 6}" cy="${y + random()*12 - 6}" r="${leafR2}" fill="${leafColorSecondary}" class="tree-leaves" style="opacity:0; transform-origin: ${x}px ${y}px;" />`;
      }
      return;
    }

    const endX = x + len * Math.sin(angle);
    const endY = y - len * Math.cos(angle);
    
    const strokeW = Math.max(1, depth * 1.5);
    const bClass = depth === 8 ? 'main-trunk' : 'branch';
    
    // BRIGHT CYAN COLOR FOR TREE TO STAND OUT FROM BACKGROUND
    const strokeCBright = '#00f0ff';
    branches += `<line x1="${x}" y1="${y}" x2="${endX}" y2="${endY}" stroke="${strokeCBright}" stroke-width="${strokeW}" stroke-linecap="round" class="tree-trunk ${bClass}" style="filter: drop-shadow(0 0 5px rgba(0,240,255,0.3));" />`;
    
    const splitAngle = 0.25 + random() * 0.15; 
    const sizeShrink = 0.72 + random() * 0.1;
    
    // Main splits
    drawBranch(endX, endY, len * sizeShrink, angle - splitAngle, depth - 1);
    drawBranch(endX, endY, len * sizeShrink, angle + splitAngle, depth - 1);
    
    // Occasional third branch for natural thickness
    if (depth > 3 && random() > 0.7) {
      drawBranch(endX, endY, len * (sizeShrink * 0.8), angle + (random() * 0.2 - 0.1), depth - 1);
    }
  }

  // Draw tree root at 200,800
  drawBranch(200, 750, 140, 0, 7);

  return `
    <svg class="tree-svg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax meet" style="filter: drop-shadow(0 10px 20px rgba(0,0,0,0.05));">
      ${branches}
      ${leaves}
    </svg>
  `;
}

function initTreeAnimation() {
  const paths = document.querySelectorAll('.tree-trunk');
  if (paths.length === 0) return;

  // Manual stroke-dasharray/offset setup instead of relying on DrawSVG plugin
  paths.forEach(p => {
    const l = p.getTotalLength();
    p.style.strokeDasharray = l;
    p.style.strokeDashoffset = l; 
  });

  gsap.to('.main-trunk', {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.lesson-list',
      start: 'top 80%',
      end: 'bottom 80%',
      scrub: 1
    }
  });

  gsap.to('.branch', {
    strokeDashoffset: 0,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.lesson-list',
      start: 'top 60%',
      end: 'bottom 60%',
      scrub: 1
    }
  });

  gsap.fromTo('.tree-leaves', 
    { scale: 0, opacity: 0, transformOrigin: 'center center' }, 
    { 
      scale: 1.5, 
      opacity: 0.75, // VERY VISIBLE BOLD LEAVES
      stagger: 0.05,
      scrollTrigger: {
        trigger: '.lesson-list',
        start: 'top 40%',
        end: 'bottom bottom',
        scrub: 1
      }
    }
  );
  
  // FORCE AGGRESSIVE PARALLAX MOVEMENT TO PROVE SCROLLING
  gsap.to('.tree-container', {
    y: -600, // Explicitly move up 600px more than the scroll
    ease: 'none',
    track: true,
    scrollTrigger: {
      trigger: '.lessons-container-full',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      invalidateOnRefresh: true
    }
  });

  animateStaggerCards('.lesson-item', 0.1);
}

function renderPracticeTab(lang) {
  const score = state.getPracticeScore(lang.id);
  return `
    <div style="text-align: center; padding: var(--space-2xl);">
      <h3 style="font-size: 1.3rem; margin-bottom: var(--space-md);">Practice Questions</h3>
      <p style="color: var(--text-secondary); margin-bottom: var(--space-xl);">
        Test your ${lang.name} knowledge with ${lang.practiceQuestions.length} questions
      </p>
      ${score ? `
        <div class="glass-card" style="display: inline-block; padding: var(--space-xl) var(--space-2xl); margin-bottom: var(--space-xl);">
          <div style="font-size: 0.8rem; color: var(--text-tertiary); margin-bottom: var(--space-sm);">Last Score</div>
          <div style="font-size: 2rem; font-weight: 800; color: ${(score.correct/score.total) >= 0.7 ? 'var(--accent-green)' : 'var(--accent-orange)'};">${score.correct}/${score.total}</div>
        </div>
      ` : ''}
      <div>
        <a class="btn btn-primary btn-lg" href="#/practice/${lang.id}" id="btn-start-practice-${lang.id}">
          ${score ? 'Retry Practice' : 'Start Practice'} →
        </a>
      </div>
    </div>
  `;
}

function renderTestsTab(lang) {
  const results = state.getTestResults(lang.id);
  
  if (results.length === 0) {
    return `
      <div class="empty-state">
        <div class="empty-state-icon">🤖</div>
        <h3>No Tests Yet</h3>
        <p>Take an AI-generated test to see your results here.</p>
        <a class="btn btn-primary" href="#/test/${lang.id}" style="margin-top: var(--space-lg);" id="btn-first-test-${lang.id}">Take AI Test →</a>
      </div>
    `;
  }

  return `
    <div style="display: flex; flex-direction: column; gap: var(--space-md);">
      ${results.map((r, i) => {
        const percent = r.total > 0 ? Math.round((r.score / r.total) * 100) : 0;
        return `
          <div class="glass-card" style="padding: var(--space-lg);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-weight: 600;">Test #${results.length - i}</div>
                <div style="font-size: 0.8rem; color: var(--text-tertiary);">${new Date(r.date).toLocaleString()}</div>
              </div>
              <div style="text-align: right;">
                <div style="font-weight: 700; font-size: 1.2rem; color: ${percent >= 70 ? 'var(--accent-green)' : percent >= 50 ? 'var(--accent-orange)' : 'var(--accent-red)'};">${percent}%</div>
                <div style="font-size: 0.75rem; color: var(--text-tertiary);">${r.score}/${r.total} correct</div>
              </div>
            </div>
          </div>
        `;
      }).join('')}
      <div style="text-align: center; margin-top: var(--space-lg);">
        <a class="btn btn-primary" href="#/test/${lang.id}" id="btn-retake-test-${lang.id}">Take New Test →</a>
      </div>
    </div>
  `;
}
