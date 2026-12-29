{
// Quién usa los buses en cada ciclo: c = CPU, d = DMAC con dato, x = DMAC esperando
const turnos = (y, nombre, s) => txt(5, y + 14, nombre, 'ini peq') + [...s].map((l, i) =>
  caja(102 + i * 28, y, 28, 28, { c: 'CPU', d: 'dato', x: '—' }[l], { c: 'uc', d: 'es', x: 'vacio' }[l], 'mini')).join('');

TEORIA[6] = [
{ t: 'El problema de hablar con el exterior', q: ['n6-16'], h: `
<p>Sin periféricos, un computador sería una caja que calcula cosas que nadie ve. Pero conectarlos no es enchufar un cable, porque son muy distintos de la CPU:</p>
<ul>
<li><b>Van a otra velocidad.</b> Entre dos pulsaciones de tecla, la CPU ejecuta millones de instrucciones.</li>
<li><b>Usan otro ancho</b>, muchas veces un byte cada vez, mientras la CPU mueve palabras de 32 o 64 bits.</li>
<li><b>No todos hacen lo mismo</b>: de un teclado solo se lee, en una impresora solo se escribe y en un disco, las dos cosas.</li>
</ul>
<p>La <b>unidad de E/S</b> se pone en medio para <b>conectar y adaptar</b>.</p>
${dibujo(360, 100, 'La unidad de E/S está entre los buses del computador y los periféricos.', `
  ${caja(5, 25, 90, 46, 'CPU y\nmemoria', 'uc')}${flecha([95, 48, 130, 48], { doble: true })}${caja(130, 25, 95, 46, 'Unidad\nde E/S', 'es')}${flecha([225, 48, 260, 48], { doble: true })}${caja(260, 25, 95, 46, 'Periférico')}${txt(112, 85, 'rápido', 'peq')}${txt(243, 85, 'lento', 'peq')}`)}
<h3>Tres niveles: de «imprime esto» a mover un byte</h3>
<p>Las tres expresiones se parecen y las mezclan a propósito en los tests. Son cajas dentro de cajas:</p>
${dibujo(360, 170, 'La operación de E/S contiene transferencias de bloque, y cada una contiene transferencias elementales.', `
  ${caja(5, 5, 350, 158, '', 'vacio')}${txt(180, 20, 'Operación de E/S: imprimir un documento', 'peq')}
  ${[0, 1].map((b) => `${caja(15 + b * 170, 36, 160, 115, '', 'es')}${txt(95 + b * 170, 52, `Transf. de bloque: hoja ${b + 1}`, 'peq')}${[0, 1, 2].map((d) => caja(24 + b * 170 + d * 48, 72, 44, 40, 'dato', 'mem', 'peq')).join('')}${txt(95 + b * 170, 132, 'transf. elementales', 'peq')}`).join('')}`)}
${cuadro(['Nivel', 'Qué es', 'Quién lo hace'], ['<b>Operación de E/S</b>', 'Uno o varios bloques, más comprobar errores, mirar el estado, convertir códigos…', 'Software'], ['<b>Transferencia de bloque</b>', 'Un conjunto de datos seguidos', 'Software o DMA'], ['<b>Transferencia elemental</b>', '<b>Un solo dato</b> (o una orden). Dura más o menos un ciclo de bus', 'Hardware'])}` },

{ t: 'Puertas de E/S: a quién le hablo', q: ['n6-19'], h: `
<p>Cada periférico se ve desde la CPU como una o varias <b>puertas</b>: registros con una dirección. Suele haber tres tipos: de <b>datos</b>, de <b>estado</b> («¿estás listo?») y de <b>control</b> («ponte en marcha»).</p>
<p>Con <b>p bits</b> de dirección hay <b>2<sup>p</sup></b> puertas posibles: el mapa de E/S. Según lo visto en el tema 3, puede ser común con la memoria (se usan MOVE, LOAD, STORE) o aparte (IN y OUT).</p>
<h3>Reconocer la dirección</h3>
<ul>
<li><b>Centralizada</b>: unos decodificadores comunes activan la señal de cada puerta. Para 64 puertas (6 bits) sirven 9 decodificadores 3×8: uno elige entre los otros ocho.</li>
<li><b>Independiente</b>: cada puerta lleva su propio circuito que reconoce su dirección. Más fácil de ampliar.</li>
</ul>
<h3>Conectar los datos</h3>
${dibujo(360, 195, 'Bus común: la entrada llega al bus a través de un buffer triestado y la salida se guarda en un registro.', `
  ${linea([10, 25, 350, 25], 'gruesa')}${txt(180, 10, 'bus de datos', 'peq')}
  ${caja(30, 70, 120, 40, 'Buffer triestado', 'es', 'peq')}${flecha([90, 70, 90, 27])}${caja(30, 145, 120, 34, 'Teclado')}${flecha([90, 145, 90, 110])}
  ${caja(210, 70, 120, 40, 'Registro', 'es', 'peq')}${flecha([270, 27, 270, 70])}${caja(210, 145, 120, 34, 'Impresora')}${flecha([270, 110, 270, 145])}`, 'Bus común: todos comparten los mismos cables.')}
<ul>
<li><b>¿Por qué un triestado a la entrada?</b> Todos están enchufados a los mismos cables. Si dos hablaran a la vez, se estropearía la señal. El triestado <b>desconecta</b> a quien no tiene el turno (lo deja en «alta impedancia»).</li>
<li><b>¿Por qué un registro a la salida?</b> La CPU pone el dato un instante y sigue. El periférico es lento, así que alguien tiene que <b>sujetarlo</b>.</li>
</ul>
<p>La alternativa es un <b>multiplexor</b> para las entradas y un demultiplexor para las salidas. Cada periférico tiene sus propios cables: muchos cables y difícil de ampliar. El bus común es más lento, pero se amplía sin problema.</p>` },

{ t: 'Ponerse de acuerdo: síncrona y asíncrona', q: ['n6-18'], h: `
<p>¿Cómo sabe la CPU que el periférico ya ha cogido el dato? Hay tres respuestas, de más confiada a más desconfiada.</p>
<h3>1. Síncrona: «ahí va»</h3>
<p>La CPU mantiene el dato un tiempo fijo y supone que ha llegado. Es sencilla, pero <b>no hay constancia de que haya salido bien</b>. Vale si el periférico siempre llega a tiempo.</p>
${crono([['Dato', '0111100000'], ['WR (CPU)', '0011000000']], 'La CPU pone el dato, activa la escritura un tiempo fijo y termina.', 'Solo habla la CPU. Aquí se dibujan las señales activas arriba.')}
<h3>2. Asíncrona: «¿lo tienes?»</h3>
<p>El periférico contesta con una señal de aceptación, <b>ACP</b>. La CPU espera hasta verla. La pega es que, <b>si nadie contesta, se queda esperando para siempre</b>. Si parte de los tiempos siguen siendo fijos, se dice que es <b>sin interbloqueo</b>.</p>
<h3>3. Con interbloqueo o handshaking: como un apretón de manos</h3>
<p>Ninguna señal cambia hasta que la otra ha respondido. Funciona <b>sean cuales sean los tiempos</b> de cada uno.</p>
${crono([['Dato', '0111111110'], ['WR (CPU)', '0011110000'], ['ACP (perif.)', '0000111100']], 'La CPU activa WR, el periférico responde con ACP, la CPU retira WR y el periférico retira ACP.', '1: toma el dato. 2: lo tengo. 3: vale, lo retiro. 4: enterado.', [[2, '1'], [4, '2'], [6, '3'], [8, '4']])}
${idea('«Toma» – «lo tengo» – «lo suelto» – «vale». Así se pasa algo frágil de unas manos a otras sin que se caiga, vayas rápido o despacio.')}` },

{ t: 'E/S programada: que lo haga todo la CPU', q: ['n6-3'], h: `
<p>Es la forma más sencilla: un programa va moviendo los datos uno a uno. Antes de cada dato pregunta si el periférico está listo. Eso se llama <b>encuesta</b>, muestreo o <i>polling</i>.</p>
${dibujo(360, 215, 'Bucle de encuesta: leer el estado; si no está listo, volver a leer; si está listo, transferir un dato; si quedan datos, repetir.', `
  ${caja(110, 8, 140, 32, 'Leer el estado', 'es')}${flecha([180, 40, 180, 60])}${caja(110, 60, 140, 32, '¿Está listo?')}
  ${flecha([110, 76, 70, 76, 70, 24, 110, 24], { clase: 'mal' })}${txt(60, 50, 'no', 'fin negrita')}
  ${flecha([180, 92, 180, 114])}${txt(196, 103, 'sí', 'negrita')}${caja(110, 114, 140, 32, 'Mover un dato', 'mem')}${flecha([180, 146, 180, 168])}${caja(110, 168, 140, 32, '¿Quedan más?')}
  ${flecha([250, 184, 300, 184, 300, 24, 250, 24])}${txt(308, 104, 'sí', 'ini negrita')}`, 'El bucle de la izquierda es tiempo perdido.')}
${ejemplo('Cuánto se pierde', '<p>Una impresora acepta un carácter cada 10 ms y la CPU ejecuta 100 millones de instrucciones por segundo. Entre carácter y carácter podría ejecutar <b>un millón</b> de instrucciones. Con encuesta, se las pasa preguntando «¿ya?».</p>')}
<p>A favor: no necesita nada especial. Sirve si el periférico es muy rápido o si no hay otra cosa que hacer.</p>
<p>De aquí salen las dos mejoras del tema. <b>Interrupciones</b>: dejar de preguntar. <b>DMA</b>: dejar de mover los datos.</p>
${cuadro(['Técnica', '¿Quién espera?', '¿Quién mueve los datos?'], ['Encuesta', 'La CPU', 'La CPU'], ['Interrupciones', 'Nadie: la avisan', 'La CPU'], ['DMA', 'Nadie: la avisan', 'El DMAC'])}` },

{ t: 'Interrupciones: no me llames, ya te aviso', q: ['n6-7', 'n6-8', 'w25-24'], h: `
<p>En lugar de preguntar sin parar, la CPU hace su trabajo y el periférico activa una línea, <b>INT</b>, cuando la necesita.</p>
${dibujo(360, 190, 'El programa se ejecuta hasta que llega INT. Se guarda el estado, se ejecuta la rutina de servicio y se vuelve al punto siguiente.', `
  ${txt(75, 12, 'Programa', 'negrita')}${txt(280, 12, 'Rutina (RSI)', 'negrita')}
  ${['instrucción 1', 'instrucción 2', 'instrucción 3', 'instrucción 4'].map((s, i) => caja(15, 26 + i * 38, 120, 30, s, i === 1 ? 'uc' : 'gris', 'peq')).join('')}
  ${['atender al\nperiférico', 'IRET'].map((s, i) => caja(220, 64 + i * 50, 120, 40, s, 'es', 'peq')).join('')}
  ${flecha([135, 79, 220, 79], { clase: 'uc' })}${txt(178, 62, 'guarda\nPC y SR', 'peq')}${flecha([220, 134, 170, 134, 170, 117, 135, 117], { clase: 'uc' })}${txt(178, 152, 'recupera\nPC y SR', 'peq')}`, 'La petición llegó durante la instrucción 2. Se termina y entonces se atiende.')}
<p>La <b>RSI</b> es la <b>rutina de servicio a la interrupción</b>: un programa normal que ejecuta la CPU. El periférico solo avisa.</p>
<h3>Lo que hace la CPU al aceptar</h3>
<ol>
<li>Termina la instrucción en curso y ve que INT está activa.</li>
<li>Contesta con <b>INTA</b> (interrupción aceptada).</li>
<li>Guarda el registro de estado y el PC, normalmente en la pila.</li>
<li>Pasa al nivel de ejecución máximo (núcleo) y lee el vector, si lo hay.</li>
<li><b>Inhibe</b> las demás interrupciones.</li>
<li>Salta a la RSI.</li>
</ol>
<p>¿Por qué el paso 5? La línea INT sigue activa. Si no se inhibiera, la CPU volvería a aceptar la <b>misma</b> petición una y otra vez, sin llegar a atenderla: un bucle infinito.</p>
<p>Al final, <b>IRET</b> recupera PC y SR. RET no serviría: solo recupera el PC.</p>` },

{ t: '¿Quién ha llamado? Tres formas de conectar', q: ['n6-15', 'm6-3', 'n6-14'], h: `
<p>Hay diez periféricos y suena el timbre. ¿Quién es? ¿Y qué rutina toca?</p>
<h3>1. Línea única</h3>
<p>Todos los periféricos se unen con una puerta OR a un solo cable INT. La CPU solo sabe que «alguien» llama. Salta siempre a la <b>misma dirección fija</b>, y allí un programa pregunta uno por uno (<b>polling</b>). La prioridad es el <b>orden en que pregunta</b>. No permite anidar bien, porque no puede inhibir solo a algunos.</p>
<h3>2. Con línea de aceptación</h3>
<p>Se añade INTA, que pasa de un periférico a otro como un testigo. El primero que la quería, se la queda. La prioridad ya la resuelve el <b>hardware</b>, pero la rutina sigue siendo <b>una sola</b> y tiene que averiguar quién se quedó el testigo.</p>
<h3>3. Vectorizada</h3>
<p>El propio periférico, al recibir INTA, <b>dice adónde hay que saltar</b>. No hace falta preguntar.</p>
${dibujo(360, 225, 'El periférico envía el vector 9 a la CPU. La CPU mira la posición 9 de la tabla, que contiene la dirección 5000h, y salta a la rutina que está ahí.', `
  ${caja(5, 30, 90, 40, 'Teclado', 'es')}${flecha([95, 40, 160, 40], { clase: 'es' })}${txt(127, 28, '1. INT', 'peq')}${flecha([160, 60, 95, 60], { clase: 'uc' })}${txt(127, 74, '2. INTA', 'peq')}
  ${caja(160, 30, 80, 40, 'CPU', 'uc')}${linea([50, 70, 50, 105, 185, 105], 'es')}${flecha([185, 105, 185, 70], { clase: 'es' })}${txt(115, 93, '3. vector: 9', 'peq')}
  ${txt(300, 12, 'Tabla de vectores', 'peq')}${[['8', '4200h'], ['9', '5000h'], ['10', '61A0h']].map(([n, d], i) => `${txt(262, 38 + i * 30, n, 'fin mono peq')}${caja(268, 24 + i * 30, 80, 28, d, i === 1 ? 'mem' : 'gris', 'mono')}`).join('')}
  ${flecha([308, 112, 308, 150])}${txt(300, 131, '4. salta', 'fin peq')}${caja(230, 150, 125, 50, '5000h:\nrutina del teclado', 'mem', 'peq')}`)}
<p>Lo que envía puede ser la dirección <b>absoluta</b>, una parte (<b>relativa</b>) o, lo más habitual, la <b>posición en una tabla</b> donde están las direcciones (relativa indirecta).</p>
<p class="aviso"><b>Tres trampas.</b> El periférico da la <b>información</b> para saltar, no ejecuta la rutina. Que sea vectorizada no significa que se atienda siempre: también se puede inhibir. Y normalmente envía información <b>relativa</b>, no la dirección tal cual.</p>
${ejemplo('La tabla del 8086', '<p>Empieza en la dirección 0 y cada vector ocupa 4 bytes. El vector 9 está en 9 × 4 = 36 = <b>24h</b>.</p>')}` },

{ t: 'No molestar: inhibir interrupciones', q: ['n6-9'], h: `
<p>Hay momentos en que no conviene que te interrumpan. Existen tres mecanismos, del más bruto al más fino, y se usan juntos:</p>
<ul>
<li><b>BGII</b> (biestable general de inhibición): el interruptor general. O todas o ninguna. En el 8086 se maneja con <b>CLI</b> (inhibe) y <b>STI</b> (permite).</li>
<li><b>Registro de máscara</b> (RM): un bit por cada nivel. Silencias los que quieras, como los grupos de WhatsApp.</li>
<li><b>Registro de nivel</b> (RN): un número. Solo pasa quien tenga <b>esa prioridad o más</b>.</li>
</ul>
${dibujo(360, 190, 'Las peticiones INT-1 a INT-3 pasan por la máscara y el nivel, luego por una OR y por BGII, hasta la CPU. La no enmascarable llega directa a la OR.', `
  ${['INT-1', 'INT-2', 'INT-3'].map((n, i) => `${txt(5, 25 + i * 40, n, 'ini peq')}${flecha([48, 25 + i * 40, 75, 25 + i * 40])}${flecha([145, 25 + i * 40, 180, 25 + i * 40])}`).join('')}
  ${caja(75, 8, 70, 114, 'Máscara\ny nivel', 'uc', 'peq')}
  ${txt(5, 155, 'No enmascarable (corte de luz)', 'ini peq')}${flecha([5, 172, 200, 172, 200, 124], { clase: 'mal' })}
  ${caja(180, 8, 40, 114, 'OR')}${flecha([220, 65, 240, 65])}${caja(240, 45, 50, 40, 'BGII', 'uc', 'peq')}${flecha([290, 65, 308, 65])}${caja(308, 45, 47, 40, 'CPU', 'uc', 'peq')}`)}
<p>Una interrupción <b>no enmascarable</b> se salta la máscara y el nivel. Es para emergencias: si se va la luz, quedan milisegundos para salvar algo. En el esquema del temario <b>sí pasa por BGII</b>, y por eso BGII debe estar inhibiendo el menor tiempo posible. En el 8086 real, CLI no la afecta.</p>
<h3>¿Y si están inhibidas cuando llega una petición?</h3>
<p>No se atiende ahora, pero <b>tampoco se pierde</b>: queda pendiente y se atiende cuando se vuelvan a permitir. Por eso en el test fallan tanto «inmediatamente» como «nunca».</p>
<h3>Anidamiento</h3>
<p>Una interrupción más prioritaria puede interrumpir a la rutina de otra menos importante. Los estados se van apilando, como viste en el tema 5. Regla para repartir prioridades: cuanto <b>más urgente</b> sea la respuesta que necesita un dispositivo, más prioridad.</p>` },

{ t: 'Prioridades: varios a la vez', q: ['n6-1', 'n6-2', 'm6-6', 'n6-10', 'n6-17'], h: `
<p>Dos peticiones a la vez y solo puede pasar una. Ocurre con las interrupciones y también con los buses. ¿Quién decide?</p>
<h3>Distribuida: se arreglan entre ellos</h3>
<p>La más típica es la cadena o <b>daisy-chain</b>. La concesión entra por el primero. Si la quería, <b>se la queda</b>; si no, la pasa al siguiente.</p>
${dibujo(360, 150, 'La concesión sale del maestro y pasa por el dispositivo 1, que no la quiere, y llega al 2, que se la queda. El 3 no la recibe.', `
  ${caja(5, 45, 70, 44, 'Maestro', 'uc')}${['1\nno pide', '2\npide', '3\npide'].map((n, i) => caja(110 + i * 88, 45, 65, 44, n, i === 1 ? 'es' : 'gris', 'peq')).join('')}
  ${flecha([75, 67, 110, 67], { clase: 'bien' })}${flecha([175, 67, 198, 67], { clase: 'bien' })}${linea([263, 67, 286, 67], 'puntos')}
  ${txt(150, 28, 'concesión →', 'peq')}${linea([140, 89, 140, 118], '')}${linea([230, 89, 230, 118])}${linea([318, 89, 318, 118])}${flecha([318, 118, 40, 118, 40, 89])}${txt(180, 134, '← petición (una línea para todos)', 'peq')}`, 'El 2 se la queda. El 3 también pedía, pero tendrá que esperar.')}
<p>La prioridad es la <b>posición en la cadena</b>. Es barata y sencilla, pero no muy rápida, y no se puede cambiar sin mover cables. El maestro decide <b>cuándo</b> se concede; <b>quién</b> se la queda lo deciden los dispositivos. Por eso es distribuida.</p>
<p>Otra opción distribuida es la <b>lógica distribuida</b>: no hay maestro. Cada dispositivo pone su número de prioridad en unas líneas comunes, todos comparan y gana el mayor.</p>
<h3>Centralizada: decide un árbitro</h3>
${dibujo(360, 135, 'Un gestor central con una línea de petición y otra de concesión para cada dispositivo.', `
  ${caja(130, 8, 100, 40, 'Gestor', 'uc')}${[0, 1, 2].map((i) => `${caja(20 + i * 120, 90, 80, 34, `Disp. ${i + 1}`, 'es')}${flecha([50 + i * 120, 90, 150 + i * 20, 48])}${flecha([165 + i * 20, 48, 72 + i * 120, 90], { clase: 'bien' })}`).join('')}`, 'Cada uno tiene su propia línea de petición y su propia línea de concesión.')}
<p>El gestor las ve todas y puede aplicar <b>cualquier política</b>: prioridad fija, el que más lleva esperando, al azar… Un ejemplo es el <b>controlador de interrupciones</b> (8259). Ojo: decide cuál pasa, pero <b>no la atiende</b>. Eso lo hace la CPU.</p>
<h3>Híbrida: niveles y cadenas</h3>
<p>El gestor central atiende unos pocos <b>niveles</b> y dentro de cada nivel hay una daisy-chain. Muchos dispositivos con pocas líneas.</p>` },

{ t: 'DMA: que mueva los datos otro', q: ['m6-4', 'm6-2', 'n6-5', 'n6-6', 'n6-12'], h: `
<p>Con interrupciones ya no se espera, pero la CPU aún mueve <b>cada dato</b>. Leer 512 bytes del disco son 512 interrupciones, con sus 512 veces de guardar y recuperar el estado.</p>
<p>El <b>DMAC</b> (controlador de acceso directo a memoria) los lleva él mismo del periférico a la memoria. A la CPU le llega <b>una</b> interrupción, al final.</p>
${idea('En lugar de ir tú al almacén caja por caja, contratas una mudanza. Das las instrucciones, sigues con lo tuyo y te avisan cuando acaban.')}
<h3>1. La CPU le da el encargo</h3>
<p>Siempre hay que <b>programarlo</b>. La CPU escribe en sus registros, como en cualquier puerta de E/S, el <b>bloque de control</b>:</p>
${dibujo(360, 180, 'Registros del DMAC: dirección de memoria, que se incrementa; número de datos, que se decrementa; dirección del periférico; tipo de operación; y dato.', `
  ${caja(5, 5, 350, 170, '', 'vacio')}${txt(180, 18, 'DMAC', 'negrita')}
  ${[['Dirección de memoria', 'mem', '+1 con cada dato'], ['Número de datos', 'mem', '−1 con cada dato'], ['Dirección del periférico', 'es', ''], ['Tipo de operación', 'uc', 'leer o escribir'], ['Dato', 'gris', 'el que está de paso']].map(([n, c, e], i) => `${caja(15, 32 + i * 28, 185, 25, n, c, 'peq')}${txt(210, 45 + i * 28, e, 'ini peq')}`).join('')}`)}
<h3>2. El DMAC pide los buses</h3>
<p>Solo hay un juego de cables. Para usarlos tiene que pedirlos a la CPU, que es la dueña:</p>
${crono([['BUSREQ', '0011111000'], ['BUSACK', '0000111100'], ['Buses DMAC', '0000011000']], 'El DMAC activa BUSREQ, la CPU responde con BUSACK, el DMAC usa los buses y los devuelve.', '1: ¿me los dejas? 2: tuyos. 3: he terminado. 4: los recupero.', [[2, '1'], [4, '2'], [7, '3'], [8, '4']])}
<p>Al concederlos, la CPU se desconecta de los buses (los deja en <b>alta impedancia</b>) y es el DMAC quien los controla. La CPU no espera a terminar la instrucción: basta con que acabe lo que está haciendo en el bus. Puede seguir trabajando por dentro <b>mientras no necesite la memoria</b>.</p>
<h3>3. Avisa al terminar</h3>
<p>Cuando el contador llega a cero, activa <b>INT</b>. (El esquema de 2026-27 añade «o no», según lo que diga el bloque de control.)</p>
<p class="aviso"><b>Lo que más preguntan.</b> Sin que intervenga la CPU, el DMAC hace <b>un solo bloque</b>. Para otro, hay que volver a programarlo.</p>
<h3>Pegas</h3>
<p>Mientras el DMAC tiene los buses, la CPU puede quedarse parada, tardar más en atender interrupciones e incluso no refrescar a tiempo la DRAM. Por eso no conviene que los retenga demasiado.</p>` },

{ t: 'Compartir la memoria: multipuerta, robo de ciclo y modos', q: ['n6-20', 'n6-4', 'n6-25', 'w14-26'], h: `
<h3>¿Una puerta o dos?</h3>
${dibujo(360, 170, 'Memoria multipuerta: CPU y DMAC tienen cada uno su puerta. Robo de ciclo: comparten una sola.', `
  ${txt(85, 12, 'Multipuerta', 'negrita')}${caja(5, 30, 70, 34, 'CPU', 'uc')}${caja(95, 30, 70, 34, 'DMAC', 'es')}${caja(5, 110, 160, 44, 'Memoria', 'mem')}${flecha([40, 64, 40, 110], { doble: true, clase: 'uc' })}${flecha([130, 64, 130, 110], { doble: true, clase: 'es' })}
  ${linea([181, 5, 181, 165], 'puntos')}
  ${txt(275, 12, 'Robo de ciclo', 'negrita')}${caja(195, 30, 70, 34, 'CPU', 'uc')}${caja(285, 30, 70, 34, 'DMAC', 'es')}${caja(195, 110, 160, 44, 'Memoria', 'mem')}${linea([230, 64, 230, 85, 320, 85, 320, 64])}${flecha([275, 85, 275, 110], { doble: true })}`)}
<ul>
<li><b>Memoria multipuerta</b>: la memoria tiene varias entradas. Los dos trabajan <b>a la vez</b>, salvo que quieran el mismo bloque. Rápida y cara.</li>
<li><b>Robo de ciclo</b>: una sola puerta. El DMAC le «roba» ciclos de bus a la CPU. Barato, y lo más usado. Efecto secundario: una misma instrucción tarda más o menos según le roben o no.</li>
</ul>
<h3>¿Cuántos ciclos robo cada vez?</h3>
${dibujo(360, 135, 'Uso de los buses en nueve ciclos. Byte: se alternan CPU y dato. Demanda: varios datos seguidos y, cuando el periférico para, los devuelve. Continuo: los retiene todo el bloque, incluso esperando.', `
  ${turnos(8, 'Byte', 'cdcdcdcdc')}${turnos(48, 'Demanda\n(BURST)', 'cdddccddc')}${turnos(88, 'Continuo\n(BLOCK)', 'cdddxxddc')}${txt(228, 128, 'tiempo →', 'peq')}`, 'El periférico se queda sin datos dos ciclos. En demanda se devuelve el bus; en continuo se retiene sin usarlo.')}
${cuadro(['Modo', 'Devuelve los buses…', 'Efecto'], ['<b>Byte</b>', 'Después de <b>cada dato</b>; nunca coge dos ciclos seguidos', 'Molesta poco a la CPU; más lento'], ['<b>Demanda</b> (BURST)', 'Cuando el periférico <b>deja de estar disponible</b>', 'Equilibrado'], ['<b>Continuo</b> (BLOCK)', 'Al acabar el <b>bloque entero</b>', 'El más rápido; puede dejar parada a la CPU'])}
<p>Fíjate en los nombres en inglés: en el temario, BURST (ráfaga) es <b>demanda</b>, no continuo.</p>` },

{ t: 'Canales: un ayudante con su propio programa', q: ['m6-7', 'm6-1', 'n6-13', 'n6-21', 'n6-22', 'n6-23'], h: `
<p>El DMAC necesita a la CPU para cada bloque. En un gran computador con cientos de periféricos es demasiado. El siguiente paso es un <b>procesador</b> dedicado a la E/S: el <b>canal</b>, también llamado <b>IOP</b> (procesador de E/S) o PPU.</p>
${idea('El DMAC es una mudanza: un encargo, un viaje. El canal es una persona encargada de logística: le dejas una lista de tareas y no vuelve hasta tenerla entera.')}
<h3>El encargo se deja en la memoria</h3>
<p>Al DMAC se le escriben sus registros. Al canal, no: la CPU prepara en <b>memoria principal</b> un bloque con los datos de la operación (<b>DATES</b>) y apunta dónde está en una posición fija que el canal conoce (<b>PCANAL</b>).</p>
${dibujo(360, 215, 'PCANAL apunta a DATES 1, que tiene el bit de encadenamiento a 1 y enlaza con DATES 2, cuyo bit es 0 y termina.', `
  ${caja(5, 15, 80, 34, 'PCANAL', 'uc', 'peq')}${flecha([85, 32, 112, 32])}
  ${[['DATES 1', '1'], ['DATES 2', '0']].map(([n, e], b) => `${txt(166 + b * 135, 10, n, 'negrita')}${['dir. memoria', 'dir. periférico', 'n.º de bytes', 'operación', '¿interrumpir?'].map((c, i) => caja(112 + b * 135, 18 + i * 29, 108, 28, c, 'mem', 'peq')).join('')}${caja(112 + b * 135, 163, 108, 28, `encadenar: ${e}`, e === '1' ? 'es' : 'gris', 'peq')}`).join('')}
  ${flecha([220, 177, 234, 177, 234, 32, 247, 32], { clase: 'es' })}${txt(301, 205, 'fin', 'peq')}`, 'Encadenando bloques se forma un programa de canal.')}
<p>El <b>bit de encadenamiento</b> dice si, al acabar, hay que seguir con otro bloque. Una cadena de bloques es un <b>programa de canal</b>: por eso el canal puede hacer <b>muchos bloques</b> sin la CPU.</p>
${cuadro(['', 'DMAC', 'Canal'], ['¿Es un procesador?', 'No', '<b>Sí</b>, con pocas instrucciones y muy especializadas'], ['Recibe el encargo', 'Por sus puertas de E/S', 'Lo lee de memoria'], ['Sin ayuda de la CPU hace', 'Un bloque', 'Varios encadenados'])}
<h3>Tipos</h3>
<ul>
<li><b>Selector</b> o simple: para periféricos <b>rápidos</b>. Se dedica a uno hasta terminar.</li>
<li><b>Multiplexado</b>: para muchos <b>lentos</b>. Va tomando un byte de cada uno, como quien juega varias partidas de ajedrez a la vez.</li>
<li><b>Multiplexado por bloques</b>: varios rápidos, alternando ráfagas en vez de bytes.</li>
</ul>
<p>Un canal es <b>flotante</b> si puede atender a cualquier periférico, y especializado si está atado a unos concretos.</p>
<p>El caso clásico es el <b>IBM 360/370</b>. La CPU tiene instrucciones como START I/O, HALT I/O o TEST CHANNEL. La posición 72 (<b>CAW</b>) indica dónde empieza el programa de canal, formado por órdenes de 64 bits (<b>CCW</b>), y el resultado queda en la <b>CSW</b>.</p>` },

{ t: 'El papel del sistema operativo', q: ['n6-24'], h: `
<p>Cuando haces un <code>printf</code> no programas un DMAC. Entre tu programa y el hardware hay varias capas:</p>
${dibujo(360, 215, 'Capas: programa, llamada al sistema, sistema operativo, driver, unidad de E/S y periférico.', `
  ${[['Tu programa', 'gris'], ['Sistema operativo', 'uo'], ['Driver', 'uo'], ['Unidad de E/S', 'es'], ['Periférico', 'gris']].map(([n, c], i) => `${caja(80, 6 + i * 42, 150, 30, n, c)}${i ? flecha([155, 36 + (i - 1) * 42, 155, 48 + (i - 1) * 42]) : ''}`).join('')}
  ${txt(245, 42, 'llamada al sistema', 'ini peq')}${linea([10, 126, 350, 126], 'puntos')}${txt(300, 105, 'software', 'peq')}${txt(300, 148, 'hardware', 'peq')}`)}
<ul>
<li><b>Llamada al sistema</b>: tu programa pide «escribe esto» y el S.O. se encarga. Además reparte los periféricos, gestiona colas y directorios y trata los errores.</li>
<li><b>Driver</b> (manejador): el programa que conoce los detalles de <b>un</b> periférico concreto. Si cambias de impresora, cambias el driver, no tus programas.</li>
</ul>
<h3>SPOOL: que nadie espere a la impresora</h3>
<p>Una impresora tarda minutos. Si tres programas quieren imprimir, ¿se quedan bloqueados? No: cada uno escribe su documento en el <b>disco</b>, que es rápido, y sigue. Otro programa va enviando los documentos a la impresora <b>de uno en uno</b>.</p>
${dibujo(360, 130, 'Tres programas dejan sus trabajos en el disco y la impresora los va sacando en orden.', `
  ${['Prog. A', 'Prog. B', 'Prog. C'].map((n, i) => `${caja(5, 8 + i * 40, 75, 30, n, 'gris', 'peq')}${flecha([80, 23 + i * 40, 130, 63])}`).join('')}
  ${caja(130, 36, 100, 54, 'Disco:\ncola C, B, A', 'es', 'peq')}${flecha([230, 63, 265, 63])}${caja(265, 40, 90, 46, 'Impresora', 'gris', 'peq')}`)}
<p>La cola de impresión de tu ordenador es exactamente esto.</p>` },

{ t: 'Todo junto: diseñar la E/S de un sistema', q: [], h: `
<p>Es el ejemplo que cierra el tema y mezcla casi todo lo anterior. Un sistema con el microprocesador <b>Intel 8085</b> y estos componentes:</p>
${cuadro(['Componente', 'Qué es', 'Direcciones'], ['3 × 74LS374', 'Registros: puertas de <b>salida</b>', '3'], ['2 × 74LS244', 'Triestados: puertas de <b>entrada</b>', '2'], ['8255', 'E/S programable', '4'], ['8272', 'Controlador de disquete', '2'], ['8257', '<b>DMAC</b>', '16'], ['8259', '<b>Controlador de interrupciones</b>', '2'])}
<h3>Paso 1. ¿Cuántas direcciones?</h3>
<p>3 + 2 + 4 + 2 + 16 + 2 = <b>29</b>. Bastarían 5 bits (32), pero…</p>
<h3>Paso 2. Repartir bien, no apretar</h3>
<p>Si se colocan todas seguidas, reconocer cada dirección sería un lío. Mejor dar a cada uno un <b>bloque del mismo tamaño</b>: el del más grande, <b>16</b>. Se desperdician direcciones, pero sobran.</p>
<h3>Paso 3. Un truco</h3>
<p>Una puerta que solo se <b>lee</b> y otra que solo se <b>escribe</b> pueden compartir dirección: RD# y WR# las distinguen. Así, los dos 74LS244 comparten bloque con dos de los 74LS374.</p>
<h3>Paso 4. Decodificar</h3>
<p>Quedan 7 bloques de 16 = 112 direcciones, así que hacen falta 7 bits (128). Los 4 de la derecha son para dentro del bloque y los <b>3 de la izquierda, A6–A4</b>, van a un decodificador 3×8.</p>
${dibujo(360, 235, 'Las líneas A6, A5 y A4 entran en un decodificador 3 por 8. Cada salida activa un bloque de 16 direcciones; la última queda libre.', `
  ${caja(55, 10, 70, 218, 'Decod.\n3×8', 'uc')}${txt(5, 119, 'A6–A4', 'ini peq')}${flecha([38, 119, 55, 119])}
  ${[['0–15', '244 (leer) / 374 (escribir)', 'es'], ['16–31', '244 (leer) / 374 (escribir)', 'es'], ['32–47', '374 (escribir)', 'es'], ['48–63', '8255', 'es'], ['64–79', '8272 disquete', 'es'], ['80–95', '8257 DMAC', 'mem'], ['96–111', '8259 interrupciones', 'uo'], ['112–127', 'libre', 'vacio']].map(([r, n, c], i) => `${flecha([125, 23 + i * 27, 172, 23 + i * 27])}${txt(148, 14 + i * 27, r, 'mini')}${caja(172, 11 + i * 27, 183, 24, n, c, 'peq')}`).join('')}`)}
<h3>Y funcionando</h3>
<p>Para leer un sector del disquete: la CPU <b>programa el DMAC</b> (8257) con la dirección y el número de datos, y da la orden al 8272. El DMAC pide los buses y mueve los datos por <b>robo de ciclo</b>. Al acabar llega una petición al <b>8259</b>, que comprueba la prioridad y activa <b>INT</b>. La CPU termina su instrucción, contesta con <b>INTA</b>, recibe el <b>vector</b> y ejecuta la rutina.</p>
<p>Si has entendido este párrafo, has entendido el tema.</p>` },
];
}
