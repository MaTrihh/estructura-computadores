// Lógica sin interfaz, para poder probarla con node (test.mjs).
const esMoodle = (p) => p.id[0] === 'm';

function barajar(lista) {
  const l = [...lista];
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
}

// Mitad de Moodle y mitad del resto, repartidas entre los temas, sin dos casi iguales
// y empezando por las que menos veces han salido.
function armarSimulacro(preguntas, n, vistas = {}) {
  const grupos = new Set();
  const elegidas = [];
  const coger = (lista, cuantas) => {
    const colas = barajar([1, 2, 3, 4, 5, 6]).map((t) =>
      barajar(lista.filter((p) => p.t === t)).sort((a, b) => (vistas[a.id] || 0) - (vistas[b.id] || 0)));
    const meta = elegidas.length + cuantas;
    for (let antes = -1; elegidas.length < meta && antes !== elegidas.length;) {
      antes = elegidas.length;
      for (const cola of colas) {
        const i = cola.findIndex((p) => !grupos.has(p.g));
        if (i < 0 || elegidas.length === meta) continue;
        const [p] = cola.splice(i, 1);
        elegidas.push(p);
        if (p.g) grupos.add(p.g);
      }
    }
  };
  coger(preguntas.filter(esMoodle), Math.round(n / 2));
  coger(preguntas.filter((p) => !esMoodle(p)), Math.floor(n / 2));
  return barajar(elegidas);
}

// Los fallos no restan: cada acierto vale 10 / número de preguntas.
function corregir(preguntas, respuestas) {
  const aciertos = preguntas.filter((p) => respuestas[p.id] === p.r).length;
  const blancos = preguntas.filter((p) => respuestas[p.id] === undefined).length;
  return { aciertos, blancos, fallos: preguntas.length - aciertos - blancos, nota: (10 * aciertos) / preguntas.length };
}
