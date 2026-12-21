---
title: EP07 - Ramificación y Poda (Branch and Bound)
editUrl: false
tags:
  - uned
  - informatica
  - preda
  - podcast
---

# Episodio 7. Ramificación y Poda (Branch and Bound)

Hola, qué tal estás. Bienvenido al episodio siete de Programación y Estructuras de Datos Avanzadas. Hoy cerramos los grandes esquemas algorítmicos con la técnica que suele decidir la nota del examen en la UNED: la ramificación y poda, conocida en inglés como Branch and Bound.

En la prueba presencial tienes ciento veinte minutos sin material, seis preguntas tipo test donde acierto suma uno y fallo resta cero con tres, y necesitas tres puntos para que te corrijan el problema. Ese problema suele ser una optimización donde el voraz falla y la programación dinámica no cabe. Si dominas las cotas y montículos de este tema, tienes medio examen ganado.

## Mapa del episodio

Recorreremos cuatro bloques. Primero veremos el planteamiento general, qué distingue la ramificación y poda de la vuelta atrás y cómo interactúan las estimaciones optimista, pesimista y la cota global. En el segundo veremos los dos problemas de maximización: mochila entera cero uno y cursos de formación. En el tercero pasaremos a minimización, con la pastelería y el viajante de comercio. En el cuarto cerraremos con la distancia de edición con costes variables y una brújula para elegir esquema en el examen.

## Planteamiento general, diferencias con vuelta atrás y cotas

El esquema de ramificación y poda, de Land y Doig en mil novecientos sesenta, resuelve problemas de optimización, maximizar o minimizar, sobre grafos dirigidos implícitos cuando no existe voraz válido ni programación dinámica eficiente.

En el test siempre preguntan sus tres diferencias frente a la vuelta atrás del tema seis. Primera, el objetivo: vuelta atrás busca una o todas las soluciones factibles, mientras que ramificación y poda busca la solución óptima. Segunda, el orden de exploración: vuelta atrás recorre en profundidad según se generan los hijos, mientras que ramificación y poda es una búsqueda informada que expande siempre el nodo vivo más prometedor usando una cola de prioridad con montículo. Usamos montículo de mínimos para minimizar y montículo de máximos para maximizar. Tercera, la doble poda: además de podar por factibilidad cuando se violan restricciones, poda por cota cuando una rama ni en el mejor caso puede superar lo que ya tenemos asegurado.

Piensa en organizar una mudanza buscando el menor precio. Antes de pedir el detalle final, calculas por lo bajo cuánto costaría sin recargos: esa es la estimación optimista, el mejor valor teórico alcanzable desde un nodo, cota inferior al minimizar y superior al maximizar. Ordena el montículo y decide cuándo podar. Su pareja es la estimación pesimista, el valor garantizado de una solución factible válida desde ese nodo, que permite inicializar y estrechar la cota global antes de llegar a las hojas.

Regla de oro de examen: la estimación optimista debe ser siempre una cota válida del óptimo alcanzable desde ese nodo. Nunca puede ser peor que la mejor solución real descendiente, o podarías el óptimo.

Ojo a una trampa sutil de empate. En minimización podas si la estimación optimista es mayor estricto que la cota global. Solo podas con mayor o igual cuando esa cota corresponde a una mejor solución completa ya guardada. Si viene de una estimación pesimista sin haber guardado solución real, mantén menor o igual para no perder el óptimo en un empate. En maximización es análogo podando por menor estricto.

Visualiza el esquema para minimización: creas un montículo de mínimos por estimación optimista, inicializas la cota con la estimación pesimista de la raíz e insertas la raíz. Mientras el montículo no esté vacío y la estimación optimista de la cima sea menor o igual que la cota, extraes la cima y recorres sus hijos válidos. Si un hijo es solución y su coste es menor o igual que la cota, actualizas cota y mejor solución. Si aún no es solución pero su estimación optimista es menor o igual que la cota, lo insertas y, si su estimación pesimista mejora la cota, la estrechas.

## La mochila entera y los cursos de formación

En nuestro segundo bloque abordamos dos problemas de maximización, ambos con montículo de máximos, árbol binario y cota superior de orden de dos elevado a ene.

El primero es la mochila entera o cero uno: ene objetos indivisibles con pesos y valores, y capacidad pe. Preprocesamiento obligatorio: ordenar los objetos en orden decreciente de valor específico, valor entre peso. En cada nivel decidimos meter el objeto siguiente si cabe, o no meterlo. La estimación optimista aplica el voraz de la mochila fraccionable desde ese punto, llenando la capacidad restante y fraccionando el primero que no quepa entero.

Truco de implementación: al incluir el objeto siguiente, su estimación optimista coincide con la del padre, porque el padre ya asumía que entraba al ser el siguiente de mayor valor específico. Al hijo que incluye no se le recalcula; al que excluye, sí. La estimación pesimista mete desde ahí solo objetos que quepan enteros.

El segundo problema es la selección de cursos de formación, cada uno con beneficio, duración y fecha límite, buscando máximo beneficio terminando cada curso antes de su plazo. Preprocesamiento imprescindible: ordenar por fecha tope creciente, pues todo conjunto admisible es ejecutable en orden creciente de fechas límite.

En cada etapa decidimos impartir el curso siguiente, si el tiempo acumulado más su duración no supera su fecha tope, o descartarlo. Si lo impartimos, su estimación optimista puede llegar a disminuir respecto al padre, aunque se reutiliza como cota superior válida más holgada. Si lo descartamos, recalculamos y seguimos solo si es mayor o igual que la cota. La estimación optimista suma al beneficio los beneficios de los cursos pendientes que quepan individualmente tras el tiempo actual, sin acumular sus duraciones entre sí. La estimación pesimista sí acumula la duración al incluir cada curso, dando una planificación factible voraz.

## La pastelería y el viajante de comercio

Pasamos al tercer bloque con dos problemas de minimización: ambos usan montículo de mínimos y exploran permutaciones con cota superior de orden de ene factorial.

Primero, asignación de tareas en la pastelería: ene pasteleros deben preparar ene pedidos, uno cada uno, con una matriz de costes según el pastelero y el tipo de pastel. ¿Por qué falla el voraz? El libro da un contraejemplo clásico con cinco pasteleros y cinco pedidos: el algoritmo voraz asigna una combinación de coste veintiséis, mientras que el óptimo cuesta veinte.

Al ramificar para el pedido ka más uno, generamos un hijo por cada pastelero aún no asignado, teniendo ene menos ka hijos en el nivel ka. La estimación optimista suma al coste acumulado el coste mínimo de cualquier pastelero para cada pedido pendiente, sin importar si ese pastelero ya está asignado. La estimación pesimista suma en su lugar el coste máximo de cada pedido pendiente.

Ahora atentos a la trampa estrella del tema siete: el viajante de comercio. Dado un grafo ponderado con matriz de adyacencia usando infinito si no hay arista, buscamos el ciclo hamiltoniano de coste mínimo saliendo y volviendo al vértice uno.

Cada nodo guarda la ruta, los visitados, el nivel ka y el coste acumulado, partiendo del vértice uno con nivel uno y coste cero. La estimación optimista es el coste acumulado más ene menos ka más uno por la arista mínima del grafo: faltan ene menos ka aristas para visitar las ciudades restantes más una arista de vuelta al vértice uno.

Detalle crítico de examen: un grafo cualquiera puede no tener ningún ciclo hamiltoniano. Por eso nunca inicialices la cota con una estimación pesimista arbitraria antes de hallar una ruta real. La cota arranca en infinito y solo poda cuando aparece la primera ruta completa válida, con ka igual a ene y arista de regreso al vértice uno. Una cota pesimista falsa podría descartar la única solución válida o asumir que existe ciclo sin haberlo.

## Distancia de edición y brújula para el examen

En el cuarto bloque cerramos con la distancia de edición con costes variables: transformar la cadena equis de longitud ene en y griega de longitud eme minimizando el coste, donde borrar cuesta ce be, insertar ce i y sustituir ce ese. Usa montículo de mínimos y su cota superior es orden de tres elevado a eme.

Cada nodo guarda la cadena actual, su longitud, la posición ka hasta donde coincide con el destino y el coste acumulado. Si el carácter siguiente ya coincide, genera un único hijo sin coste extra, porque nunca conviene operar si ya son iguales. Si no coinciden, abre hasta tres hijos: borrado, si el carácter posterior coincide con el buscado, sumando ce be y restando uno a la longitud; sustitución, cambiando el carácter por el destino y sumando ce ese sin cambiar la longitud; e inserción, si la longitud actual es menor que eme, insertando el carácter buscado, sumando ce i y sumando uno a la longitud.

Para la estimación optimista suponemos que todo lo restante coincide y solo ajustamos la diferencia de longitudes: si la cadena actual es más corta que la destino, multiplicamos la diferencia por ce i; si es mayor o igual, por ce be. Para la pesimista suponemos borrar todo lo que queda de la cadena actual e insertar todo lo que falta de la destino.

Como brújula de examen ante problemas hermanos, fija la vista en las pistas del enunciado. En la mochila: objetos fraccionables piden voraz en ene por logaritmo de ene; indivisibles con volúmenes enteros pequeños piden programación dinámica en ene por uve; indivisibles con pesos reales o capacidad enorme piden ramificación y poda. En distancia de edición: tanto costes unitarios como costes variables se resuelven de forma exacta con programación dinámica en ene por eme (ten en cuenta que la versión de ramificación y poda del libro presenta tres defectos algorítmicos y cota tres elevado a eme). Y en ciclos hamiltonianos: buscar uno o todos sin pesos es vuelta atrás; buscar el mínimo con pesos es ramificación y poda.

## Resumen flash

Condensemos el tema en cuatro ideas clave. Primera, la ramificación y poda optimiza explorando siempre el nodo vivo más prometedor con un montículo de mínimos al minimizar y de máximos al maximizar, aplicando poda por factibilidad y por cota. Segunda, una estimación optimista válida jamás puede ser peor que el óptimo real alcanzable desde ese nodo. Tercera, en maximización como la mochila cero uno y los cursos de formación es obligatorio ordenar previamente los datos, y la rama que incluye el elemento hereda la estimación optimista del padre. Cuarta, en el viajante de comercio la cota global arranca en infinito porque podría no existir ningún ciclo hamiltoniano.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas de recuerdo activo para afianzar lo estudiado.

Primera pregunta. En el examen aparece una mochila cero uno con pesos reales decimales. ¿Qué esquema y qué montículo eliges? Tómate unos segundos para pensarlo... ... Exacto, con pesos reales no cabe tabla de programación dinámica, así que aplicas ramificación y poda con montículo de máximos y estimación optimista mediante mochila fraccionable voraz.

Segunda pregunta. En minimización inicializas la cota con la estimación pesimista de la raíz sin solución guardada. ¿Podas un hijo cuya estimación optimista empata con esa cota? Piénsalo un momento... ... Muy bien, no lo podas. Debes mantener menor o igual porque si empatan y podaras sin solución real guardada, te quedarías sin resultado.

Tercera pregunta. En el viajante de comercio, ¿por qué multiplicamos la arista mínima por ene menos ka más uno y en qué valor arranca la cota? Tómate un segundo... ... Eso es: faltan ene menos ka aristas para recorrer las ciudades restantes más una de regreso al vértice uno, y la cota arranca en infinito.

Cuarta pregunta. En distancia de edición, ¿cuántos hijos genera un nodo si el carácter siguiente ya coincide con el destino? Piénsalo bien... ... Correcto, un único hijo sin coste adicional, porque si coinciden nunca interesa borrar, insertar ni sustituir.

Con esto tienes el tema siete y toda la serie de PREDA perfectamente armados. Repasa las cotas de los cinco problemas, vigila las trampas de empate y grafos sin ciclo, y ve con seguridad al examen. Mucho ánimo y éxitos en la convocatoria.
