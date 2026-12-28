/* Dibujos del juego. Cada escena es un SVG de 1400 x 1000. */
const C = {
  noche:'#0b2226', noche2:'#123a3d', piedra:'#4a5560', piedra2:'#39434e', piedra3:'#2a323c',
  claro:'#8a97a0', mal:'#5f4a68', malOsc:'#3a2c45', madera:'#6b3f2e', madera2:'#4a2a22', madera3:'#8a5640',
  luz:'#ffd9a0', llama:'#ff9d4d', papel:'#f3efdc', tinta:'#1b2a2c', rojo:'#e2492f', azul:'#2f7fd0',
  verde:'#2f9e5b', amarillo:'#f2c230', bronce:'#b9824a', bronce2:'#7d5230', bronceL:'#e6b679', mar:'#1c5a60'
};
/* Cada caso se apunta en CASOS desde su propio archivo. CASO y SOSP son el caso abierto ahora. */
const CASOS = [];
let CASO, SOSP;
let _n = 0;
const uid = p => p + (++_n);
/* Azar con semilla: el dibujo sale siempre igual */
const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const repite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const grad = (id, a, b, h) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const halo = (x, y, r, c = C.luz, o = .55) => { const i = uid('h'); return `<defs><radialGradient id="${i}"><stop stop-color="${c}" stop-opacity="${o}"/><stop offset=".45" stop-color="${c}" stop-opacity="${o * .35}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${i})"/>`; };
const arco = (x, y, w, h) => `M${x} ${y + h}V${y + w * .85}Q${x} ${y + w * .3} ${x + w / 2} ${y}Q${x + w} ${y + w * .3} ${x + w} ${y + w * .85}V${y + h}Z`;

const FORMAS = {
  sol: c => `<circle r="22" fill="${c}"/>${repite(8, i => `<path d="M-7 -28L0 -48L7 -28Z" fill="${c}" transform="rotate(${i * 45})"/>`)}`,
  luna: c => `<path d="M14 -44A46 46 0 1 0 38 26A38 38 0 1 1 14 -44Z" fill="${c}"/>`,
  pez: c => `<path d="M-46 0Q-14 -34 22 -4L46 -24V24L22 4Q-14 34 -46 0Z" fill="${c}"/><circle cx="-24" cy="-5" r="5" fill="${C.tinta}"/>`,
  ancla: c => `<g fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"><circle cy="-34" r="10"/><path d="M0 -24V42M-22 -10H22M-40 14Q-34 42 0 42Q34 42 40 14"/></g>`,
  estrella: c => `<path d="M0 -46L12 -15L46 -14L19 7L28 40L0 20L-28 40L-19 7L-46 -14L-12 -15Z" fill="${c}"/>`,
  llave: c => `<g fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"><circle cx="-26" r="17"/><path d="M-8 0H44M26 0V18M42 0V22"/></g>`,
  campana: c => `<path d="M-38 28Q-26 18 -26 -8Q-24 -38 0 -38Q24 -38 26 -8Q26 18 38 28Z" fill="${c}"/><circle cy="37" r="9" fill="${c}"/><circle cy="-42" r="6" fill="${c}"/>`,
  hoja: c => `<path d="M-34 38Q-46 -34 38 -42Q42 38 -24 30Z" fill="${c}"/><path d="M-36 42L18 -22" stroke="${C.tinta}" stroke-width="5" fill="none"/>`
};
const forma = (n, x, y, e = 1, c = C.papel) => `<g transform="translate(${x} ${y}) scale(${e})">${FORMAS[n](c)}</g>`;
const icono = (n, c = 'currentColor') => `<svg viewBox="-55 -55 110 110" aria-hidden="true">${FORMAS[n](c)}</svg>`;

const lluvia = (n = 46, sem = 3) => { const r = azar(sem); return `<g class="lluvia" stroke="#c9e6e6" stroke-width="3" stroke-linecap="round" opacity=".32">${repite(n, () => { const x = r() * 1500, y = r() * 1000 - 100; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-9 46"/>`; })}</g>`; };
const svg = (c, vb = '0 0 1400 1000', extra = '') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" ${extra}>${c}</svg>`;

const VIDRIO = [['sol', 7, '#b5472f', '#7c2a26'], ['luna', 3, '#33508f', '#22325f'], ['pez', 5, '#1f7d78', '#13504f'], ['ancla', 2, '#6d4b8c', '#452d5e']];
function vidriera(x, y, e) {
  return `<g transform="translate(${x} ${y}) scale(${e})"><path d="${arco(-16, -20, 632, 1040)}" fill="#1a1f27"/><clipPath id="v${e * 1000 | 0}"><path d="${arco(0, 0, 600, 1000)}"/></clipPath><g clip-path="url(#v${e * 1000 | 0})">${VIDRIO.map(([n, k, a, b], i) => {
    const px = (i % 2) * 300, py = i < 2 ? 0 : 560, h = i < 2 ? 560 : 440, cy = i < 2 ? 385 : 780, cx = px + 150, g = uid('g');
    return `<defs>${grad(g, a, b)}</defs><rect x="${px}" y="${py}" width="300" height="${h}" fill="url(#${g})"/><path d="M${px} ${py + h}L${px + 170} ${py}H${px + 230}L${px + 60} ${py + h}Z" fill="#fff" opacity=".09"/>${forma(n, cx, cy, 1.05, '#fff1cf')}${repite(k, j => { const t = (-90 + j * 360 / k) * Math.PI / 180; return forma('estrella', cx + Math.cos(t) * 108, cy + Math.sin(t) * 108, .42, C.amarillo); })}`;
  }).join('')}<path d="M300 0V1000M0 560H600" stroke="#1a1f27" stroke-width="16"/></g></g>`;
}
function reloj(cx, cy, r, h, m) {
  const p = (a, l) => [cx + Math.sin(a) * l, cy - Math.cos(a) * l], a1 = (h % 12 + m / 60) * Math.PI / 6, a2 = m * Math.PI / 30, [x1, y1] = p(a1, r * .5), [x2, y2] = p(a2, r * .78);
  return `<circle cx="${cx}" cy="${cy + 6}" r="${r * 1.14}" fill="#000" opacity=".3"/><circle cx="${cx}" cy="${cy}" r="${r * 1.13}" fill="${C.madera}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.papel}"/>${repite(60, i => { const a = i * Math.PI / 30, [a1x, a1y] = p(a, r * .97), [bx, by] = p(a, r * (i % 5 ? .92 : .87)); return `<path d="M${a1x} ${a1y}L${bx} ${by}" stroke="${C.tinta}" stroke-width="${r * (i % 5 ? .012 : .035)}"/>`; })}${repite(12, i => { const [tx, ty] = p((i + 1) * Math.PI / 6, r * .7); return `<text x="${tx}" y="${ty + r * .075}" text-anchor="middle" font-size="${r * .21}" font-weight="700" font-family="Atkinson,sans-serif" fill="${C.tinta}">${i + 1}</text>`; })}<path d="M${cx} ${cy}L${x1} ${y1}" stroke="${C.tinta}" stroke-width="${r * .085}" stroke-linecap="round"/><path d="M${cx} ${cy}L${x2} ${y2}" stroke="${C.rojo}" stroke-width="${r * .05}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r * .07}" fill="${C.tinta}"/>`;
}
const RUTAS = {
  Laudes: ['#1c7a45', '4 22', [[0, 5], [0, 4], [0, 3], [1, 3], [1, 2], [1, 1], [2, 1]]],
  Maitines: ['#c8331c', '', [[1, 5], [1, 4], [2, 4], [3, 4], [3, 3], [2, 3], [2, 2]]],
  Vísperas: ['#1f5fae', '30 20', [[4, 5], [4, 4], [4, 3], [4, 2], [3, 2], [3, 1], [4, 1]]]
};
function plano(x, y, e, texto) {
  const P = ([a, b]) => [80 + a * 120, 70 + b * 120];
  return `<g transform="translate(${x} ${y}) scale(${e})"><rect width="640" height="${texto ? 960 : 800}" rx="12" fill="${C.papel}"/><g fill="#d9d6c0">${repite(30, i => { const [a, b] = P([i % 5, i / 5 | 0]); return `<rect x="${a - 46}" y="${b - 46}" width="92" height="92" rx="8"/>`; })}</g>${Object.entries(RUTAS).map(([n, [c, d, r]]) => {
    const [ix, iy] = P(r[0]), [fx, fy] = P(r[6]);
    return `<path d="M${r.map(q => P(q).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${d}"/><circle cx="${ix}" cy="${iy}" r="25" fill="${c}"/><path d="M${fx - 24} ${fy - 24}l48 48m0 -48l-48 48" stroke="${c}" stroke-width="15" stroke-linecap="round"/>`;
  }).join('')}${texto ? Object.entries(RUTAS).map(([n, [c, d]], i) => `<path d="M50 ${775 + i * 66}H210" stroke="${c}" stroke-width="15" stroke-linecap="round" stroke-dasharray="${d}"/><text x="250" y="${790 + i * 66}" font-size="50" font-weight="700" font-family="Atkinson,sans-serif" fill="${C.tinta}">${n}</text>`).join('') : ''}</g>`;
}
/* Pentagrama: 0 = Re grave, 1 = Mi ... */
const zoom = (c, w = 700, h = 460, f = '#173a3e') => svg(`<rect width="${w}" height="${h}" fill="${f}"/>${c}`, `0 0 ${w} ${h}`);
const NOTAS = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do alto'];
const MELODIA = [1, 3, 5, 4, 2, 1];
function pentagrama(notas, w, nombres) {
  const Y = n => 210 - (n - 2) * 20, paso = (w - 110) / notas.length;
  return `<rect width="${w}" height="${nombres ? 330 : 300}" rx="12" fill="${C.papel}"/>${repite(5, i => `<path d="M30 ${Y(2 + i * 2)}H${w - 30}" stroke="${C.tinta}" stroke-width="5"/>`)}${notas.map((n, i) => {
    const x = 90 + paso * (i + .4); return `${n === 0 ? `<path d="M${x - 34} ${Y(0)}h68" stroke="${C.tinta}" stroke-width="5"/>` : ''}<ellipse cx="${x}" cy="${Y(n)}" rx="23" ry="18" transform="rotate(-18 ${x} ${Y(n)})" fill="${C.rojo}"/><path d="M${x + 21} ${Y(n) - 6}V${Y(n) - 92}" stroke="${C.rojo}" stroke-width="6"/>${nombres ? `<text x="${x}" y="312" text-anchor="middle" font-size="38" font-weight="700" font-family="Atkinson,sans-serif" fill="${C.tinta}">${NOTAS[n].replace(' alto', '')}</text>` : ''}`;
  }).join('')}`;
}
const TARROS = { azul: ['Lapislázuli', '#2b62c9', 'Piedra azul molida'], rojo: ['Cinabrio', '#d23a24', 'Mineral rojo'], ama: ['Azafrán', '#f0a81e', 'Hebras de una flor morada'], verde: ['Malaquita', '#2c9a68', 'Piedra verde'], negro: ['Hollín', '#26242b', 'Polvo de chimenea'], blanco: ['Yeso', '#ece9dd', 'Polvo blanco'] };


/* --- Ilustraciones pintadas (carpeta img, 1536 x 1024) --- */
const pinta1 = n => `<image href="img/${n}.webp" width="1536" height="1024"/>`;
/* Trozo de una ilustración: x, y, ancho y alto en píxeles de la imagen */
const recorte = (n, x, y, w, h) => svg(pinta1(n), `${x} ${y} ${w} ${h}`);
/* Trozo que rodea a un objeto de la escena (z va en unidades de 1400 x 1000) */
function detalle(n, z) {
  let x = z[0] * 1.097, y = z[1] * 1.024, w = z[2] * 1.097 + 60, h = z[3] * 1.024 + 60; const cx = x + w / 2 - 30, cy = y + h / 2 - 30;
  if (w / h < 1.35) w = h * 1.35; else h = w / 1.35; if (h > 1024) { h = 1024; w = 1382; }
  x = Math.min(Math.max(0, cx - w / 2), 1536 - w); y = Math.min(Math.max(0, cy - h / 2), 1024 - h);
  return recorte(n, x, y, w, h);
}
const medallon = i => recorte('porton', [624, 720, 817, 910][i] - 48, 598, 96, 96);
const campanaG = i => recorte('luz', [198, 430, 727, 923][i] - 118, [318, 345, 312, 345][i] - 118, 236, 236);
const tarro = k => { const i = ['azul', 'rojo', 'ama', 'verde', 'negro', 'blanco'].indexOf(k); return recorte('scriptorium', [900, 1003, 1105, 1207, 1311, 1412][i] - 50, 535, 100, 145); };
const cara = s => { const i = SOSP.indexOf(s); return `${(i % 3) * 512} ${(i / 3 | 0) * 512}`; };
const retrato = (s, h = 512) => svg(pinta1(CASO.retratos), `${cara(s)} 512 ${h}`);
const luzViva = (x, y, r) => `<g class="vela">${halo(x, y, r, C.llama, .35)}</g>`;
const escena = (n, extra = '') => svg(pinta1(n) + `<g transform="scale(1.0971 1.024)">${extra}</g>`, '0 0 1536 1024', 'preserveAspectRatio="xMidYMid slice"');

const portada = () => escena('portada', `<path class="rayo" d="M1180 0L1130 150L1172 160L1110 330L1210 132L1166 124L1220 0Z" fill="#eafcff"/>${lluvia(50, 9)}`);
const codice = () => escena('final');
const E = {
  porton: s => escena('porton', luzViva(1090, 470, 230) + (s.a1 ? halo(700, 640, 330, C.luz, .95) + `<path d="M697 255H703L707 875H693Z" fill="#fff1cf" opacity=".85"/>` : '') + lluvia()),
  torre: s => escena('torre', luzViva(900, 735, 150) + (s.b1 ? halo(1185, 620, 260, C.luz, .8) + `<path d="M1291 470H1297V835H1289Z" fill="#fff1cf" opacity=".85"/>` : '')),
  sala: s => escena('sala', s.a2 ? halo(700, 745, 190, C.luz, .55) : ''),
  garita: s => escena('garita', s.b2 ? '<rect x="828" y="552" width="146" height="64" rx="8" fill="#071214"/><text x="901" y="600" text-anchor="middle" font-size="46" font-weight="700" font-family="Atkinson,sans-serif" fill="#7dffb0">22:40</text>' : ''),
  scriptorium: s => escena('scriptorium', luzViva(147, 565, 190) + (s.a3 ? '<g stroke="#2b62c9" stroke-width="7" stroke-linecap="round" fill="none"><path d="M505 612L690 616M500 632L695 637M495 652L640 655"/></g>' : '')),
  capilla: s => escena('capilla', luzViva(1190, 710, 220) + (s.b3 ? halo(700, 765, 130, C.luz, .8) : '')),
  cripta: s => escena('cripta', luzViva(437, 850, 130) + luzViva(948, 855, 130) + (s.a4 ? halo(700, 560, 300, C.luz, .8) + '<path d="M698 272H702L704 780H696Z" fill="#fff1cf" opacity=".85"/>' : '')),
  campanario: s => s.b4 ? escena('luz') : escena('campanario', lluvia(40, 17)),
  capitular: () => escena('capitular', luzViva(450, 740, 150) + SOSP.map((p, i) => { const [x, y, g] = FOTOS[i]; return `<g transform="translate(${x} ${y}) rotate(${g})"><svg x="-83" y="-80" width="166" height="160" viewBox="${cara(p)} 512 512" preserveAspectRatio="xMidYMid slice">${pinta1('retratos')}</svg></g>`; }).join(''))
};
/* Centro y giro de cada foto del corcho */
const FOTOS = [[400, 297, -3], [703, 297, 2], [1003, 297, -1], [400, 540, 2], [700, 540, -2], [1000, 540, 3]];
