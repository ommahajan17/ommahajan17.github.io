/**
 * Subtle, bright architectural node-and-edge canvas network for the portfolio background.
 * Automatically disables under `prefers-reduced-motion`, pauses when hidden, and tracks cursor gently.
 */
export class ConstellationCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.rafId = null;
    this.nodes = [];
    this.mouse = { x: -9999, y: -9999, active: false };
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.onResize = this.resize.bind(this);
    this.onMove = this.handlePointerMove.bind(this);
    this.onLeave = this.handlePointerLeave.bind(this);
    this.onVisibility = this.handleVisibility.bind(this);
    this.tick = this.render.bind(this);
  }

  start() {
    if (!this.canvas || !this.ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.resize();
    this.seedNodes();
    window.addEventListener('resize', this.onResize, { passive: true });
    document.addEventListener('pointermove', this.onMove, { passive: true });
    document.addEventListener('pointerleave', this.onLeave);
    document.addEventListener('visibilitychange', this.onVisibility);
    this.rafId = requestAnimationFrame(this.tick);
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('pointermove', this.onMove);
    document.removeEventListener('pointerleave', this.onLeave);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  seedNodes() {
    const count = Math.min(54, Math.max(24, Math.floor((this.width * this.height) / 28000)));
    this.nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: idx % 5 === 0 ? 2.6 : 1.7,
      hue: idx % 3 === 0 ? '13, 148, 136' : '29, 78, 216'
    }));
  }

  handlePointerMove(event) {
    this.mouse.x = event.clientX;
    this.mouse.y = event.clientY;
    this.mouse.active = true;
  }

  handlePointerLeave() {
    this.mouse.active = false;
  }

  handleVisibility() {
    if (document.hidden) {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
    } else if (!this.rafId) {
      this.rafId = requestAnimationFrame(this.tick);
    }
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    const linkDist = 148;
    const mouseDist = 180;

    for (let i = 0; i < this.nodes.length; i += 1) {
      const n = this.nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < -10) n.x = this.width + 10;
      else if (n.x > this.width + 10) n.x = -10;
      if (n.y < -10) n.y = this.height + 10;
      else if (n.y > this.height + 10) n.y = -10;

      if (this.mouse.active) {
        const dx = this.mouse.x - n.x;
        const dy = this.mouse.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d > 1 && d < mouseDist) {
          const pull = (1 - d / mouseDist) * 0.012;
          n.x += dx * pull;
          n.y += dy * pull;
        }
      }

      for (let j = i + 1; j < this.nodes.length; j += 1) {
        const m = this.nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.14;
          ctx.strokeStyle = `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      if (this.mouse.active) {
        const dx = n.x - this.mouse.x;
        const dy = n.y - this.mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouseDist) {
          const alpha = (1 - dist / mouseDist) * 0.28;
          ctx.strokeStyle = `rgba(13, 148, 136, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(this.mouse.x, this.mouse.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgba(${n.hue}, 0.36)`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    this.rafId = requestAnimationFrame(this.tick);
  }
}
