# Estructura de Computadores

Teoría explicada, simulacros tipo test, preguntas por tema y chuletario. Web estática: se abre con `index.html`, sin instalar nada.

- `data/`: preguntas (`moodle.js` explica el formato; `wuolah-*.js`, `nuevas.js`) y `chuletario.js`.
- `data/teoria-*.js`: la teoría, un fichero por tema. Los dibujos son SVG hechos con las piezas de `data/dibujos.js`.
- `simulacro.js`: cómo se elige y se corrige un simulacro.
- `app.js`, `style.css`: la interfaz.

Tras cambiar preguntas o teoría: `node test.mjs`.
