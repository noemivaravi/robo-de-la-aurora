/* El robo de la Aurora, para dos. Todo el texto y las soluciones están aquí. */
const CAMPANAS = ['Marta', 'Lucía', 'Telma', 'Rosa'];
{
const SOSP = [
  { id: 'elvira', n: 'Elvira Sanz', o: 'Restauradora', t: 38, m: 'Zurda', g: 'Sí', s: 'Sí' },
  { id: 'bruno', n: 'Bruno Ochoa', o: 'Vigilante', t: 44, m: 'Zurdo', g: 'No', s: 'Sí' },
  { id: 'tomas', n: 'Tomás Rey', o: 'Organista', t: 41, m: 'Zurdo', g: 'Sí', s: 'No, de vacaciones' },
  { id: 'carmen', n: 'Carmen Lledó', o: 'Directora', t: 41, m: 'Diestra', g: 'Sí', s: 'Sí' },
  { id: 'hugo', n: 'Hugo Paredes', o: 'Electricista', t: 41, m: 'Zurdo', g: 'Sí', s: 'Sí' },
  { id: 'ines', n: 'Inés Vidal', o: 'Guía', t: 41, m: 'Zurda', g: 'No', s: 'Sí' }
];

CASOS.push({
  id: 'aurora', sosp: SOSP, retratos: 'retratos', portada: () => portada(), cierre: () => codice(), marco: [330, 40, 1206, 500, 'portada'],
  lema: 'Un caso para dos detectives y dos móviles.',
  gato: { dib: () => recorte('final', 1150, 680, 386, 290), n: 'Maitines', t: 'El gato del monasterio lo ha visto todo, pero no piensa declarar.', fin: 'Maitines, el gato del monasterio, te nombra ayudante honorífico.', nofin: 'Maitines, el gato del monasterio, se escondía en todas tus escenas.' },
  acusacion: { quien: 'hugo', donde: 2, sitios: CAMPANAS, pregunta: '¿En qué campana está?', noquien: 'Esa persona no encaja con todas las pruebas. Repasad los dos cuadernos.', nodonde: 'La persona encaja, pero en esa campana no hay nada.' },
  titulo: 'El robo de la Aurora',
  intro: ['Monasterio de San Telmo. Noche de tormenta.', 'El Códice de la Aurora, un libro de ochocientos años, ha desaparecido de su vitrina.', 'Las puertas se cerraron tras el robo. El ladrón y el libro siguen dentro.'],
  roles: {
    a: { n: 'Lince', d: 'Entras por el claustro. Verás la sala del códice, el taller y la cripta.' },
    b: { n: 'Búho', d: 'Entras por la torre. Verás la garita, la capilla y el campanario.' }
  },
  caps: [
    { t: 'Dos puertas cerradas', sello: { a: ['luna', 'llave', 'pez'], b: ['campana', 'sol', 'hoja'] } },
    { t: 'La vitrina vacía', sello: { a: ['hoja', 'ancla', 'estrella'], b: ['pez', 'campana', 'luna'] } },
    { t: 'Tinta y música', sello: { a: ['sol', 'campana', 'ancla'], b: ['llave', 'estrella', 'pez'] } },
    { t: 'Abajo y arriba', sello: { a: ['estrella', 'hoja', 'sol'], b: ['luna', 'ancla', 'llave'] } },
    { t: 'La acusación' }
  ],
  a: [
    { lugar: 'Portón del claustro', escena: 'porton', x: .5, texto: 'Llueve a mares. El portón está cerrado y tu pareja ha entrado por el otro lado, por la torre.', gato: [1165, 610, 135, 160],
      obj: [
        { id: 'a1', reto: 1, n: 'Cerradura de medallones', py: 118, z: [505, 560, 390, 150], t: 'Cuatro medallones de bronce y, debajo, cuatro ruedas con números. En este lado no hay ninguna cifra escrita.', w: 'ruedas', sol: [5, 7, 2, 3], dib: ['pez', 'sol', 'ancla', 'luna'],
          pistas: ['Cada medallón vale un número. Pregunta a tu pareja si ve esos mismos dibujos.', 'En la vidriera de la torre, cada dibujo está rodeado de estrellas. Hay que contarlas.', 'El código es 5, 7, 2, 3.'],
          premio: { id: 'gafas', n: 'Un cristal roto', t: 'Al otro lado del portón hay un cristal de gafas graduadas, partido de un pisotón. El ladrón usa gafas.', corto: 'El ladrón usa gafas.' } },
        { id: 'placa', n: 'Placa de los campaneros', z: [215, 425, 195, 240], t: 'El mar despierta el primero.\nLa sangre cierra la noche.\nEl bosque nunca toca a la sangre.', cita: 1 },
        { id: 'farol', n: 'Farol', z: [1030, 370, 120, 190], t: 'El cristal todavía quema. Alguien ha pasado por aquí hace muy poco.' },
        { id: 'gargola', n: 'Gárgola', z: [170, 230, 180, 110], t: 'Escupe agua de lluvia sin parar. Si sabe algo, no puede decirlo con la boca llena.' }
      ] },
    { lugar: 'Sala del códice', escena: 'sala', x: .5, texto: 'Aquí estaba el libro. Hay cristales por el suelo y la vitrina está vacía.', gato: [1175, 705, 150, 150],
      obj: [
        { id: 'a2', reto: 1, n: 'Cajón de la vitrina', z: [550, 680, 300, 130], t: 'Tiene un candado de flechas. En la tapa alguien ha escrito a lápiz: «La ronda de Maitines, seis pasos».', w: 'flechas', sol: 'URRULU',
          pistas: ['Una ronda es un recorrido. Pregunta a tu pareja si tiene un plano.', 'En el plano hay tres rondas. Necesitas la de Maitines, desde el círculo hasta la cruz.', 'Arriba, derecha, derecha, arriba, izquierda, arriba.'],
          premio: { id: 'semana', n: 'Nota de dirección', t: '«El lunes cambiamos el código de la alarma. Solo lo tiene quien trabaja esta semana». Quien robó el códice apagó la alarma con ese código.', corto: 'El ladrón ha trabajado esta semana.' } },
        { id: 'reloj', n: 'Reloj parado', z: [285, 180, 230, 225], t: 'Recibió un golpe durante el robo y dejó de andar en ese mismo instante. Es de noche.', d: () => zoom(reloj(350, 240, 190, 11, 5), 700, 490) },
        { id: 'cartel', n: 'Cartel del códice', z: [975, 295, 140, 200], t: 'Códice de la Aurora, siglo XIII. Sus monjes decían que este libro no se pierde: solo se esconde hasta el amanecer.' },
        { id: 'vitrina', n: 'Vitrina rota', z: [530, 380, 350, 200], t: 'El cojín aún tiene la marca del libro. Los cristales han caído hacia fuera, junto al reloj.' }
      ] },
    { lugar: 'Taller de los copistas', escena: 'scriptorium', x: .7, texto: 'Libros, tinta y olor a limón. Alguien estuvo trabajando aquí esta noche.', gato: [985, 790, 185, 205],
      obj: [
        { id: 'a3', reto: 1, n: 'Mortero y frascos', z: [780, 505, 540, 135], t: 'En la hoja del escritorio hay algo escrito con tinta invisible. Hace falta la mezcla que la despierta: tres ingredientes, en su orden.', w: 'tarros', sol: ['azul', 'ama', 'negro'],
          pistas: ['Falta la receta. Tu pareja tiene un libro de himnos con algo apuntado.', 'La piedra del cielo es azul. La flor más cara que el oro es una especia. Lo último sale de una chimenea.', 'Lapislázuli, azafrán y hollín, en ese orden.'],
          premio: { id: 'bronce', n: 'La tinta despierta', t: '«La Aurora duerme bajo el bronce que no canta». Es la letra del ladrón: así recordaba su escondite.', corto: 'El códice está «bajo el bronce que no canta».' } },
        { id: 'partitura', n: 'Partitura', z: [930, 160, 400, 215], t: 'Una melodía de seis notas. Al pie pone: «Para el órgano de la capilla».', d: () => zoom(`<g transform="translate(35 60)">${pentagrama(MELODIA, 830)}</g>`, 900, 420) },
        { id: 'hoja', n: 'Hoja en blanco', z: [470, 575, 250, 100], t: 'Parece vacía, pero huele a limón. Al trasluz se adivinan unas letras.' },
        { id: 'libros', n: 'Estantería', z: [60, 110, 400, 430], t: 'Trescientos libros y uno del revés: «Cómo hacer un nudo que no se suelte». Lo han leído hace poco.' }
      ] },
    { lugar: 'Cripta', escena: 'cripta', x: .8, texto: 'Bajas las escaleras. Hace frío, y cuatro monjes de piedra vigilan un arco tapiado.', gato: [1260, 825, 135, 145],
      obj: [
        { id: 'a4', reto: 1, n: 'Los cuatro monjes', z: [835, 390, 480, 410], t: 'Las estatuas giran sobre su base. Haz que cada monje mire hacia donde dice su inscripción.', w: 'monjes', sol: ['E', 'N', 'S', 'O'], dib: ['Miro a quien guía los barcos', 'Miro a quien une dos orillas', 'Miro a quien muele el pan', 'Miro a quien da sombra y leña'],
          pistas: ['Aquí abajo no hay ventanas. Tu pareja está en lo más alto y ve los alrededores.', 'Faro, puente, molino y bosque. Pregunta en qué dirección está cada uno.', 'Faro al este, puente al norte, molino al sur y bosque al oeste.'],
          premio: { id: 'caja', n: 'Una caja de herramientas', t: 'Detrás del arco hay una caja roja con cinta aislante y una linterna. El ladrón se escondió aquí y después subió hacia las campanas.', corto: 'El ladrón subió desde la cripta hacia las campanas.' } },
        { id: 'nichos', n: 'Tres lápidas', z: [70, 250, 310, 460], t: 'Abad Martín, el XIV de la casa. Murió en enero.\nPrior Gil, el IX. Murió en agosto.\nHermano Blas, el XXIII. Murió en febrero.' },
        { id: 'charco', n: 'Charco', z: [510, 880, 380, 60], t: 'Agua de lluvia, y aquí no hay goteras. Alguien ha escurrido una capa mojada.' },
        { id: 'arco', n: 'Arco tapiado', z: [585, 260, 230, 430], t: 'Suena hueco. Hay un mecanismo de piedra que lo une a las cuatro estatuas.' }
      ] },
    { lugar: 'Sala capitular', escena: 'capitular', x: .5, texto: 'Seis personas tenían llave esta noche. Tú tienes sus fotos, su talla de bota y la mano que usan. Tu pareja tiene el resto.', gato: [1165, 760, 150, 145],
      obj: [
        ...SOSP.map((s, i) => ({ id: 's_' + s.id, n: s.n, z: [280 + (i % 3) * 320, 190 + (i / 3 | 0) * 256, 200, 236], t: `${s.o}.\nTalla de bota: ${s.t}.\nEs ${s.m.toLowerCase()}.`, py: 2, d: () => retrato(s, 400) })),
        { id: 'a5', reto: 1, n: 'Hacer la acusación', z: [540, 790, 320, 110], w: 'acusar', t: 'Decidid juntos quién robó el códice y en qué campana está. Después, acusad los dos, cada uno en su móvil.',
          pistas: ['Cada uno tiene dos pruebas sobre el ladrón. Juntadlas y descartad sospechosos de uno en uno.', 'Buscáis a alguien con gafas, que trabaje esta semana, use la mano izquierda y calce un 41. El «bronce que no canta» es una campana que suena apagada.', 'Fue Hugo Paredes, y el códice está bajo la campana Telma.'] }
      ] }
  ],
  b: [
    { lugar: 'Base de la torre', escena: 'torre', x: .4, texto: 'La puerta se ha cerrado a tu espalda. Tu pareja está fuera, ante el portón del claustro.', gato: [5, 710, 130, 135],
      obj: [
        { id: 'b1', reto: 1, n: 'Cuerdas de las campanas', z: [580, 480, 380, 180], t: 'Cuatro cuerdas mueven la cerradura de la escalera. Hay que tirar de ellas en el orden correcto.', w: 'cuerdas', sol: ['azul', 'verde', 'amarillo', 'rojo'],
          pistas: ['El orden no está en la torre. Pregunta a tu pareja si hay algo escrito junto al portón.', 'La placa habla de colores: el mar es azul, la sangre es roja y el bosque es verde.', 'Azul, verde, amarillo, rojo.'],
          premio: { id: 'huella', n: 'Una huella de barro', t: 'En el primer escalón hay una huella fresca de bota. Mide lo justo: talla 41.', corto: 'El ladrón calza un 41.' } },
        { id: 'vidriera', n: 'Vidriera', z: [115, 90, 350, 590], t: 'Cuatro dibujos. Alrededor de cada uno brillan unas cuantas estrellas.', d: () => svg(`<rect width="640" height="1050" fill="#241c2c"/>${vidriera(20, 30, 1)}`, '0 0 640 1050') },
        { id: 'botas', n: 'Botas de agua', z: [540, 725, 260, 110], t: 'Dos pares, secos y con telarañas. No los ha usado nadie esta noche.' },
        { id: 'puerta', n: 'Puerta de la escalera', z: [1075, 330, 225, 370], t: 'No tiene ojo de cerradura. Cuatro cables suben desde la puerta hasta las cuerdas.' }
      ] },
    { lugar: 'Garita del vigilante', escena: 'garita', x: .4, texto: 'La silla aún está caliente. Las pantallas funcionan, pero la grabación está bloqueada.', gato: [650, 730, 140, 135],
      obj: [
        { id: 'b2', reto: 1, n: 'Grabadora', z: [800, 515, 285, 145], t: 'Pide la hora exacta del robo para mostrar las imágenes. Tiene que ser la hora real.', w: 'hora', sol: [22, 40],
          pistas: ['Tu pareja está en la sala del robo. Pregunta si hay un reloj.', 'El reloj de la sala no iba en hora. Lee el cuaderno del vigilante.', 'El reloj marca las 23:05 y adelanta 25 minutos. El robo fue a las 22:40.'],
          premio: { id: 'zurdo', n: 'La grabación', t: '22:40. Una figura con capucha rompe la vitrina y saca el libro. Lo hace todo con la mano izquierda.', corto: 'El ladrón usa la mano izquierda.' } },
        { id: 'plano', n: 'Plano de las rondas', z: [80, 130, 330, 420], t: 'Las tres rondas de la noche. Cada una sale del círculo y acaba en la cruz.', d: () => svg(plano(0, 0, 1, 1), '0 0 640 960') },
        { id: 'cuaderno', n: 'Cuaderno del vigilante', z: [505, 580, 285, 90], t: '«El reloj de la sala del códice sigue adelantado 25 minutos. El día que lo arreglen, invito a churros».' },
        { id: 'cafe', n: 'Café', z: [1145, 490, 135, 175], t: 'Recién hecho y sin tocar. El vigilante salió corriendo cuando oyó los cristales.' }
      ] },
    { lugar: 'Capilla', escena: 'capilla', x: .5, texto: 'El órgano ocupa toda la pared. Una tecla se mueve sola, muy despacio, y se para.', gato: [5, 750, 130, 135],
      obj: [
        { id: 'b3', reto: 1, n: 'Órgano', z: [420, 560, 560, 160], t: 'Bajo el teclado hay un cajón sin tirador. Dice: «Solo se abre a quien toque las seis notas».', w: 'organo', sol: MELODIA,
          pistas: ['Necesitas una partitura. Tu pareja está en un taller lleno de papeles.', 'Que te diga si cada nota está sobre una línea o entre dos, contando desde abajo. Compáralo con tu tabla de notas.', 'Re, Fa, La, Sol, Mi, Re.'],
          premio: { id: 'carta', n: 'Una carta sin firma', t: '«Cuando se vaya la luz tendrás diez minutos. Esconde el libro en lo alto y espera. Cobrarás cuando salga de ahí».', corto: 'El apagón estaba planeado y el libro está en lo alto.' } },
        { id: 'tabla', n: 'Tabla de notas', z: [1070, 340, 260, 210], t: 'Dónde se coloca cada nota en el pentagrama.', d: () => zoom(`<g transform="translate(25 45)">${pentagrama([0, 1, 2, 3, 4, 5, 6, 7], 850, 1)}</g>`, 900, 420) },
        { id: 'himnos', n: 'Libro de himnos', z: [95, 440, 270, 155], t: 'Para despertar la tinta dormida:\nprimero, la piedra del cielo;\ndespués, la flor más cara que el oro;\ny al final, lo que el fuego deja en la chimenea.', cita: 1 },
        { id: 'velas', n: 'Velas', z: [1080, 640, 230, 165], t: 'Tres velas de alturas distintas. La más corta lleva ardiendo desde la cena.' }
      ] },
    { lugar: 'Campanario', escena: 'campanario', x: .8, texto: 'Has llegado a lo más alto. No hay luz, el viento empuja y las campanas apenas se ven.', gato: [215, 660, 140, 130],
      obj: [
        { id: 'b4', reto: 1, n: 'Cuadro de luces', z: [1050, 330, 230, 310], t: 'Seis interruptores, cada uno con su número. Una etiqueta dice: «Suma los números de los que murieron en invierno».', w: 'luces', sol: 37,
          pistas: ['Los números están donde descansan los monjes. Tu pareja está en la cripta.', 'Enero y febrero son invierno. Agosto, no. Los números están en romanos: XIV es 14 y XXIII es 23.', '14 más 23 son 37. Enciende el 32, el 4 y el 1.'],
          premio: { id: 'apagon', n: 'Vuelve la luz', t: 'La palanca general estaba bajada a mano. El apagón se provocó desde aquí, por alguien que sabía muy bien qué tocaba.', corto: 'El apagón se provocó a mano desde el campanario.' } },
        { id: 'mesa', n: 'Mesa de orientación', z: [510, 700, 360, 240], t: 'Un círculo de bronce señala lo que se ve desde la torre.', d: () => zoom(`<circle cx="350" cy="350" r="330" fill="${C.bronce2}"/><circle cx="350" cy="350" r="312" fill="${C.bronce}"/><circle cx="350" cy="350" r="118" fill="#6f4a2c"/><path d="M350 250L372 328L450 350L372 372L350 450L328 372L250 350L328 328Z" fill="${C.bronceL}"/><g font-family="Atkinson,sans-serif" font-weight="700" font-size="42" text-anchor="middle" fill="#2a170d"><text x="350" y="88">Norte</text><text x="350" y="645">Sur</text><text x="556" y="432">Este</text><text x="144" y="432">Oeste</text></g><g fill="none" stroke="#2a170d" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="M270 200H430M280 200V150Q350 90 420 150V200M315 200V124M385 200V124"/><path d="M536 380L546 280H568L578 380ZM544 280H570L557 254ZM586 262l36 -14M586 274l36 10"/><path d="M322 588L332 510H368L378 588ZM350 510L306 476M350 510L394 476M350 510L312 550M350 510L388 550"/><path d="M106 380V352M106 262L74 312H92L68 352H144L120 312H138ZM176 380V356M176 292L150 356H202Z"/></g>`, 700, 700, '#173a3e') },
        { id: 'camp0', n: 'Campanas', z: [90, 170, 830, 240], t: 'Son cuatro, pero en la oscuridad no se distinguen. Mejor no tocarlas a ciegas.', d2: 'Ahora se ven bien las cuatro. Cada una tiene un nombre grabado.' },
        { id: 'faro', n: 'Luz a lo lejos', z: [150, 470, 130, 170], t: 'Un faro barre la bahía. Desde aquí se ve todo lo que rodea al monasterio.' }
      ] },
    { lugar: 'Campanario iluminado', escena: 'campanario', x: .2, texto: 'Con luz es otra cosa. Aquí están las campanas y la carpeta de personal. Tu pareja tiene las fotos.', gato: [215, 660, 140, 130],
      obj: [
        { id: 'campanas', n: 'Las cuatro campanas', z: [90, 170, 830, 260], t: 'Toca cada una y escucha.', w: 'campanas' },
        { id: 'carpeta', n: 'Carpeta de personal', z: [1050, 750, 260, 150], t: 'Seis fichas con dos datos: si usa gafas y si ha trabajado esta semana.', w: 'fichas' },
        { id: 'b5', reto: 1, n: 'Hacer la acusación', z: [510, 700, 360, 240], w: 'acusar', t: 'Decidid juntos quién robó el códice y en qué campana está. Después, acusad los dos, cada uno en su móvil.',
          pistas: ['Cada uno tiene dos pruebas sobre el ladrón. Juntadlas y descartad sospechosos de uno en uno.', 'Buscáis a alguien con gafas, que trabaje esta semana, use la mano izquierda y calce un 41. Tu pareja sabe algo de un bronce que no canta.', 'Fue Hugo Paredes, y el códice está bajo la campana Telma.'] }
      ] }
  ],
  final: ['Bajo la campana Telma, envuelto en una manta, está el Códice de la Aurora.', 'Hugo Paredes cortó la luz, apagó la alarma y escondió el libro donde nadie mira: dentro de una campana. Sin quererlo, la dejó muda.', 'La tormenta se aleja. Amanece sobre San Telmo y el libro vuelve a su vitrina.']
});
}
