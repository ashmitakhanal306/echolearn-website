// ============================================
// EchoLearn — Air-inspired Background Utility
// ============================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class AirBackground {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;
    
    this.init();
  }

  init() {
    // 1. Create the Background Layers
    this.container.innerHTML = `
      <div class="air-bg-layer night-sky">
        <div class="clouds-wrapper">
          <div class="cloud cloud-1"></div>
          <div class="cloud cloud-2"></div>
        </div>
        <div class="stars-overlay"></div>
      </div>
      
      <div class="air-tree-wrapper">
        <svg id="air-tree-svg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Glassy Tubular "Tree" / Air Logo Mimic -->
          <defs>
            <linearGradient id="glass-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(255,255,255,0.4)" />
              <stop offset="50%" stop-color="rgba(255,255,255,0.1)" />
              <stop offset="100%" stop-color="rgba(255,255,255,0)" />
            </linearGradient>
            <filter id="glass-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
            </filter>
          </defs>
          
          <!-- Organic Tubular Path -->
          <path d="M100 180 Q140 160 150 100 Q160 40 100 20 Q40 40 50 100 Q60 160 100 180" 
                stroke="url(#glass-grad)" stroke-width="12" stroke-linecap="round" filter="url(#glass-blur)" opacity="0.6" />
          <path d="M100 180 Q140 160 150 100 Q160 40 100 20 Q40 40 50 100 Q60 160 100 180" 
                stroke="white" stroke-width="1" stroke-dasharray="2 4" opacity="0.3" />
          
          <!-- Inner Highlights -->
          <path d="M110 50 Q130 80 120 120" stroke="white" stroke-width="4" stroke-linecap="round" opacity="0.2" />
        </svg>
      </div>

      <div class="air-meadow">
        <div class="grass-layers">
          <div class="grass grass-back"></div>
          <div class="grass grass-front"></div>
        </div>
        <div class="mushrooms">
          <div class="mushroom m-1"></div>
          <div class="mushroom m-2"></div>
          <div class="mushroom m-3"></div>
        </div>
      </div>
    `;

    this.setupAnimations();
  }

  setupAnimations() {
    const treeWrapper = document.getElementById('air-tree-wrapper');
    const languagesSection = document.getElementById('languages-section');

    if (!treeWrapper || !languagesSection) return;

    // Scroll-bound Growth Animation
    gsap.fromTo(treeWrapper, 
      { 
        scale: 0.3, 
        opacity: 0,
        filter: 'blur(10px)'
      },
      {
        scale: 4.5, 
        opacity: 0.7, // BOLDER
        filter: 'blur(0px)',
        scrollTrigger: {
          trigger: languagesSection,
          start: "top center", 
          end: "bottom center", 
          scrub: 1, 
          // Removed pin as requested: tree now scrolls with page
        }
      }
    );

    // Drifting Clouds
    gsap.to('.cloud-1', {
      x: '100vw',
      duration: 60,
      repeat: -1,
      ease: 'none'
    });
    gsap.to('.cloud-2', {
      x: '-100vw',
      duration: 80,
      repeat: -1,
      ease: 'none'
    });
  }

  destroy() {
    ScrollTrigger.getAll().forEach(st => {
      if (st.trigger === document.getElementById('languages-section')) {
        st.kill();
      }
    });
  }
}
