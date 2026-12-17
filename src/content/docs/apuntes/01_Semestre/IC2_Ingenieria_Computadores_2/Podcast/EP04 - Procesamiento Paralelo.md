---
title: EP04 - Procesamiento Paralelo
editUrl: false
tags:
  - uned
  - informatica
  - ic2
  - podcast
---

# Episodio 4. Procesamiento Paralelo

Hola, bienvenido al cuarto y último episodio de Ingeniería de Computadores Dos. Ya dominas los cronogramas segmentados, la predicción de saltos y los procesadores vectoriales y VLIW. Hoy cerramos la asignatura con el Tema 4, Procesamiento Paralelo.

Quédate con este dato clave: en los 14 exámenes oficiales de la UNED entre 2022 y 2026, el Problema 3, que vale 3 puntos sobre 10, ha sido siempre del Tema 4. En todas las convocatorias. O bien te piden identificar redes estáticas y enrutar en hipercubos, o bien te ponen una red multietapa de 8 por 8, Omega, Baseline o Mariposa, además de preguntas teóricas como maestro y esclavo o Omega frente a Crossbar. Aunque puedes llevar el libro oficial anotado a mano, en 2 horas no da tiempo a aprender nada de cero. Vamos a dejarlo clavado para asegurar esos 3 puntos.

## Mapa del episodio

Recorreremos cinco bloques. Primero veremos la clasificación lógica y física de las plataformas paralelas. Segundo, las redes estáticas, la Tabla cuatro punto uno y el encaminamiento en hipercubos. Tercero, las redes dinámicas y las tres multietapa del examen: Omega, Baseline y Mariposa. Cuarto, la coherencia de caché, los clústeres tipo Beowulf, la Ley de Amdahl y los costes de comunicación. Cerraremos con un resumen flash y un mini quiz hablado.

## Clasificación de plataformas de computación paralela

Según la definición clásica de Enslow de 1977, un multiprocesador tiene dos o más procesadores con memoria común compartida y entrada y salida compartidas bajo un único sistema operativo. Clasificamos estas máquinas según su organización lógica y su organización física.

En organización lógica, según la estructura de control, tenemos dos paradigmas. El primero es maestro y esclavo, preguntado en septiembre de 2025: un maestro divide el problema, reparte tareas entre esclavos y recoge resultados, comunicándose solo maestro con esclavos. Puede usar balanceo estático o dinámico, este último ideal si hay más tareas que procesadores o tiempos variables. Sus ventajas son sencillez conceptual, control centralizado y fácil tolerancia a fallos de esclavos; su desventaja es que el maestro forma un cuello de botella al crecer los procesadores, aliviado con jerarquías de maestros. El segundo paradigma es SPMD, programa único y datos múltiples: todos ejecutan el mismo código sobre distintas particiones de datos, con comunicación directa entre esclavos y sincronización global periódica. Su punto débil es que si cae un único procesador detiene a todos en la sincronización.

Según el modelo de comunicación lógica distinguimos espacio de direcciones compartido frente a paso de mensajes. En memoria compartida importan la latencia de red y el ancho de banda, y limita la contención por saturación. En paso de mensajes, como PVM o MPI, intervienen emisor, receptor, canal y mensaje, con cuatro operaciones: envío, recepción, identificación y número de participantes. Recuerda esta asimetría: emular paso de mensajes sobre memoria compartida es fácil, pero lo inverso es muy costoso.

En organización física, dentro de memoria compartida hay cuatro arquitecturas. UMA comparte un bus común con cachés locales: el tiempo de acceso es uniforme, requiere coherencia y escala mal, máximo 16 a 32 procesadores. NUMA distribuye físicamente la memoria en un espacio global, siendo el acceso local mucho más rápido que el remoto y sin exigir coherencia hardware. ccNUMA añade coherencia hardware con una única copia maestra en memoria principal, mediante vigilancia o directorios. COMA carece de memoria principal local: toda la memoria actúa como caché global y los datos migran y se replican solos, haciendo la coherencia muy compleja al no existir copia fija segura. En frente están los multicomputadores de memoria distribuida: máquinas MIMD con memoria privada por nodo y paso de mensajes, divididas en procesadores masivamente paralelos integrados y clústeres conectados por red local.

## Redes de interconexión estáticas e hipercubos

Las redes estáticas o directas fijan sus enlaces punto a punto al construir la máquina. Cuidado con una trampa clásica de junio de 2026: la clasificación oficial del libro en cuatro grupos. En unidimensionales solo están el array lineal y el anillo simple. En bidimensionales el libro mete siete: anillo cordal, malla abierta, red sistólica que añade una diagonal por celda, malla cerrada o toro, completamente conectada, estrella y árbol binario. En junio de 2026 preguntaron cuál no es bidimensional entre malla, anillo, red sistólica y estrella; la respuesta es anillo, porque es unidimensional, mientras la estrella sí es bidimensional para el libro. El tercer grupo es la malla tridimensional y el cuarto los hipercubos y redes k aria d cubo. Recuerda que la estrella tiene cuello de botella y punto único de fallo en el centro, y el árbol binario se satura en la raíz, algo que mitiga el árbol grueso o Fat Tree ensanchando enlaces hacia la raíz.

Para identificar redes en la Tabla cuatro punto uno maneja cuatro parámetros: diámetro D, máxima distancia mínima en enlaces entre dos nodos; conectividad de arco, mínimo de enlaces a cortar para dividir la red en dos trozos; ancho de bisección B, mínimo de enlaces a cortar para partirla en dos mitades iguales; y coste C, total de enlaces. Memoriza estas pistas rápidas. Si ves conectividad 1, diámetro 2 y coste mayor que 2, es una estrella de p igual a C más 1 nodos, como en septiembre de 2023 con coste 13 que daba 14 nodos. Si ves diámetro 1, conectividad p menos 1 y coste p por p menos 1 partido por 2, es completamente conectada: coste 28 da 8 nodos. En anillo, el diámetro es parte entera de p medios, conectividad y bisección valen 2, y coste es p. En malla abierta, diámetro es 2 por raíz de p menos 1, conectividad 2, bisección raíz de p y coste 2 por p menos raíz de p. Al cerrarla en toro, el diámetro baja a 2 por parte entera de raíz de p medios, conectividad sube a 4, bisección se duplica a 2 raíz de p y coste pasa a 2 p.

En una red k aria d cubo hay dimensión d, radio k nodos por dimensión y p igual a k elevado a d nodos. El hipercubo es el caso binario con p igual a 2 elevado a d nodos, conectados si y solo si sus etiquetas de d bits difieren en exactamente 1 bit. Su grado, diámetro y conectividad valen d, su bisección es p medios y su coste es p por d partido por 2. Ojo al isomorfismo de junio de 2025: para 16 nodos, el hipercubo 4D y el toro de 4 por 4 comparten diámetro 4, conectividad 4, bisección 8 y coste 32. Para hallar el camino mínimo de A a B en un hipercubo, calcula la XOR R igual a A XOR B; sus unos marcan la distancia de Hamming. Luego recorre los unos de R de derecha a izquierda, del bit menos significativo al más significativo, invirtiendo cada bit. Por ejemplo, de cero uno cero uno a uno uno cero cero la XOR es uno cero cero uno, distancia 2: invirtiendo el bit cero pasamos a cero uno cero cero, e invirtiendo el bit tres llegamos a uno uno cero cero.

## Redes dinámicas y las tres multietapa del examen

Las redes dinámicas reconfiguran conexiones en ejecución mediante conmutadores. El bus comparte un medio único con arbitraje fijo, FIFO, turno rotatorio o menos recientemente usado, barato pero que satura bruscamente. El crossbar es una matriz p por q no bloqueante y de latencia constante, pero con coste cuadrático orden de p al cuadrado: 64 entradas exigen 4096 cruces.

Las redes multietapa logran el equilibrio con g etapas de conmutadores binarios de 2 por 2 y g más una etapas de cableado fijo. Sus conmutadores tienen cuatro modos: directo, cruzado, difusión superior y difusión inferior, sin juntar jamás dos entradas en una salida. Para p igual a 2 elevado a m nodos, Omega, Baseline y Mariposa tienen logaritmo en base 2 de p etapas y p medios conmutadores por etapa, sumando p medios por logaritmo en base 2 de p conmutadores. Para 64 procesadores son 6 etapas por 32 conmutadores, es decir, 192 frente a los 4096 del crossbar. Su desventaja común frente al crossbar, preguntada en septiembre de 2025, es que son redes bloqueantes.

Repasemos las tres redes de 8 por 8, cada una con tres etapas de cuatro conmutadores numerados del cero al tres. La red Omega usa barajamiento perfecto en sus tres etapas previas: rotación circular de un bit a la izquierda de la dirección de 3 bits, siendo directa la salida final. Se enruta mirando solo la etiqueta destino B de izquierda a derecha: cero sale por arriba y uno por abajo. El número de cruces de una ruta equivale a los unos en la XOR entre origen y destino.

La red Baseline se construye recursivamente por bloques. La etapa cero es directa. La etapa uno aplica barajamiento perfecto inverso rotando los 3 bits a la derecha: manda puertos pares al subbloque superior e impares al inferior. La etapa dos rota a la derecha los 2 bits bajos dentro de cada mitad de cuatro puertos, cruzando solo cero cero uno con cero uno cero arriba, y uno cero uno con uno uno cero abajo. Se enruta igual que Omega, con los bits de B de izquierda a derecha: cero arriba, uno abajo.

La red Butterfly o Mariposa es la gran trampa. Su etapa cero es directa; entre etapa cero y uno cruza conmutadores cero con uno y dos con tres; entre etapa uno y dos cruza cero con dos y uno con tres, siguiendo la regla j con j XOR 2 elevado a i. Y cuidado: NO enruta directamente con B. Tienes que calcular la XOR entre el conmutador origen y el conmutador destino, los 2 bits altos en 8 por 8, y leer esa XOR de derecha a izquierda: cero toma el enlace recto al mismo conmutador y uno toma el enlace cruzado, usando el bit bajo de B solo para la salida final. Comprueba siempre en el dibujo qué modo directo o cruzado necesita cada conmutador.

## Coherencia de caché, clústeres y rendimiento paralelo

La coherencia de caché garantiza que toda lectura devuelva el valor de la última escritura sobre esa dirección desde cualquier procesador. Sus tres causas de incoherencia son modificar datos compartidos, tanto en escritura directa como en post escritura; migrar procesos con datos sucios en caché antigua; y las operaciones de DMA que alteran memoria sin actualizar cachés. Se resuelve mediante invalidación, la más común, o actualización, que genera más tráfico. El protocolo por invalidación usa tres estados: inválido, compartido y sucio o exclusivo modificado. En hardware se implementa por vigilancia de bus o snoopy, limitada por el ancho de banda del bus, o por directorios con bits de presencia; un directorio centralizado crea cuello de botella y uno distribuido permite operaciones simultáneas.

En memoria distribuida destaca el clúster Beowulf, con nodos dedicados minimalistas sin monitor ni teclado y topología a medida, frente a redes de estaciones con switch central. Recuerda que el switch aísla tráfico dando el cien por cien del ancho de banda a cada pareja, mientras el hub difunde y satura rápido. Los clústeres aportan bajo coste comercial, Linux con MPI o PVM, escalabilidad y tolerancia a fallos, pero tienen mayor latencia y carecen de imagen única de sistema.

En rendimiento paralelo buscamos granularidad gruesa, mucho cómputo frente a comunicación. La aceleración es el tiempo secuencial óptimo partido por el paralelo, pudiendo ser superlineal por efectos de caché. Pero la Ley de Amdahl dicta que con una fracción secuencial f, la aceleración máxima jamás supera la inversa de f. La eficiencia es la aceleración entre M procesadores, y el coste es el tiempo paralelo por M. Al enviar m palabras por l enlaces, en almacenamiento y reenvío distancia l y tamaño m se multiplican; en corte y continuación o wormhole con flits se suman, reduciendo drásticamente la latencia. Y en memoria compartida vigila la falsa compartición: variables independientes que comparten línea de caché y rebotan entre procesadores.

## Resumen flash

Cinco ideas clave para el examen. Primera: maestro y esclavo centraliza el control con buen balanceo dinámico pero cuello de botella, mientras SPMD sincroniza entre esclavos y falla entero si cae un nodo. Segunda: en el libro solo array lineal y anillo son unidimensionales; estrella, árbol binario, malla, toro, sistólica y completa son bidimensionales. Tercera: en un hipercubo de dimensión d hay 2 elevado a d nodos, diámetro y conectividad valen d, bisección es p medios y el camino mínimo invierte bits de la XOR de derecha a izquierda. Cuarta: Omega, Baseline y Mariposa usan p medios por logaritmo en base 2 de p conmutadores, son bloqueantes, y mientras Omega y Baseline enrutan por destino de izquierda a derecha, Mariposa usa la XOR de conmutadores de derecha a izquierda. Quinta: Amdahl acota la aceleración a la inversa de f, y wormhole transforma el producto de distancia y longitud en suma.

## Mini-quiz de repaso

Cerramos con cuatro preguntas rápidas en voz alta.

Primera pregunta. Según el libro, cuál no es una red estática bidimensional: malla, anillo, red sistólica o estrella? Tómate unos segundos para pensarlo... ... Exacto, el anillo, porque junto al array lineal es unidimensional, mientras estrella y red sistólica están en el grupo bidimensional.

Segunda pregunta. Qué red estática tiene conectividad de arco 1, diámetro 2 y coste 13, y cuántos nodos tiene? Piénsalo un momento... ... Muy bien, una estrella de 14 nodos, uno central y trece periféricos, pues el número de nodos es el coste más uno.

Tercera pregunta. Cuántos conmutadores necesita una red Omega de 64 procesadores frente a un crossbar y cuál es su desventaja común? Tómate un instante para calcular... ... Eso es, 6 etapas por 32 conmutadores dan 192 conmutadores de 2 por 2 frente a 4096 del crossbar, y su desventaja es que la red Omega es bloqueante.

Cuarta pregunta. Cómo cambia el encaminamiento en Butterfly de 8 por 8 frente a Omega o Baseline? Piénsalo unos segundos... ... Perfecto, Omega y Baseline miran el destino de izquierda a derecha, mientras Butterfly hace la XOR entre conmutador origen y destino y la lee de derecha a izquierda para elegir enlace recto o cruzado, usando el bit final del destino para la puerta de salida.

Repasa un par de trazas de 8 por 8 en papel, anota tus márgenes del libro y ve a por esos 3 puntos del Problema 3. Mucho ánimo y a por todas.
