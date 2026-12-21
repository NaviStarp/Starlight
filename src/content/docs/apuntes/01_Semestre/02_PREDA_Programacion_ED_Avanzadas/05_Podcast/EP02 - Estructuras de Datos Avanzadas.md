---
title: EP02 - Estructuras de Datos Avanzadas
editUrl: false
tags:
  - uned
  - informatica
  - preda
  - podcast
---

# Episodio 2. Estructuras de Datos Avanzadas

Hola, qué tal. Bienvenido al segundo episodio de Programación y Estructuras de Datos Avanzadas. Hoy abrimos la caja de herramientas que da vida a los esquemas algorítmicos. En el examen de la UNED tienes ciento veinte minutos sin material, con seis preguntas tipo test donde cada acierto suma uno, cada fallo resta cero coma tres y necesitas al menos tres puntos para que te corrijan el problema práctico. Este Tema dos es una mina de preguntas de test y la base del problema, porque elegir matriz o listas de adyacencia, o usar un montículo, decide el coste real de Dijkstra, Prim, Heapsort o Ramificación y Poda.

## Mapa del episodio

En este episodio recorreremos los tres bloques del tema con foco de examen. Empezaremos por los grafos, viendo definiciones, conectividad, matriz frente a listas de adyacencia, recorridos en profundidad y anchura, puntos de articulación y ordenación topológica. Pasaremos luego a los montículos, desmontando que estén ordenados, explicando por qué crearlos con hundir cuesta tiempo lineal y comparando binarios, binomiales y de Fibonacci. Cerraremos con las tablas hash, factor de carga, funciones y colisiones, conectándolo todo con el examen, un resumen flash y un mini quiz.

## Grafos desde cero, conectividad y memoria

Un grafo ge consta de un conjunto finito de vértices o nodos ene y un conjunto de pares llamados aristas en grafos no dirigidos o arcos en grafos dirigidos. Un bucle o lazo une un nodo consigo mismo. Un grafo simple no tiene bucles y admite como mucho una arista entre cada par de nodos, mientras que el multigrafo permite conexiones paralelas; si añadimos pesos, tenemos un grafo valorado. Apunta esta fórmula de test: en un grafo simple sin bucles de ene vértices, el máximo de aristas en uno no dirigido es ene por ene menos uno partido por dos, formando un grafo completo si las tiene todas, y en uno dirigido es el doble, ene por ene menos uno. Además, en no dirigidos hablamos de grado de un vértice y en dirigidos de grado de entrada y de salida.

Un camino es una secuencia de aristas cuya longitud es su número de aristas; si no repite aristas es un camino simple, un ciclo empieza y termina en el mismo nodo y un grafo sin ciclos es acíclico. Un árbol libre es un grafo no dirigido, conexo y acíclico, sin raíz ni orden entre hijos. En conectividad, un grafo no dirigido es conexo si hay camino entre cualquier par de nodos, y cada subgrafo conexo maximal es una componente conexa. En dirigidos hay tres niveles: débilmente conexo si al quitar las flechas es conexo; unilateralmente conexo si para todo par u y uve existe camino de u a uve o de uve a u; y fuertemente conexo si hay camino en ambos sentidos. Por fe de erratas, recuerda que las componentes fuertemente conexas forman una partición de los vértices, así que un nodo aislado puede ser su propia componente.

En memoria, para ene nodos y a aristas elegimos entre dos estructuras. La matriz de adyacencia ocupa theta de ene al cuadrado; crear el grafo, añadir o borrar aristas y consultar adyacencia cuesta orden constante, mientras que añadir o borrar vértices y listar adyacentes cuesta orden de ene. Las listas de adyacencia ocupan theta de ene más a; crear el grafo y añadir vértices o aristas cuesta orden constante, listar adyacentes depende del grado, consultar adyacencia o borrar una arista cuesta orden de ene y borrar un vértice orden de ene más a. En resumen: matriz para grafos densos o adyacencia en tiempo constante; listas para grafos dispersos.

## Recorridos, puntos de articulación y orden topológico

Ambos recorridos clásicos comparten el mismo coste temporal: orden de ene al cuadrado con matriz y orden de ene más a con listas. El recorrido en profundidad o DFS usa una pila o recursión, profundiza por el primer vecino no visitado antes de retroceder y equivale a un preorden. Genera un árbol de recubrimiento si el grafo es conexo, o un bosque si no lo es. Ojo a las aristas fuera del árbol: en grafos no dirigidos solo hay aristas de retroceso hacia un antecesor o descendiente, mientras que en dirigidos pueden ser de retroceso, de avance hacia un descendiente o de cruce entre ramas sin relación ancestral.

El recorrido en anchura o BFS emplea una cola primero en entrar primero en salir y avanza por capas concéntricas según la distancia a la raíz. En grafos no ponderados garantiza siempre el camino más corto en número de aristas. Y apunta esta trampa: en grafos dirigidos infinitos o espacios de estados, como pasar de dos a cuatro multiplicando por tres o dividiendo entre dos entera, BFS halla la solución mínima mientras que DFS puede perderse por una rama infinita.

De DFS salen los puntos de articulación, vértices cuya caída desconecta el grafo o aumenta sus componentes. Un grafo conexo sin ellos es biconexo y tiene conectividad ka mayor o igual que dos. Para detectarlos numeramos los nodos en preorden en el vector num orden y calculamos en postorden el valor bajo de uve como el mínimo entre su propio num orden, el num orden de destinos alcanzados por aristas de retroceso desde uve, y el valor bajo de sus hijos en el árbol de recubrimiento. Memoriza la regla: la raíz es punto de articulación si tiene más de un hijo en el árbol; cualquier otro nodo uve lo es si algún hijo doble uve tiene valor bajo mayor o igual que num orden de uve.

Finalmente, la ordenación topológica se aplica solo a grafos dirigidos acíclicos para modelar dependencias, como prerrequisitos de asignaturas. Todo grafo dirigido acíclico tiene al menos una ordenación lineal válida, calculable con el algoritmo de Kahn en orden de ene más a: encolas los nodos con grado entrante cero, vas desencolando y asignando orden, eliminas sus arcos salientes y encolas los sucesores cuyo grado entrante pase a cero.

## Montículos binarios, creación lineal y variantes avanzadas

Un montículo binario implementa colas de prioridad sobre un vector te de uno a ene con dos leyes. La estructural exige un árbol binario balanceado y completo, con todos los niveles llenos salvo quizá el último completado de izquierda a derecha. La de montículo exige en máximos que cada padre sea mayor o igual que sus hijos, y en mínimos menor o igual. Trampa estrella de test: un montículo no es un vector ordenado, solo garantiza tener el máximo o mínimo en la cima, la posición uno. Con indexación desde uno, para cualquier índice i su hijo izquierdo está en dos por i, el derecho en dos por i más uno, su padre en i div dos y los nodos de profundidad ka ocupan desde dos elevado a ka hasta dos elevado a ka más uno menos uno.

El registro montículo guarda el vector te, el contador ce de elementos actuales y la capacidad máxima. Crear un montículo vacío, comprobar si está vacío o consultar primero cuesta orden constante. Al insertar incrementamos ce, colocamos el dato al final y llamamos a flotar en orden logarítmico de ene, subiéndolo mientras supere a su padre. Al extraer con obtener cima guardamos la cima, subimos el último elemento a la posición uno, decrementamos ce y llamamos a hundir en orden logarítmico, intercambiándolo con el mayor de sus hijos. Por fe de erratas, hundir recibe el montículo completo y no solo el vector, porque necesita leer ce.

Para crear un montículo desde un vector hay dos métodos. Llamar a flotar desde dos hasta ene cuesta ene por logaritmo de ene. Pero crea montículo lineal asigna el vector y fija ce igual a ene antes del bucle, como recuerda la fe de erratas, y llama a hundir desde ene div dos hacia atrás hasta uno. Empieza en ene div dos porque la otra mitad son hojas ya válidas, y al sumar los descensos se acota por ene menos logaritmo de ene menos uno, costando orden lineal de ene. Con esta creación lineal más ene extracciones nace Heapsort, de Williams y Floyd, que ordena en ene por logaritmo de ene incluso en el caso peor.

Completa el bloque con dos variantes. El montículo binomial agrupa árboles binomiales de orden ka, con altura ka, raíz de grado ka y dos elevado a ka nodos; hay un árbol por cada bit a uno de ene, así trece en binario, uno uno cero uno, usa órdenes tres, dos y cero. Todas sus operaciones cuestan orden logarítmico. El montículo de Fibonacci usa listas circulares por niveles, con grado máximo logarítmico y al menos el número de Fibonacci ka más dos nodos en un subárbol de grado ka. Fusiona listas en orden constante, logra inserción y extremo en orden constante amortizado y borra en orden logarítmico amortizado aunque su peor caso sea lineal, mejorando Prim y Dijkstra.

## Tablas de dispersión y resolución de colisiones

Una tabla hash guarda un subconjunto pequeño de claves de un dominio gigante, como miles de DNIs frente a cien millones posibles, buscando acceso medio en orden constante. La función hash hache es no inyectiva y proyecta cada clave ka en una tabla de tamaño eme mucho menor que el dominio, haciendo inevitables las colisiones entre claves distintas. Como ilustra la paradoja del cumpleaños, con veintitrés personas la probabilidad de coincidencia ya es del cincuenta coma siete por ciento, así que las colisiones aparecen mucho antes de llenar la tabla. Por eso una buena función hash busca reparto uniforme, cálculo en tiempo constante o logarítmico y efecto avalancha, además de sentido único en criptografía.

El factor de carga delta es ene elementos entre eme, tamaño de tabla. En hashing cerrado delta va de cero a uno y mide la probabilidad de colisión bajo uniformidad; en hashing abierto puede superar uno y mide la longitud media de las listas. Conviene mantener delta menor que cero coma cinco. Destacan cuatro funciones hash: módulo con eme primo evitando potencias de dos o diez; cuadrado tomando bits o dígitos centrales como el treinta y nueve de cinco mil seiscientos setenta y ocho al cuadrado; plegado con o exclusivo, ágil en texto aunque hace colisionar permutaciones; y multiplicación usando la parte entera de eme por la parte fraccionaria de ka por fi, con la razón áurea cero coma seiscientos dieciocho.

Ante colisiones hay dos familias. En hashing abierto usamos memoria externa: cubetas con ranuras fijas, encadenamiento directo con listas, pilas o colas, o un modelo combinado; por fe de erratas, con cola se inserta al final y con pila por la cabeza. En hashing cerrado todo vive dentro de la tabla probando huecos con i desde cero. El recorrido lineal suma i módulo eme y sufre agrupaciones primarias. El cuadrático suma ce uno por i más ce dos por i al cuadrado módulo eme con ce dos distinto de cero, dispersando mejor aunque, incluso con eme primo, solo visita la mitad más uno de las celdas (exigiendo factor de carga menor que cero coma cinco). El doble hashing suma a hache uno de ka el producto de i por hache dos de ka módulo eme, exigiendo que hache dos sea distinto de cero, distinto de hache uno y primo relativo con eme, algo garantizado si eme es primo y hache dos cae entre uno y eme menos uno.

## Conexión con los esquemas algorítmicos y trampas de examen

En el problema verás estas estructuras por todas partes. Para caminos mínimos sin pesos o en grafos infinitos usarás BFS; con pesos positivos desde un origen, Dijkstra con listas y montículo baja a ene más a por logaritmo de ene; y para todos los pares usarás Floyd en orden cúbico si es denso o ene veces Dijkstra con montículo si es disperso. En árboles de recubrimiento mínimo, Prim con matriz rinde en ene al cuadrado en densos, y Kruskal o Prim con listas y montículo en orden de a por logaritmo de ene en dispersos. En Ramificación y Poda, como la mochila o el viajante de comercio, los nodos vivos viven en un montículo. Por último, no confundas nombres: hashing abierto usa estructuras externas y hashing cerrado sondea dentro de la tabla.

## Resumen flash

Quédate con tres ideas clave antes del examen. Primera, usa matriz de adyacencia en espacio cuadrático para grafos densos y listas en ene más a para dispersos; BFS halla caminos mínimos sin pesos incluso en grafos infinitos, mientras que DFS detecta puntos de articulación si la raíz tiene más de un hijo o algún hijo cumple valor bajo mayor o igual que num orden del padre. Segunda, un montículo binario no está ordenado globalmente y crea montículo lineal cuesta orden de ene aplicando hundir desde ene div dos hasta uno. Tercera, en tablas hash mantén el factor de carga por debajo de cero coma cinco y recuerda que el doble hashing exige un paso distinto de cero, distinto de la primera función y primo relativo con el tamaño de tabla.

## Mini-quiz de repaso

Vamos con cuatro preguntas habladas para fijar ideas. Primera. En un grafo simple dirigido de diez vértices sin bucles, cuál es el máximo de arcos y cuál sería si fuera no dirigido. Tómate unos segundos para pensarlo. Exacto: noventa arcos si es dirigido y cuarenta y cinco aristas si es no dirigido.

Segunda pregunta. Al construir un montículo de mil elementos con crea montículo lineal, qué operación aplicas y desde qué índice hacia cuál recorres. Piénsalo un instante. Muy bien: aplicas hundir recorriendo desde quinientos hasta uno hacia atrás, tras haber inicializado el registro montículo con el vector y su tamaño.

Tercera pregunta. En puntos de articulación con DFS, cuándo es punto de articulación un vértice uve distinto de la raíz. Date un par de segundos. Eso es: cuando tiene al menos un hijo doble uve cuyo valor bajo es mayor o igual que num orden de uve.

Cuarta pregunta. Qué tres requisitos exige la segunda función en doble hashing con una tabla de tamaño trece. Tómate un momento. Perfecto: ser distinta de cero, distinta de la primera función y prima relativa con trece, es decir, cualquier entero entre uno y doce.

Buen trabajo hoy. Repasa estas claves en voz alta y nos escuchamos en el Episodio tres para entrar en los algoritmos voraces.
