// Piezas para dibujar los esquemas de la teoría en SVG. Cada parte del computador lleva siempre el mismo color:
// uc = unidad de control, uo = unidad operativa, mem = memoria, es = entrada/salida, gris = lo demás, vacio = hueco.
const txt = (x, y, texto, clase = '') => {
  const lineas = String(texto).split('\n');
  return `<text x="${x}" y="${y - (lineas.length - 1) * 7.5 + 4.5}" class="${clase}">${lineas.map((l, i) =>
    `<tspan x="${x}" dy="${i ? 15 : 0}">${l}</tspan>`).join('')}</text>`;
};
const caja = (x, y, w, h, texto = '', clase = 'gris', letra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="${clase}"/>${texto === '' ? '' : txt(x + w / 2, y + h / 2, texto, letra)}`;
// puntos: [x1, y1, x2, y2, …]; la punta va al final. doble = punta en los dos extremos.
const flecha = (puntos, { doble = false, clase = '' } = {}) => {
  const punta = (x0, y0, x, y) => `<path class="punta ${clase}" d="M0 0L-8 -4.5V4.5Z" transform="translate(${x} ${y}) rotate(${Math.atan2(y - y0, x - x0) * 180 / Math.PI})"/>`;
  return `<polyline class="linea ${clase}" points="${puntos.join(' ')}"/>${punta(...puntos.slice(-4))}${doble ? punta(puntos[2], puntos[3], puntos[0], puntos[1]) : ''}`;
};
const linea = (puntos, clase = '') => `<polyline class="linea ${clase}" points="${puntos.join(' ')}"/>`;
const paso = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" class="paso"/>${txt(x, y, n, 'num-paso')}`;
// descripcion: lo que oye quien no ve el dibujo.
const dibujo = (w, h, descripcion, cuerpo, pie = '') =>
  `<figure><svg viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.3)}px" role="img" aria-label="${descripcion}">${cuerpo}</svg>${pie ? `<figcaption>${pie}</figcaption>` : ''}</figure>`;

// Fila de bits: grupos = [[bits, nombre, clase], …]
const bits = (grupos, descripcion, pie, { x = 6, ancho = 348 } = {}) => {
  const n = grupos.reduce((s, [b]) => s + b.length, 0);
  const lado = Math.min(24, ancho / n);
  let cx = x + (ancho - lado * n) / 2;
  const cuerpo = grupos.map(([b, nombre, clase]) => {
    const inicio = cx;
    const celdas = [...b].map((bit) => { const c = `<rect x="${cx}" y="8" width="${lado}" height="28" class="${clase}"/>${txt(cx + lado / 2, 22, bit, lado < 14 ? 'mono mini' : 'mono')}`; cx += lado; return c; }).join('');
    return `${celdas}${txt((inicio + cx) / 2, 52 + (nombre.split('\n').length - 1) * 7.5, nombre, 'peq')}`;
  }).join('');
  return dibujo(360, 62 + 15 * (Math.max(...grupos.map((g) => g[1].split('\n').length)) - 1), descripcion, cuerpo, pie);
};

// Cronograma: señales = [[nombre, '0011…'], …]; marcas = [[posición, texto], …]
const crono = (senales, descripcion, pie, marcas = []) => {
  const x0 = 92, paso1 = (354 - x0) / Math.max(...senales.map((s) => s[1].length));
  const alto = senales.length * 38 + (marcas.length ? 26 : 8);
  const cuerpo = senales.map(([nombre, v], i) => {
    const y = 10 + i * 38, puntos = [];
    [...v].forEach((b, j) => { const yy = y + (b === '1' ? 0 : 22); puntos.push(x0 + j * paso1, yy, x0 + (j + 1) * paso1, yy); });
    return `${txt(86, y + 11, nombre, 'fin peq')}<polyline class="onda" points="${puntos.join(' ')}"/>`;
  }).join('') + marcas.map(([p, m]) => `<line class="guia" x1="${x0 + p * paso1}" x2="${x0 + p * paso1}" y1="4" y2="${alto - 22}"/>${txt(x0 + p * paso1, alto - 12, m, 'peq')}`).join('');
  return dibujo(360, alto, descripcion, cuerpo, pie);
};

const cuadro = (cabecera, ...filas) => `<div class="tabla"><table><tr>${cabecera.map((c) => `<th>${c}</th>`).join('')}</tr>${
  filas.map((f) => `<tr>${f.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const ejemplo = (titulo, cuerpo) => `<section class="ejemplo"><h3>Ejemplo. ${titulo}</h3>${cuerpo}</section>`;
const intenta = (enunciado, solucion) => `<section class="ejemplo"><h3>Inténtalo tú</h3>${enunciado}<details><summary>Ver la solución</summary>${solucion}</details></section>`;
const idea = (texto) => `<p class="idea">${texto}</p>`;

// Se rellena en teoria-1.js … teoria-6.js: TEORIA[tema] = [{ t: título, h: html, q: [ids de preguntas] }, …]
const TEORIA = {};
