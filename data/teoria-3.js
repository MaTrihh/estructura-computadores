TEORIA[3] = [
{ t: 'Por qué hay tantas memorias distintas', q: ['m3-1', 'm3-2'], h: `
<p>Lo ideal sería una memoria <b>enorme, rapidísima y barata</b>. No existe: la rápida es cara, y la barata y grande es lenta. Toda memoria se describe con esas tres propiedades: <b>coste por bit, tiempo de acceso y capacidad</b>.</p>
${idea('Estudiando haces lo mismo. En la mano, la hoja que lees (registros). En la mesa, los apuntes de hoy (caché). En la estantería, los del curso (memoria principal). En el trastero, los de otros años (disco). Lo que más usas, más cerca.')}
${dibujo(360, 268, 'Pirámide de memoria. De arriba abajo: registros, caché, principal, secundaria y auxiliar. Al bajar hay más capacidad, más lentitud y menos coste por bit.', `
  ${[['Registros', '0,25–0,5 ns', 'uc'], ['Caché', '0,5–25 ns', 'mem'], ['Principal', '80–300 ns', 'mem'], ['Secundaria (disco)', '5–20 ms', 'es'], ['Auxiliar (cinta)', 'minutos', 'es']].map(([n, v, c], i) => `${caja(105 - i * 24, 10 + i * 42, 100 + i * 48, 36, n, c)}${txt(352, 28 + i * 42, v, 'fin peq')}`).join('')}
  ${linea([5, 133, 355, 133], 'puntos')}${txt(8, 122, 'interna ↑', 'ini peq')}${txt(8, 230, 'externa ↓ · Al bajar: más capacidad, más lenta, menos coste por bit', 'ini peq')}`, 'La memoria principal es unas cien mil veces más rápida que ir al disco.')}
<ul>
<li><b>Memoria interna</b> = registros + caché + principal. Es de semiconductores (chips).</li>
<li><b>Memoria externa</b> = secundaria + auxiliar.</li>
<li>Lo que hay en un nivel está <b>también en el inmediatamente inferior</b>. La caché tiene copias de la principal, no cosas nuevas.</li>
</ul>
<h3>La información sube y baja</h3>
<p>Abres un documento: sube del disco a la memoria principal y, de ahí, los trozos que usas suben a la caché y a los registros. El temario lo compara con <b>burbujas</b>. Si lo has modificado, tiene que volver a bajar para guardarse. Si no, la copia se tira sin más: la burbuja explota.</p>
<p>Funciona porque los programas <b>repiten</b>: si acabas de usar algo, es muy probable que lo vuelvas a usar pronto, y también lo que está a su lado.</p>` },

{ t: 'El mapa de memoria', q: ['m3-4', 'n3-3'], h: `
<p>El <b>mapa de memoria</b> es el conjunto de todas las direcciones que el computador <b>puede</b> generar. Depende solo del número de líneas del <b>bus de direcciones</b>, los cables por donde sale la dirección.</p>
<p class="formula">m líneas → 2<sup>m</sup> direcciones, de la 0 a la 2<sup>m</sup> − 1</p>
${idea('El mapa son los números de una calle. Puede haber números del 0 al 65535 y solo unas pocas casas construidas. Los números existen aunque la parcela esté vacía.')}
${dibujo(360, 190, 'Un mapa de 64K: de 0000h a FFFFh. La ROM ocupa los primeros 8K, la RAM otros 16K a partir de 4000h y el resto está libre.', `
  ${caja(130, 10, 110, 22, 'ROM 8K', 'uc', 'peq')}${caja(130, 32, 110, 22, 'libre', 'vacio', 'peq')}${caja(130, 54, 110, 44, 'RAM 16K', 'mem', 'peq')}${caja(130, 98, 110, 82, 'libre', 'vacio', 'peq')}
  ${[['0000h', 16], ['2000h', 38], ['4000h', 60], ['8000h', 104], ['FFFFh', 174]].map(([d, y]) => txt(122, y, d, 'fin mono peq')).join('')}
  ${flecha([262, 10, 262, 180], { doble: true })}${txt(272, 95, '64K = 2¹⁶', 'ini peq')}`, 'Con 16 líneas de dirección hay sitio para 64K, aunque no se instale toda la memoria.')}
<h3>Calcular dónde acaba un módulo</h3>
<p class="formula">Última dirección = primera + tamaño − 1</p>
<p>Estos tamaños salen continuamente. Apréndetelos y harás los problemas mucho más rápido:</p>
${cuadro(['Tamaño', 'Bits', 'En hexadecimal'], ['1K', '10', '400h'], ['4K', '12', '1000h'], ['8K', '13', '2000h'], ['16K', '14', '4000h'], ['32K', '15', '8000h'], ['64K', '16', '10000h'])}
${ejemplo('8K a partir de 6000h', '<p>6000h + 2000h = 8000h es donde empieza <b>lo siguiente</b>. La última es una menos: <b>7FFFh</b>.</p>')}` },

{ t: '¿Un mapa o dos? Memoria y periféricos', q: ['n3-20', 'n3-16'], h: `
<p>Los periféricos también necesitan direcciones: la CPU tiene que poder decir «esto es para la impresora». Hay dos formas de repartirlas.</p>
${dibujo(360, 190, 'Mapa común: un solo mapa donde conviven memoria y E/S. Mapa no común: un mapa grande para memoria y otro pequeño para E/S.', `
  ${txt(80, 14, 'Común', 'negrita')}${caja(30, 28, 100, 110, 'Memoria', 'mem')}${caja(30, 138, 100, 34, 'E/S', 'es')}
  ${txt(265, 14, 'No común', 'negrita')}${caja(185, 28, 80, 144, 'Memoria', 'mem')}${caja(280, 28, 70, 50, 'E/S', 'es')}
  ${linea([157, 10, 157, 180], 'puntos')}`)}
${cuadro(['', 'Mapa común', 'Mapa no común'], ['Cuántos mapas', 'Uno, compartido', 'Dos, independientes'], ['Instrucciones', 'Las de memoria (MOVE, LOAD…)', 'Propias: <b>IN</b> y <b>OUT</b>'], ['Señales extra', 'Ninguna', '<b>MREQ#</b> e <b>IOREQ#</b>, o una sola <b>IO/M#</b>'], ['Pega', 'La E/S quita sitio a la memoria', 'Hacen falta señales e instrucciones propias'])}
<p>En el no común, la dirección 5 de memoria y la 5 de E/S son cosas distintas. Las señales aclaran a cuál te refieres. El mapa de E/S suele ser más pequeño y usa menos líneas.</p>
<p><b>¿Qué significa el #?</b> Que la señal es <b>activa a nivel bajo</b>: actúa cuando vale 0. MREQ# = 0 quiere decir «quiero memoria». Lo verás en casi todas las señales de los chips.</p>` },

{ t: 'Montar una memoria con módulos', q: ['m3-9', 'n3-1', 'n3-4', 'm3-10'], h: `
<p>La memoria se compra en chips. Uno de <b>16K×8</b> tiene 16K posiciones de 8 bits cada una. ¿Y si necesito más? Se combinan de dos formas:</p>
<ul><li><b>En paralelo</b> (al lado): la palabra se hace más <b>ancha</b>. Todos los de una fila se activan a la vez.</li><li><b>En filas</b> (debajo): hay más <b>posiciones</b>. Cada vez se activa una sola fila.</li></ul>
${ejemplo('Una memoria de 32K×16 con chips de 16K×8', `
${dibujo(360, 170, 'Dos filas de dos chips de 16K por 8. Cada fila da 16 bits de ancho y hay dos filas para sumar 32K posiciones.', `
  ${txt(145, 12, 'D15–D8', 'peq')}${txt(255, 12, 'D7–D0', 'peq')}
  ${[0, 1].map((f) => [0, 1].map((c) => caja(95 + c * 110, 24 + f * 62, 100, 48, '16K×8', 'mem')).join('') + txt(85, 48 + f * 62, `fila ${f}`, 'fin peq')).join('')}
  ${flecha([95, 150, 305, 150], { doble: true })}${txt(200, 163, '16 bits de ancho', 'peq')}
  ${flecha([318, 24, 318, 134], { doble: true })}${txt(324, 79, '32K', 'ini peq')}`)}
<p>Chips por fila: 16 ÷ 8 = 2. Filas: 32K ÷ 16K = 2. Total: <b>4 chips</b>.</p>`)}
<p class="formula">Módulos = (bits que quiero ÷ bits del chip) × (posiciones que quiero ÷ posiciones del chip)</p>
<h3>Las patas de un chip</h3>
<ul>
<li><b>Direcciones</b> (A): si tiene 2<sup>k</sup> posiciones, k patas. Uno de 16K = 2<sup>14</sup> tiene A13–A0.</li>
<li><b>Datos</b> (D): una por bit.</li>
<li><b>CS#</b> (<i>chip select</i>): enciende el chip. Si no está activa, el chip no hace caso.</li>
<li><b>OE#</b>: permite sacar el dato (lectura). <b>WE#</b> o WR#: ordena escribir.</li>
</ul>
${cuadro(['Tipo', 'Qué lo distingue', 'Líneas propias'], ['ROM, PROM, EPROM', 'Solo lectura; no se borra al apagar', 'No tiene WE'], ['SRAM (o RAM)', 'Lectura y escritura, rápida', 'WE'], ['DRAM', 'Más barata; hay que <b>refrescarla</b>', 'WE, <b>RAS</b> y <b>CAS</b>: la dirección entra en dos partes, fila y columna'], ['NOVRAM', 'Una RAM con copia permanente', 'WE, <b>Store</b> (guardar la copia) y <b>Recall</b> (recuperarla)'])}
${intenta('<p>¿Cuántos chips de 32K×4 hacen falta para 128K×8?</p>', '<p>Por fila: 8 ÷ 4 = 2. Filas: 128K ÷ 32K = 4. Total: <b>8</b>. Comprobación: 8 × 32K × 4 bits = 128K × 8 bits.</p>')}` },

{ t: 'Decodificar: qué chip contesta', q: ['n3-2', 'm3-6', 'n3-5'], h: `
<p>La CPU pone una dirección en el bus y <b>todos</b> los chips la ven. Solo uno debe responder. Elegirlo es <b>decodificar</b>.</p>
${idea('Un teléfono con prefijo: 959 te lleva a una provincia y el resto del número, a una casa. Los bits de la izquierda eligen el chip y los de la derecha, la casilla dentro del chip.')}
<ul><li><b>Decodificación interna</b>: la hace el chip con sus propias patas.</li><li><b>Decodificación externa</b>: la diseñas tú. Es el problema de examen.</li></ul>
<p>Un <b>decodificador</b> n×2<sup>n</sup> recibe un número por sus n entradas y activa <b>solo la salida con ese número</b>. En el 3×8, si entra 101 se activa la salida 5.</p>
<h3>Método del tamaño básico</h3>
<ol>
<li>Elige un <b>tamaño básico</b> (T<sub>bas</sub>): el del módulo más pequeño, el del más grande o el del que más se repita.</li>
<li>Divide el mapa en trozos de ese tamaño: trozos = 2<sup>m</sup> ÷ T<sub>bas</sub>.</li>
<li>Pon un decodificador con una salida por trozo. A sus entradas van las líneas de <b>más peso</b>.</li>
</ol>
${dibujo(360, 225, 'Con 16 líneas y trozos de 8K, las líneas A15, A14 y A13 entran en un decodificador 3 por 8 y cada salida corresponde a un trozo de 8K.', `
  ${[...'0123456789ABCDEF'].map((_, i) => caja(12 + i * 21, 24, 21, 24, '', i < 3 ? 'uc' : 'mem')).join('')}${txt(43, 12, 'A15–A13: trozo', 'peq')}${txt(215, 12, 'A12–A0: casilla dentro del trozo', 'peq')}
  ${flecha([60, 48, 60, 118, 90, 118], { clase: 'uc' })}
  ${caja(90, 70, 80, 145, 'Decod.\n3×8', 'uc')}
  ${['0000h–1FFFh', '2000h–3FFFh', '4000h–5FFFh', '6000h–7FFFh', '8000h–9FFFh', 'A000h–BFFFh', 'C000h–DFFFh', 'E000h–FFFFh'].map((r, i) => `${flecha([170, 80 + i * 18, 205, 80 + i * 18])}${txt(212, 80 + i * 18, `${i}: ${r}`, 'ini mono peq')}`).join('')}`, '64K ÷ 8K = 8 trozos. Los 3 bits de la izquierda dicen en cuál estás.')}
<h3>Tres casos según el tamaño del chip</h3>
${dibujo(360, 190, 'Chip igual al tamaño básico: salida directa. Chip mayor: varias salidas unidas por una puerta AND. Chip menor: hace falta un segundo decodificador.', `
  ${txt(8, 25, '1. Igual', 'ini peq')}${flecha([110, 25, 245, 25])}${caja(245, 8, 105, 34, 'CS# · 8K', 'mem')}
  ${txt(8, 85, '2. Mayor', 'ini peq')}${flecha([110, 76, 160, 76])}${flecha([110, 94, 160, 94])}${caja(160, 68, 50, 34, 'AND')}${flecha([210, 85, 245, 85])}${caja(245, 68, 105, 34, 'CS# · 16K', 'mem')}
  ${txt(8, 150, '3. Menor', 'ini peq')}${flecha([110, 150, 150, 150])}${caja(150, 130, 60, 42, '2.º\ndecod.', 'uc', 'peq')}${flecha([210, 142, 245, 142])}${caja(245, 125, 105, 34, 'CS# · 4K', 'mem')}${flecha([180, 188, 180, 172])}${txt(188, 183, 'A12', 'ini peq')}`, 'Ejemplo con trozos de 8K.')}
<p>¿Por qué una <b>AND</b> si quiero «uno u otro»? Porque las salidas son activas a nivel <b>bajo</b>. La AND da 0 en cuanto <b>alguna</b> entrada es 0, que es justo «se ha activado una de las dos».</p>
<h3>Completa o incompleta</h3>
<p>En el caso 3 puedes ahorrarte el segundo decodificador y conectar la salida directamente. Funciona, pero A12 no la mira nadie: la misma casilla responde a <b>dos</b> direcciones.</p>
<ul><li><b>Completa</b>: cada casilla tiene <b>una única</b> dirección.</li><li><b>Incompleta</b>: cada casilla tiene varias. Más sencilla, pero solo vale si sobra sitio en el mapa. Con k líneas sin usar, <b>2<sup>k</sup></b> direcciones por casilla.</li></ul>` },

{ t: 'Un problema completo de diseño de memoria', q: [], h: `
<p>Hazlo con lápiz a la vez que lo lees. Es el ejercicio típico.</p>
<section class="ejemplo"><h3>Enunciado</h3><p>Computador con 16 líneas de dirección y datos de 8 bits. Colocar una ROM de 8K×8 a partir de 0000h, una RAM de 16K×8 a partir de 4000h y un módulo de 4K×8 a partir de E000h.</p></section>
<h3>Paso 1. Los rangos</h3>
${cuadro(['Módulo', 'Tamaño', 'Desde', 'Hasta'], ['ROM 8K', '2000h', '0000h', '1FFFh'], ['RAM 16K', '4000h', '4000h', '7FFFh'], ['Módulo 4K', '1000h', 'E000h', 'EFFFh'])}
<h3>Paso 2. Tamaño básico</h3>
<p>Cojo 8K. Trozos: 64K ÷ 8K = <b>8</b> → decodificador <b>3×8</b> con A15, A14 y A13.</p>
<h3>Paso 3. ¿Qué trozos ocupa cada uno?</h3>
<p>El trozo i empieza en i × 2000h. La ROM ocupa el <b>0</b>. La RAM, el <b>2</b> (4000h) y el <b>3</b> (6000h). El de 4K, <b>medio 7</b> (E000h).</p>
<h3>Paso 4. Conectar</h3>
${dibujo(360, 235, 'La salida 0 va a la ROM; las salidas 2 y 3 pasan por una AND a la RAM; la salida 7 habilita un segundo decodificador con A12, cuya salida 0 va al módulo de 4K.', `
  ${caja(45, 10, 75, 215, 'Decod.\n3×8', 'uc')}${['A15', 'A14', 'A13'].map((a, i) => `${txt(4, 95 + i * 22, a, 'ini peq')}${flecha([30, 95 + i * 22, 45, 95 + i * 22])}`).join('')}
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => txt(112, 25 + i * 26, i, 'peq')).join('')}
  ${flecha([120, 25, 250, 25])}${caja(250, 8, 105, 38, 'ROM 8K\nA12–A0', 'mem', 'peq')}
  ${flecha([120, 77, 165, 77])}${flecha([120, 103, 165, 103])}${caja(165, 70, 45, 40, 'AND')}${flecha([210, 90, 250, 90])}${caja(250, 71, 105, 38, 'RAM 16K\nA13–A0', 'mem', 'peq')}
  ${flecha([120, 207, 160, 207])}${caja(160, 180, 55, 45, 'Decod.\n1×2', 'uc', 'peq')}${flecha([187, 158, 187, 180])}${txt(187, 148, 'A12', 'peq')}${flecha([215, 190, 250, 190])}${caja(250, 171, 105, 38, 'Módulo 4K\nA11–A0', 'mem', 'peq')}`)}
<p>Además, a la ROM le llega solo la señal de lectura; a la RAM, lectura y escritura.</p>
<h3>Paso 5. Comprobar con una dirección</h3>
<p>5ABCh en binario empieza por <b>010</b>1… Los tres primeros bits son 010 = 2 → salida 2 → AND → RAM. Y 5ABCh está entre 4000h y 7FFFh. Correcto.</p>
<p class="aviso"><b>Si el mapa es no común</b>, se hacen dos diseños separados: MREQ# habilita el decodificador de memoria e IOREQ# el de E/S.</p>` },

{ t: 'Memoria virtual: parecer más grande', q: ['m3-7', 'n3-8', 'n3-19'], h: `
<p>¿Cómo se ejecuta un programa que <b>no cabe</b> en la memoria principal? Teniendo dentro solo los trozos que se usan ahora y el resto en disco.</p>
${idea('Tu mesa es pequeña y el temario enorme. Tienes encima los folios de hoy; cuando necesitas otro, vas a la carpeta, lo traes y, si no cabe, devuelves uno que ya no usas.')}
<p>Antes esto lo organizaba quien programaba, a mano, con <b>overlays</b>. En 1961, en Manchester, lo automatizaron. Es <b>transparente</b>: el programa cree que toda la memoria está ahí.</p>
${dibujo(360, 235, 'La CPU pide una dirección a la MMU. Si está en memoria principal, se accede. Si no, la MMU avisa al sistema operativo, que la trae del disco.', `
  ${caja(5, 20, 70, 40, 'CPU', 'uc')}${flecha([75, 40, 125, 40])}${txt(100, 26, 'dir.', 'peq')}
  ${caja(125, 10, 100, 60, 'MMU\n¿está?', 'uc')}
  ${flecha([225, 40, 262, 40])}${txt(243, 26, 'sí', 'negrita')}${caja(262, 10, 93, 60, 'Memoria\nprincipal', 'mem')}
  ${flecha([175, 70, 175, 115])}${txt(198, 92, 'no', 'negrita')}${caja(110, 115, 130, 40, 'Sistema operativo', 'uo')}
  ${flecha([175, 155, 175, 188])}${caja(110, 188, 130, 38, 'Disco', 'es')}
  ${flecha([240, 207, 308, 207, 308, 70])}${txt(298, 170, 'trae el\ntrozo', 'fin peq')}`)}
<ul>
<li><b>MMU</b> (unidad de manejo de memoria): <b>hardware</b>. Traduce la dirección del programa a la dirección real y descubre si falta el trozo.</li>
<li><b>Sistema operativo</b>: <b>software</b>. Lleva la lista de lo que hay en cada sitio, trae lo que falta y decide qué se va.</li>
</ul>
<p>Por eso se dice que la memoria virtual es <b>hardware y software</b>.</p>
<h3>Páginas y TLB</h3>
<p>El trozo de tamaño fijo se llama <b>página</b>. La <b>tabla de páginas</b> apunta dónde está cada una. Mirar esa tabla en cada acceso sería lento, así que una memoria pequeñita, la <b>TLB</b>, recuerda las últimas traducciones.</p>
${ejemplo('Traducir una dirección', `<p>Páginas de 1000 posiciones (redondeo para verlo fácil). El programa pide la 2345: página <b>2</b>, posición <b>345</b> dentro de ella.</p>${cuadro(['Página', '¿Dónde está?'], ['0', 'Hueco 5 de memoria'], ['1', 'En disco'], ['2', 'Hueco 7 de memoria'])}<p>La página 2 está en el hueco 7 → dirección real <b>7345</b>. Si hubiera pedido la 1345, la página 1 está en disco: avisa al S.O. y toca esperar.</p>`)}` },

{ t: 'Memoria caché: parecer más rápida', q: ['m3-5', 'n3-7', 'm3-8'], h: `
<p>La CPU es mucho más rápida que la memoria principal y pasaría casi todo el tiempo esperando. La <b>caché</b> es una memoria pequeña y muy rápida (de SRAM) que guarda <b>copias</b> de lo que se está usando.</p>
<ul><li>Si lo que pide la CPU está en la caché: <b>acierto</b>. Llega enseguida.</li><li>Si no: <b>fallo</b>. Hay que ir a la principal, y de paso se copia en la caché para la próxima vez.</li></ul>
<p>No se copia un dato suelto, sino un <b>bloque</b> o línea de unos pocos bytes, porque probablemente harán falta los vecinos.</p>
${ejemplo('¿Tanto se nota?', `<p>Caché: 10 ns. Memoria principal: 200 ns. Aciertos: 95 %. En serie, siempre se mira la caché y, en el 5 % de fallos, además la principal:</p>
<p class="formula">Tiempo medio = 10 + 0,05 × 200 = 20 ns</p>
<p>De 200 a 20: diez veces más rápido con una memoria diminuta. Lo normal es superar el <b>90 %</b> de aciertos.</p>`)}
<p>La gestiona <b>solo el hardware</b>. No hay tiempo para ejecutar un programa que decida qué guardar.</p>
<h3>No la confundas con la virtual</h3>
${cuadro(['', 'Caché', 'Memoria virtual'], ['Problema que resuelve', 'La principal es <b>lenta</b>', 'La principal es <b>pequeña</b>'], ['Entre qué niveles', 'CPU y principal', 'Principal y disco'], ['Quién la gestiona', 'Hardware', 'Hardware (MMU) y software (S.O.)'], ['¿Aumenta el espacio de trabajo?', '<b>No</b>', 'Sí'])}
<p>Las dos son transparentes: el programa no se entera de que existen.</p>` },

{ t: 'Caché en serie y en paralelo', q: ['m3-3', 'n3-6'], h: `
<p>¿Dónde se enchufa la caché? Hay dos opciones y se deducen la una de la otra: piensa <b>a quién se le pregunta primero</b>.</p>
${dibujo(360, 215, 'Serie: la CPU pregunta a la caché y solo si falla la caché pregunta a la memoria principal. Paralelo: la CPU pregunta a la vez a las dos.', `
  ${txt(85, 14, 'En serie', 'negrita')}${caja(35, 30, 100, 34, 'CPU', 'uc')}${flecha([85, 64, 85, 90], { doble: true })}${caja(35, 90, 100, 34, 'Caché', 'mem')}${flecha([85, 124, 85, 165], { doble: true })}${txt(92, 145, 'solo si falla', 'ini peq')}${caja(35, 165, 100, 40, 'Principal', 'mem')}
  ${linea([185, 10, 185, 205], 'puntos')}
  ${txt(275, 14, 'En paralelo', 'negrita')}${caja(225, 30, 100, 34, 'CPU', 'uc')}${linea([275, 64, 275, 100])}${flecha([275, 100, 233, 100, 233, 165], { doble: false })}${flecha([275, 100, 318, 100, 318, 165])}${caja(200, 165, 70, 40, 'Caché', 'mem')}${caja(280, 165, 75, 40, 'Principal', 'mem')}${txt(275, 135, 'a la vez', 'peq')}`)}
${cuadro(['', 'Serie', 'Paralelo'], ['Si acierta', 'La principal ni se entera', 'Hay que decirle a la principal que cancele'], ['Si falla', 'Se ha <b>perdido tiempo</b> mirando la caché', 'No se pierde: ya estaba en marcha'], ['Bus de memoria', 'Libre casi siempre', '<b>Ocupado en cada petición</b>'], ['¿Se puede quitar?', 'No: está en medio', 'Sí'], ['Montaje', 'Dos buses, más complicado', 'Un bus, más sencillo'])}
<p>Con <b>varios procesadores</b> compartiendo la misma memoria, lo que importa es no atascar el bus. Por eso la que se usa en sistemas paralelos es, aunque suene a trabalenguas, la caché <b>en serie</b>.</p>` },

{ t: 'Traer bloques más deprisa: memoria ancha y entrelazada', q: ['n3-15'], h: `
<p>Cuando hay un fallo, se trae un bloque entero. Si la memoria da las palabras de una en una, la espera es larga. Se arregla de dos formas:</p>
<ul><li><b>Memoria ancha</b>: se ponen más cables y se traen varias palabras de golpe. Rápida y cara.</li><li><b>Memoria entrelazada</b>: la memoria se reparte en <b>bancos</b> independientes. Los cables son los mismos, pero mientras un banco prepara su dato, los demás preparan el suyo.</li></ul>
${dibujo(360, 170, 'Sin entrelazar, cuatro accesos uno detrás de otro. Entrelazada, los cuatro bancos trabajan solapados y se tarda mucho menos.', `
  ${txt(5, 12, 'Sin entrelazar', 'ini negrita')}${[0, 1, 2, 3].map((i) => caja(5 + i * 87, 24, 87, 24, `dato ${i}`, 'mem', 'peq')).join('')}
  ${txt(5, 72, 'Entrelazada, 4 bancos', 'ini negrita')}${[0, 1, 2, 3].map((i) => caja(5 + i * 18, 84 + i * 20, 87, 18, `banco ${i}`, 'mem', 'peq')).join('')}
  ${flecha([160, 110, 345, 110], { clase: 'uc' })}${txt(252, 97, 'tiempo ahorrado', 'peq')}`)}
${idea('Con una tostadora de una ranura, cuatro tostadas van una detrás de otra. Con cuatro tostadoras las pones casi a la vez, y las recoges según van saltando.')}
<h3>¿En qué banco está cada dirección?</h3>
<p>Con 4 bancos hacen falta 2 bits para elegir uno. La diferencia es <b>qué bits</b>:</p>
${cuadro(['', 'Orden inferior', 'Orden superior'], ['Eligen el banco', 'Los bits de <b>menos</b> peso', 'Los de <b>más</b> peso'], ['Banco 0', '0, 4, 8, 12', '0, 1, 2, 3'], ['Banco 1', '1, 5, 9, 13', '4, 5, 6, 7'], ['Banco 2', '2, 6, 10, 14', '8, 9, 10, 11'], ['Banco 3', '3, 7, 11, 15', '12, 13, 14, 15'], ['Direcciones seguidas', 'En bancos <b>distintos</b>: se solapan', 'En el <b>mismo</b> banco'])}
<p>Para traer un bloque de direcciones seguidas interesa el orden <b>inferior</b>. Truco: el banco es el resto de dividir la dirección entre el número de bancos.</p>
${intenta('<p>¿En qué banco está la dirección 6 en cada caso?</p>', '<p>6 = 01 10 en binario. Inferior: los bits de la derecha, 10 → <b>banco 2</b> (6 ÷ 4, resto 2). Superior: los de la izquierda, 01 → <b>banco 1</b>.</p>')}` },

{ t: 'Protección: que nadie toque lo ajeno', q: ['n3-11', 'n3-10'], h: `
<p>En tu ordenador hay decenas de programas a la vez. Ninguno debe leer ni estropear lo de otro. El problema: mientras se ejecuta un programa de usuario, el sistema operativo <b>no se está ejecutando</b>, así que no puede vigilar. Tiene que hacerlo el <b>hardware</b>.</p>
<ol><li>El hardware comprueba cada acción. Si está prohibida, <b>no la hace</b> y provoca una <b>excepción</b>.</li><li>La excepción pone en marcha el S.O., que <b>decide</b> (normalmente, cerrar el programa).</li></ol>
<h3>Dos niveles de ejecución</h3>
${dibujo(360, 145, 'Del nivel de usuario se pasa al de núcleo solo mediante una interrupción. Del núcleo se vuelve al terminar.', `
  ${caja(10, 35, 125, 70, 'Usuario\n(restringido)', 'gris')}${caja(225, 35, 125, 70, 'Núcleo\n(puede todo)', 'uc')}
  ${flecha([135, 55, 225, 55], { clase: 'uc' })}${txt(180, 40, 'interrupción', 'peq')}${flecha([225, 88, 135, 88])}${txt(180, 103, 'retorno', 'peq')}`, 'La única puerta de entrada al núcleo es una interrupción.')}
<p>En nivel de <b>usuario</b> no se puede tocar la E/S, ni toda la memoria, ni usar todas las instrucciones. En nivel de <b>núcleo</b>, sí: es el del S.O. El nivel lo marcan uno o varios bits del registro de estado, que el usuario no puede cambiar.</p>
<p>La <b>tabla de interrupciones</b>, que dice adónde se salta, también tiene que estar protegida. Si un programa la modificase, conseguiría ejecutar su código con todos los permisos.</p>
<h3>Proteger la memoria</h3>
${dibujo(360, 180, 'Registros de borde: la franja del proceso está entre un borde inferior y uno superior. Una dirección dentro es válida, una de fuera da error.', `
  ${caja(110, 10, 110, 160, '', 'vacio')}${caja(110, 55, 110, 60, 'Mi programa', 'mem')}
  ${txt(102, 55, 'borde: 4000', 'fin peq')}${txt(102, 115, 'borde: 5000', 'fin peq')}
  ${flecha([285, 85, 220, 85], { clase: 'bien' })}${txt(292, 85, '4500 ✓', 'ini peq')}${flecha([285, 145, 220, 145], { clase: 'mal' })}${txt(292, 145, '5300 ✗', 'ini peq')}`, 'Registros de borde: un comparador revisa cada acceso.')}
<ul>
<li><b>Registros de borde</b>: dos registros con el principio y el final de tu franja. Sirven si la memoria del programa es un trozo continuo. Los carga el S.O. con <b>instrucciones privilegiadas</b>, para que nadie se amplíe el terreno.</li>
<li><b>Cerrojo y clave</b>: la memoria se divide en bloques, cada uno con su cerrojo, y cada proceso lleva una clave. Permite matizar: leer sí, escribir no.</li>
</ul>
<h3>Con memoria virtual</h3>
<ul><li><b>Un mapa por proceso</b>: cada uno tiene su tabla de páginas, así que ni siquiera puede nombrar lo de otro. Para compartir, se hace que dos tablas apunten al mismo sitio.</li><li><b>Un mapa común</b>: todos ven el mismo espacio y se usa cerrojo y clave por página o segmento.</li></ul>` },

{ t: 'Los chips de memoria', q: ['n3-9', 'n3-12'], h: `
<h3>Estática y dinámica</h3>
${cuadro(['', 'SRAM (estática)', 'DRAM (dinámica)'], ['Guarda el bit en', 'Un biestable', 'Un condensador, que se descarga'], ['Refresco', 'No', '<b>Sí</b>, cada poco'], ['Velocidad', '5 veces más rápida', 'Más lenta'], ['Tamaño y precio', 'El doble de grande y de cara', 'Pequeña y barata'], ['Se usa en', '<b>Caché</b>', '<b>Memoria principal</b>'])}
<h3>Mejorar la DRAM</h3>
<p>Casi todos los nombres raros son la misma DRAM con un truco para entregar antes los datos:</p>
<ul>
<li><b>FPM</b>: si el siguiente dato está en la misma página, tarda la mitad. <b>EDO</b> y <b>BEDO</b> lo mejoran.</li>
<li><b>SDRAM</b>: va <b>sincronizada</b> con el reloj del sistema y evita esperas.</li>
<li><b>DDR</b>: envía datos <b>dos veces por ciclo</b> de reloj.</li>
<li><b>RDRAM</b> (Rambus): rapidísima y muy cara.</li>
<li><b>VRAM</b>: para vídeo. Dos dispositivos pueden usarla a la vez.</li>
</ul>
${dibujo(360, 125, 'En cuatro ciclos de reloj, SDRAM transmite cuatro datos, uno por flanco de subida, y DDR ocho, uno por cada flanco.', `
  ${txt(5, 21, 'Reloj', 'ini peq')}<polyline class="onda" points="70 32 ${[0, 1, 2, 3].map((n) => { const x = 74 + n * 70; return `${x} 32 ${x} 10 ${x + 35} 10 ${x + 35} 32`; }).join(' ')} 354 32"/>
  ${txt(5, 62, 'SDRAM', 'ini peq')}${[0, 1, 2, 3].map((n) => caja(74 + n * 70, 48, 32, 28, `d${n + 1}`, 'mem', 'peq')).join('')}
  ${txt(5, 104, 'DDR', 'ini peq')}${[0, 1, 2, 3, 4, 5, 6, 7].map((n) => caja(74 + n * 35, 90, 32, 28, `d${n + 1}`, 'mem', 'peq')).join('')}`, 'SDRAM aprovecha solo el flanco de subida (cuando el reloj sube). DDR aprovecha los dos y envía el doble.')}
${ejemplo('MHz efectivos', '<p>Un módulo DDR con reloj físico de 133 MHz rinde como uno normal de <b>266 MHz</b>. ¿Por qué no subir el reloj y ya está? Porque cuanto más rápido es el reloj físico, más difícil y caro es fabricarlo.</p>')}
<h3>Los módulos</h3>
<p>Los chips van soldados en una plaquita. En un <b>SIMM</b>, los contactos de las dos caras están unidos y valen por uno. En un <b>DIMM</b> son independientes: el doble de conexiones, para buses de 64 bits. <b>SO-DIMM</b> es la versión corta para portátiles.</p>
<p>Las tecnologías nuevas (PCM, STT-RAM, RRAM, memristor) buscan lo mismo: rapidez de RAM <b>sin perder los datos al apagar</b>. La mayoría guarda el bit como una resistencia alta o baja.</p>` },

{ t: 'Cintas, discos y discos ópticos', q: ['n3-18', 'n3-17', 'n3-13', 'n3-14'], h: `
<h3>Secuencial o directo</h3>
<p>En una <b>cinta</b>, para llegar al final hay que pasar por todo lo anterior: acceso <b>secuencial</b>. Barata, buena para copias de seguridad. Graba 9 pistas a la vez (8 bits y la paridad) y deja huecos, los <b>IRG</b>, para poder frenar entre registros. En un <b>disco</b> la cabeza va derecha a la zona: acceso <b>directo</b>.</p>
<h3>Cómo se organiza un disco</h3>
${dibujo(360, 200, 'Un disco con pistas circulares, un sector marcado y la cabeza sobre una pista. Al lado, varios platos: las pistas alineadas forman un cilindro.', `
  ${[80, 62, 44, 26].map((r) => `<circle cx="95" cy="98" r="${r}" class="linea"/>`).join('')}<circle cx="95" cy="98" r="5" class="punto"/>
  <path d="M95 36A62 62 0 0 1 138.8 54.2L126.1 66.9A44 44 0 0 0 95 54Z" class="mem"/>${txt(116, 48, 'sector', 'peq')}
  ${txt(95, 192, 'pista = un círculo', 'peq')}
  ${[0, 1, 2].map((i) => `<ellipse cx="275" cy="${50 + i * 45}" rx="72" ry="17" class="gris"/><ellipse cx="275" cy="${50 + i * 45}" rx="44" ry="10" class="linea uc"/>`).join('')}
  ${linea([231, 50, 231, 140], 'puntos uc')}${linea([319, 50, 319, 140], 'puntos uc')}${txt(275, 192, 'cilindro (en azul)', 'peq')}`)}
<ul>
<li><b>Pista</b>: cada círculo. <b>Sector</b>: un trozo de pista; es lo mínimo que se transfiere (normalmente 512 bytes).</li>
<li><b>Cilindro</b>: las pistas alineadas de todos los platos. Se leen todas <b>sin mover el brazo</b>.</li>
<li>La cabeza no toca el disco: vuela sobre el aire que mueve al girar. Una mota de polvo es enorme a su lado.</li>
</ul>
<p class="formula">Tiempo de acceso = búsqueda (mover el brazo) + latencia (esperar a que pase el sector)</p>
${ejemplo('Latencia media a 7200 rpm', '<p>7200 vueltas por minuto = 120 por segundo → una vuelta tarda 1 ÷ 120 = 8,3 ms. De media hay que esperar media vuelta: <b>4,2 ms</b>. Con una búsqueda de 9 ms, el acceso ronda los 13 ms. En ese tiempo la memoria principal hace más de 40 000 accesos.</p>')}
<h3>RAID: varios discos por si uno falla</h3>
${dibujo(360, 165, 'RAID 1: dos discos iguales. RAID 3: tres discos de datos y uno de paridad. RAID 5: la paridad está repartida entre todos los discos.', `
  ${txt(45, 12, 'RAID 1', 'negrita')}${[0, 1].map((d) => ['A', 'B', 'C'].map((v, f) => caja(12 + d * 36, 26 + f * 32, 30, 28, v, 'mem')).join('')).join('')}
  ${txt(160, 12, 'RAID 3', 'negrita')}${[0, 1, 2].map((f) => [0, 1, 2].map((d) => caja(103 + d * 36, 26 + f * 32, 30, 28, d === 2 ? 'P' : 'ABCDEF'[f * 2 + d], d === 2 ? 'uo' : 'mem')).join('')).join('')}
  ${txt(293, 12, 'RAID 5', 'negrita')}${['ABP', 'CPD', 'PEF'].map((s, f) => [...s].map((v, d) => caja(238 + d * 36, 26 + f * 32, 30, 28, v, v === 'P' ? 'uo' : 'mem')).join('')).join('')}
  ${txt(45, 140, 'espejo', 'peq')}${txt(160, 140, 'un disco solo\npara redundancia', 'peq')}${txt(293, 140, 'redundancia\nrepartida', 'peq')}`, 'Cada columna es un disco. P es la información redundante que permite reconstruir el que falle.')}
<p>RAID 3 va bien con ficheros grandes. RAID 5 es de uso general, pero penaliza las escrituras pequeñas: hay que leer la redundancia, recalcularla y volver a escribirla.</p>
<h3>Discos ópticos</h3>
<p>Un <b>láser</b> se refleja de manera distinta según haya un 0 o un 1. No hay roce ni les afectan los imanes.</p>
${cuadro(['Tipo', 'Quién lo graba'], ['CD-ROM, DVD-ROM, BD', 'La fábrica, con un <b>molde</b>'], ['CD-R, DVD±R', 'Tú, <b>una sola vez</b>'], ['CD-RW, DVD±RW, DVD-RAM', 'Tú, <b>muchas veces</b>'])}
<p>En un Blu-ray cabe más porque el láser azul tiene menor longitud de onda: hace marcas más pequeñas.</p>` },
];
