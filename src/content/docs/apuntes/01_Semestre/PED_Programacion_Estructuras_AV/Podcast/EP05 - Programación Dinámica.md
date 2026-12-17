---
title: EP05 - Programación Dinámica
editUrl: false
tags:
  - uned
  - informatica
  - preda
  - podcast
---

# Episodio 5. Programación Dinámica

Hola y bienvenido a tu repaso sonoro de Programación y Estructuras de Datos Avanzadas. Hoy abordamos el Tema 5, uno de los pilares de la asignatura y un clásico en los exámenes de la UNED: la Programación Dinámica. Si el esquema voraz del tema tres apostaba por decisiones locales definitivas, y divide y vencerás partía problemas en trozos independientes, hoy damos el salto a problemas donde los subproblemas se solapan y se repiten sin parar.

¿Por qué importa tanto este tema? Recuerda el formato del examen: ciento veinte minutos sin material, con seis preguntas tipo test donde cada acierto suma un punto y cada fallo resta cero coma tres, necesitando al menos tres puntos en el test para corregir el problema de desarrollo. Dominar cómo plantear una tabla, en qué orden llenarla y cómo reconstruir la solución te asegura puntos clave tanto en el test como en el desarrollo.

## Mapa del episodio

En este episodio recorreremos cinco bloques. Empezaremos con el planteamiento general, su diferencia con divide y vencerás, el Principio de Optimalidad de Bellman y los cuatro pasos metodológicos. Después veremos los problemas introductorios: Fibonacci, coeficientes binomiales y devolución de cambio. En el tercer bloque trataremos los problemas que se llenan por diagonales: el viaje por el río y la multiplicación asociativa de matrices. En el cuarto analizaremos las tablas rectangulares por filas: mochila entera cero uno y distancia de edición. Por último, cerraremos con el algoritmo de Floyd frente a Dijkstra, un resumen flash y un mini-quiz de repaso.

## Planteamiento general y Principio de Optimalidad de Bellman

La Programación Dinámica, creada por Richard Bellman en mil novecientos cincuenta y cinco, evita recalcular subproblemas repetidos memorizando sus soluciones parciales en una tabla iterativa, de abajo arriba o bottom up. Aceptamos algo más de memoria a cambio de una caída drástica en tiempo, pasando a menudo de exponencial a polinomial o pseudopolinomial.

Pregunta típica de test: ¿qué la separa de divide y vencerás? En divide y vencerás los subproblemas son disjuntos e independientes, resueltos de arriba abajo por recursión. En Programación Dinámica los subproblemas se solapan; la recursión directa repetiría los mismos estados sin parar, así que rellenamos una tabla desde los casos base.

Para optimizar con este método debe cumplirse el Principio de Optimalidad de Bellman: dada una secuencia óptima de decisiones, toda subsecuencia suya es óptima. Como en un viaje de Madrid a Valencia pasando por Cuenca: si la ruta más corta pasa por Cuenca, el tramo de Madrid a Cuenca debe ser el más corto entre ambas ciudades, o un atajo mejoraría la ruta total.

En desarrollo aplica cuatro pasos. Primero, plantea la recurrencia con casos base y configuraciones inválidas usando infinito o menos infinito. Segundo, define la tabla según los parámetros parciales. Tercero, inicializa los casos base, fija el orden de llenado por filas, columnas o diagonales para tener listas las dependencias y cambia la recursión por lecturas en tabla. Cuarto, si piden la solución y no solo su valor, reconstrúyela hacia atrás o con una tabla auxiliar de decisiones.

## Fibonacci, Pascal y devolución de cambio

El ejemplo inicial es la sucesión de Fibonacci, donde F de cero y F de uno valen uno, y para n mayor que uno vale F de n menos uno más F de n menos dos. Su recursión directa es exponencial. Con una tabla en Fib Din bajamos tiempo y espacio a orden de n. Como cada término solo depende de los dos previos, Fib Din dos guarda solo dos variables, manteniendo el tiempo en orden de n pero reduciendo el espacio a orden de uno.

El segundo ejemplo son los coeficientes binomiales del triángulo de Pascal: n sobre k vale uno si k es cero o igual a n, y en otro caso suma n menos uno sobre k menos uno más n menos uno sobre k. Llenamos una tabla de cero a n por cero a k de arriba abajo y de izquierda a derecha, con coste orden de n por k en tiempo y espacio.

Subimos el nivel con la devolución de cambio para monedas arbitrarias: dados N tipos ilimitados y una cantidad C, hallar el mínimo de monedas para pagar C. El voraz falla aquí: con monedas de uno, seis y diez para veinticuatro, el voraz elige seis monedas frente al óptimo de cuatro de seis.

La celda en fila k y columna C prima guarda el mínimo de monedas usando tipos del uno al k para dar C prima. Si C prima es cero devuelve cero; si k es cero con C prima positivo devuelve infinito. Si la moneda k supera C prima copiamos la fila k menos uno. Si no, tomamos el mínimo entre no usarla, mirando arriba en k menos uno y C prima, o usarla sumando uno al valor de la misma fila k en C prima menos el valor de esa moneda.

Atención a esa trampa: al usar la moneda k miramos la misma fila k, nunca k menos uno, porque la disponibilidad es ilimitada. La tabla de N por C más uno pone la columna cero a cero, asigna infinito en la fila uno si la primera moneda supera a j, y se llena por columnas o por filas con coste theta de N por C. Seleccionar monedas reconstruye la solución retrocediendo desde N coma C hacia cero coma cero: si la celda iguala a la superior sube una fila; si difiere, anota esa moneda y retrocede su valor en la columna, con coste theta de C en el libro, aunque matemáticamente es orden de N más C.

## Problemas por diagonales: viaje por el río y matrices

Dos problemas clave exigen rellenar la tabla por diagonales: el viaje por el río y la multiplicación asociativa de matrices.

En el viaje por el río tenemos N embarcaderos corriente abajo, viajando de i a j solo si i es menor que j. Dada la matriz de tarifas directas T, buscamos el coste mínimo entre cualquier par i y j. Si i es igual a j cuesta cero; si i es menor que j tomamos el mínimo para todo intermedio k entre i más uno y j de T de i coma k más C de k coma j, incluyendo k igual a j para el trayecto directo.

En la matriz triangular superior C de N por N, calcular i coma j depende de celdas C de k coma j con k mayor que i, situadas debajo en la misma columna. Por eso ponemos a cero la diagonal principal y rellenamos por diagonales desde uno hasta N menos uno. Viaje Río dos guarda la escala k óptima en una tabla auxiliar E. El coste es orden de N al cubo en tiempo y orden de N al cuadrado en espacio; recuerda que desde un único origen en un grafo dirigido acíclico bastaría orden de n más a.

En la multiplicación asociativa de matrices tenemos N matrices donde la matriz i mide d de i menos uno por d de i, sabiendo que multiplicar m por n y n por p cuesta m por n por p productos escalares. Como el producto es asociativo pero no conmutativo, optimizamos los paréntesis. Definimos E de i coma j como cero si i es igual a j, y para i menor que j el mínimo sobre k desde i hasta j menos uno de E de i coma k más E de k más uno coma j más d de i menos uno por d de k por d de j.

Como cada celda depende de posiciones a su izquierda y debajo, ponemos ceros en la diagonal principal y rellenamos por diagonales desde uno hasta N menos uno, quedando el óptimo en uno coma N. Guardando cada corte k en una tabla de posiciones, Escribe Parentizado imprime los paréntesis en orden de N, con coste orden de N al cubo temporal y orden de N al cuadrado espacial. Grábate la regla del test: viaje por el río y matrices van por diagonales; cambio, binomiales, mochila y edición van por filas o columnas.

## Tablas rectangulares: mochila cero uno y distancia de edición

En la mochila entera o cero uno tenemos n objetos indivisibles con volúmenes enteros y beneficios conocidos, y capacidad entera V. Queremos maximizar el beneficio sin pasar de V. Al ser indivisibles falla el voraz por densidad del tema tres; si los pesos fueran reales o V gigante tocaría ramificación y poda en el tema siete.

Para i objetos y capacidad W, la recurrencia vale cero si i es cero y W no negativa, y menos infinito si W es negativa. Si el objeto i supera W copiamos la fila i menos uno. Si cabe, elegimos el máximo entre no cogerlo en i menos uno y W, o cogerlo sumando su beneficio a la fila i menos uno en W menos su volumen. Fíjate en la diferencia vital con el cambio: aquí miramos siempre arriba a i menos uno aunque cojamos el objeto, porque cada objeto es único.

La tabla M de n más uno por V más uno pone fila cero y columna cero a ceros y se rellena por filas hasta M de n coma V. Objetos Mochila reconstruye la selección desde n hasta uno comprobando si cada celda iguala a la superior. Trampa clásica: su coste orden de n por V es pseudopolinomial, porque V ocupa logaritmo de V bits y al crecer esos bits la tabla crece exponencialmente.

La distancia de edición halla el mínimo de borrados en X, inserciones desde Y o sustituciones para convertir la cadena X de longitud n en Y de longitud m. Los casos base fijan C de i coma cero en i y C de cero coma j en j. En el caso general elegimos el mínimo entre borrar arriba más uno, insertar a la izquierda más uno, o la diagonal i menos uno coma j menos uno más cero si coinciden los caracteres o uno si difieren. La tabla de n más uno por m más uno se llena por filas en orden de n por m, e Identificar Trans reconstruye las ediciones desde n coma m. Si los costes por operación fueran distintos entre sí, adaptamos esos pesos en Programación Dinámica o pasamos a ramificación y poda.

## Algoritmo de Floyd y decisión en examen

Cerramos con Floyd para hallar caminos mínimos entre todos los pares de nodos de un grafo dirigido dado por su matriz de adyacencia A. Aunque el libro asume pesos no negativos, admite aristas negativas siempre que no existan ciclos negativos.

Definimos M de i coma j coma k como el coste mínimo de i a j usando nodos intermedios solo del uno al k. Para k igual a cero vale cero si i igual a j y A de i coma j si son distintos. Para k mayor que cero elegimos el mínimo entre el camino de k menos uno o pasar por k sumando los tramos de i a k y de k a j. Como cada capa depende solo de la anterior, sobrescribimos una única matriz M de N por N, bajando el espacio a orden de N al cuadrado y manteniendo el tiempo en orden de N al cubo.

Alarma roja de examen: en Floyd dos el bucle externo debe ser siempre el de k, el nodo intermedio, dejando i y j dentro. Intercambiar ese orden en un test invalida el algoritmo. Guardando cada k ganador en una matriz ruta, Imprime Ruta Rec reconstruye el camino recursivamente. Y recuerda cuándo elegir Floyd o Dijkstra para todos los pares: en grafos densos gana Floyd con operaciones simples y coste N al cubo; en grafos dispersos con pesos no negativos gana lanzar Dijkstra N veces con listas de adyacencia y montículo, en orden de N por N más a por logaritmo de N.

## Resumen flash

Quédate con cuatro ideas maestras. Primera: la Programación Dinámica resuelve subproblemas solapados bajo el Principio de Optimalidad de Bellman usando tablas bottom up. Segunda: distingue el orden de llenado; cambio, binomiales, mochila y edición van por filas o columnas, mientras viaje por el río y multiplicación de matrices van por diagonales. Tercera: la mochila cero uno cuesta orden de n por V, coste pseudopolinomial. Cuarta: en Floyd el bucle externo es siempre la k, usa espacio cuadrático, tolera pesos negativos sin ciclos negativos y supera a Dijkstra múltiple en grafos densos.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas. Tómate unos segundos antes de confirmar cada respuesta.

Primera pregunta. En la devolución de cambio con monedas ilimitadas, al decidir usar una moneda de tipo k, ¿miras en la fila k menos uno o en la misma fila k? Piénsalo un momento... ... Exacto, en la misma fila k por ser ilimitadas, al revés que en la mochila cero uno donde siempre miras arriba en i menos uno.

Segunda pregunta. Al multiplicar en cadena N matrices, ¿en qué orden rellenas la matriz triangular superior? Tómate unos segundos... ... Muy bien, por diagonales desde uno hasta N menos uno, igual que en el viaje por el río.

Tercera pregunta. En un test ves Floyd con i fuera, j en medio y k en el bucle más interno. ¿Es correcto? Piénsalo unos segundos... ... Rotundamente no: el bucle externo en Floyd debe ser siempre k.

Cuarta pregunta. Tienes un grafo dirigido disperso con pesos positivos y buscas todos los caminos mínimos entre cada par de nodos. ¿Eliges Floyd o Dijkstra repetido con montículo? Tómate un momento... ... Exacto, en grafos dispersos con pesos no negativos gana ejecutar Dijkstra N veces con listas de adyacencia y montículo.

Con esto dominas el Tema 5. Dibuja un par de tablas a mano para afianzar las recurrencias y nos escuchamos en el episodio seis con vuelta atrás. ¡Mucho ánimo y a por todas!
