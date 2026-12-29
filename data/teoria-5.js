{

TEORIA[5] = [
{ t: 'Qué hace la unidad de control', q: ['m5-9', 'n5-14', 'm5-1'], h: `
<p>La unidad de control (UC) no calcula ni guarda datos: <b>dirige</b>. Su producto son las <b>señales de control</b>, cables que valen 0 o 1 en cada instante y le dicen a cada pieza «lee», «suma», «copia aquí».</p>
${idea('Quien dirige una orquesta no toca ningún instrumento. Mira la partitura (la instrucción), sabe por qué compás va (el contador de periodos) y da las entradas.')}
<p>Repite siempre lo mismo: <b>leer</b> la instrucción que indica el PC e incrementarlo → <b>decodificarla</b> → <b>ejecutarla</b>.</p>
${dibujo(360, 195, 'A la unidad de control le entran la instrucción, el registro de estado, el contador de periodos y las señales de E/S. De ella salen las señales de control hacia la memoria, la unidad operativa y la E/S.', `
  ${['Instrucción (IR)', 'Registro de estado', 'Contador de periodos', 'Señales de E/S'].map((n, i) => `${caja(5, 8 + i * 46, 130, 34, n, 'gris', 'peq')}${flecha([135, 25 + i * 46, 170, 25 + i * 46])}`).join('')}
  ${caja(170, 8, 70, 172, 'Unidad\nde\nControl', 'uc')}
  ${[['Memoria', 'mem'], ['Unidad\noperativa', 'uo'], ['E/S', 'es']].map(([n, c], i) => `${flecha([240, 35 + i * 58, 275, 35 + i * 58], { clase: 'uc' })}${caja(275, 14 + i * 58, 80, 42, n, c, 'peq')}`).join('')}`)}
<ul>
<li><b>Instrucción</b>: qué hay que hacer.</li>
<li><b>Registro de estado</b>: cómo acabó lo anterior, para decidir los saltos.</li>
<li><b>Contador de periodos</b>: en qué paso vamos. Una instrucción se divide en <b>operaciones elementales</b> (leer, incrementar el PC, sumar…) y cada una necesita unas señales.</li>
<li><b>Señales de E/S</b>: lo que piden los periféricos.</li>
</ul>
<p>Además usa el PC para saber por dónde seguir.</p>
${ejemplo('Dar tiempo a la memoria', '<p>La UC mantiene las señales de lectura durante varios ciclos de reloj, hasta que la memoria responde. Si la memoria tarda 120 ns y el ciclo es de 50 ns, 2 ciclos son 100 ns: <b>no llega</b>. Hacen falta 3 (150 ns). Quedarse corto por 1 ns ya es quedarse corto.</p>')}` },

{ t: 'El lenguaje máquina', q: ['m5-2', 'n5-6'], h: `
<p>El <b>lenguaje máquina</b> es el único que la CPU entiende: ceros y unos. Para las personas se usan <b>nemotécnicos</b> (ADD, MOVE, JMP), que es lo que se escribe en ensamblador y luego se traduce.</p>
<h3>Cómo son las instrucciones máquina</h3>
<ol>
<li>Hacen <b>una sola cosa sencilla</b>.</li>
<li>Usan un <b>número fijo de operandos</b>, con una representación determinada.</li>
<li>Se codifican de forma <b>sistemática</b>, para que sea fácil decodificarlas.</li>
<li>Son <b>autocontenidas</b>: llevan toda la información necesaria y no dependen de dónde estén colocadas.</li>
</ol>
<h3>Cómo debe ser el juego completo</h3>
<p>El conjunto de todas las instrucciones de un computador es su <b>repertorio</b> o juego de instrucciones.</p>
${cuadro(['Cualidad', 'Significa', 'Con una caja de herramientas'], ['<b>Completo</b>', 'Puede hacer cualquier tarea computable en un tiempo <b>finito</b>', 'Se puede montar cualquier mueble, aunque tardes un año'], ['<b>Eficaz</b>', 'Además, lo hace <b>rápido</b> sin complicar demasiado la UC', 'Y en un tiempo razonable'], ['<b>Regular</b>', 'Sin casos especiales', 'Todos los tornillos giran hacia el mismo lado'], ['<b>Ortogonal</b>', 'Cualquier operación con cualquier tipo de operando y cualquier modo de direccionamiento', 'Cualquier punta encaja en cualquier mango'])}
<p>«<b>Computable</b>» quiere decir que lo puede resolver una <b>Máquina de Turing</b> en un número finito de pasos. Es una máquina teórica con solo cuatro instrucciones: escribir, ir a la izquierda y leer, ir a la derecha y leer, y parar.</p>
<p class="aviso"><b>La conclusión para el examen.</b> Con cuatro instrucciones ya se es completo. Tener más no hace a un repertorio «más completo», y dos repertorios completos pueden tardar tiempos muy distintos.</p>` },

{ t: 'El formato: repartir los bits', q: ['n5-1', 'n5-2', 'm5-5', 'n5-16'], h: `
<p>El <b>formato</b> dice qué significa cada bit de la instrucción. Se divide en <b>campos</b>: el código de operación y los de dirección.</p>
<p>El <b>código de operación</b> es siempre lo primero que se lee. Dice la operación y también cómo interpretar el resto: el modo de direccionamiento, el tipo de operando y, si hay varios formatos, cuál es.</p>
<h3>¿Cuántos bits necesita cada campo?</h3>
<p>Siempre la misma pregunta: <b>¿cuántas cosas distintas tengo que nombrar?</b> Con x bits se nombran 2<sup>x</sup>.</p>
${ejemplo('Instrucciones de 32 bits', `
<p>El computador tiene 64 operaciones, 4 modos de direccionamiento y 32 registros. Un operando está en un registro y el otro en memoria.</p>
<ol>
<li><b>Código de operación</b>: 64 × 4 = 256 combinaciones = 2<sup>8</sup> → <b>8 bits</b>.</li>
<li><b>Registro</b>: 32 = 2<sup>5</sup> → <b>5 bits</b>.</li>
<li><b>Dirección</b>: lo que queda, 32 − 8 − 5 = <b>19 bits</b>.</li>
</ol>
${dibujo(360, 150, 'Formato 1: código 8 bits, registro 5 y dirección 19. Formato 2: código 8, registro 5, registro base 5 y desplazamiento 14.', `
  ${txt(5, 12, '1. Dirección completa', 'ini peq')}${caja(5, 24, 90, 34, 'COP\n8', 'uc', 'peq')}${caja(95, 24, 60, 34, 'Reg.\n5', 'uo', 'peq')}${caja(155, 24, 200, 34, 'Dirección\n19', 'mem', 'peq')}
  ${txt(5, 84, '2. Relativo a un registro base', 'ini peq')}${caja(5, 96, 90, 34, 'COP\n8', 'uc', 'peq')}${caja(95, 96, 60, 34, 'Reg.\n5', 'uo', 'peq')}${caja(155, 96, 60, 34, 'Base\n5', 'uo', 'peq')}${caja(215, 96, 140, 34, 'Desplaz.\n14', 'mem', 'peq')}`)}
<p>En el segundo, los mismos 19 bits se reparten entre decir qué registro base se usa (5) y el desplazamiento (14).</p>`)}
${intenta('<p>Un computador tiene 50 operaciones y 3 modos, todos combinables. ¿Cuántos bits necesita el código de operación?</p>', '<p>50 × 3 = 150. Con 7 bits solo hay 128 y con 8, 256. Hacen falta <b>8</b>.</p>')}
<h3>Buenas costumbres</h3>
<p>Pocos formatos (cuantos menos, más sencilla es la UC), los campos del mismo tipo siempre en el mismo sitio y con el mismo tamaño, y que encajen en la palabra de la máquina.</p>` },

{ t: 'Modos de direccionamiento (I): dónde está el dato', q: ['m5-6', 'n5-11', 'm5-4'], h: `
<p>El <b>modo de direccionamiento</b> es la forma de decir <b>dónde está</b> el operando (o la instrucción a la que saltar). El temario lo llama «el objeto».</p>
${idea('«Coge el libro.» ¿Cuál? «Este que te doy» (inmediato). «El de la balda 7» (directo). «El que está tres sitios a la derecha de tu dedo» (relativo). «El que ponga en la nota de la balda 7» (indirecto).')}
<h3>Inmediato</h3>
<p>El dato va <b>dentro de la propia instrucción</b>. <code>ADD .3, #128</code> suma el número 128. No hay que ir a buscar nada. (El <code>#</code> marca un inmediato y <code>.3</code> es el registro 3.)</p>
${dibujo(360, 48, 'Código de operación seguido del dato, 128.', `${caja(70, 8, 90, 32, 'COP', 'uc')}${caja(160, 8, 130, 32, 'dato: 128', 'mem')}`)}
<p>No existe en los saltos: un salto necesita saber <b>adónde</b> ir, no un dato.</p>
<h3>Directo absoluto a memoria</h3>
<p>La instrucción lleva la <b>dirección completa</b>.</p>
${dibujo(360, 120, 'La instrucción contiene la dirección 1000h. En la posición 1000h de memoria está el dato, 57.', `${caja(10, 40, 70, 32, 'COP', 'uc')}${caja(80, 40, 80, 32, '1000h', 'mem', 'mono')}${flecha([160, 56, 250, 56])}${[['', 'gris'], ['57', 'mem'], ['', 'gris']].map(([v, c], i) => caja(250, 8 + i * 32, 90, 32, v, c, 'mono')).join('')}${txt(295, 110, 'memoria', 'peq')}${txt(205, 44, '1000h', 'mono peq')}`)}
<p>La <b>página base</b> es una variante con una dirección más corta, que solo alcanza una zona pequeña de la memoria.</p>
<h3>Directo absoluto a registro</h3>
<p>Igual, pero la instrucción dice <b>qué registro</b> tiene el dato. Pocos bits y ningún acceso a memoria.</p>
<h3>Implícito</h3>
<p>No se dice nada, porque se sobreentiende. <code>CLC</code> pone a cero el acarreo: no hay que decir dónde está. No ocupa sitio, pero es muy poco flexible.</p>
<h3>Un detalle con los saltos</h3>
<p><code>ADD .1, 1000h</code> tiene que leer la posición 1000h. En cambio, <code>JMP 1000h</code> <b>no la lee</b>: copia 1000h en el PC y ya está. Por eso el directo a memoria «<b>puede</b> no implicar accesos a memoria».</p>` },

{ t: 'Modos de direccionamiento (II): relativos', q: ['n5-3', 'n5-15', 'n5-4', 'n5-5'], h: `
<p>En lugar de la dirección entera, la instrucción lleva un <b>desplazamiento</b>: cuánto hay que alejarse de una dirección que está en un registro.</p>
<p class="formula">Dirección efectiva = registro + desplazamiento</p>
${dibujo(360, 170, 'El registro base contiene 1000h y la instrucción el desplazamiento 18h. Se suman y dan la dirección 1018h, donde está el dato.', `
  ${caja(10, 12, 60, 32, 'COP', 'uc')}${caja(70, 12, 50, 32, '.4', 'uo', 'mono')}${caja(120, 12, 60, 32, '18h', 'mem', 'mono')}
  ${flecha([95, 44, 95, 80], { clase: 'uo' })}${caja(45, 80, 100, 32, '1000h', 'uo', 'mono')}${txt(95, 124, 'registro .4', 'peq')}
  ${caja(185, 78, 36, 36, '+', 'gris')}${flecha([145, 96, 185, 96])}${flecha([150, 44, 150, 60, 203, 60, 203, 78])}
  ${flecha([221, 96, 270, 96])}${txt(245, 82, '1018h', 'mono peq')}${[['', 'gris'], ['dato', 'mem'], ['', 'gris']].map(([v, c], i) => caja(270, 48 + i * 32, 80, 32, v, c)).join('')}${txt(310, 156, 'memoria', 'peq')}`, 'Se escribe 18h(.4). El desplazamiento puede ser también negativo.')}
<p><b>A favor</b>: la instrucción es más corta y el programa funciona aunque se cargue en otro sitio. <b>En contra</b>: hay que hacer una suma.</p>
<h3>¿Relativo a qué?</h3>
<ul>
<li><b>Al PC</b>: «salta 5 atrás». Ideal para los <b>bucles</b>, que saltan cerca.</li>
<li><b>A un registro base</b>: el registro marca el principio de una zona y <b>no cambia</b>. Con distintos desplazamientos accedes a distintas cosas de la zona.</li>
<li><b>A un registro índice</b>: el registro <b>va cambiando</b> para recorrer una tabla o un vector.</li>
<li><b>A la pila</b>: relativo a <b>SP</b>, el registro que apunta a la cima. PUSH y POP no necesitan decir ninguna dirección.</li>
</ul>
<h3>El índice que avanza solo</h3>
<p>Recorrer una lista es sumar siempre al índice. Para ahorrar una instrucción, puede hacerse solo. La cuestión es <b>cuándo</b>:</p>
<ul><li><b>Pre</b>-autoincremento: <b>primero incrementa</b> y luego calcula la dirección.</li><li><b>Post</b>-incremento: <b>primero calcula</b> la dirección y luego incrementa.</li></ul>
<p>Igual con los decrementos. Y ojo: se incrementa <b>lo que ocupa un operando</b>, no siempre 1.</p>
${ejemplo('Pre y post', `<p>Registro .2 = 2000h, desplazamiento 30h y datos que ocupan 4 posiciones.</p>${cuadro(['', 'Dirección efectiva', '.2 después'], ['Pre-autoincremento', '2004h + 30h = <b>2034h</b>', '2004h'], ['Post-incremento', '2000h + 30h = <b>2030h</b>', '2004h'])}<p>El registro acaba igual. Lo que cambia es la dirección que se usa <b>esta vez</b>.</p>`)}` },

{ t: 'Modos de direccionamiento (III): indirecto, y contar accesos', q: ['n5-12', 'n5-13', 'm5-8'], h: `
<p>En el <b>indirecto</b>, la dirección que obtienes no lleva al dato: lleva a <b>otra dirección</b>. Hay que dar un salto más. Si has usado punteros en C, es lo mismo.</p>
${dibujo(360, 165, 'La instrucción contiene 100. En la posición 100 hay un 250, que es otra dirección. En la posición 250 está el dato, 57.', `
  ${caja(10, 20, 60, 32, 'COP', 'uc')}${caja(70, 20, 60, 32, '100', 'mem', 'mono')}
  ${['250', '…', '57'].map((v, i) => caja(230, 20 + i * 44, 90, 34, v, i === 1 ? 'gris' : 'mem', 'mono')).join('')}
  ${flecha([130, 36, 230, 36])}${txt(180, 24, '1.º acceso', 'peq')}
  ${flecha([320, 36, 345, 36, 345, 125, 320, 125])}${txt(165, 125, 'dirección 250', 'mono peq')}${txt(165, 144, '2.º acceso', 'peq')}`, 'Se escribe con paréntesis: ADD .1, (100). La posición 100 contiene la dirección del dato.')}
<p>Se puede añadir a cualquiera de los anteriores. <code>(18(.4))</code>: calcula base + desplazamiento, lee allí una dirección y ve a esa.</p>
<h3>Contar accesos</h3>
<p>Accesos = los de <b>buscar la instrucción</b> + los del <b>modo</b>.</p>
${cuadro(['Modo', 'Con ADD', 'Con JMP'], ['Inmediato o registro', '0', '—'], ['Directo a memoria', '1 (leer el dato)', '<b>0</b> (la dirección va al PC)'], ['Relativo a un registro', '1', '0'], ['Indirecto a memoria', '2 (dirección y dato)', '1 (solo la dirección)'])}
<p>Vale si cada cosa ocupa una posición. Si un dato ocupa dos, su lectura cuesta dos.</p>
${ejemplo('ADD .1, (100)', '<p>La instrucción ocupa 2 posiciones: 2 accesos. Leer la posición 100: 1. Leer el dato: 1. El resultado va a un registro: 0. Total: <b>4</b>.</p>')}
${intenta('<p><code>ADD 200, .1</code> (destino en memoria: M[200] ← M[200] + .1). La instrucción ocupa 2 posiciones. ¿Cuántos accesos hacen falta?</p>', '<p>2 por la instrucción, 1 para <b>leer</b> la posición 200 y 1 para <b>escribir</b> el resultado. Total: <b>4</b>.</p>')}
<p class="aviso"><b>Lee bien el enunciado.</b> Un salto <b>condicional</b> indirecto que no se cumple no lee ninguna dirección. Por eso, si no lo excluyen, el indirecto también «puede no implicar accesos».</p>` },

{ t: 'Los ocho tipos de instrucciones', q: ['n5-9', 'm5-10', 'n5-17'], h: `
<p>Es la clasificación de Fairclough:</p>
${cuadro(['Grupo', 'Ejemplos', 'Qué hacen'], ['Transferencia', 'MOVE, LOAD, STORE, PUSH, POP', '<b>Copian</b>; el origen no cambia'], ['Ruptura de secuencia', 'JMP, BZ, CALL, RET', 'Cambian el PC'], ['Aritméticas', 'ADD, SUB, INC, NEG', 'Cuentas'], ['Lógicas', 'AND, OR, NOT, XOR', 'Bit a bit'], ['Comparación', 'COMPARE, TEST', 'Restan <b>sin guardar</b> el resultado'], ['De bit', 'BIT TEST, SET, CLEAR', 'Miran o cambian un solo bit'], ['Desplazamiento', 'SHIFT, ROTATE', 'Mueven los bits'], ['E/S y diversas', 'IN, OUT, HALT, NOP', 'Periféricos y otras'])}
<h3>COMPARE y el salto van en pareja</h3>
<p><code>COMPARE .1, .2</code> resta los dos registros, tira el resultado y deja los biestables de estado. Si eran iguales, la resta da cero y Z = 1. Después, <code>BZ</code> salta si Z = 1. Entre las dos hacen el <b>if (a == b)</b>.</p>
<h3>CALL y RET: ir y volver</h3>
<p>Una <b>subrutina</b> es un trozo de programa que se usa desde varios sitios (una función). Al terminar hay que volver a quien la llamó, y ese sitio cambia cada vez. Solución: <b>CALL guarda el PC</b> antes de saltar y <b>RET lo recupera</b>.</p>
${dibujo(360, 175, 'El programa está en la posición 100 con un CALL 500. Se guarda 101 en la pila y se salta a 500. Al llegar a RET se recupera 101 y se sigue.', `
  ${txt(70, 12, 'Programa', 'negrita')}${txt(285, 12, 'Subrutina', 'negrita')}
  ${['100: CALL 500', '101: …', '102: …'].map((s, i) => caja(10, 24 + i * 36, 125, 30, s, i ? 'gris' : 'uc', 'mono peq')).join('')}
  ${['500: …', '501: …', '502: RET'].map((s, i) => caja(225, 24 + i * 36, 125, 30, s, i === 2 ? 'uc' : 'gris', 'mono peq')).join('')}
  ${flecha([135, 34, 225, 34], { clase: 'uc' })}${flecha([225, 111, 180, 111, 180, 75, 135, 75], { clase: 'uc' })}
  ${caja(120, 140, 120, 28, 'Pila: 101', 'mem')}`, 'La dirección de retorno suele guardarse en la pila; también puede ir en un registro o en la propia subrutina.')}
<p>¿Por qué una pila? Porque una subrutina puede llamar a otra. La última dirección guardada es la primera que se necesita.</p>
<p>CALL y RET son saltos <b>incondicionales</b>: saltan siempre.</p>` },

{ t: 'Rupturas no programadas: interrupciones y excepciones', q: ['n5-7', 'n5-8', 'm5-3'], h: `
<p>Un salto está <b>escrito</b> en el programa. Pero a veces hay que parar sin que el programa lo haya pedido:</p>
${cuadro(['', 'Interrupción', 'Excepción, cepo o <i>trap</i>'], ['La causa viene de', '<b>Fuera</b> de la CPU', '<b>Dentro</b> de la CPU'], ['Ejemplos', 'El disco ha terminado, se ha pulsado una tecla', 'Desbordamiento, instrucción prohibida, acceso a memoria protegida'])}
<h3>¿Cuándo se atienden?</h3>
<p>No a mitad de una instrucción. Cada instrucción lleva <b>al final</b> una pregunta escondida: «¿ha pasado algo?». El temario lo llama <b>bifurcación condicional implícita</b>. Los sucesos activan unos biestables, y la UC los mira en ese momento.</p>
${dibujo(360, 150, 'Al final de cada instrucción se comprueba si hay petición. Si no, sigue la siguiente. Si la hay, se guarda el estado y se salta a la rutina.', `
  ${caja(10, 20, 90, 36, 'Instrucción', 'uc')}${flecha([100, 38, 125, 38])}${caja(125, 20, 110, 36, '¿Petición?')}${flecha([235, 38, 262, 38])}${txt(248, 26, 'no', 'peq')}${caja(262, 20, 90, 36, 'Siguiente', 'uc')}
  ${flecha([180, 56, 180, 95])}${txt(194, 75, 'sí', 'peq')}${caja(90, 95, 180, 40, 'Guardar PC y SR\ny saltar a la rutina', 'mem')}`)}
<h3>¿Adónde se salta?</h3>
<ul><li>A una <b>dirección prefijada</b>, normal en las excepciones.</li><li>A la que indique el propio periférico: <b>interrupción vectorizada</b> (tema 6).</li></ul>
<p>Allí hay un programa del sistema operativo que trata el asunto y luego devuelve el control.</p>
<p class="aviso"><b>Una trampa.</b> La instrucción <code>INT n</code> del 8086 provoca una interrupción, pero está escrita en el programa: es una ruptura <b>programada</b>.</p>` },

{ t: 'Guardar el estado para poder volver', q: ['n5-18', 'n6-8'], h: `
<p>Te llaman por teléfono mientras haces una cuenta larga. Para seguir después necesitas haber apuntado por dónde ibas y los resultados parciales. El programa interrumpido necesita lo mismo.</p>
<p>El <b>estado del computador</b> es todo lo que hay que conservar para que el programa siga <b>como si nada</b>:</p>
<ul><li>el <b>PC</b>, los <b>registros generales</b> y los auxiliares;</li><li>los <b>biestables de estado</b> (Z, N, C, V) y los de E/S (si las interrupciones están permitidas);</li><li>los registros de <b>protección</b> y de mapa de memoria, y el <b>nivel de ejecución</b>.</li></ul>
<p>El contenido del disco no: nadie lo va a perder por atender una interrupción.</p>
<h3>CALL frente a interrupción</h3>
${cuadro(['', 'Se guarda solo', 'Se vuelve con'], ['CALL', 'El <b>PC</b>', 'RET'], ['Interrupción', 'El <b>PC y el SR</b>', 'IRET / RETI'])}
<p>¿Por qué la interrupción guarda también el SR? Porque llega <b>por sorpresa</b>. Podría caer justo entre un COMPARE y su salto; si la rutina cambiase Z, el programa saltaría mal.</p>
<h3>Interrupciones dentro de interrupciones</h3>
${dibujo(360, 180, 'La pila en cuatro momentos: vacía con el programa A; con el estado de A al atender el teclado; con A y teclado al atender el disco; y de nuevo solo A al terminar el disco.', `
  ${linea([5, 145, 355, 145])}
  ${[['Programa A', []], ['Teclado', ['A']], ['Disco', ['A', 'Teclado']], ['Teclado', ['A']]].map(([n, p], i) => `${caja(12 + i * 88, 45, 72, 100, '', 'vacio')}${p.map((e, j) => caja(16 + i * 88, 111 - j * 34, 64, 30, e, j ? 'es' : 'uc', 'peq')).join('')}${txt(48 + i * 88, 30, n, 'peq')}`).join('')}
  ${txt(5, 12, 'Se está ejecutando:', 'ini peq')}${txt(180, 165, 'contenido de la pila, a lo largo del tiempo →', 'peq')}`, 'El último estado que entra es el primero que sale: justo lo que hace falta.')}
<h3>Un registro de estado real: el 68000</h3>
${bits([['T', 'traza', 'uc'], ['0', '', 'gris'], ['S', 'nivel', 'uc'], ['00', '', 'gris'], ['III', 'máscara', 'uc'], ['000', '', 'gris'], ['XNZVC', 'biestables', 'uo']], 'Registro de estado del Motorola 68000: octeto de sistema con T, S y la máscara de interrupciones, y octeto de usuario con X, N, Z, V y C.', 'A la izquierda, el octeto de sistema; a la derecha, el de usuario. Desde el nivel de usuario, el de sistema se puede leer pero no cambiar.')}` },

{ t: 'Encender el computador', q: ['n5-10'], h: `
<p>Al dar la corriente, los registros y la RAM tienen <b>valores al azar</b>. El PC apuntaría a cualquier sitio y ejecutaría basura. Y hay un problema mayor: el sistema operativo está en el disco, y para leer el disco hace falta un programa… que aún no está en memoria.</p>
${dibujo(360, 100, 'Secuencia de arranque: reset, el PC apunta a la ROM, el cargador trae el sistema operativo del disco y se ejecuta.', `
  ${[['Reset', 'uc'], ['PC → ROM', 'mem'], ['Cargador\n(bootstrap)', 'mem'], ['Sistema\noperativo', 'uo']].map(([n, c], i) => `${caja(5 + i * 90, 25, 78, 46, n, c, 'peq')}${i ? flecha([83 + (i - 1) * 90, 48, 95 + (i - 1) * 90, 48]) : ''}`).join('')}`)}
<ol>
<li>La señal de <b>reset</b> pone los registros en valores conocidos, normalmente cero.</li>
<li>El PC queda apuntando a una dirección fija donde hay una <b>ROM</b>, que no se borra al apagar.</li>
<li>En ella hay un programa muy pequeño, el <b>cargador</b> o <i>bootstrap</i>, que sabe hacer una cosa: traer el sistema operativo (o parte de él) del disco a la <b>memoria principal</b>.</li>
<li>Se salta al sistema operativo.</li>
</ol>
<p>Un detalle fino: si el registro de instrucción también se pone a cero, conviene que el código 0 sea <b>NOP</b> (no hacer nada). Así lo primero que «ejecuta» es inofensivo.</p>` },
];
}
