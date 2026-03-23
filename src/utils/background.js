export function initBackground() {
  const canvas = document.getElementById('global-particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  const particles = [];
  const options = {
    particleColor: 'rgba(0, 255, 255, 0.95)',
    lineColor: 'rgba(0, 255, 255, 0.8)',
    particleAmount: Math.floor((w * h) / 9000), // Much higher density
    defaultRadius: 2,
    variantRadius: 2.5,
    defaultSpeed: 0.7,
    variantSpeed: 0.8,
    linkRadius: 160 // Longer connections
  };

  let mouse = { x: w / 2, y: h / 2 };
  let shockwave = { active: false, x: 0, y: 0, radius: 0, maxRadius: 300 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('click', (e) => {
    // Prevent overriding if clicking a button etc. (Optional, assuming visual effect desired globally)
    shockwave.active = true;
    shockwave.x = e.clientX;
    shockwave.y = e.clientY;
    shockwave.radius = 0;
  });

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    options.particleAmount = Math.floor((w * h) / 9000); // Keep density high on resize
    initParticles();
  });

  class Particle {
    constructor() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.speed = options.defaultSpeed + Math.random() * options.variantSpeed;
      this.directionAngle = Math.floor(Math.random() * 360);
      this.color = options.particleColor;
      this.radius = options.defaultRadius + Math.random() * options.variantRadius;
      this.vector = {
        x: Math.cos(this.directionAngle) * this.speed,
        y: Math.sin(this.directionAngle) * this.speed
      };
    }

    update() {
      this.border();
      this.x += this.vector.x;
      this.y += this.vector.y;

      if (shockwave.active) {
        const dx = this.x - shockwave.x;
        const dy = this.y - shockwave.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // If particle is caught in the expanding shockwave ring
        if (Math.abs(dist - shockwave.radius) < 30) {
          const force = (30 - Math.abs(dist - shockwave.radius)) / 30; // 0 to 1
          this.x += (dx / dist) * force * 15;
          this.y += (dy / dist) * force * 15;
          
          // Flash brighter
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius * 2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.fill();
        }
      }
    }

    border() {
      if (this.x >= w || this.x <= 0) this.vector.x *= -1;
      if (this.y >= h || this.y <= 0) this.vector.y *= -1;
      if (this.x > w) this.x = w;
      if (this.y > h) this.y = h;
      if (this.x < 0) this.x = 0;
      if (this.y < 0) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < options.particleAmount; i++) {
      particles.push(new Particle());
    }
  }

  function linkParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < options.linkRadius) {
          const opacity = 1 - (distance / options.linkRadius);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.closePath();
          ctx.strokeStyle = `rgba(0, 255, 255, ${opacity * 0.95})`; // 95% opacity cyan lines
          ctx.lineWidth = 2.2; // Brighter and thicker
          ctx.stroke();
        }
      }

      // Mouse connection
      const mx = particles[i].x - mouse.x;
      const my = particles[i].y - mouse.y;
      const mDist = Math.sqrt(mx * mx + my * my);

      if (mDist < 250) { // Reach further to mouse
        const opacity = 1 - (mDist / 250);
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.closePath();
        
        // Inner sharp beam
        ctx.strokeStyle = `rgba(255, 0, 60, ${opacity * 1.0})`; 
        ctx.lineWidth = 4.5; 
        ctx.stroke();

        // Outer intensifying glow
        ctx.strokeStyle = `rgba(255, 0, 60, ${opacity * 0.4})`;
        ctx.lineWidth = 12;
        ctx.stroke();

        // Magnetic repulsion
        if (mDist < 120) {
          particles[i].x += mx * 0.03;
          particles[i].y += my * 0.03;
        }
      }
    }
  }

  function loop() {
    requestAnimationFrame(loop);
    ctx.clearRect(0, 0, w, h);

    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, '#020205');
    gradient.addColorStop(1, '#080814');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    if (shockwave.active) {
      shockwave.radius += 12;
      ctx.beginPath();
      ctx.arc(shockwave.x, shockwave.y, shockwave.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 255, 255, ${1 - (shockwave.radius / shockwave.maxRadius)})`;
      ctx.lineWidth = 3;
      ctx.stroke();

      if (shockwave.radius >= shockwave.maxRadius) {
        shockwave.active = false;
      }
    }

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    linkParticles();
  }

  initParticles();
  loop();
}
