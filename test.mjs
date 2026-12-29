// node test.mjs — comprueba el banco de preguntas y el armado de los simulacros.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ficheros = ['data/moodle.js', 'data/wuolah-1.js', 'data/wuolah-2.js', 'data/nuevas.js', 'data/chuletario.js', 'data/dibujos.js',
  ...[1, 2, 3, 4, 5, 6].map((n) => `data/teoria-${n}.js`), 'simulacro.js'];
const codigo = ficheros.map((f) => readFileSync(new URL(f, import.meta.url), 'utf8')).join('\n');
const { PREGUNTAS, EXAMENES, TEMAS, CHULETA, TEORIA, armarSimulacro, corregir } =
  vm.runInThisContext(`(() => {${codigo}\nreturn { PREGUNTAS, EXAMENES, TEMAS, CHULETA, TEORIA, armarSimulacro, corregir };})()`);

assert.equal(new Set(PREGUNTAS.map((p) => p.id)).size, PREGUNTAS.length, 'ids repetidos');
const etiquetas = (html) => {
  const pila = [];
  for (const [todo, cierre, nombre] of html.matchAll(/<(\/?)([a-z]+\d?)[^>]*>/gi)) {
    if (todo.endsWith('/>')) continue;
    if (cierre) assert.equal(pila.pop(), nombre, `etiqueta mal cerrada: ${html.slice(0, 80)}`);
    else pila.push(nombre);
  }
  assert.deepEqual(pila, [], `etiqueta sin cerrar: ${html.slice(0, 80)}`);
};
// En estas, la letra suelta es una variable, un biestable o la preposición «A».
const sinSerOpcion = new Set(['m1-1', 'm4-1', 'w14-3', 'w14-14', 'w16-3', 'w16-19', 'w17-3', 'w18-11', 'w19f-2', 'w19f-19',
  'w19s-2', 'w25-3', 'n1-5', 'n1-13', 'n3-20', 'n5-11']);
for (const p of PREGUNTAS) {
  assert.match(p.id, /^(m[1-6]|n[1-6]|w\d\d[fs]?)-\d+$/);
  assert.ok(TEMAS[p.t], p.id);
  assert.equal(new Set(p.o).size, 4, `${p.id}: opciones`);
  assert.ok(p.r >= 0 && p.r < 4, `${p.id}: respuesta`);
  assert.ok(p.q && p.e, `${p.id}: falta texto`);
  [p.q, p.e, p.duda, p.nota, ...p.o].filter(Boolean).forEach(etiquetas);
  // Las opciones salen mezcladas: nada puede depender de su sitio y las letras van como {A}.
  p.o.forEach((o) => assert.doesNotMatch(o, /anteriores|\b[a-d]\)/, `${p.id}: opción que depende del orden`));
  if (!sinSerOpcion.has(p.id)) [p.e, p.duda, p.nota].filter(Boolean).forEach((s) =>
    assert.doesNotMatch(s, /(?<![{\p{L}\d])[A-D](?![}\p{L}\d])/u, `${p.id}: letra de opción sin llaves`));
}
// La interfaz, con un navegador de mentira: la tarjeta corregida marca la opción buena y nombra las letras que se ven.
const nada = { addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], getElementById: () => nada };
const interfaz = readFileSync(new URL('app.js', import.meta.url), 'utf8');
const tarjeta = vm.runInThisContext(`((document, location, localStorage, addEventListener, scrollTo) => {${codigo}\n${interfaz}\nreturn tarjeta;})`)(
  nada, { hash: '' }, { getItem: () => null, setItem() {} }, () => {}, () => {});
for (const p of PREGUNTAS) {
  const html = tarjeta(p, 1, undefined, true);
  const vistas = [...html.matchAll(/class="opcion (\w*)"[^]*?aria-hidden="true">(.)<\/span><span>([^]*?)<\/span>\s/g)];
  assert.deepEqual(vistas.map((v) => v[2]).join(''), 'ABCD', p.id);
  const letra = (i) => vistas.find((v) => v[3] === p.o[i])[2];
  assert.deepEqual(vistas.filter((v) => v[1] === 'bien').map((v) => v[3]), [p.o[p.r]], `${p.id}: marca mal la correcta`);
  assert.ok(html.includes(`Correcta: ${letra(p.r)}.`), `${p.id}: letra de la correcta`);
  [p.e, p.duda, p.nota].filter(Boolean).forEach((s) =>
    assert.ok(html.includes(s.replace(/\{(.)\}/g, (_, l) => letra('ABCD'.indexOf(l)))), `${p.id}: letras de la explicación`));
}
for (const k of Object.keys(EXAMENES)) {
  assert.equal(PREGUNTAS.filter((p) => p.id.startsWith(`${k}-`)).length, k === 'w25' ? 25 : 30, k);
}
for (const t of Object.keys(TEMAS)) {
  etiquetas(CHULETA[t]);
  assert.ok(TEORIA[t].length, `tema ${t} sin teoría`);
  for (const a of TEORIA[t]) {
    etiquetas(a.h);
    assert.doesNotMatch(a.h, /undefined|NaN|\[object/, a.t);
    a.q.forEach((id) => assert.ok(PREGUNTAS.some((p) => p.id === id), `${a.t}: no existe ${id}`));
  }
}

for (const n of [25, 30]) {
  const vistas = {};
  for (let i = 0; i < 200; i++) {
    const s = armarSimulacro(PREGUNTAS, n, vistas);
    assert.equal(new Set(s).size, n);
    assert.equal(s.filter((p) => p.id[0] === 'm').length, Math.round(n / 2));
    const grupos = s.map((p) => p.g).filter(Boolean);
    assert.equal(new Set(grupos).size, grupos.length, 'dos preguntas casi iguales');
    for (let t = 1; t <= 6; t++) assert.ok(s.filter((p) => p.t === t).length >= 4, `tema ${t} con pocas`);
    s.forEach((p) => { vistas[p.id] = (vistas[p.id] || 0) + 1; });
  }
  assert.equal(PREGUNTAS.filter((p) => !vistas[p.id]).length, 0, 'preguntas que no salen nunca');
}

const [a, b, c, d] = PREGUNTAS;
assert.deepEqual(corregir([a, b, c, d], { [a.id]: a.r, [b.id]: (b.r + 1) % 4, [c.id]: c.r }),
  { aciertos: 2, blancos: 1, fallos: 1, nota: 5 });

const letras = {};
for (const p of PREGUNTAS.filter((x) => x.id[0] === 'n')) letras['ABCD'[p.r]] = (letras['ABCD'[p.r]] || 0) + 1;
console.log(`Todo bien: ${PREGUNTAS.length} preguntas. Correctas de las inventadas:`, letras);
