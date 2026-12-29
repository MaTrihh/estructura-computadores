{
const cpu = (flechas, descripcion, pie) => dibujo(360, 252, descripcion, `
  ${caja(10, 15, 120, 28, 'PC', 'uc')}
  ${txt(70, 57, 'Registro de instrucción', 'peq')}
  ${caja(10, 67, 55, 28, 'COP', 'uc')}${caja(65, 67, 65, 28, 'DIR', 'uc')}
  ${caja(10, 118, 120, 28, 'Secuenciador', 'uc')}
  ${caja(10, 172, 120, 28, 'Acumulador', 'uo')}${caja(10, 215, 120, 28, 'Operadores', 'uo')}
  ${caja(215, 15, 135, 28, 'Reg. de dirección', 'mem')}
  ${caja(215, 72, 135, 88, 'Memoria\nprincipal', 'mem')}
  ${caja(215, 189, 135, 28, 'Reg. de datos', 'mem')}${flechas}`, pie);

TEORIA[1] = [
{ t: 'Qué hay dentro de un computador', q: ['m1-2', 'n1-7'], h: `
<p>Un computador hace una cosa muy simple muchísimas veces: <b>coge una orden, la cumple y pasa a la siguiente</b>. Todo lo demás de la asignatura explica cómo lo consigue.</p>
${idea('Imagina una cocina. La <b>receta</b> y los <b>ingredientes</b> están sobre la encimera (la memoria). Quien cocina lee la receta paso a paso (la unidad de control) y usa las herramientas para cortar y mezclar (la unidad operativa). Por la puerta entran productos y salen platos (la entrada/salida).')}
<h3>Las piezas</h3>
${dibujo(360, 250, 'La CPU contiene la unidad de control y la unidad operativa. La memoria principal envía instrucciones a la unidad de control e intercambia datos con la unidad operativa. Las unidades de entrada y salida conectan todo con los periféricos.', `
  ${caja(5, 8, 165, 128, '', 'vacio')}${txt(87, 22, 'CPU', 'negrita')}
  ${caja(15, 36, 145, 40, 'Unidad de Control', 'uc')}${caja(15, 86, 145, 40, 'Unidad Operativa', 'uo')}
  ${caja(255, 8, 100, 128, 'Memoria\nprincipal', 'mem')}
  ${flecha([255, 56, 160, 56], { clase: 'uc' })}${txt(212, 45, 'instrucciones', 'peq')}
  ${flecha([255, 106, 160, 106], { doble: true, clase: 'uo' })}${txt(212, 95, 'datos', 'peq')}
  ${caja(95, 165, 170, 30, 'Unidades de E/S', 'es')}
  ${flecha([130, 136, 130, 165], { doble: true })}${flecha([290, 136, 290, 180, 265, 180], { doble: true })}
  ${caja(20, 218, 95, 26, 'Teclado')}${caja(132, 218, 95, 26, 'Pantalla')}${caja(245, 218, 95, 26, 'Disco')}
  ${linea([140, 195, 67, 218])}${linea([180, 195, 180, 218])}${linea([220, 195, 292, 218])}`,
  'Cada color significa siempre lo mismo en esta web: azul, control; morado, cálculo; naranja, memoria; verde azulado, entrada/salida.')}
<ul>
<li><b>Memoria principal</b> (o central): guarda el programa que se está ejecutando y sus datos. Es la RAM de tu ordenador.</li>
<li><b>Unidad de Control (UC)</b>: lee cada instrucción, averigua qué pide y da las órdenes a los demás. No calcula nada.</li>
<li><b>Unidad Operativa (UO)</b>, también llamada Unidad Aritmética y Lógica o <b>ALU</b>: hace las operaciones con los datos. Sumar, restar, comparar.</li>
<li><b>CPU</b> (Unidad Central de Proceso) = UC + UO. Algunos autores meten también la memoria principal.</li>
<li><b>Unidades de E/S</b> (entrada/salida): intermediarias entre lo de dentro y los periféricos.</li>
<li><b>Periféricos</b>: los de <b>comunicación</b> (teclado, pantalla, impresora) hablan con el exterior; los de <b>almacenamiento</b> (discos, cintas) guardan mucha más información que la memoria principal.</li>
</ul>
<h3>Qué aportó Von Neumann</h3>
<p>Las primeras máquinas se programaban cambiando cables. La idea de Von Neumann fue guardar el programa en la memoria, igual que los datos. Así, para cambiar de programa solo hay que cargar otro. Se resume en <b>tres principios</b>:</p>
<ol>
<li>La máquina es electrónica y digital: trabaja con información en <b>binario</b>.</li>
<li>El <b>programa está almacenado en memoria</b>.</li>
<li>Se puede <b>romper la secuencia</b>: el programa puede saltar a otro punto en lugar de seguir siempre en orden.</li>
</ol>
<p>Sin el tercero no habría ni un «si pasa esto, haz lo otro» ni un bucle.</p>` },

{ t: 'Antes de seguir: binario, hexadecimal, K y M', q: ['m1-4', 'n1-9'], h: `
<p>Si esto ya lo dominas, salta al siguiente apartado. Si no, son diez minutos que te ahorrarán muchos fallos.</p>
<h3>Binario</h3>
<p>En decimal, cada cifra vale diez veces más que la de su derecha. En binario, <b>el doble</b>. Un <b>bit</b> es una cifra binaria: 0 o 1. Ocho bits son un <b>byte</b>.</p>
${dibujo(360, 105, 'El número binario 1101 con los pesos 8, 4, 2 y 1: 8 más 4 más 1 son 13.', `
  ${['8', '4', '2', '1'].map((p, i) => `${txt(105 + i * 50, 14, p, 'peq')}${caja(85 + i * 50, 26, 40, 34, '1101'[i], '1101'[i] === '1' ? 'uc' : 'gris', 'mono')}`).join('')}
  ${txt(180, 85, '8 + 4 + 0 + 1 = 13')}`, 'Se suman los pesos de las posiciones que tienen un 1.')}
<p>Con n bits hay <b>2<sup>n</sup></b> combinaciones distintas. Con 3 bits, 8; con 8 bits, 256. Esta es la cuenta que más vas a usar en la asignatura.</p>
<h3>Hexadecimal</h3>
<p>Escribir 16 ceros y unos es incómodo. El hexadecimal agrupa los bits <b>de cuatro en cuatro</b> y pone un símbolo a cada grupo: 0-9 y, a partir de diez, A=10, B=11, C=12, D=13, E=14, F=15. Se reconoce por la <b>h</b> final.</p>
${dibujo(360, 100, 'El binario 0011 0000 1110 1010 agrupado de cuatro en cuatro es 30EA en hexadecimal.', `
  ${[['0011', '3'], ['0000', '0'], ['1110', 'E'], ['1010', 'A']].map(([b, h], i) => `${caja(15 + i * 85, 8, 75, 30, b, 'gris', 'mono')}${flecha([52 + i * 85, 38, 52 + i * 85, 60])}${caja(32 + i * 85, 60, 40, 30, h, 'uc', 'mono')}`).join('')}`, '0011 0000 1110 1010 = 30EAh')}
<h3>K, M y G</h3>
<p>En memoria se cuenta en potencias de dos: <b>1K = 2<sup>10</sup></b> = 1024, <b>1M = 2<sup>20</sup></b>, <b>1G = 2<sup>30</sup></b>.</p>
${ejemplo('¿Cuántas posiciones se alcanzan con 16 bits?', `
<p>2<sup>16</sup> = 2<sup>6</sup> × 2<sup>10</sup> = 64 × 1K = <b>64K posiciones</b>. Truco: aparta el 10 y te queda la K; el resto del exponente da el número.</p>`)}
${intenta('<p>Un programa empieza en 300h y cada instrucción ocupa 4 posiciones. ¿Dónde empieza la cuarta?</p>', `
<p>La primera está en 300h, la segunda en 304h, la tercera en 308h y la cuarta en 308h + 4 = <b>30Ch</b>. En hexadecimal, 8 + 4 = 12 se escribe C. Escribir 312h es el fallo típico.</p>`)}` },

{ t: 'La memoria principal por dentro', q: ['n1-12'], h: `
<p>La memoria es una fila larguísima de casillas numeradas. Cada casilla se llama <b>célula</b> o posición, su número es la <b>dirección</b> y lo que guarda es una <b>palabra</b>.</p>
${idea('Es como un bloque de buzones: el número del buzón (dirección) no tiene nada que ver con la carta que hay dentro (contenido). Confundirlos es el error más común al empezar.')}
<p>Para hablar con la memoria, la UC usa dos registros (pequeñas memorias de un solo dato, muy rápidas):</p>
<ul>
<li><b>Registro de Dirección de Memoria</b>: aquí se pone <b>qué casilla</b> quiero.</li>
<li><b>Registro de Datos de Memoria</b>: por aquí pasa <b>lo que se lee o se escribe</b>.</li>
</ul>
<h3>Leer</h3>
${dibujo(360, 190, 'Lectura: el registro de dirección contiene 2, la memoria selecciona la posición 2, que contiene 57, y lo copia en el registro de datos.', `
  ${caja(10, 72, 90, 30, '2', 'mem', 'mono')}${txt(55, 60, 'Reg. dirección', 'peq')}
  ${['12', '8', '57', '91'].map((v, i) => `${txt(158, 25 + i * 30, i, 'fin mono peq')}${caja(165, 10 + i * 30, 80, 30, v, i === 2 ? 'mem' : 'gris', 'mono')}`).join('')}
  ${flecha([100, 87, 143, 87])}${paso(120, 73, 1)}
  ${flecha([245, 85, 300, 85, 300, 142])}${paso(272, 73, 2)}
  ${caja(255, 142, 90, 30, '57', 'mem', 'mono')}${txt(248, 158, 'Reg. datos', 'fin peq')}`, 'Leer no borra: el 57 sigue en su casilla.')}
<h3>Escribir</h3>
<p>Ahora hay que preparar <b>los dos</b> registros antes: la dirección y el dato que se quiere guardar. La memoria copia el dato en la casilla y <b>lo que hubiera antes se pierde</b>.</p>
${ejemplo('Copiar la casilla 2 en la casilla 0', `<ol>
<li>Reg. de dirección ← 2 y orden de lectura. El reg. de datos pasa a valer 57.</li>
<li>Reg. de dirección ← 0 y orden de escritura. La casilla 0 pasa de 12 a 57.</li></ol>
<p>El 12 ha desaparecido. La casilla 2 sigue valiendo 57. Han sido <b>dos accesos</b> a memoria.</p>`)}
<p>Cada lectura o escritura es un <b>acceso a memoria</b>. Son lentos comparados con la CPU, y por eso los exámenes preguntan tanto cuántos hacen falta.</p>` },

{ t: 'Los registros de la CPU', q: ['m1-9', 'm1-5'], h: `
<p>Un <b>registro</b> guarda un único dato dentro de la CPU. Es lo más rápido que existe en el computador. Copiar un registro en otro no altera el primero.</p>
<p>Estos cuatro aparecen en todo el curso:</p>
${cuadro(['Registro', 'Para qué', 'En la cocina'],
  ['<b>PC</b> (contador de programa)', 'Guarda la dirección de la <b>próxima</b> instrucción', 'El dedo que marca por dónde vas en la receta'],
  ['<b>IR</b> (registro de instrucción)', 'Guarda la instrucción que se está ejecutando <b>ahora</b>', 'La frase que estás leyendo'],
  ['<b>Acumulador</b>', 'Guarda un operando y luego el resultado', 'El bol donde vas mezclando'],
  ['<b>SR</b> (registro de estado)', 'Recuerda cómo fue la última operación: ¿dio cero?, ¿negativo?, ¿hubo acarreo?', 'Una nota: «ha quedado salado»'])}
<h3>La unidad de control</h3>
${dibujo(360, 165, 'La unidad de control contiene el contador de programa, el registro de instrucción con código de operación y dirección, y el secuenciador, que envía señales de control.', `
  ${caja(5, 5, 230, 155, '', 'vacio')}
  ${caja(20, 18, 200, 28, 'PC: dirección de la próxima', 'uc')}
  ${caja(20, 64, 95, 28, 'Cód. op.', 'uc')}${caja(115, 64, 105, 28, 'Dirección', 'uc')}
  ${flecha([67, 92, 67, 118])}
  ${caja(20, 118, 200, 28, 'Secuenciador', 'uc')}
  ${flecha([220, 132, 285, 132], { clase: 'uc' })}${txt(318, 124, 'señales\nde control', 'peq')}
  ${txt(290, 78, '← registro de\ninstrucción (IR)', 'peq')}`)}
<p>El <b>secuenciador</b> mira el código de operación y va activando, en orden, los «interruptores» del resto del computador: lee la memoria, suma, guarda…</p>
<p class="aviso"><b>Para el examen.</b> El IR y el registro de estado son siempre necesarios. El PC <b>no siempre</b>: en el siguiente apartado verás un computador que puede vivir sin él.</p>` },

{ t: 'Cómo se escribe una instrucción: de 4 a 0 direcciones', q: ['m1-1', 'm1-8', 'n1-15', 'n1-8'], h: `
<p>Una instrucción también es una fila de bits. Se divide en trozos llamados <b>campos</b>. El primero es el <b>código de operación</b> (qué hay que hacer) y el resto dice <b>con qué</b>.</p>
<p>Piensa en «suma A y B y guárdalo en C». Para cumplirla hacen falta cuatro datos: dónde está A, dónde está B, dónde dejo el resultado y qué instrucción viene después. Según cuántos se escriban en la instrucción, tenemos un tipo de computador u otro.</p>
${dibujo(360, 222, 'Formatos de instrucción. Cuatro direcciones: código, operando 1, operando 2, resultado y siguiente. Tres: sin la siguiente. Dos: sin resultado. Una: un solo operando. Cero: solo el código.', `
  ${[['4', ['Op. 1', 'Op. 2', 'Result.', 'Siguiente']], ['3', ['Op. 1', 'Op. 2', 'Result.']], ['2', ['Op. 1', 'Op. 2']], ['1', ['Op.']], ['0', []]].map(([n, c], i) =>
    `${txt(12, 25 + i * 43, n, 'negrita')}${caja(28, 10 + i * 43, 52, 30, 'COP', 'uc')}${c.map((x, j) => caja(80 + j * 68, 10 + i * 43, 68, 30, x, x === 'Siguiente' ? 'uc' : 'mem')).join('')}`).join('')}`,
  'Cuantas menos direcciones, más corta es la instrucción, pero más instrucciones hacen falta.')}
<h3>Cuatro direcciones</h3>
<p>Lo dice todo, hasta dónde está la siguiente instrucción. Por eso <b>no necesita PC</b>. Pega: la instrucción es larguísima.</p>
<h3>Tres direcciones</h3>
<p>Si las instrucciones se guardan una detrás de otra, no hace falta decir cuál es la siguiente: basta un registro que vaya contando. Ese registro es el <b>PC</b>, y así nos ahorramos un campo.</p>
<h3>Dos direcciones</h3>
<p>El resultado se guarda <b>encima de uno de los operandos</b>. <code>ADD X, Y</code> significa X ← X + Y. El valor original de X se pierde.</p>
<h3>Una dirección</h3>
<p>Solo se nombra un operando. El otro está siempre en el <b>acumulador</b>, y ahí queda el resultado. Hacen falta dos instrucciones extra: LOAD (memoria → acumulador) y STORE (acumulador → memoria).</p>
<h3>Cero direcciones</h3>
<p>Los operandos se cogen de una <b>pila</b>: un montón de platos donde solo se puede poner o quitar el de arriba. <code>PUSH</code> pone y <code>POP</code> quita. ADD coge los dos de arriba y deja la suma.</p>
${ejemplo('C ← A + B en cada computador', `<p>A, B y C son posiciones de memoria.</p>${cuadro(['Direcciones', 'Programa', 'Instrucciones'],
  ['3 (y 4)', '<code>ADD C, A, B</code>', '1'],
  ['2', '<code>MOVE C, A</code> · <code>ADD C, B</code>', '2'],
  ['1', '<code>LOAD A</code> · <code>ADD B</code> · <code>STORE C</code>', '3'],
  ['0', '<code>PUSH A</code> · <code>PUSH B</code> · <code>ADD</code> · <code>POP C</code>', '4'])}
<p>En dos direcciones, el MOVE sirve para no machacar A: primero la copio en C y luego sumo encima de C.</p>`)}
<p>Lo mismo pasa con la unidad operativa. La de 3 direcciones necesita tres registros: R1 y R2 para los operandos y R3 para el resultado. En la de una dirección, el acumulador hace de R1 <b>y</b> de R3, y el Registro de Datos de Memoria hace de R2. Por eso es la más sencilla.</p>` },

{ t: 'Cómo se ejecuta una instrucción, paso a paso', q: ['n1-6', 'm1-10', 'n1-14'], h: `
<p>Vamos a seguir la instrucción <code>ADD B</code> en un computador de una dirección. Todo son copias de un sitio a otro. Sigue los números de los dibujos.</p>
<h3>Fase 1. Búsqueda y análisis</h3>
${cpu(`${flecha([130, 29, 215, 29], { clase: 'uc' })}${paso(170, 29, 1)}
  ${flecha([282, 43, 282, 72])}${flecha([282, 160, 282, 189])}${paso(300, 175, 2)}
  ${flecha([215, 203, 172, 203, 172, 81, 130, 81], { clase: 'uc' })}${paso(172, 140, 3)}
  ${flecha([37, 95, 37, 118], { clase: 'uc' })}${paso(55, 107, 4)}`,
  'Fase de búsqueda: el PC pasa al registro de dirección, la memoria deja la instrucción en el registro de datos, de ahí va al registro de instrucción y el secuenciador analiza el código de operación.', 'Esta fase es igual para todas las instrucciones.')}
<ol>
<li>El PC dice dónde está la instrucción: se copia en el registro de dirección y se ordena leer.</li>
<li>La memoria deja la instrucción en el registro de datos.</li>
<li>De ahí pasa al registro de instrucción.</li>
<li>El secuenciador mira el código de operación. Ahora ya sabe que es una suma.</li>
</ol>
<h3>Fase 2. Búsqueda y procesamiento del operando</h3>
${cpu(`${flecha([130, 81, 172, 81, 172, 29, 215, 29], { clase: 'uc' })}${paso(172, 55, 1)}
  ${flecha([282, 43, 282, 72])}${flecha([282, 160, 282, 189])}${paso(300, 175, 2)}
  ${flecha([215, 203, 172, 203, 172, 229, 130, 229], { clase: 'uo' })}${paso(172, 216, 3)}
  ${flecha([50, 200, 50, 215], { clase: 'uo' })}${flecha([95, 215, 95, 200], { clase: 'uo' })}`,
  'Fase del operando: el campo de dirección de la instrucción pasa al registro de dirección, se lee el operando y va a los operadores junto con el acumulador. El resultado vuelve al acumulador.')}
<ol>
<li>El campo DIR de la instrucción (la dirección de B) va al registro de dirección.</li>
<li>La memoria deja B en el registro de datos.</li>
<li>Los operadores suman B con el acumulador y el resultado vuelve al acumulador.</li>
</ol>
<p>No todas las instrucciones pasan por aquí. Si el operando ya está en un registro, no hay que ir a memoria.</p>
<h3>Si fuera un STORE: almacenamiento</h3>
${cpu(`${flecha([130, 81, 172, 81, 172, 29, 215, 29], { clase: 'uc' })}${paso(172, 55, 1)}
  ${flecha([130, 186, 172, 186, 172, 203, 215, 203], { clase: 'uo' })}${paso(190, 218, 1)}
  ${flecha([282, 43, 282, 72])}${flecha([282, 189, 282, 160])}${paso(300, 175, 2)}`,
  'Almacenamiento: la dirección va al registro de dirección, el acumulador al registro de datos y la memoria escribe.', 'La flecha entre la memoria y el registro de datos va ahora al revés: se escribe.')}
<h3>Fase 3. Preparar la siguiente</h3>
<p>Se incrementa el PC para que apunte a la instrucción siguiente. En la práctica se aprovecha para hacerlo durante la fase 1 (se dice que está <b>solapada</b>).</p>` },

{ t: 'Contar accesos a memoria', q: ['n1-4', 'n1-5'], h: `
<p>Con lo anterior ya puedes contestar una de las preguntas más repetidas: ¿cuántas veces se va a la memoria?</p>
<p class="formula">Accesos = leer la instrucción + leer operandos que estén en memoria + escribir el resultado si va a memoria</p>
<p>Si algo ocupa <b>dos</b> posiciones, cuesta <b>dos</b> accesos.</p>
${ejemplo('ADD C, A, B en tres direcciones', `<p>Todo ocupa una posición y está en memoria.</p>
${dibujo(360, 62, 'Cuatro accesos: instrucción, A, B y C.', ['Instrucción', 'Leer A', 'Leer B', 'Escribir C'].map((s, i) => `${caja(5 + i * 90, 12, 80, 34, s, i ? 'mem' : 'uc', 'peq')}${i ? flecha([85 + (i - 1) * 90, 29, 95 + (i - 1) * 90, 29]) : ''}`).join(''))}
<p>Total: <b>4 accesos</b>.</p>`)}
${ejemplo('Lo mismo en una dirección', `<ul>
<li><code>LOAD A</code>: instrucción + leer A = 2</li><li><code>ADD B</code>: instrucción + leer B = 2</li><li><code>STORE C</code>: instrucción + escribir C = 2</li></ul>
<p>Total: <b>6 accesos</b>. Las instrucciones son más cortas, pero hay que buscar tres.</p>`)}
${intenta('<p>En dos direcciones: <code>MOVE C, A</code> y <code>ADD C, B</code>, con todo en memoria y ocupando una posición. ¿Cuántos accesos hacen falta?</p>', `
<p><code>MOVE C, A</code>: instrucción + leer A + escribir C = 3.</p>
<p><code>ADD C, B</code>: instrucción + leer C + leer B + escribir C = 4. El que se olvida siempre es <b>leer C</b>, que también es operando.</p><p>Total: <b>7</b>.</p>`)}` },

{ t: 'Saltos: romper la secuencia', q: ['n1-10', 'n1-13'], h: `
<p>Hasta ahora el PC solo suma. Un <b>salto</b> (o bifurcación) mete en el PC otra dirección, y el programa sigue desde allí.</p>
<ul>
<li><b>Incondicional</b>: salta siempre. <code>JMP 100h</code>.</li>
<li><b>Condicional</b>: salta <b>solo si</b> se cumple una condición. Mira los bits del registro de estado que dejó la operación anterior.</li>
</ul>
${dibujo(360, 215, 'Un salto condicional: si se cumple la condición, el PC recibe la dirección de salto; si no, se incrementa.', `
  ${caja(110, 8, 140, 30, 'Salto condicional', 'uc')}${flecha([180, 38, 180, 62])}
  ${caja(110, 62, 140, 36, '¿Se cumple\nla condición?')}
  ${flecha([110, 80, 75, 80, 75, 130])}${txt(92, 68, 'sí', 'negrita')}${flecha([250, 80, 285, 80, 285, 130])}${txt(268, 68, 'no', 'negrita')}
  ${caja(5, 130, 145, 40, 'PC ← dirección\nde salto', 'uc')}${caja(215, 130, 140, 40, 'PC ← siguiente', 'uc')}
  ${txt(77, 190, 'Rompe la secuencia', 'peq')}${txt(285, 190, 'Sigue en orden', 'peq')}`)}
<h3>Los bits de estado</h3>
<p><b>Z</b> vale 1 si el último resultado fue <b>cero</b>. <b>C</b> vale 1 si hubo <b>acarreo</b>. Los nombres de los saltos se leen en inglés: BZ, <i>branch if zero</i> (salta si Z = 1); BNZ, <i>branch if not zero</i> (salta si Z = 0); BC y BNC, igual con el acarreo.</p>
${ejemplo('Un bucle que se repite 3 veces', `<div class="tabla"><table><tr><th>Dirección</th><th>Instrucción</th></tr>
<tr><td>100</td><td>Registro ← 3</td></tr><tr><td>101</td><td>(trabajo del bucle)</td></tr><tr><td>102</td><td>Registro ← Registro − 1</td></tr><tr><td>103</td><td><code>BNZ 101</code></td></tr><tr><td>104</td><td>…</td></tr></table></div>
<p>El registro pasa por 2, 1 y 0. Con 2 y 1 el resultado no es cero (Z = 0), así que BNZ salta a 101. Con 0, Z = 1: BNZ <b>no salta</b> y se sigue en 104.</p>`)}
<p class="aviso"><b>Para el examen.</b> Una instrucción de salto condicional <b>no siempre</b> rompe la secuencia. Si te dan «BNC con C = 0», traduce: salta si no hay acarreo, y no lo hay, luego salta.</p>` },

{ t: 'Un vistazo a la entrada/salida', q: ['n6-6'], h: `
<p>El tema 6 lo cuenta a fondo. Aquí basta con tres ideas.</p>
<h3>1. Los periféricos no se conectan directamente</h3>
<p>Un teclado es millones de veces más lento que la CPU. Entre los dos hay una <b>unidad de E/S</b> que hace de intermediaria. Muchos periféricos tienen además su propio <b>controlador</b> electrónico, que gobierna la parte mecánica.</p>
<h3>2. DMA: que mueva los datos otro</h3>
<p>Traer del disco un bloque de miles de datos uno a uno tendría a la CPU de recadera. Un <b>DMAC</b> (controlador de acceso directo a memoria) lo hace por ella. La CPU solo le da el encargo: qué periférico, a partir de qué dirección de memoria y cuántos datos.</p>
${ejemplo('El DMAC trabajando', `<p>Encargo: guardar 3 datos a partir de la dirección 500.</p>${cuadro(['Dato', 'Dirección', 'Quedan'], ['1.º', '500', '3 → 2'], ['2.º', '501', '2 → 1'], ['3.º', '502', '1 → 0: avisa a la CPU'])}<p>Por cada dato suma uno a la dirección y resta uno al contador.</p>`)}
<h3>3. Interrupciones: que me avisen</h3>
${idea('Mientras se hornea el pastel no te quedas mirando el horno: haces otra cosa y, cuando suena el timbre, lo dejas todo, sacas el pastel y sigues por donde ibas.')}
<p>Una <b>interrupción</b> es ese timbre. La CPU para el programa, ejecuta otro asociado al aviso (la <b>rutina de tratamiento</b>) y después continúa donde estaba. Así avisa el DMAC de que ha terminado.</p>` },

{ t: 'Tres maneras de mirar un computador', q: ['n1-1', 'n1-2', 'n1-3', 'n1-11'], h: `
<p>Un computador es demasiado complejo para verlo de golpe. Tres propuestas lo dividen en niveles, cada una con un criterio.</p>
<h3>Bell y Newell: ¿de qué está hecho?</h3>
<p>Son niveles <b>estructurales</b>. Con las piezas de un nivel se construyen las del siguiente, como átomos, moléculas y células.</p>
${dibujo(360, 200, 'Niveles de Bell y Newell de abajo arriba: componentes, circuito electrónico, circuitos digitales, transferencia entre registros y PMS.', `
  ${['5. PMS: computadores', '4. Transferencia entre registros (RT)', '3. Circuitos digitales', '2. Circuito electrónico', '1. Componentes'].map((n, i) =>
    caja(50 - i * 10, 6 + i * 38, 260 + i * 20, 32, n, i === 1 ? 'uc' : 'gris')).join('')}`, 'Cada nivel se apoya en el de abajo. En azul, el de esta asignatura.')}
${cuadro(['Nivel', 'Con qué se construye y qué sale', 'Leyes'], ['1. Componentes', 'Semiconductores → diodos, transistores', 'Física'], ['2. Circuito electrónico', 'Transistores → puertas lógicas, biestables', 'Electricidad'], ['3. Circuitos digitales', 'Puertas → multiplexores, sumadores, contadores', 'Álgebra de Boole'], ['4. RT', 'Registros, buses y operadores → UC, UO', 'Copias entre registros'], ['5. PMS', 'CPU, memorias → computadores completos', ''])}
<p>El nivel 3 tiene dos partes: <b>combinacional</b> (la salida depende solo de la entrada actual) y <b>secuencial</b> (tiene memoria: también depende de lo anterior). El nivel <b>RT es el de esta asignatura</b>: los dibujos de la fase de búsqueda eran eso, copias entre registros.</p>
<h3>Levy: ¿quién entiende qué órdenes?</h3>
<p>Son niveles de <b>interpretación</b>: el computador como una cebolla. Cada capa recibe un tipo de órdenes y las cumple.</p>
${dibujo(360, 212, 'Niveles de Levy de fuera adentro: aplicaciones, lenguajes de alto nivel, sistema operativo, instrucciones máquina y microórdenes. La frontera entre hardware y software está en las instrucciones máquina.', `
  ${caja(5, 5, 350, 200, '', 'gris')}${txt(180, 18, '5. Aplicaciones')}
  ${caja(30, 32, 300, 166, '', 'vacio')}${txt(180, 45, '4. Lenguajes de alto nivel')}
  ${caja(55, 59, 250, 132, '', 'gris')}${txt(180, 72, '3. Sistema operativo')}
  ${caja(80, 86, 200, 98, '', 'uc')}${txt(180, 101, '2. Instrucciones máquina')}
  ${caja(105, 122, 150, 50, '1. Microórdenes', 'mem')}`, 'La frontera entre hardware y software se pone en el nivel 2, el de las instrucciones de máquina.')}
<p>Entre el sistema operativo y los lenguajes de alto nivel está el <b>código objeto</b>, porque esos lenguajes normalmente se compilan.</p>
<h3>Blaauw: qué, cómo y quién</h3>
${cuadro(['Nivel conceptual', 'Pregunta', 'Con un reloj'], ['<b>Arquitectura</b>', '¿<b>Qué</b> hace? Lo que ve quien programa en lenguaje máquina', 'Da la hora con dos agujas'], ['<b>Configuración</b>', '¿<b>Cómo</b> lo hace? Organización interna', 'Con cuerda o con pila'], ['<b>Realización</b>', '¿<b>Quién</b> lo hace? Circuitos concretos', 'Engranajes de acero o de latón'])}
<p>Una misma arquitectura admite muchas configuraciones, y cada configuración, muchas realizaciones. Por eso Intel y AMD ejecutan los mismos programas con chips distintos.</p>` },
];
}
