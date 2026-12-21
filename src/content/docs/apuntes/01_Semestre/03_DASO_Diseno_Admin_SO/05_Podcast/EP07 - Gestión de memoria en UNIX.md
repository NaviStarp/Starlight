---
title: EP07 - Gestión de memoria en UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 7. Gestión de memoria en UNIX

Hola, bienvenido y bienvenida al séptimo episodio de Diseño y Administración de Sistemas Operativos. Hoy entramos en un tema clave de la UNED: la gestión de memoria en UNIX. Tras ver qué es un proceso y cómo se planifica, hoy respondemos dónde reside y cómo logra el núcleo que programas enormes convivan en una RAM limitada.

Este tema cae muchísimo en el examen. Al tribunal le encanta preguntar los detalles de System V Release 3: qué contadores cambian en fork, qué bits toca el hardware frente al núcleo, cómo actúa el ladrón de páginas o cuándo salta SIGSEGV frente a SIGBUS. Vamos a verlo paso a paso con analogías claras y destapando cada trampa.

## Mapa del episodio

Este es nuestro recorrido de hoy. Arrancaremos viendo el salto desde el intercambio completo hasta la demanda de páginas, el principio de localidad y qué hace el núcleo ante un fallo de página. Luego exploraremos las seis estructuras de System V Release 3 y la traducción de direcciones virtuales a físicas. En el tercer bloque estudiaremos fork con copia al escribir y exec con su optimización en el nodo i. Después veremos al ladrón de páginas y sus tres casos al liberar RAM. Cerraremos con los fallos de página, el cambio de modo y el área U, más el resumen flash y el mini-quiz.

## Del intercambio a la demanda de páginas

Imagina la RAM como la mesa de trabajo de un taller: rápida, cara y pequeña, frente al disco duro que es el almacén del sótano. Al arrancar, el núcleo reserva de forma permanente parte de la RAM para su código y estructuras estáticas; esa porción jamás se libera. El resto lo gestiona dinámicamente el subsistema de memoria junto a la unidad de gestión de memoria, la MMU, situada entre CPU y RAM para traducir direcciones virtuales mediante tablas de páginas y la caché rápida TLB.

En los primeros UNIX, como versión 7 en PDP 11 de 16 bits con 64 o 128 kilobytes, se usaba intercambio completo o swapping: el proceso entero se cargaba contiguo en RAM y reservaba todo su hueco en disco desde el inicio, cabiendo muy pocos a la vez. Con el VAX 11 barra 780 de 32 bits y 4 gigabytes virtuales, BSD 3 estrenó la demanda de páginas, política estándar desde mediados de los ochenta y estudiada aquí según System V Release 3. Aunque Intel 80386 soportó segmentación combinada con paginación, UNIX prefirió las regiones como abstracción lógica.

La demanda de páginas aporta cuatro ventajas clave frente al intercambio, muy preguntadas en examen: el tamaño del programa solo queda limitado por la memoria virtual, cercana a 4 gigabytes en 32 bits; el arranque es rápido al no exigir cargar todo en RAM; aumenta la multiprogramación porque cada proceso solo necesita unas pocas páginas activas; y disminuye el coste de entrada y salida al mover páginas sueltas en lugar de procesos enteros.

Esto funciona gracias al principio de localidad: los programas ejecutan instrucciones cercanas, como en los bucles. De ahí nace el conjunto de trabajo, las páginas referenciadas en los últimos ene accesos. Cuando una referencia queda fuera, la MMU dispara un fallo de página y el núcleo ejecuta cuatro acciones: suspende la instrucción en curso, busca la página en memoria secundaria, la carga en un marco libre y reinicia la instrucción. Si faltan marcos libres, una política tipo LRU expulsa víctimas al área de intercambio; si una página traída de swap no se ha modificado al volver a salir, no se reescribe en disco.

## Las seis estructuras de SVR3 y la traducción de direcciones

System V Release 3 coordina la demanda de páginas con seis estructuras: dos estáticas y globales desde el arranque, la tabla d m p y la tabla de intercambio, y cuatro dinámicas.

La primera es la tabla de regiones por proceso. Separa código, datos y pila impidiendo accesos fuera de zona; cada fila guarda la dirección virtual inicial de la región y un puntero físico a la tabla global de regiones.

La segunda es la tabla global de regiones, única en el sistema para compartir memoria entre procesos. Cada región se divide en páginas uniformes y guarda su tabla de páginas, un contador de referencias y, si procede, un puntero al nodo i del ejecutable.

La tercera son las tablas de páginas, una por región. Cada entrada tiene siete campos y aquí va una trampa fija de examen: el hardware MMU solo modifica dos bits, modificada al escribir y referenciada al acceder. Los otros cinco los gestiona el núcleo: dirección física inicial del marco; edad, que mide cuánto tiempo lleva la página en el conjunto de trabajo; copiar al escribir, activado en fork sobre regiones privadas; permisos de protección; y el bit válida, que indica si es legal y residente. Ojo a la trampa: un bit válida a cero no implica acceso ilegal, puede ser una página legal aún sin marco asignado.

Para traducir una dirección virtual con páginas de tamaño ese pe, restamos la dirección virtual inicial de la región obteniendo el desplazamiento relativo. Al dividirlo entre ese pe, el cociente es el índice i en la tabla de páginas y el resto es el desplazamiento interno; sumando ese resto a la dirección física inicial de la fila i obtenemos la dirección física real. En el ejemplo del libro, con 2 megabytes de RAM y páginas de 1 kilobyte hay 2048 marcos, es decir, 11 bits de marco y 10 de desplazamiento. Si la pila empieza en 65536 y accedemos a 68432, el desplazamiento relativo es 2896; dividido entre 1024 da índice 2 y resto 848. Si la fila 2 apunta al marco 986, multiplicamos 986 por 1024 y sumamos 848, resultando la dirección física 1010512.

La cuarta es la tabla de descriptores de bloques de disco, o d b d, emparejada fila a fila con cada tabla de páginas porque la MMU impone formato rígido a esta última. Quienes comparten región comparten ambas tablas. Cada fila indica dispositivo, número de bloque en swap o bloque lógico en ejecutable, y el campo tipo con cuatro valores de examen: disco en swap; fichero en un ejecutable; D Z, demanda de ceros, para rellenar de ceros datos no inicializados; y D F, demanda de relleno, para leer desde el ejecutable en el primer acceso tras exec.

La quinta es la tabla de datos de marcos de página, llamada d m p, pfdata o pfdat en el código. Única y con una fila por cada marco físico jota, evita recorrer todas las tablas de páginas buscando marcos libres o bloques residentes, y resulta clave tras exec. Guarda el estado de la página, si está en swap o ejecutable, leyéndose ahora o reasignable; un contador de referencias con cuántas tablas de páginas apuntan al marco; dispositivo lógico y bloque; y punteros para dos estructuras: la lista de marcos libres LRU como caché software, donde un fallo puede rescatar una página sin leer disco, y las colas hash por dispositivo y bloque.

La sexta es la tabla de intercambio: una por dispositivo swap, con un contador por bloque donde cero indica libre.

## La llamada fork con copia al escribir y la llamada exec

Veamos cómo actúan estas tablas en fork y exec. Frente al viejo swapping que copiaba todo el proceso, fork en System V Release 3 distingue regiones compartidas y privadas.

En las regiones compartidas, como el código, padre e hijo comparten la misma entrada en la tabla global de regiones y la misma tabla de páginas. Solo sube el contador de referencias en la tabla de regiones, por ejemplo de 1 a 2. ¡Trampa de examen! El contador d m p de esas páginas sigue en 1, porque solo una tabla de páginas apunta a cada marco.

En las regiones privadas, datos y pila, el núcleo asigna al hijo una nueva entrada de región y copia la tabla de páginas del padre. Para cada entrada válida incrementa el contador en d m p, de 1 a 2 porque ahora dos tablas distintas señalan al mismo marco, e incrementa también la tabla de intercambio si existe copia en swap. Finalmente activa copiar al escribir en padre e hijo. Ambos comparten los marcos en solo lectura hasta que alguien intenta escribir: entonces salta un fallo de protección y se copia únicamente esa página.

En exec, como el ejecutable puede exceder la RAM, el núcleo no preasigna marcos: crea tablas de páginas y d b d marcadas como D F o D Z, cargando páginas bajo demanda. Esta técnica tiene dos inconvenientes de examen: provoca un fallo de página en la primera lectura de cada página del ejecutable, y el ladrón de páginas puede expulsar páginas antes de acabar exec generando dos intercambios extra. Para acelerar la carga, exec adjunta al nodo i del ejecutable la lista completa de sus bloques físicos y guarda el bloque lógico desde cero en la tabla d b d, evitando recorrer punteros indirectos en cada fallo.

## El ladrón de páginas y la expulsión al área de intercambio

El ladrón de páginas es un proceso del núcleo creado al arrancar para expulsar a swap páginas que salieron del conjunto de trabajo. Cuando el hardware deja apagado el bit referenciada de una página residente, el núcleo incrementa su edad; si iguala o supera el umbral, es candidata. El núcleo vigila un mínimo y un máximo de marcos libres ajustables: al bajar del mínimo despierta al ladrón, que trabaja hasta alcanzar el máximo.

Al revisar si la candidata tiene copia en swap, se dan tres casos esenciales. Primero, sin copia en swap: la añade a una lista de transferencia por lotes, por ejemplo 64 páginas incluso de procesos distintos sin requerir contigüidad, y las escribe juntas en disco. Segundo, con copia en swap y bit modificada a cero: no escribe en disco porque la copia sigue idéntica; limpia el bit válida, decrementa d m p y manda el marco a la lista libre. Tercero, con copia en swap y bit modificada a uno: planifica la transferencia a otra posición distinta de swap y decrementa el contador antiguo en la tabla de intercambio, liberando ese hueco si llega a cero.

Al preparar y escribir el lote en disco, el orden correcto es crucial: primero limpia el bit válida; segundo, asigna espacio en swap, guarda la dirección en d b d e incrementa el contador de la tabla de intercambio; tercero, escribe el lote a disco; y cuarto, al completarse la operación de entrada y salida, decrementa el contador en d m p. ¡Ojo! Solo si llega a cero añade el marco al final de la lista libre; si sigue mayor que cero por compartirlo tras fork, queda escrito en swap sin liberar aún el marco. Recuerda que un marco en la lista libre conserva sus datos hasta reasignarse, salvo si ya entró en la cola de transferencia pendiente.

## Fallos de página, cambio de modo y el área U

Ante una excepción de fallo de página en la MMU, recuerda la gran excepción de examen: a diferencia de otras interrupciones, los manipuladores de fallos de página sí pueden dormir esperando al disco, siempre en el contexto del proceso culpable.

El manipulador de fallos de validez atiende accesos con bit válida a cero. Localiza región, fila de tabla de páginas y d b d, y bloquea la región. Si la dirección queda fuera del espacio virtual, envía la señal SIGSEGV, violación de segmento, que finaliza al proceso. Si es legal, resuelve cinco estados: en swap, revisando primero la lista libre y si no asignando marco, enlazando d m p en hash, leyendo y durmiendo; en la lista libre o cargándose por otro proceso, enlazando el marco, subiendo d m p y sacándolo de la lista libre o durmiendo por región bloqueada; en fichero ejecutable, usando el bloque lógico de d b d y la lista del nodo i; marcada D Z, asignando marco y rellenando de ceros; o marcada D F, cargando desde el ejecutable vía nodo i. Al cerrar activa válida, limpia modificada, pone edad a cero, recalcula prioridad para no regalar ventaja por dormir en núcleo y desbloquea la región.

El manipulador de fallos de protección actúa con bit válida a uno. Localiza región, tabla de páginas, d b d y d m p, y bloquea la región. Si fallan los permisos, como escribir en código, envía SIGBUS según System V Release 3, desbloquea y sale. Grábate esta pareja: dirección ilegal en validez da SIGSEGV; permiso prohibido en protección da SIGBUS. Si el fallo es por copiar al escribir, primero comprueba si la página sigue válida tras el bloqueo por si el ladrón la expulsó mientras dormía; si ya es inválida retorna para atender antes el fallo de validez. Si sigue válida y el contador d m p supera uno, asigna nuevo marco, copia la página, actualiza la tabla y decrementa el d m p viejo. Si d m p vale uno, reutiliza el mismo marco, apaga copiar al escribir y disocia la copia en swap decrementando su contador. Al final activa protección y modificada, apaga copiar al escribir, recalcula prioridad y desbloquea la región.

Por último, en máquinas con registros triples de memoria, cada registro guarda dirección física de tabla de páginas, dirección virtual inicial y control. Con registros separados para usuario y núcleo, cuyo código y datos son fijos y compartidos, el cambio de modo simplemente permite o prohíbe usar los registros triples del núcleo, sin que un proceso pueda acceder jamás al espacio de otro. En cuanto al área U, la variable u tiene una dirección virtual fija asignada al compilar: los dos primeros registros triples del núcleo apuntan siempre a su código y datos, mientras el tercero apunta al área U del proceso activo y se actualiza en cada cambio de contexto.

## Resumen flash

Cerramos con cuatro ideas clave. Primera: la demanda de páginas mejora el arranque, la multiprogramación y el coste de entrada y salida frente al intercambio gracias al principio de localidad y al conjunto de trabajo. Segunda: System V Release 3 combina regiones por proceso, tabla global de regiones, tablas de páginas donde la MMU solo modifica modificada y referenciada, tablas d b d con tipos disco, fichero, D Z y D F, la tabla d m p con caché LRU y colas hash, y la tabla de intercambio. Tercera: fork comparte código dejando d m p en uno y duplica tablas privadas con copiar al escribir subiendo d m p y swap, mientras exec difiere la carga usando la lista del nodo i. Cuarta: el ladrón de páginas actúa entre mínimo y máximo evitando escribir páginas limpias ya en swap, los manipuladores de fallos sí pueden dormir distinguiendo SIGSEGV de SIGBUS, y cada cambio de contexto actualiza el tercer registro triple hacia el área U activa.

## Mini-quiz de repaso

Comprobemos tu dominio con cuatro preguntas rápidas.

Primera: en una tabla de páginas, ¿qué dos bits manipula la MMU y qué indica que válida sea cero? Piénsalo unos segundos... ... Exacto: solo modificada y referenciada los toca el hardware; los demás son del núcleo. Y válida a cero no implica ilegalidad, sino página no residente.

Segunda: en fork, ¿por qué en código compartido d m p sigue en uno mientras en datos privados sube a dos? Un instante para pensarlo... ... Muy bien: el código compartido usa la misma tabla de páginas y solo sube la tabla global de regiones; los datos privados duplican tabla de páginas apuntando al mismo marco, subiendo d m p y activando copiar al escribir en ambos.

Tercera: si una candidata del ladrón de páginas tiene copia en swap y bit modificada a cero, ¿escribe en disco? Piénsalo... ... Correcto: no escribe en disco porque la copia ya es idéntica; limpia válida, baja d m p y pasa el marco a la lista libre.

Cuarta: ¿puede dormir un manipulador de fallos de página y qué señal recibe quien intenta escribir en su región de código en System V Release 3? Unos segundos... ... Justo así: sí puede dormir esperando disco en el contexto del proceso, y escribir en código lanza SIGBUS por fallo de protección, mientras una dirección ilegal en validez lanza SIGSEGV.

Con esto dominas el Tema 7. Repasa las seis tablas y nos escuchamos en el próximo episodio sobre sistemas de archivos. ¡Mucho ánimo!
