const Son = {
  on: true, ctx: null, ruido: null,
  abre() { if (!this.ctx) try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; },
  nota(f, t = .3, tipo = 'sine', v = .18, cuando = 0) {
    if (!this.on || !this.abre()) return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(), i = c.currentTime + cuando;
    o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0, i); g.gain.linearRampToValueAtTime(v, i + .012); g.gain.exponentialRampToValueAtTime(.0008, i + t); o.connect(g).connect(c.destination); o.start(i); o.stop(i + t + .05);
  },
  clic() { this.nota(620, .07, 'triangle', .1); },
  bien() { [392, 494, 587, 784].forEach((f, i) => this.nota(f, .7, 'triangle', .14, i * .11)); },
  mal() { this.nota(150, .25, 'square', .06); this.nota(120, .32, 'square', .06, .13); },
  organo(i) { const f = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25][i]; [[1, .13], [2, .07], [3, .03], [.5, .07]].forEach(([k, v]) => this.nota(f * k, .85, 'sine', v)); },
  morse(t, alCambiar) { let c = 0; const u = .13; [...t].forEach(x => { const d = x === '.' ? u : u * 3; this.nota(720, d, 'sine', .16, c); setTimeout(() => alCambiar(true), c * 1000); setTimeout(() => alCambiar(false), (c + d) * 1000); c += d + u; }); return c * 1000; },
  campana(i) { if (i === 2) { this.nota(105, .12, 'triangle', .3); return this.nota(160, .07, 'square', .05); } const f = [262, 330, 0, 392][i]; [[1, .2, 3.2], [2.01, .1, 2.2], [2.76, .08, 1.6], [5.4, .04, .8]].forEach(([k, v, t]) => this.nota(f * k, t, 'sine', v)); },
  lluvia(si) {
    if (!si || !this.on) { if (this.ruido) { this.ruido.stop(); this.ruido = null; } return; }
    if (this.ruido || !this.abre()) return; const c = this.ctx, b = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; f.type = 'lowpass'; f.frequency.value = CASO?.ambiente === 'tren' ? 170 : 900; g.gain.value = CASO?.ambiente === 'tren' ? .09 : .022; s.connect(f).connect(g).connect(c.destination); s.start(); this.ruido = s;
  }
};
