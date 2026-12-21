---
title: EP04 - Divide y Vencerás
editUrl: false
tags:
  - uned
  - informatica
  - preda
  - podcast
---

# Episodio 4. Divide y Vencerás

Hola, qué tal. Bienvenido al cuarto episodio de Programación y Estructuras de Datos Avanzadas. Hoy estudiamos Divide y Vencerás, uno de los esquemas algorítmicos más rentables del curso. En el examen de la UNED, de ciento veinte minutos sin material, tienes seis preguntas tipo test donde cada acierto suma un punto, cada fallo resta cero coma tres y necesitas mínimo tres puntos para que te corrijan el problema de desarrollo. Divide y Vencerás da puntos directos en el test mediante ecuaciones de recurrencia y es candidato fijo en el desarrollo junto a voraces, programación dinámica, vuelta atrás y ramificación y poda. Si dominas su mecánica y sus problemas clásicos, llevas medio examen ganado.

## Mapa del episodio

En este episodio veremos primero el esquema general, sus tres fases y cuándo se convierte en reducción. Después repasaremos las dos tablas de recurrencias, geométrica y aritmética. Luego compararemos búsqueda binaria, Mergesort y Quicksort con su fe de erratas. Seguiremos con el puzzle Tromino y la Liga de equipos, y cerraremos con el elemento mayoritario, el Skyline, un resumen flash y un mini quiz.

## El esquema Divide y Vencerás y la reducción

Divide y Vencerás, acuñado por John Mauchly en mil novecientos cuarenta y seis, descompone un problema en subproblemas independientes más pequeños de la misma naturaleza, los resuelve por recursión apoyándose en el principio de inducción y combina sus respuestas.

Todo diseño tiene tres fases obligatorias para el desarrollo. El caso trivial con su solución trivial es el caso base de la inducción, resuelto directamente sin recursión. Descomponer divide el problema en subproblemas menores; si son independientes y no se solapan, incluso pueden ejecutarse en paralelo. Combinar une las soluciones parciales en el resultado final.

Ojo a una distinción clave: si tras dividir descartamos una parte y resolvemos un único subproblema, sin fase de combinar, tenemos una reducción. La búsqueda binaria es el ejemplo típico porque hace una sola llamada recursiva. Y mucho cuidado con la trampa principal del tema: si los subproblemas se solapan y repiten cálculos, como en Fibonacci o los coeficientes binomiales, nunca uses Divide y Vencerás puro; ahí corresponde Programación Dinámica.

## Las ecuaciones de recurrencia para el examen

Vamos con lo más rentable del test: las tablas de recurrencias. Fijemos los parámetros: a minúscula indica el número de llamadas recursivas, mayor que cero; b minúscula es el factor o paso de reducción; y c por n elevado a k mide el coste de descomponer y combinar.

La familia geométrica tiene la forma te de ene igual a por te de ene partido por b más c por n elevado a k, con b mayor que uno. Aquí compiten los subproblemas, a, frente al trabajo local, b elevado a k. Si a es menor que b elevado a k, domina el trabajo local y queda theta de n elevado a k. Si a es igual a b elevado a k, todos los niveles empatan y obtenemos theta de n elevado a k por logaritmo de n. Si a es mayor que b elevado a k, mandan las hojas y resulta theta de n elevado a logaritmo en base b de a.

La familia aritmética sigue la ecuación te de ene igual a por te de ene menos b más c por n elevado a k, con b mayor que cero. Aquí comparamos a frente a uno. Si a es menor que uno, queda theta de n elevado a k. Si a es igual a uno, encadenamos llamadas lineales y subimos un grado hasta theta de n elevado a k más uno. Y si a es mayor que uno, cuidado: el coste explota de forma exponencial a theta de a elevado a n partido por b.

## Búsqueda binaria, Mergesort y Quicksort

Apliquemos estas tablas a los tres algoritmos sobre vectores. En la búsqueda binaria sobre un vector ordenado, el caso trivial ocurre cuando los índices coinciden. Descomponemos calculando el punto medio como la división entera de la suma de extremos entre dos y seguimos solo por la mitad izquierda o la derecha, sin combinar al ser una reducción. Con te de n medios más c tenemos a igual a uno, b igual a dos y k igual a cero. Empate exacto entre uno y dos elevado a cero, luego cuesta theta de logaritmo de n.

Mergesort, ordenación por fusión, parte el vector en dos mitades de tamaño suelo de n medios y techo de n medios en tiempo lineal, ordena cada una y ejecuta fusionar. El manual añade un centinela infinito al final de cada subvector auxiliar para elegir siempre el menor sin comprobar continuamente el final del vector. Su recurrencia es dos por te de n medios más c por n: a igual a dos, b igual a dos y k igual a uno. Como dos iguala a dos elevado a uno, garantiza theta de n por logaritmo de n en todos los casos, incluido el peor.

Compáralo con Quicksort, porque cae muchísimo en teoría. Mientras Mergesort descompone fácil y combina linealmente, Quicksort hace lo contrario: descomposición costosa mediante pivotar y combinación trivial. Tomamos un pivote, normalmente el primer elemento, avanzamos desde la izquierda buscando un valor mayor que el pivote y desde la derecha uno menor o igual, intercambiándolos hasta cruzarse y colocando el pivote en su sitio.

Atención a la trampa de la fe de erratas de la página ciento quince: tras pivotar, el primer subvector guarda los elementos menores o iguales que el pivote y el segundo los mayores, al revés de la primera reimpresión. Quicksort logra theta de n por logaritmo de n en promedio, siendo el más rápido en la práctica. Pero en el peor caso, con el vector ordenado o invertido, parte en tamaños cero y n menos uno, cayendo en la recurrencia aritmética te de n menos uno más c por n, cuyo coste es theta de n al cuadrado. Además, elegir la mediana en tiempo lineal daría orden n por logaritmo de n en el peor caso, pero con una constante peor que Heapsort; en la práctica, Knuth recomienda usar inserción cuando el tramo tiene menos de nueve elementos.

## El puzzle Tromino y la Liga de equipos

Pasamos a dos problemas clásicos del tema. El puzzle Tromino usa piezas en ele de tres cuadrados unitarios con cuatro rotaciones para cubrir un tablero cuadrado de lado n, potencia de dos, que tiene una casilla negra marcada. Por inducción siempre tiene solución porque n al cuadrado menos uno, igual a dos elevado a dos k menos uno, es múltiplo de tres. En el caso trivial de dos por dos colocamos un tromino en las tres casillas libres. Para descomponer dividimos en cuatro cuadrantes de lado mitad y ponemos un tromino central orientado hacia el cuadrante con casilla negra, marcando así una casilla en los otros tres cuadrantes para reducirlos al mismo problema. Gestionando índices en tiempo constante, la recurrencia es cuatro por te de n medios más c. Como a igual a cuatro supera a dos elevado a cero, resulta theta de n elevado a logaritmo en base dos de cuatro, es decir, theta de n al cuadrado.

En la Liga de equipos organizamos un torneo para n equipos, potencia de dos, donde todos juegan contra todos en n menos un días, un partido por día y equipo, guardando el día en una matriz simétrica. El caso trivial de dos equipos asigna el día en ambas celdas simétricas. Descomponemos en dos subligas de mitad de equipos durante los primeros n medios menos un días. Para combinar, en los n medios días restantes enfrentamos ambas mitades mediante rotaciones modulares en dos bucles anidados de longitud n medios, lo que cuesta tiempo cuadrático. La recurrencia queda en dos por te de n medios más c por n al cuadrado. Ojo en el test: a vale dos y es menor que b elevado a k, que vale cuatro, luego manda combinar y el coste es theta de n al cuadrado sin logaritmo.

## Elemento mayoritario y el Skyline de una ciudad

Cerramos con dos problemas de coste n por logaritmo de n. El elemento mayoritario aparece estrictamente más de la mitad de las veces, al menos suelo de n medios más uno, o devolvemos menos uno si no existe. En el caso trivial de un elemento, ese valor es mayoritario. Descomponemos buscando el mayoritario en cada mitad. Para combinar aplicamos que todo mayoritario global debe serlo al menos en una mitad. Si ambas mitades dan menos uno, devolvemos menos uno; si una da candidato, contamos sus apariciones en todo el tramo; si ambas dan candidato, comprobamos primero el izquierdo y luego el derecho. Con dos mitades y conteo lineal resulta dos por te de n medios más c por n, es decir, theta de n por logaritmo de n, aunque el ejercicio ocho del tema muestra que emparejando de dos en dos baja a tiempo lineal.

Por último, el Skyline recibe n edificios con inicio, fin y altura, y calcula su contorno como puntos de transición acabando en altura cero. Un edificio trivial genera su subida y su bajada a cero. Descomponemos en dos mitades de edificios y combinamos los dos horizontes como en Mergesort, guardando la última altura vista de cada línea y la última altura emitida. Avanzamos por la abscisa menor, o ambas si coinciden, tomamos el máximo de las dos alturas actuales y aplicamos el filtro de redundancia: solo emitimos el punto si la nueva altura difiere de la última emitida, evitando puntos colineales repetidos. Al fusionar en tiempo lineal, la recurrencia es dos por te de n medios más c por n, dando theta de n por logaritmo de n.

## Resumen flash

Quédate con cuatro ideas clave. Primera: Divide y Vencerás usa subproblemas independientes; una sola llamada sin combinar es reducción, y si hay solapamiento toca Programación Dinámica. Segunda: domina las dos tablas de recurrencia, comparando a frente a b elevado a k en la geométrica y a frente a uno en la aritmética. Tercera: Mergesort siempre es orden n por logaritmo de n, mientras Quicksort cae a n al cuadrado en el peor caso y tras pivotar deja los menores o iguales a la izquierda. Cuarta: Tromino y Liga de equipos son orden n al cuadrado, mientras elemento mayoritario y Skyline son orden n por logaritmo de n.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas tipo test.

Primera pregunta. Para te de ene igual a dos por te de ene medios más c por n al cuadrado, cuál es su complejidad exacta? Tómate unos segundos para pensarlo... ... Exacto, theta de n al cuadrado, porque a vale dos y es menor que b elevado a k, que vale cuatro.

Segunda pregunta. Tras pivotar en Quicksort, qué elementos van al primer subvector según la fe de erratas? Piénsalo un momento... ... Muy bien, los menores o iguales que el pivote; los mayores van al segundo.

Tercera pregunta. Qué orden tiene la recurrencia aritmética te de ene igual a dos por te de ene menos uno más c? Tómate un instante... ... Eso es, exponencial de orden dos elevado a n, al ser a igual a dos mayor que uno.

Cuarta pregunta. Para qué sirve el filtro de redundancia al combinar en el Skyline? Piénsalo unos segundos... ... Correcto, para no emitir puntos colineales seguidos con la misma altura.

Hasta aquí este episodio. Repasa en voz alta las tablas de recurrencias y nos escuchamos en el siguiente tema con Programación Dinámica. Mucho ánimo con el estudio.
