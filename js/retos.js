/* Mecanismos de los casos para una persona. Se añaden a los de app.js. */
const rayas = m => [...m].map(x => `<i class="${x === '.' ? 'pu' : 'ra'}"></i>`).join('');
/* Tubos: por dónde se abre cada pieza sin girar. 0 arriba, 1 derecha, 2 abajo, 3 izquierda */
const TUBO = { I: [0, 2], L: [0, 1] };
const PLANTA = 'LLIL' + 'LLLL' + 'LILI' + 'LILI', GIROS = [2, 0, 1, 2, 3, 1, 0, 1, 2, 0, 1, 1, 0, 0, 2, 1];
Object.assign(W, {
  puzle(el, o) {
    const v = [4, 0, 7, 2, 8, 3, 6, 1, 5]; let sel = null;
    const pieza = k => svg(o.filtro(pinta1(o.img)), `${k % 3 * 512} ${(k / 3 | 0) * 341.33} 512 341.33`);
    el.innerHTML = `<div class="puzle">${v.map((k, i) => `<button data-i="${i}"></button>`).join('')}</div>`; const b = $$('button', el);
    const dib = () => b.forEach((x, i) => { x.innerHTML = pieza(v[i]); x.setAttribute('aria-pressed', sel === i); x.setAttribute('aria-label', `Hueco ${i + 1}, trozo ${v[i] + 1}`); }); dib();
    let fin = false;
    el.onclick = e => { const x = e.target.closest('[data-i]'); if (!x || fin) return; Son.clic(); const i = +x.dataset.i; if (sel === null) sel = i; else { [v[sel], v[i]] = [v[i], v[sel]]; sel = null; } dib(); if (sel === null && v.every((k, j) => k === j)) { fin = true; $('.puzle', el).classList.add('hecha'); setTimeout(() => resuelve(o), 700); } };
  },
  mesa(el, o) {
    const v = [null, null, null, null], P4 = o.gente.map(id => SOSP.find(s => s.id === id)); let sel = 0;
    el.innerHTML = `<div class="asientos">${v.map((_, i) => `<button data-i="${i}"></button>`).join('')}</div><div class="quien">${P4.map(s => `<button data-p="${s.id}">${retrato(s)}<b>${s.n.split(' ')[0]}</b></button>`).join('')}</div><button class="b1" data-ok>Comprobar</button>`;
    const dib = () => { $$('[data-i]', el).forEach((x, i) => { const s = P4.find(q => q.id === v[i]); x.innerHTML = `<b>${i + 1}</b>${s ? retrato(s) : '<i></i>'}`; x.setAttribute('aria-pressed', sel === i); x.setAttribute('aria-label', `Asiento ${i + 1}: ${s ? s.n : 'vacío'}`); }); $$('[data-p]', el).forEach(x => x.classList.toggle('puesto', v.includes(x.dataset.p))); }; dib();
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('ok' in b.dataset) return v.includes(null) ? falla(el, 'Aún quedan asientos vacíos.') : compara(v, o.sol) ? resuelve(o) : falla(el, 'El camarero niega con la cabeza. Alguno no está en su sitio.'); Son.clic();
      if (b.dataset.i) sel = +b.dataset.i; else { const j = v.indexOf(b.dataset.p); if (j >= 0) v[j] = null; v[sel] = b.dataset.p; const h = v.indexOf(null); if (h >= 0) sel = h; } dib(); };
  },
  telegrafo(el, o) {
    el.innerHTML = `<div class="lampara" aria-hidden="true"></div><div class="letras">${o.sol.map((_, i) => `<button data-n="${i}" aria-label="Oír la letra ${i + 1}"><b>${i + 1}</b><span></span></button>`).join('')}</div><h3>Escribe el mensaje</h3><div class="teclado"></div>`;
    const l = $('.lampara', el), luz = si => l.classList.toggle('on', si); let hasta = 0;
    $('.letras', el).onclick = e => { const b = e.target.closest('button'); if (!b || Date.now() < hasta) return; const m = o.morse[o.sol[b.dataset.n]]; hasta = Date.now() + Son.morse(m, luz); $('span', b).innerHTML = rayas(m); };
    secuencia($('.teclado', el), o, o.sol, `<div class="teclitas">${Object.keys(o.morse).map(k => `<button data-v="${k}">${k}</button>`).join('')}</div>`, k => `<em>${k}</em>`, 'Ese no es el mensaje. Comprueba cada letra con el manual.');
  },
  balanza(el, o) {
    const nueva = () => { S.maleta = 1 + Math.floor(Math.random() * 9); guarda(); }; if (!S.maleta) nueva();
    let v = Array(9).fill(0), quedan = 3, abrir = false, historia = [], g = 0, nota = '';
    const lado = l => v.flatMap((x, i) => x === l ? [i + 1] : []);
    const dib = () => {
      const plato = (x, l) => { const n = lado(l); return `<g transform="rotate(${-g} ${x} 60)"><path d="M${x} 60L${x - 90} 190H${x + 90}Z" fill="none" stroke="${C.bronceL}" stroke-width="5"/><path d="M${x - 105} 190H${x + 105}Q${x + 80} 225 ${x} 225Q${x - 80} 225 ${x - 105} 190Z" fill="${C.bronce}"/><text x="${x}" y="178" text-anchor="middle" font-size="44" font-weight="700" font-family="Atkinson,sans-serif" fill="#fff">${n.length > 3 ? n.length + ' mal.' : n.join(' ')}</text></g>`; };
      el.innerHTML = `<div class="dibujo">${svg(`<path d="M350 50L335 285H365Z" fill="${C.bronce2}"/><rect x="250" y="280" width="200" height="24" rx="12" fill="${C.bronce2}"/><g class="brazo" style="transform:rotate(${g}deg);transform-origin:350px 60px"><path d="M130 60H570" stroke="${C.bronce}" stroke-width="14" stroke-linecap="round"/>${plato(130, 1)}${plato(570, 2)}</g><circle cx="350" cy="60" r="18" fill="${C.bronceL}"/>`, '0 -30 700 340')}</div>${historia.length ? `<ul class="lista">${historia.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${nota ? `<p class="aviso" role="status">${nota}</p>` : ''}${abrir ? '<p><b>Toca la maleta que quieres abrir.</b></p>' : ''}<div class="maletas${abrir ? ' abrir' : ''}">${v.map((x, i) => `<button data-i="${i}" class="l${abrir ? 0 : x}"><b>${i + 1}</b><span>${abrir ? 'Abrir' : ['Fuera', 'Izda.', 'Dcha.'][x]}</span></button>`).join('')}</div>${abrir ? (quedan ? '<button class="b2" data-no>Seguir pesando</button>' : '') : `<button class="b1" data-pesa>Pesar (${quedan === 1 ? 'queda 1' : 'quedan ' + quedan})</button><button class="b2" data-abre>Ya sé cuál es</button>`}`;
    }; dib();
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset; nota = '';
      if ('abre' in d) { abrir = true; Son.clic(); } else if ('no' in d) { abrir = false; Son.clic(); }
      else if ('pesa' in d) {
        const a = lado(1), c = lado(2); if (!a.length || a.length !== c.length) { nota = 'Pon el mismo número de maletas en cada plato.'; Son.mal(); }
        else { const r = a.includes(S.maleta) ? 1 : c.includes(S.maleta) ? 2 : 0; g = [0, -9, 9][r]; quedan--; historia.push(`<b>${a.join(', ')} contra ${c.join(', ')}</b>${['Pesan lo mismo.', 'Pesa más la izquierda.', 'Pesa más la derecha.'][r]}`); Son.nota(r ? 330 : 440, .5, 'triangle', .14); if (!quedan) abrir = true; }
      } else if (abrir) {
        if (+d.i + 1 === S.maleta) { delete S.maleta; return resuelve(o); }
        nota = `Solo hay ropa. La que pesaba más era la ${S.maleta}. El tren da un bandazo, las maletas se mezclan y toca empezar otra vez.`; Son.mal(); nueva(); v = Array(9).fill(0); quedan = 3; abrir = false; historia = []; g = 0;
      } else { v[d.i] = (v[d.i] + 1) % 3; g = 0; Son.clic(); }
      dib(); if (nota) $('.aviso', el).scrollIntoView({ block: 'nearest' });
    };
  },
  tubos(el, o) {
    const giro = [...GIROS]; let fin = false;
    const bocas = i => TUBO[PLANTA[i]].map(x => (x + giro[i]) % 4);
    /* El vapor entra por arriba en la primera casilla y sale por abajo en la última */
    const vapor = () => { const ok = new Set(), cola = bocas(0).includes(0) ? [0] : []; while (cola.length) { const i = cola.pop(); if (ok.has(i)) continue; ok.add(i); for (const d of bocas(i)) { const f = (i / 4 | 0) + [-1, 0, 1, 0][d], c = i % 4 + [0, 1, 0, -1][d], j = f * 4 + c; if (f >= 0 && f < 4 && c >= 0 && c < 4 && bocas(j).includes((d + 2) % 4)) cola.push(j); } } return ok; };
    const DIB = { I: 'M50 0V100', L: 'M50 0V50H100' };
    el.innerHTML = `<p class="boca">Caldera ${flecha(180)}</p><div class="tubos">${[...PLANTA].map((t, i) => `<button data-i="${i}" aria-label="Tubo ${i + 1}, girar"><svg viewBox="0 0 100 100" style="transform:rotate(${giro[i] * 90}deg)"><path d="${DIB[t]}" class="f"/><path d="${DIB[t]}" class="d"/></svg></button>`).join('')}</div><p class="boca fin">Silbato ${flecha(180)}</p>`;
    const b = $$('.tubos button', el), dib = () => { const ok = vapor(); b.forEach((x, i) => x.classList.toggle('on', ok.has(i))); return ok.has(15) && bocas(15).includes(2); }; dib();
    el.onclick = e => { const x = e.target.closest('[data-i]'); if (!x || fin) return; const i = +x.dataset.i; Son.clic(); giro[i]++; $('svg', x).style.transform = `rotate(${giro[i] * 90}deg)`; if (dib()) { fin = true; el.classList.add('pita'); [0, .5].forEach(t => { Son.nota(880, .45, 'sine', .12, t); Son.nota(1108, .45, 'sine', .09, t); }); setTimeout(() => resuelve(o), 1100); } };
  }
});
