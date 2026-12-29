// Exámenes de otros años (Wuolah), de 2014 a 2016. Formato en moodle.js.
const EXAMENES = {
  w25: 'Enero 2025', w19s: 'Septiembre 2019', w19f: 'Febrero 2019', w18: 'Septiembre 2018',
  w17: 'Septiembre 2017', w16: 'Septiembre 2016', w15: 'Septiembre 2015', w14: 'Septiembre 2014',
};

/* ---------- SEPTIEMBRE 2014 ---------- */
P('w14-1', 1, 'De los tipos de sistema computador, indica aquel en el que el registro acumulador es imprescindible:',
  ['En el computador de cuatro direcciones', 'En el computador de tres direcciones', 'En el computador de dos direcciones', NINGUNA], 'D',
  'Es imprescindible en el de <b>una</b> dirección, que no aparece: ahí está el otro operando y también el resultado.');
P('w14-2', 1, 'El esquema de sistema computador propuesto por el matemático de origen húngaro John Von Neumann responde al nombre de:',
  ['Máquina de Programa Almacenado porque antes de operar deben almacenarse las instrucciones en un disco duro', 'Máquina Programable por ser la primera máquina con capacidad de realizar distintas secuencias de órdenes', 'Máquina de Programa Almacenado porque antes de operar deben almacenarse las instrucciones en una memoria secundaria', NINGUNA], 'D',
  'El nombre es correcto, pero el programa se almacena en la <b>memoria principal</b>, no en disco ni en memoria secundaria.');
P('w14-3', 1, 'En un computador de dos direcciones con modelos de ejecución REG-REG (operaciones aritméticas y lógicas) y REG-MEM (cargas y almacenamientos), la operación A ← A+B (A y B direcciones de memoria principal), necesita:',
  ['Una instrucción', 'Dos instrucciones', 'Tres instrucciones', 'Cuatro instrucciones'], 'D',
  'Cargar A en R1, cargar B en R2, ADD R1, R2 y almacenar R1 en A. La suma solo puede hacerse entre registros.');
P('w14-4', 1, 'El computador Von Neumann:',
  ['Debe tener instrucciones de bifurcación condicional', 'Debe tener instrucciones de multiplicación', 'Debe tener interrupciones vectorizadas', 'Debe tener registro contador de programa'], 'A',
  'Poder romper la secuencia es uno de los tres principios de Von Neumann. El PC no es obligatorio (cuatro direcciones) y multiplicar se puede hacer con sumas.');
P('w14-5', 1, 'En un computador de tres direcciones, ¿en qué dirección de memoria principal se encuentra la siguiente instrucción a ejecutar?',
  ['En la que indica el registro contador de programa', 'En la que indica el tercer campo de dirección del formato de la instrucción', 'En la que indica el registro de estado', 'En la que indica el primer campo de dirección del formato de la instrucción'], 'A',
  'Con tres direcciones los campos son operando 1, operando 2 y resultado; la siguiente instrucción la señala el PC.');
P('w14-6', 2, 'Sea la cadena binaria 0,10…0, está normalizada:',
  ['En bases 2, 4, 8 y 16', 'Sólo en base 2', 'Sólo en base 4', NINGUNA], 'A',
  'El primer bit es 1, así que el primer dígito no es cero en ninguna base potencia de 2.',
  { nota: 'En Wuolah está cortada la opción {A} de esta pantalla («En bases»). La hemos completado.' });
P('w14-7', 2, 'Indica en cuál de los siguientes sistemas de representación el rango puede ser exclusivamente de valores negativos:',
  ['Signo-magnitud', 'Exceso', 'Complemento a 1', 'No es posible tener valores negativos exclusivamente'], 'B',
  'Eligiendo un exceso Z mayor que 2<sup>n</sup>−1, todas las combinaciones dan un valor negativo.');
P('w14-8', 2, 'Una resolución menor que la unidad se puede obtener:',
  ['Únicamente en un sistema en formato de coma flotante (tanto con mantisa entera como fracción)', 'En un sistema de coma fija', 'En un sistema en formato de coma flotante, únicamente si la mantisa es fracción', NINGUNA], 'B',
  'En coma fija basta con reservar bits detrás de la coma. {A} y {C} fallan por el «únicamente».');
P('w14-9', 2, 'En un sistema con formato de coma flotante, la mantisa está normalizada:',
  ['Siempre que sea fracción', 'Siempre que tenga su primer bit implícito', 'Siempre que sea entera', 'Nunca'], 'B',
  'El bit implícito solo se puede omitir porque la normalización garantiza que siempre vale 1.', { g: 'implicito' });
P('w14-10', 2, 'Sea la información digital 1100, con representación polinomial M(x) = x<sup>3</sup> + x<sup>2</sup>. Para un sistema de representación polinomial, el grado del polinomio generador sería:',
  ['r = 3', 'r = 4', 'Con los datos proporcionados no es posible saberlo', NINGUNA], 'C',
  'M(x) es el mensaje. El polinomio generador P(x) se elige aparte y no depende del mensaje.');
P('w14-11', 3, 'Atendiendo a la característica del coste por bit en los niveles de memoria, se puede decir que:',
  ['El coste por bit disminuye a medida que subimos en los niveles de jerarquía de memoria', 'El coste por bit es importante en cuanto a procesamiento se refiere, no en cuanto a almacenamiento', 'El coste por bit disminuye según aumenta la capacidad de los niveles de jerarquía de memoria', 'El coste por bit suele disminuir cuando el tiempo de acceso se reduce'], 'C',
  'Al bajar en la jerarquía: más capacidad, más lento y más barato por bit.');
P('w14-12', 3, 'Para una misma tecnología, ¿cuál de los siguientes tipos de memoria es razonable que tenga un coste superior?',
  ['Una RAM de 2Kx16', 'Una EEPROM de 8Kx4', 'Una NOVRAM de 4Kx8', 'Una EPROM de 1Kx32'], 'C',
  'Todas tienen 32 Kbits, así que decide el tipo: la NOVRAM lleva dentro una RAM y además una EEPROM.');
P('w14-13', 3, 'En un sistema computador con memoria virtual, ¿cuál es la función principal de la Unidad de Manejo de Memoria (MMU)?',
  ['Transferir páginas a memoria principal', 'Traducir las direcciones de memoria definidas por la CPU', 'Comunicarse con el sistema operativo', NINGUNA], 'B',
  'Traduce dirección virtual → real. Si la página no está, avisa al sistema operativo, que es quien la transfiere.');
P('w14-14', 3, 'En un sistema con memoria caché, la conexión paralela:',
  ['Permite aumentar las posiciones de memoria a las que tiene acceso la CPU', 'Disminuye el tiempo de acceso en caso de acierto', 'Implica mayor uso del bus del sistema', 'Implica mayor penalización por fallo que la conexión serie'], 'C',
  'Cada petición va a la vez a la caché y a memoria principal, así que el bus se usa siempre. A cambio no penaliza los fallos.');
P('w14-15', 3, 'Comparada con la conexión paralela, una de las desventajas de la conexión serie de la memoria caché es:',
  ['Su coste por ser necesaria mayor capacidad', 'La restricción o limitación que impone al sistema operativo', 'La penalización por fallos de caché', 'La necesidad de un sistema operativo especial'], 'C',
  'En serie primero se mira la caché y, solo si falla, se va a memoria: los dos tiempos se suman.');
P('w14-16', 4, 'La operación de multiplicación 1Ch*11, da como resultado el valor:',
  ['134', '476', '308', '1DCh'], 'C',
  '1Ch = 28 y 11 está en decimal: 28 × 11 = 308. La opción 476 (= 1DCh) sale si lees 11 como hexadecimal (17).');
P('w14-17', 4, 'Operar en múltiple precisión:',
  ['Aunque tengamos varios registros para operar, no es posible hacerlo siempre', 'Es posible únicamente si el repertorio de instrucciones del sistema computador contempla tales operaciones', 'Obliga a operar con datos representados en el sistema de complemento a 2', 'Implica hacer uso de más de un registro para almacenar un dato'], 'D',
  'El dato tiene más bits que la palabra, así que ocupa varios registros o posiciones de memoria. Se puede programar a trozos aunque no haya instrucciones específicas.');
P('w14-18', 4, 'Dada la representación binaria 0,1110101, si queremos representarla en un sistema con parte fracción de 4 bits y aplicando la técnica de truncamiento y bit menos significativo a 1, se obtiene como resultado y como error:',
  ['0,1111 y 0,0000101 de error por exceso', '0,1111 y 0,0000011 de error por exceso', '0,1111 y 0,0000011 de error por defecto', '0,1111 y 0,0000101 de error por defecto'], 'B',
  'Truncar: 0,1110; último bit a 1: 0,1111. Error: 0,1111000 − 0,1110101 = 0,0000011, por exceso porque el resultado es mayor.');
P('w14-19', 4, 'La operación de cambio de signo en un sistema de C1 y n bits se realiza:',
  ['Complementando cada uno de los bits y sumando 1', 'Restando de 2<sup>n</sup>−1 la combinación de bits dada', 'Restando de 2<sup>n−1</sup>', 'Complementando el bit de signo'], 'B',
  'El C1 es (2<sup>n</sup> − 1) menos el número, que equivale a invertir todos los bits. La opción {A} describe el C2 y la {D}, signo-magnitud.',
  { nota: 'En Wuolah la opción {B} de esta pantalla aparece como «2^(n-1)». Es una errata: la fórmula del C1 es 2<sup>n</sup>−1.' });
P('w14-20', 4, 'Si aplicamos un desplazamiento aritmético a izquierda de una posición a la combinación 101000 representada en signo-magnitud, se obtiene:',
  ['010001', '110000', '010000', '110001'], 'B',
  'El signo (1) no se toca. La magnitud 01000 pasa a 10000: de −8 a −16.');
P('w14-21', 5, 'La fase de búsqueda de instrucción:',
  ['Implica una o varias operaciones de lectura en la memoria principal', 'Implica operaciones de lectura en el disco duro', 'Puede implicar o no operaciones de lectura en la memoria principal', NINGUNA], 'A',
  'La instrucción siempre se lee de memoria principal, en tantos accesos como posiciones ocupe.');
P('w14-22', 5, 'El modo de direccionamiento directo relativo a registro índice se emplea en la instrucción:',
  ['BZ (18(.4))', 'AND .15, 18(.2++)', 'SUB .2, (.5)', 'En ninguna de las otras instrucciones'], 'B',
  '18(.2++) es desplazamiento + registro con autoincremento: índice. {A} lleva un paréntesis exterior (indirecto) y {C} no tiene desplazamiento ni incremento.');
P('w14-23', 5, 'La información relativa a la instrucción en curso se encuentra almacenada en:',
  ['El registro contador de programa', 'El registro de instrucción', 'La posición de memoria que indica el Contador de Programa', NINGUNA], 'B',
  'El IR contiene la instrucción en curso. El PC ya apunta a la siguiente.');
P('w14-24', 5, 'Según definiciones de modos de direccionamiento dados, indica cuál de las siguientes instrucciones tiene sentido:',
  ['CALL 2 (Directo Absoluto a Memoria)', 'CALL #2 (Inmediato)', 'CALL .2 (Directo Absoluto a Registro)', NINGUNA], 'A',
  'Un salto necesita la dirección de memoria de la instrucción destino. En inmediato el «objeto» sería la propia instrucción, y en directo a registro estaría dentro de un registro.',
  { duda: 'La plantilla de 2014 descarta el directo a registro en los saltos, pero la corrección oficial de enero de 2025 (nº 19) lo da por posible.' });
P('w14-25', 5, 'El modo de direccionamiento indirecto absoluto a memoria:',
  ['Siempre implica como mínimo dos accesos a memoria', 'No se puede definir en las máquinas de una dirección', 'No es posible emplearlo en las instrucciones de bifurcación', 'Puede implicar uno o varios accesos a memoria'], 'D',
  'Con operando: leer el puntero y leer el dato (dos o más). En un salto: solo leer el puntero (uno).', { g: 'indirecto' });
P('w14-26', 6, 'Una operación de DMA:',
  ['No se puede hacer si la CPU está ejecutando la rutina de atención de una interrupción', 'Siempre tiene que hacerse por robo de ciclo', 'Se puede hacer en cualquier sistema con cualquier CPU', NINGUNA], 'D',
  'Se puede hacer durante una rutina de interrupción; además del robo de ciclo existe la memoria multipuerta; y la CPU tiene que poder ceder los buses (BUSRQ/BUSACK).');
P('w14-27', 6, 'Las interrupciones software del microprocesador 8086 son:',
  ['Rupturas de secuencia condicionales', 'Rupturas de secuencia programadas', 'Rupturas de secuencia no programadas', 'Bifurcaciones sin retorno'], 'B',
  'Las provoca la instrucción INT, que está escrita en el programa. Por eso son rupturas programadas, aunque se llamen interrupciones.', { g: 'swint' });
P('w14-28', 6, 'La gestión de prioridades de interrupción:',
  ['Debe hacerla forzosamente un controlador de interrupciones externo a la CPU', 'Puede realizarla la propia CPU', 'No es posible si la CPU tiene una única línea de petición de interrupción', NINGUNA], 'B',
  'Puede hacerla la CPU (por ejemplo, con varias líneas o preguntando por programa), un controlador externo o una daisy-chain.');
P('w14-29', 6, 'Una operación de acceso directo a memoria:',
  ['Únicamente puede realizarla un DMAC', 'Es imprescindible para cualquier sistema de E/S', 'Puede realizarla un Procesador de E/S', 'Nunca implica gestión de prioridad en el sistema computador'], 'C',
  'Tienen capacidad de DMA tanto los DMAC como los procesadores de E/S.');
P('w14-30', 6, 'Dado el vector de interrupción ABCAh, en un computador con bus de datos de 8 bits:',
  ['Sería necesario un único ciclo de bus si se enviara dicho vector por el bus de datos', 'Serían necesarios dos ciclos de bus si se enviara dicho vector por el bus de datos', 'No es posible enviar nunca dicho vector por el bus de datos', 'Se emplearía siempre un único ciclo de bus si se enviara dicho vector por el bus de direcciones'], 'B',
  'ABCAh son 16 bits: por un bus de 8 hacen falta dos viajes.');

/* ---------- SEPTIEMBRE 2015 ---------- */
P('w15-1', 1, 'En la arquitectura Von Neumann, indica los tipos de informaciones que se pueden leer/escribir en la Memoria Principal:',
  ['Sólo leer instrucciones y datos', 'Instrucciones y datos', 'Sólo leer instrucciones y escribir datos', 'Sólo escribir instrucciones y datos'], 'B',
  'La memoria principal guarda las dos cosas, y ambas se pueden leer y escribir (al cargar un programa se escriben instrucciones).');
P('w15-2', 1, 'Dada la instrucción BZ 0B800h:',
  ['No tiene fase de decodificación', 'No tiene fase de búsqueda del operando', 'No tiene fase de búsqueda de la siguiente instrucción', NINGUNA], 'B',
  'Un salto no opera con ningún dato: la dirección 0B800h va directa al PC si Z = 1.');
P('w15-3', 1, 'Dadas las operaciones LOAD A / MOVE AX, BX / SUB A, B, C:',
  ['Corresponden a computadores de 1, 2 y 3 direcciones respectivamente', 'Corresponden a un computador de 1 dirección', 'Corresponden a un computador de 2 direcciones', 'Corresponden a un computador de 3 direcciones'], 'A',
  'Cuenta los operandos explícitos: uno, dos y tres.');
P('w15-4', 1, 'En el computador Von Neumann:',
  ['Es necesario que se almacene previamente la información en la memoria principal antes de procesarse', 'Pueden no existir instrucciones aritméticas', 'Toda combinación de unos y ceros representará siempre a un dato', NINGUNA], 'A',
  'Es el principio de programa almacenado. Una combinación de bits puede ser un dato o una instrucción.');
P('w15-5', 1, 'Comparando un computador de 3 con otro de 4 direcciones, indica lo que tienen en común:',
  ['El registro contador de programa', 'El registro acumulador', 'El formato de instrucción', 'La estructura de la unidad aritmético lógica'], 'D',
  'La Unidad Operativa es la misma (dos registros de entrada y uno de resultado). El de cuatro no tiene PC y su formato lleva un campo más.');
P('w15-6', 2, 'Indica posibles tamaños que puede tener un dato almacenado en memoria:',
  ['Sólo puede coincidir con el tamaño de la palabra de memoria', 'Byte y palabra', 'Sólo tamaño byte', 'Nunca mayor que palabra cuádruple'], 'B',
  'Los datos pueden tener varios tamaños privilegiados: byte, media palabra, palabra, doble palabra…');
P('w15-7', 2, 'Dada la cadena binaria 100…00, indica los sistemas de representación en los que su valor equivalente decimal es cero:',
  ['Binario puro sin signo', 'Exceso Z = 2<sup>n−1</sup>', 'Complemento a 2', 'Complemento a 1'], 'B',
  '2<sup>n−1</sup> − 2<sup>n−1</sup> = 0. En binario puro vale 2<sup>n−1</sup>, en C2 −2<sup>n−1</sup> y en C1 −(2<sup>n−1</sup>−1).');
P('w15-8', 2, 'De los sistemas de representación estudiados, indica en el que es posible tener una representación de +∞:',
  ['Estándar IEEE 754', 'Sólo estándar IEEE 754 de doble precisión', 'En todos los sistemas estudiados', 'En ninguno de los sistemas estudiados'], 'A',
  'Exponente todo unos y mantisa cero, con S = 0. Vale para simple y para doble precisión.');
P('w15-9', 2, 'Dado el estándar IEEE 754 de doble precisión, cuando E = 000…01 y M = 000…00:',
  ['Representa un número de la zona normalizada', 'Representa un número de la zona desnormalizada', 'Representa indeterminaciones del tipo 0/0', 'Representa el valor 1'], 'A',
  'Todo lo que tenga E distinto de 0 y de 2047 es normalizado. Este es el normalizado positivo más pequeño: 2<sup>−1022</sup>.');
P('w15-10', 2, 'Dado un sistema de representación polinomial cuyo polinomio generador es P(x) = x<sup>16</sup> + x<sup>12</sup> + x<sup>5</sup> + 1, podemos afirmar que:',
  ['El grado del polinomio generador es r = 16', 'El grado del polinomio generador es r = 17', 'El grado del polinomio generador es r = 1', NINGUNA], 'A',
  'El grado es el mayor exponente: 16. Lo que tiene 17 es el número de bits de su cadena.', { g: 'polinomio' });
P('w15-11', 3, 'Considerando un sistema con mapa de memoria común con una capacidad de 512 Kposiciones donde los módulos de E/S ocupan ¼ del mapa, indica el espacio que queda libre para los módulos de memoria:',
  ['384 Kposiciones', '256 Kposiciones', '128 Kposiciones', NINGUNA], 'A',
  'Mapa común: se reparte. 512 × ¾ = 384 K. Los 128 K son los que ocupa la E/S.');
P('w15-12', 3, 'Indica cuál de las siguientes afirmaciones es cierta:',
  ['La memoria caché pertenece a la memoria externa y la memoria virtual a memoria interna', 'Tanto memoria caché como virtual pertenecen a la memoria interna', 'La memoria caché pertenece a la memoria interna y la memoria virtual a memoria externa', 'Tanto memoria caché como virtual pertenecen a la memoria externa'], 'C',
  'Interna: registros, caché y principal. La memoria virtual reside en disco, que es externa.');
P('w15-13', 3, 'Comparando los módulos de memoria de tipo ROM, RAM y NOVRAM:',
  ['Todos tienen líneas de tipo Ai (dirección), Di (datos), OE (habilitación de lectura) y CS (selección de chip)', 'Sólo tienen en común las líneas de tipo Ai (dirección)', 'Todos tienen en común las líneas de tipo Ai (dirección) y CS (selección de chip)', 'No tienen ninguna línea en común'], 'A',
  'Todas se leen, así que comparten Ai, Di, OE y CS. La ROM no tiene WE, y la NOVRAM añade Store y Recall.',
  { duda: 'La {C} tampoco es falsa, pero la {A} es la respuesta completa.' });
P('w15-14', 3, 'Sea un sistema computador con un bus de direcciones de 20 líneas, de las que se utilizan la A19–A10 para acceder al mapa de E/S:',
  ['El mapa de E/S es de 1 Kposiciones', 'El mapa de E/S es de 2 Kposiciones', 'El mapa de E/S es de 1 Mposiciones', NINGUNA], 'A',
  'De A10 a A19 hay 10 líneas: 2<sup>10</sup> = 1 K.');
P('w15-15', 3, 'Dado un espacio de memoria con capacidad de 1 MBytes y ancho de palabra de 16 bits en cada posición:',
  ['El bus de direcciones será de 20 líneas', 'El bus de direcciones será de 21 líneas', 'Se pueden acceder hasta 512 Kposiciones diferentes', 'Se pueden acceder hasta 2<sup>20</sup> posiciones diferentes'], 'C',
  'Cada posición guarda 2 bytes: 1 MB / 2 = 512 K posiciones = 2<sup>19</sup>, es decir, 19 líneas.');
P('w15-16', 4, 'Para una misma tecnología, ¿de qué forma se realiza una operación (aritmética, lógica, …) más rápidamente?',
  ['Con un circuito combinacional', 'Con un circuito secuencial cuya unidad de control es la de la CPU', 'Con un circuito secuencial con unidad de control propia', NINGUNA], 'A',
  'De más rápido a más lento: combinacional → secuencial con UC propia → secuencial con la UC de la CPU → programa.', { g: 'formas' });
P('w15-17', 4, 'La unidad operativa de una CPU capaz de realizar operaciones tanto con datos enteros como en coma flotante (FP) tiene:',
  ['Un único banco de registros para enteros y para FP', 'Dos bancos de registros: uno para enteros y otro para FP', 'Un único banco de registros de tamaño doble palabra', NINGUNA], 'B',
  'Es la organización habitual. Compárala con 2016 nº 17, donde se pregunta si es <b>obligatorio</b> (no lo es).', { g: 'bancos' });
P('w15-18', 4, 'En un computador, un número binario (en cualquier sistema de representación) se puede multiplicar por 4:',
  ['Con un desplazamiento lógico doble', 'Con un desplazamiento aritmético doble', 'Con un desplazamiento aritmético sencillo', 'Con un circuito secuencial multiplicador exclusivamente'], 'B',
  '4 = 2<sup>2</sup>: dos posiciones a la izquierda, y aritmético para respetar el signo en cualquier sistema.', { g: 'mul2' });
P('w15-19', 4, 'La operación de extensión de signo para un valor representado en formato de coma flotante, implica:',
  ['Extensión del exponente exclusivamente', 'Extensión de la mantisa exclusivamente', 'Extensión de signo del exponente y/o la mantisa', 'Extensión del exponente y la mantisa siempre'], 'C',
  'Se hace por separado en cada campo y según qué campo crezca, cada uno en su sistema de representación.');
P('w15-20', 4, 'Un coprocesador:',
  ['Es un procesador con contador de programa propio', 'Es un procesador que no emplea contador de programa alguno', 'Tiene que ser matemático a la fuerza', 'No tiene contador de programa propio y exclusivo'], 'D',
  'Usa el PC de la CPU: emplea uno, pero no es suyo.', { g: 'copro' });
P('w15-21', 5, 'El campo código de operación de una instrucción:',
  ['Puede indicar o no la operación a realizar con los operandos', 'Nunca indica el tipo de operando que interviene en la operación', 'Puede definir implícitamente el operando de una operación monádica', 'Tiene siempre el mismo nº de bits en todas las instrucciones de un determinado procesador'], 'C',
  'Es el direccionamiento implícito: por ejemplo, «incrementar el acumulador» lleva el operando en el propio código.', { g: 'codop' });
P('w15-22', 5, 'Sin contar los accesos a memoria necesarios para buscar la instrucción, el modo de direccionamiento indirecto absoluto a memoria:',
  ['Puede implicar un único acceso a memoria', 'Implica siempre dos accesos a memoria', 'No implica ningún acceso a memoria', NINGUNA], 'A',
  'En un salto, por ejemplo JMP [1000h], solo se lee el puntero. Con operando serían dos o más.', { g: 'indirecto' });
P('w15-23', 5, 'El modo de direccionamiento inmediato:',
  ['Puede existir para todo tipo de instrucciones', 'No tiene utilidad alguna', 'No implica operando alguno', NINGUNA], 'D',
  'No tiene sentido en los saltos ni como destino de una operación. Sí hay operando: va dentro de la instrucción.', { g: 'inmediato' });
P('w15-24', 5, 'Comparando los direccionamientos directo relativo a registro base y directo relativo a registro índice:',
  ['El relativo a registro base implica modificación del registro', 'El relativo a registro índice implica siempre un formato de instrucción mayor que el relativo a registro base', 'El relativo a registro índice no implica modificación del registro', NINGUNA], 'D',
  'Es al revés: el índice se modifica (recorre tablas) y el base no. El formato es equivalente.', { g: 'baseindice' });
P('w15-25', 5, 'El que un repertorio de instrucciones sea completo significa:',
  ['Que utiliza las mismas instrucciones que la Máquina de Turing', 'Que tiene todas las operaciones aritméticas posibles', 'Que tiene todos los modos de direccionamiento y todos los tipos de operandos en todas las operaciones posibles', NINGUNA], 'D',
  'Completo = puede calcular en tiempo finito cualquier tarea computable. La opción {C} se parece más a «ortogonal».', { g: 'completo' });
P('w15-26', 6, 'Un Canal de E/S es:',
  ['Un registro perteneciente a un dispositivo de E/S con capacidad de provocar una interrupción', 'Un dispositivo con capacidad de acceso directo a memoria', 'Una puerta de acceso de un Controlador de Acceso Directo a Memoria', 'Un Controlador de Acceso Directo a Memoria'], 'B',
  'Es un procesador de E/S, y como tal tiene capacidad de acceso directo a memoria. Pero no es un DMAC.', { g: 'canal' });
P('w15-27', 6, 'En una interrupción vectorizada:',
  ['El dispositivo que interrumpe suministra información relativa a la dirección de comienzo de la Rutina de Tratamiento de la Interrupción', 'No existe ninguna rutina de tratamiento de la interrupción', 'El dispositivo que interrumpe ejecuta la Rutina de Tratamiento de la Interrupción', NINGUNA], 'A',
  'El dispositivo envía el vector y la CPU obtiene con él la dirección de la rutina. Quien la ejecuta es la CPU.', { g: 'vectordef' });
P('w15-28', 6, 'La Gestión Distribuida de Prioridades:',
  ['Implica que el recurso sea el que indique quién se queda con la fase de servicio', 'Se aplica exclusivamente cuando el recurso a compartir es la memoria', 'No se emplea en los sistemas computadores actuales nunca', 'Implica que los mismos peticionarios se pongan de acuerdo entre sí para determinar quién se queda con el uso del recurso'], 'D',
  'Sin árbitro central: deciden los propios peticionarios.', { g: 'distribuida' });
P('w15-29', 6, 'Un Controlador de Acceso Directo a Memoria es capaz de realizar, sin intervención alguna de la CPU:',
  ['Varias operaciones de E/S', 'Una operación de E/S completa siempre', 'La transferencia de un bloque de información de una operación de E/S', NINGUNA], 'C',
  'Un bloque. Una operación de E/S puede tener varios, y entonces la CPU debe reprogramarlo.', { g: 'dmabloque' });
P('w15-30', 4, 'En la técnica de redondeo denominada Truncamiento y Bit Menos Significativo a Uno el error cometido es:',
  ['≤ Resolución/2', '&lt; Resolución', '≤ Resolución', '&lt; Resolución/2'], 'C',
  'Si los bits eliminados son todos 0 y el último que queda es 0, forzarlo a 1 produce un error exactamente igual a la resolución. Por eso es ≤.',
  { duda: 'La plantilla da por buena la {C} de esta pantalla, pero los apuntes del Tema 4 escriben −RES &lt; ERROR &lt; RES (sería la {B}). Pregúntaselo al profesor si puedes.' });

/* ---------- SEPTIEMBRE 2016 ---------- */
P('w16-1', 1, 'En la arquitectura Von Neumann, atendiendo a los dos tipos de informaciones que se pueden leer de la Memoria Principal (instrucciones y datos):',
  ['Las instrucciones son manejadas por la Unidad Operativa', 'Las instrucciones tienen una representación binaria y los datos otra representación no binaria', 'Para los datos hay unas combinaciones binarias reservadas', NINGUNA], 'D',
  'Las instrucciones van a la Unidad de Control, todo es binario y no hay combinaciones reservadas: lo que distingue a unas de otros es el contexto.');
P('w16-2', 1, 'Dadas las instrucciones JMP 0B800h, BZ 0B800h y RET:',
  ['Las tres son instrucciones de bifurcación incondicionales', 'Sólo una de ellas es de bifurcación incondicional', 'Las tres son instrucciones de bifurcación', NINGUNA], 'C',
  'Las tres pueden cambiar el PC. JMP y RET son incondicionales (dos, no una) y BZ es condicional.');
P('w16-3', 1, 'Dada la operación A ← A − B, siendo A y B posiciones de memoria:',
  ['Todo computador necesita varias instrucciones para poder realizarla', 'Algunos computadores pueden realizarla con una única instrucción', 'Únicamente puede realizarse en un computador de dos direcciones', NINGUNA], 'B',
  'Uno de dos direcciones MEM-MEM (SUB A, B) o uno de tres (SUB A, A, B) la hacen con una. Uno de una dirección necesita tres.');
P('w16-4', 1, 'El computador Von Neumann, una vez ha sido programado y está ejecutando el programa:',
  ['Nunca puede tomar decisiones', 'Puede tomar decisiones en función de los resultados obtenidos en las distintas operaciones', 'Toma decisiones únicamente en función de los periféricos', NINGUNA], 'B',
  'Para eso están los saltos condicionales y los biestables de estado.');
P('w16-5', 1, 'En un computador Von Neumann, ¿cuándo NO es necesario el registro Contador de Programa?:',
  ['Únicamente si es de cuatro direcciones', 'Si es de tres o de cuatro direcciones', 'Siempre es necesario', NINGUNA], 'A',
  'Solo en el de cuatro, porque su instrucción incluye la dirección de la siguiente.', { g: 'pc' });
P('w16-6', 2, 'Los registros internos y las posiciones de memoria de un computador definen el espacio material del computador:',
  ['El espacio material debe ser infinito', 'Los elementos materiales que lo definen presentan determinados tamaños en función del ancho de los caminos de acceso en paralelo', 'El espacio material puede ser finito o infinito', 'Los elementos materiales que lo definen presentan unos tamaños independientes del ancho de los caminos de acceso en paralelo'], 'B',
  'El espacio material es binario, finito y con tamaños determinados (tamaños privilegiados).');
P('w16-7', 2, 'Dada la cadena binaria 100…00, indica los sistemas de representación en los que su valor equivalente decimal es positivo:',
  ['Signo magnitud y exceso Z = 2<sup>n−1</sup>', 'Binario puro sin signo y exceso Z = 2<sup>n−1</sup>', 'Binario puro con signo y complemento a 2', 'Complemento a 1 y exceso Z = 2<sup>n−1</sup>'], 'B',
  'Binario puro: +2<sup>n−1</sup>. Exceso: +0 (aquí se cuenta como positivo). En signo-magnitud es −0 y en C1 y C2 es negativo.');
P('w16-8', 2, 'Dado el valor equivalente decimal 0,5; indica el sistema en el que es posible obtener su representación exacta equivalente:',
  ['Es necesario un sistema en coma flotante con mantisa entera obligatoriamente', 'Sólo es posible con el binario puro', 'Es necesario un sistema en coma flotante con mantisa fracción obligatoriamente', 'En coma fija con signo'], 'D',
  '0,5 = 2<sup>−1</sup>: en coma fija es 0,1. No hace falta coma flotante; {A}, {B} y {C} fallan por exigir un sistema concreto.');
P('w16-9', 2, 'Dado el estándar IEEE 754 de simple precisión, cuando E = 000…00 y M = 111…11:',
  ['Representa un valor de la zona desnormalizada', 'Representa un valor de la zona normalizada', 'Representa indeterminaciones del tipo 0/0', 'Representa el valor −∞'], 'A',
  'E = 0 y M ≠ 0 → desnormalizado (en este caso, el mayor de ellos).');
P('w16-10', 2, 'Dado un sistema de representación polinomial cuyo polinomio generador es 1 0 0 0 1 0 0 0 0 0 0 1 0 0 0 0 0, su expresión de polinomio en la variable “x” y coeficientes “1” ó “0” es:',
  ['P(x) = x<sup>17</sup> + x<sup>13</sup> + x<sup>6</sup> + x', 'P(x) = x<sup>4</sup> + x<sup>2</sup> + x + 1', 'P(x) = x<sup>16</sup> + x<sup>12</sup> + x<sup>5</sup>', NINGUNA], 'C',
  'Son 17 bits, así que el primero es x<sup>16</sup>. Los otros unos están en las posiciones 12 y 5 (se cuenta desde 0 por la derecha).', { g: 'polinomio' });
P('w16-11', 3, 'Dado un sistema computador con 30 líneas en el bus de direcciones y mapa de memoria común, ocupado al 40%, se puede afirmar que:',
  ['Podría aplicarse decodificación incompleta si fuese mapa de memoria no común', 'No se puede aplicar decodificación incompleta', 'No se puede aplicar decodificación completa', NINGUNA], 'D',
  'Con menos del 50% ocupado se puede ignorar al menos un bit de dirección, sea el mapa común o no. La completa se puede aplicar siempre.');
P('w16-12', 3, 'De las conexiones de la memoria caché, indica la que no implica acceder a la memoria principal en caso de acierto:',
  ['La conexión paralela', 'La conexión serie', 'La conexión mixta', NINGUNA], 'B',
  'En serie, si la caché acierta, la petición no llega a memoria principal.', { g: 'cachebus' });
P('w16-13', 3, 'Sea un módulo de memoria que sólo contiene las siguientes líneas: Ai (dirección), Di (datos), OE (habilitación de salida), WE (habilitación de escritura) y CS (selección de chip):',
  ['Se trata de un módulo tipo RAM', 'Se trata de un módulo tipo DRAM', 'Se trata de un módulo tipo ROM o PROM', 'Se trata de un módulo de E/S'], 'A',
  'RAM a secas = SRAM. La DRAM tendría RAS y CAS, la ROM no tendría WE y la NOVRAM tendría Store y Recall.', { g: 'sram' });
P('w16-14', 3, 'Un procesador con dos niveles de ejecución: nivel de usuario y nivel de núcleo, tiene como nivel más permisivo:',
  ['El nivel de usuario', 'El nivel de núcleo', 'La permisividad no depende del nivel de ejecución', 'Ambos niveles implican la misma permisividad, dependiendo la misma del Sistema Operativo'], 'B',
  'En núcleo (el del sistema operativo) se accede a todo; en usuario, no a toda la memoria, ni a la E/S, ni a los registros especiales.');
P('w16-15', 3, 'Dado un espacio de memoria con organización de 32 Kposiciones y 8 bits en cada posición, se puede cubrir completamente:',
  ['Con 1 módulo de 32Kx4', 'Con 8 módulos de 32Kx1', 'Con 8 módulos de 4Kx4', 'Con 2 módulos de 32Kx2'], 'B',
  'Ocho módulos de 1 bit en paralelo dan 32Kx8. {A}: 32Kx4. {C}: 16Kx8. {D}: 32Kx4.', { g: 'cubrir' });
P('w16-16', 4, 'De las cuatro formas que se puede realizar una operación (aritmética, lógica, …), la forma más rápida es mediante:',
  ['Un circuito combinacional', 'Un circuito secuencial con la unidad de control de la CPU', 'Un circuito secuencial con unidad de control propia', NINGUNA], 'A',
  'El combinacional tarda una sola fase. El programa es la más lenta.', { g: 'formas' });
P('w16-17', 4, 'Una unidad operativa capaz de realizar operaciones tanto de datos enteros como en coma flotante (FP):',
  ['Debe tener obligatoriamente dos bancos de registros: uno para enteros y otro para FP', 'Debe tener siempre uno o varios bancos de registros de tamaño doble palabra', 'Puede tener un único banco de registros para enteros y para FP', NINGUNA], 'C',
  'Lo habitual son dos bancos, pero no es obligatorio. Fíjate en «debe» frente a «puede» o «suele».', { g: 'bancos' });
P('w16-18', 4, 'La multiplicación de un número por una potencia de dos:',
  ['Hay que realizarla obligatoriamente con un circuito desplazador', 'Puede provocar desbordamiento', 'Debe realizarse con un circuito secuencial multiplicador obligatoriamente', NINGUNA], 'B',
  'Desplazar a la izquierda aumenta el valor y puede salirse del rango. {A} y {C} fallan por «obligatoriamente».', { g: 'mul2' });
P('w16-19', 4, 'La operación de extensión de signo de un valor representado en exceso Z (con el mismo exceso en ambos sistemas):',
  ['Implica rellenar las posiciones sobrantes con “1s” si el valor es positivo y con “0s” si el valor es negativo', 'Implica rellenar las posiciones sobrantes con “1s” siempre', 'Implica rellenar las posiciones sobrantes con “0s” si el valor es positivo y con “1s” si el valor es negativo', 'Implica rellenar las posiciones sobrantes con “0s” siempre'], 'D',
  'Lo que se guarda es A + Z en binario natural. Si Z no cambia, el número guardado tampoco: ceros a la izquierda.', { g: 'extexceso' });
P('w16-20', 4, 'El “coproceso” implica:',
  ['No tener instrucciones propias el coprocesador', 'Compartir el flujo de instrucciones los procesadores', 'Que cada procesador tenga su contador de programa', 'Que el coprocesador sea matemático obligatoriamente'], 'B',
  'CPU y coprocesador trabajan sobre el mismo flujo de instrucciones, con un único PC.', { g: 'coproceso' });
P('w16-21', 5, 'El campo código de operación de una instrucción:',
  ['Puede indicar o no la operación', 'Nunca indica el tipo de operando que interviene en la operación', 'Tiene siempre el mismo nº de bits en todas las instrucciones de un determinado procesador', 'Le indica a la Unidad de Control cuántos accesos a memoria tiene que realizar para buscar la instrucción completa'], 'D',
  'Al decodificarlo, la UC conoce el formato y, por tanto, cuántas palabras le quedan por leer.', { g: 'codop' });
P('w16-22', 5, 'La ejecución de una instrucción con modo de direccionamiento indirecto absoluto a memoria, aparte de los accesos a memoria para buscar la instrucción:',
  ['Puede no implicar acceso a memoria alguno', 'Implica siempre un acceso a memoria como mínimo', 'Implica siempre dos accesos a memoria como mínimo', NINGUNA], 'A',
  'Un salto condicional que no se cumple no llega a leer el puntero. En 2017 se preguntó lo mismo exceptuando ese caso, y entonces es «siempre uno como mínimo».', { g: 'indirecto' });
P('w16-23', 5, 'Del modo de direccionamiento inmediato se puede decir que:',
  ['Puede existir para todo tipo de instrucciones', 'No existe para determinado tipo de instrucciones', 'No tiene ninguna utilidad', NINGUNA], 'B',
  'No existe, por ejemplo, en las instrucciones de salto.', { g: 'inmediato' });
P('w16-24', 5, 'Comparando los direccionamientos directo relativo a registro base y directo relativo a registro índice:',
  ['El relativo a registro base implica modificación del registro', 'El relativo a registro índice implica un formato de instrucción mayor que el relativo a registro base', 'Ambos implican sumar un desplazamiento a un registro', 'El relativo a registro índice no es útil'], 'C',
  'La dirección efectiva es registro + desplazamiento en los dos. La diferencia es que el índice además se modifica.', { g: 'baseindice' });
P('w16-25', 5, 'El que un repertorio de instrucciones sea “eficaz” implica:',
  ['Que tenga cuantas más instrucciones mejor', 'Que utilice tan sólo cuatro instrucciones como la Máquina de Turing', 'Que sea capaz de realizar cualquier tarea computable', 'Que para la tarea computable que realice dedique el menor tiempo posible'], 'D',
  'La opción {C} es la definición de <b>completo</b>. Eficaz se refiere a la velocidad de cálculo.',
  { nota: 'Corregida: la plantilla de Wuolah marca la {C} de esta pantalla, pero contradice los apuntes (Tema 5, 5.4) y el examen de septiembre de 2019 (nº 25).', g: 'eficaz' });
P('w16-26', 6, 'Un Canal de E/S:',
  ['Es un Controlador de Acceso Directo a Memoria', 'Es un registro perteneciente a un dispositivo de E/S con capacidad de provocar una interrupción', 'No tiene capacidad de acceso directo a memoria', NINGUNA], 'D',
  'Es un procesador de E/S, y sí tiene capacidad de acceso directo a memoria.', { g: 'canal' });
P('w16-27', 6, 'Cuando en una interrupción el dispositivo que interrumpe suministra la información relativa a la dirección de comienzo de la rutina de tratamiento de la interrupción, la interrupción se denomina:',
  ['Enmascarable', 'Vectorizada', 'No enmascarable', 'No vectorizada'], 'B',
  'Es la definición. Enmascarable se refiere a si se puede inhibir, que es otra clasificación.', { g: 'vectordef' });
P('w16-28', 6, 'En la Gestión Centralizada de Prioridades:',
  ['El recurso indica siempre quién se queda con la fase de servicio', 'Un dispositivo único indica quién se queda con la fase de servicio', 'Los mismos peticionarios se ponen de acuerdo entre sí para determinar quién se queda con el uso del recurso', NINGUNA], 'B',
  'Hay un árbitro único. La opción {C} es la distribuida.');
P('w16-29', 6, 'Un Controlador de Acceso Directo a Memoria es capaz de realizar, sin intervención alguna de la CPU:',
  ['Varias operaciones de E/S completas', 'Una operación de E/S completa', 'La transferencia completa y seguida de todos los bloques de información', NINGUNA], 'D',
  'Solo garantiza la transferencia de <b>un</b> bloque, y esa opción no está.', { g: 'dmabloque' });
P('w16-30', 4, 'En la técnica de redondeo denominada “Truncamiento”, el error que se comete es:',
  ['≤ Resolución/2', '≤ Resolución', '&lt; Resolución', '&lt; Resolución/2'], 'C',
  'Lo eliminado siempre vale menos que una unidad del último bit que se conserva, así que nunca llega a la resolución.', { g: 'errtrunc' });
