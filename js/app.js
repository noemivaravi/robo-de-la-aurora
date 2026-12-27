const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), hoja = $('#hoja');
const CLAVE = 'casos-aurora-1';
const nuevo = () => ({ rol: null, cap: 0, res: {}, cuaderno: [], visto: {}, ayudas: {}, gatos: [], seg: 0, entrado: -1, fin: false });
let S = nuevo(), P = { tam: 1, son: true }, instalar = null, vista = 'portada';
try { S = { ...nuevo(), ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; P = { ...P, ...JSON.parse(localStorage.getItem('casos-ajustes') || '{}') }; } catch {}
const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); localStorage.setItem('casos-ajustes', JSON.stringify(P)); } catch {} };
const TAM = ['Grande', 'Más grande', 'Enorme'];
const ajusta = () => { document.documentElement.dataset.tam = P.tam; Son.on = P.son; };
const cap = () => CASO[S.rol][S.cap], reto = () => cap().obj.find(o => o.reto), otro = () => CASO.roles[S.rol === 'a' ? 'b' : 'a'].n;
const parrafos = t => t.split('\n').map(x => `<p>${x}</p>`).join('');

/* ---------- Pantallas ---------- */
function pinta(html, clase) { hoja.close?.(); app.className = clase; app.innerHTML = html; scrollTo(0, 0); }
function pPortada() {
  vista = 'portada'; const sigue = S.rol && !S.fin;
  pinta(`<div class="fondo">${portada()}</div><div class="cartela"><h1>${CASO.titulo}</h1><p>Un caso para dos detectives y dos móviles.</p>
    ${sigue ? `<button class="b1" data-ir="juego">Continuar como ${CASO.roles[S.rol].n}</button><button class="b2" data-ir="borrar">Empezar de nuevo</button>` : `<button class="b1" data-ir="rol">Empezar</button><button class="b2" data-ir="como">Cómo se juega</button>`}
    ${window.SIN_INSTALAR ? '' : '<button class="b2" data-ir="instalar">Instalar en el móvil</button>'}
    <div class="tam" role="group" aria-label="Tamaño de letra">${TAM.map((t, i) => `<button data-tam="${i}" aria-pressed="${P.tam === i}" aria-label="Letra ${t.toLowerCase()}" style="font-size:${1 + i * .25}rem">A</button>`).join('')}</div></div>`, 'portada');
}
function pRol() {
  vista = 'rol';
  pinta(`<h1>¿Quién eres?</h1><p>Elegid uno cada uno. Cada detective ve lugares y pistas distintos.</p>${['a', 'b'].map(r => `<button class="rol r-${r}" data-rol="${r}">${emblema(r)}<span><b>${CASO.roles[r].n}</b>${CASO.roles[r].d}</span></button>`).join('')}<button class="b2" data-ir="portada">Volver</button>`, 'texto');
}
const emblema = r => r === 'a' ? `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 8L34 28H66L86 8L84 56Q80 92 50 94Q20 92 16 56Z" fill="#ff8a5c"/><path d="M14 8L12 0M86 8L88 0" stroke="#7a2a16" stroke-width="7" stroke-linecap="round"/><path d="M50 94Q80 92 84 56L86 8L66 28H50Z" fill="#d95f36"/><ellipse cx="34" cy="50" rx="10" ry="8" fill="#fff6c9"/><ellipse cx="66" cy="50" rx="10" ry="8" fill="#fff6c9"/><path d="M34 42v16M66 42v16" stroke="#2a120b" stroke-width="5"/><path d="M42 67h16l-8 10z" fill="#2a120b"/><path d="M16 66l18 4M84 66l-18 4M18 80l16 -4M82 80l-16 -4" stroke="#fff6c9" stroke-width="4"/></svg>` : `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 6Q34 16 50 16Q66 16 84 6Q92 40 84 66Q72 96 50 96Q28 96 16 66Q8 40 16 6Z" fill="#4fcbbd"/><path d="M84 6Q92 40 84 66Q72 96 50 96V16Q66 16 84 6Z" fill="#2a9c92"/><circle cx="32" cy="42" r="19" fill="#eafff9"/><circle cx="68" cy="42" r="19" fill="#eafff9"/><circle cx="34" cy="43" r="9" fill="#0b2a2a"/><circle cx="66" cy="43" r="9" fill="#0b2a2a"/><path d="M42 56h16l-8 16z" fill="#ffb648"/><path d="M32 78l8 7l10 -7l10 7l8 -7" stroke="#eafff9" stroke-width="4" fill="none"/></svg>`;
function pComo() {
  pinta(`<h1>Cómo se juega</h1><ol class="pasos"><li>Sentaos juntos, cada uno con su móvil. Uno será Lince y el otro, Búho.</li><li>Arrastra la imagen para mirar alrededor y toca los puntos de luz.</li><li>Contaos en voz alta lo que veis. Lo que a ti te falta lo tiene tu pareja.</li><li>Al resolver tu reto recibes un sello de tres dibujos. Intercambiadlos para pasar de capítulo.</li><li>Al final, acusad juntos al ladrón.</li></ol><p>No vale mirar el móvil del otro. Son cinco capítulos, podéis parar cuando queráis y la partida se guarda sola.</p><button class="b1" data-ir="rol">Empezar</button><button class="b2" data-ir="portada">Volver</button>`, 'texto');
}
function pInstalar() {
  pinta(`<h1>Instalar en el móvil</h1>${instalar ? `<button class="b1" data-ir="instalarya">Instalar ahora</button>` : ''}<h2>En Android, con Chrome</h2><p>Abre el menú de los tres puntos y elige «Instalar aplicación» o «Añadir a pantalla de inicio».</p><h2>En iPhone, con Safari</h2><p>Toca el botón de compartir y elige «Añadir a pantalla de inicio».</p><p>Hacedlo en los dos móviles antes de empezar la partida. Después funciona también sin internet.</p><button class="b2" data-ir="portada">Volver</button>`, 'texto');
}
function pCapitulo() {
  const c = cap(); vista = 'cap';
  pinta(`<div class="mini">${E[c.escena](S.res)}</div><p class="num">Capítulo ${S.cap + 1} de 5</p><h1>${CASO.caps[S.cap].t}</h1>${S.cap ? '' : CASO.intro.map(x => `<p>${x}</p>`).join('')}<p>${c.texto}</p><button class="b1" data-ir="entrar">Entrar</button>`, 'texto r-' + S.rol);
}
function pJuego() {
  if (S.fin) return pFinal(); if (S.entrado < S.cap) return pCapitulo();
  vista = 'juego'; const c = cap(), listo = S.res[reto().id];
  pinta(`<header>${emblema(S.rol)}<h1>${c.lugar}</h1><button id="menu" data-ir="menu" aria-label="Menú"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button></header>
  <div class="visor"><div class="panel"><div class="lienzo">${E[c.escena](S.res)}${c.obj.map(o => { const [x, y, w, h] = o.z; return `<button class="punto${S.visto[S.cap + o.id] ? ' visto' : ''}${o.reto ? ' reto' : ''}${S.res[o.id] ? ' hecho' : ''}" data-obj="${o.id}" aria-label="${o.n}" style="left:${x / 14}%;top:${y / 10}%;width:${w / 14}%;height:${h / 10}%"><i${o.py ? ` style="top:${o.py}%"` : ''}></i></button>`; }).join('')}<button class="gato" data-gato aria-label="Gato" style="left:${c.gato[0] / 14}%;top:${c.gato[1] / 10}%;width:${c.gato[2] / 14}%;height:${c.gato[3] / 10}%"></button></div></div><button class="lado izq" data-mueve="-1" aria-label="Mirar a la izquierda"><svg viewBox="0 0 24 24"><path d="M15 4L7 12L15 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="lado der" data-mueve="1" aria-label="Mirar a la derecha"><svg viewBox="0 0 24 24"><path d="M9 4L17 12L9 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
  <nav><button data-ir="cuaderno">Cuaderno${S.cuaderno.length ? ` <b>${S.cuaderno.length}</b>` : ''}</button>${listo && S.cap < 4 ? `<button class="brilla" data-ir="sello">Sello</button>` : `<button data-ir="ayuda">Ayuda</button>`}</nav>`, 'juego r-' + S.rol);
  const p = $('.panel'), lados = () => { $('.izq').hidden = p.scrollLeft < 8; $('.der').hidden = p.scrollLeft > p.scrollWidth - p.clientWidth - 8; };
  p.scrollLeft = (pos[S.cap] ?? c.x) * (p.scrollWidth - p.clientWidth); p.onscroll = () => { pos[S.cap] = p.scrollLeft / Math.max(1, p.scrollWidth - p.clientWidth); lados(); }; lados();
}
const pos = {};
function pFinal() {
  vista = 'final'; const n = Object.values(S.ayudas).reduce((a, b) => a + b, 0), g = S.gatos.length, m = Math.max(1, Math.round(S.seg / 60));
  pinta(`<div class="mini alta">${codice()}</div><h1>Caso resuelto</h1>${CASO.final.map(x => `<p>${x}</p>`).join('')}<dl><div><dt>Tiempo</dt><dd>${m} min</dd></div><div><dt>Ayudas en este móvil</dt><dd>${n}</dd></div><div><dt>Gatos encontrados</dt><dd>${g} de 5</dd></div></dl><p>${g === 5 ? 'Maitines, el gato del monasterio, te nombra ayudante honorífico.' : 'Maitines, el gato del monasterio, se escondía en todas tus escenas.'}</p><p>¿Otra vez? Cambiad de detective: veréis la otra mitad del monasterio.</p><button class="b1" data-ir="borrar">Jugar con el otro detective</button><button class="b2" data-ir="portada">Volver al inicio</button>`, 'texto');
}

/* ---------- Hoja emergente ---------- */
let leer = '';
function abre(html, t = '') {
  leer = t; hoja.innerHTML = `<div class="cuerpo">${html}</div><div class="pie">${t && 'speechSynthesis' in window ? '<button class="b2" data-voz>Escuchar</button>' : ''}<button class="b1" data-cierra>Cerrar</button></div>`;
  hoja.className = 'r-' + (S.rol || 'a'); if (!hoja.open) hoja.showModal(); hoja.scrollTop = 0; $('.cuerpo').scrollTop = 0;
}
function abreObj(o) {
  S.visto[S.cap + o.id] = 1; guarda(); $(`[data-obj="${o.id}"]`)?.classList.add('visto');
  if (S.res[o.id]) return abrePremio(o, false);
  const t = o.d2 && S.res.b4 ? o.d2 : o.t;
  abre(`<h2>${o.n}</h2>${o.d ? `<div class="dibujo">${o.d()}</div>` : o.reto || o.cita ? '' : `<div class="dibujo">${detalle(lamina(), o.z)}</div>`}<div class="${o.cita ? 'papel' : ''}">${parrafos(t)}</div><div id="w"></div>`, o.n + '. ' + t);
  if (o.w) W[o.w]($('#w'), o);
}
const lamina = () => { const e = cap().escena; return e === 'campanario' && S.res.b4 ? 'luz' : e; };
function abrePremio(o, nuevoP = true) {
  const p = o.premio; if (!p) return;
  abre(`<p class="num">${nuevoP ? 'Prueba nueva' : 'Reto resuelto'}</p><h2>${p.n}</h2>${parrafos(p.t)}<p class="nota">Está apuntada en tu cuaderno. Cuéntasela a ${otro()}.</p>${S.cap < 4 ? '<button class="b1" data-ir="sello">Ver mi sello</button>' : ''}`, p.n + '. ' + p.t);
}
function resuelve(o) {
  Son.bien(); navigator.vibrate?.([60, 40, 120]); S.res[o.id] = 1;
  if (o.w === 'acusar') { S.fin = true; guarda(); Son.lluvia(false); return pFinal(); }
  if (!S.cuaderno.includes(o.id)) S.cuaderno.push(o.id); guarda(); pJuego(); abrePremio(o);
}
function falla(el, msg) { Son.mal(); navigator.vibrate?.(120); let a = $('.aviso', el); if (!a) { a = document.createElement('p'); a.className = 'aviso'; a.setAttribute('role', 'status'); el.append(a); } a.textContent = msg; el.classList.remove('tiembla'); void el.offsetWidth; el.classList.add('tiembla'); a.scrollIntoView({ block: 'nearest' }); }

function hCuaderno() {
  const e = CASO[S.rol].flatMap(c => c.obj).filter(o => S.cuaderno.includes(o.id));
  abre(`<h2>Cuaderno de ${CASO.roles[S.rol].n}</h2>${e.length ? `<ul class="lista">${e.map(o => `<li><b>${o.premio.n}</b>${o.premio.corto}</li>`).join('')}</ul>` : '<p>Aún no hay pruebas. Aparecerán aquí cuando resuelvas tus retos.</p>'}<h3>Con llave esta noche</h3><ul class="gente">${SOSP.map(s => `<li>${retrato(s)}<span><b>${s.n}</b>${s.o}</span></li>`).join('')}</ul>`);
}
function hAyuda() {
  const o = reto(), n = S.ayudas[o.id] || 0;
  abre(`<h2>Ayuda: ${o.n}</h2>${n ? `<ol class="pasos">${o.pistas.slice(0, n).map(x => `<li>${x}</li>`).join('')}</ol>` : '<p>Hay tres pistas. La primera orienta y la tercera da la solución.</p>'}${n < 3 ? `<button class="b1" data-ir="masayuda">${['Ver la primera pista', 'Ver otra pista', 'Ver la solución'][n]}</button>` : ''}`);
}
let puestos = [];
function hSello() {
  puestos = []; const s = CASO.caps[S.cap].sello, mio = s[S.rol], suyo = s[S.rol === 'a' ? 'b' : 'a'];
  abre(`<h2>Tu sello</h2><div class="sello">${mio.map(n => `<span>${icono(n)}<b>${NOM[n]}</b></span>`).join('')}</div><p>Díselo a ${otro()}. Si aún no ha resuelto su reto, ayúdale con lo que ves en tu escena.</p><h3>Sello de ${otro()}</h3><div id="w"><div class="hueco"></div><div class="simbolos">${Object.keys(NOM).map(n => `<button data-s="${n}">${icono(n)}<b>${NOM[n]}</b></button>`).join('')}</div></div>`);
  const w = $('#w'), dib = () => $('.hueco', w).innerHTML = [0, 1, 2].map(i => `<span>${puestos[i] ? icono(puestos[i]) : ''}</span>`).join(''); dib();
  w.onclick = e => { const b = e.target.closest('[data-s]'); if (!b || puestos.length > 2) return; Son.clic(); puestos.push(b.dataset.s); dib(); if (puestos.length === 3) setTimeout(() => { if (puestos.join() === suyo.join()) { Son.bien(); S.cap++; guarda(); pJuego(); } else { puestos = []; dib(); falla(w, `Ese no es el sello de ${otro()}. Volved a leerlo.`); } }, 350); };
}
const NOM = { sol: 'Sol', luna: 'Luna', pez: 'Pez', ancla: 'Ancla', estrella: 'Estrella', llave: 'Llave', campana: 'Campana', hoja: 'Hoja' };
function hMenu() {
  abre(`<h2>Menú</h2><h3>Tamaño de letra</h3><div class="tam" role="group">${TAM.map((t, i) => `<button data-tam="${i}" aria-pressed="${P.tam === i}" aria-label="Letra ${t.toLowerCase()}" style="font-size:${1 + i * .25}rem">A</button>`).join('')}</div><button class="b2" data-ir="sonido">Sonido: ${P.son ? 'activado' : 'apagado'}</button><button class="b2" data-ir="ayuda">Pedir ayuda</button><button class="b2" data-ir="portada">Salir al inicio</button><p class="nota">La partida se guarda sola.</p>`);
}

/* ---------- Mecanismos ---------- */
const flecha = g => `<svg viewBox="0 0 24 24" style="transform:rotate(${g}deg)" aria-hidden="true"><path d="M12 21V4M5 11L12 4L19 11" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const DIR = { U: [0, 'Arriba'], R: [90, 'Derecha'], D: [180, 'Abajo'], L: [270, 'Izquierda'] };
const compara = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
/* Secuencias: se va rellenando y se comprueba sola al llegar al final */
function secuencia(el, o, sol, botones, pinta, msg, alPulsar) {
  let v = []; el.innerHTML = `<div class="hueco n${sol.length}" aria-live="polite"></div>${botones}<button class="b2" data-atras>Borrar</button>`;
  const h = $('.hueco', el), dib = () => h.innerHTML = sol.map((_, i) => `<span>${v[i] === undefined ? '' : pinta(v[i])}</span>`).join(''); dib(); let quieto = false;
  el.onclick = e => { if (quieto) return; if (e.target.closest('[data-atras]')) { v = []; return dib(); } const b = e.target.closest('[data-v]'); if (!b) return; const x = b.dataset.v; alPulsar ? alPulsar(x) : Son.clic(); v.push(x); dib();
    if (v.length === sol.length) { quieto = true; setTimeout(() => { quieto = false; if (compara(v, sol.map(String))) resuelve(o); else { v = []; dib(); falla(el, msg); } }, alPulsar ? 800 : 350); } };
}
const COL = { azul: ['#2f7fd0', 'Azul'], rojo: ['#e2492f', 'Rojo'], verde: ['#2f9e5b', 'Verde'], amarillo: ['#f2c230', 'Amarillo'] };
const W = {
  ruedas(el, o) {
    const v = [0, 0, 0, 0]; el.innerHTML = `<div class="ruedas">${o.dib.map((n, i) => `<div><div role="img" aria-label="${NOM[n]}">${medallon(i)}</div><button data-i="${i}" data-d="1" aria-label="Subir ${NOM[n]}">${flecha(0)}</button><output>0</output><button data-i="${i}" data-d="9" aria-label="Bajar ${NOM[n]}">${flecha(180)}</button></div>`).join('')}</div><button class="b1" data-ok>Abrir</button>`;
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('ok' in b.dataset) return compara(v, o.sol) ? resuelve(o) : falla(el, 'No se abre. Revisad los números.'); Son.clic(); v[b.dataset.i] = (v[b.dataset.i] + +b.dataset.d) % 10; $$('output', el)[b.dataset.i].textContent = v[b.dataset.i]; };
  },
  cuerdas(el, o) { secuencia(el, o, o.sol, `<div class="cuatro">${Object.entries({ azul: 0, rojo: 0, verde: 0, amarillo: 0 }).map(([k]) => `<button data-v="${k}" style="background:${COL[k][0]};color:${k === 'amarillo' || k === 'verde' || k === 'rojo' ? '#101a1a' : '#fff'}">${COL[k][1]}</button>`).join('')}</div>`, k => `<i style="background:${COL[k][0]}"></i>`, 'Las cuerdas vuelven a subir. Ese no es el orden.'); },
  flechas(el, o) { secuencia(el, o, [...o.sol], `<div class="cruz">${Object.entries(DIR).map(([k, [g, n]]) => `<button data-v="${k}" class="d${k}" aria-label="${n}">${flecha(g)}</button>`).join('')}</div>`, k => flecha(DIR[k][0]), 'El candado no cede. Repasad la ronda.'); },
  tarros(el, o) { secuencia(el, o, o.sol, `<div class="frascos">${Object.entries(TARROS).map(([k, [n, c, d]]) => `<button data-v="${k}">${tarro(k)}<span><b>${n}</b>${d}</span></button>`).join('')}</div>`, k => `${tarro(k)}`, 'La hoja sigue en blanco. Esa mezcla no es.'); },
  organo(el, o) { secuencia(el, o, o.sol, `<div class="teclas">${NOTAS.map((n, i) => `<button data-v="${i}">${n}</button>`).join('')}</div>`, k => `<em>${NOTAS[k].replace(' alto', '')}</em>`, 'El cajón no se mueve. Prueba otra vez la melodía.', k => Son.organo(+k)); },
  hora(el, o) {
    let h = 20, m = 0; const dos = n => String(n).padStart(2, '0');
    el.innerHTML = `<div class="hora"><div><button data-h="1" aria-label="Una hora más">${flecha(0)}</button><output>20</output><button data-h="-1" aria-label="Una hora menos">${flecha(180)}</button></div><b>:</b><div><button data-m="5" aria-label="Cinco minutos más">${flecha(0)}</button><output>00</output><button data-m="-5" aria-label="Cinco minutos menos">${flecha(180)}</button></div></div><button class="b1" data-ok>Ver la grabación</button>`;
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('ok' in b.dataset) return h === o.sol[0] && m === o.sol[1] ? resuelve(o) : falla(el, 'A esa hora la sala está tranquila. No es la hora real.'); Son.clic(); if (b.dataset.h) h = (h + +b.dataset.h + 24) % 24; else m = (m + +b.dataset.m + 60) % 60; const [a, c] = $$('output', el); a.textContent = dos(h); c.textContent = dos(m); };
  },
  monjes(el, o) {
    const D = ['N', 'E', 'S', 'O'], NN = ['Norte', 'Este', 'Sur', 'Oeste'], v = [0, 0, 0, 0];
    el.innerHTML = `<ul class="monjes">${o.dib.map((t, i) => `<li><p>«${t}»</p><button data-i="${i}" aria-label="Girar"><span class="aguja">${flecha(0)}</span><b>Norte</b></button></li>`).join('')}</ul><button class="b1" data-ok>Comprobar</button>`;
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('ok' in b.dataset) return compara(v.map(x => D[x % 4]), o.sol) ? resuelve(o) : falla(el, 'El arco no se mueve. Alguno mira hacia donde no debe.'); Son.clic(); const i = b.dataset.i; v[i]++; $('.aguja', b).style.transform = `rotate(${v[i] * 90}deg)`; $('b', b).textContent = NN[v[i] % 4]; };
  },
  luces(el, o) {
    const N = [32, 16, 8, 4, 2, 1], v = N.map(() => 0); el.innerHTML = `<div class="luces">${N.map((n, i) => `<button data-i="${i}" aria-pressed="false" aria-label="Interruptor ${n}"><i></i><b>${n}</b></button>`).join('')}</div><p class="suma">Suma encendida: <output>0</output></p><button class="b1" data-ok>Dar la luz</button>`;
    const s = () => v.reduce((a, x, i) => a + x * N[i], 0);
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('ok' in b.dataset) return s() === o.sol ? resuelve(o) : falla(el, 'Salta una chispa y se apaga. La suma no es esa.'); Son.clic(); const i = b.dataset.i; v[i] ^= 1; b.setAttribute('aria-pressed', !!v[i]); $('output', el).textContent = s(); };
  },
  campanas(el) {
    el.innerHTML = `<div class="cuatro camp">${CAMPANAS.map((n, i) => `<button data-c="${i}">${campanaG(i)}<b>${n}</b></button>`).join('')}</div><p class="eco" role="status">Aún no has tocado ninguna.</p>`;
    el.onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; const i = +b.dataset.c; Son.campana(i); b.classList.remove('dong'); void b.offsetWidth; b.classList.add('dong'); $('.eco', el).textContent = i === 2 ? 'Telma hace «toc». Suena apagada, como si algo la tapara por dentro.' : `${CAMPANAS[i]} hace «dooong». Suena limpia y larga.`; };
  },
  fichas(el) { el.innerHTML = `<ul class="fichas">${SOSP.map(s => `<li><b>${s.n}</b><span>${s.o}</span><span>Usa gafas: <strong>${s.g.toLowerCase()}</strong></span><span>Ha trabajado esta semana: <strong>${s.s.toLowerCase()}</strong></span></li>`).join('')}</ul>`; },
  acusar(el, o) {
    let q = null, c = null; el.innerHTML = `<h3>¿Quién fue?</h3><div class="quien">${SOSP.map(s => `<button data-q="${s.id}" aria-pressed="false">${retrato(s)}<b>${s.n}</b></button>`).join('')}</div><h3>¿En qué campana está?</h3><div class="cuatro">${CAMPANAS.map((n, i) => `<button data-c="${i}" aria-pressed="false">${n}</button>`).join('')}</div><button class="b1" data-ok>Acusar</button>`;
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('ok' in b.dataset) { if (!q || c === null) return falla(el, 'Elegid una persona y una campana.'); if (q !== 'hugo') return falla(el, 'Esa persona no encaja con todas las pruebas. Repasad los dos cuadernos.'); if (c !== 2) return falla(el, 'La persona encaja, pero en esa campana no hay nada.'); return resuelve(o); } Son.clic(); const k = b.dataset.q ? 'q' : 'c'; if (k === 'q') q = b.dataset.q; else c = +b.dataset.c; $$(`[data-${k}]`, el).forEach(x => x.setAttribute('aria-pressed', x === b)); };
  }
};

/* ---------- Acciones ---------- */
const IR = {
  portada: pPortada, rol: pRol, como: pComo, instalar: pInstalar, juego: () => { Son.lluvia(true); pJuego(); }, entrar: () => { S.entrado = S.cap; guarda(); Son.lluvia(true); pJuego(); },
  menu: hMenu, cuaderno: hCuaderno, ayuda: hAyuda, sello: hSello, masayuda: () => { const i = reto().id; S.ayudas[i] = Math.min(3, (S.ayudas[i] || 0) + 1); guarda(); hAyuda(); },
  sonido: () => { P.son = !P.son; ajusta(); guarda(); Son.lluvia(P.son); hMenu(); },
  borrar: () => { if (S.fin) { S = nuevo(); guarda(); return pRol(); } abre('<h2>¿Empezar de nuevo?</h2><p>Se borrará la partida guardada en este móvil.</p><button class="b1" data-ir="borrarya">Sí, empezar de nuevo</button>'); },
  borrarya: () => { S = nuevo(); guarda(); pRol(); }, instalarya: async () => { const i = instalar; instalar = null; await i?.prompt(); pPortada(); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === hoja) hoja.close(); return; } const d = b.dataset;
  if (d.ir) { Son.clic(); IR[d.ir](); }
  else if (d.rol) { S = nuevo(); S.rol = d.rol; guarda(); Son.clic(); pCapitulo(); try { navigator.wakeLock?.request('screen').catch(() => {}); } catch {} }
  else if (d.tam) { P.tam = +d.tam; ajusta(); guarda(); $$('[data-tam]').forEach(x => x.setAttribute('aria-pressed', x.dataset.tam === d.tam)); }
  else if (d.obj) { Son.clic(); abreObj(cap().obj.find(o => o.id === d.obj)); }
  else if (d.mueve) { const p = $('.panel'); p.scrollBy({ left: d.mueve * p.clientWidth * .7, behavior: 'smooth' }); }
  else if ('gato' in d) { const n = S.gatos.includes(S.cap); if (!n) { S.gatos.push(S.cap); guarda(); Son.nota(740, .18, 'triangle', .12); Son.nota(540, .3, 'triangle', .12, .15); } abre(`<h2>${n ? 'Maitines ronronea' : '¡Has encontrado a Maitines!'}</h2><div class="dibujo">${gato()}</div><p>El gato del monasterio lo ha visto todo, pero no piensa declarar. Llevas ${S.gatos.length} de 5.</p>`); }
  else if ('cierra' in d) hoja.close();
  else if ('voz' in d) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(leer); u.lang = 'es-ES'; u.rate = .92; const v = speechSynthesis.getVoices().find(x => x.lang.startsWith('es')); if (v) u.voice = v; speechSynthesis.speak(u); }
});
hoja.addEventListener('close', () => { try { speechSynthesis.cancel(); } catch {} });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; });
setInterval(() => { if (!document.hidden && vista === 'juego' && !S.fin) { S.seg++; if (S.seg % 10 === 0) guarda(); } }, 1000);
document.addEventListener('visibilitychange', () => { guarda(); if (document.hidden) Son.lluvia(false); else if (vista === 'juego') { Son.lluvia(true); try { navigator.wakeLock?.request('screen').catch(() => {}); } catch {} } });
if (!window.SIN_INSTALAR && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
ajusta(); pPortada();
for (const n of ['porton', 'torre', 'sala', 'garita', 'scriptorium', 'capilla', 'cripta', 'campanario', 'luz', 'capitular', 'retratos', 'final']) new Image().src = `img/${n}.webp`;
