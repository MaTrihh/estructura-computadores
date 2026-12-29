const app = document.getElementById('app');
const porId = Object.fromEntries(PREGUNTAS.map((p) => [p.id, p]));
const MIN_POR_PREGUNTA = 30 / 25; // el ritmo del examen de enero de 2025

/* ---------- Datos guardados en este navegador ---------- */
const leer = (clave, defecto) => {
  try { return JSON.parse(localStorage.getItem(clave)) ?? defecto; } catch { return defecto; }
};
const guardar = (clave, valor) => {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* sin almacenamiento la web funciona igual */ }
};

let examen = leer('ec-examen', null); // { titulo, ids, resp, orden, fin, entregado }; fin = null: sin tiempo
if (examen?.ids.some((id) => !porId[id])) examen = null; // guardado con un banco de preguntas anterior
let reloj;
// Orden en que salen las opciones: { id: [2, 0, 3, 1] }. Nuevo en cada visita; un simulacro guarda el suyo.
let orden = {};

/* ---------- Preguntas ---------- */
const ORIGENES = { m: 'Moodle', w: 'Wuolah', n: 'Inventada' };
const origen = (p) => ORIGENES[p.id[0]];
const cita = (p) => {
  const [prefijo, num] = p.id.split('-');
  return p.id[0] === 'w' ? `${EXAMENES[prefijo]}, nº ${num}` : `Moodle, tema ${p.t}, nº ${num}`;
};

function explicacion(p) {
  const letra = (i) => 'ABCD'[orden[p.id].indexOf(i)];
  const conLetras = (texto) => texto.replace(/\{([A-D])\}/g, (_, l) => letra('ABCD'.indexOf(l)));
  const parecidas = p.g ? PREGUNTAS.filter((x) => x.g === p.g && x !== p && x.id[0] !== 'n') : [];
  return `<div class="explicacion">
    <p><b>Correcta: ${letra(p.r)}.</b> ${conLetras(p.e)}</p>
    ${p.duda ? `<p class="aviso"><b>Respuesta discutible.</b> ${conLetras(p.duda)}</p>` : ''}
    ${p.nota ? `<p class="aviso"><b>Nota.</b> ${conLetras(p.nota)}</p>` : ''}
    ${parecidas.length ? `<p class="parecidas"><b>Muy parecida en:</b> ${parecidas.map(cita).join(' · ')}</p>` : ''}
  </div>`;
}

function tarjeta(p, num, elegida, corregida) {
  // En el test por tema se corrige al elegir: con un nombre por opción, el teclado puede recorrerlas sin contestar.
  const nombre = (i) => (corregida === undefined ? `${p.id}/${i}` : p.id);
  orden[p.id] ??= barajar([0, 1, 2, 3]);
  const opciones = orden[p.id].map((i, sitio) => {
    const clase = !corregida ? '' : i === p.r ? 'bien' : i === elegida ? 'mal' : '';
    const marca = !corregida ? '' : i === p.r ? (i === elegida ? 'Correcta, la tuya' : 'Correcta') : i === elegida ? 'Tu respuesta' : '';
    return `<label class="opcion ${clase}">
      <input type="radio" name="${nombre(i)}" value="${i}" ${i === elegida ? 'checked' : ''} ${corregida ? 'disabled' : ''}>
      <span class="letra" aria-hidden="true">${'ABCD'[sitio]}</span><span>${p.o[i]}</span>
      ${marca ? `<span class="marca-op">${marca}</span>` : ''}</label>`;
  }).join('');
  return `<fieldset class="pregunta" id="p-${p.id}" tabindex="-1">
    <legend><span class="num">${num}</span> ${p.q}</legend>
    <p class="origen"><span class="insignia ${p.id[0]}">${origen(p)}</span>${p.id[0] === 'n' ? `Tema ${p.t}` : p.id[0] === 'w' ? `${cita(p)} · tema ${p.t}` : `Tema ${p.t}, nº ${p.id.split('-')[1]}`}</p>
    ${opciones}
    ${corregida ? explicacion(p) : ''}
  </fieldset>`;
}

const pestanasTema = (ruta, actual) => `<nav class="pestanas" aria-label="Temas">${Object.keys(TEMAS).map((t) =>
  `<a href="#/${ruta}/${t}" ${t === actual ? 'aria-current="page"' : ''}>Tema ${t}</a>`).join('')}</nav>`;

/* ---------- Páginas ---------- */
function inicio() {
  const cuenta = (letra) => PREGUNTAS.filter((p) => p.id[0] === letra).length;
  app.innerHTML = `
    <h1>Prepara el test de Estructura de Computadores</h1>
    <p class="entrada">${PREGUNTAS.length} preguntas contestadas y explicadas de los seis temas.</p>
    <div class="accesos">
      <a href="#/teoria/1"><b>Aprender la teoría</b><span>Empieza aquí si partes de cero: cada tema explicado paso a paso, con dibujos y ejemplos.</span></a>
      <a href="#/simulacro"><b>Hacer un simulacro</b><span>25 o 30 preguntas o un examen de otro año, con tiempo o sin él.</span></a>
      <a href="#/test/1"><b>Practicar por tema</b><span>Contesta y ve la corrección al momento.</span></a>
      <a href="#/chuletario/1"><b>Repasar el chuletario</b><span>Resumen, tablas y trampas típicas de cada tema.</span></a>
    </div>
    <h2>De dónde sale cada pregunta</h2>
    <dl class="origenes">
      <dt><span class="insignia m">Moodle</span></dt><dd>${cuenta('m')} preguntas de los test de la plataforma. Venían sin contestar; las respuestas son nuestras.</dd>
      <dt><span class="insignia w">Wuolah</span></dt><dd>${cuenta('w')} preguntas de ${Object.keys(EXAMENES).length} exámenes de otros años, revisadas una a una. Si la plantilla estaba mal, lo decimos en la propia pregunta.</dd>
      <dt><span class="insignia n">Inventada</span></dt><dd>${cuenta('n')} preguntas nuevas con el mismo estilo y nivel. No han salido en ningún examen.</dd>
    </dl>
    <h2>Cómo es el examen</h2>
    <ul>
      <li>De 25 a 30 preguntas con cuatro opciones. Alrededor de la mitad sale de Moodle.</li>
      <li>En evaluación continua los fallos no restan: <b>no dejes ninguna en blanco</b>.</li>
      <li>Necesitas un 5 en el test para que cuenten los problemas.</li>
      <li class="ojo">Si vas a <b>Evaluación Única Final</b>, la guía docente dice que las respuestas incorrectas sí penalizan. Confírmalo con el profesor.</li>
    </ul>`;
}

function simulacros() {
  const aMedias = examen && !examen.entregado;
  app.innerHTML = `
    <h1>Simulacros</h1>
    ${aMedias ? `<p class="aviso">Tienes a medias «${examen.titulo}».${examen.fin ? ' El tiempo sigue corriendo.' : ''} <a href="#/examen">Continuar</a></p>` : ''}
    <label class="con-tiempo"><input type="checkbox" id="con-tiempo" checked>
      <span><b>Con tiempo</b><br>30 minutos para 25 preguntas y 36 para 30. Desmárcalo para hacerlo sin prisa.</span></label>
    <h2>Simulacro nuevo</h2>
    <p>Mitad de Moodle y mitad de exámenes anteriores e inventadas, de los seis temas. Salen primero las preguntas que menos has visto.</p>
    <p class="botones">
      <button class="principal" data-nuevo="25">25 preguntas</button>
      <button class="principal" data-nuevo="30">30 preguntas</button>
    </p>
    <h2>Exámenes de otros años</h2>
    <p>Completos y con las preguntas en su orden original. Las respuestas salen mezcladas.</p>
    <ul class="lista-examenes">${Object.entries(EXAMENES).map(([k, nombre]) =>
      `<li><button data-anterior="${k}"><b>${nombre}</b><span>${deExamen(k).length} preguntas</span></button></li>`).join('')}</ul>`;
}

const deExamen = (k) => PREGUNTAS.filter((p) => p.id.startsWith(`${k}-`));

function empezar(titulo, preguntas) {
  examen = {
    titulo, ids: preguntas.map((p) => p.id), resp: {}, entregado: false,
    orden: Object.fromEntries(preguntas.map((p) => [p.id, barajar([0, 1, 2, 3])])),
    fin: document.getElementById('con-tiempo').checked ? Date.now() + preguntas.length * MIN_POR_PREGUNTA * 60000 : null,
  };
  guardar('ec-examen', examen);
  if (location.hash === '#/examen') ruta(); else location.hash = '#/examen';
}

function paginaExamen() {
  if (!examen) { location.replace('#/simulacro'); return; }
  if (!examen.entregado && examen.fin && Date.now() >= examen.fin) entregar();
  const preguntas = examen.ids.map((id) => porId[id]);
  const { entregado, resp } = examen;
  orden = examen.orden ??= {};
  app.innerHTML = `
    <h1>${examen.titulo}</h1>
    ${entregado ? resultado(preguntas) : ''}
    <div class="hoja ${entregado ? '' : 'fija'}">
      ${entregado ? '' : `<div class="estado">${examen.fin ? '<span id="reloj" role="timer"></span>' : ''}<span id="contestadas"></span><button class="principal" id="entregar">Entregar</button></div>`}
      <div class="casillas">${preguntas.map((p, i) => {
        const clase = entregado ? (resp[p.id] === p.r ? 'bien' : resp[p.id] === undefined ? 'blanco' : 'mal') : '';
        const texto = { bien: 'acertada', mal: 'fallada', blanco: 'en blanco' }[clase];
        return `<button class="casilla ${clase}" data-ir="${p.id}" aria-label="Pregunta ${i + 1}${texto ? `, ${texto}` : ''}">${i + 1}</button>`;
      }).join('')}</div>
    </div>
    ${preguntas.map((p, i) => tarjeta(p, i + 1, resp[p.id], entregado)).join('')}
    <p class="botones">${entregado ? '<a class="boton" href="#/simulacro">Hacer otro</a>' : '<button class="principal" id="entregar-fin">Entregar</button>'}</p>`;
  if (entregado) return;
  pintarEstado();
  if (!examen.fin) return;
  pintarReloj();
  reloj = setInterval(pintarReloj, 1000);
}

function pintarReloj() {
  const s = Math.max(0, Math.ceil((examen.fin - Date.now()) / 1000));
  const el = document.getElementById('reloj');
  el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  el.classList.toggle('poco', s <= 300);
  if (s === 0) { entregar(); ruta(); }
}

function pintarEstado() {
  document.getElementById('contestadas').textContent = `${Object.keys(examen.resp).length} de ${examen.ids.length} contestadas`;
  document.querySelectorAll('.casilla').forEach((c) => {
    const hecha = examen.resp[c.dataset.ir] !== undefined;
    c.classList.toggle('hecha', hecha);
    c.setAttribute('aria-label', `Pregunta ${c.textContent}, ${hecha ? 'contestada' : 'sin contestar'}`);
  });
}

function entregar() {
  clearInterval(reloj);
  examen.entregado = true;
  guardar('ec-examen', examen);
  const vistas = leer('ec-vistas', {});
  examen.ids.forEach((id) => { vistas[id] = (vistas[id] || 0) + 1; });
  guardar('ec-vistas', vistas);
}

function resultado(preguntas) {
  const { aciertos, fallos, blancos, nota } = corregir(preguntas, examen.resp);
  const temas = Object.entries(TEMAS).map(([t, nombre]) => {
    const suyas = preguntas.filter((p) => p.t === +t);
    return suyas.length ? `<tr><td>Tema ${t}. ${nombre}</td><td>${corregir(suyas, examen.resp).aciertos} de ${suyas.length}</td><td><a href="#/chuletario/${t}">Repasar</a></td></tr>` : '';
  }).join('');
  return `<section class="resultado">
    <p class="nota ${nota >= 5 ? 'aprobado' : 'suspenso'}">${nota.toLocaleString('es', { maximumFractionDigits: 2 })}<span>sobre 10 · ${nota >= 5 ? 'aprobado' : 'suspenso'}</span></p>
    <p>${aciertos} ${aciertos === 1 ? 'acierto' : 'aciertos'}, ${fallos} ${fallos === 1 ? 'fallo' : 'fallos'} y ${blancos} en blanco.</p>
    <div class="tabla"><table><tr><th>Tema</th><th>Aciertos</th><th></th></tr>${temas}</table></div>
  </section>`;
}

let filtro = 'todas';
function test(t) {
  const nombres = { todas: 'Todas', m: 'Moodle', w: 'Wuolah', n: 'Inventadas' };
  const delTema = PREGUNTAS.filter((p) => p.t === +t);
  const lista = delTema.filter((p) => filtro === 'todas' || p.id[0] === filtro);
  app.innerHTML = `
    <h1>Test del tema ${t}</h1>
    ${pestanasTema('test', t)}
    <p class="entrada">${TEMAS[t]}. <a href="#/teoria/${t}">Teoría</a> · <a href="#/chuletario/${t}">Chuletario</a></p>
    <div class="filtros" role="group" aria-label="Origen de las preguntas">${Object.entries(nombres).map(([k, nombre]) =>
      `<button data-filtro="${k}" aria-pressed="${k === filtro}">${nombre} (${k === 'todas' ? delTema.length : delTema.filter((p) => p.id[0] === k).length})</button>`).join('')}</div>
    <p class="marcador" id="marcador" role="status">Elige una opción y verás la corrección.</p>
    ${lista.map((p, i) => tarjeta(p, i + 1)).join('')}`;
}

function chuletario(t) {
  app.innerHTML = `<h1>Chuletario del tema ${t}</h1>
    ${pestanasTema('chuletario', t)}
    <p class="entrada">${TEMAS[t]}. <a href="#/teoria/${t}">Teoría explicada</a> · <a href="#/test/${t}">Practicar este tema</a></p>
    <article class="chuleta">${CHULETA[t]}</article>`;
}

function teoria(t, ap) {
  const apartados = TEORIA[t];
  const { t: titulo, h, q } = apartados[ap - 1];
  const enlace = (n) => `#/teoria/${t}/${n}`;
  app.innerHTML = `<h1>${titulo}</h1>
    ${pestanasTema('teoria', t)}
    <p class="entrada">${TEMAS[t]}. <a href="#/chuletario/${t}">Chuletario</a> · <a href="#/test/${t}">Test</a></p>
    <details class="indice" ${ap === 1 ? 'open' : ''}><summary>Apartado ${ap} de ${apartados.length} · ver índice</summary>
      <ol>${apartados.map((a, i) => `<li><a href="${enlace(i + 1)}" ${i + 1 === ap ? 'aria-current="page"' : ''}>${a.t}</a></li>`).join('')}</ol></details>
    <article class="teoria">${h}</article>
    ${q.length ? `<h2>Comprueba que lo has entendido</h2>${q.map((id, i) => tarjeta(porId[id], i + 1)).join('')}` : ''}
    <nav class="sigue" aria-label="Apartados">
      ${ap > 1 ? `<a class="boton" href="${enlace(ap - 1)}"><span>Anterior</span>${apartados[ap - 2].t}</a>` : ''}
      ${ap < apartados.length ? `<a class="boton principal" href="${enlace(ap + 1)}"><span>Siguiente</span>${apartados[ap].t}</a>`
        : `<a class="boton principal" href="#/test/${t}"><span>Fin del tema ${t}</span>Hacer su test</a>${TEMAS[+t + 1] ? `<a class="boton" href="#/teoria/${+t + 1}"><span>Tema ${+t + 1}</span>${TEMAS[+t + 1]}</a>` : ''}`}
    </nav>`;
}

/* ---------- Eventos ---------- */
app.addEventListener('change', (ev) => {
  const p = porId[ev.target.name.split('/')[0]];
  if (!p) return;
  const elegida = +ev.target.value;
  if (location.hash === '#/examen') {
    examen.resp[p.id] = elegida;
    guardar('ec-examen', examen);
    pintarEstado();
    return;
  }
  const vieja = document.getElementById(`p-${p.id}`);
  vieja.outerHTML = tarjeta(p, vieja.querySelector('.num').textContent, elegida, true);
  document.getElementById(`p-${p.id}`).focus({ preventScroll: true });
  const marcador = document.getElementById('marcador'); // la teoría no lleva
  if (!marcador) return;
  const hechas = app.querySelectorAll('.explicacion').length;
  const bien = hechas - app.querySelectorAll('.opcion.mal').length;
  marcador.textContent = `Llevas ${bien} de ${hechas} bien.`;
});

app.addEventListener('click', (ev) => {
  const b = ev.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.nuevo) empezar(`Simulacro de ${d.nuevo} preguntas`, armarSimulacro(PREGUNTAS, +d.nuevo, leer('ec-vistas', {})));
  else if (d.anterior) empezar(`Examen de ${EXAMENES[d.anterior].toLowerCase()}`, deExamen(d.anterior));
  else if (d.filtro) { filtro = d.filtro; ruta(); app.querySelector(`[data-filtro="${filtro}"]`).focus(); }
  else if (d.ir) document.getElementById(`p-${d.ir}`).scrollIntoView();
  else if (b.id.startsWith('entregar')) {
    const faltan = examen.ids.length - Object.keys(examen.resp).length;
    if (faltan && !confirm(`Te ${faltan === 1 ? 'queda 1 pregunta' : `quedan ${faltan} preguntas`} sin contestar y los fallos no restan. ¿Entregar igualmente?`)) return;
    entregar();
    ruta();
  }
});

/* ---------- Rutas ---------- */
function ruta() {
  clearInterval(reloj);
  orden = {};
  const [, pagina = '', t, ap = '1'] = location.hash.split('/');
  if (pagina === 'simulacro') simulacros();
  else if (pagina === 'examen') paginaExamen();
  else if (pagina === 'test' && TEMAS[t]) test(t);
  else if (pagina === 'teoria' && TEORIA[t]?.[ap - 1]) teoria(t, +ap);
  else if (pagina === 'chuletario' && TEMAS[t]) chuletario(t);
  else inicio();
  document.querySelectorAll('header nav a').forEach((a) => {
    const activa = a.hash.split('/')[1] === (pagina === 'examen' ? 'simulacro' : pagina);
    if (activa) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const h1 = app.querySelector('h1');
  if (h1) {
    document.title = pagina ? `${h1.textContent} · Estructura de Computadores` : 'Estructura de Computadores';
    h1.tabIndex = -1;
    h1.focus({ preventScroll: true });
  }
  scrollTo(0, 0);
}
addEventListener('hashchange', ruta);
ruta();
