TEORIA[2] = [
{ t: 'Todo son ceros y unos (y el contexto manda)', q: ['m2-8', 'm2-4'], h: `
<p>El computador solo distingue dos estados: 0 y 1. Letras, números, fotos e instrucciones tienen que <b>traducirse</b> a filas de bits. Este tema va de los convenios para traducir.</p>
${dibujo(360, 185, 'La misma fila de bits 01000001 puede ser el número 65, la letra A o parte de una instrucción.', `
  ${caja(105, 8, 150, 34, '01000001', 'uc', 'mono')}
  ${flecha([140, 42, 65, 90])}${flecha([180, 42, 180, 90])}${flecha([220, 42, 295, 90])}
  ${caja(10, 90, 110, 44, 'Número\n65')}${caja(125, 90, 110, 44, 'Letra\nA')}${caja(240, 90, 110, 44, 'Trozo de\ninstrucción')}
  ${txt(180, 160, 'Los bits son iguales. Cambia cómo se leen.', 'peq')}`)}
<p>En la máquina de Von Neumann los bits no llevan ninguna marca que diga qué son: lo decide el <b>contexto</b>. Si la UC los lee en la fase de búsqueda, son una instrucción; si van a la UO, son un dato.</p>
<h3>Los tamaños importantes</h3>
<p>El espacio para guardar cosas es <b>binario</b>, <b>finito</b> y viene en <b>tamaños fijos</b> («privilegiados»):</p>
${cuadro(['Tamaño', 'Qué es'], ['Byte', 'Lo que ocupa un carácter'], ['<b>Palabra</b>', 'Los bits que el computador trata a la vez. Es el tamaño principal'], ['Media palabra y doble palabra', 'La mitad y el doble; la doble da más precisión'], ['Resolución de acceso', 'Lo mínimo que se puede leer o manipular'])}
<p>Encajan unos en otros: los menores dividen a la palabra y los mayores son múltiplos de ella. Cuando se dice «un computador de 32 bits», se habla de la palabra.</p>` },

{ t: 'Letras y compresión', q: ['n2-17'], h: `
<p>Para el texto se hace una lista: a cada carácter, un código de longitud fija. Con 7 bits caben 128 caracteres; con 8, 256. Los códigos buenos cumplen tres reglas prácticas: las cifras se reconocen fácil, mayúscula y minúscula se diferencian en <b>un solo bit</b> y los caracteres de control van aparte.</p>
<p>Para saber dónde acaba una palabra: longitud fija, un <b>símbolo separador</b>, o una <b>cabecera</b> que diga cuánto mide.</p>
<h3>Comprimir: código de Huffman</h3>
${idea('En una mudanza pones a mano lo que usas a diario y al fondo lo que casi no usas. Huffman hace lo mismo: a las letras frecuentes les da códigos cortos.')}
${ejemplo('Un texto con cuatro letras', `${cuadro(['Letra', 'Aparece', 'Longitud fija', 'Huffman'], ['A', '50 %', '00', '0'], ['B', '25 %', '01', '10'], ['C', '15 %', '10', '110'], ['D', '10 %', '11', '111'])}
<p>Media con Huffman: 0,5 × 1 + 0,25 × 2 + 0,15 × 3 + 0,1 × 3 = <b>1,75 bits</b> por letra, frente a 2. Ningún código es el comienzo de otro, así que no hacen falta separadores.</p>`)}
<p>Antes hay que hacer un <b>estudio estadístico</b> de las frecuencias.</p>
<h3>Codificación diferencial</h3>
<p>Si los valores cambian poco, se guarda la <b>diferencia</b>. Temperaturas 20, 21, 21, 22 → 20, +1, 0, +1. Pegas: hay que sumar y restar, un error <b>se arrastra</b> a todos los siguientes y hace falta un mecanismo especial para empezar y para los saltos grandes.</p>` },

{ t: 'Números positivos, rango y resolución', q: ['m2-2', 'm2-6'], h: `
<p>En un sistema <b>posicional</b>, lo que vale cada cifra depende del sitio que ocupa. En 555 hay tres cincos y cada uno vale distinto: 500, 50 y 5.</p>
<h3>Dos palabras que salen todo el rato</h3>
${dibujo(360, 95, 'Con 3 bits se representan los valores de 0 a 7. El rango va del menor al mayor y la resolución es la distancia entre dos seguidos.', `
  ${linea([20, 45, 340, 45])}${[0, 1, 2, 3, 4, 5, 6, 7].map((v) => `<circle cx="${30 + v * 43}" cy="45" r="5" class="punto"/>${txt(30 + v * 43, 65, v, 'peq')}`).join('')}
  ${flecha([116, 25, 159, 25], { doble: true, clase: 'uc' })}${txt(138, 12, 'resolución = 1', 'peq')}
  ${flecha([30, 85, 331, 85], { doble: true })}`, 'Abajo, el rango: del menor al mayor valor que se puede representar.')}
<ul>
<li><b>Rango</b>: desde el menor hasta el mayor número representable.</li>
<li><b>Resolución</b>: la distancia entre dos números representables seguidos.</li>
</ul>
<p>Los dos dependen de <b>cuántos bits</b> uses. Como los bits son finitos, siempre habrá números que se queden fuera, por grandes o por estar entre dos representables.</p>
<h3>Binario puro sin signo</h3>
<p>Con n bits: de 0 a <b>2<sup>n</sup> − 1</b>. Con 8 bits, de 0 a 255. Si una suma se pasa, hay <b>desbordamiento</b>: el resultado no cabe.</p>
${ejemplo('Desbordamiento con 4 bits', '<p>1010 (10) + 1000 (8) = 1 0010. El resultado, 18, necesita 5 bits. Si solo guardas 4, te queda 0010 = 2, que es falso.</p>')}
<p>Un detalle que volverá: 1/10 en decimal es 0,1, exacto. En binario es <b>periódico</b>. Un número puede ser exacto en una base y no en otra.</p>` },

{ t: 'Números negativos: cuatro maneras', q: ['m2-1', 'm2-5', 'm2-3', 'n2-2'], h: `
<p>No existe un símbolo «−» en la memoria. Hay que decidir qué combinaciones representan a los negativos. Mira la tabla con 3 bits con calma: es <b>todo el apartado</b> en un cuadro.</p>
${cuadro(['Bits', 'Sin signo', 'Signo-magnitud', 'C1', 'C2', 'Exceso 4'],
  ['000', '0', '+0', '+0', '0', '−4'], ['001', '1', '+1', '+1', '+1', '−3'], ['010', '2', '+2', '+2', '+2', '−2'], ['011', '3', '+3', '+3', '+3', '−1'],
  ['100', '4', '<b>−0</b>', '−3', '<b>−4</b>', '0'], ['101', '5', '−1', '−2', '−3', '+1'], ['110', '6', '−2', '−1', '−2', '+2'], ['111', '7', '−3', '<b>−0</b>', '−1', '+3'])}
<h3>Signo-magnitud: como a mano</h3>
<p>El primer bit es el signo (0 positivo, 1 negativo) y el resto, el valor. Fácil de leer, pero tiene <b>dos ceros</b> y para sumar hay que mirar antes los signos.</p>
<h3>Complemento a 1 (C1)</h3>
<p>El negativo se obtiene <b>cambiando todos los bits</b>. +2 = 010 → −2 = 101. También tiene dos ceros.</p>
<h3>Complemento a 2 (C2): el que usan los computadores</h3>
<p>Cambiar todos los bits <b>y sumar 1</b>. +2 = 010 → 101 → 110 = −2. Un único cero, y sumar y restar es lo mismo que en binario puro.</p>
${dibujo(360, 270, 'Rueda del complemento a 2 con 3 bits. En el sentido de las agujas: 000 es 0, 001 es 1, 010 es 2, 011 es 3, 100 es menos 4, 101 es menos 3, 110 es menos 2 y 111 es menos 1.', `
  <circle cx="180" cy="135" r="92" class="linea"/>
  ${[0, 1, 2, 3, -4, -3, -2, -1].map((v, i) => { const a = (i * 45 - 90) * Math.PI / 180, x = 180 + 92 * Math.cos(a), y = 135 + 92 * Math.sin(a); return caja(x - 34, y - 19, 68, 38, `${i.toString(2).padStart(3, '0')}\n${v < 0 ? '−' + -v : v}`, v < 0 ? 'mem' : 'uc', 'peq'); }).join('')}
  ${flecha([140, 150, 145, 118, 180, 105, 215, 118, 220, 150])}${txt(180, 135, '+1', 'negrita')}`, 'Sumar 1 es avanzar una casilla. Después del 3 viene el −4: ese salto es el desbordamiento.')}
<h3>Exceso Z: desplazar la regla</h3>
<p>A cada número se le suma una cantidad fija Z y se escribe en binario puro. Con 3 bits y Z = 4, el −4 se guarda como 0 y el +3 como 7. Ventaja: el <b>orden es el del binario natural</b>, así que comparar es facilísimo. Se usa para los exponentes.</p>
<p>Normalmente Z = 2<sup>n−1</sup>. En ese caso se diferencia del C2 <b>solo en el primer bit</b>, que va invertido: mira las dos últimas columnas.</p>
${cuadro(['Con n bits', 'Rango', '¿Simétrico?', 'Ceros'], ['Signo-magnitud', '−(2<sup>n−1</sup>−1) a 2<sup>n−1</sup>−1', 'Sí', '2'], ['C1', '−(2<sup>n−1</sup>−1) a 2<sup>n−1</sup>−1', 'Sí', '2'], ['C2 y exceso 2<sup>n−1</sup>', '−2<sup>n−1</sup> a 2<sup>n−1</sup>−1', 'No', '1'])}` },

{ t: 'Practicar con el complemento a 2', q: ['n2-1', 'n2-3', 'n2-4'], h: `
<h3>De número a bits</h3>
${ejemplo('−45 con 8 bits', `<ol><li>45 en binario: 32 + 8 + 4 + 1 = 0010 1101.</li><li>Cambia todos los bits: 1101 0010.</li><li>Suma 1: <b>1101 0011</b>.</li></ol>
<p>Si el número es <b>positivo</b> no se complementa nada: +45 es 0010 1101 en C2, en C1 y en signo-magnitud.</p>`)}
<h3>De bits a número</h3>
<p>El primer bit pesa en <b>negativo</b>. Con 8 bits los pesos son −128, 64, 32, 16, 8, 4, 2, 1.</p>
${dibujo(360, 105, '1101 0011 en complemento a 2: menos 128 más 64 más 16 más 2 más 1 son menos 45.', `
  ${['−128', '64', '32', '16', '8', '4', '2', '1'].map((p, i) => `${txt(27 + i * 44, 14, p, 'peq')}${caja(8 + i * 44, 26, 38, 32, '11010011'[i], '11010011'[i] === '1' ? (i ? 'uc' : 'mem') : 'gris', 'mono')}`).join('')}
  ${txt(180, 85, '−128 + 64 + 16 + 2 + 1 = −45')}`)}
<h3>Por qué funciona la suma</h3>
${ejemplo('5 − 3 con 4 bits', '<p>Se calcula como 5 + (−3). 5 = 0101 y −3 = 1101. La suma es 1 0010. Se ignora el acarreo que sale y queda 0010 = <b>2</b>. El mismo circuito sumador sirve para restar.</p>')}
<p>¿Cuándo hay <b>desbordamiento</b>? Cuando sumas dos positivos y sale negativo, o dos negativos y sale positivo. No es lo mismo que el acarreo: en el ejemplo anterior hubo acarreo y el resultado era correcto.</p>
${intenta('<p>¿Qué vale 1111 0110 en C2? ¿Y en signo-magnitud?</p>', '<p>C2: −128 + 64 + 32 + 16 + 4 + 2 = <b>−10</b>. Signo-magnitud: el 1 es el signo y 111 0110 = 118, así que <b>−118</b>.</p>')}` },

{ t: 'Decimales uno a uno: BCD', q: ['n2-10'], h: `
<p>En <b>BCD</b> cada cifra decimal se traduce por separado con 4 bits. No se convierte el número entero.</p>
${dibujo(360, 95, 'El número 59 en BCD: el 5 es 0101 y el 9 es 1001.', `${caja(100, 6, 60, 28, '5', 'gris')}${caja(200, 6, 60, 28, '9', 'gris')}${flecha([130, 34, 130, 55])}${flecha([230, 34, 230, 55])}${caja(90, 55, 80, 30, '0101', 'uc', 'mono')}${caja(190, 55, 80, 30, '1001', 'uc', 'mono')}`, '59 en BCD es 0101 1001. En binario puro sería 0011 1011.')}
<p>Con 4 bits hay 16 combinaciones y solo se usan 10: se desperdician 6 de 16, el <b>37,5 %</b>. Aun así compensa cuando hay mucha entrada y salida decimal y pocas cuentas (una caja registradora), porque evita conversiones.</p>
<h3>Desempaquetado y empaquetado</h3>
<p>El signo se escribe con un código que no es cifra: <b>C</b> (1100) para + y <b>D</b> (1101) para −.</p>
${cuadro(['Formato', '+1992', 'Idea'], ['Desempaquetado', '<code>F1 F9 F9 C2</code>', 'Un byte por cifra. El signo, en la mitad izquierda de la <b>última</b>'], ['Empaquetado', '<code>01 99 2C</code>', 'Dos cifras por byte. El signo, al <b>final</b>'])}
<p>Para −1992, cambia la C por una D.</p>` },

{ t: 'Coma flotante: la notación científica', q: ['m2-11', 'm2-12', 'n2-13', 'n2-14'], h: `
<p>¿Cómo guardas en el mismo formato la distancia al Sol y el tamaño de un átomo? Como en ciencias: 150 000 000 km = 1,5 × 10<sup>8</sup> km. Se guardan dos cosas: las <b>cifras</b> y <b>dónde va la coma</b>.</p>
<p class="formula">Valor = Mantisa × base<sup>exponente</sup></p>
<ul><li><b>Mantisa</b>: las cifras significativas. Más bits aquí → <b>más precisión</b>.</li><li><b>Exponente</b>: cuánto se mueve la coma. Más bits aquí → <b>más rango</b>.</li></ul>
<h3>Normalizar</h3>
<p>1,5 × 10<sup>8</sup> = 0,15 × 10<sup>9</sup> = 0,015 × 10<sup>10</sup>. Para tener una sola forma y no gastar sitio en ceros, se pide que <b>la primera cifra tras la coma no sea cero</b>. Es la mantisa <b>normalizada</b>.</p>
${ejemplo('Normalizar en base 2', '<p>0,0010110 × 2<sup>5</sup>. Sobran dos ceros: muevo las cifras dos sitios a la izquierda (multiplico por 4) y lo compenso restando 2 al exponente → <b>0,1011000 × 2<sup>3</sup></b>.</p>')}
<h3>La trampa: cuando la base es 4, 8 o 16</h3>
<p>Entonces una «cifra» no es un bit, sino un <b>grupo de bits</b>: 2 en base 4, 3 en base 8 y 4 en base 16. La primera <b>cifra</b> no puede ser cero, aunque su primer <b>bit</b> sí pueda serlo.</p>
${dibujo(360, 175, 'La mantisa 0,00110100 agrupada: en base 2 la primera cifra es 0; en base 4 es 00; en base 8 es 001; en base 16 es 0011.', `
  ${[['Base 2', 1, false], ['Base 4', 2, false], ['Base 8', 3, true], ['Base 16', 4, true]].map(([n, k, ok], i) => `${txt(58, 25 + i * 42, n, 'fin peq')}${[...'00110100'].map((b, j) => caja(66 + j * 22, 11 + i * 42, 22, 28, b, j < k ? (ok ? 'uc' : 'mem') : 'gris', 'mono')).join('')}${txt(250, 25 + i * 42, ok ? '≠ 0 → normalizada' : '= 0 → no lo está', 'ini peq')}`).join('')}`, 'La misma mantisa, 0,00110100. La primera cifra va en color.')}
<p>Al mover la mantisa <b>una cifra</b> en base 4 (dos bits), el exponente cambia en <b>1</b>, no en 2.</p>
<h3>El bit implícito</h3>
<p>En base 2, una mantisa normalizada empieza <b>siempre</b> por 1. Si siempre es 1, ¿para qué guardarlo? No se guarda y se gana un bit de precisión. Solo funciona si la <b>base es 2</b> y la mantisa está normalizada.</p>` },

{ t: 'El estándar IEEE 754', q: ['n2-5', 'n2-6', 'm2-10', 'n2-7'], h: `
<p>Es el formato que usan casi todos los computadores desde los años 80; son los <code>float</code> y <code>double</code> de C o Java.</p>
${bits([['1', 'S', 'mem'], ['10000001', 'Exponente (8)', 'uc'], ['10100000000000000000000', 'Mantisa (23)', 'uo']], 'Simple precisión: 1 bit de signo, 8 de exponente y 23 de mantisa.', 'Simple precisión, 32 bits. En doble (64 bits) son 1, 11 y 52.')}
<ul>
<li><b>Signo</b>: 0 positivo, 1 negativo.</li>
<li><b>Exponente</b> en exceso <b>127</b> (1023 en doble). Ojo: no es 128.</li>
<li><b>Mantisa</b>: solo lo que va detrás de la coma. Delante hay un 1 que no se guarda (el bit implícito).</li>
</ul>
<p class="formula">Valor = (−1)<sup>S</sup> × 1,M × 2<sup>E − 127</sup></p>
${ejemplo('De número a bits: −6,5', `<ol><li>Signo negativo → <b>S = 1</b>.</li><li>6 = 110 y 0,5 = 0,1, así que 6,5 = 110,1.</li><li>Dejo un solo 1 delante de la coma: 110,1 = 1,101 × 2<sup>2</sup>.</li><li>Exponente: 2 + 127 = 129 = <b>1000 0001</b>.</li><li>Mantisa: lo de detrás de la coma, <b>101</b>, y ceros hasta 23.</li></ol><p>Es la figura de arriba. En hexadecimal, <b>C0D00000h</b>.</p>`)}
${ejemplo('De bits a número: 41200000h', `<ol><li>En binario: 0100 0001 0010 0000 …</li><li>Lo reparto: S = 0 | E = 1000 0010 | M = 010 0000…</li><li>E = 130 → 130 − 127 = 3.</li><li>1,01 × 2<sup>3</sup> = 1010 en binario = <b>+10</b>.</li></ol>`)}
<h3>Casos especiales</h3>
<p>Los exponentes 0 y 255 están reservados.</p>
${cuadro(['Exponente E', 'Mantisa M', 'Representa'], ['0', '0', 'El <b>cero</b>'], ['0', '≠ 0', '<b>Desnormalizado</b>: ±0,M × 2<sup>−126</sup>'], ['1 a 254', 'cualquiera', '<b>Normalizado</b>: ±1,M × 2<sup>E−127</sup>'], ['255', '0', '<b>±∞</b>'], ['255', '≠ 0', '<b>No es un número</b> (0/0, ∞/∞)'])}
<p>¿Para qué los desnormalizados? El 1 implícito impide escribir números muy pequeños: quedaría un hueco alrededor del cero. Con E = 0 se cambia el 1 por un <b>0</b> y se rellena ese hueco.</p>
${intenta('<p>¿Qué valor tiene E = 01111110, M = 100…0 y S = 0?</p>', '<p>E = 126 → exponente −1. Mantisa 1,1 = 1,5. Resultado: 1,5 × 2<sup>−1</sup> = <b>0,75</b>.</p>')}` },

{ t: 'Rango, resolución y error en IEEE 754', q: ['n2-8', 'n2-19'], h: `
<p>En coma flotante los números <b>no están repartidos por igual</b>. Cerca del cero están apretados; cuanto más grandes, más separados.</p>
${dibujo(360, 120, 'Recta de números representables: muy juntos cerca del cero y cada vez más separados al alejarse.', `
  ${linea([15, 50, 345, 50])}
  ${[0, 6, 12, 18, 24, 30, 36, 42, 54, 66, 78, 90, 114, 138, 162, 186, 234, 282, 330].map((d) => `<line x1="${15 + d}" x2="${15 + d}" y1="38" y2="62" class="${d < 24 ? 'raya-mem' : 'raya-uc'}"/>`).join('')}
  ${txt(15, 76, '0', 'peq')}${txt(52, 22, 'desnorm.', 'peq')}${txt(220, 22, 'normalizados', 'peq')}
  ${flecha([249, 82, 297, 82], { doble: true })}${txt(272, 100, 'hueco grande', 'peq')}`, 'Naranja: desnormalizados, separación fija. Azul: normalizados, la separación se duplica al subir el exponente.')}
<p>¿Por qué? La mantisa tiene 23 bits para todos. El salto mínimo es 2<sup>−23</sup> multiplicado por 2<sup>exponente</sup>: a mayor exponente, mayor salto.</p>
${cuadro(['Simple precisión', 'Desnormalizados', 'Normalizados'], ['Menor positivo', '2<sup>−149</sup>', '2<sup>−126</sup>'], ['Mayor', '(1 − 2<sup>−23</sup>) · 2<sup>−126</sup>', '(2 − 2<sup>−23</sup>) · 2<sup>127</sup>'], ['Resolución', '2<sup>−149</sup>, <b>uniforme</b>', 'Hasta 2<sup>104</sup>, <b>no uniforme</b>'], ['Error absoluto', '≤ 2<sup>−150</sup>', '≤ 2<sup>103</sup>'], ['Error relativo', '≤ 2<sup>−1</sup>', '≤ 2<sup>−24</sup>'])}
<h3>De dónde salen (no hace falta memorizarlos)</h3>
<ul>
<li><b>Menor desnormalizado</b>: mantisa 0,00…01 = 2<sup>−23</sup>, por 2<sup>−126</sup> = 2<sup>−149</sup>.</li>
<li><b>Mayor normalizado</b>: E = 254 → 2<sup>127</sup>. Mantisa 1,11…1 = 2 − 2<sup>−23</sup>.</li>
<li><b>Error absoluto</b>: al ir al representable más próximo te equivocas como mucho en <b>media resolución</b>.</li>
<li><b>Error relativo</b> = error ÷ valor. Equivocarse en 1 metro midiendo un país no es nada; midiendo una mesa, sí. En los normalizados se mantiene por debajo de 2<sup>−24</sup>.</li>
</ul>
<h3>Comparar dos números</h3>
<p>El orden signo – exponente – mantisa no es casual. Como el exponente va en exceso y la mantisa en signo-magnitud, basta recorrer los bits <b>de izquierda a derecha</b> hasta encontrar la primera diferencia. Si los dos son positivos, gana el que tiene el 1; si son negativos, al revés.</p>` },

{ t: 'Sistemas de residuos', q: ['n2-15', 'n2-16'], h: `
<p>Un número se representa por sus <b>restos</b> al dividirlo por varias bases. Con bases 3 y 5, el 7 es (1, 2): 7 ÷ 3 da resto 1 y 7 ÷ 5 da resto 2.</p>
${ejemplo('7 + 4 con restos', `${dibujo(360, 110, '7 es (1,2) y 4 es (1,4). Sumando por separado se obtiene (2,1), que es 11.', `
  ${caja(20, 8, 130, 40, 'mod 3\n1 + 1 = 2', 'uc')}${caja(210, 8, 130, 40, 'mod 5\n2 + 4 = 6 → 1', 'uo')}
  ${flecha([85, 48, 155, 78])}${flecha([275, 48, 205, 78])}${caja(110, 76, 140, 30, '(2, 1) = 11', 'mem')}`, 'Cada columna se calcula sin esperar a la otra.')}
<p>Compruébalo: 11 ÷ 3 da resto 2 y 11 ÷ 5 da resto 1.</p>`)}
<p><b>Ventaja</b>: sumas, restas y multiplicaciones van por separado en cada base, sin acarreos entre ellas. Muy rápido.</p>
<p><b>Inconvenientes</b>: convertir a decimal es complejo, comparar es difícil y dividir, muy complicado.</p>
<p>Si las bases son primas entre sí, el número de valores distintos es su <b>producto</b>: con 3 y 5, quince (de 0 a 14).</p>` },

{ t: 'Detectar y corregir errores', q: ['n2-18', 'n2-9'], h: `
<p>Al guardar o transmitir, un bit puede cambiar. La defensa es añadir bits de más, la <b>redundancia</b>, que cumplan una regla. Si la regla falla, ha habido un error.</p>
<h3>Paridad</h3>
<p>Se añade un bit para que el número total de unos sea par (<b>paridad par</b>) o impar (<b>impar</b>).</p>
${ejemplo('Paridad par', `${cuadro(['Situación', 'Llega', 'Unos', 'Resultado'], ['Sin error', '1011 <b>1</b>', '4', 'Bien'], ['Cambia 1 bit', '1<b>1</b>11 1', '5', 'Error detectado'], ['Cambian 2 bits', '1<b>10</b>1 1', '4', '<b>No se entera</b>'])}`)}
<h3>Distancia</h3>
<p>La distancia entre dos códigos es <b>cuántos bits hay que cambiar</b> para pasar de uno a otro. La de un sistema es la menor que haya entre dos de sus códigos.</p>
${dibujo(360, 150, 'Con distancia 3, entre los códigos válidos 000 y 111 hay dos combinaciones no válidas. 001 está más cerca de 000 y 011 más cerca de 111.', `
  ${linea([45, 50, 315, 50])}${[['000', 'uc'], ['001', 'gris'], ['011', 'gris'], ['111', 'uc']].map(([b, c], i) => caja(15 + i * 90, 32, 60, 36, b, c, 'mono')).join('')}
  ${flecha([135, 82, 135, 98, 48, 98, 48, 72])}${txt(92, 114, 'se corrige a 000', 'peq')}
  ${flecha([225, 82, 225, 98, 312, 98, 312, 72])}${txt(268, 114, 'se corrige a 111', 'peq')}`, 'En azul, los códigos válidos. Si llega 001, lo más probable es que se enviara 000.')}
${cuadro(['Para…', 'Distancia mínima'], ['Detectar 1 error', 'Mayor que 1 (≥ 2)'], ['<b>Corregir</b> n errores', '<b>2n + 1</b>'])}
<p>Corregir 1 error pide 3; corregir 2, pide 5. Otros detectores son los de <b>peso constante</b>: todos los códigos tienen el mismo número de unos (biquinario, dos entre cinco).</p>
<h3>Corregir</h3>
<p><b>Dos entre tres</b>: se envía tres veces y gana la mayoría. <b>Hamming</b> es más fino: varios bits de paridad, cada uno vigila unas posiciones, y juntos <b>señalan el número de la posición errónea</b>.</p>
${ejemplo('Hamming con 4 bits de datos', `
<p>Las posiciones 1, 2 y 4 son de paridad; las 3, 5, 6 y 7, de datos. Enviamos 1011:</p>
${dibujo(360, 85, 'Posiciones 1 a 7: 0, 1, 1, 0, 0, 1, 1. Las posiciones 1, 2 y 4 son bits de paridad.', [0, 1, 1, 0, 0, 1, 1].map((b, i) => `${txt(38 + i * 47, 14, i + 1, 'peq')}${caja(18 + i * 47, 26, 40, 32, b, [0, 1, 3].includes(i) ? 'uo' : 'mem', 'mono')}`).join('') + txt(180, 74, 'morado: paridad · naranja: datos', 'peq'))}
<p>Por el camino se estropea la posición 6 y llega 01100<b>0</b>1. Quien recibe comprueba:</p>
${cuadro(['Paridad', 'Vigila', 'Bits', '¿Unos pares?'], ['4', '4, 5, 6, 7', '0 0 0 1', 'No → 1'], ['2', '2, 3, 6, 7', '1 1 0 1', 'No → 1'], ['1', '1, 3, 5, 7', '0 1 0 1', 'Sí → 0'])}
<p>Leído de arriba abajo, 110 = <b>6</b>. Se invierte el bit 6 y listo. Si sale 000, no hay error.</p>`)}` },

{ t: 'Códigos polinomiales (CRC)', q: ['n2-11', 'n2-12'], h: `
<p>Una mota de polvo en un disco no estropea un bit: estropea <b>varios seguidos</b>, una <b>ráfaga</b>. Para eso están los CRC. Detectan, pero no corrigen.</p>
${idea('Si quieres mandar un número y que se note si cambia, ajústalo para que sea divisible por 7. Si al llegar no lo es, algo ha pasado. El CRC hace eso mismo con una división especial de bits.')}
<h3>Las piezas</h3>
<ul><li><b>M(x)</b>: el mensaje.</li><li><b>P(x)</b>: el polinomio generador, el divisor que conocen los dos. x<sup>3</sup> + x<sup>2</sup> + 1 se escribe 1101: un 1 por cada potencia que aparece.</li><li><b>r</b>: su grado, el mayor exponente. Aquí, 3.</li><li><b>R(x)</b>: el resto, de r bits. <b>T(x)</b>: lo que se envía.</li></ul>
${ejemplo('Enviar 1011 con P = 1101', `
<ol><li>Añado r = 3 ceros al mensaje: 1011<b>000</b>.</li>
<li>Divido entre 1101. Las restas son <b>XOR</b>: iguales da 0 y distintos da 1, sin acarreos.</li></ol>
<pre>1011000
1101         empieza por 1: XOR
0110
 1100        bajo un 0
 1101        empieza por 1: XOR
 0001
  0010       bajo un 0; empieza por 0: nada
   0100      bajo un 0; empieza por 0: nada
    100  ←   resto</pre>
<ol start="3"><li>Cambio los tres ceros por el resto: <b>T = 1011100</b>.</li></ol>
<p>Quien recibe divide 1011100 entre 1101. Si el resto es <b>cero</b>, está bien, y el mensaje es T sin los últimos 3 bits.</p>`)}
<p>El estándar CCiTT (x<sup>16</sup> + x<sup>12</sup> + x<sup>5</sup> + 1) detecta todos los errores simples, dobles, de número impar de bits y las ráfagas de hasta 16 bits.</p>` },

{ t: 'Datos etiquetados e imágenes', q: ['n2-21', 'n2-20'], h: `
<h3>Datos con etiqueta</h3>
<p>Ya vimos que los bits no dicen qué son. Los computadores <b>Burroughs</b> hicieron otra cosa: a cada dato le ponían delante unos bits de <b>etiqueta</b> (tag) con su tipo.</p>
${bits([['101', 'Etiqueta', 'uc'], ['0110100110', 'Información', 'mem']], 'Una etiqueta de 3 bits delante de la información.', 'Los B6700 usaban etiquetas de 3 bits.')}
<p><b>A favor</b>: el hardware comprueba y convierte tipos solo, y hacen falta menos códigos de operación (una única «suma» sirve para todo). <b>En contra</b>: palabras más anchas y hardware más complicado.</p>
<h3>Imágenes: dos formas de dibujar</h3>
${dibujo(360, 155, 'A la izquierda, un círculo hecho con cuadraditos (matricial). A la derecha, un círculo perfecto con su centro y su radio (vectorial).', `
  ${Array.from({ length: 81 }, (_, i) => { const f = Math.floor(i / 9), c = i % 9; return Math.abs(Math.hypot(f - 4, c - 4) - 3.5) < 0.62 ? `<rect x="${35 + c * 12}" y="${10 + f * 12}" width="12" height="12" class="mem"/>` : `<rect x="${35 + c * 12}" y="${10 + f * 12}" width="12" height="12" class="gris"/>`; }).join('')}
  <circle cx="270" cy="64" r="48" class="linea uc"/><circle cx="270" cy="64" r="3" class="punto"/>${flecha([270, 64, 318, 64], { clase: 'uc' })}${txt(294, 52, 'radio', 'peq')}
  ${txt(89, 138, 'Matricial (raster)', 'negrita')}${txt(270, 138, 'Vectorial', 'negrita')}`)}
${cuadro(['', 'Matricial', 'Vectorial'], ['Guarda', 'El color de cada punto (<b>píxel</b>)', 'Geometría (puntos, líneas, arcos…) + atributos (color, grosor…)'], ['Al ampliar', 'Se ven los cuadraditos', 'Sigue perfecto'], ['Sirve para', '2D: fotos', '2D y 3D: planos, letras'])}
<h3>Color</h3>
<ul>
<li><b>RGB</b> (rojo, verde, azul): se <b>suma</b> luz sobre negro. Todo al 100 % da blanco. Es de los <b>monitores</b>.</li>
<li><b>CMYB</b> (cian, magenta, amarillo y negro): se <b>resta</b> luz al blanco del papel. Es de las <b>impresoras</b>.</li>
<li><b>HSB</b>: tono, saturación y brillo.</li></ul>
${ejemplo('¿Cuánto ocupa una foto?', '<p>1000 × 1000 píxeles en RGB con 3 bytes por punto son <b>3 millones de bytes</b>. Con 3 bytes hay 256 × 256 × 256 ≈ 16,7 millones de colores. Por eso se comprime: <b>JPEG</b> en fotos (quita detalle fino que el ojo apenas ve) y <b>MPEG</b> en vídeo (guarda lo que cambia entre imágenes).</p>')}
<h3>Vocabulario vectorial</h3>
<p>Las piezas básicas se llaman <b>primitivas</b>: punto, segmento, polilínea, rectángulo, polígono, arco y <b>NURBS</b> (curvas suaves guiadas por puntos de control, que pueden hacer arcos exactos). Una superficie se aproxima con una <b>malla de polígonos</b>. La <b>conectividad</b> dice cómo se relacionan los objetos: agrupación, vecindad, jerarquía y superposición.</p>` },
];
