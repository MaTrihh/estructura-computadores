// Exámenes de otros años (Wuolah), de 2017 a 2025. Formato en moodle.js.

/* ---------- SEPTIEMBRE 2017 ---------- */
P('w17-1', 1, 'En un sistema sin dispositivos de E/S con capacidad de acceso directo a memoria, el acceso a Memoria Principal para obtener información de instrucciones lo controla la Unidad de Control; ¿quién controla el acceso a la información de datos?:',
  ['La Unidad Operativa', 'La Unidad Aritmético Lógica', 'La Unidad de Control', NINGUNA], 'C',
  'La UC controla todos los accesos a memoria. La Unidad Operativa solo opera con los datos que le llegan.');
P('w17-2', 1, 'Dadas las instrucciones JMP 0B800h y RETI:',
  ['Ambas son instrucciones de bifurcación incondicionales', 'Sólo una de ellas es de bifurcación condicional', 'Ambas son instrucciones de bifurcación condicionales', 'Sólo una de ellas es de bifurcación'], 'A',
  'RETI (retorno de interrupción) también cambia el PC sin comprobar nada.');
P('w17-3', 1, 'Dada la operación R1 ← R1 + A, siendo R1 un registro de propósito general y A una dirección de memoria principal:',
  ['Necesita al menos un acceso a memoria', 'No puede realizarse puesto que un registro fuente (R1) hace también de registro destino (R1)', 'No necesita de acceso a memoria alguno', 'Siempre necesita únicamente un acceso a memoria'], 'A',
  'Hay que leer A. Si el dato ocupa varias posiciones harán falta más accesos, por eso «al menos» y no «únicamente».', { g: 'r1a' });
P('w17-4', 1, 'Un computador Von Neumann, de dos direcciones:',
  ['No necesita decodificar todas las instrucciones que ejecuta', 'No necesita registro acumulador', 'No puede realizar operación monádica alguna', NINGUNA], 'B',
  'Los dos operandos van indicados en la instrucción. El acumulador solo es imprescindible con una dirección.');
P('w17-5', 1, 'Si un computador tiene registro Contador de Programa:',
  ['Es de 4 direcciones', 'No es de 4 direcciones', 'Es un computador basado en Registro Acumulador', NINGUNA], 'B',
  'El de cuatro direcciones es el único que no lo necesita.', { g: 'pc' });
P('w17-6', 3, 'En un computador sin Memoria Virtual, el tamaño de los registros de direcciones (para direccionar la Memoria Principal):',
  ['Coincide con el número de posiciones de memoria físicas reales que tenga ese computador', 'Puede ser cualquiera independientemente del número de posiciones lógicas de la Memoria Principal', 'Coincide con el número de posiciones lógicas del Mapa de Memoria Principal', NINGUNA], 'D',
  'Para 2<sup>m</sup> posiciones hacen falta m bits: es el logaritmo en base 2 del número de posiciones, no el número.');
P('w17-7', 2, 'Dada la cadena binaria 1111111111111111:',
  ['Siempre tiene un valor positivo asociado', 'Siempre tiene un valor negativo asociado', 'Siempre representa un dato con un valor asociado', 'Puede representar un dato o una instrucción'], 'D',
  'Los bits por sí solos no dicen nada: depende del contexto y del sistema de representación.');
P('w17-8', 2, 'Dado un sistema de representación binario en coma fija y entero, con 1024 bits:',
  ['Puede representar cualquier valor real', 'Puede representar cualquier valor entero', 'Puede representar cualquier valor natural', NINGUNA], 'D',
  'Por muchos bits que tenga, son finitos: siempre habrá números fuera del rango.');
P('w17-9', 2, 'Dado el estándar IEEE 754 de simple precisión, ¿qué tienen en común las representaciones de los valores +∞, −∞ y 0/0?:',
  ['El campo SIGNO', 'No tienen en común ningún campo', 'El campo MANTISA', 'El campo EXPONENTE'], 'D',
  'Todos llevan E = 255 (todo unos). La mantisa es 0 en los infinitos y distinta de 0 en las indeterminaciones (NaN).');
P('w17-10', 2, 'Dado un sistema de representación polinomial cuyo polinomio generador es 1 0 0 0 1 0 0 0, su expresión de polinomio en la variable “x” y coeficientes “1” ó “0” es:',
  ['P(x) = x<sup>7</sup> + x<sup>3</sup>', 'P(x) = x<sup>8</sup> + x<sup>3</sup> + 1', 'P(x) = x<sup>8</sup> + x<sup>3</sup>', NINGUNA], 'A',
  '8 bits → el primero es x<sup>7</sup>. El otro 1 está en la posición 3.', { g: 'polinomio' });
P('w17-11', 3, 'Dado un sistema computador con 20 líneas en el bus de direcciones, mapa de memoria y de E/S de 1 Mposiciones y 64 Kposiciones respectivamente, se puede afirmar que:',
  ['Nunca se puede aplicar decodificación incompleta', 'Para dirigirnos al espacio de E/S hay que utilizar instrucciones del tipo Input/Output', 'Cualquier instrucción puede dirigirse al espacio de E/S', 'Para dirigirnos al espacio de E/S hay que emplear instrucciones del tipo Move'], 'B',
  'Hay dos mapas, luego es mapa <b>no común</b>: necesita instrucciones específicas de E/S (IN/OUT).');
P('w17-12', 3, 'De las conexiones de la memoria caché, indica la que implica siempre hacer uso del bus de conexión de la Memoria Principal:',
  ['La conexión paralela', 'Ambas conexiones', 'La conexión serie', 'Ninguna de las conexiones'], 'A',
  'En paralelo la petición llega a la vez a caché y a memoria, aunque luego se aborte.', { g: 'cachebus' });
P('w17-13', 3, 'Sea un módulo de memoria que contiene líneas de alimentación, líneas Ai (dirección), líneas Di (datos), línea RAS (selección de fila), línea CAS (selección de columna):',
  ['Se trata de un módulo tipo NOVRAM', 'Se trata de un módulo tipo DRAM', 'Se trata de un módulo de sólo lectura', 'Se trata de un módulo tipo SRAM'], 'B',
  'RAS y CAS son la firma de la DRAM: la dirección se envía en dos mitades, fila y columna.');
P('w17-14', 3, 'Los algoritmos de reemplazo de bloques en la Memoria Caché:',
  ['Se resuelven por software exclusivamente', 'Se resuelven por hardware exclusivamente', 'Se pueden resolver por software además de por hardware', NINGUNA], 'B',
  'Todo lo de la caché es hardware.', { g: 'cachehw' });
P('w17-15', 3, 'Dado un espacio de memoria con organización de 64 Kposiciones y 8 bits en cada posición, se puede cubrir con:',
  ['1 módulo de 64Kx4', '16 módulos de 8Kx4', '4 módulos de 8Kx8', '2 módulos de 8Kx16'], 'B',
  'Dos módulos de 4 bits por fila y 64/8 = 8 filas: 16 módulos.', { g: 'cubrir' });
P('w17-16', 4, 'De las formas propuestas para realizar una operación (aritmética, lógica, …) en un computador, la más lenta es:',
  ['Mediante un circuito combinacional', 'Mediante un circuito secuencial con secuencia de estados', 'Mediante un circuito secuencial sin secuencia de estados', 'Mediante un programa'], 'D',
  'Cada paso del programa es una instrucción completa, con su búsqueda, decodificación y ejecución.', { g: 'formas' });
P('w17-17', 4, 'Una unidad operativa capaz de realizar operaciones tanto de datos enteros como en coma flotante (FP) suele tener:',
  ['Un único banco de registros de tamaño doble palabra', 'Un único banco de registros para enteros y para FP', 'Dos bancos de registros: uno para enteros y otro para FP', NINGUNA], 'C',
  '«Suele tener»: dos bancos es lo habitual.', { g: 'bancos' });
P('w17-18', 4, 'La multiplicación de un número por una potencia de dos, se puede realizar:',
  ['Con un circuito secuencial multiplicador exclusivamente', 'Con un circuito desplazador a la derecha', 'Con un circuito combinacional exclusivamente', 'Con un circuito desplazador a la izquierda'], 'D',
  'Izquierda multiplica, derecha divide. Cuidado con los «exclusivamente».', { g: 'mul2' });
P('w17-19', 4, 'La operación de extensión de signo de un valor representado en exceso 2<sup>n−1</sup> (con el mismo exceso en ambos sistemas y siendo ‘n’ el nº de bits del formato de representación de partida):',
  ['No se puede realizar', 'Implica rellenar las posiciones sobrantes con “1s”', 'Implica rellenar las posiciones sobrantes con “0s”', 'Se puede realizar con cierta similitud con el Complemento a 2'], 'C',
  'Mismo exceso → ceros, como en binario natural. La opción {D} sería para cuando el exceso cambia a 2<sup>m−1</sup>.', { g: 'extexceso' });
P('w17-20', 4, 'Un procesador, por ejemplo de E/S, que acompaña a la CPU y no es coprocesador:',
  ['No puede tener instrucciones propias', 'No es un procesador', 'Tiene contador de programa', NINGUNA], 'C',
  'Justo eso es lo que lo distingue de un coprocesador: ejecuta su propio programa con su propio PC.');
P('w17-21', 5, 'El campo código de operación de una instrucción:',
  ['Indica el tipo de operando que interviene en la operación', 'Puede indicar o no la operación', 'No puede indicar el tipo de operando para la operación', NINGUNA], 'A',
  'Siempre indica la operación y también el tipo de operando (no es lo mismo sumar enteros que coma flotante).', { g: 'codop' });
P('w17-22', 5, 'Salvo en casos de interrupción interna o instrucciones de bifurcación condicionales, el modo de direccionamiento indirecto absoluto a memoria, aparte de los accesos a memoria para buscar la instrucción:',
  ['Puede no implicar acceso a memoria alguno', 'Implica siempre un acceso a memoria como mínimo', 'No implica accesos a memoria nunca', 'Implica siempre dos accesos a memoria'], 'B',
  'Quitando esas excepciones, siempre hay que leer al menos el puntero.', { g: 'indirecto' });
P('w17-23', 5, 'Del modo de direccionamiento inmediato se puede decir que:',
  ['Puede existir para todo tipo de instrucciones', 'No existe para instrucciones de ruptura de secuencia', 'No tiene ninguna utilidad', 'No existe en instrucciones aritméticas'], 'B',
  'Inmediato = el operando va en la instrucción. Un salto necesita una dirección, no un operando.', { g: 'inmediato' });
P('w17-24', 5, 'Comparando los direccionamientos directo relativo a registro base y directo absoluto a registro:',
  ['El relativo a registro base implica modificación del registro base', 'El relativo a registro base implica menos operaciones elementales', 'El directo absoluto a registro no suele emplearse', NINGUNA], 'D',
  'El base no se modifica, y necesita más operaciones (sumar el desplazamiento y acceder a memoria). El directo a registro es de lo más usado.');
P('w17-25', 5, 'Una de las exigencias fundamentales que debe cumplir cualquier repertorio de instrucciones es que sea completo, es decir:',
  ['Que utilice tan sólo cuatro instrucciones como la Máquina de Turing', 'Que pueda realizar cualquier tarea en un tiempo mínimo', 'Que pueda realizar en un tiempo finito cualquier tarea computable', NINGUNA], 'C',
  'Completo → tiempo <b>finito</b>. Eficaz → tiempo reducido.', { g: 'completo' });
P('w17-26', 6, 'En un sistema computador basado en la CPU 8086, un Procesador de E/S:',
  ['Tiene capacidad de acceso directo a memoria', 'Es un coprocesador', 'No tiene asociado un programa propio', 'Es lo mismo que un DMAC'], 'A',
  'Ejecuta su propio programa de canal y accede directamente a memoria. No es ni un coprocesador ni un simple DMAC.');
P('w17-27', 6, 'Una interrupción vectorizada:',
  ['Se atiende siempre', 'Tiene siempre su vector de interrupción definido en las primeras posiciones del mapa de memoria del sistema', 'Implica que la CPU ejecute la Rutina de Tratamiento de la Interrupción cuando se provoque y atienda', NINGUNA], 'C',
  'Puede estar inhibida ({A} falla) y la tabla de vectores no tiene por qué estar al principio de la memoria (eso es típico del 8086).', { g: 'vectorizada' });
P('w17-28', 4, 'Si cuando redondeamos el valor 0,011001 se obtiene el valor 0,0111, ¿qué técnica se ha aplicado?:',
  ['Cualquiera de las tres técnicas estudiadas', 'La del truncamiento y bit menos significativo a 1 exclusivamente', 'La del truncamiento y bit menos significativo a 1 y la del redondeo propiamente dicho', 'Con ninguna de las tres técnicas estudiadas se obtiene ese valor'], 'B',
  'Truncar da 0,0110; redondear también (sobra 01, menos de la mitad). Solo forzando el último bit a 1 sale 0,0111.', { g: 'redondeo' });
P('w17-29', 6, 'Un Controlador de Acceso Directo a Memoria es capaz de realizar, sin intervención alguna de la CPU:',
  ['Varias operaciones de E/S seguidas', 'La transferencia de varios bloques sin intervención alguna de la CPU', 'Una operación de E/S completa siempre', NINGUNA], 'D',
  'Lo correcto sería «un bloque», y no está entre las opciones. {C} falla por el «siempre».', { g: 'dmabloque' });
P('w17-30', 4, 'En la técnica denominada Truncamiento, el error que se comete es:',
  ['≤ Resolución/2', '≤ Resolución', '&lt; Resolución', '&lt; Resolución/2'], 'C',
  'Nunca llega a la resolución. El ≤ Resolución/2 es del redondeo propiamente dicho.', { g: 'errtrunc' });

/* ---------- SEPTIEMBRE 2018 ---------- */
P('w18-1', 1, 'En la arquitectura Von Neumann, la Memoria Principal:',
  ['Contiene solo datos para procesar y resultados', 'No es necesaria si hay Memoria Caché', 'Contiene solo instrucciones', NINGUNA], 'D',
  'Contiene instrucciones y datos, y es imprescindible aunque haya caché.');
P('w18-2', 1, 'En cuanto a las instrucciones de bifurcación incondicionales:',
  ['BZ es una instrucción de bifurcación incondicional', 'BS y RET son instrucciones de bifurcación incondicional', 'La única instrucción de bifurcación incondicional es JMP', 'CALL y RET son instrucciones de bifurcación incondicional'], 'D',
  'JMP, CALL, RET y RETI son incondicionales. BZ y BS dependen de un biestable.', { g: 'incond' });
P('w18-3', 1, 'Si un dato completo está almacenado en dos posiciones de memoria, X es una posición de memoria y R1 es un registro de propósito general de la CPU, ¿cuántos accesos a memoria hay que realizar con la operación X ← R1 + X?:',
  ['Necesita cuatro accesos a memoria principal', 'No puede realizarse puesto que una misma posición de memoria no puede hacer de fuente y destino a la vez', 'Necesita dos accesos a memoria principal', 'Únicamente podría realizarse en un computador de 3 direcciones y el nº de accesos dependerá del computador'], 'A',
  'Leer X: 2 accesos. Escribir X: otros 2.');
P('w18-4', 1, 'Una arquitectura de computador Von Neumann basada en acumulador:',
  ['No puede tener instrucciones sin campo de dirección', 'Es un computador de cero direcciones', 'No tiene instrucciones para operaciones diádicas', NINGUNA], 'D',
  'Es de una dirección, hace operaciones diádicas (acumulador + memoria) y puede tener instrucciones sin dirección, como NOP o RET.');
P('w18-5', 1, 'Haciendo referencia a los registros denominados: Registro de Estado (SR) y Registro de Instrucción (IR):',
  ['Ambos son siempre imprescindibles', 'El IR no es imprescindible y el SR sí lo es', 'Ninguno de los dos son imprescindibles', 'El IR es imprescindible y el SR no lo es'], 'A',
  'Sin IR no se decodifica; sin SR no hay saltos condicionales.', { g: 'ir' });
P('w18-6', 1, 'Si nos referimos a los datos almacenados en la Memoria Principal del Computador Von Neumann:',
  ['Pueden ocupar una o varias posiciones de memoria, según su tamaño', 'Solo pueden ser de tamaño múltiplo exacto de la palabra de memoria', 'Deben tener siempre un tamaño exactamente coincidente con el de la palabra de memoria', NINGUNA], 'A',
  'Un dato puede ser menor, igual o mayor que la palabra de memoria.');
P('w18-7', 2, 'Dada la cadena binaria 10000000:',
  ['Siempre tiene un valor positivo asociado', 'Puede tener un valor negativo o positivo asociado, según el sistema de representación empleado', 'No puede representar nunca una instrucción', NINGUNA], 'B',
  'Binario puro: +128. C2: −128. C1: −127. Exceso 128: 0.');
P('w18-8', 2, 'Un sistema de representación de datos con valores con parte entera y parte fraccionaria:',
  ['Tiene que ser de coma flotante con mantisa fracción', 'Tiene que ser de coma flotante con mantisa entera', 'Puede ser de coma fija o de coma flotante', NINGUNA], 'C',
  'En coma fija basta con situar la coma en medio del formato, aunque no se use mucho.');
P('w18-9', 2, 'Dado el estándar IEEE 754 de doble precisión, cuando E = 00000000000:',
  ['Puede representar un valor de la zona desnormalizada', 'Representa un valor en la zona normalizada', 'Únicamente puede representar + o − ∞', 'El valor pertenece siempre a la zona desnormalizada'], 'A',
  '«Puede»: si M ≠ 0 es desnormalizado, pero si M = 0 es el cero.');
P('w18-10', 2, 'Dado el polinomio generador P(x) = x<sup>8</sup> + x<sup>6</sup> + x<sup>4</sup> + x<sup>2</sup> + 1, tiene como combinación binaria asociada:',
  ['1 0 1 0 1 0 1 0 1', '1 1 1 1', '1 0 1 0 1 0 1 0', NINGUNA], 'A',
  'Grado 8 → 9 bits, con unos en las posiciones 8, 6, 4, 2 y 0.', { g: 'polinomio' });
P('w18-11', 3, 'En el diseño del Mapa de Memoria de un computador, la decodificación INCOMPLETA de las direcciones implica:',
  ['Asociar a cada elemento varias posiciones del Mapa', 'Complicar la función de decodificación', 'Asociar a cada elemento una única posición del Mapa', 'Mapa de Memoria Común forzosamente'], 'A',
  'Se ignoran bits de dirección, así que varias direcciones llevan al mismo sitio. A cambio la decodificación es más simple.', { g: 'decoincompleta' });
P('w18-12', 3, 'De las conexiones de la memoria caché, indica la que se libera algunas veces de acceder al bus de Memoria Principal:',
  ['La conexión paralela', 'Ambas conexiones', 'La conexión serie', 'Ninguna de las conexiones se libera de ello nunca'], 'C',
  'La serie se libera cada vez que hay acierto.', { g: 'cachebus' });
P('w18-13', 3, 'Sea un módulo de memoria que sólo contiene, además de las de alimentación necesarias, las siguientes líneas: Ai (dirección), Di (datos), OE (habilitación de salida (para la lectura)), WE (habilitación de escritura) y CS (selección de chip):',
  ['Se trata de un módulo tipo NOVRAM', 'Se trata de un módulo tipo DRAM o SRAM', 'Se trata de un módulo tipo ROM', 'Se trata de un módulo de tipo SRAM o RAM'], 'D',
  'En esta asignatura «RAM» a secas es SRAM. La DRAM llevaría RAS y CAS.', { g: 'sram' });
P('w18-14', 3, 'Los algoritmos de reemplazo en un sistema de Memoria Caché:',
  ['Se resuelven siempre por hardware exclusivamente', 'Se resuelven siempre por software exclusivamente', 'Unas veces se resuelven por hardware y otras por software dependiendo del algoritmo', 'Los resuelve siempre el sistema operativo'], 'A',
  'Siempre hardware. El sistema operativo interviene en la memoria virtual.', { g: 'cachehw' });
P('w18-15', 3, 'Dado un espacio de memoria con organización de 64 Kposiciones y 32 bits en cada posición. Se puede cubrir completamente:',
  ['Con 4 módulos de 32Kx16', 'Con 4 módulos de 8Kx32', 'Con 8 módulos de 8Kx8', NINGUNA], 'A',
  'Dos módulos por fila (16+16 bits) y dos filas (32K+32K). {B} da 32Kx32 y {C} da 16Kx32.', { g: 'cubrir' });
P('w18-16', 4, 'De las formas posibles para realizar una operación (aritmética, lógica, …) en un computador, la más rápida es:',
  ['Mediante un circuito secuencial con unidad de control propia', 'Mediante un programa', 'Mediante un circuito secuencial con unidad de control la misma que la de la CPU', NINGUNA], 'D',
  'La más rápida es el circuito combinacional, que no está en las opciones.', { g: 'formas' });
P('w18-17', 4, 'Una Unidad Operativa capaz de realizar operaciones tanto de datos enteros como de coma flotante (FP) suele tener:',
  ['Operadores independientes para las operaciones de enteros y un operador general para las operaciones de FP', 'Un único banco de registros del tamaño adecuado', 'Un único operador de propósito general para todas las operaciones posibles', NINGUNA], 'D',
  'También los operadores de coma flotante son independientes (sumador, multiplicador, divisor/raíz), y suele haber dos bancos de registros.', { g: 'bancos' });
P('w18-18', 4, 'En un computador binario, la división de un número (representado en un sistema posicional con pesos que son potencias de dos) por una potencia de dos, se puede realizar:',
  ['Con un circuito secuencial divisor exclusivamente', 'Con un circuito combinacional divisor exclusivamente', 'Con un circuito desplazador a la izquierda', 'Con un circuito desplazador a la derecha'], 'D',
  'Desplazar k posiciones a la derecha divide entre 2<sup>k</sup>.', { g: 'div2' });
P('w18-19', 4, 'La operación de extensión de signo de un valor representado en complemento a 2:',
  ['No se puede realizar', 'Implica rellenar las posiciones sobrantes con "0s", tanto si el valor es positivo como negativo', 'Implica rellenar las posiciones sobrantes con "1s"', 'Dependiendo de si el valor es positivo o negativo, implica rellenar con "0s" o "1s" respectivamente'], 'D',
  'Se copia el bit de signo hacia la izquierda.', { g: 'ext' });
P('w18-20', 4, 'El coproceso implica:',
  ['Un único contador de programa para la CPU y los coprocesadores', 'Los mismos repertorios de instrucciones en la CPU y en los coprocesadores', 'Varios flujos de instrucciones y un contador de programa para cada uno de ellos', NINGUNA], 'A',
  'Un solo flujo de instrucciones y un solo PC, aunque cada uno ejecute las suyas.', { g: 'coproceso' });
P('w18-21', 5, 'El campo código de operación de una instrucción:',
  ['Si hay varios tipos de operandos, indica el tipo de operando que interviene en la operación', 'Puede indicar o no la operación, según el computador', 'En la fase de búsqueda de la instrucción, es siempre el último campo que se obtiene', NINGUNA], 'A',
  'Es el primero en obtenerse (no el último), y siempre indica la operación.', { g: 'codop' });
P('w18-22', 5, 'El modo de direccionamiento indirecto absoluto a memoria en una instrucción de bifurcación incondicional, aparte de los accesos a memoria para buscar la instrucción:',
  ['Implica siempre un acceso a memoria como mínimo', 'Puede no implicar acceso a memoria', 'No implica accesos a memoria nunca', 'Implica siempre dos accesos a memoria como mínimo'], 'A',
  'Hay que leer el puntero con la dirección destino. Como es incondicional, se lee siempre.', { g: 'indirecto' });
P('w18-23', 5, 'Del modo de direccionamiento DIRECTO ABSOLUTO se puede decir que:',
  ['Especifica siempre el registro de propósito general en el que está el operando', 'Implica siempre un operando en memoria', 'Es muy normal que exista en un microprocesador, incluso varios tipos', 'No existe en instrucciones de bifurcación'], 'C',
  'Tiene tres variantes: a memoria, a página base y a registro. {A} y {B} fallan porque describen solo una de ellas.');
P('w18-24', 5, 'Comparando los direccionamientos directo relativo a registro base y el directo relativo a registro índice:',
  ['En ambos termina el registro base o índice modificado', 'En el relativo a registro base termina modificado el registro base y en el relativo a registro índice no', 'En ninguno de los dos termina modificado registro alguno', NINGUNA], 'D',
  'Lo cierto es lo contrario de {B}: el que se modifica es el índice.', { g: 'baseindice' });
P('w18-25', 5, 'Un repertorio de instrucciones de un computador se dice que es completo si puede realizar cualquier tarea computable:',
  ['Todos los repertorios de instrucciones completos son igual de eficaces (el tiempo que tardan en realizar la misma tarea coincide en todos ellos)', 'Cuantas más instrucciones tenga el repertorio de instrucciones más completo será', 'Puede haber repertorios con muy pocas instrucciones que sean completos y otros que con un número superior no lo sean', 'Los repertorios de instrucciones de muchos computadores no son completos porque tienen repertorios de pocas instrucciones'], 'C',
  'El número de instrucciones no determina si es completo.', { g: 'completo' });
P('w18-26', 6, 'La capacidad de Acceso Directo a Memoria la tiene/n:',
  ['Un Controlador de Acceso Directo a Memoria (DMAC) exclusivamente', 'Un Procesador de E/S', 'Cualquier dispositivo de E/S moderno', NINGUNA], 'B',
  'La tienen el DMAC y el procesador de E/S. {A} falla por «exclusivamente».', { g: 'otrosdma' });
P('w18-27', 6, 'Una interrupción vectorizada:',
  ['Implica que el dispositivo que interrumpe suministre siempre la dirección donde comienza la rutina de tratamiento de la interrupción', 'Tiene siempre su vector de interrupción definido en las primeras posiciones del mapa de memoria del sistema', 'Implica que el dispositivo que interrumpe ejecute la Rutina de Tratamiento de la Interrupción', NINGUNA], 'D',
  'El dispositivo suministra <b>información relativa</b> a la dirección (el vector, que puede ser un índice en una tabla), no necesariamente la dirección misma. Compárala con 2015 nº 27.',
  { duda: 'Los apuntes del Tema 5 simplifican y dicen que el periférico «proporciona la dirección de bifurcación». La clave está en el «siempre».', g: 'vectorizada' });
P('w18-28', 4, 'Si cuando redondeamos el valor 0,011101 se obtiene el valor 0,0111, ¿qué técnica se ha podido aplicar?:',
  ['Cualquiera de las tres técnicas estudiadas', 'La de truncamiento exclusivamente', 'La de redondeo propiamente dicho exclusivamente', NINGUNA], 'A',
  'Truncar: 0,0111. Redondear (sobra 01): 0,0111. Último bit a 1: ya lo es.', { g: 'redondeo' });
P('w18-29', 6, 'Un Controlador de Acceso Directo a Memoria (DMAC):',
  ['No necesita ser programado porque su programación se ha realizado en la fábrica', 'Debe ser programado', 'Tiene un repertorio de instrucciones bastante amplio puesto que tiene que comunicar a muy distintos periféricos con la CPU', NINGUNA], 'B',
  'La CPU escribe en sus registros antes de cada transferencia. No ejecuta instrucciones: no es un procesador.', { g: 'dmac' });
P('w18-30', 6, 'Un Controlador de Acceso Directo a Memoria:',
  ['No necesita provocar interrupciones', 'Unos necesitan provocar interrupciones y otros no', 'Necesita provocar interrupciones', NINGUNA], 'C',
  'Es la forma de avisar a la CPU de que la transferencia ha terminado.',
  { duda: 'El tema dice que al acabar el bloque el DMAC avisa a la CPU con una interrupción ({C}). El esquema del curso 2026-27 matiza que activa INT «o no», según lo que diga el bloque de control, y eso apuntaría a la {B}. Pregúntalo en clase si puedes.' });

/* ---------- FEBRERO 2019 ---------- */
P('w19f-1', 1, 'En un Computador Von Neumann, las instrucciones y los datos se almacenan en la Memoria Principal, según:',
  ['Representaciones binarias', 'Nemotécnicos y binario, respectivamente', 'Representaciones en hexadecimal', NINGUNA], 'A',
  'En memoria solo hay unos y ceros. Los nemotécnicos y el hexadecimal son para nosotros.');
P('w19f-2', 1, 'En un Computador Von Neumann, son consideradas instrucciones de bifurcación incondicionales:',
  ['BC, BNC, BS, BNS, BZ, BNZ y JMP', 'CALL, RET y RETI', 'BC, BS, RET, RETI, y JMP', 'CALL, JMP, BS y BNS'], 'B',
  'Las que empiezan por B + letra de biestable (C, S, Z) son condicionales, y aparecen en todas las demás opciones.', { g: 'incond' });
P('w19f-3', 1, 'Si un dato completo está almacenado en una posición de memoria, X es una posición de memoria y R1 es un registro de propósito general de la CPU, ¿cuántos accesos a memoria hay que realizar con la operación R1 ← R1 + X?:',
  ['Necesita únicamente un acceso a memoria principal', 'No puede realizarse puesto que un mismo registro no puede hacer de fuente y destino a la vez', 'Necesita de dos accesos a memoria principal', 'Únicamente podría realizarse en un computador de 3 direcciones y el nº de accesos dependerá del computador'], 'A',
  'Solo hay que leer X, y el dato cabe en una posición. El resultado va a un registro.', { g: 'r1a' });
P('w19f-4', 1, 'Una arquitectura de computador Von Neumann de una dirección:',
  ['No puede tener instrucciones sin campo de dirección', 'Es un computador basado en acumulador', 'No tiene instrucciones para operaciones diádicas', NINGUNA], 'B',
  'Una dirección = basado en acumulador.', { g: 'acum' });
P('w19f-5', 1, '¿Qué registro/s es/son imprescindibles en cualquier computador Von Neumann?',
  ['El Registro de Estado (SR) y el Registro de Instrucción (IR)', 'El Registro de Estado (SR), el Registro de Instrucción y el Registro Contador de Programa (PC)', 'El Registro de Instrucción únicamente', NINGUNA], 'A',
  '«En cualquier computador» incluye el de cuatro direcciones, que no tiene PC.', { g: 'ir' });
P('w19f-6', 2, 'Una información del tipo dato, almacenada en memoria, con la combinación de bits 1100101000011111:',
  ['No puede coincidir nunca con una combinación binaria asociada a una instrucción', 'Representa un valor numérico obligatoriamente', 'No puede almacenarse en un computador con tamaño de palabra de memoria 8 bits', 'Puede representar distintos valores numéricos'], 'D',
  'Depende del sistema de representación. También podría ser texto, y en palabras de 8 bits ocuparía dos posiciones.', { g: 'dato16' });
P('w19f-7', 2, 'Un sistema de representación numérica con bit implícito:',
  ['Representa valores reales enteros exclusivamente', 'Tiene su mantisa normalizada', 'No tiene mantisa fracción', NINGUNA], 'B',
  'El bit se puede omitir porque, al estar normalizada en base 2, siempre es 1.', { g: 'implicito' });
P('w19f-8', 2, '¿Cuál o cuáles de los siguientes sistemas de representación de enteros tienen un bit exclusivamente para el signo?',
  ['Binario puro con signo y C2', 'Binario puro con signo, C1 y C2', 'Binario puro con signo y C1', NINGUNA], 'D',
  'Solo el binario puro con signo. En C1 y C2 el primer bit indica el signo, pero además tiene peso en el valor.', { g: 'bitsigno' });
P('w19f-9', 2, 'Dado el estándar IEEE 754 de simple precisión, cuando E = 11111110:',
  ['Representa un valor en la zona desnormalizada', 'Representa un valor en la zona normalizada', 'Únicamente puede representar + ó − ∞', NINGUNA], 'B',
  'Acaba en 0: es 254, el mayor exponente normalizado. El especial es 255 (11111111).');
P('w19f-10', 2, 'Si la representación binaria 10110010 representa un polinomio generador en un código polinomial o redundante cíclico, ¿qué grado tiene ese polinomio generador?:',
  ['6', '8', '4', '7'], 'D',
  'Grado = número de bits − 1 (si empieza por 1): 8 − 1 = 7.', { g: 'polinomio' });
P('w19f-11', 3, 'En el diseño del Mapa de Memoria de un computador, la decodificación INCOMPLETA de las direcciones implica:',
  ['Asociar a cada elemento varias posiciones del Mapa', 'Complicar la decodificación', 'Mapa de Memoria No Común forzosamente', 'Mapa de Memoria Común forzosamente'], 'A',
  'Cada posición física responde a varias direcciones. Simplifica la decodificación.', { g: 'decoincompleta' });
P('w19f-12', 3, 'De las conexiones posibles de la memoria caché, indica la/s que NO implica/n acceder siempre al bus de Memoria Principal:',
  ['La conexión paralela', 'Ambas conexiones', 'La conexión serie', 'Ninguna de las conexiones'], 'C',
  'La serie solo usa el bus cuando hay fallo.', { g: 'cachebus' });
P('w19f-13', 3, 'Dado un módulo de memoria NOVRAM, además de las líneas de alimentación, las Ai (dirección), las Di (datos), la OE (habilitación de lectura), WE (habilitación de escritura) y CS (selección de chip), ¿qué líneas necesita?',
  ['No necesita ninguna línea adicional', 'On/Off', 'Recall y Store', NINGUNA], 'C',
  'Store: RAM → EEPROM. Recall: EEPROM → RAM.', { g: 'novram' });
P('w19f-14', 3, 'La traducción de direcciones de memoria principal a direcciones de memoria caché, asignación de espacio en caché y algoritmos de reemplazo:',
  ['Se resuelven siempre por software exclusivamente', 'Se resuelven siempre por hardware exclusivamente', 'Se resuelven por hardware la traducción de direcciones y los otros dos por software', 'No son necesarios en algunos sistemas con memoria caché'], 'B',
  'En la caché, los tres mecanismos son hardware. La opción {C} describe la memoria virtual.', { g: 'cachehw' });
P('w19f-15', 3, 'Dado un espacio de memoria con organización de 64 Kposiciones y 8 bits en cada posición. Se puede cubrir completamente:',
  ['Con 4 módulos de 32Kx4', 'Con 4 módulos de 8Kx8', 'Con 8 módulos de 8Kx4', NINGUNA], 'A',
  'Dos por fila y dos filas de 32K. {B} y {C} solo dan 32Kx8.', { g: 'cubrir' });
P('w19f-16', 4, 'Si un computador no tiene ningún circuito, ni combinacional ni secuencial, que realice una operación de división ¿cómo podrá realizarla?',
  ['Obligatoriamente debe utilizar un coprocesador', 'No podría realizarse nunca en ese procesador', 'Mediante un programa', NINGUNA], 'C',
  'Siempre queda la cuarta forma: un programa con restas y desplazamientos. El coprocesador es opcional, no obligatorio.',
  { nota: 'Corregida: la plantilla de Wuolah marca la {A} de esta pantalla, pero contradice los apuntes (Tema 4, 4.1, forma d: «mediante un programa»).' });
P('w19f-17', 4, 'Los biestables de estado aritmético (Z, O, C...) que forman parte del registro de estado:',
  ['Los utiliza como entrada la Unidad de Control exclusivamente', 'Los utiliza como entrada la Unidad Operativa exclusivamente', 'La Unidad Operativa, además de definir sus valores, también utiliza alguno/s de ellos como entrada', 'Define sus valores la Unidad de Control siempre'], 'C',
  'La UO usa el acarreo como entrada, por ejemplo en la suma con acarreo (múltiple precisión). La UC también los lee, para los saltos.', { g: 'biestables' });
P('w19f-18', 4, 'En un computador binario, la multiplicación de un número por una potencia de dos, se puede realizar:',
  ['Con un circuito secuencial multiplicador exclusivamente', 'Con un circuito combinacional multiplicador exclusivamente', 'Con un circuito desplazador a la derecha', NINGUNA], 'D',
  'Se haría con un desplazador a la <b>izquierda</b>, que no aparece.', { g: 'mul2' });
P('w19f-19', 4, 'En un sistema de representación en exceso 2<sup>n−1</sup> (n es el nº de bits del formato), si queremos realizar la extensión de signo hacia otro sistema con mayor número de bits, y se conserva exactamente el mismo exceso, ¿cómo se hará?:',
  ['No se puede realizar, es imposible', 'Rellenando las posiciones sobrantes (las de más peso) con "0s", tanto si el valor es positivo como negativo', 'Rellenando las posiciones sobrantes (las de más peso) con "1s", tanto si el valor es positivo como negativo', 'Las posiciones sobrantes (las de más peso) se rellenarán con "0s" ó "1s", respectivamente si el valor es positivo o negativo'], 'B',
  'Con el mismo exceso, el número almacenado (A + Z) no cambia: ceros a la izquierda.', { g: 'extexceso' });
P('w19f-20', 4, 'En un sistema computador, un coprocesador:',
  ['Siempre tiene su propio contador de programa, diferente del que tiene la CPU', 'Incrementa el repertorio de instrucciones máquina que puede utilizar un programa', 'No mejora el rendimiento del computador nunca, lo hace siempre más lento', NINGUNA], 'B',
  'Es una extensión lógica del modelo del programador: más instrucciones, registros y tipos de operando.', { g: 'copro' });
P('w19f-21', 5, 'Dada una instrucción de un sistema computador:',
  ['Su campo Código de Operación especifica el tipo de operando que interviene en la operación', 'Su campo de Dirección especifica su formato', 'Los campos de Código de Operación y de Dirección siempre tienen el mismo tamaño', 'El número de bits del campo Código de Operación depende exclusivamente del número de operaciones posibles'], 'A',
  '{D} falla porque el tamaño depende también de los modos de direccionamiento y los tipos de operando.', { g: 'instr' });
P('w19f-22', 5, 'El modo de direccionamiento directo absoluto a memoria, aparte de los accesos a memoria para buscar la instrucción:',
  ['Implica siempre un acceso a memoria más como mínimo', 'No implica más accesos a memoria nunca', 'Puede no implicar más accesos a memoria', NINGUNA], 'C',
  'En JMP 1000h la dirección va directa al PC, sin leer memoria.', { g: 'dirmem' });
P('w19f-23', 5, 'Del modo de direccionamiento INMEDIATO se puede decir que:',
  ['Especifica el registro de propósito general en el que está el operando', 'No es muy normal que exista en un microprocesador', 'Hay determinados tipos de instrucciones en los que no puede existir jamás', 'No existe en instrucciones aritméticas nunca'], 'C',
  'No puede existir en los saltos ni como destino.', { g: 'inmediato' });
P('w19f-24', 5, 'El direccionamiento relativo de una instrucción concreta, es:',
  ['Directo siempre', 'Indirecto siempre', 'Directo e Indirecto a la vez', 'Directo o Indirecto'], 'D',
  'Relativo se opone a absoluto; directo, a indirecto. Se combinan, pero una instrucción concreta es una cosa o la otra.');
P('w19f-25', 5, 'Un repertorio de instrucciones de un computador se dice que es completo si puede realizar cualquier tarea computable:',
  ['Cuantas más instrucciones tengan, más eficientes serán (menos tiempo la ejecución)', 'No existe ningún repertorio de instrucciones completo', 'Deben presentar distintas operaciones, distintos modos de direccionamiento y distintos tipos de operandos obligatoriamente', NINGUNA], 'D',
  'Ni la cantidad ni la variedad son requisitos.', { g: 'completo' });
P('w19f-26', 6, 'Un controlador de acceso directo a memoria (DMAC):',
  ['No puede provocar interrupciones', 'Es un procesador de E/S', 'No maneja los buses nunca', 'Necesita ser programado'], 'D',
  'Lo programa la CPU antes de cada transferencia.', { g: 'dmac' });
P('w19f-27', 6, 'Una interrupción vectorizada:',
  ['Es una ruptura de secuencia programada', 'Es atendida siempre por la CPU, independientemente del valor del Biestable de Inhibición de Interrupciones', 'Es exclusiva para los dispositivos con capacidad de DMA', NINGUNA], 'D',
  'Es no programada, inhibible y no exclusiva de los dispositivos con DMA.', { g: 'vectorizada' });
P('w19f-28', 4, 'Si cuando redondeamos el valor 0,011101 se obtiene el valor 0,0111, ¿qué técnica se ha aplicado?:',
  ['Cualquiera de las tres técnicas estudiadas', 'La de truncamiento exclusivamente', 'La de redondeo propiamente dicho exclusivamente', NINGUNA], 'A',
  'Las tres dan 0,0111: sobra 01 (menos de la mitad) y el último bit que queda ya es 1.', { g: 'redondeo' });
P('w19f-29', 6, 'Un controlador de acceso directo a memoria (DMAC) es capaz de realizar, sin intervención alguna de la CPU:',
  ['La transferencia de varios bloques de información', 'La transferencia de un bloque de información', 'Cualquier operación de E/S', NINGUNA], 'B',
  'Un bloque por cada programación.', { g: 'dmabloque' });
P('w19f-30', 6, 'Además del Controlador de Acceso Directo a Memoria (DMAC), otros dispositivos de E/S con capacidad de acceso directo a memoria:',
  ['Son todos los dispositivos de E/S con capacidad de provocar interrupciones', 'Son los procesadores de E/S', 'No existen', NINGUNA], 'B',
  'Procesadores o canales de E/S.', { g: 'otrosdma' });

/* ---------- SEPTIEMBRE 2019 ---------- */
P('w19s-1', 1, 'La Unidad Operativa de un computador de una dirección, además del Registro Acumulador, ¿cuántos registros exclusivos más necesita?:',
  ['Dos', 'Uno', 'Cero', NINGUNA], 'C',
  'El acumulador hace de R1 y R3, y el segundo operando espera en el Registro de Datos de Memoria, que no es exclusivo de la UO.');
P('w19s-2', 1, 'En un computador Von Neumann, se considera una instrucción de bifurcación incondicional:',
  ['BNZ', 'CALL', 'BC', NINGUNA], 'B',
  'BNZ y BC dependen de los biestables Z y C.', { g: 'incond' });
P('w19s-3', 1, 'Si un dato completo está almacenado en una posición de memoria ¿cuántas instrucciones hay que ejecutar en un computador Von Neumann para llevar ese dato al registro acumulador?',
  ['Únicamente una instrucción', 'Como mínimo dos instrucciones, puesto que de memoria obligatoriamente debe ir a un registro del banco de registros', 'Depende del sistema de representación empleado para el dato', 'Depende de que el computador sea de cero, una, dos o tres direcciones'], 'A',
  'Una carga: LOAD dirección.');
P('w19s-4', 1, 'Una arquitectura de computador Von Neumann con Registro Acumulador, es un computador de:',
  ['Tres direcciones', 'Dos direcciones', 'Cero direcciones', NINGUNA], 'D',
  'Es de <b>una</b> dirección.', { g: 'acum' });
P('w19s-5', 1, '¿Qué registro es imprescindible en cualquier computador Von Neumann de menos de cuatro direcciones?:',
  ['El Registro Índice', 'El Registro de Instrucción', 'El Registro Puntero de Pila', NINGUNA], 'B',
  'El IR hace falta siempre. Con menos de cuatro direcciones también el PC, pero no está en la lista.', { g: 'ir' });
P('w19s-6', 2, 'Una información del tipo dato, almacenada en memoria, con la combinación de bits 1100101000011111:',
  ['Necesita siempre dos posiciones de memoria', 'Necesita siempre una posición de memoria', 'Nunca podría coincidir con la representación de una instrucción', NINGUNA], 'D',
  'Son 16 bits: el número de posiciones depende del ancho de la palabra de memoria.', { g: 'dato16' });
P('w19s-7', 2, 'Un sistema de representación numérica con bit implícito, implica:',
  ['Mantisa fracción', 'Mantisa entera', 'Nunca podría coincidir con la representación de una instrucción', 'Base 4, 8 ó 16'], 'A',
  'Exige mantisa fracción normalizada y base 2. En base 4, 8 o 16 el primer bit puede ser 0 aunque esté normalizada.',
  { nota: 'La opción {C} es un error de transcripción de Wuolah (es la de la pregunta anterior).', g: 'implicito' });
P('w19s-8', 2, '¿Cuál de los siguientes sistemas de representación de enteros tiene un bit exclusivamente para el signo?',
  ['El C2', 'El C1', 'El exceso Z', NINGUNA], 'D',
  'El único es el binario puro con signo (signo-magnitud).', { g: 'bitsigno' });
P('w19s-9', 2, 'Dado el estándar IEEE 754 de simple precisión, cuando E = 11111111:',
  ['No representa un valor en la zona normalizada', 'Representa un valor en la zona normalizada', 'Únicamente puede representar + ó − ∞', NINGUNA], 'A',
  'Con M = 0 es ±∞, y con M ≠ 0 es una indeterminación (NaN). Por eso {C}, con «únicamente», es falsa.');
P('w19s-10', 2, 'Si la representación binaria 1 0 0 0 0 0 0 representa un polinomio generador en un código polinomial o redundante cíclico, ¿qué grado tiene ese polinomio generador?:',
  ['6', '8', '1', '7'], 'A',
  '7 bits → x<sup>6</sup>, grado 6.', { g: 'polinomio' });
P('w19s-11', 3, 'En el diseño del Mapa de Memoria de un computador, la decodificación COMPLETA de las direcciones implica:',
  ['Complicar la decodificación', 'Asociar a cada elemento una única posición del Mapa', 'Ocupar todas las posiciones del mapa', 'Mapa de Memoria Común forzosamente'], 'B',
  'Es su definición. No obliga a llenar el mapa.', { g: 'decocompleta' });
P('w19s-12', 3, 'De las conexiones posibles de la memoria caché, indica la/s que implica/n acceder siempre al bus de Memoria Principal:',
  ['La conexión paralela', 'Ambas conexiones', 'La conexión en serie', 'Ninguna de las conexiones'], 'A',
  'Todas las peticiones llegan a la vez a la caché y a la memoria principal.', { g: 'cachebus' });
P('w19s-13', 3, 'Dado un módulo de memoria SRAM, además de las líneas de alimentación, las Ai (dirección), las Di (datos), la OE (habilitación de lectura), WE (habilitación de escritura) y CS (selección de chip), ¿qué líneas necesita?:',
  ['No necesita ninguna línea adicional', 'On / Off', 'Recall y Store', NINGUNA], 'A',
  'Con esas le basta. Recall y Store son de la NOVRAM; RAS y CAS, de la DRAM.', { g: 'sram' });
P('w19s-14', 3, 'La asignación de espacio, en memoria principal con el mecanismo de memoria virtual, o en memoria caché con el mecanismo de caché, se resuelven con elementos:',
  ['Hardware y software respectivamente', 'Hardware en ambos casos', 'Software y hardware respectivamente', 'Software en ambos casos'], 'C',
  'En memoria virtual asigna el sistema operativo (software). En la caché, hardware.', { g: 'mvhw' });
P('w19s-15', 3, 'Dado un espacio de memoria con organización de 64 Kposiciones y 16 bits en cada posición. Se puede cubrir completamente:',
  ['Con 4 módulos de 32Kx4', 'Con 4 módulos de 8Kx16', 'Con 16 módulos de 8Kx4', NINGUNA], 'D',
  '{A} da 32Kx16, {B} da 32Kx16 y {C} da 32Kx16. Las tres se quedan en la mitad.', { g: 'cubrir' });
P('w19s-16', 4, 'De todas las formas posibles de realizar una operación en un sistema computador, y que se nombran a continuación, ¿cuál es la más lenta?:',
  ['Mediante un circuito secuencial con unidad de control propia', 'Mediante un circuito secuencial con la UC de la CPU', 'Mediante un programa', 'Mediante un circuito combinacional'], 'C',
  'El programa es siempre lo más lento y lo más barato en circuitería.', { g: 'formas' });
P('w19s-17', 4, 'De los tres biestables de estado aritmético: Z (Cero), O (Desbordamiento) y C (Acarreo), que forman parte del registro de estado, ¿cuál/es de ellos puede utilizar la Unidad Operativa como entrada?',
  ['Los biestables Z ó C', 'El biestable O exclusivamente', 'El biestable C', 'Cualquiera de ellos, dependiendo de la operación'], 'C',
  'Solo el acarreo entra en la ALU (suma con acarreo, rotaciones con acarreo). Z y O solo los usa la UC.', { g: 'biestables' });
P('w19s-18', 4, 'En un computador binario, la división de un número por una potencia de dos, se puede realizar:',
  ['Con un circuito secuencial divisor exclusivamente', 'Con un circuito combinacional divisor exclusivamente', 'Con un circuito desplazador a la derecha', NINGUNA], 'C',
  'Derecha divide.', { g: 'div2' });
P('w19s-19', 4, 'En un sistema de representación en exceso 2<sup>n−1</sup> (n es el nº de bits de formato), si queremos realizar la extensión de signo hacia otro sistema con mayor número de bits, y se conserva exactamente el mismo exceso, ¿cómo se hará?',
  ['Rellenando las posiciones sobrantes (las de más peso) con "0s", tanto si el valor es positivo como negativo', 'No se puede realizar, es imposible', 'Rellenando las posiciones sobrantes (las de más peso) con "1s", tanto si el valor es positivo como negativo', 'Las posiciones sobrantes (de más peso) se rellenarán con "0s" ó "1s", respectivamente si el valor es positivo o negativo'], 'A',
  'Mismo exceso → siempre ceros.', { g: 'extexceso' });
P('w19s-20', 4, 'En un sistema computador, un coprocesador:',
  ['No mejora el rendimiento del computador nunca, lo hace siempre más lento', 'No pone a disposición del programador más instrucciones de las que ya tenía la CPU', 'Comparte el Contador de Programa con la CPU', NINGUNA], 'C',
  'Es la característica que define al coprocesador en esta asignatura.', { g: 'copro' });
P('w19s-21', 5, 'Dada una instrucción de un sistema computador:',
  ['Su campo Código de Operación especifica el modo de direccionamiento de la instrucción', 'Su campo de Dirección especifica su formato', 'Los campos Código de Operación y Dirección siempre tienen el mismo tamaño', 'El número de bits del campo Código de Operación depende exclusivamente del número de operaciones posibles'], 'A',
  'El código de operación indica la operación y cómo tratar el resto de la instrucción: modo de direccionamiento, tipo de operando y formato.', { g: 'instr' });
P('w19s-22', 5, 'El modo de direccionamiento directo absoluto a memoria para una instrucción de procesamiento de operando, aparte de los accesos a memoria para buscar la instrucción:',
  ['Implica siempre un acceso a memoria más como mínimo', 'No implica más accesos a memoria nunca', 'No implica accesos a memoria si el operando viene en la propia instrucción', NINGUNA], 'A',
  'Aquí se especifica que hay procesamiento de operando, así que hay que ir a leerlo. Sin esa coletilla la respuesta cambia (febrero de 2019, nº 22).', { g: 'dirmem' });
P('w19s-23', 5, 'Del modo de direccionamiento INMEDIATO se puede decir que:',
  ['Hay determinados tipos de instrucciones en los que no puede existir jamás', 'No es muy normal que exista en un microprocesador', 'Especifica el registro de propósito general en el que está el operando', 'No existe en instrucciones aritméticas nunca'], 'A',
  'Por ejemplo, en las de ruptura de secuencia.', { g: 'inmediato' });
P('w19s-24', 5, 'El direccionamiento relativo a un registro índice de una instrucción concreta:',
  ['No incrementa nunca el registro índice', 'Es siempre directo', 'Implica modificación del registro índice', 'Es siempre indirecto'], 'C',
  'El índice se incrementa o decrementa para recorrer tablas. Puede ser directo o indirecto.');
P('w19s-25', 5, 'Un repertorio de instrucciones de un computador se dice que es completo si puede realizar cualquier tarea computable; si además la puede realizar en un tiempo reducido se dice que es:',
  ['Económico', 'Eficaz', 'Único', NINGUNA], 'B',
  'Completo (puede hacerlo) + eficaz (lo hace rápido).', { g: 'eficaz' });
P('w19s-26', 6, 'Un Controlador de Acceso Directo a Memoria (DMAC):',
  ['No puede provocar interrupciones', 'Es un procesador de E/S', 'Puede manejar los buses', 'No necesita ser programado'], 'C',
  'Durante la transferencia la CPU le cede los buses y es él quien los gobierna.', { g: 'dmac' });
P('w19s-27', 6, 'Una interrupción vectorizada:',
  ['Es una ruptura de secuencia no programada', 'Es atendida siempre por la CPU, independientemente del valor del Biestable de Inhibición de Interrupciones', 'Es exclusiva para los dispositivos con capacidad de DMA', NINGUNA], 'A',
  'No la provoca ninguna instrucción del programa, sino un dispositivo externo.', { g: 'vectorizada' });
P('w19s-28', 4, 'Si cuando redondeamos el valor 0,011111 se obtiene el valor 0,0111 ¿qué técnica se ha aplicado?',
  ['Cualquiera de las tres técnicas estudiadas', 'La de truncamiento o la de truncamiento y bit menos significativo a 1', 'La de redondeo propiamente dicho y la de truncamiento', NINGUNA], 'B',
  'Con redondeo saldría 0,1000 (sobra 11, más de la mitad, así que sube).', { g: 'redondeo' });
P('w19s-29', 6, 'Un Controlador de Acceso Directo a Memoria (DMAC) es capaz de realizar, sin intervención alguna de la CPU:',
  ['La transferencia de varios bloques de información no consecutivos', 'La transferencia de un bloque de información completo', 'Cualquier operación de E/S completa', NINGUNA], 'B',
  'Un bloque completo, de posiciones consecutivas.', { g: 'dmabloque' });
P('w19s-30', 6, 'Además del Controlador de Acceso Directo a Memoria (DMAC), otros dispositivos de E/S con capacidad de acceso directo a memoria:',
  ['Son los controladores de interrupciones', 'No existen', 'Son por ejemplo los procesadores de E/S', NINGUNA], 'C',
  'El controlador de interrupciones solo gestiona peticiones; no mueve datos.', { g: 'otrosdma' });

/* ---------- ENERO 2025 (contrastado con la corrección oficial del profesorado) ---------- */
P('w25-1', 1, 'En un computador con arquitectura Von Neumann, ¿cuál de las siguientes afirmaciones NO es cierta?',
  ['Una combinación binaria podría representar un dato o una instrucción', 'No es imprescindible un registro acumulador en un computador', 'El lenguaje ensamblador es único para un determinado microprocesador', NINGUNA], 'C',
  'Lo único es el lenguaje <b>máquina</b>. Para un mismo micro puede haber varios ensambladores con distintos nemotécnicos y sintaxis (Intel y AT&amp;T, por ejemplo).');
P('w25-2', 1, 'En un computador Von Neumann, ¿cuál/es de las siguientes instrucciones implican rupturas de secuencia?:',
  ['IRET', 'JNZ con Z = 1', 'LOAD', NINGUNA], 'A',
  'IRET vuelve de la interrupción cambiando el PC. JNZ salta si Z = 0; con Z = 1 sigue en secuencia.');
P('w25-3', 1, 'Sea la operación R1 ← R1 + A, indicando A dirección de Memoria Principal y R1 un registro. De los computadores indicados a continuación, ¿en cuál de ellos se podría realizar la operación con una instrucción?',
  ['En un computador de dos direcciones con modelo de ejecución REG-MEM', 'En un computador de una dirección', 'En un computador de dos direcciones con modelo de ejecución REG-REG', NINGUNA], 'A',
  'ADD R1, A tiene un operando en registro y otro en memoria: REG-MEM. En REG-REG habría que cargar A antes, y con una dirección se usa el acumulador.');
P('w25-4', 5, 'Sea una instrucción de bifurcación con retorno:',
  ['La CPU, antes de bifurcar, guarda automáticamente el PC y el SR', 'La CPU, antes de bifurcar, guarda automáticamente el PC', 'El usuario, antes de bifurcar, debe guardar el PC en una estructura de almacenamiento tipo pila', NINGUNA], 'B',
  'CALL solo guarda el PC. Guardar también el SR es cosa de las interrupciones.');
P('w25-5', 2, '¿Qué valores representarían la combinación binaria 01111111 según los sistemas de C1 y Exceso 128 (2<sup>7</sup>)?:',
  ['El +127 y el −1 respectivamente', 'El −1 y el −127 respectivamente', 'El −1 y el +127 respectivamente', NINGUNA], 'A',
  'C1: empieza por 0, positivo, 127. Exceso 128: 127 − 128 = −1.');
P('w25-6', 2, 'En referencia a los códigos detectores de error:',
  ['Son códigos no completos', 'El código de paridad par es completo', 'El código de paridad impar es poco empleado', 'El código polinomial es corrector'], 'A',
  'Tienen que sobrar combinaciones: así, al producirse un error, se cae en una que no pertenece al código. El polinomial (CRC) detecta, no corrige.');
P('w25-7', 2, 'Sea la mantisa fracción representada en binario 0,00001011:',
  ['Sólo está normalizada en base r = 16', 'Está normalizada en base r = 32', 'Está normalizada en base r = 5', NINGUNA], 'B',
  'Base 32 = grupos de 5 bits: el primer dígito es 00001 ≠ 0, normalizada. En base 16 el primer dígito es 0000: no lo está.');
P('w25-8', 2, '¿Cuál es la resolución del Estándar IEEE P754 de Doble Precisión en la Zona No Normalizada o Desnormalizada?',
  ['2<sup>−149</sup>', '2<sup>−52</sup> · 2<sup>−1022</sup>', '1/2', NINGUNA], 'B',
  '2<sup>−52</sup> · 2<sup>−1022</sup> = 2<sup>−1074</sup>. El 2<sup>−149</sup> es el de simple precisión.');
P('w25-9', 3, 'Sea un sistema computador con bus de direcciones de m = 30 líneas y palabra de memoria con n = 8 bits:',
  ['Tiene un espacio de memoria de 8 Gbits', 'Tiene un espacio de memoria de 8 GBytes', 'Tiene un espacio de memoria de 1 Mpalabras', NINGUNA], 'A',
  '2<sup>30</sup> posiciones × 8 bits = 8 Gbits = 1 GByte. Ojo con bits y bytes.');
P('w25-10', 3, 'A la hora de implementar una memoria con dispositivos de tipo RAM o DRAM, ¿cuál de ellos necesita menos circuitería?:',
  ['La memoria RAM', 'Ambos tipos necesitan la misma circuitería, pero hacerlo con RAM permite siempre un coste menor', 'La memoria DRAM', 'Ambos tipos necesitan la misma circuitería, pero hacerlo con DRAM permite menores tiempos de acceso'], 'A',
  'La DRAM necesita circuitería adicional: refresco y multiplexado de la dirección en fila y columna (RAS/CAS).');
P('w25-11', 3, 'El mecanismo de Memoria Virtual, implica:',
  ['Aumentar el espacio de la Memoria Caché', 'Aumentar el área de trabajo de la CPU', 'No utilizar la Memoria Secundaria', NINGUNA], 'B',
  'Permite ejecutar programas que no caben enteros en memoria principal, apoyándose en el disco.');
P('w25-12', 3, 'Sean dos sistemas computadores con memoria caché, en el primero, de las 1000 solicitudes de acceso a memoria todas se han hecho a M. Principal y a M. Caché, en el segundo, sólo 300 se hicieron a MP y los 700 restantes accesos quedaron en M. Caché:',
  ['En el primero su M. Caché no funciona', 'En el segundo su M. Caché tiene conexión serie', 'El primer caso tiene conexión serie', 'El primer caso no es posible'], 'B',
  'Si las 1000 van a los dos sitios, es paralela. Si a memoria principal solo llegan los fallos, es serie.',
  { nota: 'En Wuolah la opción {B} de esta pantalla está mal copiada («no funciona»). El texto es el del examen oficial.' });
P('w25-13', 3, 'La organización de Memoria Entrelazada de orden inferior, implica:',
  ['Asociar posiciones de memoria consecutivas del Mapa al mismo módulo de memoria', 'Asociar posiciones de memoria no consecutivas al mismo módulo de memoria', 'Utilizar un único módulo de memoria para implementar toda la memoria del sistema computador', NINGUNA], 'B',
  'Los bits de <b>menos</b> peso eligen el banco, así que las direcciones consecutivas caen en bancos distintos y se pueden solapar los accesos.');
P('w25-14', 4, 'Sea la representación binaria X = 1111 1111 en exceso 128 (2<sup>8−1</sup>), si se aplica una extensión de signo a m = 16 bits:',
  ['Resulta X’ = 0000 0000 1111 1111', 'Resulta X’ = 1000 0000 0111 1111', 'Resulta X’ = 0000 1111 1111 0000', NINGUNA], 'A',
  'Se mantiene el mismo exceso (128), así que se rellena con ceros.',
  { duda: 'La {B} sería la correcta si el exceso pasara a ser 2<sup>15</sup>. La corrección oficial es la {A}: si no dicen que cambia, el exceso se conserva.' });
P('w25-15', 2, 'Indica el valor decimal de la representación en binario natural con n bits 11……11:',
  ['2<sup>n−1</sup>', '2<sup>n</sup>', '2<sup>n</sup> − 1', '2<sup>n−1</sup> − 1'], 'C',
  'Es el máximo del rango. Con 3 bits: 111 = 7 = 2<sup>3</sup> − 1.');
P('w25-16', 4, 'De las técnicas de conexión Procesador-Coprocesador, la que NO necesita ciclos de instrucción adicionales es:',
  ['La Interfaz inteligente de control', 'La Interfaz mediante bus e instrucciones especiales', 'La empleada por los procesadores de E/S', NINGUNA], 'A',
  'El coprocesador coge las instrucciones del bus a la vez que la CPU (Intel 8087).', { g: 'interfaz' });
P('w25-17', 6, 'Las interrupciones software de la Familia i8086 de Intel:',
  ['Son interrupciones externas', 'Son rupturas de secuencia programadas', 'Son interrupciones internas', NINGUNA], 'B',
  'Las provoca la instrucción INT n, puesta a propósito en el programa. Las internas son las excepciones (división por cero, por ejemplo).', { g: 'swint' });
P('w25-18', 5, 'En los siguientes casos, indica las situaciones en las que se recupera el registro de estado del sistema computador:',
  ['Cuando se produce una interrupción', 'Al ejecutar una instrucción CALL de llamada a subrutina', 'Cuando se ejecuta una instrucción de tipo IRET', NINGUNA], 'C',
  'En la interrupción se <b>guarda</b> (PC y SR); en el IRET se <b>recupera</b>. CALL solo toca el PC.');
P('w25-19', 5, 'Una instrucción de bifurcación NO puede tener el direccionamiento:',
  ['Directo absoluto a memoria', 'El indirecto relativo a registro índice', 'Directo absoluto a registro', NINGUNA], 'D',
  'Según la corrección oficial los tres son posibles. El que no puede tener es el inmediato, que no aparece.',
  { duda: 'La plantilla de 2014 (nº 24) da a entender que el directo absoluto a registro no tiene sentido en un salto. Manda el criterio más reciente, que es oficial.' });
P('w25-20', 5, 'Si durante el proceso de puesta en marcha de un sistema, el registro PC se ha configurado para que PC = A000h:',
  ['El programa cargador se encuentra a partir de esa dirección pero el de inicialización en otras direcciones', 'El segmento de instrucciones se encuentra a partir de A000h', 'Los programas de inicialización y cargador se encuentran a partir de esa dirección', 'Los dispositivos de E/S se encuentran a partir de A000h'], 'C',
  'El reset pone en el PC la dirección de la ROM donde están la inicialización y el cargador (bootstrap), que trae el sistema operativo del disco.');
P('w25-21', 4, 'Sea la representación binaria 0,010111 sobre la que se aplican las tres técnicas de redondeo para n = 4 bits:',
  ['0,0101 sería el resultado aplicando redondeo p.d.', 'El resultado es diferente según la técnica aplicada', '0,0110 sería el resultado aplicando truncamiento', 'Con la técnica de truncamiento el error es de 0,0001'], 'B',
  'Truncar: 0,0101. Redondear (sobra 11): 0,0110. Truncar y bit a 1: 0,0101. El error del truncamiento es 0,000011.',
  { nota: 'En Wuolah la opción {C} de esta pantalla aparece como 0,0101, con lo que también sería cierta. El texto es el del examen oficial.' });
P('w25-22', 6, 'En relación con las operaciones de Entrada/Salida:',
  ['Una transferencia de bloque implica un único byte', 'Una operación de E/S implica una o varias transferencias de bloque', 'Una transferencia elemental implica varios bytes', 'Una operación de E/S implica una única transferencia elemental'], 'B',
  'Operación de E/S ⊃ transferencias de bloque ⊃ transferencias elementales (un dato cada una).');
P('w25-23', 6, 'Un DMAC (Controlador de Acceso Directo a Memoria) programado para que opere en Modo Demanda:',
  ['No devuelve el bus a la CPU hasta no haber realizado la operación de E/S completa', 'Raramente se utiliza este modo de operación', 'Puede hacer o no varias operaciones de bus seguidas dependiendo de la disponibilidad del módulo de E/S', NINGUNA], 'C',
  'Mantiene el bus mientras el módulo de E/S tenga datos listos; si no, lo suelta. En el temario este modo se llama también BURST. No soltarlo hasta acabar el bloque es el modo continuo (BLOCK).');
P('w25-24', 6, 'En caso de haberse inhibido las interrupciones (por ejemplo, con una instrucción CLI en el 8086), ¿la CPU atenderá una petición de interrupción?:',
  ['Sí, se atiende inmediatamente', 'Nunca se atenderá', 'Sí, si se termina de ejecutar la instrucción en curso', NINGUNA], 'D',
  'No se atiende mientras estén inhibidas, pero sí cuando se vuelvan a habilitar (STI). En el 8086, además, CLI no afecta a la interrupción no enmascarable (NMI).');
P('w25-25', 6, 'Un dispositivo de E/S del tipo Controlador de Interrupciones:',
  ['Atiende exclusivamente las interrupciones de los dispositivos periféricos conectados a él', 'Transfiere datos entre la memoria y los periféricos', 'Gestiona y atiende las peticiones de interrupción', NINGUNA], 'D',
  'Las <b>gestiona</b> (prioridades, máscara, vector), pero quien las <b>atiende</b> es la CPU ejecutando la rutina.');
