---
title: EP04 - Análisis de problemas y toma de decisiones
editUrl: false
tags:
  - uned
  - informatica
  - gei
  - podcast
---

# Episodio 4. Análisis de problemas y toma de decisiones

Bienvenido al episodio cuatro de Gestión de Empresas Informáticas. Hoy dejamos atrás la parte organizativa para entrar de lleno en los números, la lógica y la estrategia. Este tema sobre análisis de problemas y toma de decisiones es una mina de puntos en el examen de la UNED. Recuerda el formato: veinte preguntas tipo test, mitad teoría y mitad problemas, donde cada fallo resta cero coma quince puntos. Aquí no conviene dudar entre dos fórmulas ni caer en trampas de enunciado, porque este tema alimenta tanto preguntas conceptuales rápidas como ejercicios numéricos que resuelves en dos minutos si tienes las ideas claras. Ponte cómodo y vamos a desgranar cada bloque paso a paso.

## Mapa del episodio

En los próximos minutos recorreremos seis bloques conectados entre sí. Empezaremos por la modelización y los cuatro ambientes de decisión según la información disponible. Después entraremos en incertidumbre estructurada para dominar los cinco criterios de decisión y detectar estrategias dominadas. En el tercer bloque veremos la teoría de juegos y el punto de silla en juegos rectangulares. En el cuarto repasaremos probabilidad, medidas de variables aleatorias y teorema de Bayes. El quinto cubrirá la distribución normal, el teorema central del límite y la tipificación. Cerraremos con teoría de la información, unidades logarítmicas y entropía.

## Modelización y ambientes de decisión

Decidir bien en una empresa informática, como elegir proveedor de nube o lanzar nuevo software, exige simplificar la realidad. A esa representación simplificada para comprender y describir un sistema la llamamos modelización. Los modelos se clasifican según cuatro criterios clásicos de examen. Por la naturaleza de los sucesos, son objetivos si se basan en hechos experimentables, o subjetivos si parten de la intuición. Por su finalidad o método, son analíticos cuando obtienen soluciones exactas, como la optimización, o de simulación cuando operamos sobre ellos para estudiar el sistema. Por la variable tiempo, son estáticos si prescinden del tiempo, o dinámicos si el tiempo es variable o parámetro. Y por el conocimiento de datos, son deterministas cuando se conocen con certeza, o probabilísticos cuando alguno se expresa en probabilidad.

El resultado de nuestras decisiones depende también de factores externos sobre los que apenas influimos, como la demanda del mercado: los estados de la naturaleza. Según la información disponible sobre ellos, hay cuatro ambientes ordenados de mayor a menor conocimiento. Certeza: sabemos con seguridad qué estado ocurrirá. Riesgo: conocemos los posibles estados y sus probabilidades. Incertidumbre estructurada: conocemos los estados posibles, pero no sus probabilidades. Incertidumbre no estructurada: ni siquiera conocemos los estados posibles, así que solo queda intuición salvo que consigamos datos. Recuerda este concepto clave: pasar de un ambiente con menos información a otro con más mediante la obtención de datos es el proceso de aprendizaje.

## Criterios de decisión en incertidumbre estructurada

En incertidumbre estructurada tienes una matriz con alternativas en filas y estados de la naturaleza en columnas, sin probabilidades. Antes de calcular nada, aplica la regla de oro del examen: descarta estrategias dominadas. Una estrategia está dominada si es peor que otra en todos los estados posibles; la tachas al instante.

Con las supervivientes, aplica los cinco criterios clásicos cuidando la gran trampa del enunciado: comprueba si la tabla mide beneficios o costes. En beneficios buscas lo mayor; en costes, lo menor. Primero, Laplace, criterio racionalista o de igual verosimilitud: supones todos los estados equiprobables, calculas la media de cada fila y eliges la mayor en beneficios o la menor en costes.

Segundo, criterio optimista: confías en el escenario más favorable, como quien sale sin paraguas pensando que hará sol. En beneficios es maxi-max, el máximo de los máximos por fila. En costes es mini-min, el mínimo de los mínimos por fila. Tercero, Wald o pesimista: te cubres ante el peor caso. En beneficios es maxi-min, el máximo de los mínimos de cada fila. En costes es mini-max, el mínimo de los máximos de cada fila.

Cuarto, Hurwicz o de optimismo parcial: ponderas mediante un coeficiente alfa entre cero y uno, donde uno es optimista puro y cero es pesimista puro. Multiplicas alfa por el mejor resultado de la fila más uno menos alfa por el peor, eligiendo el mayor total en beneficios o el menor en costes. Ojo a la trampa: en costes el mejor resultado de la fila es el mínimo y el peor es el máximo, al revés que en beneficios.

Quinto, Savage o del mínimo pesar: evitas arrepentirte tras conocer el resultado. Construyes la matriz de pesares comparando cada celda con el mejor valor de su columna. En beneficios restas al máximo de la columna cada celda; en costes restas a cada celda el mínimo de la columna. Trampa final: sobre la matriz de pesares aplicas siempre mini-max, tanto si venías de beneficios como de costes, porque buscas minimizar tu mayor arrepentimiento.

## Teoría de los juegos de estrategia

Cuando el resultado depende además de un competidor inteligente que decide frente a ti, entra la teoría de los juegos de estrategia. Se clasifican por número de participantes; ganancia total conjunta, distinguiendo juegos de suma cero donde lo que gana uno lo pierde el otro frente a los de suma no nula, constante o variable; número de jugadas; información disponible; y elementos que intervienen, separando estrategia pura, decisión firme del jugador, de estrategia mixta, donde interviene algún elemento aleatorio.

El rey del examen es el juego rectangular: dos personas y suma nula en una matriz de pagos. Resolverlo consiste en hallar las mejores estrategias y el valor del juego, lo que gana uno y pierde el otro. Calculas el maxi-min por filas del ganador y el mini-max por columnas del perdedor. Si coinciden, existe punto de silla: el juego tiene solución estable en estrategias puras y ese valor común es el valor del juego.

## Probabilidad, variables aleatorias y análisis bayesiano

En ambiente de riesgo manejamos probabilidades. Recuerda la definición clásica de Laplace, casos favorables entre igualmente factibles, y la frecuencial, límite de la frecuencia relativa en infinitas observaciones. Para un suceso compuesto, intersección de dos sucesos, su probabilidad es la de uno por la condicionada del otro dado el primero. Solo si son independientes se multiplican directamente sus probabilidades. En cambio, dos sucesos mutuamente excluyentes tienen intersección nula porque no pueden ocurrir juntos. No los confundas: si dos sucesos posibles son excluyentes, son totalmente dependientes porque uno impide al otro. Y para la unión de sucesos, suma sus probabilidades y resta su intersección.

Una variable aleatoria asocia valores numéricos y probabilidades en una distribución representable por histogramas. Calculamos cuatro medidas: esperanza matemática, media ponderada de valores por probabilidades; varianza, suma de desviaciones al cuadrado respecto a la media ponderadas por probabilidades; desviación típica, raíz cuadrada de la varianza; y coeficiente de variación, desviación típica entre esperanza, que mide el riesgo relativo por unidad de rendimiento esperado.

Cierra el bloque el teorema de Bayes, herramienta del proceso de aprendizaje. Dada una partición de causas posibles y una nueva pista observada, actualiza la probabilidad previa de cada causa: en el numerador multiplicas la probabilidad de la pista dada esa causa por la probabilidad previa de la causa, y divides entre la probabilidad total de la pista, suma de esos productos para todas las causas.

## Distribución Normal y grado de confianza

Pasamos de variables discretas a continuas, que toman infinitos valores en un intervalo. Aquí manda la distribución normal o campana de Gauss: simétrica respecto a su esperanza central y definida por completo por esperanza y desviación típica. En variables continuas la probabilidad de un punto exacto es cero, o infinitesimal según los apuntes; la probabilidad de un intervalo es el área bajo la curva.

Por el teorema central del límite, la suma de muchas variables independientes con media y varianza finitas tiende a una normal cuya esperanza es la suma de esperanzas y cuya varianza, por independencia, es la suma de varianzas. Trampa reina del examen: se suman varianzas, nunca desviaciones típicas directamente. Si te dan desviaciones, elévalas al cuadrado, súmalas y saca la raíz al final. Para usar la tabla normal estándar de media cero y desviación uno, tipificas restando la esperanza al valor y dividiendo entre la desviación típica.

## Teoría de la información y entropía

Cerramos con teoría de la información. Si te anuncian algo casi seguro, apenas aporta información; si ocurre algo improbable, la sorpresa y la información son máximas. La información de un suceso es menos el logaritmo de su probabilidad, es decir, el logaritmo de su inverso. Cumple cinco propiedades: decrece con la probabilidad, tiende a infinito en probabilidad cero, es nula para el suceso seguro, es continua y es aditiva para sucesos independientes.

Memoriza las unidades según la base del logaritmo: neperiano es nit, decimal base diez es hartley, y binario base dos es bit. La entropía mide el desorden o incertidumbre media de un sistema de sucesos complementarios y excluyentes sumando cada probabilidad por su información, siempre mayor o igual que cero. Es mínima, cero, con certeza absoluta cuando un suceso vale uno; es máxima, igual al logaritmo del número de sucesos, cuando son equiprobables. Si un mensaje cambia una probabilidad de inicial a final, su contenido informativo es el logaritmo del cociente entre probabilidad final e inicial, y promediándolo por las probabilidades finales obtienes la información de canal.

## Resumen flash

Cinco ideas clave para el examen. Primera: los ambientes van de certeza a riesgo, incertidumbre estructurada y no estructurada, y obtener datos para avanzar es el proceso de aprendizaje. Segunda: en incertidumbre estructurada tacha estrategias dominadas, distingue beneficios de costes y en Savage aplica siempre mini-max sobre pesares. Tercera: en un juego rectangular hay punto de silla en estrategias puras si maxi-min iguala a mini-max. Cuarta: el coeficiente de variación mide riesgo relativo, Bayes actualiza probabilidades y el teorema central del límite suma varianzas, nunca desviaciones. Quinta: las unidades son bit en base dos, hartley en base diez y nit en neperiano, y la entropía es máxima con equiprobabilidad.

## Mini-quiz de repaso

Comprueba lo aprendido con cuatro preguntas breves. Te dejo unos segundos antes de la respuesta.

Primera pregunta. En una matriz de costes aplicas Hurwicz con alfa cero coma ocho. ¿Con qué dato de cada fila multiplicas ese cero coma ocho? Piénsalo un instante... ... Exacto, con el mínimo coste de la fila, porque alfa pondera siempre el mejor resultado y en costes lo mejor es lo menor.

Segunda pregunta. Construyes la matriz de pesares de Savage desde una tabla de beneficios. ¿Aplicas ahora maxi-max o mini-max? Tómate un segundo... ... Correcto, mini-max. Sobre los pesares siempre minimizas el mayor arrepentimiento, vengas de beneficios o costes.

Tercera pregunta. Sumas cien variables independientes con desviación típica tres cada una. ¿Cuál es la desviación típica de la suma? Calcúlalo unos segundos... ... Muy bien, treinta. Cada varianza es nueve; sumas cien varianzas obteniendo novecientos y su raíz es treinta.

Cuarta pregunta. Un sistema tiene cuatro sucesos con máxima entropía y usas logaritmos decimales. ¿Qué probabilidad tiene cada suceso y en qué unidad se mide? Piénsalo brevemente... ... Perfecto: cero coma veinticinco cada uno por equiprobabilidad, y en base diez la unidad es el hartley.

Con esto dominas la base del tema cuatro. Practica un par de matrices y nos escuchamos en el episodio cinco con el método PERT. ¡Mucho ánimo, que vas genial!
