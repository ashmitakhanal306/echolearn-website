/**
 * Interactive Starfield Background
 * - Hundreds of twinkling stars on a canvas
 * - Stars glow/brighten when cursor approaches
 * - Water ripple effect on click
 * - Subtle camera parallax drift
 */

export class Starfield {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stars = [];
    this.ripples = [];
    this.mouseX = -1000;
    this.mouseY = -1000;
    this.cameraX = 0;
    this.cameraY = 0;
    this.targetCameraX = 0;
    this.targetCameraY = 0;
    this.dpr = window.devicePixelRatio || 1;
    this.running = true;

    this.resize();
    this.createStars();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = this.w * this.dpr;
    this.canvas.height = this.h * this.dpr;
    this.canvas.style.width = this.w + 'px';
    this.canvas.style.height = this.h + 'px';
    this.ctx.scale(this.dpr, this.dpr);
  }

  createStars() {
    this.stars = [];
    const count = Math.floor((this.w * this.h) / 1000); // Original high density
    const vividColors = [190, 260, 320, 45, 210]; // All colors back
    
    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: Math.random() * this.w * 1.2 - this.w * 0.1,
        y: Math.random() * this.h * 1.2 - this.h * 0.1,
        r: Math.random() * 2.5 + 1.2, // LARGER: radius 1.2-3.7
        vx: (Math.random() - 0.5) * 0.8, // MOVING: X velocity
        vy: (Math.random() - 0.5) * 0.8, // MOVING: Y velocity
        baseAlpha: Math.random() * 0.6 + 0.2,
        alpha: 0,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.8 + 0.2, // parallax depth 0.2-1.0
        hue: Math.random() > 0.4 ? vividColors[Math.floor(Math.random() * vividColors.length)] : 0, // 60% colored stars
      });
    }
  }

  bindEvents() {
    this._onMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = e.clientX - rect.left;
      this.mouseY = e.clientY - rect.top;
      // Camera parallax — subtle shift based on mouse offset from center
      this.targetCameraX = (e.clientX - window.innerWidth / 2) * 0.015;
      this.targetCameraY = (e.clientY - window.innerHeight / 2) * 0.015;
    };

    this._onClick = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      // Water ripple on click
      this.ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        maxRadius: 200 + Math.random() * 100,
        alpha: 0.4,
        speed: 3 + Math.random() * 2,
      });
    };

    this._onResize = () => {
      this.resize();
      this.createStars();
    };

    window.addEventListener('mousemove', this._onMove);
    window.addEventListener('click', this._onClick);
    window.addEventListener('resize', this._onResize);
  }

  animate() {
    if (!this.running) return;
    requestAnimationFrame(() => this.animate());

    const ctx = this.ctx;
    const t = Date.now() * 0.001;

    // Clear
    ctx.clearRect(0, 0, this.w, this.h);

    // Smooth camera lerp
    this.cameraX += (this.targetCameraX - this.cameraX) * 0.03;
    this.cameraY += (this.targetCameraY - this.cameraY) * 0.03;

    // Draw stars
    const cursorRadius = 180; // how far the cursor glow reaches

    for (const star of this.stars) {
      // Continuous movement drift
      star.x += star.vx;
      star.y += star.vy;

      // Wrap around screen bounds
      if (star.x < -this.w * 0.2) star.x = this.w * 1.2;
      if (star.x > this.w * 1.2) star.x = -this.w * 0.2;
      if (star.y < -this.h * 0.2) star.y = this.h * 1.2;
      if (star.y > this.h * 1.2) star.y = -this.h * 0.2;

      const sx = star.x + this.cameraX * star.depth;
      const sy = star.y + this.cameraY * star.depth;

      // Twinkling
      const twinkle = Math.sin(t * star.twinkleSpeed * 60 + star.twinkleOffset) * 0.3 + 0.7;

      // Cursor proximity glow and magnet
      const dx = this.mouseX - sx;
      const dy = this.mouseY - sy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      let cursorBoost = 0;
      if (dist < cursorRadius && dist > 1) {
        cursorBoost = (1 - dist / cursorRadius) * 1.5;
        
        // MAGNET EFFECT: pull star toward the cursor
        const force = cursorBoost * 2.5; // Original pull
        star.x += (dx / dist) * force;
        star.y += (dy / dist) * force;
      }

      const finalAlpha = Math.min(1, star.baseAlpha * twinkle + cursorBoost);
      const finalRadius = star.r + cursorBoost * 2;

      if (finalAlpha < 0.02) continue; // skip invisible stars

      ctx.beginPath();

      if (star.hue > 0) {
        // Colored star (purple or cyan)
        ctx.fillStyle = `hsla(${star.hue}, 80%, 75%, ${finalAlpha})`;
        if (cursorBoost > 0.3) {
          // Add glow for nearby colored stars
          ctx.shadowColor = `hsla(${star.hue}, 80%, 60%, ${cursorBoost * 0.5})`;
          ctx.shadowBlur = 12;
        }
      } else {
        ctx.fillStyle = `rgba(255, 255, 255, ${finalAlpha})`;
        if (cursorBoost > 0.3) {
          ctx.shadowColor = `rgba(255, 255, 255, ${cursorBoost * 0.3})`;
          ctx.shadowBlur = 8;
        }
      }

      ctx.arc(sx, sy, finalRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Draw ripples (water effect)
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rip = this.ripples[i];
      rip.radius += rip.speed;
      rip.alpha -= 0.006;

      if (rip.alpha <= 0 || rip.radius >= rip.maxRadius) {
        this.ripples.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(167, 139, 250, ${rip.alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Inner ripple ring
      if (rip.radius > 20) {
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius * 0.6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(6, 182, 212, ${rip.alpha * 0.5})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  destroy() {
    this.running = false;
    window.removeEventListener('mousemove', this._onMove);
    window.removeEventListener('click', this._onClick);
    window.removeEventListener('resize', this._onResize);
  }
}
