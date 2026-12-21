---
title: EP05 - Funciones de Varias Variables Reales
editUrl: false
tags:
  - uned
  - informatica
  - fmi
  - podcast
---

# Episodio 5. Funciones de Varias Variables Reales

Hola, qué tal. Bienvenido al quinto episodio de Fundamentos Matemáticos de la Informática. Hoy damos un salto dimensional clave. Hasta ahora caminábamos por una carretera recta con funciones de una sola variable, pero en informática casi todo depende de múltiples factores a la vez: desde los miles de pesos de una red neuronal hasta el coste de un sistema con varios parámetros. De eso va la Unidad Didáctica 5: de moverse por paisajes multidimensionales.

En el examen de la UNED este tema pesa muchísimo. En el esquema habitual de cuatro ejercicios, el cuarto vale dos de los nueve puntos totales y se dedica a varias variables o integrales dobles, normalmente dándote a elegir entre dos apartados. Teniendo en cuenta que necesitas al menos un tres con seis para sumar el punto de la evaluación continua, dominar estas ideas sin caer en sus trampas típicas te asegura un colchón estratégico fantástico.

## Mapa del episodio

En este paseo vamos a cubrir cinco paradas, sin recitar fórmulas largas, centrándonos en la intuición geométrica y los avisos de examen. Empezaremos con la estructura métrica y la topología básica del espacio multidimensional. Después veremos los límites, la continuidad y el teorema de Weierstrass. En el tercer bloque entraremos en la diferenciabilidad: derivadas direccionales, gradiente, jacobiana, regla de la cadena y plano tangente. En el cuarto exploraremos la curvatura con la matriz hessiana, las formas cuadráticas y Taylor de orden dos. Y cerraremos con los extremos relativos, los puntos de silla y la convexidad. Vamos allá.

## El escenario multidimensional y su topología

Para hacer cálculo en varias dimensiones primero necesitamos medir distancias y ángulos. Todo parte del producto escalar de dos vectores, que suma los productos de sus coordenadas pareja a pareja. De ahí definimos la norma euclídea, es decir, la longitud de un vector como raíz cuadrada de la suma de sus cuadrados, y la distancia entre dos puntos como la longitud del vector que los separa.

Entre producto escalar y longitudes manda la desigualdad de Cauchy Schwarz: el producto escalar en valor absoluto nunca supera al producto de las longitudes, porque depende del coseno del ángulo entre ambos vectores. Solo se alcanza la igualdad cuando apuntan exactamente en la misma dirección o en sentidos opuestos.

Con la distancia construimos la bola: una esfera centrada en un punto con radio positivo. Si la distancia al centro es estrictamente menor que el radio, tenemos una bola abierta, como una naranja sin piel; si permitimos la igualdad, incluimos la cáscara y hablamos de bola cerrada.

Imagina cualquier conjunto como una isla en el mapa. Un punto es interior si puedes trazar a su alrededor un pequeño círculo que quede entero dentro de la isla. Un punto es frontera si estás justo en la costa, tocando tierra y agua en cualquier círculo alrededor. Unir el conjunto con su frontera da la clausura o adherencia.

Así distinguimos cuatro tipos clave: un conjunto es abierto si todos sus puntos son interiores, típico de desigualdades estrictas; cerrado si contiene toda su frontera, típico de desigualdades con igualdad incluida; acotado si cabe dentro de una bola centrada en el origen; y compacto por el teorema de Heine Borel si es cerrado y acotado a la vez.

Para cerrar el capítulo doce, la Proposición 12.3 nos simplifica las sucesiones vectoriales: una sucesión de vectores converge si y solo si converge cada una de sus coordenadas por separado.

## Límites, trayectorias engañosas y extremos garantizados

Pasamos al capítulo trece. En funciones vectoriales que devuelven varios números, el límite y la continuidad se estudian componente a componente. El verdadero desafío está en los límites de funciones escalares de dos variables. En una variable solo te acercabas por izquierda o derecha, pero en el plano hay infinitas rutas posibles: rectas, parábolas o espirales. Para que el límite exista, la función debe acercarse al mismo valor vengas por donde vengas.

Esto divide tus herramientas en dos bandos. Para demostrar que el límite no existe, buscas una contradicción. Calculas los dos límites iterados, haciendo tender primero una variable y luego la otra y viceversa; si existen y difieren, no hay límite. También puedes acercarte por familias de rectas o parábolas que pasen por el punto; si el resultado depende de la pendiente o cambia entre curvas, el límite tampoco existe.

Ahora bien, cuidado con la gran trampa de este tema. Si los límites iterados coinciden, o si todas las rectas que pasan por el punto dan el mismo valor, ¿puedes concluir que el límite existe? Nunca. Que coincidan por ciertas trayectorias solo indica que aún no has visto contradicción; hay funciones nulas sobre cualquier recta que toman otro valor a lo largo de una parábola.

Para demostrar que un límite sí existe necesitas acotar para todas las direcciones a la vez. La primera vía es la acotación directa, aplastando la distancia al candidato límite con desigualdades clásicas, como que el valor absoluto de un producto no supera la mitad de la suma de cuadrados, o que cada coordenada no supera al radio. La segunda vía son las coordenadas polares centradas en el punto: haces tender el radio a cero y compruebas que la convergencia es uniforme respecto al ángulo, acotando por una función que dependa solo del radio y tienda a cero, sin denominadores dependientes del ángulo que puedan anularse.

Cuando el límite coincide con el valor de la función en el punto, hay continuidad. Y aquí reaparece el Teorema de Weierstrass: toda función escalar continua sobre un conjunto compacto, cerrado y acotado, alcanza siempre su máximo y mínimo absolutos. Sin acotación podría irse al infinito, y sin ser cerrado podría acercarse a una cima en la frontera ausente sin tocarla jamás.

## Brújulas en la montaña: derivadas direccionales, gradiente y regla de la cadena

El capítulo catorce es el corazón práctico del examen. Imagina la gráfica de una función de dos variables como una montaña. Estás en un punto y mides qué pendiente tiene el terreno en una dirección concreta: esa es la derivada direccional. Si avanzas paralelo a los ejes, calculas las derivadas parciales, derivando respecto a una variable mientras congelas las demás como constantes.

Aquí salta una alarma vista en exámenes de febrero y septiembre de dos mil veintiséis. Suelen pedirte la derivada direccional según un vector que no mide uno, por ejemplo el vector uno menos uno, de norma raíz de dos. La definición formal exige normalizar el vector dividiéndolo por su longitud; si no lo normalizas, obtienes la derivada según ese vector escalada por su longitud. Aunque en septiembre de dos mil veintiséis aceptaron ambas respuestas, la jugada segura es indicar por escrito si normalizas o no, y si tienes tiempo, dar ambos valores aclarando cuál es la unitaria formal.

¿Cuándo es diferenciable una función en varias variables? Cuando su superficie es suave y se deja aproximar por un plano tangente, sin picos. No basta con que existan las derivadas parciales. Si es diferenciable, es automáticamente continua y calculas cualquier derivada según un vector multiplicando escalarmente el gradiente por ese vector.

El vector gradiente reúne las derivadas parciales de una función escalar y actúa como brújula: apunta hacia la dirección de máximo crecimiento y su longitud mide esa pendiente máxima. En funciones vectoriales, apilamos los gradientes de cada componente por filas formando la matriz jacobiana. Y para justificar la diferenciabilidad en el examen usamos el Teorema 14.1 de clase C uno: si todas las derivadas parciales existen y son continuas en un entorno, la función es diferenciable.

También es clave la regla de la cadena, Proposición 14.4. La jacobiana de una composición es el producto matricial de la jacobiana exterior evaluada en la imagen por la jacobiana interior evaluada en el punto, respetando ese orden porque las matrices no conmutan. Y recuerda una variante muy preguntada en febrero de dos mil veinticinco y septiembre de dos mil veinticuatro: derivar una integral cuyo límite superior depende de dos variables. Basta verla como composición con la primitiva y multiplicar el integrando evaluado en el límite superior por la derivada parcial de ese límite.

Finalmente, si la función de dos variables es diferenciable en un punto, el plano tangente suma a la altura en el punto los desplazamientos en cada coordenada ponderados por sus derivadas parciales.

## Curvatura, matriz Hessiana y la aproximación de Taylor

Pasamos al capítulo quince para estudiar la curvatura, gobernada por las derivadas segundas que se ordenan en la matriz hessiana. Aunque en teoría derivar primero respecto a una variable y luego a otra podría diferir del orden inverso, el Teorema de Schwarz asegura que si las derivadas cruzadas son continuas en un entorno, coinciden exactamente. Por eso nuestras matrices hessianas serán simétricas respecto a la diagonal.

Toda matriz simétrica define una forma cuadrática que describe la forma local de la superficie: cuenco hacia arriba si es definida positiva, cúpula hacia abajo si es definida negativa, silla de montar si es indefinida, o plana en alguna dirección si es semidefinida. Para clasificarla tienes dos métodos. Por autovalores: todos positivos da definida positiva; todos negativos da definida negativa; signos mezclados da indefinida; y si todos tienen el mismo signo pero alguno es cero, semidefinida. O por menores principales dominantes, el Teorema 15.2: si todos los determinantes desde la esquina superior izquierda son positivos, definida positiva; si alternan signo empezando por negativo, definida negativa; si el determinante total es distinto de cero y no sigue esos patrones, indefinida. Cuidado: si el determinante total o algún menor vale cero, los menores dominantes no bastan para distinguir entre semidefinida e indefinida y conviene usar autovalores.

Con el gradiente y la hessiana armamos el polinomio de Taylor de orden dos: altura inicial más término lineal del plano tangente, más la mitad de la forma cuadrática de la hessiana aplicada al desplazamiento.

Y atención a la trampa estrella del formulario en dos variables: las segundas derivadas puras van multiplicadas por un medio, pero el término de la derivada cruzada va sin ese un medio delante. ¿Por qué? Porque gracias a la simetría de Schwarz el término cruzado aparece dos veces al desarrollar la matriz, y ese dos se cancela con el un medio. Olvidar esta cancelación es uno de los fallos más tontos y frecuentes del examen.

## Extremos relativos, puntos de silla y convexidad

Terminamos buscando extremos relativos de funciones suaves en abiertos, según el Teorema 15.3. El primer paso es la condición necesaria: en cualquier extremo interior el plano tangente debe ser horizontal, así que igualamos el gradiente a cero para hallar los puntos críticos.

El segundo paso clasifica cada punto crítico evaluando la hessiana. En dos variables miramos la primera entrada y el determinante total. Determinante positivo y primera entrada positiva indican un mínimo local estricto. Determinante positivo y primera entrada negativa indican un máximo local estricto. Determinante negativo revela un punto de silla, donde subes en una dirección y bajas en otra.

Pero respira hondo si el determinante de la hessiana sale cero: el criterio no decide. Nunca afirmes que es silla ni extremo solo por tener determinante cero. En ese caso debes estudiar directamente el signo de la diferencia entre la función cerca del punto y su valor en el punto crítico. Por ejemplo, acércate por ejes o rectas; si por un camino sube y por otro baja, como ocurre con funciones cúbicas en el origen, queda demostrado que es un punto de silla.

Cerramos con concavidad y convexidad en un abierto convexo. Si la hessiana es semidefinida positiva en sentido amplio en todo el dominio, la función es convexa; si es semidefinida negativa en sentido amplio, es cóncava. Y la joya de la optimización dice que en una función convexa todo mínimo local es automáticamente mínimo global, y en una cóncava todo máximo local es máximo global.

## Resumen flash

Sinteticemos las claves esenciales de este episodio. Primero, un compacto es un conjunto cerrado y acotado, y por Weierstrass toda función continua sobre él alcanza máximo y mínimo absolutos. Segundo, los límites iterados o por rectas solo sirven para descartar el límite si discrepan; para probar que existe hacen falta acotaciones uniformes o polares con uniformidad en el ángulo. Tercero, el gradiente marca el máximo crecimiento y da las derivadas direccionales en funciones diferenciables, recordando aclarar si normalizas el vector. Cuarto, en Taylor de orden dos en dos variables el término mixto no lleva un medio porque aparece duplicado. Y quinto, un determinante hessiano nulo en un punto crítico no decide y obliga a estudiar directamente el signo del incremento alrededor del punto.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar ideas. Primera pregunta: calculas los límites iterados y los límites por todas las rectas en el origen y todos dan cero. ¿Queda demostrado que el límite existe? Tómate unos segundos para pensarlo.

Exacto, no queda demostrado. Podría fallar por una parábola u otra curva, así que necesitas acotar globalmente o usar polares uniformes respecto al ángulo.

Segunda pregunta: te piden la derivada direccional según el vector tres cuatro. ¿Qué detalle debes vigilar? Tómate un momento para recordarlo.

Muy bien, ese vector mide cinco y no es unitario. Debes aclarar por escrito si lo normalizas dividiendo por cinco para la definición formal o si derivas sin normalizar, y si puedes, dar ambos valores.

Tercera pregunta: al escribir Taylor de orden dos en dos variables, ¿el término cruzado lleva un medio delante como las derivadas puras? Piénsalo un instante.

Eso es, va sin un medio porque por el teorema de Schwarz aparece dos veces y se cancela con el un medio general.

Cuarta pregunta: en una función convexa en todo el plano hallas un punto crítico con determinante hessiano cero, y por trayectorias pruebas que es un mínimo local. ¿Qué extra te da la convexidad? Tómate unos segundos.

Perfecto, al ser convexa en un abierto convexo, ese mínimo local es automáticamente mínimo global.

Con esto tienes la Unidad Didáctica 5 bajo control. En el próximo episodio cerraremos el cálculo con la integración y las integrales dobles. Sigue así. Nos escuchamos en el episodio seis.
