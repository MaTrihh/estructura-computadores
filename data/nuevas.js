// Preguntas inventadas, con el estilo de las del profesor. Formato en moodle.js.

/* ---------- TEMA 1 ---------- */
P('n1-1', 1, 'Según los niveles de interpretación de Levy, ¿cuál se suele tomar como frontera entre el hardware y el software?',
  ['El Nivel del Sistema Operativo', 'El Nivel de Proceso de Microórdenes', 'El Nivel de las Instrucciones de Máquina', NINGUNA], 'C',
  'Es el segundo nivel de Levy, el que ve el programador de ensamblador.');
P('n1-2', 1, 'De los niveles conceptuales de Blaauw, el que define <b>cómo</b> realiza el computador sus funciones es:',
  ['La Configuración', 'La Arquitectura', 'La Realización', NINGUNA], 'A',
  'Arquitectura = qué hace. Configuración = cómo lo hace. Realización = quién lo hace.');
P('n1-3', 1, 'En los niveles estructurales de Bell y Newell, el nivel en el que los elementos constructivos son buses, registros, bloques combinacionales y memorias es:',
  ['El Nivel de los Circuitos Digitales', 'El Nivel PMS', 'El Nivel de Circuito Electrónico', 'El Nivel de Transferencia entre Registros (RT)'], 'D',
  'Es el cuarto nivel. Por debajo quedan componentes, circuito electrónico y circuitos digitales; por encima, PMS.');
P('n1-4', 1, 'En un computador de tres direcciones, si cada instrucción y cada dato ocupan una única posición de memoria, la ejecución completa de una instrucción de suma con todos sus operandos en memoria necesita:',
  ['Tres accesos a memoria', 'Cuatro accesos a memoria', 'Dos accesos a memoria', NINGUNA], 'B',
  'Buscar la instrucción, leer el primer operando, leer el segundo y escribir el resultado.');
P('n1-5', 1, 'En un computador de una dirección se realiza C ← A + B, siendo A, B y C posiciones de memoria. Si cada instrucción y cada dato ocupan una posición, el número total de accesos a memoria es:',
  ['Tres', 'Cuatro', 'Seis', NINGUNA], 'C',
  'Son tres instrucciones (cargar A, sumar B, almacenar en C). Cada una necesita un acceso para buscarla y otro para su dato: 3 × 2 = 6.');
P('n1-6', 1, 'En el desarrollo de una instrucción, la fase que es común a todas las instrucciones es:',
  ['La búsqueda y análisis de la instrucción', 'La búsqueda del operando', 'El almacenamiento del resultado', NINGUNA], 'A',
  'Todas hay que leerlas y decodificarlas. Un salto, por ejemplo, no busca operando ni almacena nada.');
P('n1-7', 1, 'Indica cuál de los siguientes NO es uno de los principios en los que se fundamenta la máquina de Von Neumann:',
  ['Trabaja con información codificada en binario', 'El programa se almacena en memoria', 'Puede provocar una ruptura de la secuencia de instrucciones', 'Dispone de un registro acumulador'], 'D',
  'El acumulador solo es necesario en los computadores de una dirección.');
P('n1-8', 1, 'En la Unidad Operativa de un computador de una dirección, el Registro Acumulador sustituye, respecto al de tres direcciones:',
  ['Únicamente al registro del resultado', 'A los registros del primer operando y del resultado', 'A los registros de los dos operandos', NINGUNA], 'B',
  'Sustituye a R1 y R3. El segundo operando puede quedarse en el Registro de Datos de Memoria.');
P('n1-9', 1, 'Un programa está almacenado a partir de la dirección 300h y todas sus instrucciones ocupan cuatro posiciones de memoria. ¿En qué dirección comienza la cuarta instrucción?',
  ['30Ch', '312h', '310h', '304h'], 'A',
  '300h, 304h, 308h y 30Ch. Se suman 3 × 4 = 12 = Ch, no 4 × 4.');
P('n1-10', 1, 'Cuando se ejecuta una instrucción de salto condicional y la condición se cumple:',
  ['Se incrementa el contador de programa y después se salta', 'Se detiene el computador hasta que termina el salto', 'Se carga la dirección de salto en el contador de programa y se inhibe su incremento', 'La dirección de salto se guarda en el registro acumulador'], 'C',
  'El campo de dirección de la instrucción pasa al PC. Si no se cumple, solo se incrementa el PC.');
P('n1-11', 1, 'Respecto a los niveles de Blaauw, se puede afirmar que:',
  ['A cada Arquitectura le corresponde una única Configuración', 'Una misma Arquitectura puede tener muchas Configuraciones diferentes', 'Los tres niveles son totalmente independientes entre sí', NINGUNA], 'B',
  'Y cada configuración, varias realizaciones. No son independientes: cada nivel tiene en cuenta lo que se puede construir.');
P('n1-12', 1, 'En una operación de escritura en la Memoria Principal, el Registro de Datos de Memoria:',
  ['Contiene la dirección de la célula en la que se va a escribir', 'No interviene', 'Recibe el contenido anterior de la célula', NINGUNA], 'D',
  'Contiene el dato que se va a escribir, y se carga antes. La dirección va en el Registro de Dirección de Memoria.');
P('n1-13', 1, 'Indica en cuál de los siguientes casos se produce una ruptura de secuencia:',
  ['BZ con Z = 0', 'BNC con C = 0', 'BS con S = 0', NINGUNA], 'B',
  'BNC salta si <b>no</b> hay acarreo, es decir, con C = 0. BZ necesita Z = 1 y BS necesita S = 1.');
P('n1-14', 1, 'La Unidad de Control de un computador de tres direcciones:',
  ['Realiza las operaciones aritméticas con los datos', 'No necesita Registro de Instrucción', 'Genera las señales de control para el resto de unidades', NINGUNA], 'C',
  'Lo hace el secuenciador tras analizar el código de operación. Operar es cosa de la Unidad Operativa.');
P('n1-15', 1, 'Si en un computador la operación R3 ← R1 + R2 se realiza con una única instrucción (R1, R2 y R3 registros distintos):',
  ['Es un computador de una dirección', 'Es un computador de dos direcciones', 'Es un computador de tres o de cuatro direcciones', 'No es un computador Von Neumann'], 'C',
  'Hay que indicar tres direcciones distintas. Con dos, el resultado machacaría uno de los operandos.');

/* ---------- TEMA 2 ---------- */
P('n2-1', 2, 'El rango de representación de enteros en complemento a 2 con 8 bits es:',
  ['De −127 a +127', 'De −128 a +127', 'De −128 a +128', 'De 0 a 255'], 'B',
  'De −2<sup>n−1</sup> a 2<sup>n−1</sup> − 1. No es simétrico.');
P('n2-2', 2, '¿Qué valores representa la combinación 10000001 en C1 y en signo-magnitud, respectivamente?',
  ['−1 y −126', '−127 y −1', '−126 y −1', NINGUNA], 'C',
  'C1: se invierte, 01111110 = 126 → −126. Signo-magnitud: signo 1 y magnitud 0000001 → −1.');
P('n2-3', 2, 'La representación en complemento a 2 con 8 bits del valor −45 es:',
  ['11010011', '11010010', '10101101', '00101101'], 'A',
  '45 = 00101101 → se invierte: 11010010 → se suma 1: 11010011. La {B} es el C1 y la {C}, signo-magnitud.');
P('n2-4', 2, 'La combinación 11110110 representa, en C2 y en exceso 128:',
  ['−9 y +118 respectivamente', '+118 y −10 respectivamente', '−118 y +10 respectivamente', '−10 y +118 respectivamente'], 'D',
  'En binario natural vale 246. C2: 246 − 256 = −10. Exceso 128: 246 − 128 = 118.');
P('n2-5', 2, 'En el estándar IEEE 754 de simple precisión, el valor +1 se representa con:',
  ['E = 00000001 y M = 000…00', 'E = 01111111 y M = 000…00', 'E = 00000000 y M = 100…00', 'E = 01111111 y M = 100…00'], 'B',
  '1 = 1,0 × 2<sup>0</sup> → E = 0 + 127 = 127 y M = 0 (el 1 es el bit implícito). La {D} vale 1,5.');
P('n2-6', 2, 'La combinación C0A00000h, en el estándar IEEE 754 de simple precisión, representa el valor:',
  ['−5', '−2,5', '+5', '−1,25'], 'A',
  '1 10000001 0100…0: negativo, E = 129 → 2<sup>2</sup>, mantisa 1,01<sub>2</sub> = 1,25. −1,25 × 4 = −5.');
P('n2-7', 2, 'En el estándar IEEE 754 de doble precisión, el exponente se representa en:',
  ['Exceso 1024', 'Complemento a 2', 'Exceso 127', NINGUNA], 'D',
  'Es exceso 2<sup>q−1</sup> − 1 = 2<sup>10</sup> − 1 = <b>1023</b>. El 127 es el de simple precisión.');
P('n2-8', 2, 'Respecto a la resolución del estándar IEEE 754:',
  ['Es uniforme en todo el rango', 'Es uniforme en la zona normalizada y no uniforme en la desnormalizada', 'Es uniforme en la zona desnormalizada y no uniforme en la normalizada', NINGUNA], 'C',
  'En la desnormalizada el exponente es fijo (−126 o −1022). En la normalizada, cuanto mayor es el exponente, más separados están los valores.');
P('n2-9', 2, 'Para que un código permita corregir errores de hasta 2 bits, su distancia mínima debe ser:',
  ['2', '3', '4', '5'], 'D',
  'Corregir n bits exige distancia 2·n + 1 = 5.');
P('n2-10', 2, 'Al representar un dígito decimal en BCD se desaprovecha:',
  ['El 37,5% de los códigos', 'El 62,5% de los códigos', 'El 10% de los códigos', 'No se desaprovecha ningún código'], 'A',
  'Con 4 bits hay 16 códigos y se usan 10: sobran 6/16 = 37,5%.');
P('n2-11', 2, 'En un código polinomial, el receptor comprueba que no ha habido error si:',
  ['El resto de dividir T(x) entre P(x) es cero', 'El cociente de dividir T(x) entre P(x) es cero', 'El resto de dividir M(x) entre P(x) es cero', NINGUNA], 'A',
  'T(x) se construye para ser múltiplo de P(x). Después se quitan los r bits de menos peso y queda M(x).');
P('n2-12', 2, 'Dado el mensaje 1101 y el polinomio generador P(x) = x<sup>3</sup> + x + 1, la información que se envía es:',
  ['1101011', '1101001', '1101000', '11011011'], 'B',
  'Se añaden 3 ceros (1101000) y se divide entre 1011 con XOR: el resto es 001. T = 1101001.');
P('n2-13', 2, 'La mantisa fracción 0,00110100 está normalizada:',
  ['Sólo si la base es 2', 'Si la base es 4', 'Si la base es 8 o 16', 'No está normalizada en ninguna base'], 'C',
  'Base 4: primer dígito 00, no. Base 8: 001, sí. Base 16: 0011, sí. En base 2 el primer bit es 0, no.');
P('n2-14', 2, 'El bit implícito en un formato de coma flotante:',
  ['Se puede emplear con cualquier base del exponente', 'Reduce la resolución del sistema', 'Exige que la mantisa esté normalizada y que la base sea 2', NINGUNA], 'C',
  'Solo en base 2 el primer dígito normalizado es siempre 1. Omitirlo da un bit más de mantisa: mejora la resolución.', { g: 'implicito' });
P('n2-15', 2, 'En un sistema de residuos con bases 5 y 7, el valor 23 se representa como:',
  ['(4, 3)', '(2, 3)', '(3, 3)', '(3, 2)'], 'D',
  '23 mod 5 = 3 y 23 mod 7 = 2.');
P('n2-16', 2, 'Entre las ventajas de los sistemas de residuos se encuentra:',
  ['La facilidad para comparar números', 'Que la suma, la resta y la multiplicación se hacen de forma independiente sobre cada residuo', 'La sencillez de la división', 'La conversión inmediata a decimal'], 'B',
  'Las otras tres son precisamente sus inconvenientes.');
P('n2-17', 2, 'En la codificación de Huffman:',
  ['Todos los caracteres emplean el mismo número de bits', 'Los caracteres más usados tienen asociados los códigos más cortos', 'Se codifican las diferencias entre informaciones sucesivas', NINGUNA], 'B',
  'Es un código dependiente de la frecuencia. La opción {C} es la codificación diferencial.');
P('n2-18', 2, 'En una transmisión con código de paridad par se alteran dos bits de la misma combinación:',
  ['El error se detecta y se corrige', 'El error se detecta, pero no se corrige', 'El error no se detecta', NINGUNA], 'C',
  'Al cambiar dos bits la paridad sigue siendo par. La paridad solo detecta un número impar de errores.');
P('n2-19', 2, 'En la comparación de dos números en coma flotante con el mismo signo, es cómodo que el exponente esté en exceso porque:',
  ['Permite no tener que comparar las mantisas nunca', 'Su ordenación es la misma que la del binario natural', 'El rango es simétrico respecto al cero', NINGUNA], 'B',
  'Se comparan bit a bit de izquierda a derecha, como números naturales. Si son iguales, hay que comparar las mantisas.');
P('n2-20', 2, 'Respecto a las representaciones gráficas matriciales:',
  ['El sistema RGB es aditivo y se adapta bien a los monitores', 'El sistema CMYB es aditivo y se adapta bien a las impresoras', 'El sistema RGB es sustractivo', 'Se basan en primitivas geométricas'], 'A',
  'RGB parte de negro y añade (monitores). CMYB parte de blanco y resta (impresoras). Las primitivas son de la representación vectorial.');
P('n2-21', 2, 'En los computadores con datos etiquetados (tipo Burroughs):',
  ['Las estructuras de datos son implícitas', 'Se necesita un mayor número de códigos de operación', 'Se reduce el ancho de palabra', NINGUNA], 'D',
  'La etiqueta indica el tipo: hacen falta <b>menos</b> códigos de operación, pero la palabra es más ancha y el hardware más complejo.');

/* ---------- TEMA 3 ---------- */
P('n3-1', 3, '¿Cuántos módulos de 64Kx4 son necesarios para implementar una memoria de 256 Kposiciones de 16 bits?',
  ['4', '8', '16', '32'], 'C',
  '16/4 = 4 módulos por fila y 256/64 = 4 filas: 4 × 4 = 16.');
P('n3-2', 3, 'En un sistema con bus de direcciones de 16 líneas se toma un tamaño básico de 4 Kposiciones. El decodificador teórico a emplear tendrá:',
  ['3 entradas y 8 salidas', '4 entradas y 16 salidas', '12 entradas y 4096 salidas', '16 entradas y 4 salidas'], 'B',
  '2<sup>16</sup> / 2<sup>12</sup> = 2<sup>4</sup> = 16 trozos: un decodificador de 4 a 16 con las líneas A15–A12.');
P('n3-3', 3, 'Un módulo de memoria de 16 Kposiciones está situado a partir de la dirección 4000h. Su última dirección es:',
  ['7FFFh', '5FFFh', '8000h', '4FFFh'], 'A',
  '16 K = 4000h posiciones: 4000h + 4000h − 1 = 7FFFh.');
P('n3-4', 3, 'Un módulo de memoria de 8Kx8 tiene:',
  ['8 líneas de dirección y 8 de datos', '10 líneas de dirección y 8 de datos', '12 líneas de dirección y 8 de datos', '13 líneas de dirección y 8 de datos'], 'D',
  '8 K = 2<sup>13</sup>: 13 líneas de dirección.');
P('n3-5', 3, 'Si en una decodificación incompleta se dejan sin utilizar dos líneas del bus de direcciones, a cada posición física le corresponden:',
  ['Dos direcciones del mapa', 'Cuatro direcciones del mapa', 'Una dirección del mapa', 'Ocho direcciones del mapa'], 'B',
  '2<sup>2</sup> = 4 combinaciones de los bits ignorados llevan a la misma posición.');
P('n3-6', 3, 'La conexión en serie de la memoria caché:',
  ['Se puede quitar del sistema sin hacer modificaciones', 'No penaliza los fallos', 'Permite que otros maestros usen el bus mientras la CPU trabaja con la caché', NINGUNA], 'C',
  'Es su gran ventaja, sobre todo con varios procesadores. {A} y {B} son ventajas de la conexión en paralelo.');
P('n3-7', 3, 'Una memoria caché en conexión serie tiene un tiempo de acceso de 10 ns y una tasa de aciertos del 90%. Si el acceso a memoria principal cuesta 100 ns, el tiempo medio de acceso es:',
  ['19 ns', '20 ns', '55 ns', '100 ns'], 'B',
  'En serie siempre se paga la caché: 10 + 0,1 × 100 = 20 ns. En paralelo sería 0,9 × 10 + 0,1 × 100 = 19 ns, porque el fallo no penaliza.');
P('n3-8', 3, 'En un sistema con memoria virtual, si la información solicitada no está en la memoria principal:',
  ['La MMU la transfiere directamente desde el disco', 'La CPU continúa con la siguiente instrucción', 'La memoria caché la localiza en el disco', 'La MMU lo comunica al sistema operativo, que se encarga de traerla'], 'D',
  'Hardware (MMU) que detecta y software (S.O.) que localiza y transfiere.');
P('n3-9', 3, 'Comparando la SRAM con la DRAM, la SRAM es:',
  ['Más lenta y más barata', 'Más rápida, más barata y necesita refresco', 'Más rápida, más cara y ocupa más', NINGUNA], 'C',
  'Según los apuntes: 5 veces más rápida, 2 veces más grande y 2 veces más cara. Por eso se usa en la caché.');
P('n3-10', 3, 'Los registros de borde para la protección de memoria:',
  ['Los carga el propio proceso de usuario', 'Los carga el sistema operativo mediante instrucciones privilegiadas', 'Se emplean únicamente con memoria virtual', NINGUNA], 'B',
  'Si el usuario pudiera cargarlos, ampliaría su propia zona. Son un mecanismo de memoria real con asignación continua.');
P('n3-11', 3, 'La única forma de pasar del nivel de ejecución de usuario al nivel de núcleo es:',
  ['Mediante una interrupción', 'Modificando desde el programa el bit de nivel del registro de estado', 'Mediante una instrucción CALL', 'Accediendo a la memoria caché'], 'A',
  'Desde usuario no se pueden tocar los bits de nivel. Al aceptar una interrupción, la UC pone el computador en nivel de núcleo y pasa el control al S.O.');
P('n3-12', 3, 'Un módulo DDR-SDRAM con un reloj físico de 100 MHz:',
  ['Transfiere datos una vez por ciclo, a 100 MHz efectivos', 'Transfiere datos cuatro veces por ciclo', 'Transfiere datos en los dos flancos, a 200 MHz efectivos', NINGUNA], 'C',
  'Double Data Rate: flanco ascendente y descendente.');
P('n3-13', 3, 'El tiempo de acceso de un disco magnético de cabeza móvil, estando ya en marcha, viene dado por:',
  ['El tiempo de búsqueda exclusivamente', 'La latencia exclusivamente', 'El tiempo de arranque más la latencia', 'El tiempo de búsqueda más la latencia'], 'D',
  'Búsqueda = colocar el brazo en la pista. Latencia = esperar a que pase la información. El arranque solo cuenta con el disco parado.');
P('n3-14', 3, 'En un conjunto de discos RAID 5:',
  ['Todos los discos contienen datos y redundancia', 'Un disco se dedica exclusivamente a la redundancia', 'Cada disco es copia exacta de otro', 'No existe redundancia'], 'A',
  'La opción {B} es RAID 3 y la {C}, RAID 1 (espejo).');
P('n3-15', 3, 'En una memoria entrelazada de orden inferior con 4 bancos, la dirección 13 se encuentra en:',
  ['El banco 0', 'El banco 1', 'El banco 2', 'El banco 3'], 'B',
  'Los dos bits de menos peso eligen el banco: 13 = 1101<sub>2</sub> → 01 → banco 1.');
P('n3-16', 3, 'Las señales MREQ# e IOREQ# son propias de un sistema con:',
  ['Mapa de memoria común', 'Memoria virtual', 'Mapa de memoria no común', 'Memoria caché en paralelo'], 'C',
  'Con dos mapas la misma dirección puede ser de memoria o de E/S, y hace falta una señal que lo aclare.');
P('n3-17', 3, 'Las pistas alineadas verticalmente a las que se accede con una misma posición del brazo, en un disco con varias superficies, constituyen:',
  ['Un sector', 'Un cilindro', 'Un bloque', 'Un registro'], 'B',
  'El sector es la unidad de información que se transfiere en un acceso.');
P('n3-18', 3, 'La cinta magnética y el disco magnético:',
  ['Son ambos de acceso secuencial', 'Son ambos de acceso directo', 'Son de acceso directo y secuencial respectivamente', 'Son de acceso secuencial y directo respectivamente'], 'D',
  'En la cinta hay que recorrer todo lo anterior. En el disco se va directamente a la pista.');
P('n3-19', 3, 'La tabla TLB (Translation Lookaside Buffer):',
  ['Contiene los elementos de la tabla de páginas empleados recientemente', 'Contiene los datos más usados de la memoria principal', 'Es la tabla de vectores de interrupción', NINGUNA], 'A',
  'Acelera la traducción de direcciones virtuales. La opción {B} describe la memoria caché.');
P('n3-20', 3, 'En un sistema con mapa de memoria común:',
  ['Son necesarias instrucciones específicas de E/S', 'Los módulos de E/S ocupan posiciones del mismo mapa que la memoria', 'Existen dos mapas independientes', 'No puede haber dispositivos de E/S'], 'B',
  'A la E/S se accede con las instrucciones normales de memoria, y lo que ocupa se le resta a la memoria.');

/* ---------- TEMA 4 ---------- */
P('n4-1', 4, 'Al extender a 8 bits la representación 1010, en complemento a 2, se obtiene:',
  ['00001010', '10000010', '11111010', '10101010'], 'C',
  'Se copia el bit de signo: sigue valiendo −6.');
P('n4-2', 4, 'Al extender a 8 bits la representación 1011, en signo-magnitud, se obtiene:',
  ['10000011', '11111011', '00001011', '10001011'], 'A',
  'El signo pasa al primer bit y la magnitud 011 se completa con ceros: −3.');
P('n4-3', 4, 'La representación 0110 está en exceso 2<sup>3</sup>. Al pasarla a 8 bits en exceso 2<sup>7</sup> se obtiene:',
  ['00000110', '11110110', '10000110', '01111110'], 'D',
  '0110 = 6 − 8 = −2 → −2 + 128 = 126 = 01111110. La {A} sería la correcta si se mantuviese el exceso 2<sup>3</sup>.');
P('n4-4', 4, 'Al aplicar un desplazamiento aritmético a la derecha de una posición a 11101000, representado en C2, se obtiene:',
  ['01110100', '11110100', '11010000', '10110100'], 'B',
  'Entra una copia del signo: de −24 a −12. La {A} es el desplazamiento lógico.');
P('n4-5', 4, 'Al aplicar un desplazamiento circular a la izquierda de una posición a 10010110 se obtiene:',
  ['00101100', '01001011', '00101101', '10101101'], 'C',
  'El 1 que sale por la izquierda entra por la derecha. La {A} es el desplazamiento lógico.');
P('n4-6', 4, 'Al representar 0,10101110 con 4 bits de parte fracción se obtiene:',
  ['0,1010 con las tres técnicas de redondeo', '0,1011 con las tres técnicas de redondeo', '0,1010 con truncamiento y 0,1011 con las otras dos técnicas', '0,1011 con truncamiento y 0,1010 con las otras dos técnicas'], 'C',
  'Truncar: 0,1010. Sobra 1110, más de la mitad: redondear da 0,1011. Forzar el último bit a 1 también da 0,1011.', { g: 'redondeo' });
P('n4-7', 4, 'Si se aplica siempre la técnica de truncamiento a cantidades exclusivamente positivas:',
  ['Se acumulan errores por exceso', 'Se acumulan errores por defecto', 'Los errores se compensan entre sí', 'No se comete error'], 'B',
  'Siempre se queda por debajo. Con cantidades negativas se acumulan por exceso.');
P('n4-8', 4, 'El inconveniente principal del redondeo propiamente dicho es:',
  ['Su coste, porque implica un truncamiento y un incremento', 'Que acumula errores por defecto', 'Que su error puede llegar a ser igual a la resolución', NINGUNA], 'A',
  'El incremento equivale a una suma. Su error es el menor de las tres: como mucho, resolución/2.');
P('n4-9', 4, 'En la suma en coma flotante, la alineación de mantisas consiste en desplazar:',
  ['A la izquierda la mantisa del número de menor exponente', 'A la derecha la mantisa del número de mayor exponente', 'A la derecha la mantisa del número de menor exponente', 'Las dos mantisas hacia la izquierda'], 'C',
  'Tantos dígitos como la diferencia de exponentes. Los bits que se pierden son los menos importantes del número pequeño.');
P('n4-10', 4, 'En la multiplicación en coma flotante con exponentes en exceso Z:',
  ['Se restan los exponentes y se suma Z', 'Se suman los exponentes y se resta Z', 'Se suman los exponentes sin más corrección', 'Se multiplican los exponentes'], 'B',
  '(E1 + Z) + (E2 + Z) lleva dos excesos: hay que quitar uno. En la división es al revés: se restan y se suma Z.');
P('n4-11', 4, 'Al sumar dos datos en doble precisión (en dos partes), las condiciones de signo y desbordamiento del resultado completo:',
  ['Se obtienen de la suma de las partes menos significativas', 'Se obtienen de la última operación, la de las partes más significativas', 'Exigen combinar los resultados de las dos sumas', NINGUNA], 'B',
  'La que sí exige mirar las dos sumas es la condición de resultado nulo (Z).');
P('n4-12', 4, 'El producto de dos números de n bits, en binario puro sin signo, necesita como máximo:',
  ['n bits', 'n + 1 bits', '2n bits', 'n<sup>2</sup> bits'], 'C',
  'Por eso el registro Producto tiene el doble de tamaño. El n + 1 es para la suma.');
P('n4-13', 4, 'De las técnicas de conexión procesador-coprocesador, la que obliga a que el conjunto no opere más deprisa que el elemento más lento es:',
  ['La interfaz inteligente de control', 'La interfaz con bus especial de señales e instrucciones', 'La interfaz mediante instrucciones especiales', NINGUNA], 'A',
  'Ambos siguen el bus a la vez, así que van al mismo ritmo. Con el bus especial (NS 16081) los relojes son independientes y se usa handshake.');
P('n4-14', 4, 'Al sumar en C2 con 8 bits 01100100 + 00110010:',
  ['No hay desbordamiento ni acarreo', 'Hay acarreo, pero no desbordamiento', 'Hay desbordamiento y acarreo', 'Hay desbordamiento, pero no acarreo'], 'D',
  '100 + 50 = 150 > 127: desbordamiento (dos positivos dan 10010110, negativo). No se genera acarreo final.');
P('n4-15', 4, 'La ALU 74181 es:',
  ['Un operador secuencial de 8 bits', 'Un operador combinacional de 4 bits', 'Un coprocesador matemático', 'Un operador especializado en multiplicar'], 'B',
  'Realiza 16 operaciones aritméticas sencillas y 16 lógicas sobre 4 bits.');
P('n4-16', 4, 'A diferencia de un coprocesador, al hardware periférico se accede:',
  ['Mediante registros con direcciones asociadas e instrucciones normales del procesador', 'Mediante el protocolo de la interfaz del coprocesador', 'Únicamente mediante interrupciones', NINGUNA], 'A',
  'El coprocesador, en cambio, extiende el modelo del programador con instrucciones y registros propios.');
P('n4-17', 4, 'Un operador diádico es aquel que:',
  ['Realiza dos clases de operaciones', 'Emplea dos operandos', 'Trabaja en dos fases', 'Trata los dígitos de dos en dos'], 'B',
  'Monádico: un operando (NOT, cambio de signo). Diádico: dos (suma, AND).');

/* ---------- TEMA 5 ---------- */
P('n5-1', 5, 'Un computador tiene 100 operaciones y 5 modos de direccionamiento, aplicables todos a todas las operaciones. Si ambas informaciones van en el código de operación, este campo necesita como mínimo:',
  ['7 bits', '8 bits', '9 bits', '10 bits'], 'C',
  '100 × 5 = 500 combinaciones: 2<sup>8</sup> = 256 se queda corto y 2<sup>9</sup> = 512 basta.');
P('n5-2', 5, 'Una instrucción de 32 bits tiene un código de operación de 8 bits y un campo para identificar uno de los 16 registros. Para la dirección de memoria quedan:',
  ['8 bits', '20 bits', '24 bits', '19 bits'], 'B',
  '16 registros = 4 bits. 32 − 8 − 4 = 20.');
P('n5-3', 5, 'El modo de direccionamiento más adecuado para las bifurcaciones que dan lugar a los bucles es:',
  ['Inmediato', 'Implícito', 'Directo relativo a pila', 'Directo relativo a contador de programa'], 'D',
  'El destino está cerca, basta un desplazamiento pequeño (positivo o negativo) sobre el PC.');
P('n5-4', 5, 'Sea el registro .2 = 1000h y operandos de 2 posiciones de memoria. Con el direccionamiento directo relativo a registro índice con pre-autoincremento y desplazamiento 10h, la dirección efectiva es:',
  ['1012h', '1010h', '1002h', '1011h'], 'A',
  'Primero se incrementa el índice según el tamaño del operando (1002h) y después se suma el desplazamiento.');
P('n5-5', 5, 'Sea el registro .2 = 1000h y operandos de 2 posiciones de memoria. Con el direccionamiento directo relativo a registro índice con post-incremento y desplazamiento 10h:',
  ['La dirección efectiva es 1012h y .2 queda con 1002h', 'La dirección efectiva es 1010h y .2 queda con 1000h', 'La dirección efectiva es 1010h y .2 queda con 1002h', NINGUNA], 'C',
  'Primero se calcula la dirección con el valor actual y luego se incrementa el registro.');
P('n5-6', 5, 'Un repertorio de instrucciones es ortogonal cuando:',
  ['Puede realizar cualquier tarea computable', 'Cada operación puede realizarse con cualquier tipo de operando y cualquier modo de direccionamiento', 'Todas las instrucciones tienen el mismo tamaño', 'Realiza las tareas en el menor tiempo posible'], 'B',
  '{A} es completo y {D} es eficaz. Regular significa que no hay casos especiales.');
P('n5-7', 5, 'Un desbordamiento en una operación aritmética que provoca una ruptura de secuencia es:',
  ['Una interrupción externa', 'Una ruptura de secuencia programada', 'Una excepción o cepo (trap)', 'Una bifurcación con retorno'], 'C',
  'La causa es interna a la CPU y no la provoca una instrucción de bifurcación.');
P('n5-8', 5, 'Si llega una petición de interrupción mientras se ejecuta una instrucción, la CPU:',
  ['Termina la instrucción en curso antes de atenderla', 'Abandona la instrucción y la repite al volver', 'La atiende siempre al terminar el programa', NINGUNA], 'A',
  'Todas las instrucciones llevan al final una bifurcación condicional implícita sobre los biestables de interrupción.');
P('n5-9', 5, 'La instrucción COMPARE:',
  ['Almacena la resta de los operandos en el destino', 'Produce siempre una ruptura de secuencia', 'No modifica ningún biestable de estado', 'Sólo afecta a los biestables de estado'], 'D',
  'Hace la resta sin guardar el resultado. Normalmente la sigue un salto condicional.');
P('n5-10', 5, 'El programa cargador (bootstrap) se almacena normalmente en:',
  ['Memoria RAM', 'Memoria caché', 'Memoria ROM', 'El registro de instrucción'], 'C',
  'Al encender, la RAM tiene valores desconocidos. La ROM contiene el cargador, que trae el S.O. desde el disco.');
P('n5-11', 5, 'La ventaja del direccionamiento implícito es:',
  ['Su gran flexibilidad', 'Que no ocupa espacio en la instrucción', 'Que permite direccionar toda la memoria', NINGUNA], 'B',
  'La situación del operando va en el propio código de operación. A cambio es muy poco flexible.');
P('n5-12', 5, 'Una instrucción ADD con direccionamiento indirecto absoluto a memoria para el operando fuente y destino en registro ocupa 2 posiciones. Si las direcciones y los datos ocupan una posición, el total de accesos a memoria es:',
  ['2', '3', '4', '5'], 'C',
  '2 para buscar la instrucción + 1 para leer el puntero + 1 para leer el dato.');
P('n5-13', 5, 'Una instrucción JMP con direccionamiento directo absoluto a memoria que ocupa 2 posiciones necesita, en total:',
  ['2 accesos a memoria', '3 accesos a memoria', '4 accesos a memoria', 'Ningún acceso a memoria'], 'A',
  'Solo los de buscar la instrucción: la dirección destino viene en ella y va directa al PC.');
P('n5-14', 5, 'Para generar las señales de control en cada instante, la Unidad de Control emplea:',
  ['Únicamente el contenido del registro de instrucción', 'El registro de instrucción, el registro de estado y el contador de periodos', 'Únicamente el contador de programa', 'El contenido de los registros de propósito general'], 'B',
  'Qué instrucción es, en qué estado está el computador y por qué periodo va.');
P('n5-15', 5, 'El direccionamiento directo relativo a registro base, comparado con el directo absoluto a memoria:',
  ['Necesita más bits en la instrucción', 'No necesita ninguna operación para obtener la dirección efectiva', 'Necesita menos bits en la instrucción, pero exige una suma', NINGUNA], 'C',
  'Se guarda un desplazamiento corto en lugar de la dirección completa.');
P('n5-16', 5, 'Respecto a los formatos de instrucción de un computador:',
  ['Todos los computadores tienen un único formato', 'Cuantos más formatos haya, más sencilla es la Unidad de Control', 'Si hay varios formatos, el código de operación diferencia entre ellos', NINGUNA], 'C',
  'Un computador tiene uno o varios formatos; cuantos menos, más sencilla es la UC.');
P('n5-17', 5, 'En una bifurcación con retorno, la dirección de retorno:',
  ['Se guarda obligatoriamente en la pila', 'Puede guardarse en la pila, en un registro o en la propia subrutina', 'No se guarda', 'La debe guardar el programador en el registro de estado'], 'B',
  'La pila es lo más habitual, pero no lo único. Cuidado con «obligatoriamente».');
P('n5-18', 5, 'Indica cuál de los siguientes elementos NO forma parte del estado del computador que hay que preservar en una interrupción:',
  ['El contador de programa', 'Los registros generales', 'Los biestables de estado aritmético', 'El contenido del disco'], 'D',
  'El estado son los elementos de memoria <b>internos</b> necesarios para que el programa interrumpido pueda continuar.');

/* ---------- TEMA 6 ---------- */
P('n6-1', 6, 'En un encadenamiento o daisy-chain, la prioridad de cada dispositivo depende de:',
  ['La velocidad del dispositivo', 'Su posición en la cadena', 'El orden en que llegaron las peticiones', 'El tamaño del dato a transferir'], 'B',
  'La señal de reconocimiento va pasando de uno a otro: el primero que la había pedido se la queda.');
P('n6-2', 6, 'La gestión de prioridades por encadenamiento (daisy-chain) es una técnica de gestión:',
  ['Distribuida', 'Centralizada', 'Híbrida', NINGUNA], 'A',
  'En el temario aparece como gestión distribuida, junto con la lógica distribuida: el maestro decide cuándo se concede, pero quién se lo queda lo determinan los propios peticionarios por su posición en la cadena.', { g: 'distribuida' });
P('n6-3', 6, 'En la E/S programada con encuesta (polling):',
  ['El dispositivo avisa a la CPU con una interrupción', 'Los datos se transfieren sin pasar por la CPU', 'La CPU consulta periódicamente el estado del dispositivo', NINGUNA], 'C',
  'Es sencilla, pero la CPU pierde tiempo preguntando.');
P('n6-4', 6, 'Un DMAC programado en modo byte:',
  ['Retiene los buses hasta transferir el bloque completo', 'Toma los buses para una transferencia y los devuelve a la CPU', 'No necesita utilizar los buses', 'Necesita que la CPU ejecute una instrucción por cada dato'], 'B',
  'La opción {A} es el modo continuo (BLOCK). El modo demanda (BURST) mantiene el bus mientras el módulo de E/S tenga datos.');
P('n6-5', 6, 'Para programar un DMAC, la CPU NO necesita indicarle:',
  ['La dirección inicial de memoria', 'El número de informaciones a transferir', 'El sentido de la transferencia', 'La dirección de la siguiente instrucción del programa'], 'D',
  'Eso es cosa del PC de la CPU. Al DMAC se le da: periférico, dirección de memoria, cantidad y sentido.');
P('n6-6', 6, 'Por cada información transferida, un DMAC:',
  ['Provoca una interrupción', 'Incrementa la dirección de memoria y decrementa el número de informaciones pendientes', 'Vuelve a ser programado por la CPU', 'Decrementa la dirección y el número de informaciones'], 'B',
  'La interrupción llega al final, cuando el contador llega a cero.');
P('n6-7', 6, 'Cuando la CPU acepta una interrupción, lo primero que debe hacer es:',
  ['Ejecutar la instrucción IRET', 'Borrar la memoria principal', 'Guardar el contador de programa y el registro de estado', 'Programar el DMAC'], 'C',
  'Sin ellos no podría volver al punto en el que estaba. Después obtiene la dirección de la rutina y salta.');
P('n6-8', 6, 'La diferencia entre las instrucciones RET e IRET es que:',
  ['RET recupera el PC y el registro de estado; IRET, sólo el PC', 'IRET recupera el PC y el registro de estado; RET, sólo el PC', 'IRET no es una ruptura de secuencia', 'No existe diferencia'], 'B',
  'Van emparejadas con lo que se guardó: CALL guarda el PC; la interrupción, PC y SR.');
P('n6-9', 6, 'Una interrupción no enmascarable:',
  ['No se puede inhibir con el registro de máscara ni con el registro de nivel', 'Es siempre la menos prioritaria', 'Es siempre una interrupción software', NINGUNA], 'A',
  'Se reserva para situaciones graves, como un fallo de alimentación. Ojo: en el esquema del temario sí le afecta el biestable general de inhibición (BGII).');
P('n6-10', 6, 'Un controlador de interrupciones:',
  ['Ejecuta las rutinas de tratamiento de interrupción', 'Realiza transferencias entre memoria y periféricos', 'Determina qué petición de interrupción es la más prioritaria y la presenta a la CPU', NINGUNA], 'C',
  'Gestiona, pero no atiende: la rutina siempre la ejecuta la CPU.');
P('n6-11', 6, 'Mientras un DMAC realiza una transferencia:',
  ['La CPU controla los buses de direcciones y control', 'El DMAC controla los buses', 'Los buses no se utilizan', 'La CPU y el DMAC utilizan los buses a la vez'], 'B',
  'Los pide (BUSRQ), la CPU los cede (BUSACK) y él genera direcciones y señales de control.');
P('n6-12', 6, 'Para transferir grandes bloques de datos desde un disco, la técnica más adecuada es:',
  ['La E/S programada por encuesta', 'La E/S por interrupciones, una por cada byte', 'El acceso directo a memoria', 'La ejecución de instrucciones MOVE por la CPU'], 'C',
  'Evita que la CPU intervenga en cada dato. Las interrupciones van bien para dispositivos lentos, como un teclado.');
P('n6-13', 6, 'Un procesador de E/S se diferencia de un DMAC en que:',
  ['No puede acceder directamente a memoria', 'Ejecuta su propio programa y puede encadenar varias transferencias', 'No puede provocar interrupciones', 'Comparte el contador de programa con la CPU'], 'B',
  'El DMAC solo tiene registros que programa la CPU. El procesador de E/S interpreta instrucciones de canal con su propio PC.', { g: 'canal' });
P('n6-14', 6, 'En el 8086, la tabla de vectores empieza en la dirección 0 y cada vector ocupa 4 bytes. El vector correspondiente a INT 21h está en la dirección:',
  ['21h', '42h', '84h', '210h'], 'C',
  '21h × 4 = 33 × 4 = 132 = 84h.');
P('n6-15', 6, 'En una interrupción no vectorizada con varios dispositivos conectados a la misma línea:',
  ['El dispositivo suministra su vector por el bus de datos', 'La CPU debe averiguar por programa qué dispositivo ha interrumpido', 'No es posible identificar el dispositivo', NINGUNA], 'B',
  'Se salta a una dirección fija y la rutina consulta el estado de cada dispositivo. El orden de consulta marca la prioridad.');
P('n6-16', 6, 'Las unidades de E/S son necesarias porque:',
  ['Adaptan las diferencias de velocidad, formato y señales entre los periféricos y el computador', 'Almacenan los programas en ejecución', 'Realizan las operaciones aritméticas de los periféricos', 'Sustituyen a la memoria principal'], 'A',
  'Hacen de intermediarias entre los periféricos y la CPU y la memoria principal.');
P('n6-17', 6, 'Una gestión de prioridad híbrida:',
  ['No emplea ningún árbitro', 'Sólo puede gestionar dos dispositivos', 'Combina la gestión centralizada con la distribuida', NINGUNA], 'C',
  'Por ejemplo, un árbitro decide entre varios grupos y dentro de cada grupo se usa una daisy-chain.');
P('n6-18', 6, 'En una transferencia elemental asíncrona con interbloqueo (handshaking):',
  ['La CPU marca el ritmo y no sabe si el periférico ha respondido', 'Cada señal espera a la respuesta de la otra parte, así que es correcta sean cuales sean los tiempos', 'No hace falta ninguna señal de aceptación', NINGUNA], 'B',
  'La {A} describe la transferencia síncrona. El inconveniente de esperar siempre es que, si el periférico no contesta, la operación se queda bloqueada.');
P('n6-19', 6, 'Con 6 bits para direccionar puertas de E/S, el mapa de E/S tiene:',
  ['6 puertas', '12 puertas', '32 puertas', '64 puertas'], 'D',
  'p bits direccionan 2^p puertas: 2⁶ = 64.');
P('n6-20', 6, 'En un sistema con memoria multipuerta, el DMAC y la CPU:',
  ['Pueden acceder a la vez a memoria si no usan el mismo bloque', 'Nunca pueden acceder a la vez a memoria', 'Comparten obligatoriamente la única puerta de la memoria', NINGUNA], 'A',
  'Es la alternativa cara. Compartir una única puerta es el robo de ciclo.');
P('n6-21', 6, 'Un canal de E/S conoce la operación que tiene que realizar porque:',
  ['La CPU ejecuta por él cada transferencia', 'Está cableada en el periférico', 'Lee de memoria principal un bloque con los datos de la operación', NINGUNA], 'C',
  'La CPU deja en memoria las especificaciones (dirección, número de bytes, tipo de operación…) y el canal las lee a partir de una posición fija.');
P('n6-22', 6, 'El bit de encadenamiento en el bloque de datos de un canal indica que:',
  ['Ha habido un error de paridad', 'Al terminar hay que seguir con otro bloque de especificaciones', 'El canal está conectado en daisy-chain', 'Hay que avisar a la CPU con una interrupción'], 'B',
  'Encadenando bloques se forma un programa de canal: varias operaciones seguidas sin que intervenga la CPU.');
P('n6-23', 6, 'Para atender a la vez a muchos periféricos lentos, el canal adecuado es el:',
  ['Canal selector', 'Canal multiplexado', 'Canal simple', NINGUNA], 'B',
  'El multiplexado entrelaza los bytes de varios periféricos lentos. El selector (o simple) se dedica a un periférico rápido cada vez.');
P('n6-24', 6, 'La técnica de SPOOL consiste en:',
  ['Conectar varios periféricos a una misma línea de interrupción', 'Dar al DMAC una puerta de memoria propia', 'Salvar el estado del computador en la pila', 'Usar el disco como almacén intermedio para los periféricos lentos'], 'D',
  'El programa escribe en disco, que es rápido, y la impresora va sacando los trabajos a su ritmo.');
P('n6-25', 6, 'Un DMAC en modo continuo (BLOCK), si el periférico deja de estar disponible a mitad del bloque:',
  ['Devuelve los buses a la CPU y los vuelve a pedir después', 'Cancela la transferencia', 'Sigue reteniendo los buses hasta terminar el bloque', NINGUNA], 'C',
  'Devolverlos es lo que haría en modo demanda (BURST).');
