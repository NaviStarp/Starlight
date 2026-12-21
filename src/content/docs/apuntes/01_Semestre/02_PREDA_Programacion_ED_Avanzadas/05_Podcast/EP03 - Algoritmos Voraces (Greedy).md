---
title: EP03 - Algoritmos Voraces (Greedy)
editUrl: false
tags:
  - uned
  - informatica
  - preda
  - podcast
---

# Episodio 3. Algoritmos Voraces (Greedy)

Bienvenido de nuevo a tus sesiones de repaso en audio de Programación y Estructuras de Datos Avanzadas. Hoy abordamos el Tema 3, dedicado a los algoritmos voraces, conocidos en inglés como greedy. Si preparas el examen de la UNED, ten esto muy presente: es un tema clave tanto para el test como para el problema de desarrollo. Recuerda el formato: seis preguntas tipo test donde cada fallo resta cero coma tres y necesitas al menos tres puntos para que te corrijan el problema, en dos horas sin material. Por eso no puedes caer en sus trampas típicas, como confundir cuándo garantiza el óptimo o fallar la complejidad según la estructura de datos.

La intuición voraz es sencilla: en cada paso tomas la decisión local más prometedora sin mirar atrás. Es como hacer una compra rápida metiendo en la cesta lo más rentable de cada pasillo sin retroceder jamás. A veces da el resultado perfecto en tiempo récord y otras te encierra en una mala solución. Hoy vamos a distinguir exactamente cuándo ocurre cada caso.

## Mapa del episodio

Recorreremos cinco bloques. Empezaremos con el esquema general voraz y la devolución de cambio con monedas. En el segundo bloque veremos árboles de recubrimiento mínimo en grafos con Prim y Kruskal. En el tercero estudiaremos caminos mínimos desde un origen con Dijkstra y su condición sobre los pesos. En el cuarto pasaremos a la planificación de tareas y al almacenamiento en cintas, destacando la planificación con plazos. En el quinto cerraremos con la mochila fraccionable y tres problemas aplicados: conectividad en red densa, camionero con prisa y robot en circuito. Terminaremos con un resumen flash y un mini-quiz de recuerdo activo.

## El esquema voraz y la trampa de las monedas

Un algoritmo voraz resuelve problemas de optimización construyendo la solución paso a paso con decisiones locales irrevocables. Nunca se deshace una decisión tomada: quien entra en la solución se queda hasta el final, y quien se rechaza no vuelve a evaluarse. Por eso son muy rápidos, aunque exigen siempre demostrar formalmente su optimalidad por inducción, reducción al absurdo, intercambio o conjuntos prometedores.

El esquema maneja el conjunto inicial de candidatos c, el conjunto de seleccionados sol, inicialmente vacío, y los rechazados. Necesitamos tres funciones: solución sobre sol, para saber si ya es completa; factible sobre sol unido con un candidato x, para comprobar si sigue siendo completable respetando las restricciones; y seleccionar sobre c, que escoge el candidato más prometedor según la función objetivo. En cada iteración, mientras queden candidatos y falte solución, elegimos el mejor x, lo retiramos de c de inmediato —nota importante de la fe de erratas del libro— y, si al unirlo con sol sigue siendo factible, lo incorporamos definitivamente.

La devolución de cambio muestra sus dos caras. Si debes devolver una cantidad C con el menor número de monedas ilimitadas y los valores son potencias consecutivas de una base m mayor que uno, como uno, dos, cuatro y ocho, coger siempre la moneda mayor posible logra el óptimo en coste lineal orden de n por la unicidad de la representación en base m.

Con monedas arbitrarias, en cambio, falla. Con monedas de uno, quince y veinticinco para devolver treinta y cinco, el voraz coge veinticinco y diez de uno, once monedas, frente al óptimo de dos de quince y cinco de uno, siete monedas. Y sin moneda de uno, con cuatro, diez y veinticinco para cuarenta y uno, suma treinta y cinco y fracasa sin hallar solución aunque una de veinticinco y cuatro de cuatro sí la daban. Para monedas arbitrarias hay que usar Programación Dinámica del Tema 5. Aunque existen voraces heurísticos para soluciones subóptimas, aquí exigimos optimalidad exacta.

## Grafos con árboles de recubrimiento mínimo: Prim y Kruskal

Pasamos a los grafos. Dado un grafo conexo no dirigido con n vértices, a aristas y pesos mayores o iguales que cero, un árbol de recubrimiento mínimo es un subconjunto de n menos uno aristas que conecta todos los vértices con suma mínima de pesos.

Trampa clásica de test: el árbol de recubrimiento mínimo no es necesariamente único. Si hay aristas con pesos iguales o cero, pueden existir varios árboles con el mismo coste mínimo total.

El algoritmo de Prim empieza con un nodo cualquiera en el conjunto de nodos conectados NA y el árbol vacío. En cada paso añade la arista más barata que une un nodo de NA con otro fuera de NA, incorporando ese vértice. En su implementación detallada usamos dos vectores: nodo mínimo, con el vecino conectado más cercano a cada vértice exterior, y coste mínimo, con ese peso, marcando menos uno cuando el nodo entra en NA. En cada una de las n menos una iteraciones buscamos el coste mínimo no negativo menor, añadimos la arista, marcamos menos uno y actualizamos los nodos restantes si el recién llegado acorta su distancia. Con matriz o vectores cuesta orden de n al cuadrado; con listas de adyacencia y montículo de mínimos cuesta orden de a por logaritmo de n.

Su optimalidad usa el lema del conjunto prometedor: un conjunto extensible a un árbol óptimo sigue siendo prometedor si añades la arista más barata saliente de NA. Si no estuviera en ese árbol óptimo, añadirla cerraría un ciclo con otra arista saliente de NA de peso mayor o igual; al cambiarlas mantienes un árbol óptimo.

El algoritmo de Kruskal ordena todas las aristas de menor a mayor peso y parte de n componentes conexas individuales. Recorre las aristas ordenadas: si unen componentes distintas, acepta la arista y fusiona ambas componentes con conjuntos disjuntos; si ya están en la misma componente, la rechaza porque formaría ciclo. Termina al reunir n menos uno aristas. Se demuestra con el mismo lema del conjunto prometedor y cuesta orden de a por logaritmo de n por la ordenación.

Regla clave de examen: en grafos densos conviene Prim con matriz en orden de n al cuadrado; en grafos dispersos conviene Kruskal o Prim con montículo en orden de a por logaritmo de n.

## Camino más corto desde un origen: el algoritmo de Dijkstra

El algoritmo de Dijkstra calcula la distancia mínima desde un origen hasta todos los nodos en un grafo dirigido y ponderado, o hasta un destino concreto si se detiene al extraerlo.

Alerta máxima de examen: todos los pesos deben ser mayores o iguales que cero. Con aristas negativas, Dijkstra no garantiza el óptimo porque asume que alargar un camino nunca lo abarata. Para todos los pares con pesos negativos sin ciclos negativos se usa Floyd de Programación Dinámica; sin pesos, búsqueda en anchura.

Dijkstra mantiene un conjunto S de nodos con distancia definitiva, inicialmente el origen, y un conjunto C de pendientes. Un camino especial sale del origen pasando solo por nodos intermedios de S. El vector especial guarda el camino especial más corto hasta cada nodo y predecesor permite reconstruir la ruta.

Tras inicializar especial desde el origen, mientras quede más de un nodo en C, elegimos el vértice v de C con menor valor especial, lo sacamos de C —otra fe de erratas del libro— y relajamos cada w de C: si especial de v más la distancia de v a w mejora especial de w, actualizamos ambos vectores. Por inducción, especial es exacto en S y óptimo especial fuera; al sacar al menor v de C, ningún desvío por otro x de C puede mejorar al no haber pesos negativos.

Con matriz cuesta orden de n al cuadrado, ideal para grafos densos. Con listas de adyacencia y montículo de mínimos, extrayendo n menos dos veces y ejecutando hasta a operaciones flotar, cuesta orden de n más a por logaritmo de n, excelente en dispersos pero orden de n al cuadrado por logaritmo de n en densos.

## Planificación de tareas y soporte secuencial

Pasamos a la planificación. Para minimizar el tiempo en el sistema de n clientes en un servidor, el primer cliente suma su duración n veces al tiempo total, el segundo n menos una veces y el último una. Por tanto, lo óptimo es ordenar por tiempo de servicio no decreciente, de menor a mayor. Se demuestra por intercambio y cuesta orden de n por logaritmo de n. Con a servidores iguales, ordenamos igual y repartimos cíclicamente al menos cargado, asignando al servidor j los clientes j, j más a, j más dos a, como en asistencia a incidencias con expertos.

Exactamente igual funciona el almacenamiento óptimo en soporte secuencial: en una cinta ordenamos por longitud creciente en orden de n por logaritmo de n; con m cintas repartimos cíclicamente según el índice módulo m.

En la planificación con plazos para una máquina y n tareas de duración unitaria, cada tarea tiene plazo límite y beneficio positivos. Cuidado con la trampa de mezclar ordenaciones: para seleccionar candidatos ordenamos por beneficio decreciente, pero para verificar factibilidad aplica el lema tres tres uno: un conjunto es factible si y solo si al ordenarlo por plazo límite no decreciente ninguna tarea vence su plazo.

Insertando ordenado y desplazando elementos cuesta orden de n al cuadrado. La versión mejorada baja a orden de n por logaritmo de n colocando cada tarea aceptada en el último hueco libre menor o igual que el mínimo entre n y su plazo límite, usando conjuntos disjuntos donde el hueco cero indica rechazo.

## Mochila fraccionable y problemas aplicados del temario

En la mochila fraccionable con capacidad M y n objetos positivos, ni maximizar valor ni minimizar peso garantizan el óptimo. El teorema tres cinco uno demuestra que hay que ordenar por valor específico decreciente, es decir, valor entre peso, en orden de n por logaritmo de n, cogiendo enteros los mejores y fraccionando el último hasta llenar M. Trampa reina de la asignatura: en la mochila cero uno de objetos indivisibles el voraz no sirve; requiere Programación Dinámica o Ramificación y Poda.

Cerramos con tres problemas aplicados del libro. En mantenimiento de conectividad de ocho nodos todos conectados con coste producto módulo seis, al ser un grafo denso usamos matriz de adyacencia y Prim. En mensajería urgente o camionero con prisa, un vehículo con autonomía de n kilómetros minimiza paradas avanzando siempre hasta la gasolinera más lejana alcanzable; se prueba por intercambio y cuesta orden de G, lineal en las gasolineras. Y en el robot en circuito con obstáculos, origen R y salida S, modelamos un grafo dirigido donde entrar a cada casilla cuesta su energía, cero en R y S e infinito en obstáculos, y aplicamos Dijkstra desde R parando al extraer S.

## Resumen flash

Grábate cuatro ideas clave. Primera, el voraz toma decisiones irrevocables y exige demostración; funciona en monedas de potencias consecutivas y en la mochila fraccionable por valor entre peso, pero falla en monedas arbitrarias y en la mochila cero uno. Segunda, el árbol de recubrimiento mínimo no siempre es único; usa Prim con matriz en densos y Kruskal en dispersos. Tercera, Dijkstra cuesta orden cuadrático en matriz o orden de n más a por logaritmo de n con montículo, pero prohíbe pesos negativos. Cuarta, en planificación con plazos seleccionas por beneficio decreciente, compruebas por plazo creciente y bajas a orden de n por logaritmo de n ubicando en el último hueco libre con conjuntos disjuntos.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas. Haz una pausa mental antes de la respuesta.

Primera pregunta. En la mochila cero uno con objetos indivisibles, ¿garantiza el óptimo ordenar por valor entre peso decreciente? Tómate unos segundos... ... No, rotundamente no. Ese criterio solo vale en la mochila fraccionable; en la cero uno hace falta Programación Dinámica o Ramificación y Poda.

Segunda pregunta. Tienes un grafo conexo no dirigido muy denso y buscas su árbol de recubrimiento mínimo con la mejor eficiencia. ¿Eliges Kruskal o Prim con matriz? Piénsalo un momento... ... Exacto, Prim con matriz de adyacencia en orden de n al cuadrado, frente al orden de n al cuadrado por logaritmo de n de Kruskal.

Tercera pregunta. En planificación con plazos unitarios mejorada a orden de n por logaritmo de n, ¿en qué orden recorres tareas y dónde colocas cada aceptada? Date unos segundos... ... Muy bien, recorres por beneficio decreciente y colocas cada aceptada en el último instante libre menor o igual que el mínimo entre n y su plazo límite con conjuntos disjuntos.

Cuarta pregunta. En un grafo dirigido con alguna arista negativa sin ciclos negativos, ¿puedes aplicar Dijkstra desde un origen? Piénsalo un instante... ... Correcto, no puedes. Dijkstra exige pesos mayores o iguales que cero.

Con esto dominas el Tema 3 y sus trampas de examen. Sigue repasando con constancia y mucho ánimo en el próximo episodio.
