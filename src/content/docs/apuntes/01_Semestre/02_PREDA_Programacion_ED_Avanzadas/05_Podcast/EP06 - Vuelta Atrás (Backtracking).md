---
title: EP06 - Vuelta Atrás (Backtracking)
editUrl: false
tags:
  - uned
  - informatica
  - preda
  - podcast
---

# Episodio 6. Vuelta Atrás (Backtracking)

Hola, qué tal. Bienvenido y bienvenida al episodio seis de Programación y Estructuras de Datos Avanzadas. Hoy entramos en el mundo de la Vuelta Atrás, conocido en inglés como Backtracking. En los temas anteriores hemos visto esquemas para problemas que se dejan domar: Voraz, Divide y Vencerás y Programación Dinámica. Pero, ¿qué pasa en el examen cuando ningún algoritmo polinomial eficiente funciona, o cuando el enunciado no pide optimizar una puntuación, sino encontrar una o todas las configuraciones factibles que cumplen ciertas restricciones? Ahí entra la Vuelta Atrás.

En la UNED este tema es decisivo. Recuerda que el examen dura ciento veinte minutos sin material, con seis preguntas tipo test donde cada acierto suma un punto, cada fallo resta cero coma tres y necesitas tres puntos para que corrijan el problema de desarrollo. Confundir Vuelta Atrás con Ramificación y Poda o con búsqueda en anchura, elegir mal el vector solución u olvidar desmarcar variables al retroceder son los errores más caros. Hoy vamos a blindarlos todos.

## Mapa del episodio

Recorreremos cuatro bloques: primero, el esquema genérico, el grafo implícito, la poda por factibilidad y el coste; segundo, ene reinas, coloreado y ciclos hamiltonianos; tercero, subconjuntos de suma dada y reparto de activos; y cuarto, el robot del tornillo y la asignación de cursos, antes del resumen flash y el mini-quiz.

## El corazón de la Vuelta Atrás y su esquema genérico

La Vuelta Atrás fue descrita por Golomb y Baumert en mil novecientos sesenta y cinco para las ocho reinas. Imagina explorar un laberinto con un ovillo de hilo: avanzas paso a paso y, al topar con un muro, recoges el hilo hasta el último cruce con alternativas pendientes.

Técnicamente, realiza una búsqueda exhaustiva sobre un grafo implícito, un árbol de decisiones cuyas ramas se generan bajo demanda sin construirlo entero en memoria. El recorrido es en profundidad, DFS. Cuidado con la trampa del test frente a la búsqueda en anchura, BFS: la Vuelta Atrás usa poca memoria y sirve para hallar una o todas las soluciones válidas, pero no garantiza encontrar el camino más corto a la primera; para distancias mínimas en grafos no ponderados manda BFS.

Construimos soluciones parciales por etapas. Una secuencia ka prometedora es una solución parcial de longitud ka que aún respeta las restricciones y puede extenderse. En cada nivel ka iniciamos la exploración de opciones y, mientras queden alternativas pendientes, extendemos la secuencia y evaluamos la función de factibilidad, llamada completable. Si completable devuelve falso, estamos ante un nodo de fallo: podamos esa rama de inmediato y retrocedemos deshaciendo los cambios. Si devuelve cierto, comprobamos si es solución completa para procesarla, o llamamos recursivamente al nivel ka más uno.

El esquema tiene dos modalidades. Para buscar todas las soluciones, explora todo el árbol podado. Para buscar una sola solución, añade la variable booleana encontrado, inicialmente falso, que pasa a cierto al hallar la primera solución válida y corta todos los bucles pendientes.

Y atento a la trampa del coste computacional: la poda acelera mucho en la práctica, pero en el caso peor no se puede cuantificar de forma general. Por ello, la cota superior siempre es el tamaño del árbol completo sin podas, multiplicado por el coste de la función completable en cada nodo si no es constante.

## Tableros y grafos bajo control

Empezamos con las ene reinas: colocar ene reinas en un tablero ene por ene sin que compartan fila, columna ni diagonal. Como hay una reina por columna, usamos un vector ese de uno a ene donde ese en ka indica su fila, evitando conflictos de columna por construcción. Completable verifica, para toda reina previa i hasta ka menos uno, que ese en i sea distinto de ese en ka y que el valor absoluto de ese en i menos ese en ka sea distinto del valor absoluto de i menos ka. En ka igual a ene tenemos solución. El libro acota el coste en orden de ene factorial nodos u hojas; incluyendo el bucle sobre las ene filas y el coste lineal de completable, la cota real es orden de ene al cuadrado por ene factorial (o ene por ene factorial si completable usa arrays booleanos en orden de uno), frente a ene elevado a ene sin restringir filas.

El segundo problema es el coloreado de grafos. Dado un grafo conexo de ene vértices en matriz de adyacencia ge y eme colores, debemos asignar un color a cada vértice sin que dos vértices adyacentes compartan color. El teorema de los cuatro colores garantiza eme menor o igual que cuatro en grafos planos, pero aquí eme es parámetro. El vector uve de uno a ene guarda el color de cada vértice, generando un árbol de ene niveles con eme hijos por nodo. En el nivel ka, completable recorre i de uno a ka menos uno; si hay arista entre ka e i con el mismo color, devuelve falso. Como completable cuesta orden de ene, la cota superior es orden de ene por eme elevado a ene.

El tercer problema son los ciclos hamiltonianos: encontrar todos los ciclos que pasan por cada vértice una sola vez y regresan al inicio. Ojo a la comparativa de examen: sin pesos, encontrar uno o todos los ciclos es Vuelta Atrás; con pesos buscando el ciclo mínimo es el viajante de comercio y va por Ramificación y Poda.

Aquí usamos el vector uve de uno a ene con el orden de visita y el vector booleano incluidos de uno a ene para consultar en orden de uno si un vértice ya está en el camino. Grábate tres reglas clave. Primero, para evitar duplicados por rotación, fijamos uve en uno igual a uno e incluidos en uno a cierto, empezando en el nivel dos. Segundo, al llegar a ka igual a ene hay que comprobar la arista de cierre desde uve en ene hasta el vértice uno. Tercero, tras volver de la llamada recursiva es obligatorio desmarcar incluidos de i a falso; si lo olvidas, perderás soluciones. Como en el nivel ka quedan ene menos ka más uno candidatos, hay ene menos uno factorial hojas, cota superior orden de ene factorial.

## Subconjuntos y repartos sin trampas

Veamos los subconjuntos de suma dada. Dado un conjunto de ene enteros positivos sin repeticiones, un entero eme menor que ene y una suma objetivo ce, queremos todos los subconjuntos de exactamente eme elementos que sumen ce.

Aquí está la regla de oro de examen sobre el vector solución. Un enfoque malo usaría un vector de eme elementos elegidos, generando permutaciones repetidas del mismo subconjunto y un árbol de tamaño orden de ene factorial. El enfoque bueno usa un vector booleano uve de uno a ene: en el nivel ka solo hay dos ramas, no coger el elemento o sí cogerlo. Eso elimina las permutaciones y reduce el árbol binario a orden de dos elevado a ene. Aplicamos dos podas: si ya llevamos eme sumandos comprobamos si la suma vale ce y cortamos, y al coger un elemento solo ramificamos si la suma acumulada más ese elemento no supera ce, válido porque todos son positivos.

El siguiente problema es el reparto equitativo de activos: dividir ene activos positivos en dos subconjuntos disjuntos con igual suma. ¿Por qué falla el algoritmo voraz? El libro da un contraejemplo clásico: activos diez, nueve, cinco, tres, tres y cinco doses. Suman cuarenta, así que cada socio busca veinte. Si el voraz da los mayores al primer socio, coge diez más nueve igual a diecinueve y se queda atascado porque el menor restante es dos. Sin embargo, sí hay reparto: diez más cinco doses suman veinte, y nueve más cinco más tres más tres suman veinte.

Como precondición rápida, si la suma total es impar, terminamos sin llamar al algoritmo. Si es par, usamos un vector uve de uno a ene con valores uno o dos indicando el socio. Podamos si la suma parcial del socio más el activo actual supera la mitad de la suma total. Al llegar a ene comprobamos que ambas sumas coinciden. Árbol binario de cota superior orden de dos elevado a ene.

## Robots en laberintos y asignación de cursos

Cerramos con dos problemas de detalles sutiles. En el robot en busca del tornillo tenemos un tablero edificio de largo por ancho con casillas libres, estrechas como obstáculos, y una casilla tornillo. Partiendo de la casilla uno coma uno y moviéndose en cuatro direcciones, norte, sur, este y oeste, el robot busca un camino cualquiera hasta el tornillo y debe devolverlo en orden inverso, desde el tornillo hasta el origen.

Para evitar ciclos usamos la matriz booleana exploradas, marcada a cierto al entrar en cada casilla. Dos preguntas fijas de test. ¿Por qué sale el camino al revés? Al pisar el tornillo ponemos éxito a cierto, creamos la lista con el tornillo y, al deshacer la recursión mientras éxito sea cierto, cada nivel añade su casilla al final, quedando el tornillo primero y uno coma uno último. ¿Cuál es su coste? La cota teórica del árbol para un tablero ene por ene es orden de cuatro elevado a ene al cuadrado, pero como no desmarcamos exploradas al retroceder, cada casilla se visita a lo sumo una vez y el coste real es orden de ene al cuadrado.

Por último, en la asignación de cursos en una escuela asignamos ene cursos a ene aulas y ene profesores distintos, respetando validez del aula y especialidad del profesor, buscando una sola solución. Usamos el vector escuela de registros con aula y profesor, junto a los vectores booleanos aulas asignadas y profesores asignados, que se marcan antes de bajar y se desmarcan al retroceder. Como hay ene niveles y hasta ene por ene parejas posibles en cada uno, la cota superior es ene al cuadrado elevado a ene, es decir, orden de ene elevado a dos ene.

## Resumen flash

Quédate con cuatro ideas clave. Primera, usa Vuelta Atrás en profundidad para hallar una o todas las soluciones factibles sobre un grafo implícito, reservando BFS para camino mínimo sin pesos y Ramificación y Poda para optimizar. Segunda, al buscar subconjuntos usa un vector booleano de tamaño ene para lograr orden de dos elevado a ene y evitar permutaciones. Tercera, desmarca los vectores globales al retroceder, salvo al buscar un único camino como en el robot. Cuarta, la cota superior es el árbol completo sin podar por el coste de completable si no es constante.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar lo aprendido.

Primera pregunta. En subconjuntos de suma dada de eme elementos entre ene números, ¿qué representación usas y qué cota superior obtienes frente a guardar los eme elegidos? Tómate unos segundos para pensarlo. ... ... Exacto. Un vector booleano de tamaño ene que decide si se coge o no cada elemento, logrando orden de dos elevado a ene en lugar de orden de ene factorial.

Segunda pregunta. En ciclos hamiltonianos, ¿cómo evitas duplicados por rotación y qué debes verificar al llegar al nivel ene? Piénsalo un momento. ... ... Muy bien. Fijas el vértice uno en la primera posición y empiezas en el nivel dos, compruebas al final la arista de cierre desde el último vértice hasta el uno, y desmarcas el vector incluidos al retroceder.

Tercera pregunta. En el robot del tornillo, ¿por qué el coste real es orden de ene al cuadrado frente a la cota teórica de cuatro elevado a ene al cuadrado? Tómate unos segundos. ... ... Eso es. Porque al buscar un solo camino no se desmarca la matriz de casillas exploradas, así que cada casilla se visita como máximo una vez.

Cuarta pregunta. Si un grafo tiene pesos en las aristas y te piden el ciclo hamiltoniano de coste mínimo, ¿usarías Vuelta Atrás? Piénsalo. ... ... Correcto, no: al pedir optimización con pesos debes usar Ramificación y Poda.

En el próximo episodio veremos precisamente Ramificación y Poda. Repasa estos patrones en papel y mucho ánimo con el estudio.
