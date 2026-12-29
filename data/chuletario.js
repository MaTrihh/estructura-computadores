// Resumen de cada tema en HTML. En cada tema, «trampas» son los despistes que se repiten en los exámenes.
const TEMAS = {
  1: 'Arquitectura Von Neumann',
  2: 'Representación de la información',
  3: 'Almacenamiento de la información',
  4: 'Operaciones con los datos',
  5: 'Control en el sistema computador',
  6: 'Comunicación con el exterior (E/S)',
};

const CHULETA = {
1: `
<h3>Lo básico</h3>
<ul>
<li><b>Computador</b> = Memoria Principal + CPU (Unidad de Control + Unidad Operativa) + Unidades de E/S.</li>
<li>La memoria principal guarda <b>instrucciones</b> (van a la UC) y <b>datos</b> (van a la UO). Todo en binario y sin distinción: un mismo patrón de bits puede ser dato o instrucción según el contexto.</li>
<li><b>Tres principios de Von Neumann</b>: información en binario, programa almacenado en memoria principal y posibilidad de romper la secuencia.</li>
</ul>
<h3>Registros</h3>
<div class="tabla"><table>
<tr><th>Registro</th><th>Qué contiene</th><th>¿Imprescindible?</th></tr>
<tr><td>IR (instrucción)</td><td>La instrucción en curso</td><td>Siempre</td></tr>
<tr><td>SR (estado)</td><td>Z, C, V/O, N…</td><td>Siempre (saltos condicionales)</td></tr>
<tr><td>PC (contador de programa)</td><td>Dirección de la <b>siguiente</b> instrucción</td><td>No en el de 4 direcciones</td></tr>
<tr><td>Acumulador</td><td>Un operando y el resultado</td><td>Solo en el de 1 dirección</td></tr>
</table></div>
<h3>Computadores según el número de direcciones</h3>
<div class="tabla"><table>
<tr><th>Direcciones</th><th>Campos</th><th>C ← A + B (todo en memoria)</th></tr>
<tr><td>4</td><td>op1, op2, resultado, siguiente instrucción</td><td>1 instrucción</td></tr>
<tr><td>3</td><td>op1, op2, resultado (usa PC)</td><td>1 instrucción (4 accesos)</td></tr>
<tr><td>2</td><td>op1 (= resultado), op2</td><td>2: MOVE C,A y ADD C,B</td></tr>
<tr><td>1</td><td>un operando; el otro es el acumulador</td><td>3: LOAD A, ADD B, STORE C</td></tr>
<tr><td>0</td><td>pila</td><td>PUSH A, PUSH B, ADD, POP C</td></tr>
</table></div>
<p>La UO de 3 y 4 direcciones es la misma. En la de 1 dirección el acumulador sustituye a R1 y R3.</p>
<p><b>Modelos de ejecución</b> (2 direcciones): REG-REG, REG-MEM, MEM-MEM. <code>A ← A + B</code> en REG-REG con cargas y almacenamientos aparte = 4 instrucciones.</p>
<h3>Fases de una instrucción</h3>
<ol>
<li><b>Búsqueda y análisis</b> (común a todas): PC → R. Dirección → lectura → R. Datos → IR → decodificar.</li>
<li><b>Búsqueda y procesamiento del operando</b>, o bien almacenamiento. Puede haber accesos a memoria o no.</li>
<li><b>Preparar la siguiente</b>: incrementar el PC (solapada con la búsqueda).</li>
</ol>
<p><b>Accesos</b> = posiciones que ocupa la instrucción + lecturas de operandos + escrituras (cada una × posiciones que ocupa el dato).</p>
<h3>Rupturas de secuencia</h3>
<ul>
<li><b>Incondicionales</b>: JMP, CALL, RET, RETI/IRET.</li>
<li><b>Condicionales</b>: BZ, BNZ, BC, BNC, BS, BNS, JZ, JNZ… Solo saltan si se cumple la condición (BNZ salta con Z = 0).</li>
</ul>
<h3>Niveles de estudio</h3>
<ul>
<li><b>Bell y Newell</b> (estructurales): 1 componentes, 2 circuito electrónico, 3 circuitos digitales (combinacional y secuencial), 4 transferencia entre registros (RT), 5 PMS.</li>
<li><b>Levy</b> (interpretación): 1 microórdenes, 2 <b>instrucciones de máquina</b> (frontera hardware-software), 3 sistema operativo, 4 alto nivel (con el código objeto en medio), 5 aplicaciones.</li>
<li><b>Blaauw</b> (conceptuales): Arquitectura (<b>qué</b>), Configuración (<b>cómo</b>), Realización (<b>quién</b>).</li>
</ul>
<div class="trampas"><h3>Trampas típicas</h3><ul>
<li>«El programa se almacena en disco / memoria secundaria» → falso, en memoria <b>principal</b>.</li>
<li>«El PC siempre es necesario» → falso, en 4 direcciones no.</li>
<li>El lenguaje <b>máquina</b> es único para un micro; el <b>ensamblador</b> no.</li>
<li>Mira si la dirección lleva «h»: 202 no es 202h.</li>
</ul></div>`,

2: `
<h3>Espacio material y tamaños</h3>
<ul>
<li>El espacio material es <b>binario</b>, <b>finito</b> y con <b>tamaños determinados</b> (privilegiados: byte, media palabra, palabra, doble palabra…).</li>
<li><b>Rango</b>: del menor al mayor valor. <b>Resolución</b>: diferencia entre dos valores consecutivos. En enteros es 1; en coma fija con x bits de fracción, 2<sup>−x</sup>.</li>
</ul>
<h3>Enteros con n bits</h3>
<div class="tabla"><table>
<tr><th></th><th>Binario puro</th><th>Signo-magnitud</th><th>C1</th><th>C2</th><th>Exceso 2<sup>n−1</sup></th></tr>
<tr><th>Rango</th><td>0 … 2<sup>n</sup>−1</td><td>±(2<sup>n−1</sup>−1)</td><td>±(2<sup>n−1</sup>−1)</td><td>−2<sup>n−1</sup> … 2<sup>n−1</sup>−1</td><td>−2<sup>n−1</sup> … 2<sup>n−1</sup>−1</td></tr>
<tr><th>¿Simétrico?</th><td>—</td><td>Sí</td><td>Sí</td><td>No</td><td>No</td></tr>
<tr><th>Ceros</th><td>1</td><td>2</td><td>2</td><td>1</td><td>1</td></tr>
<tr><th>000…0</th><td>0</td><td>+0</td><td>+0</td><td>0</td><td>−2<sup>n−1</sup></td></tr>
<tr><th>011…1</th><td>2<sup>n−1</sup>−1</td><td>2<sup>n−1</sup>−1</td><td>2<sup>n−1</sup>−1</td><td>2<sup>n−1</sup>−1</td><td><b>−1</b></td></tr>
<tr><th>100…0</th><td>2<sup>n−1</sup></td><td>−0</td><td>−(2<sup>n−1</sup>−1)</td><td>−2<sup>n−1</sup></td><td><b>0</b></td></tr>
<tr><th>111…1</th><td>2<sup>n</sup>−1</td><td>−(2<sup>n−1</sup>−1)</td><td>−0</td><td>−1</td><td>2<sup>n−1</sup>−1</td></tr>
<tr><th>Cambio de signo</th><td>No</td><td>Invertir el bit de signo</td><td>Invertir todo</td><td>Invertir y sumar 1</td><td>Como el C2</td></tr>
</table></div>
<ul>
<li>El único con un bit <b>exclusivo</b> para el signo es signo-magnitud. En C1 y C2 el primer bit también tiene peso.</li>
<li>El exceso tiene la <b>misma ordenación que el binario natural</b>: por eso se usa en los exponentes. Exceso 2<sup>n−1</sup> = C2 con el primer bit invertido.</li>
<li><b>BCD</b>: 4 bits por dígito, se desaprovecha el 37,5%.</li>
</ul>
<h3>Coma flotante: V = M · r<sup>E</sup></h3>
<ul>
<li><b>Normalizada</b>: el primer <b>dígito</b> (en base r) tras la coma no es cero. En base 2 mira 1 bit, en base 4 mira 2, en base 8 mira 3, en base 16 mira 4.</li>
<li>Si el primer <b>bit</b> es 1, está normalizada en cualquier base 2<sup>k</sup>.</li>
<li><b>Bit implícito</b>: solo si está normalizada y en base 2. Gana un bit de mantisa (mejor resolución).</li>
<li>Al normalizar desplazando k dígitos a la izquierda, el exponente <b>baja</b> k.</li>
</ul>
<h3>IEEE P754</h3>
<div class="tabla"><table>
<tr><th></th><th>Simple (32)</th><th>Doble (64)</th></tr>
<tr><th>S / E / M</th><td>1 / 8 / 23</td><td>1 / 11 / 52</td></tr>
<tr><th>Exceso</th><td>127</td><td>1023</td></tr>
<tr><th>Normalizado</th><td>1,M · 2<sup>E−127</sup></td><td>1,M · 2<sup>E−1023</sup></td></tr>
<tr><th>Desnormalizado</th><td>0,M · 2<sup>−126</sup></td><td>0,M · 2<sup>−1022</sup></td></tr>
<tr><th>Menor / mayor desnorm.</th><td>2<sup>−149</sup> / (1−2<sup>−23</sup>)·2<sup>−126</sup></td><td>2<sup>−1074</sup> / (1−2<sup>−52</sup>)·2<sup>−1022</sup></td></tr>
<tr><th>Menor / mayor norm.</th><td>2<sup>−126</sup> / (2−2<sup>−23</sup>)·2<sup>127</sup></td><td>2<sup>−1022</sup> / (2−2<sup>−52</sup>)·2<sup>1023</sup></td></tr>
<tr><th>Resolución desnorm.</th><td>2<sup>−149</sup> (uniforme)</td><td>2<sup>−1074</sup> (uniforme)</td></tr>
<tr><th>Resolución norm.</th><td>≤ 2<sup>104</sup> (no uniforme)</td><td>≤ 2<sup>971</sup> (no uniforme)</td></tr>
<tr><th>Error relativo norm.</th><td>≤ 2<sup>−24</sup></td><td>≤ 2<sup>−53</sup></td></tr>
</table></div>
<div class="tabla"><table>
<tr><th>E</th><th>M = 0</th><th>M ≠ 0</th></tr>
<tr><td>Todo ceros</td><td>±0</td><td>Desnormalizado</td></tr>
<tr><td>Todo unos</td><td>±∞</td><td>Sin sentido (0/0, ∞/∞)</td></tr>
<tr><td>Cualquier otro</td><td colspan="2">Normalizado</td></tr>
</table></div>
<p>El error absoluto es siempre ≤ resolución / 2. En el error relativo desnormalizado el límite es 2<sup>−1</sup>.</p>
<h3>Códigos redundantes</h3>
<ul>
<li><b>Detectar</b>: código no completo (condición necesaria, no suficiente) y distancia mínima &gt; 1. Ejemplos: paridad, biquinario, 2 entre 5.</li>
<li><b>Corregir</b> n bits: distancia mínima 2n + 1. Ejemplos: Hamming, repetir tres veces.</li>
<li><b>Polinomial (CRC)</b>: detecta errores en ráfaga, no corrige. Grado r = mayor exponente = nº de bits − 1.</li>
<li>Se envía T(x) = x<sup>r</sup>·M(x) ⊕ R(x), con R el resto de x<sup>r</sup>·M(x) entre P(x), usando XOR. El receptor divide T entre P: si el resto es 0, todo bien.</li>
<li>CCiTT: x<sup>16</sup> + x<sup>12</sup> + x<sup>5</sup> + 1 → 17 bits, grado 16.</li>
</ul>
<h3>Otras representaciones</h3>
<ul>
<li><b>Compresión</b>: Huffman (los más usados, códigos más cortos) y diferencial (se guardan diferencias; propaga errores).</li>
<li><b>Residuos</b>: suma, resta y multiplicación independientes por base. Malos para comparar, dividir y convertir.</li>
<li><b>Datos etiquetados</b> (Burroughs): menos códigos de operación, pero palabra más ancha.</li>
<li><b>Gráficos</b>: matricial (píxeles; RGB aditivo, CMYB sustractivo) y vectorial (primitivas, atributos, conectividad). JPEG para imagen fija, MPEG para vídeo.</li>
</ul>
<div class="trampas"><h3>Trampas típicas</h3><ul>
<li>Desnormalizado en simple: el exponente es <b>−126</b>, no −127.</li>
<li>E = 11111110 es <b>normalizado</b> (254). El especial es 11111111.</li>
<li>E = 0 no siempre es desnormalizado: si M = 0 es el cero.</li>
<li>«Únicamente», «siempre» y «exclusivamente» suelen hacer falsa la opción.</li>
</ul></div>`,

3: `
<h3>Jerarquía de memoria</h3>
<div class="tabla"><table>
<tr><th>Nivel</th><th>Tecnología</th><th>Acceso</th></tr>
<tr><td>Registros</td><td>Biestables</td><td>0,25–0,5 ns</td></tr>
<tr><td>Caché</td><td>SRAM</td><td>0,5–25 ns</td></tr>
<tr><td>Principal</td><td>DRAM</td><td>80–300 ns</td></tr>
<tr><td>Secundaria</td><td>Disco (acceso directo)</td><td>5–20 ms</td></tr>
<tr><td>Auxiliar</td><td>Cinta (acceso secuencial)</td><td>Minutos</td></tr>
</table></div>
<ul>
<li>Al bajar: más capacidad, más lento, <b>menos coste por bit</b>.</li>
<li><b>Memoria interna</b> = registros + caché + principal. La memoria virtual reside en la externa.</li>
<li>Lo que hay en un nivel está también en el inmediatamente inferior.</li>
</ul>
<h3>Mapa de memoria</h3>
<ul>
<li>m líneas de dirección → 2<sup>m</sup> posiciones. 10 → 1K, 16 → 64K, 20 → 1M, 30 → 1G.</li>
<li><b>Mapa común</b>: un único mapa para memoria y E/S, sin instrucciones de E/S. Lo que ocupa la E/S se le resta a la memoria.</li>
<li><b>Mapa no común</b>: dos mapas, instrucciones IN/OUT y señales MREQ# / IOREQ# (o IO/M#).</li>
<li><b>Decodificación completa</b>: una posición física ↔ una dirección. <b>Incompleta</b>: varias direcciones por posición; más sencilla. Solo es posible si sobra sitio (al menos un bit sin usar). No dependen de que el mapa sea común.</li>
</ul>
<h3>Cubrir memoria con módulos</h3>
<p class="formula">Módulos = (bits de la palabra ÷ bits del módulo) × (posiciones totales ÷ posiciones del módulo)</p>
<ul>
<li>Para comprobar una opción, multiplica: nº de módulos × capacidad del módulo debe dar la capacidad total, y el ancho tiene que cuadrar.</li>
<li><b>Tamaño básico</b> (T<sub>bas</sub>): trozos = 2<sup>m</sup> ÷ T<sub>bas</sub> = salidas del decodificador; a sus entradas van las líneas de más peso.</li>
<li>Módulo = T<sub>bas</sub> → salida directa a CS#. Módulo mayor → puerta AND (salidas activas a nivel bajo). Módulo menor → segundo decodificador (o incompleta).</li>
</ul>
<h3>Líneas de cada tipo de módulo</h3>
<div class="tabla"><table>
<tr><th>Tipo</th><th>Líneas además de Ai, Di, CS y OE</th></tr>
<tr><td>ROM / PROM / EPROM</td><td>Ninguna (no hay WE)</td></tr>
<tr><td>RAM = SRAM</td><td>WE</td></tr>
<tr><td>DRAM</td><td>WE, RAS y CAS (fila y columna); necesita refresco</td></tr>
<tr><td>NOVRAM</td><td>WE, Store (RAM → EEPROM) y Recall (EEPROM → RAM)</td></tr>
</table></div>
<h3>Memoria virtual y caché</h3>
<div class="tabla"><table>
<tr><th></th><th>Memoria virtual</th><th>Caché</th></tr>
<tr><th>Para qué</th><td>Aumentar la <b>capacidad</b> (área de trabajo)</td><td>Aumentar la <b>velocidad</b></td></tr>
<tr><th>Quién la gestiona</th><td>Hardware (MMU) <b>y</b> software (S.O.)</td><td><b>Solo hardware</b></td></tr>
<tr><th>Dónde está</th><td>Disco</td><td>SRAM junto a la CPU</td></tr>
</table></div>
<p>La <b>MMU</b> traduce direcciones; si falta la página avisa al <b>S.O.</b>, que la trae. La <b>TLB</b> guarda las últimas entradas de la tabla de páginas.</p>
<div class="tabla"><table>
<tr><th>Caché</th><th>En serie</th><th>En paralelo</th></tr>
<tr><th>Petición</th><td>Primero a la caché; solo si falla, a MP</td><td>A la vez a caché y MP</td></tr>
<tr><th>Uso del bus de MP</th><td>Solo en fallos</td><td><b>Siempre</b></td></tr>
<tr><th>Penaliza los fallos</th><td><b>Sí</b></td><td>No</td></tr>
<tr><th>Se puede quitar</th><td>No</td><td>Sí</td></tr>
<tr><th>Multiprocesadores</th><td><b>Adecuada</b></td><td>No ayuda</td></tr>
</table></div>
<ul>
<li>Reducir la penalización por fallo: <b>memoria ancha</b> o <b>entrelazada</b> (bancos independientes que solapan accesos).</li>
<li>Entrelazada de orden <b>inferior</b>: los bits de menos peso eligen el banco → direcciones consecutivas en bancos distintos.</li>
</ul>
<h3>Protección</h3>
<ul>
<li>Niveles <b>usuario</b> (restringido) y <b>núcleo</b> (el más permisivo, para el S.O.). Se pasa a núcleo solo mediante interrupción.</li>
<li>El hardware vigila y genera la excepción; el S.O. decide qué hacer.</li>
<li><b>Registros de borde</b>: asignación continua; los carga el S.O. con instrucciones privilegiadas. <b>Cerrojo y clave</b>: bloques con código de acceso, comprobado por hardware.</li>
</ul>
<h3>Dispositivos</h3>
<ul>
<li><b>SRAM</b> respecto a DRAM: ×5 rápida, ×2 grande, ×2 cara. <b>DDR</b>: transfiere en los dos flancos del reloj.</li>
<li><b>Disco</b>: tiempo de acceso = búsqueda + latencia. Pista → sector (unidad de transferencia) → cilindro (pistas alineadas).</li>
<li><b>RAID 1</b> espejo, <b>RAID 3</b> un disco solo para redundancia, <b>RAID 5</b> redundancia repartida.</li>
<li><b>Ópticos</b>: CD-ROM/DVD-ROM moldeados, CD-R una sola escritura, CD-RW regrabable.</li>
</ul>
<div class="trampas"><h3>Trampas típicas</h3><ul>
<li>8 G<b>bits</b> no son 8 G<b>Bytes</b>.</li>
<li>«La caché más usada en sistemas <b>paralelos</b>» es la <b>serie</b>.</li>
<li>La caché <b>no</b> aumenta el espacio de trabajo; la memoria virtual sí.</li>
<li>El nivel más rápido son los registros, no la caché.</li>
</ul></div>`,

4: `
<h3>Cómo se puede hacer una operación (de más rápida a más lenta)</h3>
<ol>
<li>Circuito <b>combinacional</b> (una sola fase).</li>
<li>Circuito secuencial con unidad de control <b>propia</b>.</li>
<li>Circuito secuencial gobernado por la <b>UC de la CPU</b>.</li>
<li>Mediante un <b>programa</b> (siempre es posible).</li>
</ol>
<p>Un operador combinacional es siempre <b>paralelo</b>; el serie (dígito a dígito) es secuencial. Monádico = 1 operando, diádico = 2. Una UO con enteros y coma flotante <b>suele</b> tener dos bancos de registros, pero no es obligatorio.</p>
<h3>Desplazamientos</h3>
<ul>
<li><b>Lógico</b>: entran ceros. <b>Circular</b>: lo que sale por un lado entra por el otro. <b>Aritmético</b>: conserva el signo.</li>
<li>Aritmético a la <b>izquierda</b> k posiciones = × 2<sup>k</sup> (puede desbordar). A la <b>derecha</b> = ÷ 2<sup>k</sup>.</li>
<li>En signo-magnitud el bit de signo no se mueve. En C2 a la derecha entra una copia del signo.</li>
</ul>
<h3>Extensión de signo (de n a m bits)</h3>
<div class="tabla"><table>
<tr><th>Sistema</th><th>Se rellena con</th></tr>
<tr><td>Binario puro</td><td>Ceros</td></tr>
<tr><td>Signo-magnitud</td><td>El signo pasa al primer bit; en medio, ceros</td></tr>
<tr><td>C1 y C2</td><td>Copia del bit de signo</td></tr>
<tr><td>Exceso Z, <b>mismo</b> Z</td><td><b>Ceros siempre</b></td></tr>
<tr><td>Exceso 2<sup>n−1</sup> → 2<sup>m−1</sup></td><td>El primer bit se queda delante; el resto de huecos y su antigua posición, con su inverso</td></tr>
<tr><td>Coma flotante</td><td>Mantisa y exponente por separado</td></tr>
</table></div>
<p>Ejemplo con 0110 en exceso 8 (vale −2): mismo exceso → 0000 0110. A exceso 128 → 0111 1110.</p>
<h3>Suma y resta en coma flotante</h3>
<ol>
<li>Separar exponentes y mantisas.</li>
<li><b>Restar</b> los exponentes → mantisa a desplazar y cuántas posiciones.</li>
<li>Desplazar a la <b>derecha</b> la mantisa del <b>menor</b> exponente.</li>
<li>Sumar o restar mantisas.</li>
<li>Normalizar y redondear (puede que haya que volver a normalizar).</li>
</ol>
<p><b>Multiplicación</b>: se <b>suman</b> exponentes y se resta el exceso. <b>División</b>: se <b>restan</b> y se suma el exceso.</p>
<h3>Precisión múltiple</h3>
<ul>
<li>El dato ocupa más de una posición o registro. La suma se hace a trozos, propagando el acarreo.</li>
<li>Signo y desbordamiento salen de la <b>última</b> operación; el cero necesita <b>todas</b>.</li>
<li>El producto de n × n bits ocupa hasta 2n bits.</li>
</ul>
<h3>Biestables de estado</h3>
<p>Z, N/S, V/O y C. Los usa la <b>UC</b> como entrada (saltos) y la <b>UO</b> usa el <b>acarreo C</b> (suma con acarreo).</p>
<h3>Redondeo</h3>
<div class="tabla"><table>
<tr><th>Técnica</th><th>Cómo</th><th>Error</th><th>Notas</th></tr>
<tr><td>Truncamiento</td><td>Quitar los bits que sobran</td><td>&lt; RES</td><td>Rápido; acumula por defecto (positivos)</td></tr>
<tr><td>Redondeo p. d.</td><td>Al más próximo; si es justo la mitad, sube</td><td>≤ RES/2</td><td>No acumula; más costoso</td></tr>
<tr><td>Truncar y último bit a 1</td><td>Truncar y poner a 1 el último bit</td><td>&lt; RES según apuntes; el examen de 2015 daba ≤ RES</td><td>Rápido y no acumula</td></tr>
</table></div>
<p>Ejemplos a 4 bits: 0,0111<u>01</u> → las tres dan 0,0111. 0,0110<u>01</u> → solo «bit a 1» da 0,0111. 0,0111<u>11</u> → redondeo da 0,1000 y las otras dos 0,0111.</p>
<h3>Coprocesadores</h3>
<ul>
<li>Es un procesador, tiene instrucciones propias y <b>comparte el PC</b> con la CPU (un único flujo de instrucciones). Es opcional y no tiene por qué ser matemático.</li>
<li>El <b>procesador de E/S no es un coprocesador</b>: tiene su propio PC y su programa.</li>
</ul>
<div class="tabla"><table>
<tr><th>Conexión</th><th>Ejemplo</th><th>A favor / en contra</th></tr>
<tr><td>Interfaz inteligente de control</td><td>Intel 8087</td><td><b>Sin ciclos adicionales</b>; duplica circuitería y va al ritmo del más lento</td></tr>
<tr><td>Bus especial de señales e instrucciones</td><td>NS 16081</td><td>Puede ser más rápido que la CPU; sobrecarga la CPU</td></tr>
<tr><td>Instrucciones especiales</td><td>Motorola 68881</td><td>Sin señales especiales ni límite de coprocesadores; gasta bus en cada orden</td></tr>
</table></div>
<div class="trampas"><h3>Trampas típicas</h3><ul>
<li>Izquierda multiplica, derecha divide.</li>
<li>«En la <b>suma</b> en coma flotante se <b>suman</b> los exponentes» → falso, se restan.</li>
<li>Si no hay circuito de división se hace por <b>programa</b>, no hace falta coprocesador.</li>
<li>Exceso con el mismo Z: ceros, tanto si es positivo como negativo.</li>
</ul></div>`,

5: `
<h3>Unidad de Control</h3>
<ul>
<li>Genera las <b>señales de control</b> a partir de: instrucción (IR), registro de estado, contador de periodos y señales de E/S. Usa el PC para secuenciar.</li>
<li>Básico: buscar → decodificar → ejecutar. Además atiende anomalías e interrupciones.</li>
</ul>
<h3>Modos de direccionamiento</h3>
<div class="tabla"><table>
<tr><th>Modo</th><th>Dónde está el objeto</th><th>Ejemplo</th></tr>
<tr><td>Inmediato</td><td>En la propia instrucción</td><td>#128</td></tr>
<tr><td>Directo absoluto a memoria</td><td>En la dirección que da la instrucción</td><td>1000h</td></tr>
<tr><td>Directo absoluto a página base</td><td>Igual, pero con dirección corta</td><td></td></tr>
<tr><td>Directo absoluto a registro</td><td>En el registro</td><td>.2</td></tr>
<tr><td>Directo relativo a PC</td><td>PC + desplazamiento</td><td>Bucles</td></tr>
<tr><td>Directo relativo a base</td><td>Base + desplazamiento (el registro <b>no</b> cambia)</td><td>18(.4)</td></tr>
<tr><td>Directo relativo a índice</td><td>Índice + desplazamiento (el registro <b>cambia</b>)</td><td>18(.2++)</td></tr>
<tr><td>Relativo a pila</td><td>Donde apunta SP</td><td>PUSH, POP</td></tr>
<tr><td>Indirecto (…)</td><td>La dirección obtenida contiene <b>otra dirección</b></td><td>(18(.4))</td></tr>
<tr><td>Implícito</td><td>Lo fija el código de operación</td><td>CLC</td></tr>
</table></div>
<ul>
<li>Pre-autoincremento: incrementa y luego suma. Post-incremento: suma y luego incrementa. El incremento se adapta al tamaño del operando.</li>
<li>Relativo: menos bits en la instrucción, pero hay que hacer una suma.</li>
</ul>
<h3>Accesos a memoria (sin contar los de buscar la instrucción)</h3>
<div class="tabla"><table>
<tr><th></th><th>Con operando (ADD…)</th><th>Salto incondicional</th><th>Salto condicional</th></tr>
<tr><th>Inmediato</th><td>0</td><td>No existe</td><td>No existe</td></tr>
<tr><th>Directo a memoria</th><td>≥ 1</td><td><b>0</b></td><td>0</td></tr>
<tr><th>Indirecto a memoria</th><td>≥ 2</td><td>≥ 1</td><td><b>Puede ser 0</b></td></tr>
</table></div>
<p>Por eso el directo a memoria «<b>puede</b> no implicar accesos». El indirecto depende de lo que excluya el enunciado: lee bien si habla de bifurcaciones condicionales.</p>
<h3>Instrucciones y formatos</h3>
<ul>
<li>El <b>código de operación</b> indica siempre la operación, el tipo de operando, el modo de direccionamiento y el formato. Es siempre lo <b>primero</b> que se lee. Dentro de un formato tiene tamaño fijo; entre formatos puede variar.</li>
<li>Bits del código de operación: 2<sup>x</sup> ≥ operaciones × modos. Bits del campo de registro: 2<sup>y</sup> ≥ nº de registros.</li>
<li><b>Completo</b>: cualquier tarea computable en tiempo <b>finito</b>. <b>Eficaz</b>: además, rápido. <b>Regular</b>: sin casos especiales. <b>Ortogonal</b>: cualquier operación con cualquier operando y modo.</li>
<li>La Máquina de Turing tiene 4 instrucciones y es completa: tener más instrucciones no hace un repertorio más completo ni más eficaz.</li>
<li>COMPARE resta sin guardar el resultado: solo cambia los biestables.</li>
</ul>
<h3>Rupturas de secuencia</h3>
<div class="tabla"><table>
<tr><th></th><th>Programadas</th><th>No programadas</th></tr>
<tr><td>Qué son</td><td>JMP, BZ, CALL, RET, <b>INT n</b></td><td>Interrupciones externas y excepciones (cepos o traps)</td></tr>
<tr><td>Causa</td><td>Una instrucción del programa</td><td>Externa a la CPU, o interna (desbordamiento, código prohibido…)</td></tr>
</table></div>
<div class="tabla"><table>
<tr><th></th><th>Se guarda</th><th>Se recupera con</th></tr>
<tr><td>CALL</td><td>Solo el <b>PC</b></td><td>RET</td></tr>
<tr><td>Interrupción</td><td><b>PC y SR</b></td><td>IRET / RETI</td></tr>
</table></div>
<ul>
<li>Las interrupciones se atienden al <b>terminar la instrucción en curso</b>.</li>
<li><b>Estado del computador</b>: PC, registros generales, biestables de estado y de E/S, registros de protección… Se guarda para poder volver, normalmente en la pila.</li>
</ul>
<h3>Arranque</h3>
<p>El <b>reset</b> pone valores conocidos en los registros. El PC apunta a una <b>ROM</b> con la inicialización y el cargador (<b>bootstrap</b>), que trae el sistema operativo del disco a memoria principal.</p>
<div class="trampas"><h3>Trampas típicas</h3><ul>
<li>La base <b>no</b> se modifica; el índice <b>sí</b>.</li>
<li>El inmediato no existe en los saltos, pero sí en las aritméticas.</li>
<li>Completo = tiempo <b>finito</b>; eficaz = tiempo <b>reducido</b>.</li>
<li>Una bifurcación condicional no siempre rompe la secuencia.</li>
<li>El IR tiene la instrucción en curso; el PC, la dirección de la siguiente.</li>
</ul></div>`,

6: `
<h3>Unidades de E/S y niveles</h3>
<ul>
<li>Las unidades de E/S <b>conectan y adaptan</b> los periféricos: más lentos que la CPU, a veces de un byte de ancho, de lectura, de escritura o de ambas.</li>
<li><b>Operación de E/S</b> (software; uno o varios bloques, errores, conversión de código) ⊃ <b>transferencia de bloque</b> (software o DMA) ⊃ <b>transferencia elemental</b> (hardware; un dato, un ciclo de bus).</li>
<li>p bits de dirección → 2<sup>p</sup> puertas de E/S. Selección <b>centralizada</b> (decodificadores comunes) o <b>independiente</b> (cada puerta reconoce la suya).</li>
<li>Conexión de datos: <b>bus común</b> (triestado a la entrada, registro a la salida; ampliable) o <b>multiplexor/demultiplexor</b> (difícil de ampliar).</li>
</ul>
<div class="tabla"><table>
<tr><th>Transferencia elemental</th><th>Quién marca el ritmo</th><th>Pega</th></tr>
<tr><td>Síncrona</td><td>La CPU</td><td>No sabe si ha salido bien</td></tr>
<tr><td>Asíncrona sin interbloqueo</td><td>El periférico contesta (ACP)</td><td>Parte de los tiempos son fijos</td></tr>
<tr><td>Asíncrona con interbloqueo (<b>handshaking</b>)</td><td>Cada señal espera a la otra</td><td>Si no contesta, se bloquea</td></tr>
</table></div>
<h3>Quién mueve los datos</h3>
<div class="tabla"><table>
<tr><th>Técnica</th><th>Quién mueve los datos</th><th>Cuándo interviene la CPU</th></tr>
<tr><td>Programada (encuesta)</td><td>CPU</td><td>Continuamente, preguntando</td></tr>
<tr><td>Por interrupciones</td><td>CPU</td><td>En cada dato, cuando avisa el dispositivo</td></tr>
<tr><td>DMA</td><td><b>DMAC</b></td><td>Al principio (programarlo) y al final de cada bloque</td></tr>
<tr><td>Procesador o canal de E/S</td><td>Procesador de E/S</td><td>Lanza el programa de canal; puede encadenar bloques</td></tr>
</table></div>
<h3>DMA</h3>
<ul>
<li>Bloque de control: dirección de memoria, dirección del periférico, tipo de operación y número de datos. <b>Hay que programarlo siempre.</b></li>
<li>Por cada dato: dirección + 1 y contador − 1. Al acabar <b>provoca una interrupción</b> (el esquema 2026-27 añade «o no», según el bloque de control).</li>
<li>Sin la CPU solo hace <b>un bloque</b>.</li>
<li>BUSREQ → la CPU cede los buses (alta impedancia) y activa BUSACK → el DMAC transfiere → los devuelve.</li>
<li><b>Memoria multipuerta</b>: el DMAC tiene su puerta; accesos simultáneos salvo al mismo bloque; cara. <b>Robo de ciclo</b>: una sola puerta compartida; económica, pero la duración de las instrucciones varía.</li>
</ul>
<div class="tabla"><table>
<tr><th>Modo del DMAC</th><th>Cuándo devuelve los buses</th></tr>
<tr><td>Byte</td><td>Después de cada dato</td></tr>
<tr><td>Demanda (<b>BURST</b>)</td><td>Cuando el periférico deja de estar disponible</td></tr>
<tr><td>Continuo (<b>BLOCK</b>)</td><td>Al terminar el bloque, esté o no disponible el periférico</td></tr>
</table></div>
<h3>DMAC, coprocesador y canal de E/S</h3>
<div class="tabla"><table>
<tr><th></th><th>DMAC</th><th>Coprocesador</th><th>Procesador / canal de E/S</th></tr>
<tr><th>¿Es un procesador?</th><td>No</td><td>Sí</td><td>Sí</td></tr>
<tr><th>¿PC propio?</th><td>No tiene</td><td><b>No</b>, usa el de la CPU</td><td><b>Sí</b></td></tr>
<tr><th>¿Instrucciones propias?</th><td>No, se programan sus registros</td><td>Sí</td><td>Sí, de canal</td></tr>
<tr><th>¿Cómo recibe el encargo?</th><td>Por sus puertas de E/S</td><td>Del flujo de instrucciones</td><td>Lo lee de <b>memoria</b></td></tr>
</table></div>
<ul>
<li>El bit de <b>encadenamiento</b> enlaza varios bloques de especificaciones: eso es un <b>programa de canal</b>.</li>
<li><b>Selector</b> o simple: un periférico rápido cada vez. <b>Multiplexado</b>: muchos lentos a la vez, entrelazando bytes. <b>Multiplexado por bloques</b>: rápidos, por ráfagas. <b>Flotante</b>: no está atado a unos periféricos concretos.</li>
</ul>
<h3>Interrupciones</h3>
<ol>
<li>Llega la petición y la CPU termina la instrucción en curso.</li>
<li>Si no están inhibidas, la acepta, inhibe las demás y guarda PC y SR.</li>
<li>Obtiene la dirección de la rutina (con el vector) y la ejecuta.</li>
<li>IRET recupera PC y SR y sigue el programa.</li>
</ol>
<ul>
<li><b>Línea única</b>: dirección fija y encuesta por programa. <b>Con línea de aceptación</b>: la INTA pasa en cadena, pero la rutina sigue siendo única. <b>Vectorizada</b>: el dispositivo suministra <b>información relativa</b> a la dirección de la rutina y no hace falta encuesta. La rutina la ejecuta siempre la <b>CPU</b>.</li>
<li>Se inhiben con el biestable general (<b>BGII</b>), el registro de <b>máscara</b> o el de <b>nivel</b>. La <b>no enmascarable</b> se salta la máscara y el nivel.</li>
<li><b>Interrupciones software</b> (INT n en el 8086): son rupturas <b>programadas</b>.</li>
<li>8086: 4 bytes por vector → dirección = n × 4. CLI inhibe, STI habilita. Un vector de 16 bits por un bus de datos de 8 necesita 2 ciclos.</li>
</ul>
<h3>Prioridades</h3>
<div class="tabla"><table>
<tr><th>Gestión</th><th>Quién decide</th><th>Ejemplo</th></tr>
<tr><td>Distribuida</td><td>Los propios peticionarios, entre ellos</td><td>Daisy-chain (manda la posición), lógica distribuida</td></tr>
<tr><td>Centralizada</td><td>Un gestor único</td><td>Controlador de interrupciones</td></tr>
<tr><td>Híbrida</td><td>Mezcla de las dos</td><td>Niveles en un gestor y cadena dentro de cada nivel</td></tr>
</table></div>
<p>El <b>controlador de interrupciones</b> gestiona las peticiones, pero <b>no las atiende</b>: eso lo hace la CPU.</p>
<h3>Sistema operativo</h3>
<p>Los programas piden la E/S con <b>llamadas al sistema</b>. El <b>driver</b> es el programa que maneja un periférico concreto. <b>SPOOL</b>: el disco hace de almacén intermedio para los periféricos lentos, como la impresora.</p>
<div class="trampas"><h3>Trampas típicas</h3><ul>
<li>«El DMAC realiza varios bloques / la operación completa» → falso: <b>un bloque</b>.</li>
<li>«El DMAC es un procesador de E/S» → falso. «Un canal de E/S es un procesador» → cierto.</li>
<li>«Una interrupción vectorizada se atiende siempre» → falso, se puede inhibir.</li>
<li>Con las interrupciones inhibidas: ni «inmediatamente» ni «nunca».</li>
<li>BURST es el modo <b>demanda</b>; el que no suelta el bus hasta acabar es <b>BLOCK</b>.</li>
<li>La operación de DMA puede hacerse aunque la CPU esté en una rutina de interrupción.</li>
</ul></div>`,
};
