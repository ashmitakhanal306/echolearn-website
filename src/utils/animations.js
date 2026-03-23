// ============================================
// EchoLearn — Reusable GSAP Animations
// ============================================

import gsap from 'gsap';

// Page transitions
export function animatePageOut(container) {
  return new Promise(resolve => {
    gsap.to(container, {
      opacity: 0,
      y: 20,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: resolve
    });
  });
}

export function animatePageIn(container) {
  return new Promise(resolve => {
    gsap.fromTo(container,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power2.out',
        onComplete: resolve
      }
    );
  });
}

// Hero text reveal
export function animateHeroText(selector) {
  const lines = document.querySelectorAll(selector);
  gsap.fromTo(lines,
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.1,
      ease: 'power4.out',
      delay: 0.2
    }
  );
}

// Stagger cards
export function animateStaggerCards(selector, delay = 0) {
  const cards = document.querySelectorAll(selector);
  gsap.fromTo(cards,
    { y: 40, opacity: 0, scale: 0.95 },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      delay
    }
  );
}

// Fade in up
export function animateFadeInUp(selector, delay = 0) {
  const els = document.querySelectorAll(selector);
  gsap.fromTo(els,
    { y: 20, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.05,
      ease: 'power3.out',
      delay
    }
  );
}

// Scale in
export function animateScaleIn(selector, delay = 0) {
  const els = document.querySelectorAll(selector);
  gsap.fromTo(els,
    { scale: 0.8, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: 'back.out(1.7)',
      delay
    }
  );
}

// Counter animation
export function animateCounter(element, target, duration = 2) {
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      element.textContent = Math.round(obj.val);
    }
  });
}

// Circular progress animation
export function animateCircularProgress(circleEl, targetPercent, duration = 1.5) {
  const circumference = parseFloat(circleEl.getAttribute('stroke-dasharray'));
  const offset = circumference - (targetPercent / 100) * circumference;
  
  gsap.fromTo(circleEl,
    { strokeDashoffset: circumference },
    {
      strokeDashoffset: offset,
      duration,
      ease: 'power2.out',
      delay: 0.3
    }
  );
}

// Scroll-triggered animations
export function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const animType = el.dataset.anim;
        const delay = parseFloat(el.dataset.animDelay || 0);

        switch(animType) {
          case 'fade-up':
            gsap.fromTo(el,
              { y: 40, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay }
            );
            break;
          case 'fade-left':
            gsap.fromTo(el,
              { x: -40, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay }
            );
            break;
          case 'scale':
            gsap.fromTo(el,
              { scale: 0.8, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)', delay }
            );
            break;
          case 'stagger':
            el.style.opacity = '1';
            gsap.fromTo(el.children,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', delay }
            );
            break;
        }

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-anim]').forEach(el => {
    // Check if element is already in viewport
    const rect = el.getBoundingClientRect();
    const isInView = (rect.top <= window.innerHeight && rect.bottom >= 0);
    
    if (!isInView) {
      el.style.opacity = '0';
    }
    observer.observe(el);
  });
}

// Floating particles
export function createParticles(container) {
  const codeSnippets = [
    'const x = 42;', 'def main():', 'fn main() {', 'class App {',
    'import React', 'for i in range', '#include <stdio>', 'func main()',
    'let mut v =', 'async/await', 'console.log()', 'return 0;',
    'if (true) {', 'while(n > 0)', 'pub struct', 'interface {}',
    '=> {}', 'catch(err)', '.forEach()', 'new Promise()',
    '<div />', 'SELECT *', 'git commit', 'npm install'
  ];

  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('span');
    particle.className = 'code-particle';
    particle.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (15 + Math.random() * 20) + 's';
    particle.style.animationDelay = (Math.random() * 15) + 's';
    particle.style.fontSize = (0.6 + Math.random() * 0.4) + 'rem';
    container.appendChild(particle);
  }
}

// Navbar scroll handler
export function setupNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scroll = window.pageYOffset;
    if (scroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scroll;
  }, { passive: true });
}
