---
title: EP03 - Espacios Vectoriales y Aplicaciones Lineales
editUrl: false
tags:
  - uned
  - informatica
  - fmi
  - podcast
---

# Episodio 3. Espacios Vectoriales y Aplicaciones Lineales

Bienvenido al tercer episodio de Fundamentos Matemáticos de la Informática. Hoy damos un salto de perspectiva enorme. En el episodio anterior trabajamos con listas de números, rectas, planos y sistemas lineales en el espacio numérico clásico. Pero en informática manejamos polinomios, matrices de datos y funciones. Hoy vas a descubrir que, por debajo, todo eso obedece exactamente a las mismas reglas que ya conoces.

En el examen de la UNED, el segundo ejercicio de desarrollo, que vale entre dos y dos puntos y medio sobre nueve, sale directamente de esta Unidad Didáctica 3. Y como necesitas al menos un tres con seis para sumar el punto de la PEC, dominar este bloque te da medio aprobado. Suele caer un problema de matriz asociada, núcleo e imagen con polinomios o matrices de dos por dos, o bien una diagonalización completa rematada con una potencia alta de una matriz. Así que ponte cómodo y vamos a entenderlo sin memorizar a ciegas.

## Mapa del episodio

Recorreremos cuatro paradas conectadas entre sí. Empezaremos entendiendo qué es un espacio vectorial general y cómo el isomorfismo canónico traduce polinomios y matrices a simples columnas de números. En la segunda parada abordaremos las aplicaciones lineales, la intuición de su núcleo y su imagen, y el teorema de la dimensión como balanza de control. En la tercera veremos cómo encerrar una transformación en una matriz asociada y cómo hacer cambios de base sin equivocar el orden. Por último, cerraremos con la diagonalización de matrices, los autovalores, los autovectores y el truco para calcular potencias altas al instante.

## Espacios vectoriales generales y el puente de las coordenadas

Cuando piensas en un vector, te imaginas una flecha saliendo del origen. Pero en álgebra, un espacio vectorial es cualquier club de objetos donde puedas hacer dos operaciones sin salirte del conjunto: sumar dos elementos entre sí y multiplicarlos por un número real. Si la suma es conmutativa, asociativa, tiene elemento neutro cero y opuestos, y el producto por escalares cumple las reglas lógicas de distributividad, asociatividad y el uno como neutro, tienes un espacio vectorial.

¿Para qué sirve esta abstracción? Porque en los exámenes aparecen cuatro familias estrella: el espacio clásico de ene coordenadas reales, con dimensión ene; los polinomios de grado menor o igual que ene; las matrices de eme filas por ene columnas; y el espacio de las funciones reales.

Aquí salta la primera trampa clásica de examen. ¿Cuál es la dimensión del espacio de polinomios de grado menor o igual que dos? Mucha gente responde dos por inercia, mirando el grado. Error fatal. Un polinomio de grado hasta dos tiene tres piezas independientes: el término independiente, el término en equis y el término en equis al cuadrado. Su base canónica es uno, equis y equis al cuadrado. Por tanto, los polinomios de grado hasta ene tienen dimensión ene más uno. En cambio, el conjunto de todos los polinomios sin límite de grado tiene dimensión infinita, igual que el espacio de funciones. Para las matrices de tamaño eme por ene, cada casilla aporta un grado de libertad, así que su dimensión es eme por ene; por ejemplo, las matrices cuadradas de orden dos tienen dimensión cuatro.

Ahora llega la idea que te ahorrará muchísimo trabajo: el isomorfismo canónico. Un isomorfismo es una aplicación lineal biyectiva, es decir, un diccionario perfecto entre dos espacios. Si un espacio tiene dimensión finita ene y fijamos una base, cada vector queda identificado de forma única por sus ene coordenadas en esa base. En cuanto traduces un polinomio de grado dos a una columna de tres números, o una matriz de dos por dos a una columna de cuatro, cualquier problema de independencia lineal, bases o subespacios se resuelve exactamente igual que en el espacio de coordenadas tradicional. Traduces a columnas, aplicas Gauss como ya sabes y luego devuelves el resultado a su formato original.

## Aplicaciones lineales, núcleo e imagen

Una aplicación lineal conecta un espacio de salida con otro de llegada conservando las combinaciones lineales. Da igual sumar y escalar vectores antes de transformar que hacerlo después sobre sus imágenes. Geométricamente, una aplicación lineal nunca dobla ni curva el espacio: puede rotar, estirar, proyectar o reflejar, pero deja las rectas rectas y mantiene el origen fijo.

Esa propiedad te da un detector instantáneo de trampas: toda aplicación lineal lleva obligatoriamente el vector cero de salida al vector cero de llegada. Si te piden comprobar si una aplicación es lineal y al meter el cero no sale el cero, queda descartada en el acto.

Toda aplicación lineal se entiende por completo mediante dos subespacios. El primero es el núcleo, que vive en el espacio de salida y funciona como una trituradora: reúne todos los vectores del dominio cuya imagen es el vector cero. Si el único vector que acaba en cero es el propio cero, la máquina no fusiona entradas distintas y conserva toda la información. Por eso, la aplicación es inyectiva si y solo si su núcleo contiene únicamente al vector cero.

El segundo subespacio es la imagen, que vive en el espacio de llegada y representa todo el territorio que logras alcanzar. Si tomas un sistema generador del dominio y transformas sus vectores, obtienes un generador de la imagen. Y la aplicación es suprayectiva si y solo si su imagen llena por completo el espacio de llegada.

Ambos subespacios están unidos por una ley de conservación infalible: el teorema de la dimensión. Imagina que el espacio de partida te da un presupuesto fijo de dimensiones. Al cruzar la aplicación, cada dimensión o bien se aplasta en el núcleo o bien sobrevive en la imagen. Por eso, la dimensión del núcleo más la dimensión de la imagen siempre suman exactamente la dimensión del espacio de salida. En el examen úsalo siempre para comprobar tus cuentas: si sales de dimensión cuatro y te da un núcleo de dimensión uno y una imagen de dimensión dos, hay un error seguro.

## La matriz asociada y el arte del cambio de base

Entre espacios de dimensión finita, cualquier aplicación lineal se encapsula en una matriz asociada respecto a una base de salida y otra de llegada. ¿Cómo se construye? Coges en orden los vectores de la base de salida, les aplicas la transformación, traduces cada resultado a coordenadas respecto de la base de llegada y los colocas en vertical formando las columnas de la matriz.

Grábate esa regla: columnas iguales a las coordenadas en la base de llegada de las imágenes de la base de salida. Si sales de dimensión ene y llegas a dimensión eme, la matriz tendrá eme filas y ene columnas. Para evaluar la aplicación sobre cualquier vector, traduces ese vector a coordenadas de la base de salida, lo multiplicas a la derecha de la matriz y obtienes las coordenadas del resultado en la base de llegada.

Cuidado con dos despistes clásicos de examen. El primero es escribir los vectores por filas en vez de por columnas. El segundo es olvidar expresar las imágenes en la base de llegada cuando esta no es la canónica: primero transformas el vector de salida y luego descompones ese resultado en la base de llegada antes de ponerlo en columna.

¿Y si ya tienes la matriz en bases canónicas y te la piden en bases nuevas? Usa la fórmula del cambio de bases leyendo siempre de derecha a izquierda, siguiendo el viaje del vector. Entras con coordenadas en la base nueva de salida, multiplicas primero por la matriz que traduce de la base nueva de salida a la antigua de salida, luego aplicas la matriz conocida de la aplicación y por último multiplicas a la izquierda por la matriz que traduce de la base antigua de llegada a la nueva de llegada. Si la aplicación va de un espacio en sí mismo con la misma base a ambos lados, hablamos de un endomorfismo, y las matrices en bases distintas se llaman matrices semejantes: tienen el mismo rango, determinante, traza y autovalores.

Para sacar núcleo e imagen desde la matriz asociada, en el núcleo igualas el producto a cero: las filas independientes te dan las ecuaciones implícitas y resolviendo el sistema sacas las paramétricas y la base. En la imagen, su dimensión es el rango de la matriz y está generada por sus columnas. Pero cuidado con la trampa mortal de este tema: al reducir la matriz por filas con Gauss para localizar las columnas con pivote, las operaciones por filas cambian el espacio columna. Por eso, las columnas con pivote de la reducida solo te señalan las posiciones buenas, pero para formar la base de la imagen debes tomar esas columnas en la matriz original, jamás en la escalonada.

## Diagonalización, autovalores y potencias de matrices

Cerramos con la diagonalización de matrices cuadradas. Una matriz general gira, cizalla y estira el espacio de golpe. Diagonalizar consiste en buscar direcciones privilegiadas donde la matriz actúe de forma limpia, sin girar nada: simplemente estirando, encogiendo o invirtiendo el vector sobre su misma recta. Esos vectores no nulos cuya imagen es un múltiplo escalar de sí mismos son los autovectores, y el factor de escala es su autovalor. Si reunimos suficientes autovectores independientes para formar una base completa, en esa base la matriz asociada es puramente diagonal, con los autovalores en la diagonal principal y ceros fuera.

El procedimiento empieza hallando el polinomio característico, que es el determinante de la matriz menos lambda por la identidad, e igualándolo a cero. Sus raíces reales son los autovalores, y el exponente de cada factor indica su multiplicidad algebraica. Truco rápido de comprobación: si todas las raíces son reales, su suma contando multiplicidades iguala a la traza de la matriz, y su producto iguala al determinante.

Para cada autovalor calculas su subespacio propio, que es el núcleo de la matriz menos lambda por la identidad. Su dimensión se llama multiplicidad geométrica y siempre está entre uno y la multiplicidad algebraica. Una matriz es diagonalizable sobre los reales si y solo si cumple dos condiciones: todas las raíces del polinomio característico son reales y, para cada autovalor, su multiplicidad geométrica coincide con su multiplicidad algebraica. Y recuerda el atajo de examen: si una matriz de orden ene tiene ene autovalores reales distintos, todas las multiplicidades valen uno y es diagonalizable al instante sin comprobar dimensiones.

Cuando es diagonalizable, formas la matriz de paso colocando en columnas las bases de los subespacios propios en un orden fijo, y montas la matriz diagonal con los autovalores en el mismo orden exacto. Trampa típica: cruzar el orden de dos columnas en la matriz de paso respecto a los autovalores de la diagonal. Con ambas matrices bien emparejadas, la matriz original equivale a la matriz de paso por la diagonal por la inversa de la matriz de paso.

Su gran aplicación estrella en los exámenes es calcular potencias altas de una matriz. Al multiplicarla por sí misma muchas veces, las matrices de paso interiores chocan con sus inversas y se cancelan en cadena como fichas de dominó. Así, elevar la matriz original a la potencia ka se reduce a multiplicar la matriz de paso por la diagonal elevada a ka por la inversa de la matriz de paso. Y elevar una matriz diagonal solo consiste en elevar a ka cada número de su diagonal.

## Resumen flash

Quédate con cuatro ideas clave. Primera: por el isomorfismo canónico, los polinomios de grado hasta ene tienen dimensión ene más uno y las matrices de eme por ene tienen dimensión eme por ene, y todos se resuelven traduciéndolos a columnas de coordenadas. Segunda: el núcleo controla la inyectividad, la imagen controla la suprayectividad, y sus dimensiones siempre suman la dimensión del espacio de salida. Tercera: la matriz asociada lleva por columnas las imágenes de la base de salida expresadas en la base de llegada, los cambios de base se leen de derecha a izquierda, y la base de la imagen se extrae de las columnas pivote de la matriz original. Cuarta: una matriz es diagonalizable en los reales si todas sus raíces características son reales y cada autovalor iguala su multiplicidad geométrica y algebraica, permitiendo calcular potencias altas elevando solo la diagonal.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas de memoria activa.

Primera pregunta. En el espacio vectorial de los polinomios de grado menor o igual que tres, ¿cuál es su dimensión? Tómate unos segundos para pensarlo... ... Exacto, dimensión cuatro, no tres, porque la base canónica incluye el uno, la equis, equis al cuadrado y equis al cubo.

Segunda pregunta. Una aplicación lineal va de un espacio de dimensión cinco a uno de dimensión tres, y su matriz asociada tiene rango tres. ¿Cuánto mide el núcleo y es inyectiva? Tómate unos segundos para pensarlo... ... Correcto: por el teorema de la dimensión, cinco menos tres da un núcleo de dimensión dos. Al no ser cero el núcleo, no es inyectiva, aunque sí suprayectiva.

Tercera pregunta. Escalonaste por filas una matriz asociada y los pivotes quedaron en la primera y tercera columna. ¿De dónde sacas las columnas para la base de la imagen? Tómate unos segundos para pensarlo... ... Muy bien, de la matriz original, nunca de la reducida por filas.

Cuarta pregunta. Una matriz de tres por tres tiene autovalores reales uno, cuatro y menos dos, todos distintos. ¿Hace falta calcular los subespacios propios para saber si es diagonalizable? Tómate unos segundos para pensarlo... ... Exacto, no hace falta: al tener tres autovalores reales distintos en dimensión tres, ya está garantizado que es diagonalizable.

Con esto dominas el corazón de la Unidad Didáctica 3. Mucho ánimo con el estudio y nos escuchamos en el próximo episodio con el cálculo de una variable.
