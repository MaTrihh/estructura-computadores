TEORIA[4] = [
{ t: 'La unidad operativa por fuera', q: ['m4-7', 'n4-17'], h: `
<p>La <b>unidad operativa</b> (UO o ALU) es la calculadora del computador. La unidad de control le dice qué operación toca y ella la hace.</p>
${dibujo(360, 205, 'El banco de registros envía dos operandos al operador, el resultado vuelve al banco y el operador actualiza los biestables de estado Z, N, C y V.', `
  ${caja(10, 45, 100, 90, 'Banco de\nregistros', 'uo')}
  ${flecha([110, 70, 165, 70], { clase: 'uo' })}${flecha([110, 110, 165, 110], { clase: 'uo' })}${txt(137, 90, 'datos', 'peq')}
  ${caja(165, 45, 90, 90, 'Operador', 'uo')}
  ${flecha([210, 135, 210, 165, 60, 165, 60, 135], { clase: 'uo' })}${txt(135, 180, 'resultado', 'peq')}
  ${flecha([255, 90, 290, 90])}${['Z', 'N', 'C', 'V'].map((b, i) => caja(290, 42 + i * 25, 40, 22, b, 'uc')).join('')}${txt(310, 160, 'biestables\nde estado', 'peq')}
  ${flecha([210, 15, 210, 45], { clase: 'uc' })}${txt(218, 18, 'qué operación (de la UC)', 'ini peq')}`)}
<h3>Cuatro formas de hacer una operación</h3>
<p>Una multiplicación puede salir de un circuito dedicado o de un programa que suma muchas veces. De más rápida a más lenta:</p>
<ol>
<li><b>Circuito combinacional</b>: entran los datos y sale el resultado, en una sola fase.</li>
<li><b>Circuito secuencial con control propio</b>: va por pasos y se dirige solo.</li>
<li><b>Circuito secuencial dirigido por la UC</b> de la CPU.</li>
<li><b>Un programa</b>: lo escribes tú con las instrucciones que haya.</li>
</ol>
<p>Si el computador no tiene circuito para dividir, <b>puede dividir igualmente</b>: por programa.</p>
<h3>Tipos de operadores</h3>
${cuadro(['Según…', 'Tipos'], ['Cuántas operaciones hace', '<b>General</b> (varias) o <b>especializado</b> (una)'], ['Cómo está hecho', '<b>Combinacional</b> (una fase) o <b>secuencial</b> (varias, con memoria)'], ['Cuántos operandos', '<b>Monádico</b> (uno: negar) o <b>diádico</b> (dos: sumar)'], ['Cuántas cifras a la vez', '<b>Serie</b> (de una en una) o <b>paralelo</b> (todas)'])}
<p>Un operador <b>serie</b> tiene que recordar por dónde va, así que es secuencial. Por eso todo operador combinacional es <b>paralelo</b>.</p>
<h3>El retardo de las puertas</h3>
<p>Los circuitos no son instantáneos. Si una puerta NAND, NOR o NOT tarda <b>a</b>, una AND u OR tarda <b>2a</b> y una XOR, <b>3a</b>. El valor de «a» depende de la tecnología: 10 ns en TTL estándar, 1 ns en CMOS.</p>` },

{ t: 'Desplazamientos y operaciones lógicas', q: ['m4-1', 'n4-4', 'n4-5'], h: `
<p>Desplazar es mover todos los bits hacia un lado. La única duda es <b>qué se mete en el hueco</b>, y eso distingue los tres tipos.</p>
${dibujo(360, 205, 'Desplazamiento a la izquierda de 1001 0110. Lógico: entra un 0. Circular: el bit que sale entra por el otro lado.', `
  ${txt(5, 12, 'Lógico a la izquierda: entra un 0', 'ini peq')}
  ${[...'10010110'].map((b, i) => caja(60 + i * 28, 24, 28, 28, b, i ? 'uo' : 'mal', 'mono')).join('')}
  ${[...'00101100'].map((b, i) => caja(60 + i * 28, 62, 28, 28, b, i === 7 ? 'uc' : 'uo', 'mono')).join('')}${flecha([325, 76, 286, 76], { clase: 'uc' })}${txt(335, 76, '0')}${flecha([58, 38, 25, 38], { clase: 'mal' })}
  ${txt(5, 117, 'Circular a la izquierda: lo que sale vuelve a entrar', 'ini peq')}
  ${[...'10010110'].map((b, i) => caja(60 + i * 28, 129, 28, 28, b, i ? 'uo' : 'uc', 'mono')).join('')}
  ${[...'00101101'].map((b, i) => caja(60 + i * 28, 167, 28, 28, b, i === 7 ? 'uc' : 'uo', 'mono')).join('')}${flecha([58, 143, 30, 143, 30, 201, 320, 201, 320, 181, 286, 181], { clase: 'uc' })}`)}
<h3>Aritmético: multiplicar y dividir por 2</h3>
<p>En decimal, añadir un cero a la derecha multiplica por 10. En binario, <b>multiplica por 2</b>. Mover a la derecha <b>divide entre 2</b>. Hay que <b>respetar el signo</b>, y eso depende de la representación:</p>
${cuadro(['', 'A la izquierda (× 2)', 'A la derecha (÷ 2)'], ['C2', 'Entra un 0', 'Entra una <b>copia del signo</b>'], ['Signo-magnitud', 'El signo no se mueve; entra un 0', 'El signo no se mueve; entra un 0 detrás de él'])}
${ejemplo('−24 ÷ 2 en C2', '<p>−24 = 1110 1000. Muevo a la derecha y copio el 1 del signo: <b>1111 0100</b> = −128 + 64 + 32 + 16 + 4 = <b>−12</b>. Si hubiera metido un 0, saldría 0111 0100 = +116.</p>')}
<h3>Cuidado con el desbordamiento</h3>
<p>A la izquierda, el número crece y puede no caber. 96 = 0110 0000 en C2; al duplicarlo queda 1100 0000 = −64. En complemento se detecta porque <b>los dos primeros bits eran distintos</b> (0 y 1). En signo-magnitud, porque <b>sale un 1</b> de la magnitud.</p>
<p>Un desplazamiento puede ser también <b>concatenado</b>: dos registros, o un registro y el acarreo, se mueven como si fueran uno solo.</p>
<h3>Operaciones lógicas</h3>
<p>Trabajan <b>bit a bit</b>, sin acarreos: NOT (invierte), AND (1 si los dos son 1), OR (1 si alguno es 1), XOR (1 si son distintos).</p>
${ejemplo('Para qué sirven', `${cuadro(['Quiero…', 'Uso', 'Con 1011 0110'], ['Quedarme con los 4 últimos bits', 'AND con 0000 1111', '0000 0110'], ['Poner a 1 el último bit', 'OR con 0000 0001', '1011 0111'], ['Invertir los 4 primeros', 'XOR con 1111 0000', '0100 0110'])}`)}` },

{ t: 'Cambiar y extender el signo', q: ['m4-2', 'n4-1', 'n4-2', 'n4-3'], h: `
<h3>Cambiar de signo</h3>
<ul><li><b>Signo-magnitud</b>: invierte el primer bit.</li><li><b>C1</b>: invierte todos. <b>C2</b>: invierte todos y suma 1.</li><li><b>Exceso 2<sup>n−1</sup></b>: igual que en C2.</li><li><b>Coma flotante</b>: cambia el signo de la mantisa. El exponente no se toca.</li></ul>
<h3>Extender el signo</h3>
<p>Quiero guardar un número de 4 bits en un registro de 8 <b>sin que cambie su valor</b>. ¿Qué pongo en los huecos de la izquierda? En decimal pondrías ceros: 25 = 0025. Con negativos ya no vale siempre.</p>
${dibujo(360, 205, 'El 1010 en complemento a 2 pasa a 1111 1010 copiando el signo. En signo-magnitud pasa a 1000 0010.', `
  ${txt(5, 12, 'C2: se copia el primer bit (−6)', 'ini peq')}
  ${[...'1010'].map((b, i) => caja(188 + i * 32, 24, 32, 28, b, i ? 'uo' : 'uc', 'mono')).join('')}
  ${[...'11111010'].map((b, i) => caja(60 + i * 32, 64, 32, 28, b, i < 4 ? 'uc' : 'uo', 'mono')).join('')}
  ${txt(5, 117, 'Signo-magnitud: el signo se va delante y se rellena con ceros (−2)', 'ini peq')}
  ${[...'1010'].map((b, i) => caja(188 + i * 32, 129, 32, 28, b, i ? 'uo' : 'uc', 'mono')).join('')}
  ${[...'10000010'].map((b, i) => caja(60 + i * 32, 169, 32, 28, b, i === 0 ? 'uc' : i < 5 ? 'gris' : 'uo', 'mono')).join('')}`)}
${cuadro(['Sistema', 'Se rellena con'], ['Sin signo', 'Ceros'], ['Signo-magnitud', 'El signo al primer bit; en medio, ceros'], ['C1 y C2', 'Copias del bit de signo'], ['Exceso, <b>mismo Z</b>', 'Ceros <b>siempre</b>'], ['Exceso 2<sup>n−1</sup> → 2<sup>m−1</sup>', 'El primer bit se queda delante; el resto de huecos y su sitio antiguo, con su <b>inverso</b>'])}
<h3>Entender el exceso</h3>
<p>Si el exceso no cambia, el número guardado (valor + Z) es el mismo: ceros a la izquierda y ya está. Si el exceso crece, hay que sumar la diferencia, y la regla del inverso es un atajo para hacerlo.</p>
${ejemplo('1011 en exceso 8 → 8 bits en exceso 128', '<p>1011 = 11 → vale 11 − 8 = <b>+3</b>. En exceso 128 se guarda 3 + 128 = 131 = <b>1000 0011</b>. Con el atajo: el primer 1 delante; los cuatro huecos siguientes con su inverso, 0000; y el resto, 011. Sale lo mismo.</p>')}
<p>En <b>coma flotante</b> se extienden mantisa y exponente <b>por separado</b>, cada uno con su regla.</p>` },

{ t: 'Una ALU por dentro', q: ['n4-15'], h: `
<p>¿Cómo sabe una ALU si tiene que sumar o hacer una AND? No lo sabe: <b>lo calcula todo a la vez</b> y luego se escoge un resultado.</p>
${dibujo(360, 190, 'ALU de un bit: a y b entran a la vez en una puerta AND, una OR y un sumador. Un multiplexor elige qué resultado sale según la operación.', `
  ${txt(15, 65, 'a', 'negrita')}${txt(15, 115, 'b', 'negrita')}
  ${[30, 88, 146].map((y) => flecha([25, 65, 60, y, 90, y])).join('')}${[42, 100, 158].map((y) => flecha([25, 115, 60, y, 90, y])).join('')}
  ${caja(90, 18, 80, 36, 'AND', 'uo')}${caja(90, 76, 80, 36, 'OR', 'uo')}${caja(90, 134, 80, 36, 'Sumador', 'uo')}
  ${[36, 94, 152].map((y) => flecha([170, y, 230, y])).join('')}
  ${caja(230, 18, 60, 152, 'Multi-\nplexor')}${flecha([290, 94, 325, 94])}${txt(332, 66, 'resul-\ntado', 'peq')}
  ${flecha([260, 188, 260, 170], { clase: 'uc' })}${txt(252, 182, 'operación', 'fin peq')}`, 'Un multiplexor es un selector: deja pasar solo una de sus entradas.')}
<p>Poniendo 32 de estas en fila, con el acarreo de cada una pasando a la siguiente, tienes una <b>ALU de 32 bits</b>.</p>
<p>Un truco bonito: para restar a − b no hace falta un restador. Se invierte b y se mete un 1 como acarreo inicial. Eso es a + (complemento a 2 de b).</p>
<h3>Chips que se vendían hechos</h3>
<ul>
<li><b>74181</b>: una ALU <b>combinacional</b> de <b>4 bits</b>, con 16 operaciones aritméticas y 16 lógicas. Como no tiene memoria, hay que ponerle registros que mantengan los datos.</li>
<li><b>Bit-slice</b> (rebanadas), como el Am 2901: trozos de 4 bits con registros, operador y desplazador. Encajando rebanadas iguales se consigue el ancho que se quiera. El acarreo entre ellas puede ir en <b>serie</b> (sencillo) o en <b>paralelo</b> (rápido, con un generador de acarreos).</li>
</ul>` },

{ t: 'Sumar en coma flotante', q: ['m4-3', 'n4-9'], h: `
<p>Empieza en decimal. ¿Cuánto es 9,50 × 10<sup>3</sup> + 8,00 × 10<sup>2</sup>? No puedes sumar 9,50 y 8,00: hablan de cosas distintas (miles y cientos). Primero hay que ponerlas <b>en el mismo exponente</b>.</p>
<ol><li>8,00 × 10<sup>2</sup> = 0,80 × 10<sup>3</sup></li><li>9,50 + 0,80 = 10,30 → 10,30 × 10<sup>3</sup></li><li>Hay dos cifras delante de la coma: 1,03 × 10<sup>4</sup></li></ol>
<p>El computador hace justo eso:</p>
${dibujo(360, 285, 'Pasos de la suma en coma flotante: separar, restar exponentes, alinear mantisas, sumar, normalizar y redondear. Si después de redondear no está normalizada, se vuelve a normalizar.', `
  ${['1. Separar exponentes y mantisas', '2. Restar los exponentes', '3. Alinear: desplazar la del menor exponente', '4. Sumar o restar las mantisas', '5. Normalizar el resultado', 'Redondear'].map((s, i) => `${caja(15, 6 + i * 46, 280, 32, s, i === 1 || i === 2 ? 'uc' : 'uo')}${i ? flecha([155, 38 + (i - 1) * 46, 155, 52 + (i - 1) * 46]) : ''}`).join('')}
  ${flecha([295, 252, 312, 252, 312, 206, 295, 206])}${txt(317, 229, 'si hace\nfalta', 'ini peq')}`)}
<ul>
<li><b>Se restan los exponentes</b>, no se suman. La resta dice cuál es menor y cuántos sitios hay que mover.</li>
<li>Se desplaza a la <b>derecha</b> la mantisa del <b>menor</b> exponente. Al contrario perderíamos las cifras más importantes.</li>
<li>Los bits que se salen por la derecha se pierden, salvo que el circuito tenga <b>dígitos de guarda</b>: sitio extra para conservarlos hasta redondear.</li>
</ul>
${ejemplo('En binario: 6 + 1,25', `<p>Mantisas de 4 bits detrás de la coma: 0,1100 × 2<sup>3</sup> y 0,1010 × 2<sup>1</sup>.</p>
<ol><li>Resta de exponentes: 3 − 1 = <b>2</b>. El menor es el segundo.</li><li>Lo muevo 2 a la derecha: 0,0010<b>10</b> × 2<sup>3</sup>. Los dos últimos bits son de guarda.</li><li>Sumo: 0,1100 + 0,0010<b>10</b> = 0,1110<b>10</b>.</li><li>Ya está normalizada: 0,1110<b>10</b> × 2<sup>3</sup> = 7,25. Correcto.</li><li>Solo caben 4 bits: hay que redondear. Truncando queda 0,1110 × 2<sup>3</sup> = 7. Al más próximo, 0,1111 × 2<sup>3</sup> = 7,5.</li></ol>`)}
<p>Si al normalizar el exponente se sale de rango, hay <b>desbordamiento</b> y se produce una excepción.</p>` },

{ t: 'Multiplicar', q: ['n4-12', 'n4-10'], h: `
<p>En el colegio multiplicabas cifra a cifra, corriendo un lugar cada vez. En binario es más fácil: cada cifra es 0 (no sumo nada) o 1 (sumo el número tal cual).</p>
${ejemplo('11 × 5', `<pre>      1011     (11)
    × 0101     (5)
    ------
      1011     bit 1 → sumo
     0000      bit 0 → nada
    1011       bit 1 → sumo
   0000        bit 0 → nada
   -------
   0110111     (55)</pre><p>Es el algoritmo de <b>suma y desplazamiento</b>: mira un bit del multiplicador, suma si es 1, desplaza y repite.</p>`)}
<p>Dos números de n bits dan un resultado de hasta <b>2n bits</b>.</p>
<h3>Tres versiones del circuito</h3>
<p>Hacen lo mismo ahorrando cada vez más piezas (con números de 32 bits):</p>
${cuadro(['Versión', 'ALU', 'Qué se mueve'], ['1.ª', '64 bits', 'El multiplicando a la izquierda y el multiplicador a la derecha'], ['2.ª', '32 bits', 'El <b>producto</b> a la derecha, en vez del multiplicando'], ['3.ª', '32 bits', 'El multiplicador se guarda en la <b>mitad libre</b> del registro producto'])}
<h3>Con signo</h3>
<p>En signo-magnitud: multiplica los valores y pon signo negativo si los signos eran distintos. En <b>C2</b> se puede operar directamente, pero si el <b>multiplicador</b> es negativo, el último producto parcial se <b>resta</b>, porque su bit pesa en negativo.</p>
<h3>En coma flotante</h3>
<p>Más fácil que sumar: no hay que alinear nada. <b>Se suman los exponentes y se multiplican las mantisas</b>.</p>
${ejemplo('6 × 12 con exceso 127', `<p>6 = 1,1 × 2<sup>2</sup> (se guarda 129) y 12 = 1,1 × 2<sup>3</sup> (se guarda 130).</p>
<ol><li>129 + 130 = 259. El exceso está <b>contado dos veces</b>: resto 127 → 132, que es 2<sup>5</sup>.</li><li>1,1 × 1,1 = 10,01.</li><li>Normalizo: 1,001 × 2<sup>6</sup> = <b>72</b>.</li></ol>`)}` },

{ t: 'Dividir', q: [], h: `
<p>Dividir es ir probando si <b>cabe</b>. En binario solo hay dos respuestas: cabe (1) o no cabe (0).</p>
${ejemplo('13 ÷ 3', `<p>1101 entre 11. Voy bajando cifras:</p>${cuadro(['Llevo', '¿Cabe 11?', 'Cociente', 'Resto'], ['1', 'No', '0', '1'], ['11', '<b>Sí</b>', '01', '0'], ['00', 'No', '010', '0'], ['001', 'No', '0100', '1'])}<p>Cociente 0100 = <b>4</b>, resto <b>1</b>.</p>`)}
<p>El computador no «ve» si cabe: <b>resta y mira el signo</b>. Si sale negativo, no cabía, y tiene que <b>deshacer la resta</b> sumando el divisor. En lugar de mover el divisor a la derecha mueve el resto a la izquierda, para no perder bits.</p>
<p>Igual que en la multiplicación hay tres versiones del circuito, y en la última el cociente comparte registro con el resto.</p>
<h3>En coma flotante</h3>
<p>Al revés que multiplicar: <b>se restan los exponentes y se dividen las mantisas</b>. Al restar, los excesos se cancelan, así que hay que <b>sumar el exceso</b> una vez.</p>
<p class="formula">Multiplicar: E1 + E2 − exceso &nbsp;·&nbsp; Dividir: E1 − E2 + exceso</p>
${intenta('<p>Con exceso 127, E1 = 134 y E2 = 129. ¿Qué exponente se guarda en el cociente, antes de normalizar?</p>', '<p>134 − 129 + 127 = <b>132</b>. Comprobación: los exponentes reales son 7 y 2; 7 − 2 = 5 y 5 + 127 = 132.</p>')}` },

{ t: 'Números más largos que la máquina: precisión múltiple', q: ['n4-11'], h: `
<p>Una máquina de 8 bits también puede sumar números de 16. Los parte en trozos, igual que tú sumas números largos <b>de derecha a izquierda llevándote una</b>.</p>
${ejemplo('300 + 500 en una máquina de 8 bits', `<p>300 = 012Ch y 500 = 01F4h.</p>
${dibujo(360, 170, 'Primero se suman las partes bajas 2C y F4, que dan 20 con acarreo 1. Después las altas 01 y 01 más el acarreo, que dan 03.', `
  ${txt(90, 12, '2.º parte alta', 'peq')}${txt(270, 12, '1.º parte baja', 'peq')}
  ${[['01', '2C'], ['01', 'F4'], ['03', '20']].map(([a, b], i) => `${caja(50, 24 + i * 40 + (i === 2 ? 14 : 0), 80, 30, a, i === 2 ? 'uc' : 'uo', 'mono')}${caja(230, 24 + i * 40 + (i === 2 ? 14 : 0), 80, 30, b, i === 2 ? 'uc' : 'uo', 'mono')}`).join('')}
  ${txt(35, 79, '+')}${txt(215, 79, '+')}${linea([40, 106, 320, 106])}
  ${flecha([230, 133, 180, 133, 180, 60, 132, 60], { clase: 'mal' })}${txt(182, 46, 'me llevo 1', 'peq')}`, '0320h = 800. La segunda suma es una suma con acarreo.')}`)}
<p>Para eso está el biestable <b>C</b> y la instrucción <b>ADD WITH CARRY</b>: el acarreo de un trozo entra en el siguiente.</p>
<h3>¿De dónde salen los biestables de toda la suma?</h3>
<ul><li><b>Signo y desbordamiento</b>: de la <b>última</b> operación (la parte alta), porque ahí está el signo.</li><li><b>Cero</b>: de <b>todas</b>. 0100h tiene la parte baja a cero y no vale cero.</li></ul>
<h3>Multiplicar en trozos</h3>
<p>Son cuatro productos, como 23 × 45 con cifras sueltas: 3×5 = 15, 3×4 = 12, 2×5 = 10 y 2×4 = 8.</p>
<p class="formula">15 + (12 + 10) × 10 + 8 × 100 = 1035</p>
<p>Con trozos de n bits es igual, cambiando 10 por 2<sup>n</sup>. La división no se puede trocear así de fácil: necesita restas en la precisión completa.</p>` },

{ t: 'Los biestables de estado', q: ['m5-7', 'n4-14'], h: `
<p>Después de cada operación, la ALU deja apuntadas unas notas de un bit. No son el resultado: son <b>cosas que han pasado</b>.</p>
${cuadro(['Biestable', 'Vale 1 si…'], ['<b>Z</b> (cero)', 'El resultado es cero'], ['<b>N</b> o S (signo)', 'El resultado es negativo: su primer bit es 1'], ['<b>C</b> (acarreo)', 'Ha salido un acarreo del último bit'], ['<b>V</b> u O (desbordamiento)', 'El resultado no cabe, leído <b>con signo</b>'])}
<p>¿Quién los lee? La <b>unidad de control</b>, para decidir los saltos condicionales, y la propia ALU usa C en las sumas con acarreo.</p>
<h3>Acarreo y desbordamiento no son lo mismo</h3>
<p>La ALU no sabe si tus números llevan signo. Calcula los dos avisos y tú miras el que te toca: <b>C si trabajas sin signo, V si trabajas en C2</b>.</p>
${ejemplo('Dos sumas con 8 bits', `${cuadro(['Suma', 'Resultado', 'Z N C V', 'En C2'], ['0110 0100 + 0011 0010', '1001 0110', '0 1 <b>0 1</b>', '100 + 50 = −106. <b>Mal</b>: 150 no cabe'], ['1111 1111 + 0000 0001', '0000 0000', '1 0 <b>1 0</b>', '−1 + 1 = 0. <b>Bien</b>'])}<p>Sin signo es al revés: la primera es 100 + 50 = 150, correcta; la segunda, 255 + 1 = 256, no cabe.</p>`)}` },

{ t: 'Redondear', q: ['m4-4', 'n4-6', 'n4-7', 'n4-8'], h: `
<p>El resultado tiene más bits de los que caben. Hay que elegir uno de los dos números representables que tiene a los lados. <b>RES</b> es la distancia entre ellos: la resolución.</p>
${dibujo(360, 130, 'El valor exacto cae entre dos números representables. Truncar va siempre al de la izquierda. El redondeo va al más próximo.', `
  ${linea([20, 60, 340, 60])}${[60, 300].map((x) => `<line x1="${x}" x2="${x}" y1="45" y2="75" class="raya-uc"/>`).join('')}<line x1="180" x2="180" y1="52" y2="68" class="guia"/>
  ${txt(60, 92, '0,0110', 'mono peq')}${txt(300, 92, '0,0111', 'mono peq')}${txt(180, 92, 'mitad', 'peq')}
  <circle cx="240" cy="60" r="6" class="punto"/>${txt(240, 80, 'exacto', 'peq')}
  ${flecha([236, 50, 236, 28, 60, 28, 60, 42], { clase: 'mal' })}${txt(140, 16, 'truncar', 'peq')}${flecha([244, 50, 244, 28, 300, 28, 300, 42], { clase: 'bien' })}${txt(275, 16, 'redondear', 'peq')}
  ${flecha([60, 110, 300, 110], { doble: true })}${txt(180, 119, 'RES', 'peq')}`, 'El valor exacto es 0,011011 y solo caben cuatro bits detrás de la coma.')}
<ul>
<li><b>Truncar</b>: cortar y tirar lo que sobra. Rapidísimo. Con positivos siempre te quedas corto (error <b>por defecto</b>), y si haces miles de operaciones, el error se <b>acumula</b>.</li>
<li><b>Redondeo propiamente dicho</b>: ir al más próximo; si está justo en la mitad, hacia arriba. Los errores se compensan, pero <b>cuesta más</b>: hay que truncar y a veces sumar 1.</li>
<li><b>Truncar y poner a 1 el último bit</b>: tan rápido como truncar, y unas veces se pasa y otras se queda corto, así que tiende a no acumular.</li>
</ul>
${ejemplo('Las tres técnicas con 4 bits', `${cuadro(['Exacto', 'Truncar', 'Redondeo', 'Último bit a 1'], ['0,0110|01', '0,0110', '0,0110', '<b>0,0111</b>'], ['0,0110|11', '0,0110', '<b>0,0111</b>', '<b>0,0111</b>'], ['0,0111|01', '0,0111', '0,0111', '0,0111'], ['0,0111|11', '0,0111', '<b>0,1000</b>', '0,0111'])}<p>En el redondeo, mira el primer bit que sobra: si es 1, suma 1; si es 0, corta.</p>`)}
${cuadro(['Técnica', 'Error (con positivos)', '¿Acumula?'], ['Truncar', '−RES &lt; e ≤ 0', 'Sí, por defecto'], ['Redondeo', '−RES/2 &lt; e ≤ RES/2', 'No'], ['Último bit a 1', '−RES &lt; e &lt; RES', 'Poco'])}
<p>Con números <b>negativos</b>, truncar da error <b>por exceso</b>: 0 ≤ e &lt; RES.</p>` },

{ t: 'Coprocesadores', q: ['m4-9', 'm4-10', 'm4-6', 'n4-13', 'n4-16'], h: `
<p>Las CPU antiguas no sabían hacer coma flotante. Podían hacerlo por programa, muy despacio, o llevar al lado un segundo chip especialista: el <b>coprocesador</b>.</p>
${idea('Un médico de cabecera y una especialista leen el mismo historial. Cuando aparece algo de lo suyo, actúa la especialista. El historial es uno solo: no lleva el suyo aparte.')}
<p>Eso es lo importante: el coprocesador <b>es un procesador</b> (entiende instrucciones), pero <b>comparte el contador de programa</b> con la CPU. Hay un único programa con instrucciones de los dos mezcladas.</p>
${cuadro(['', 'Coprocesador', 'Procesador de E/S', 'Periférico'], ['¿Instrucciones propias?', 'Sí', 'Sí', 'No'], ['¿PC propio?', '<b>No</b>', '<b>Sí</b>', 'No'], ['¿Cómo se usa?', 'Con instrucciones del programa', 'Se le encarga otro programa', 'Leyendo y escribiendo sus registros'])}
<h3>Tres formas de pasarle las órdenes</h3>
<p><b>1. Interfaz inteligente de control</b> (Intel 8087). Los dos escuchan el bus y leen todas las instrucciones a la vez.</p>
${dibujo(360, 110, 'La CPU y el coprocesador están conectados al mismo bus y siguen a la vez las instrucciones.', `${caja(30, 10, 120, 44, 'CPU', 'uc')}${caja(210, 10, 120, 44, 'Coprocesador', 'uo')}${linea([10, 85, 350, 85], 'gruesa')}${txt(180, 100, 'bus: pasan las instrucciones', 'peq')}${flecha([90, 85, 90, 54])}${flecha([270, 85, 270, 54])}`)}
<p>A favor: <b>no gasta ciclos</b> en pasar la orden, porque ya la ha oído. En contra: hay que <b>duplicar</b> la circuitería que sigue las instrucciones, y todos van <b>al ritmo del más lento</b>.</p>
<p><b>2. Bus especial de señales e instrucciones</b> (National NS 16081). Hay un cable aparte entre los dos.</p>
${dibujo(360, 125, 'La CPU y el coprocesador se comunican por un bus especial, además del bus del sistema.', `${caja(30, 35, 120, 44, 'CPU', 'uc')}${caja(210, 35, 120, 44, 'Coprocesador', 'uo')}${flecha([90, 35, 90, 15, 270, 15, 270, 35], { doble: true, clase: 'es' })}${txt(180, 27, 'bus especial', 'peq')}${linea([10, 105, 350, 105], 'gruesa')}${flecha([90, 105, 90, 79], { doble: true })}${flecha([270, 105, 270, 79], { doble: true })}${txt(180, 117, 'bus del sistema', 'peq')}`)}
<p>A favor: el coprocesador puede ser <b>más rápido</b> que la CPU, porque se hablan de forma asíncrona. En contra: <b>sobrecarga a la CPU</b>, que tiene que reconocer la instrucción y enviarla.</p>
<p><b>3. Instrucciones especiales</b> (Motorola 68881). La CPU le deja la orden en unos registros y lee la respuesta en otros.</p>
${dibujo(360, 105, 'La CPU escribe en el registro de órdenes del coprocesador y lee el registro de respuestas.', `${caja(10, 25, 90, 56, 'CPU', 'uc')}${flecha([100, 38, 165, 38], { clase: 'uc' })}${caja(165, 22, 85, 30, 'Órdenes', 'mem')}${flecha([165, 68, 100, 68], { clase: 'uo' })}${caja(165, 54, 85, 30, 'Respuestas', 'mem')}${caja(250, 22, 100, 62, 'Copro-\ncesador', 'uo')}`)}
<p>A favor: sin señales especiales y <b>sin límite</b> de coprocesadores. En contra: gasta tiempo de <b>bus</b> en cada orden.</p>` },
];
