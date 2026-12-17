---
title: EP03 - Procesadores VLIW y Procesadores Vectoriales
editUrl: false
tags:
  - uned
  - informatica
  - ic2
  - podcast
---

# Episodio 3. Procesadores VLIW y Procesadores Vectoriales

Hola, ¿qué tal? Ponte los auriculares y vamos a por el tercer episodio de Ingeniería de Computadores Dos. Este tema es clave en la UNED: entre 2022 y 2026 protagoniza el segundo problema en septiembre y se alterna con predicción de saltos en febrero. Son 4 puntos sobre 10 en un examen de 120 minutos con libro oficial anotado a mano y calculadora no programable, donde el tiempo vuela si no dominas la mecánica.

En episodios previos vimos cauces segmentados y superescalares, que resuelven dependencias en ejecución con hardware costoso. Hoy exploramos dos caminos radicalmente distintos para lograr alto rendimiento sin complicar tanto el silicio: pasar la planificación al compilador con los procesadores VLIW y EPIC, o explotar el paralelismo de datos mediante procesadores vectoriales.

## Mapa del episodio

Recorreremos seis bloques. Primero compararemos VLIW frente a los superescalares y veremos la regla de oro de las latencias. Segundo, compactaremos bucles con desenrollamiento y segmentación software, viendo las métricas fijas y la trampa de las unidades de memoria. Tercero, repasaremos trazas, predicados, centinelas y EPIC. Cuarto, entraremos en la arquitectura vectorial, carriles y registros especiales. Quinto, calcularemos tiempos con convoyes, encadenamiento y solapamiento. Y sexto, resolveremos bancos entrelazados, temporización asíncrona y conflictos de stride. Terminaremos con un resumen flash y un mini quiz.

## Arquitectura VLIW frente a superescalares y planificación estática

Empecemos por VLIW, Very Long Instruction Word. Imagina una banda de jazz improvisando frente a un equipo de natación sincronizada con coreografía ensayada meses antes. El superescalar es la banda de jazz: lee instrucciones secuenciales y un hardware complejo con estaciones de reserva, banco de reordenamiento y renombramiento decide sobre la marcha qué se ejecuta en paralelo, consumiendo muchos transistores y energía.

El procesador VLIW apuesta por la coreografía estática del compilador. Emite una única instrucción larga por ciclo, de 256 a 512 bits, como el Multiflow Trace 7 con 7 operaciones de 32 bits más 32 de utilidad. Cada slot ocupa una posición fija según su tipo y conecta directo a múltiples unidades funcionales segmentadas, simplificando el cableado y eliminando la lógica dinámica de riesgos.

Pero VLIW arrastra tres pegas serias. Primero, ante un fallo de caché, las cachés bloqueantes detienen todas las unidades funcionales a la vez para mantener el sincronismo. Segundo, la compatibilidad binaria es nula porque el código depende del número exacto de unidades y sus latencias. Tercero, la densidad de código es baja: los slots vacíos se llenan con operaciones NOP, inflando la caché de instrucciones y el bus.

Para planificar, el compilador genera código intermedio con infinitos registros simbólicos eliminando riesgos WAR y WAW, divide el código en bloques básicos de unas 5 o 6 instrucciones sin saltos internos, y construye el diagrama de flujo de control y el grafo de flujo de datos con dependencias RAW ponderadas por latencia.

Apunta la regla de oro VLIW: si una operación en la fila k tiene latencia L ciclos, cualquier dependiente RAW no puede ir antes de la fila k más L. En el libro, cargas y almacenamientos tardan 2 ciclos; suma y multiplicación flotante, 3; enteros y saltos, 1. Aviso de examen: verifica si hay hueco de retardo de un ciclo tras el salto, donde esa instrucción se ejecuta siempre, o si es sin hueco de retardo, e incluso latencia 2 en saltos como en septiembre de 2026.

## Técnicas de optimización en VLIW: desenrollamiento y segmentación software

Un bucle corto de cinco instrucciones, con carga, multiplicación flotante, almacenamiento, resta de 8 en R1 y salto condicional, deja casi vacíos los cuatro slots VLIW y tarda 6 ciclos por elemento: carga en ciclo 1, multiplicación en 3 y almacenamiento en 6. Si adelantamos la resta de R1 al ciclo 5 antes de guardar en el 6, debemos cambiar el desplazamiento del almacenamiento de 0 a 8 para apuntar bien.

La primera mejora es el desenrollamiento de bucles o loop unrolling: replicar el cuerpo k veces con registros distintos y actualizar el puntero cada k iteraciones. Así reducimos saltos, eliminamos control redundante y creamos un bloque grande para llenar más slots.

Aquí hay una trampa clásica por riesgo WAR: si desenrollas 4 veces datos de 8 bytes y adelantas la resta de 32 sobre R1 antes de guardar, debes sumar 32 a los desplazamientos de los almacenamientos que queden después de esa resta. En septiembre de 2024, con 4 slots de 4 bytes, es decir 16 bytes por instrucción, 1 unidad de carga y almacenamiento, 2 de coma flotante y 1 de entero y salto sin hueco de retardo, 4 réplicas empaquetan 14 operaciones útiles en 9 ciclos. Para 800 elementos son 200 iteraciones y 1800 ciclos. Con 5 réplicas saturas la unidad de memoria en 10 ciclos para 5 elementos, logrando 2 ciclos por elemento y 1600 ciclos totales.

La segunda técnica es la segmentación software o planificación policíclica, que intercala operaciones de iteraciones distintas evitando dependencias RAW dentro del cuerpo estable. Tiene tres partes: prólogo para arrancar, núcleo o patrón repetible, y epílogo para drenar. El truco visual consiste en poner cada iteración en una columna desplazada una fila hacia abajo respecto a la anterior, respetando las latencias verticales, hasta hallar la primera fila horizontal llena con una operación de cada tipo: arriba queda el prólogo, esa fila más el salto es el núcleo, y abajo el epílogo.

Ojo a la gran trampa de septiembre de 2024: cuenta las unidades de memoria. El libro usa 2 unidades de carga y almacenamiento, permitiendo juntar carga y almacenamiento en un núcleo de 1 ciclo y sumando 805 ciclos para 800 elementos. Con solo 1 unidad de memoria, es imposible poner carga y almacenamiento en la misma fila VLIW: el núcleo mínimo dura 2 ciclos, rondando 1600 ciclos para 800 elementos. Comprueba también si coma flotante admite enteros y si el salto evalúa R1 tras restar.

Repasa las tres métricas fijas VLIW: OPC son las operaciones útiles entre los ciclos ejecutados; tamaño en memoria es instrucciones VLIW por slots por bytes por slot; y porcentaje desaprovechado es uno menos operaciones útiles entre slots totales, por cien. Con 14 operaciones en 9 instrucciones de 4 slots de 4 bytes, salen OPC 1,56, tamaño 144 bytes y 61,1 por ciento desaprovechado.

## Planificación global, predicados, especulación y el salto a EPIC

Para ir más allá de un bloque básico existe la planificación de trazas o trace scheduling, que actúa sobre secuencias con múltiples entradas y múltiples salidas, frente al superbloque de una sola entrada. Primero selecciona el camino acíclico más probable en el diagrama ponderado; luego lo compacta moviendo operaciones por encima de saltos o uniones. Si mover un bloque B1 hacia arriba altera la ruta secundaria, añade código de compensación en la rama menos probable, aunque renombrar un registro evita pisar valores y ahorra compensaciones.

Ante saltos impredecibles están las operaciones con predicado o conversión if. Convierten dependencias de control en dependencias RAW sobre registros predicado de un bit, como P1 y P2, uniendo un condicional en un solo bloque básico. Instrucciones como pred clear o pred eq ponen P1 a 1 y P2 a 0 según la condición. Las operaciones etiquetadas atraviesan las unidades normalmente, pero solo escriben en registro o memoria si su predicado vale 1; si vale 0 se anulan como NOP. En examen recuerda cuándo compensa: cuando el salto es difícil de predecir y ambas ramas tienen tamaño y probabilidad equilibrados; si una es enorme y rara, se desperdician demasiados recursos.

Si una operación especulativa adelantada sobre un salto falla, como un fallo de página indebido, se protege con un búfer temporal tipo banco de reordenamiento y centinelas. El compilador marca la operación especulativa y deja un centinela en su sitio original; los resultados o excepciones quedan en el búfer y solo se consolidan si el flujo pasa por el centinela sin fallo previo.

Finalmente, EPIC, Explicitly Parallel Instruction Computing en Itanium o IA 64, supera a VLIW: el compilador sigue agrupando instrucciones independientes explícitamente, pero el hardware asigna unidades funcionales y controla emisión y dependencias, recuperando compatibilidad binaria y reduciendo NOPs.

## Procesadores vectoriales: arquitectura, carriles y registros especiales

Cambiemos a los procesadores vectoriales registro a registro, como Cray 1 o NEC SX, basados en paralelismo de datos SIMD sobre un banco de registros vectoriales, V0, V1 y siguientes. En lugar de repetir un bucle escalar 64 veces para pintar una valla de 64 tablas, una sola instrucción vectorial ordena pintar las 64 seguidas. Rinden tanto por tres causas: el elemento i es independiente del i menos 1 evitando riesgos RAW internos y habilitando cauces profundos; una instrucción reemplaza todo un bucle reduciendo accesos a caché y saltos; y los accesos regulares aprovechan la memoria entrelazada.

Para multiplicar el ritmo sin saturar puertos del banco se usan carriles o lanes. Replicar una unidad funcional k veces reparte los elementos cíclicamente, tocando al carril 0 los índices 0, k, 2k, dividiendo el tiempo entre k.

No confundas vectorial con matricial o array, como Illiac 4 o Connection Machine 2. Ambos son SIMD, pero el vectorial procesa uno o k elementos por ciclo segmentados en el tiempo, mientras que el matricial despliega n elementos de proceso con memoria local que operan simultáneamente sobre n datos en el mismo ciclo.

Sobre registros especiales: cada máquina tiene una longitud máxima MVL, por ejemplo 64, y el registro VLR fija la longitud actual entre 1 y MVL. Si n supera MVL se aplica seccionamiento o strip mining mediante un bucle escalar en bloques de MVL más el resto n módulo MVL. Para condicionales dentro de bucles existe la máscara vectorial VM o VMR de MVL bits: solo actualiza elementos con máscara a 1, aunque los enmascarados siguen consumiendo ciclo y pueden causar excepciones si solo se inhibe la escritura. En el repertorio verás vector con vector como ADDV y MULTV, escalar con vector como ADDSV y DIVSV, y cargas o almacenamientos contiguos LV y SV, o con stride en registro mediante LVWS y SVWS.

## Rendimiento vectorial: convoyes, encadenamiento y solapamiento

Con n menor o igual que MVL, el tiempo de una instrucción vectorial es T ene igual a T arranque más n por T elemento, y su velocidad erre ene en FLOP por ciclo es las operaciones por elemento por n entre T ene. Si hay seccionamiento, la fórmula completa suma la sobrecarga escalar inicial T base, más el techo de n entre MVL multiplicado por la suma de T bucle, nula si se solapa con la unidad vectorial, y T arranque, más n por T elemento. El rendimiento asintótico erre infinito es el límite al infinito de las operaciones por iteración por n entre T ene.

Las instrucciones se agrupan en convoyes o paquetes que pueden emitirse juntos sin riesgos estructurales ni dependencias RAW, salvo encadenamiento. Veamos los tres casos sobre el examen de junio de 2026: VLR igual a 48, 1 unidad de memoria de 12 ciclos, 2 multiplicadores de 5 y 1 divisor de 9, cargando V1, V2 y V3, multiplicando V1 por V2, luego por V3, dividiendo por el escalar F4 y guardando V1.

Sin encadenamiento, solo van juntas instrucciones independientes sin conflicto de unidades. T elemento es el número de convoyes y cada arranque es el máximo de sus instrucciones. Salen 6 convoyes: carga 1 de 12; carga 2 de 12; multiplicación 1 de 5 junto a carga 3 de 12 con máximo 12; multiplicación 2 de 5; división de 9; y almacenamiento de 12. Total: T elemento 6, T arranque 62, y 350 ciclos para 48 elementos.

Con encadenamiento o chaining, permitimos dependencias RAW en el mismo convoy sin conflicto estructural. Baja T elemento, pero ojo a la trampa: no oculta arranques, sino que en una cadena los arranques se suman. Agrupamos en 4 convoyes por la única unidad de memoria: convoy 1, carga 1 de 12; convoy 2, carga 2 más multiplicación 1 dando 12 más 5 igual a 17; convoy 3, carga 3 más multiplicación 2 más división dando 12 más 5 más 9 igual a 26; y convoy 4, almacenamiento de 12. Queda T elemento 4, T arranque 67, y 259 ciclos totales.

Con encadenamiento y solapamiento entre convoyes, la siguiente carga inicia tras los 48 ciclos de emisión de la anterior solapando sus 12 ciclos de arranque. Los cuatro accesos en cascada terminan en el ciclo 204, ahorrando 55 ciclos frente a 259. Según el libro, equivale a T arranque 12 y T elemento 4, o bien T arranque 67 y T elemento efectivo aproximado 2,85. Indica ambos en el examen.

## Memoria vectorial: bancos entrelazados, temporización y conflictos de stride

Terminamos con los bancos de memoria de los exámenes VICTOR de 2025. Tanto carga como almacenamiento tardan el tiempo de acceso T sub a más n por T elemento, pero la carga paga T sub a al inicio hasta llegar el primer dato y el almacenamiento al final, desde que envía el último dato hasta escribirlo en banco.

Con entrelazado cíclico en m bancos de 8 bytes y direccionamiento por bytes, los 3 bits bajos eligen el byte y los siguientes logaritmo en base 2 de m bits eligen el banco como palabra módulo m. Para ocultar T sub a con stride 1, el mínimo de bancos debe cumplir m mayor o igual que T sub a y potencia de 2: si T sub a vale 6 ciclos, necesitas 8 bancos, no 6.

En temporización síncrona se pide un dato a todos los bancos cada T sub a ciclos en ráfaga. En asíncrona, la habitual, se escalonan peticiones en t igual a 0, 1, 2 y siguientes; cada banco responde en T sub a ciclos, entrega en un ciclo y queda ocupado T sub a ciclos antes de aceptar otra petición al mismo banco.

Con separación o stride s palabras, como recorrer por columnas una matriz N por N guardada por filas donde stride es N, los bancos efectivos caen a m efectivos igual a m entre el máximo común divisor de m y s. Si es al menos T sub a, no hay conflictos y tarda T sub a más n. Si es menor, sirve ráfagas de m efectivos elementos cada T sub a ciclos.

En el problema de 2025: 8 bancos, T sub a igual a 6 ciclos, 64 elementos y stride 20. El máximo común divisor de 8 y 20 es 4, dando 2 bancos efectivos, alternando banco 0 y 4. En asíncrono, el elemento 0 va al banco 0 en 0 y acaba en 7; el 1 va al banco 4 en 1 y acaba en 8; el 2 espera al ciclo 6 en el banco 0. Cada pareja avanza 6 ciclos: la pareja final de 62 y 63 da 31 saltos de 6 ciclos, pidiéndose en 186 y 187 y acabando en el ciclo 194. Frente a los 70 ciclos de stride 1, stride 20 logra 70 entre 194, un 36,08 por ciento del ancho de banda, o 33,33 por ciento asintótico de dos sextos. A la inversa, stride 1 es un 277,14 por ciento de stride 20. Escribe ambas cifras en el examen.

## Resumen flash

Cuatro claves finales. Primera, VLIW confía en la planificación estática fila k más L, pero una parada frena todo y carece de compatibilidad binaria, resuelta por EPIC. Segunda, en desenrollamiento ajusta desplazamientos por riesgo WAR tras adelantar la resta del puntero, y en segmentación software verifica las unidades de memoria para saber si el núcleo dura 1 o 2 ciclos. Tercera, usa trazas con compensación, predicados equilibrados de 1 bit y centinelas para especulación. Cuarta, en vectoriales aplica seccionamiento si n supera MVL, suma arranques al encadenar sin solapamiento, y calcula bancos efectivos dividiendo m entre el máximo común divisor de m y el stride sobre m potencia de 2.

## Mini-quiz de repaso

Cuatro preguntas de control. Primera: en VLIW, si una suma flotante de latencia 3 está en la fila 4, ¿en qué fila mínima puede ir un almacenamiento dependiente? Piénsalo unos segundos... ... Exacto, en la fila 7, porque 4 más 3 es 7.

Segunda: en un vectorial con encadenamiento y sin solapamiento, un convoy encadena carga de arranque 12 y multiplicación de arranque 5. ¿El arranque del convoy es 12 o 17? Tómate un momento... ... Muy bien, 17, porque en una cadena los arranques se suman.

Tercera: con 8 bancos y acceso de 6 ciclos, recorres por columnas una matriz de 8 por 8 guardada por filas. ¿Cuántos bancos efectivos visitas? Piénsalo rápido... ... Efectivamente, stride 8 sobre 8 bancos da máximo común divisor 8, es decir 1 único banco efectivo, chocando cada 6 ciclos a un sexto del ritmo ideal.

Cuarta: ¿por qué los predicados empeoran si una rama es grande y rarísima? Dale una vuelta... ... Claro, porque recorre las unidades funcionales consumiendo ciclos aunque luego se anule.

Repasa estos problemas con papel y calculadora, anota las fórmulas en tu libro y a por esos 4 puntos. Nos escuchamos en el episodio 4.
