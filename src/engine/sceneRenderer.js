// Interactive 2.5D HTML5 Canvas Holiday Centerpiece & Wrapped Gift Stage Renderer

import {
  CENTERPIECE_STYLES,
  BACKDROPS,
  LIGHT_PALETTES,
  TOPPERS,
  GIFT_WRAPPERS,
  RIBBON_COLORS
} from '../data/holidays.js';

export class HolidaySceneRenderer {
  constructor(canvas, { onGiftClick } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onGiftClick = onGiftClick || null;

    this.state = {
      centerpiece: 'fir_tree',
      design: {
        style: 'classic',
        backdrop: 'snowy',
        lights: 'emerald_ruby',
        topper: 'star',
        weather: 'snow'
      },
      gifts: [],
      isUnlocked: false
    };

    this.particles = [];
    this.fireworks = [];
    this.giftHitboxes = [];
    this.hoveredGiftId = null;
    this.shakingGifts = new Map(); // giftId -> timestamp start
    this.running = false;
    this.rafId = null;
    this.startTime = performance.now();

    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerLeave = this.handlePointerLeave.bind(this);
    this.handleClick = this.handleClick.bind(this);
    this.handleResize = this.handleResize.bind(this);

    this.bindEvents();
    this.initParticles(58);
    this.handleResize();
  }

  bindEvents() {
    this.canvas.addEventListener('pointermove', this.handlePointerMove);
    this.canvas.addEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.addEventListener('click', this.handleClick);
    window.addEventListener('resize', this.handleResize);
  }

  destroy() {
    this.stop();
    this.canvas.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.removeEventListener('click', this.handleClick);
    window.removeEventListener('resize', this.handleResize);
  }

  setScene(partial) {
    this.state = {
      ...this.state,
      ...partial,
      design: {
        ...this.state.design,
        ...(partial.design || {})
      }
    };
  }

  triggerGiftShake(giftId) {
    this.shakingGifts.set(giftId, performance.now());
  }

  handleResize() {
    if (!this.canvas.isConnected) return;
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width || 640));
    const h = Math.max(300, Math.floor(rect.height || 480));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
  }

  initParticles(count) {
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.8 + Math.random() * 3.4,
        speedY: 0.025 + Math.random() * 0.055,
        drift: (Math.random() - 0.5) * 0.03,
        phase: Math.random() * Math.PI * 2,
        hueIdx: Math.floor(Math.random() * 5)
      });
    }
  }

  getCanvasPoint(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  findGiftAt(x, y) {
    // Reverse order so front-most gifts take priority
    for (let i = this.giftHitboxes.length - 1; i >= 0; i--) {
      const hb = this.giftHitboxes[i];
      if (x >= hb.x - hb.w / 2 && x <= hb.x + hb.w / 2 && y >= hb.y - hb.h && y <= hb.y + 12) {
        return hb.gift;
      }
    }
    return null;
  }

  handlePointerMove(e) {
    const pt = this.getCanvasPoint(e);
    const hit = this.findGiftAt(pt.x, pt.y);
    this.hoveredGiftId = hit ? hit.id : null;
    this.canvas.style.cursor = hit && this.onGiftClick ? 'pointer' : 'default';
  }

  handlePointerLeave() {
    this.hoveredGiftId = null;
    this.canvas.style.cursor = 'default';
  }

  handleClick(e) {
    if (!this.onGiftClick) return;
    const pt = this.getCanvasPoint(e);
    const hit = this.findGiftAt(pt.x, pt.y);
    if (hit) {
      this.onGiftClick(hit);
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.handleResize();
    const loop = (now) => {
      if (!this.running) return;
      this.render(now);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  render(now) {
    if (!this.width || !this.height) this.handleResize();
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const t = (now - this.startTime) / 1000;

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, w, h);

    const styleObj = CENTERPIECE_STYLES.find((s) => s.id === this.state.design.style) || CENTERPIECE_STYLES[0];
    const backdropObj = BACKDROPS.find((b) => b.id === this.state.design.backdrop) || BACKDROPS[0];
    const lightsObj = LIGHT_PALETTES.find((l) => l.id === this.state.design.lights) || LIGHT_PALETTES[0];
    const topperObj = TOPPERS.find((tp) => tp.id === this.state.design.topper) || TOPPERS[0];

    this.drawBackdrop(ctx, w, h, t, backdropObj, styleObj);

    const cx = w * 0.5;
    const floorY = h * 0.80;
    const scale = Math.min(w / 520, h / 470);

    // Ambient stage pedestal glow
    const floorGrad = ctx.createRadialGradient(cx, floorY, 10, cx, floorY, 195 * scale);
    floorGrad.addColorStop(0, this.hexWithAlpha(styleObj.glow, 0.30));
    floorGrad.addColorStop(0.55, this.hexWithAlpha(styleObj.primary, 0.14));
    floorGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = floorGrad;
    ctx.beginPath();
    ctx.ellipse(cx, floorY + 6 * scale, 200 * scale, 52 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stage rug / platform
    ctx.fillStyle = backdropObj.id === 'snowy' ? 'rgba(226, 242, 255, 0.22)' : 'rgba(255, 255, 255, 0.06)';
    ctx.strokeStyle = this.hexWithAlpha(styleObj.accent, 0.32);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, floorY + 8 * scale, 165 * scale, 38 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Draw selected Holiday Centerpiece
    this.drawCenterpiece(ctx, cx, floorY, scale, t, this.state.centerpiece, styleObj, lightsObj, topperObj);

    // Draw Interactive Wrapped Gifts arranged around & on the centerpiece
    this.drawGifts(ctx, cx, floorY, scale, t, now);

    // Draw ambient weather particles on top
    this.drawWeather(ctx, w, h, t, this.state.design.weather, lightsObj);

    ctx.restore();
  }

  drawBackdrop(ctx, w, h, t, backdropObj, styleObj) {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, backdropObj.top);
    sky.addColorStop(0.74, backdropObj.bottom);
    sky.addColorStop(1, backdropObj.floor);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Twinkling stars
    for (let i = 0; i < 36; i++) {
      const sx = ((i * 137.5) % 100) / 100 * w;
      const sy = ((i * 73.1) % 62) / 100 * h;
      const twinkle = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.1 + i * 1.7));
      ctx.fillStyle = `rgba(255, 248, 225, ${twinkle.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3 === 0 ? 1.9 : 1.2), 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant horizon silhouette curves
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.78);
    ctx.quadraticCurveTo(w * 0.25, h * 0.72, w * 0.5, h * 0.77);
    ctx.quadraticCurveTo(w * 0.78, h * 0.82, w, h * 0.75);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Soft central aura behind centerpiece
    const aura = ctx.createRadialGradient(w * 0.5, h * 0.46, 12, w * 0.5, h * 0.46, Math.min(w, h) * 0.48);
    aura.addColorStop(0, this.hexWithAlpha(styleObj.glow, 0.20));
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);
  }

  drawCenterpiece(ctx, cx, floorY, s, t, type, styleObj, lightsObj, topperObj) {
    switch (type) {
      case 'fanous_courtyard':
        this.drawFanousCourtyard(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'menorah_window':
        this.drawMenorahScene(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'diwali_mandala':
        this.drawDiwaliMandala(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'cake':
        this.drawBirthdayCake(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'lunar_blossom':
        this.drawLunarBlossomTree(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'fireworks_tower':
        this.drawFireworksTower(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'rose_arch':
        this.drawRoseArch(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'pumpkin_oak':
        this.drawPumpkinOak(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'blossom_egg':
        this.drawBlossomEgg(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'bouquet_arch':
        this.drawBouquetArch(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'gratitude_maple':
        this.drawGratitudeMaple(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'pedestal':
        this.drawMilestonePedestal(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'hearth_door':
        this.drawHearthDoor(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'cloud_tree':
        this.drawCloudTree(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
      case 'fir_tree':
      default:
        this.drawFirTree(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj);
        break;
    }
  }

  // 1. Classic Abeto-inspired Evergreen Fir Tree
  drawFirTree(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Trunk
    ctx.fillStyle = '#5c3a21';
    this.roundRect(ctx, cx - 18 * s, floorY - 38 * s, 36 * s, 42 * s, 6 * s);
    ctx.fill();

    const tiers = [
      { y: floorY - 30 * s, w: 132 * s, h: 86 * s },
      { y: floorY - 82 * s, w: 108 * s, h: 78 * s },
      { y: floorY - 132 * s, w: 82 * s, h: 70 * s },
      { y: floorY - 178 * s, w: 54 * s, h: 58 * s }
    ];

    const baseColor = styleObj.id === 'classic' ? '#1f7a4c' : styleObj.primary;

    tiers.forEach((tier, idx) => {
      const grad = ctx.createLinearGradient(cx, tier.y - tier.h, cx, tier.y);
      grad.addColorStop(0, this.lightenHex(baseColor, 22));
      grad.addColorStop(1, this.darkenHex(baseColor, 18));
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(cx, tier.y - tier.h);
      ctx.quadraticCurveTo(cx + tier.w * 0.55, tier.y - tier.h * 0.25, cx + tier.w, tier.y);
      ctx.quadraticCurveTo(cx, tier.y + 14 * s, cx - tier.w, tier.y);
      ctx.quadraticCurveTo(cx - tier.w * 0.55, tier.y - tier.h * 0.25, cx, tier.y - tier.h);
      ctx.closePath();
      ctx.fill();

      // Garland string lights across each bough
      const bulbs = 7 - idx;
      for (let b = 0; b < bulbs; b++) {
        const u = (b + 0.6) / (bulbs + 0.2);
        const bx = cx - tier.w * 0.72 + u * tier.w * 1.44;
        const sag = Math.sin(u * Math.PI) * 14 * s;
        const by = tier.y - tier.h * 0.28 + sag;
        const col = lightsObj.colors[(b + idx) % lightsObj.colors.length];
        this.drawGlowingBulb(ctx, bx, by, 4.4 * s, col, t, b + idx * 3);
      }
    });

    this.drawTopperBadge(ctx, cx, floorY - 246 * s, s, t, topperObj, styleObj);
  }

  // 2. Islamic Crescent & Hanging Fanous Lantern Pavilion
  drawFanousCourtyard(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    const archW = 128 * s;
    const archH = 215 * s;

    // Outer ornate arch frame
    ctx.strokeStyle = styleObj.accent;
    ctx.lineWidth = 6 * s;
    ctx.fillStyle = this.hexWithAlpha(styleObj.primary, 0.28);
    ctx.beginPath();
    ctx.moveTo(cx - archW, floorY);
    ctx.lineTo(cx - archW, floorY - archH * 0.55);
    ctx.quadraticCurveTo(cx - archW, floorY - archH * 0.92, cx, floorY - archH);
    ctx.quadraticCurveTo(cx + archW, floorY - archH * 0.92, cx + archW, floorY - archH * 0.55);
    ctx.lineTo(cx + archW, floorY);
    ctx.stroke();
    ctx.fill();

    // Pillars
    ctx.fillStyle = this.lightenHex(styleObj.primary, 10);
    this.roundRect(ctx, cx - archW - 10 * s, floorY - archH * 0.56, 20 * s, archH * 0.56, 5 * s);
    ctx.fill();
    this.roundRect(ctx, cx + archW - 10 * s, floorY - archH * 0.56, 20 * s, archH * 0.56, 5 * s);
    ctx.fill();

    // 3 Swaying Moroccan Fanous Lanterns
    const lanterns = [
      { dx: 0, len: 56 * s, size: 1.15, phase: 0 },
      { dx: -58 * s, len: 74 * s, size: 0.85, phase: 1.4 },
      { dx: 58 * s, len: 74 * s, size: 0.85, phase: 2.8 }
    ];
    lanterns.forEach((ln, idx) => {
      const sway = Math.sin(t * 1.6 + ln.phase) * 5 * s;
      const topY = floorY - archH * (idx === 0 ? 0.95 : 0.78);
      const lx = cx + ln.dx + sway;
      const ly = topY + ln.len;

      ctx.strokeStyle = styleObj.accent;
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.moveTo(cx + ln.dx, topY);
      ctx.lineTo(lx, ly - 18 * s * ln.size);
      ctx.stroke();

      // Fanous body
      const col = lightsObj.colors[idx % lightsObj.colors.length];
      this.drawGlowingBulb(ctx, lx, ly, 16 * s * ln.size, col, t, idx);
      ctx.strokeStyle = '#ffd43b';
      ctx.lineWidth = 2.2 * s;
      ctx.beginPath();
      ctx.moveTo(lx, ly - 24 * s * ln.size);
      ctx.lineTo(lx + 15 * s * ln.size, ly - 8 * s * ln.size);
      ctx.lineTo(lx + 10 * s * ln.size, ly + 18 * s * ln.size);
      ctx.lineTo(lx - 10 * s * ln.size, ly + 18 * s * ln.size);
      ctx.lineTo(lx - 15 * s * ln.size, ly - 8 * s * ln.size);
      ctx.closePath();
      ctx.stroke();
    });

    this.drawTopperBadge(ctx, cx, floorY - archH - 22 * s, s, t, topperObj, styleObj);
  }

  // 3. Hanukkah / Kinara Candelabrum & Snowy Window
  drawMenorahScene(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Arched window backdrop
    ctx.fillStyle = 'rgba(148, 197, 255, 0.10)';
    ctx.strokeStyle = this.hexWithAlpha(styleObj.accent, 0.45);
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.arc(cx, floorY - 145 * s, 95 * s, Math.PI, 0);
    ctx.lineTo(cx + 95 * s, floorY - 45 * s);
    ctx.lineTo(cx - 95 * s, floorY - 45 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draped pedestal table
    ctx.fillStyle = this.darkenHex(styleObj.primary, 10);
    this.roundRect(ctx, cx - 105 * s, floorY - 46 * s, 210 * s, 46 * s, 10 * s);
    ctx.fill();

    // Menorah stem & base
    const baseY = floorY - 46 * s;
    ctx.strokeStyle = styleObj.accent;
    ctx.fillStyle = styleObj.accent;
    ctx.lineWidth = 4.5 * s;
    ctx.beginPath();
    ctx.moveTo(cx - 32 * s, baseY);
    ctx.quadraticCurveTo(cx, baseY - 14 * s, cx + 32 * s, baseY);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, baseY - 6 * s);
    ctx.lineTo(cx, baseY - 138 * s);
    ctx.stroke();

    // Curved branches (4 pairs)
    for (let i = 1; i <= 4; i++) {
      const r = i * 21 * s;
      ctx.beginPath();
      ctx.arc(cx, baseY - 122 * s, r, 0, Math.PI, false);
      ctx.stroke();
    }

    // 9 Candles + dancing flames
    for (let c = -4; c <= 4; c++) {
      const kx = cx + c * 21 * s;
      const topCandleY = c === 0 ? baseY - 154 * s : baseY - 138 * s;
      ctx.fillStyle = '#e7f5ff';
      this.roundRect(ctx, kx - 3.2 * s, topCandleY, 6.4 * s, 20 * s, 2 * s);
      ctx.fill();

      const flicker = Math.sin(t * 7 + c * 1.9) * 1.8 * s;
      const flameCol = lightsObj.colors[Math.abs(c) % lightsObj.colors.length];
      this.drawGlowingBulb(ctx, kx + flicker * 0.3, topCandleY - 8 * s, 5.2 * s, flameCol, t * 2, c + 5);
    }

    this.drawTopperBadge(ctx, cx, floorY - 256 * s, s, t, topperObj, styleObj);
  }

  // 4. Diwali Rangoli Mandala & Glowing Diya Arch
  drawDiwaliMandala(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Ornate marigold toran arch
    const archR = 118 * s;
    ctx.strokeStyle = '#ff922b';
    ctx.lineWidth = 7 * s;
    ctx.beginPath();
    ctx.arc(cx, floorY - 88 * s, archR, Math.PI * 1.05, Math.PI * -0.05, false);
    ctx.stroke();

    // Mandala lotus petals behind centerpiece
    const mandalaY = floorY - 102 * s;
    const petals = 12;
    for (let i = 0; i < petals; i++) {
      const ang = (i / petals) * Math.PI * 2 + t * 0.15;
      ctx.save();
      ctx.translate(cx, mandalaY);
      ctx.rotate(ang);
      ctx.fillStyle = i % 2 === 0 ? this.hexWithAlpha(styleObj.primary, 0.72) : this.hexWithAlpha(styleObj.accent, 0.62);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(22 * s, -44 * s, 0, -78 * s);
      ctx.quadraticCurveTo(-22 * s, -44 * s, 0, 0);
      ctx.fill();
      ctx.restore();
    }

    // Ring of glowing clay Diyas
    for (let d = 0; d < 7; d++) {
      const u = d / 6;
      const dx = cx - 115 * s + u * 230 * s;
      const dy = floorY - 14 * s + Math.sin(u * Math.PI) * 18 * s;
      ctx.fillStyle = '#c94a1a';
      ctx.beginPath();
      ctx.arc(dx, dy, 11 * s, 0, Math.PI, false);
      ctx.fill();
      const col = lightsObj.colors[d % lightsObj.colors.length];
      this.drawGlowingBulb(ctx, dx, dy - 6 * s, 4.8 * s, col, t * 1.8, d);
    }

    this.drawTopperBadge(ctx, cx, floorY - 232 * s, s, t, topperObj, styleObj);
  }

  // 5. Multi-Tier Celebration Birthday Cake & Balloons
  drawBirthdayCake(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Floating balloons left and right
    const balloons = [
      { dx: -115 * s, dy: -165 * s, col: '#ff6b8b', p: 0 },
      { dx: -92 * s, dy: -195 * s, col: '#ffd43b', p: 1.2 },
      { dx: 115 * s, dy: -168 * s, col: '#4dabf7', p: 2.1 },
      { dx: 92 * s, dy: -198 * s, col: '#63e6be', p: 3.3 }
    ];
    balloons.forEach((b) => {
      const bob = Math.sin(t * 1.8 + b.p) * 6 * s;
      const bx = cx + b.dx;
      const by = floorY + b.dy + bob;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 1.4 * s;
      ctx.beginPath();
      ctx.moveTo(bx, by + 20 * s);
      ctx.quadraticCurveTo(bx - b.dx * 0.15, floorY - 70 * s, cx + b.dx * 0.5, floorY - 20 * s);
      ctx.stroke();

      ctx.fillStyle = b.col;
      ctx.beginPath();
      ctx.ellipse(bx, by, 17 * s, 21 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Golden Cake Stand
    ctx.fillStyle = styleObj.accent;
    this.roundRect(ctx, cx - 96 * s, floorY - 24 * s, 192 * s, 10 * s, 5 * s);
    ctx.fill();
    this.roundRect(ctx, cx - 22 * s, floorY - 14 * s, 44 * s, 16 * s, 4 * s);
    ctx.fill();

    // 3 Cake Tiers
    const tiers = [
      { w: 156 * s, h: 52 * s, y: floorY - 76 * s, body: styleObj.primary, icing: '#fff0f6' },
      { w: 116 * s, h: 46 * s, y: floorY - 122 * s, body: this.lightenHex(styleObj.primary, 16), icing: '#fff9db' },
      { w: 78 * s, h: 40 * s, y: floorY - 162 * s, body: styleObj.primary, icing: '#fff0f6' }
    ];

    tiers.forEach((tr, i) => {
      ctx.fillStyle = tr.body;
      this.roundRect(ctx, cx - tr.w / 2, tr.y, tr.w, tr.h, 10 * s);
      ctx.fill();

      // Scalloped frosting drip
      ctx.fillStyle = tr.icing;
      this.roundRect(ctx, cx - tr.w / 2, tr.y, tr.w, 14 * s, 7 * s);
      ctx.fill();
      const drips = 6 - i;
      for (let d = 0; d < drips; d++) {
        const dx = cx - tr.w * 0.4 + (d / Math.max(1, drips - 1)) * tr.w * 0.8;
        ctx.beginPath();
        ctx.arc(dx, tr.y + 14 * s, 6.5 * s, 0, Math.PI);
        ctx.fill();
      }
    });

    // Birthday candles on top tier
    for (let c = -2; c <= 2; c++) {
      const kx = cx + c * 13 * s;
      const ky = floorY - 184 * s;
      ctx.fillStyle = lightsObj.colors[Math.abs(c) % lightsObj.colors.length];
      this.roundRect(ctx, kx - 2.8 * s, ky, 5.6 * s, 22 * s, 2 * s);
      ctx.fill();
      this.drawGlowingBulb(ctx, kx, ky - 6 * s, 4.6 * s, '#ffe066', t * 2.4, c + 4);
    }

    this.drawTopperBadge(ctx, cx, floorY - 224 * s, s, t, topperObj, styleObj);
  }

  // 6. Lunar New Year Blooming Blossom & Red Lantern Tree
  drawLunarBlossomTree(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Artistic curved wood trunk & branches
    ctx.strokeStyle = '#4a2c1d';
    ctx.lineWidth = 16 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, floorY);
    ctx.quadraticCurveTo(cx - 14 * s, floorY - 75 * s, cx + 4 * s, floorY - 135 * s);
    ctx.stroke();

    const branches = [
      [cx - 4 * s, floorY - 95 * s, cx - 95 * s, floorY - 148 * s],
      [cx + 2 * s, floorY - 108 * s, cx + 98 * s, floorY - 155 * s],
      [cx + 4 * s, floorY - 135 * s, cx - 52 * s, floorY - 202 * s],
      [cx + 4 * s, floorY - 135 * s, cx + 56 * s, floorY - 198 * s]
    ];
    ctx.lineWidth = 9 * s;
    branches.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, y2 + 12 * s, x2, y2);
      ctx.stroke();
    });

    // Blossom clusters
    const clusters = [
      [-95, -155, 34], [-55, -198, 38], [0, -182, 42], [58, -196, 38], [98, -156, 34], [-42, -135, 30], [48, -135, 30]
    ];
    clusters.forEach(([dx, dy, r], idx) => {
      ctx.fillStyle = idx % 2 === 0 ? 'rgba(255, 133, 161, 0.85)' : 'rgba(255, 194, 212, 0.82)';
      ctx.beginPath();
      ctx.arc(cx + dx * s, floorY + dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
    });

    // Hanging Red & Gold Paper Lanterns
    [[-85, -135], [85, -138], [-38, -172], [42, -170]].forEach(([dx, dy], idx) => {
      const sway = Math.sin(t * 1.9 + idx) * 4 * s;
      const lx = cx + dx * s + sway;
      const ly = floorY + dy * s + 24 * s;
      ctx.strokeStyle = '#ffd43b';
      ctx.lineWidth = 1.6 * s;
      ctx.beginPath();
      ctx.moveTo(cx + dx * s, floorY + dy * s);
      ctx.lineTo(lx, ly);
      ctx.stroke();

      ctx.fillStyle = '#e03131';
      ctx.beginPath();
      ctx.ellipse(lx, ly + 10 * s, 12 * s, 10 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      this.drawGlowingBulb(ctx, lx, ly + 10 * s, 4 * s, lightsObj.colors[idx % lightsObj.colors.length], t, idx);
    });

    this.drawTopperBadge(ctx, cx, floorY - 242 * s, s, t, topperObj, styleObj);
  }

  // 7. New Year's Midnight Clock Spire & Fireworks
  drawFireworksTower(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Periodic celebratory fireworks behind spire
    for (let f = 0; f < 3; f++) {
      const cycle = (t * 0.55 + f * 0.37) % 1;
      const fx = cx + (f === 0 ? -95 : f === 1 ? 98 : 0) * s;
      const fy = floorY - (190 + f * 22) * s;
      const radius = cycle * 58 * s;
      const alpha = Math.max(0, 1 - cycle);
      const col = lightsObj.colors[f % lightsObj.colors.length];
      for (let ray = 0; ray < 12; ray++) {
        const ang = (ray / 12) * Math.PI * 2;
        ctx.fillStyle = this.hexWithAlpha(col, alpha * 0.85);
        ctx.beginPath();
        ctx.arc(fx + Math.cos(ang) * radius, fy + Math.sin(ang) * radius, 2.5 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Art-Deco stepped midnight tower
    ctx.fillStyle = this.darkenHex(styleObj.primary, 12);
    this.roundRect(ctx, cx - 56 * s, floorY - 95 * s, 112 * s, 95 * s, 8 * s);
    ctx.fill();
    ctx.fillStyle = styleObj.primary;
    this.roundRect(ctx, cx - 42 * s, floorY - 185 * s, 84 * s, 95 * s, 8 * s);
    ctx.fill();

    // Glowing Midnight Clock Face
    const clockY = floorY - 142 * s;
    ctx.fillStyle = '#fff9db';
    ctx.strokeStyle = styleObj.accent;
    ctx.lineWidth = 4.5 * s;
    ctx.beginPath();
    ctx.arc(cx, clockY, 27 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Clock hands pointing near Midnight
    ctx.strokeStyle = '#1a1f3c';
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.moveTo(cx, clockY);
    ctx.lineTo(cx, clockY - 18 * s);
    ctx.moveTo(cx, clockY);
    ctx.lineTo(cx - 6 * s, clockY - 14 * s);
    ctx.stroke();

    this.drawTopperBadge(ctx, cx, floorY - 224 * s, s, t, topperObj, styleObj);
  }

  // 8. Valentine's & Anniversary Blooming Rose Arch
  drawRoseArch(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    const r = 108 * s;
    ctx.strokeStyle = this.lightenHex(styleObj.primary, 8);
    ctx.lineWidth = 20 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, floorY - 95 * s, r, Math.PI * 0.92, Math.PI * 0.08, false);
    ctx.stroke();

    // Roses & fairy bulbs along the arch
    const count = 13;
    for (let i = 0; i < count; i++) {
      const ang = Math.PI * 0.95 + (i / (count - 1)) * (Math.PI * 1.1);
      const rx = cx + Math.cos(ang) * r;
      const ry = floorY - 95 * s + Math.sin(ang) * r;
      ctx.fillStyle = i % 2 === 0 ? '#ff4d6d' : '#ff85a1';
      ctx.beginPath();
      ctx.arc(rx, ry, 13 * s, 0, Math.PI * 2);
      ctx.fill();
      this.drawGlowingBulb(ctx, rx, ry, 3.6 * s, lightsObj.colors[i % lightsObj.colors.length], t, i);
    }

    this.drawTopperBadge(ctx, cx, floorY - 228 * s, s, t, topperObj, styleObj);
  }

  // 9. Halloween Twisted Oak & Glowing Jack-o'-Lanterns
  drawPumpkinOak(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Full harvest moon
    ctx.fillStyle = 'rgba(255, 224, 102, 0.24)';
    ctx.beginPath();
    ctx.arc(cx, floorY - 155 * s, 72 * s, 0, Math.PI * 2);
    ctx.fill();

    // Twisted spooky silhouette tree
    ctx.strokeStyle = '#261733';
    ctx.lineWidth = 20 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, floorY);
    ctx.quadraticCurveTo(cx + 18 * s, floorY - 82 * s, cx - 6 * s, floorY - 152 * s);
    ctx.stroke();

    ctx.lineWidth = 10 * s;
    [[-88, -172], [92, -168], [-55, -205], [52, -202]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(cx - 4 * s, floorY - 135 * s);
      ctx.quadraticCurveTo(cx + dx * 0.5 * s, floorY + dy * 0.85 * s, cx + dx * s, floorY + dy * s);
      ctx.stroke();
    });

    // Glowing Jack-o'-lanterns at roots
    [[-56, -18], [58, -16]].forEach(([dx, dy], i) => {
      const px = cx + dx * s;
      const py = floorY + dy * s;
      ctx.fillStyle = '#f76707';
      ctx.beginPath();
      ctx.ellipse(px, py, 20 * s, 16 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      this.drawGlowingBulb(ctx, px, py, 6 * s, lightsObj.colors[i % lightsObj.colors.length], t * 2, i);
    });

    this.drawTopperBadge(ctx, cx, floorY - 232 * s, s, t, topperObj, styleObj);
  }

  // 10. Easter / Spring Blossom Egg Meadow
  drawBlossomEgg(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Giant ornate filigree centerpiece egg inside floral nest
    ctx.fillStyle = '#74b816';
    ctx.beginPath();
    ctx.ellipse(cx, floorY - 14 * s, 112 * s, 24 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    const eggGrad = ctx.createLinearGradient(cx, floorY - 188 * s, cx, floorY - 18 * s);
    eggGrad.addColorStop(0, this.lightenHex(styleObj.primary, 24));
    eggGrad.addColorStop(1, styleObj.primary);
    ctx.fillStyle = eggGrad;
    ctx.beginPath();
    ctx.ellipse(cx, floorY - 98 * s, 64 * s, 86 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Decorative gold bands & bulbs
    ctx.strokeStyle = styleObj.accent;
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.moveTo(cx - 60 * s, floorY - 98 * s);
    ctx.quadraticCurveTo(cx, floorY - 82 * s, cx + 60 * s, floorY - 98 * s);
    ctx.stroke();

    for (let i = -2; i <= 2; i++) {
      this.drawGlowingBulb(ctx, cx + i * 21 * s, floorY - 94 * s, 4.5 * s, lightsObj.colors[Math.abs(i) % lightsObj.colors.length], t, i + 3);
    }

    this.drawTopperBadge(ctx, cx, floorY - 208 * s, s, t, topperObj, styleObj);
  }

  // 11. Mother's Day / Nowruz / Friendship Blooming Bouquet Conservatory
  drawBouquetArch(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Ornate conservatory vase & lush floral dome
    ctx.fillStyle = styleObj.accent;
    ctx.beginPath();
    ctx.moveTo(cx - 34 * s, floorY);
    ctx.lineTo(cx - 48 * s, floorY - 82 * s);
    ctx.lineTo(cx + 48 * s, floorY - 82 * s);
    ctx.lineTo(cx + 34 * s, floorY);
    ctx.closePath();
    ctx.fill();

    const blooms = [
      [0, -145, 44], [-52, -125, 36], [52, -125, 36], [-32, -172, 34], [32, -172, 34], [0, -108, 38]
    ];
    blooms.forEach(([dx, dy, r], idx) => {
      ctx.fillStyle = idx % 2 === 0 ? styleObj.primary : this.lightenHex(styleObj.primary, 26);
      ctx.beginPath();
      ctx.arc(cx + dx * s, floorY + dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
      this.drawGlowingBulb(ctx, cx + dx * s, floorY + dy * s, 4.5 * s, lightsObj.colors[idx % lightsObj.colors.length], t, idx);
    });

    this.drawTopperBadge(ctx, cx, floorY - 228 * s, s, t, topperObj, styleObj);
  }

  // 12. Autumn Gratitude Maple Tree (Thanksgiving / Rosh Hashanah)
  drawGratitudeMaple(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    ctx.fillStyle = '#5c3a21';
    this.roundRect(ctx, cx - 16 * s, floorY - 88 * s, 32 * s, 90 * s, 8 * s);
    ctx.fill();

    const foliage = [
      [0, -158, 62, '#e8590c'],
      [-56, -132, 48, '#f76707'],
      [56, -132, 48, '#f08c00'],
      [-34, -182, 42, '#ffd43b'],
      [34, -182, 42, '#fd7e14']
    ];
    foliage.forEach(([dx, dy, r, fallback], idx) => {
      ctx.fillStyle = styleObj.id === 'classic' ? fallback : this.lightenHex(styleObj.primary, idx * 6);
      ctx.beginPath();
      ctx.arc(cx + dx * s, floorY + dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
      this.drawGlowingBulb(ctx, cx + dx * s, floorY + dy * s + 10 * s, 4.5 * s, lightsObj.colors[idx % lightsObj.colors.length], t, idx);
    });

    this.drawTopperBadge(ctx, cx, floorY - 242 * s, s, t, topperObj, styleObj);
  }

  // 13. Milestone Pedestal (Graduation, Father's Day, Purim)
  drawMilestonePedestal(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Stepped marble & gold showcase column
    ctx.fillStyle = this.darkenHex(styleObj.primary, 15);
    this.roundRect(ctx, cx - 88 * s, floorY - 28 * s, 176 * s, 28 * s, 6 * s);
    ctx.fill();
    ctx.fillStyle = styleObj.primary;
    this.roundRect(ctx, cx - 54 * s, floorY - 142 * s, 108 * s, 116 * s, 10 * s);
    ctx.fill();

    ctx.strokeStyle = styleObj.accent;
    ctx.lineWidth = 3.5 * s;
    this.roundRect(ctx, cx - 44 * s, floorY - 132 * s, 88 * s, 96 * s, 6 * s);
    ctx.stroke();

    for (let i = -2; i <= 2; i++) {
      this.drawGlowingBulb(ctx, cx + i * 22 * s, floorY - 142 * s, 4.5 * s, lightsObj.colors[Math.abs(i) % lightsObj.colors.length], t, i + 2);
    }

    this.drawTopperBadge(ctx, cx, floorY - 186 * s, s * 1.25, t, topperObj, styleObj);
  }

  // 14. Cozy Hearth & Wreath Doorway (Housewarming)
  drawHearthDoor(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    ctx.fillStyle = '#5c2b29';
    this.roundRect(ctx, cx - 95 * s, floorY - 155 * s, 190 * s, 155 * s, 12 * s);
    ctx.fill();

    // Mantel shelf
    ctx.fillStyle = styleObj.accent;
    this.roundRect(ctx, cx - 108 * s, floorY - 164 * s, 216 * s, 16 * s, 6 * s);
    ctx.fill();

    // Crackling fireplace opening
    ctx.fillStyle = '#1b0e10';
    ctx.beginPath();
    ctx.arc(cx, floorY - 52 * s, 48 * s, Math.PI, 0);
    ctx.lineTo(cx + 48 * s, floorY);
    ctx.lineTo(cx - 48 * s, floorY);
    ctx.closePath();
    ctx.fill();

    // Warm fire glow
    this.drawGlowingBulb(ctx, cx, floorY - 26 * s, 18 * s, '#ff922b', t * 3, 1);

    // Evergreen wreath above mantel
    ctx.strokeStyle = '#2b8a3e';
    ctx.lineWidth = 13 * s;
    ctx.beginPath();
    ctx.arc(cx, floorY - 205 * s, 26 * s, 0, Math.PI * 2);
    ctx.stroke();

    this.drawTopperBadge(ctx, cx, floorY - 205 * s, s * 0.85, t, topperObj, styleObj);
  }

  // 15. Dreamy Cloud & Starlight Nursery Tree (Baby Shower)
  drawCloudTree(ctx, cx, floorY, s, t, styleObj, lightsObj, topperObj) {
    // Plush cloud cushions & mobile arch
    ctx.strokeStyle = styleObj.accent;
    ctx.lineWidth = 5 * s;
    ctx.beginPath();
    ctx.moveTo(cx, floorY - 20 * s);
    ctx.lineTo(cx, floorY - 195 * s);
    ctx.moveTo(cx - 72 * s, floorY - 155 * s);
    ctx.quadraticCurveTo(cx, floorY - 185 * s, cx + 72 * s, floorY - 155 * s);
    ctx.stroke();

    [[-72, -125], [0, -135], [72, -125]].forEach(([dx, dy], i) => {
      const bob = Math.sin(t * 1.8 + i) * 5 * s;
      this.drawGlowingBulb(ctx, cx + dx * s, floorY + dy * s + bob, 8 * s, lightsObj.colors[i % lightsObj.colors.length], t, i);
    });

    // Fluffy cloud base
    ctx.fillStyle = 'rgba(235, 245, 255, 0.88)';
    [[-48, -32, 32], [0, -42, 40], [48, -32, 32]].forEach(([dx, dy, r]) => {
      ctx.beginPath();
      ctx.arc(cx + dx * s, floorY + dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
    });

    this.drawTopperBadge(ctx, cx, floorY - 218 * s, s, t, topperObj, styleObj);
  }

  drawGlowingBulb(ctx, x, y, r, color, t, seed) {
    const pulse = 0.65 + 0.35 * Math.sin(t * 3.1 + seed * 1.3);
    const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
    halo.addColorStop(0, this.hexWithAlpha(color, 0.75 * pulse));
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  drawTopperBadge(ctx, x, y, s, t, topperObj, styleObj) {
    const bob = Math.sin(t * 2.2) * 3.5 * s;
    const ty = y + bob;
    const glow = ctx.createRadialGradient(x, ty, 2, x, ty, 32 * s);
    glow.addColorStop(0, this.hexWithAlpha(styleObj.accent, 0.75));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, ty, 32 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `${Math.round(28 * s)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(topperObj.icon, x, ty);
  }

  // --- INTERACTIVE 2.5D WRAPPED GIFTS ---

  getGiftAnchorSlots(cx, floorY, s, centerpiece) {
    // Back-to-front layered slots around & on the centerpiece
    const baseSlots = [
      { dx: -124, dy: -6, scale: 0.92 },
      { dx: 124, dy: -6, scale: 0.92 },
      { dx: -86, dy: 8, scale: 0.98 },
      { dx: 86, dy: 8, scale: 0.98 },
      { dx: -44, dy: 16, scale: 1.04 },
      { dx: 44, dy: 16, scale: 1.04 },
      { dx: 0, dy: 22, scale: 1.08 },
      { dx: -148, dy: 14, scale: 0.88 },
      { dx: 148, dy: 14, scale: 0.88 },
      { dx: -108, dy: 26, scale: 0.95 },
      { dx: 108, dy: 26, scale: 0.95 },
      { dx: -64, dy: 30, scale: 1.0 },
      { dx: 64, dy: 30, scale: 1.0 }
    ];

    // Tree centerpieces also allow hanging ornament-gifts directly on boughs!
    if (['fir_tree', 'lunar_blossom', 'gratitude_maple'].includes(centerpiece)) {
      baseSlots.splice(2, 0,
        { dx: -48, dy: -68, scale: 0.78 },
        { dx: 48, dy: -70, scale: 0.78 },
        { dx: -28, dy: -122, scale: 0.72 },
        { dx: 30, dy: -120, scale: 0.72 }
      );
    }

    return baseSlots.map((slot) => ({
      x: cx + slot.dx * s,
      y: floorY + slot.dy * s,
      scale: slot.scale * s
    }));
  }

  drawGifts(ctx, cx, floorY, s, t, nowMs) {
    this.giftHitboxes = [];
    const gifts = this.state.gifts || [];
    if (!gifts.length) return;

    const slots = this.getGiftAnchorSlots(cx, floorY, s, this.state.centerpiece);

    // Pair gifts to slots sorted by Y for natural painter's depth order
    const positioned = gifts.map((gift, idx) => {
      const slot = slots[idx % slots.length];
      const ringOffset = Math.floor(idx / slots.length);
      const jitterX = ringOffset * ((idx % 2 === 0 ? -1 : 1) * 18 * s);
      const jitterY = ringOffset * 10 * s;
      return {
        gift,
        idx,
        x: slot.x + jitterX,
        y: slot.y + jitterY,
        gScale: slot.scale
      };
    }).sort((a, b) => a.y - b.y);

    let hoveredInfo = null;

    positioned.forEach(({ gift, idx, x, y, gScale }) => {
      const wrapper = GIFT_WRAPPERS.find((w) => w.id === gift.wrapperId) || GIFT_WRAPPERS[0];
      const ribbon = RIBBON_COLORS.find((r) => r.id === gift.ribbonId) || RIBBON_COLORS[0];
      const isHovered = this.hoveredGiftId === gift.id;

      // Shake animation when locked gift tapped
      let shakeAngle = 0;
      const shakeStart = this.shakingGifts.get(gift.id);
      if (shakeStart) {
        const elapsed = (nowMs - shakeStart) / 1000;
        if (elapsed < 0.55) {
          shakeAngle = Math.sin(elapsed * 38) * 0.22 * (1 - elapsed / 0.55);
        } else {
          this.shakingGifts.delete(gift.id);
        }
      }

      // Unlocked unread gifts gently hop with excitement!
      const unreadUnlocked = this.state.isUnlocked && !gift.openedAt;
      const hop = unreadUnlocked ? Math.abs(Math.sin(t * 3.2 + idx * 1.1)) * 5.5 * gScale : Math.sin(t * 1.8 + idx) * 1.5 * gScale;
      const scalePop = isHovered ? 1.12 : 1.0;

      const boxW = 40 * gScale * scalePop;
      const boxH = (wrapper.shape === 'envelope' ? 46 : 34) * gScale * scalePop;

      ctx.save();
      ctx.translate(x, y - hop);
      ctx.rotate(shakeAngle);

      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 4 * gScale + hop * 0.4, boxW * 0.56, 7 * gScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Golden pulse halo if unlocked & waiting to be opened!
      if (unreadUnlocked || isHovered) {
        const aura = ctx.createRadialGradient(0, -boxH * 0.5, 4, 0, -boxH * 0.5, boxW * 1.1);
        aura.addColorStop(0, unreadUnlocked ? 'rgba(255, 212, 59, 0.55)' : 'rgba(255, 255, 255, 0.35)');
        aura.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, -boxH * 0.5, boxW * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      if (wrapper.shape === 'envelope') {
        // Silk Hongbao / Eidiya Vertical Envelope
        ctx.fillStyle = wrapper.boxColor;
        this.roundRect(ctx, -boxW * 0.42, -boxH, boxW * 0.84, boxH, 6 * gScale);
        ctx.fill();
        ctx.strokeStyle = ribbon.hex;
        ctx.lineWidth = 2 * gScale;
        this.roundRect(ctx, -boxW * 0.42, -boxH, boxW * 0.84, boxH, 6 * gScale);
        ctx.stroke();

        // Gold seal flap
        ctx.fillStyle = wrapper.lidColor;
        ctx.beginPath();
        ctx.moveTo(-boxW * 0.42, -boxH);
        ctx.quadraticCurveTo(0, -boxH * 0.45, boxW * 0.42, -boxH);
        ctx.closePath();
        ctx.fill();
      } else {
        // 2.5D Wrapped Present Box or Ornate Chest
        ctx.fillStyle = wrapper.boxColor;
        this.roundRect(ctx, -boxW / 2, -boxH, boxW, boxH, 6 * gScale);
        ctx.fill();

        // Vertical & horizontal satin ribbons
        ctx.fillStyle = ribbon.hex;
        ctx.fillRect(-4 * gScale * scalePop, -boxH, 8 * gScale * scalePop, boxH);
        ctx.fillRect(-boxW / 2, -boxH * 0.56, boxW, 6 * gScale * scalePop);

        // Overhanging lid
        ctx.fillStyle = wrapper.lidColor;
        this.roundRect(ctx, -boxW * 0.55, -boxH - 7 * gScale * scalePop, boxW * 1.1, 10 * gScale * scalePop, 4 * gScale);
        ctx.fill();

        // Ribbon bow loops on top
        ctx.strokeStyle = ribbon.hex;
        ctx.lineWidth = 3 * gScale * scalePop;
        ctx.beginPath();
        ctx.ellipse(-6 * gScale * scalePop, -boxH - 10 * gScale * scalePop, 6 * gScale * scalePop, 4 * gScale * scalePop, -0.35, 0, Math.PI * 2);
        ctx.ellipse(6 * gScale * scalePop, -boxH - 10 * gScale * scalePop, 6 * gScale * scalePop, 4 * gScale * scalePop, 0.35, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Charm & Lock / Opened status badge
      ctx.font = `${Math.max(11, Math.round(13 * gScale * scalePop))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(gift.charm || '🌟', -boxW * 0.25, -boxH * 0.32);

      const statusBadge = !this.state.isUnlocked ? '🔒' : (gift.openedAt ? '✨' : '🎉');
      ctx.font = `${Math.max(10, Math.round(11 * gScale * scalePop))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctx.fillText(statusBadge, boxW * 0.34, -boxH * 0.22);

      ctx.restore();

      this.giftHitboxes.push({
        gift,
        x,
        y: y - hop,
        w: boxW * 1.25,
        h: boxH + 16 * gScale
      });

      if (isHovered) {
        hoveredInfo = { gift, x, y: y - hop - boxH - 18 * gScale };
      }
    });

    if (hoveredInfo) {
      this.drawGiftTooltip(ctx, hoveredInfo.gift, hoveredInfo.x, hoveredInfo.y);
    }
  }

  drawGiftTooltip(ctx, gift, x, y) {
    const sender = gift.mysteryMode && !gift.openedAt ? 'Mystery Friend 🎭' : gift.senderName;
    const status = !this.state.isUnlocked
      ? '🔒 Locked until Midnight'
      : (gift.openedAt ? '✨ Opened — Click to Read' : '🎉 Ready to Unwrap!');
    const text = `From ${sender} · ${status}`;

    ctx.font = '600 12px system-ui, -apple-system, sans-serif';
    const padX = 12;
    const tw = ctx.measureText(text).width + padX * 2;
    const th = 28;
    const clampedX = Math.max(tw / 2 + 8, Math.min(this.width - tw / 2 - 8, x));
    const clampedY = Math.max(th + 8, y);

    ctx.fillStyle = 'rgba(13, 16, 33, 0.92)';
    ctx.strokeStyle = 'rgba(255, 212, 59, 0.55)';
    ctx.lineWidth = 1.2;
    this.roundRect(ctx, clampedX - tw / 2, clampedY - th, tw, th, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, clampedX, clampedY - th / 2);
  }

  drawWeather(ctx, w, h, t, weatherId, lightsObj) {
    this.particles.forEach((p, idx) => {
      const py = ((p.y + t * p.speedY) % 1.05) * h;
      const px = ((p.x + Math.sin(t * 0.9 + p.phase) * 0.03 + t * p.drift + 2) % 1) * w;

      if (weatherId === 'snow') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.arc(px, py, p.r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      } else if (weatherId === 'lanterns') {
        // Rising warm glowing embers
        const upY = h - py;
        ctx.fillStyle = 'rgba(255, 176, 59, 0.72)';
        ctx.beginPath();
        ctx.arc(px, upY, p.r * 0.95, 0, Math.PI * 2);
        ctx.fill();
      } else if (weatherId === 'petals') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(t * 1.5 + idx);
        ctx.fillStyle = idx % 2 === 0 ? 'rgba(255, 168, 197, 0.82)' : 'rgba(255, 222, 235, 0.75)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.35, p.r * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (weatherId === 'confetti') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(t * 2.5 + idx);
        ctx.fillStyle = lightsObj.colors[idx % lightsObj.colors.length];
        ctx.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
        ctx.restore();
      } else if (weatherId === 'hearts') {
        const upY = h - py;
        ctx.font = `${Math.round(9 + p.r * 2)}px sans-serif`;
        ctx.fillStyle = 'rgba(255, 117, 151, 0.65)';
        ctx.fillText('♥', px, upY);
      } else {
        // Golden starlight sparkles
        const alpha = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 3 + p.phase));
        ctx.fillStyle = `rgba(255, 226, 130, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  roundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  hexWithAlpha(hex, alpha) {
    const rgb = this.hexToRgb(hex);
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
  }

  lightenHex(hex, amount) {
    const { r, g, b } = this.hexToRgb(hex);
    const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
    return `rgb(${clamp(r + amount)}, ${clamp(g + amount)}, ${clamp(b + amount)})`;
  }

  darkenHex(hex, amount) {
    return this.lightenHex(hex, -amount);
  }

  hexToRgb(hex) {
    const clean = String(hex || '#ffd43b').replace('#', '');
    if (clean.length !== 6) return { r: 255, g: 212, b: 59 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }
}
