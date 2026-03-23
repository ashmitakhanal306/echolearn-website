// ============================================
// EchoLearn — Wavy Vertical Lines Background
// ============================================

export class WavyLines {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.lines = [];
    this.time = 0;
    this.running = true;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.init();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.init();
  }

  init() {
    this.lines = [];
    const lineCount = Math.floor(this.width / 15); // Denser lines every 15px
    
    for (let i = 0; i < lineCount; i++) {
      this.lines.push({
        x: i * 15 + 10,
        amplitude: 20 + Math.random() * 30, // Higher distortion
        frequency: 0.003 + Math.random() * 0.004,
        speed: 0.015 + Math.random() * 0.02,
        phase: Math.random() * Math.PI * 2,
        segments: 40 // More segments for smoother curves
      });
    }
  }

  animate() {
    if (!this.running) return;
    
    this.time += 1;
    this.draw();
    requestAnimationFrame(() => this.animate());
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    this.ctx.lineWidth = 1.5;
    
    this.lines.forEach(line => {
      this.ctx.beginPath();
      
      // Create gradient for each line
      const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
      gradient.addColorStop(0, 'rgba(0, 240, 255, 0.8)'); // Bolder Cyan
      gradient.addColorStop(0.5, 'rgba(16, 43, 255, 0.6)'); // Bolder Blue
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)'); // Transparent at bottom
      
      this.ctx.strokeStyle = gradient;

      for (let j = 0; j <= line.segments; j++) {
        const y = (j / line.segments) * this.height;
        
        // Undulation logic
        const offset = Math.sin(y * line.frequency + (this.time * line.speed) + line.phase) * line.amplitude;
        const x = line.x + offset;

        if (j === 0) {
          this.ctx.moveTo(x, y);
        } else {
          // Use quadratic curve for smoothness
          const prevY = ((j - 1) / line.segments) * this.height;
          const prevOffset = Math.sin(prevY * line.frequency + (this.time * line.speed) + line.phase) * line.amplitude;
          const prevX = line.x + prevOffset;
          
          const midX = (prevX + x) / 2;
          const midY = (prevY + y) / 2;
          
          this.ctx.quadraticCurveTo(prevX, prevY, midX, midY);
        }
      }
      
      this.ctx.stroke();
    });
  }

  destroy() {
    this.running = false;
    window.removeEventListener('resize', () => this.resize());
  }
}
