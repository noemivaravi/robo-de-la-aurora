# Caso abierto

Casos de detectives en español y con letra grande, para jugar en el móvil. Unos son para una persona y otros para dos, cada una con su móvil y con pistas distintas. Funciona sin internet después de instalarlo.

- `js/caso1.js`: El robo de la Aurora, para dos (¡contiene la solución!).
- `js/caso2.js`: El expreso de medianoche, para una persona (¡contiene la solución!).
- `js/app.js`: funcionamiento del juego y retos del primer caso.
- `js/retos.js`: retos de los casos para una persona.
- `js/escenas.js`: dibujos de las pistas y montaje de las escenas.
- `js/lista.js`: versión del juego e imágenes de cada caso.
- `img/`: ilustraciones pintadas con IA.
- `sw.js`: guarda el juego en el móvil y descarga lo nuevo.

## Añadir un caso

1. Crea `js/casoN.js` con el mismo formato que los otros. Si es para una persona lleva `solo: true`.
2. Añade el archivo en `index.html` y en la lista de `sw.js`.
3. Apunta sus imágenes en `js/lista.js` y sube `VERSION`.

Los móviles que ya lo tengan instalado reciben el caso solos la próxima vez que lo abran con internet. Las partidas guardadas no se pierden. Si se retoca una imagen, hay que darle un nombre nuevo.

No hay que compilar nada: es una web estática.
