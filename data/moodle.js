// Banco de preguntas. P(id, tema, enunciado, [a, b, c, d], correcta, explicación, extra)
//  - El origen sale del prefijo del id: m = Moodle, w = Wuolah (examen de otro año), n = nueva (inventada).
//  - Las opciones salen mezcladas: en los textos, la letra de una opción va entre llaves («la {C}») y se cambia
//    por la que le toque. Ninguna opción puede depender de su sitio («las anteriores»).
//  - extra.g:    grupo de preguntas casi iguales; un simulacro nunca mete dos del mismo grupo.
//  - extra.duda: la respuesta es discutible; se avisa y se explica por qué.
//  - extra.nota: corrección o aclaración sobre el original.
const PREGUNTAS = [];
const P = (id, t, q, o, r, e, extra = {}) => PREGUNTAS.push({ id, t, q, o, r: 'ABCD'.indexOf(r), e, ...extra });
const NINGUNA = 'Ninguna de las otras afirmaciones es correcta';

/* ---------- TEMA 1 ---------- */
P('m1-1', 1, 'En un computador de dos direcciones, para realizar la suma del contenido de dos posiciones de memoria y almacenar el resultado en una tercera dirección, son necesarias:',
  ['Tres instrucciones', 'Dos instrucciones', 'Una instrucción', NINGUNA], 'B',
  'En dos direcciones el resultado machaca uno de los operandos. Para C ← A + B: primero MOVE C, A y después ADD C, B. (Con tres direcciones bastaría una; con una dirección harían falta tres.)');
P('m1-2', 1, 'La unidad aritmética lógica realiza:',
  ['Las distintas operaciones con los datos', 'Las operaciones junto con los accesos a memoria', 'La decodificación de una instrucción', 'Sólo las operaciones aritméticas con los datos'], 'A',
  'La ALU opera con los datos (aritméticas, lógicas y desplazamientos). Los accesos a memoria y la decodificación son cosa de la Unidad de Control.');
P('m1-3', 1, 'Dada la secuencia de instrucciones: ADD .3, #128, SUB .2, 10 y MOVE 15, .1, almacenadas a partir de la posición de memoria 200h; si cada instrucción ocupa dos posiciones de memoria, ¿a partir de qué posición se encuentra almacenada la instrucción SUB .2, 10?',
  ['202', '204', '204h', NINGUNA], 'D',
  'ADD ocupa 200h y 201h, así que SUB empieza en 202h. La opción {A} dice 202 sin la «h», es decir, 202 en decimal (= CAh), que es otra dirección.',
  { duda: 'Es una pregunta con trampa: solo la opción {C} lleva «h», lo que apunta a que el despiste está hecho a propósito. Si en el examen apareciera «202h», esa sería la correcta.' });
P('m1-4', 1, 'Sea un formato de instrucción para un computador de una dirección, con 16 bits en el campo de dirección de operando, dicho formato permite diferenciar un total de:',
  ['16 posiciones de memoria', '64 Kposiciones de memoria', '64 posiciones de memoria', '16 registros de propósito general'], 'B',
  'Con 16 bits se distinguen 2<sup>16</sup> = 65 536 = 64 K posiciones.');
P('m1-5', 1, '¿Es necesario el registro contador de programa en la CPU?',
  ['Siempre es necesario', 'Nunca es necesario', 'Depende del sistema computador', 'Depende del bus de datos'], 'C',
  'En un computador de cuatro direcciones la propia instrucción lleva la dirección de la siguiente, así que no hace falta PC. En los de tres o menos, sí.', { g: 'pc' });
P('m1-6', 1, 'El campo código de operación de una instrucción:',
  ['No es necesario que se interprete', 'Siempre tiene asociado el mismo nº de bits en un mismo formato de instrucción', 'Impide la decodificación de la instrucción', NINGUNA], 'B',
  'Dentro de un mismo formato los campos tienen tamaño fijo. Ojo: entre formatos distintos de un mismo procesador sí puede cambiar.');
P('m1-7', 1, 'En un computador de cero direcciones:',
  ['No tiene sentido hablar de modos de direccionamiento', 'Sólo puede existir un modo de direccionamiento', 'Es posible encontrar varios modos de direccionamiento', NINGUNA], 'C',
  'Las operaciones usan la pila de forma implícita, pero siguen existiendo instrucciones que sí indican una dirección (PUSH, POP, saltos), y ahí caben el inmediato, el directo, el indirecto…',
  { duda: 'El temario no trata el computador de cero direcciones; la respuesta es razonada.' });
P('m1-8', 1, '¿Dónde se encuentra la siguiente instrucción a ejecutar en un computador de 4 direcciones?',
  ['En el quinto campo de dirección del formato de la instrucción actual', 'En el contador de programa', 'En el cuarto campo de dirección del formato de la instrucción actual', 'En algún lugar de la jerarquía de memoria'], 'D',
  'En el cuarto campo está la <b>dirección</b> de la siguiente instrucción, no la instrucción. La instrucción en sí está en memoria.',
  { duda: 'Pregunta con trampa. Si se leyera como «¿dónde se indica la siguiente instrucción?», sería la {C}. Tal y como está escrita, la {D} es la única literalmente cierta.' });
P('m1-9', 1, '¿Cuándo no es necesario el registro de instrucción en un computador?',
  ['Cuando el computador es de 4 direcciones', 'Cuando todas las instrucciones tienen el mismo formato', 'Siempre es necesario', NINGUNA], 'C',
  'El IR guarda la instrucción mientras se decodifica y ejecuta: hace falta siempre. El que sobra en cuatro direcciones es el PC.', { g: 'ir' });
P('m1-10', 1, 'Para el procesamiento del operando:',
  ['Es posible que se realicen accesos a memoria', 'Es imprescindible realizar accesos a memoria', 'Nunca se realizan accesos a memoria', NINGUNA], 'A',
  'Depende de dónde esté el operando: en memoria hay acceso; en un registro o en la propia instrucción (inmediato), no.');

/* ---------- TEMA 2 ---------- */
P('m2-1', 2, 'Son sistemas de representación con rango simétrico respecto al cero:',
  ['El binario puro con signo y el complemento a uno', 'El exceso Z y el complemento a dos', 'El complemento a uno y el complemento a dos', 'El binario puro con signo y el exceso Z'], 'A',
  'Signo-magnitud y C1 van de −(2<sup>n−1</sup>−1) a +(2<sup>n−1</sup>−1), y por eso tienen dos ceros. C2 y exceso 2<sup>n−1</sup> tienen un negativo más.');
P('m2-2', 2, 'En un sistema de representación numérica posicional:',
  ['Cada dígito del sistema ocupa siempre la misma posición', 'Como máximo existen 16 dígitos distintos', 'Cada dígito, dependiendo de la posición que ocupe, tiene uno u otro valor asociado', NINGUNA], 'C',
  'Es la definición de posicional: el valor de cada dígito depende del peso de su posición.');
P('m2-3', 2, 'La codificación 0111…1111 (con n bits) es la representación de un número negativo en:',
  ['Complemento a uno', 'Complemento a dos', 'Exceso 2<sup>n−1</sup>', NINGUNA], 'C',
  'En exceso 2<sup>n−1</sup> vale (2<sup>n−1</sup>−1) − 2<sup>n−1</sup> = −1. En C1 y C2, si empieza por 0 es positivo.');
P('m2-4', 2, 'La representación de valores numéricos en un sistema computador concreto:',
  ['Implica un sistema de representación en múltiple precisión', 'Se hace siempre según un único sistema de representación', 'Se puede hacer empleando distintos sistemas de representación en el mismo computador', 'Se hace con un sistema ponderado a la fuerza'], 'C',
  'Lo normal es que convivan varios: C2 para enteros, coma flotante para reales, exceso para el exponente…');
P('m2-5', 2, 'El sistema de representación de números enteros con la misma ordenación que el binario natural es:',
  ['El complemento a dos', 'El complemento a uno', 'El exceso Z', 'El binario puro con signo'], 'C',
  'En exceso Z el menor valor es 00…0 y el mayor 11…1, igual que en binario natural. Por eso se usa en los exponentes: facilita comparar.');
P('m2-6', 2, 'La representación en coma fija:',
  ['Permite mejor o peor resolución dependiendo de la posición en que se sitúe la coma al definir el formato', 'Únicamente permite representar números enteros', 'No puede representar números negativos', 'Implica la representación en signo magnitud'], 'A',
  'Con x bits detrás de la coma la resolución es 2<sup>−x</sup>. Se pueden representar fracciones y negativos (SM, C1, C2, exceso).');
P('m2-7', 2, 'La operación de extensión de signo:',
  ['Siempre implica rellenar con unos las posiciones sobrantes', 'Nunca implica rellenar con ceros las posiciones sobrantes', 'Si el sistema de representación es el C2, siempre se rellena con unos', NINGUNA], 'D',
  'En C2 y C1 se copia el bit de signo: ceros si es positivo, unos si es negativo. En los demás sistemas se rellena con ceros.', { g: 'ext' });
P('m2-8', 2, 'La información que procesa un sistema computador actual, correspondiente a los datos, está:',
  ['En modo texto y codificada en binario', 'Codificada en binario', 'Codificada en ASCII', NINGUNA], 'B',
  'Todo dentro del computador es binario. ASCII solo es una de las muchas codificaciones posibles.');
P('m2-9', 2, 'Sea 0000 la representación de un número en exceso Z, al aplicar una operación de cambio de signo, se obtiene como resultado la combinación:',
  ['1111', '1110', '0001', NINGUNA], 'D',
  'Con el exceso habitual Z = 2<sup>n−1</sup> = 8, 0000 es −8. El +8 no es representable (el máximo es +7), y al aplicar la regla (C2) vuelve a salir 0000.',
  { duda: 'Se asume Z = 2<sup>n−1</sup>, que es el que usa el temario. Con Z = 7, 0000 sería −7 y su opuesto 1110.' });
P('m2-10', 2, 'En el estándar IEEE P754 de simple precisión, si E = 00000000, M = 111…11 y s = 0, el valor representado es:',
  ['(1−2<sup>−23</sup>)·2<sup>−127</sup>', '(1−2<sup>−23</sup>)·2<sup>−126</sup>', '(1−2<sup>−23</sup>)·2<sup>0</sup>', '(2<sup>23</sup>−1)·2<sup>−127</sup>'], 'B',
  'E = 0 y M ≠ 0 es zona desnormalizada: V = 0,M · 2<sup>−126</sup>. Con todo unos, 0,M = 1 − 2<sup>−23</sup>. El exponente es −126, no −127.');
P('m2-11', 2, 'La mantisa 0,100100010 está normalizada:',
  ['Únicamente si la base del exponente es 2 u 8', 'Únicamente si la base del exponente es 2 o 4', 'Si la base del exponente es 8 o 16', NINGUNA], 'C',
  'Está normalizada en cualquier base 2<sup>k</sup> porque el primer bit ya es 1 (el primer dígito nunca es cero). {A} y {B} fallan por el «únicamente»; {C} es cierta porque no excluye a las demás.');
P('m2-12', 2, 'Dado el número en formato de coma flotante +0,000000011110 × 4<sup>−4</sup> (con la mantisa en binario representada en base 4):',
  ['+0,011110000000 × 4<sup>−7</sup> es su representación normalizada', '+0,111100000000 × 2<sup>−8</sup> es su representación normalizada', '+0,011110000000 × 2<sup>−7</sup> es su representación normalizada', 'No puede tener representación normalizada'], 'A',
  'En base 4 los bits van de dos en dos: 00 00 00 01 11 10. Se quitan los 3 primeros dígitos nulos (6 bits) y el exponente baja 3: 4<sup>−7</sup>. El primer dígito, 01, ya no es cero aunque su primer bit sí lo sea.');

/* ---------- TEMA 3 ---------- */
P('m3-1', 3, 'Respecto a los niveles de jerarquía:',
  ['La información que está en un nivel superior nunca estará en el nivel inmediatamente inferior', 'Una información no puede estar repetida en dos niveles diferentes', 'Toda la información de un nivel superior se encuentra también en el nivel inmediatamente inferior', 'El nivel de la memoria caché es el más rápido'], 'C',
  'Es la propiedad de inclusión: la caché contiene copias de posiciones de memoria principal, y esta de la secundaria. El nivel más rápido son los registros.');
P('m3-2', 3, 'Indica cuál de las siguientes afirmaciones es cierta:',
  ['El tamaño del mapa de memoria debe coincidir con el de la memoria instalada', 'El microprocesador manejará siempre direcciones reales aunque exista memoria virtual', 'La memoria virtual ocupa el mismo nivel de jerarquía que la memoria caché', 'Si existe memoria caché, los tres primeros niveles de jerarquía formarán la memoria interna del computador'], 'D',
  'Memoria interna = registros + caché (si la hay) + memoria principal. El mapa suele ser mayor que la memoria instalada, y con memoria virtual la CPU maneja direcciones virtuales.');
P('m3-3', 3, 'La conexión de la caché más empleada en los sistemas paralelos es:',
  ['La serie', 'La paralela', 'La serie o paralela indistintamente', NINGUNA], 'A',
  'En serie, los aciertos no tocan el bus de memoria y otros procesadores pueden usarlo. No te dejes llevar por el nombre: en paralelo todas las peticiones ocupan el bus.');
P('m3-4', 3, 'En un sistema computador sin mecanismo de memoria virtual, las direcciones que maneja la unidad central de proceso pertenecen al espacio de:',
  ['La memoria principal', 'La memoria caché', 'La memoria virtual', 'La memoria asociativa'], 'A',
  'La CPU siempre direcciona memoria principal; la caché es transparente para ella.');
P('m3-5', 3, 'Las políticas de ubicación y reemplazo (mecanismos de gestión) en la memoria caché se resuelven con mecanismos de tipo:',
  ['Hardware', 'Software', 'Hardware y software', NINGUNA], 'A',
  'La caché se gestiona solo por hardware (tiene que ser rapidísima). La que mezcla hardware y software es la memoria virtual.', { g: 'cachehw' });
P('m3-6', 3, 'En el diseño del Mapa de Memoria de un computador, la decodificación COMPLETA de las direcciones implica:',
  ['Asociar a cada elemento varias posiciones del Mapa', 'Asociar a cada elemento una única posición del Mapa', 'Mapa de Memoria No Común forzosamente', 'Mapa de Memoria Común forzosamente'], 'B',
  'Completa: una posición física ↔ una dirección. Incompleta: una posición física ↔ varias direcciones. No tiene nada que ver con que el mapa sea común o no.', { g: 'decocompleta' });
P('m3-7', 3, 'En un sistema computador, el mecanismo de memoria virtual se resuelve con:',
  ['Hardware únicamente', 'Software únicamente', 'Hardware y software', NINGUNA], 'C',
  'Hardware (la MMU, que traduce direcciones) y software (el sistema operativo, que mueve las páginas).', { g: 'mvhw' });
P('m3-8', 3, 'Una memoria caché:',
  ['Almacena información diferente a toda la que esté en la Memoria Principal', 'Puede ser más grande que la memoria principal', 'Aumenta el espacio de trabajo de la CPU', NINGUNA], 'D',
  'Guarda copias de la memoria principal, es más pequeña y lo que aumenta es la velocidad. El espacio de trabajo lo aumenta la memoria virtual.');
P('m3-9', 3, 'Dado un espacio de memoria con organización de 128 Kposiciones y 8 bits en cada posición. Se puede cubrir completamente:',
  ['Con 4 módulos de 32Kx4', 'Con 4 módulos de 8Kx8', 'Con 8 módulos de 16Kx8', NINGUNA], 'C',
  '8 × 16K = 128K posiciones, todas de 8 bits. {A} solo da 64Kx8 y {B}, 32Kx8.', { g: 'cubrir' });
P('m3-10', 3, 'Dado un módulo de memoria NOVRAM, además de las líneas de alimentación, las Ai (dirección), las Di (datos), la OE (habilitación de lectura), WE (habilitación de escritura) y CS (selección de chip), ¿qué líneas necesita?:',
  ['No necesita ninguna línea adicional', 'On/Off', 'Recall y Store', NINGUNA], 'C',
  'La NOVRAM es una RAM con una copia no volátil: Store guarda la RAM en la EEPROM y Recall la recupera.', { g: 'novram' });

/* ---------- TEMA 4 ---------- */
P('m4-1', 4, 'Si queremos dividir por dos una representación binaria habrá que realizar la operación de:',
  ['Desplazamiento lógico hacia la derecha', 'Desplazamiento lógico hacia la izquierda', 'Desplazamiento aritmético hacia la derecha', 'Desplazamiento aritmético hacia la izquierda'], 'C',
  'El aritmético conserva el signo, así que vale para cualquier representación. A la derecha divide, a la izquierda multiplica.', { g: 'div2' });
P('m4-2', 4, 'En el rango de los números positivos, la extensión de signo se hace rellenando con 1’s:',
  ['En complemento a dos', 'En complemento a uno', 'En exceso Z, manteniendo el mismo Z', NINGUNA], 'D',
  'Los positivos en C1 y C2 empiezan por 0 y se rellenan con ceros. En exceso Z con el mismo Z se rellena siempre con ceros.');
P('m4-3', 4, 'En una operación de suma en coma flotante, la suma de los exponentes se realiza para:',
  ['Conocer la mantisa a desplazar y el número de desplazamientos a realizar', 'Poder hacer la extensión de signo de la mantisa', 'Poder hacer la extensión de signo del exponente', NINGUNA], 'D',
  'En la suma los exponentes <b>se restan</b>, no se suman. Lo de la opción {A} es para lo que sirve esa resta. Los exponentes se suman en la multiplicación.',
  { duda: 'Es una trampa o una errata del enunciado. Si en el examen pone «la <b>resta</b> de los exponentes», la respuesta es la {A}.' });
P('m4-4', 4, 'Sea 0,111101 una representación a la que se le aplican las tres técnicas de redondeo estudiadas, eliminando dos bits, se tendrá como resultado:',
  ['0,1110 si aplicamos la técnica del redondeo propiamente dicho', '0,1111 aplicando cualquiera de las técnicas de redondeo', '1,0000 si aplicamos la técnica de truncamiento y bit menos significativo', NINGUNA], 'B',
  'Truncar: 0,1111. Redondeo: lo que sobra (01) es menos de la mitad → 0,1111. Truncar y último bit a 1: ya es 1 → 0,1111.');
P('m4-5', 4, 'Indica cuál de las siguientes afirmaciones NO es cierta:',
  ['Los registros del DMAC tienen direcciones asociadas en el mapa de memoria o en el mapa de E/S', 'El coprocesador se comunica con el procesador mediante una interfaz determinada', 'El procesador principal puede tener una velocidad inferior a la del coprocesador', 'Tanto coprocesador como procesador de E/S tienen su propio registro contador de programa (PC)'], 'D',
  'El procesador de E/S sí tiene PC propio, pero el coprocesador comparte el de la CPU.');
P('m4-6', 4, 'De las técnicas de conexión posible de los coprocesadores, la que no necesita ciclos de instrucción adicionales para pasar el contenido de la palabra de instrucción al coprocesador es la de:',
  ['Interfaz utilizando un bus especial de señales e instrucciones', 'Interfaz utilizando instrucciones especiales', 'Todas las técnicas necesitan ciclos adicionales', 'Interfaz inteligente de control'], 'D',
  'En la interfaz inteligente (Intel 8087) el coprocesador vigila el bus y coge las instrucciones a la vez que la CPU. Nadie tiene que pasárselas.', { g: 'interfaz' });
P('m4-7', 4, 'Respecto a los tipos de operadores:',
  ['Un operador combinacional debe ser de tipo paralelo', 'Un operador secuencial debe ser de tipo paralelo', 'Un operador combinacional debe ser tipo serie', NINGUNA], 'A',
  'El combinacional opera en una sola fase, luego trata todos los dígitos a la vez. Ir dígito a dígito (serie) exige varias fases y memoria: eso es secuencial.');
P('m4-8', 4, 'Un procesador de E/S:',
  ['Opera siempre como coprocesador con las instrucciones de E/S', 'Procesa informaciones que no son instrucciones', 'Procesa instrucciones especiales para él', NINGUNA], 'C',
  'Es un procesador de verdad: tiene su PC, su programa y sus propias instrucciones (de canal). No es un coprocesador.');
P('m4-9', 4, 'Un coprocesador:',
  ['Es imprescindible en todo sistema computador', 'Es siempre de E/S', 'Comparte el contador de programa con la CPU', 'Es siempre matemático'], 'C',
  'Sigue el mismo flujo de instrucciones que la CPU, así que no tiene PC propio. Es opcional y puede ser matemático, gráfico…', { g: 'copro' });
P('m4-10', 4, 'Un coprocesador matemático:',
  ['No es un procesador porque no interpreta instrucciones', 'Es un procesador especialista en operaciones de E/S', 'Es un procesador porque interpreta instrucciones', 'Es imprescindible para realizar operaciones matemáticas'], 'C',
  'Interpreta y ejecuta sus propias instrucciones, luego es un procesador. No es imprescindible: esas operaciones se pueden hacer por programa.');

/* ---------- TEMA 5 ---------- */
P('m5-1', 5, 'Si tenemos dispositivos de memoria con tiempos de acceso de 201 ns, ¿en qué sistema se realizarán correctamente las lecturas y escrituras?:',
  ['En el que emplee 4 ciclos de 49 ns cada ciclo', 'En el que emplee 5 ciclos de 100 ns cada ciclo', 'En el que emplee 2 ciclos de 100 ns cada ciclo', 'En ninguno de los otros casos'], 'B',
  'Hay que dar al menos 201 ns: 4×49 = 196 (no), 2×100 = 200 (no, por 1 ns), 5×100 = 500 (sí).');
P('m5-2', 5, 'Un repertorio de instrucciones de un computador se dice que es completo si puede realizar cualquier tarea computable:',
  ['Todos los repertorios de instrucciones completos son igual de eficaces (el tiempo que tardan en realizar la misma tarea coincide en todos ellos)', 'Por lo tanto, cuantas más instrucciones tenga el repertorio más completo será', 'Puede haber repertorios con tan sólo dos instrucciones que sean completos y otros que con bastantes más no lo sean', NINGUNA], 'C',
  'Ser completo depende de qué instrucciones hay, no de cuántas. La Máquina de Turing solo tiene cuatro y es completa.', { g: 'completo' });
P('m5-3', 5, 'Ejecutar una instrucción de bifurcación condicional:',
  ['Implica una ruptura de secuencia programada', 'Implica una ruptura de secuencia no programada', 'Implica continuar siempre con la siguiente instrucción', NINGUNA], 'D',
  'Solo rompe la secuencia si se cumple la condición; si no, sigue con la siguiente. Ninguna de las tres pasa siempre. (Mismo criterio que enero de 2025: «JNZ con Z = 1» no rompe la secuencia.)');
P('m5-4', 5, 'El modo de direccionamiento directo absoluto a memoria, aparte de los accesos a memoria para buscar la instrucción:',
  ['Implica siempre un acceso a memoria como mínimo', 'Puede no implicar acceso a memoria', 'No implica accesos a memoria nunca', NINGUNA], 'B',
  'Si es una instrucción con operando (ADD 1000h) hay acceso; si es un salto (JMP 1000h) la dirección va directa al PC y no hay acceso.', { g: 'dirmem' });
P('m5-5', 5, 'El campo código de operación de una instrucción:',
  ['Indica la operación a realizar pero nunca el tipo de operando que interviene en la operación', 'Puede indicar o no la operación', 'En la fase de búsqueda de la instrucción, es siempre el primer campo que se obtiene', NINGUNA], 'C',
  'Va siempre primero: al leerlo, la UC sabe qué hay que hacer y cuántas palabras más tiene que leer. También puede indicar el tipo de operando y el modo de direccionamiento.', { g: 'codop' });
P('m5-6', 5, 'Del modo de direccionamiento directo absoluto a registro se puede decir que:',
  ['Especifica el registro de propósito general en el que está el operando', 'No es muy normal que exista en un microprocesador', 'Puede existir para cualquier tipo de instrucción', 'No existe en instrucciones aritméticas nunca'], 'A',
  'La instrucción lleva el identificador del registro que contiene el objeto. Es muy habitual, sobre todo en aritméticas (ADD .1, .2).');
P('m5-7', 5, 'Los biestables de estado aritmético (Z, O, C…), que forman parte del registro de estado:',
  ['Pueden ser imprescindibles o no en los computadores Von Neumann según el nº de direcciones de la instrucción', 'Son modificados todos siempre con todas las instrucciones', 'Son definidos exclusivamente con la ejecución de la instrucción de comparación', 'Se emplean como entradas a la Unidad de Control de la CPU'], 'D',
  'La UC los consulta para decidir los saltos condicionales. Son imprescindibles siempre; el número de direcciones no influye.', { g: 'biestables' });
P('m5-8', 5, 'El modo de direccionamiento indirecto relativo a un registro base, aparte de los accesos a memoria para buscar la instrucción:',
  ['Implica siempre un acceso a memoria como mínimo', 'Implica siempre tantos accesos a memoria como posiciones ocupe un dato', 'Puede no implicar accesos a memoria', NINGUNA], 'C',
  'Lo normal es que haya al menos un acceso (leer el puntero), pero en un salto condicional que no se cumple no se llega a leer nada.',
  { duda: 'Se sigue el criterio de los exámenes de 2016 (nº 22) y 2017 (nº 22), que exceptúan los saltos condicionales y las interrupciones internas. Si el enunciado los excluye, o dice «bifurcación incondicional» (2018), la respuesta pasa a ser «siempre un acceso como mínimo».', g: 'indirecto' });
P('m5-9', 5, 'La información del Registro Contador de Fases y Periodos:',
  ['Emplea tantos bits como periodos de ejecución necesite la instrucción más rápida', 'La emplea la Unidad de Control para saber en qué periodo de ejecución de una instrucción se encuentra', 'No la utiliza la Unidad de Control puesto que es un registro de la Unidad Operativa', 'Hay que guardarla en la pila si se atiende una interrupción antes de terminar la instrucción en curso'], 'B',
  'La UC genera las señales de control a partir de la instrucción (IR), el estado (SR) y el periodo en el que está. Las interrupciones se atienden al acabar la instrucción en curso.');
P('m5-10', 5, 'Dadas las instrucciones RET (Retorno de Subrutina) y CALL (Llamada a Subrutina):',
  ['Ambas son instrucciones de bifurcación incondicionales', 'Sólo una de ellas es de bifurcación', 'Ambas son instrucciones de bifurcación condicionales', 'Ninguna de las dos es de bifurcación'], 'A',
  'Las dos cambian el PC y no comprueban ninguna condición.', { nota: 'En el original había letras de opción repetidas por error.' });

/* ---------- TEMA 6 ---------- */
P('m6-1', 6, 'Además del Controlador de Acceso Directo a Memoria (DMAC), otros dispositivos de E/S con capacidad de acceso directo a memoria:',
  ['Son todos los dispositivos de E/S con capacidad de provocar interrupciones', 'Son los Procesadores de E/S', 'No existen', NINGUNA], 'B',
  'Los procesadores (o canales) de E/S también manejan los buses. Provocar interrupciones no da capacidad de DMA.', { g: 'otrosdma' });
P('m6-2', 6, 'Un Controlador de Acceso Directo a Memoria (DMAC) es capaz de realizar, sin intervención alguna de la CPU:',
  ['La transferencia de varios bloques de información', 'La transferencia de un bloque de información', 'Cualquier operación de E/S', NINGUNA], 'B',
  'Transfiere un bloque; para el siguiente la CPU tiene que volver a programarlo. Encadenar bloques es cosa de un procesador de E/S.', { g: 'dmabloque' });
P('m6-3', 6, 'Una interrupción vectorizada:',
  ['Es una ruptura de secuencia programada', 'Es atendida siempre por la CPU, independientemente del valor del Biestable de Inhibición de Interrupciones', 'Es exclusiva para los dispositivos con capacidad de DMA', NINGUNA], 'D',
  'Es una ruptura <b>no</b> programada, se puede inhibir y la puede usar cualquier dispositivo capaz de enviar su vector.', { g: 'vectorizada' });
P('m6-4', 6, 'Un Controlador de acceso directo a memoria (DMAC):',
  ['No puede provocar interrupciones', 'Es un procesador de E/S', 'No maneja los buses nunca', 'Necesita ser programado'], 'D',
  'La CPU le indica dirección de memoria, número de datos, sentido y periférico. Al terminar avisa con una interrupción, y mientras transfiere es el maestro del bus.', { g: 'dmac' });
P('m6-5', 6, 'Un coprocesador:',
  ['No tiene definidas instrucciones propias', 'No es un procesador', 'Tiene contador de programa propio por ser procesador', NINGUNA], 'D',
  'Es un procesador, con instrucciones propias, pero comparte el PC con la CPU.', { g: 'copro' });
P('m6-6', 6, 'La Gestión Distribuida de Prioridades:',
  ['El recurso indica quién se queda con la fase de servicio', 'Se aplica exclusivamente cuando el recurso a compartir es la memoria', 'No se emplea en los sistemas computadores actuales nunca', 'Los mismos peticionarios se ponen de acuerdo entre sí para determinar quién se queda con el uso del recurso'], 'D',
  'Distribuida = no hay árbitro, deciden los propios peticionarios (daisy-chain, lógica distribuida). Centralizada = decide un dispositivo único.', { g: 'distribuida' });
P('m6-7', 6, 'Un Canal de E/S es:',
  ['Un Controlador de Acceso Directo a Memoria', 'Un registro perteneciente a un dispositivo de E/S con capacidad de provocar una interrupción', 'Un Procesador', 'Una puerta de acceso de un Controlador de Acceso Directo a Memoria'], 'C',
  'Canal de E/S, procesador de E/S (IOP) y PPU son nombres de lo mismo: un procesador dedicado a la E/S.', { g: 'canal' });
