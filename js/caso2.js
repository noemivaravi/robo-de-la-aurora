/* El expreso de medianoche, para una persona. Todo el texto y las soluciones están aquí. */
{
const SOSP = [
  { id: 'amparo', n: 'Amparo Luna', o: 'Cantante', t: '«Esta noche canto en Puertoalto y ese violín iba a acompañarme».\nLleva guantes blancos hasta el codo. Camina deprisa, sin apoyarse en nada.' },
  { id: 'victor', n: 'Víctor Salas', o: 'Coleccionista', t: '«Habría pagado una fortuna por ese violín. Pero yo compro, no robo».\nLleva guantes blancos y un bastón con puño de plata.' },
  { id: 'olga', n: 'Olga Brandt', o: 'Médica', t: '«Cuido de la salud del dueño del violín. Ahora duerme, no le molesten».\nLleva guantes blancos y se apoya en un bastón.' },
  { id: 'nicolas', n: 'Nicolás Prat', o: 'Revisor', t: '«Conozco cada tornillo de este tren».\nLleva los guantes blancos del uniforme y una linterna. Recorre los vagones a paso ligero, sin bastón.' },
  { id: 'julia', n: 'Julia Ferrer', o: 'Periodista', t: '«Me torcí el tobillo en el andén, de ahí el bastón».\nTiene las manos manchadas de tinta: «¿Guantes? Con guantes no puedo escribir».' },
  { id: 'ramon', n: 'Ramón Ibarra', o: 'Mago', t: '«Hago desaparecer palomas, no violines».\nLleva guantes blancos y un bastón de mago.' }
];
const MORSE = { A: '.-', C: '-.-.', E: '.', H: '....', I: '..', L: '.-..', N: '-.', O: '---', R: '.-.', S: '...', T: '-', U: '..-' };
const BILLETES = { amparo: 'Puertoalto', victor: 'Puertoalto', olga: 'Puertoalto', nicolas: 'Puertoalto', julia: 'Puertoalto', ramon: 'Valdenieve' };
const nieve = () => `<g class="nieve" fill="#fff" opacity=".7">${(() => { const r = azar(21); return repite(60, () => `<circle cx="${(r() * 1400).toFixed(0)}" cy="${(r() * 1100 - 100).toFixed(0)}" r="${(2 + r() * 4).toFixed(1)}"/>`); })()}</g>`;
const MARCOS = [[516, 222], [697, 222], [879, 222], [516, 411], [697, 411], [879, 411]];
const sepia = c => `<g style="filter:sepia(.75) saturate(.8)">${c}</g>`;

Object.assign(E, {
  'x-cama': s => escena('x-cama', luzViva(818, 410, 190) + (s.x1 ? halo(580, 520, 130, C.luz, .7) : '')),
  'x-restaurante': s => escena('x-restaurante', s.x2 ? halo(700, 620, 330, C.luz, .3) : ''),
  'x-correo': s => escena('x-correo', luzViva(764, 435, s.x3 ? 230 : 140)),
  'x-equipajes': s => escena('x-equipajes', luzViva(1153, 200, 230) + (s.x4 ? halo(205, 430, 230, C.luz, .45) : '')),
  'x-locomotora': s => escena('x-locomotora', luzViva(702, 540, 330) + (s.x5 ? `<g class="vela">${halo(430, 60, 170, '#fff', .5)}${halo(960, 60, 190, '#fff', .5)}</g>` : '')),
  'x-salon': () => escena('x-salon', luzViva(1310, 280, 220) + SOSP.map((p, i) => { const [x, y] = MARCOS[i]; return `<svg x="${x - 59}" y="${y - 63}" width="118" height="126" viewBox="${cara(p)} 512 512" preserveAspectRatio="xMidYMid slice">${pinta1('x-retratos')}</svg>`; }).join(''))
});

CASOS.push({
  id: 'expreso', solo: true, ambiente: 'tren', sosp: SOSP, retratos: 'x-retratos', marco: [260, 60, 1206, 500, 'x-portada'],
  titulo: 'El expreso de medianoche', lema: 'Un caso para resolver a solas.',
  portada: () => escena('x-portada', nieve()), cierre: () => recorte('x-violin', 0, 0, 1536, 1024),
  intro: ['Invierno de 1926. Un tren de lujo cruza la sierra bajo la nieve.', 'A las once de la noche desaparece La Golondrina, un violín único en el mundo.', 'El tren no ha parado desde entonces. Quien lo robó sigue a bordo, y el violín también.'],
  gato: { dib: () => recorte('x-locomotora', 40, 500, 420, 315), n: 'Maitines', t: 'El gato viaja sin billete y se mueve de vagón en vagón antes que tú.', fin: 'Maitines, el gato sin billete, te regala su gorra de jefe de estación.', nofin: 'Maitines, el gato sin billete, se escondía en todos los vagones.' },
  acusacion: { quien: 'olga', donde: 1, sitios: ['Entre el carbón', 'En la nevera', 'En una saca de correo', 'Bajo la litera'], pregunta: '¿Dónde está el violín?', noquien: 'Esa persona no encaja con todas las pruebas. Repasa tu cuaderno.', nodonde: 'La persona encaja, pero ahí no hay ningún violín.' },
  caps: [{ t: 'La foto rota' }, { t: 'Cuatro a la mesa' }, { t: 'Puntos y rayas' }, { t: 'Nueve maletas' }, { t: 'Sin presión' }, { t: 'La acusación' }],
  s: [
    { lugar: 'Coche cama', escena: 'x-cama', x: .3, texto: 'Empiezas por el compartimento de donde se llevaron el violín. Alguien ha roto una foto y ha dejado los trozos.', gato: [15, 735, 180, 250],
      obj: [
        { id: 'x1', reto: 1, n: 'Foto rota', z: [480, 465, 210, 95], t: 'Nueve trozos. Toca uno y después otro para cambiarlos de sitio, hasta recomponer la foto.', w: 'puzle', img: 'x-violin', filtro: sepia,
          pistas: ['Empieza por las esquinas: la lámpara va arriba a la izquierda.', 'El violín cruza la foto de lado a lado: el mástil sube hacia la derecha.', 'Esta es la solución: la fila de arriba empieza por la lámpara, la de abajo acaba en la lupa, y las dos manos quedan a los lados.'],
          premio: { n: 'La foto recompuesta', t: 'La hizo Julia para su periódico, sin saber lo que pasaba: alguien con guantes blancos saca La Golondrina del vagón. No se le ve la cara.', corto: 'El ladrón usa guantes blancos.' } },
        { id: 'x1libro', pista: 1, n: 'Manual de telégrafo', z: [35, 515, 205, 100], t: 'Está abierto por la tabla del código morse. Alguien la ha estado estudiando.', tabla: () => `<ul class="morse">${Object.entries(MORSE).map(([l, m]) => `<li><b>${l}</b><span aria-label="${[...m].map(x => x === '.' ? 'punto' : 'raya').join(' ')}">${rayas(m)}</span></li>`).join('')}</ul>` },
        { id: 'x1nota', pista: 1, n: 'Nota en la puerta', z: [1072, 145, 98, 150], cita: 1, t: 'Para el camarero:\nEsta noche no me pongan sopa. Ayer tragué fuego y me quemé la lengua.\nRamón Ibarra, mago' },
        { id: 'x1abrigo', n: 'Abrigo', z: [1225, 200, 160, 480], t: 'Huele a naftalina. En el bolsillo hay medio bocadillo y ninguna prueba.' },
        { id: 'x1ventana', n: 'Ventana', z: [435, 60, 400, 260], t: 'Nieve, montañas y ni una sola estación. Nadie ha podido bajar del tren.' }
      ] },
    { lugar: 'Coche restaurante', escena: 'x-restaurante', x: .5, texto: 'A las once había cuatro personas cenando en esta mesa. En el revuelo, las tarjetas con sus nombres se han caído.', gato: [1165, 735, 145, 180],
      obj: [
        { id: 'x2', reto: 1, n: 'Tarjetas de la mesa', z: [370, 468, 600, 110], t: 'Coloca a cada persona en su asiento. El 1 es el de la izquierda. Toca un asiento y después una persona.', w: 'mesa', gente: ['amparo', 'victor', 'julia', 'ramon'], sol: ['amparo', 'julia', 'ramon', 'victor'],
          pistas: ['Mira qué plato va en cada asiento, en el cuaderno del camarero, y qué puede comer cada uno, en la pizarra.', 'Solo hay un plato repetido, la trucha: esos dos asientos son de Víctor y Julia. El mago dejó una nota en el coche cama: no quiere sopa.', 'De izquierda a derecha: Amparo, Julia, Ramón y Víctor.'],
          premio: { n: 'La memoria del camarero', t: 'Al ver las tarjetas en su sitio, el camarero se acuerda: «Don Víctor no se levantó ni un momento. Los demás salieron todos antes de las once».', corto: 'Víctor estaba sentado a la hora del robo. No pudo ser.' } },
        { id: 'x2comanda', pista: 1, n: 'Cuaderno del camarero', z: [1230, 385, 165, 90], cita: 1, t: 'Asiento 1: sopa\nAsiento 2: trucha\nAsiento 3: setas\nAsiento 4: trucha' },
        { id: 'x2pizarra', pista: 1, n: 'Pizarra de cocina', z: [1240, 76, 155, 260], cita: 1, t: 'Doña Amparo no puede comer pescado.\nDon Víctor y la señorita Julia han pedido lo mismo.\nLa señorita Julia se sienta entre dos personas.' },
        { id: 'x2nevera', pista: 1, n: 'Nevera', z: [5, 90, 190, 700], t: 'Está cerrada con llave. En la puerta hay un papel: «Esta noche no hay helado. Alguien se ha llevado mi llave. El cocinero».' }
      ] },
    { lugar: 'Coche correo', escena: 'x-correo', x: .4, texto: 'El telégrafo parpadea solo. Repite una y otra vez el último mensaje que se envió desde aquí.', gato: [1165, 375, 180, 105],
      obj: [
        { id: 'x3', reto: 1, n: 'Telégrafo', z: [515, 385, 310, 145], t: 'El mensaje tiene cinco letras. Toca cada número para ver y oír su letra en morse, y después escríbelo.', w: 'telegrafo', sol: [...'HIELO'], morse: MORSE,
          pistas: ['Necesitas la tabla del código morse. Había un manual en el coche cama, y está en tu cuaderno.', 'La primera letra son cuatro puntos: es la H. La segunda son dos puntos: es la I.', 'El mensaje es HIELO.'],
          premio: { n: 'El mensaje', t: 'El mensaje era para alguien que espera en la próxima estación. Una sola palabra, para decirle dónde está escondido el violín: «HIELO».', corto: 'El ladrón escondió el violín donde hay «hielo».' } },
        { id: 'x3lista', pista: 1, n: 'Lista de pasajeros', z: [1200, 125, 115, 245], t: 'Hasta dónde viaja cada uno:', tabla: () => `<ul class="lista">${SOSP.map(s => `<li><b>${s.n}</b>${BILLETES[s.id]}</li>`).join('')}</ul>` },
        { id: 'x3cartas', n: 'Cartas', z: [15, 60, 310, 480], t: 'Cartas de amor, facturas y una postal que dice: «Aquí hace un frío que pela». Nada sospechoso.' },
        { id: 'x3sacas', n: 'Sacas de correo', z: [1060, 560, 330, 350], t: 'Las has palpado una por una. Solo hay papel, y todas siguen precintadas.' }
      ] },
    { lugar: 'Coche de equipajes', escena: 'x-equipajes', x: .5, texto: 'El estuche del violín está aquí, vacío. Y hay nueve maletas idénticas, del mismo peso. Bueno, casi: una esconde algo.', gato: [1240, 650, 150, 250],
      obj: [
        { id: 'x4', reto: 1, n: 'Balanza', z: [530, 260, 320, 280], t: 'Una de las nueve maletas pesa un poco más. Tienes tres pesadas para descubrir cuál es.\nToca una maleta para llevarla al plato izquierdo, otra vez para el derecho y otra para quitarla.', w: 'balanza',
          pistas: ['No las peses de una en una: compara grupos con el mismo número de maletas.', 'Pesa la 1, la 2 y la 3 contra la 4, la 5 y la 6. Si quedan iguales, la maleta está entre la 7, la 8 y la 9. Después compara dos del grupo que pese más.', () => `Esta vez, la que pesa más es la número ${S.maleta}.`],
          premio: { n: 'Un billete escondido', t: 'En el forro de la maleta hay ropa para tapar un violín y un billete de tren. El nombre está arrancado, pero se lee el destino: Puertoalto.', corto: 'El ladrón viaja hasta Puertoalto.' } },
        { id: 'x4estuche', n: 'Estuche vacío', z: [1035, 360, 305, 160], t: 'Terciopelo rojo y la forma del violín. Quien se lo llevó no quería que lo vieran con el estuche.' },
        { id: 'x4huellas', pista: 1, n: 'Huellas blancas', z: [600, 740, 150, 240], t: 'No es nieve, es harina. Quien pasó por aquí venía de la cocina del coche restaurante.' },
        { id: 'x4maletas', n: 'Maletas', z: [85, 165, 240, 520], t: 'Nueve maletas iguales, numeradas del 1 al 9. A simple vista no se distinguen.' }
      ] },
    { lugar: 'Locomotora', escena: 'x-locomotora', x: .5, texto: 'El tren pierde fuerza. Alguien ha girado las tuberías y el maquinista no dirá ni una palabra hasta que se arreglen.', gato: [130, 520, 170, 265],
      obj: [
        { id: 'x5', reto: 1, n: 'Tuberías', z: [430, 30, 570, 300], t: 'Lleva el vapor desde la caldera hasta el silbato. Toca cada tubo para girarlo.', w: 'tubos',
          pistas: ['El vapor entra por arriba a la izquierda y sale por abajo a la derecha. Lo que está encendido ya está conectado.', 'El camino no es recto: baja, vuelve atrás hacia la izquierda y después cruza hasta la derecha.', 'En la primera fila usa los dos primeros tubos; en la segunda vuelve hasta la izquierda; en la tercera cruza hacia la derecha, sube un momento a la segunda y baja por la última columna hasta el silbato.'],
          premio: { n: 'El oído del maquinista', t: 'El silbato suena y el maquinista por fin habla: «A las once oí a alguien venir hasta aquí. Toc, toc, toc. Caminaba con bastón, se lo aseguro».', corto: 'El ladrón camina con bastón.' } },
        { id: 'x5mano', n: 'Manómetro', z: [205, 150, 150, 165], t: 'La aguja está por los suelos. Al silbato no le llega vapor.' },
        { id: 'x5carbon', pista: 1, n: 'Carbón', z: [880, 640, 320, 320], t: 'El fogonero lleva toda la noche dando paladas a este montón. Si hubiera un violín, ya lo habría encontrado.' },
        { id: 'x5palanca', n: 'Palanca roja', z: [1228, 320, 130, 480], t: 'El freno de emergencia. Tiene polvo: nadie ha intentado parar el tren.' }
      ] },
    { lugar: 'Salón', escena: 'x-salon', x: .5, texto: 'El revisor ha reunido a los seis en el salón y ha colgado sus retratos. Escucha a cada uno y fíjate en lo que llevan.', gato: [1065, 570, 155, 140],
      obj: [
        ...SOSP.map((s, i) => ({ id: 'x_' + s.id, pista: 1, n: s.n, z: [MARCOS[i][0] - 78, MARCOS[i][1] - 80, 156, 160], py: 97, t: `${s.o}.\n${s.t}`, d: () => retrato(s, 400) })),
        { id: 'x6', reto: 1, n: 'Hacer la acusación', z: [530, 600, 110, 115], w: 'acusar', t: 'Toca la campanilla cuando sepas quién robó La Golondrina y dónde la escondió.',
          pistas: ['Tienes cuatro pruebas sobre el ladrón. Descarta sospechosos de uno en uno. Los destinos están en la lista de pasajeros.', 'Buscas a alguien con guantes blancos y bastón, que viaje a Puertoalto y no estuviera sentado a la mesa a las once. Y piensa dónde hay hielo en un tren.', 'Fue Olga Brandt, y el violín está en la nevera del coche restaurante.'] }
      ] }
  ],
  final: ['Dentro de la nevera, envuelta en tres mantas, está La Golondrina. No le falta ni una cuerda.', 'La doctora Olga Brandt durmió al dueño del violín, le quitó la llave al cocinero y avisó por telégrafo a su cómplice de Puertoalto. Pensaba en todo menos en el toc, toc de su bastón.', 'El tren silba y sale el sol. Esta noche habrá concierto.']
});
}
