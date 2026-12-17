---
title: EP05 - Técnicas instrumentales de planificación, programación y control
editUrl: false
tags:
  - uned
  - informatica
  - gei
  - podcast
---

# Episodio 5. Técnicas instrumentales de planificación, programación y control

Hola, bienvenido al episodio cinco de Gestión de Empresas Informáticas. En el episodio anterior aprendimos a tomar decisiones con incertidumbre y el teorema de Bayes. Hoy pasamos de decidir a ejecutar: planificar, programar y controlar proyectos mediante herramientas de la Investigación Operativa.

Este tema cinco es una mina de puntos en el examen tipo test de la UNED, que combina mitad teoría y mitad problemas numéricos con penalización por fallo. Dominar tanto sus definiciones como sus trampas de cálculo te dará varias respuestas seguras. Vamos a ello.

## Mapa del episodio

Recorreremos cinco bloques claros. Empezaremos por los árboles de decisión secuenciales y el valor esperado de la información. Seguiremos con la programación lineal y su método gráfico en dos variables. Después compararemos el gráfico de Gantt con la construcción del grafo PERT y sus actividades ficticias. En el cuarto bloque calcularemos tiempos early, tiempos last, el camino crítico y los tres tipos de holgura. Y terminaremos con el PERT en incertidumbre y el equilibrio de plazos y presupuesto en PERT-coste.

## Árboles de decisión y valor de la información

En una empresa tecnológica muchas decisiones no son únicas, sino decisiones secuenciales: un proceso dinámico y adaptativo en el tiempo donde las elecciones se encadenan con eventos externos. Para modelarlas dibujamos un árbol de decisión, que se construye de izquierda a derecha pero se resuelve hacia atrás, de derecha a izquierda.

El árbol tiene solo dos tipos de nudos. Los nudos decisionales, dibujados como un cuadrado, representan elecciones bajo tu control; su valor es el mejor de las ramas que salen de él. Y aquí va la primera trampa de examen: toma el máximo si trabajas con beneficios, pero el mínimo si el enunciado da costes. Los nudos aleatorios, dibujados como un círculo, representan estados de la naturaleza con probabilidad conocida; su valor es la esperanza matemática, sumando el producto de cada resultado por su probabilidad.

Antes de decidir puedes plantear comprar un estudio o auditoría adicional. El Valor Esperado de la Información, o VEI, mide la diferencia entre el valor esperado con esa información y sin ella. El Valor Esperado Neto de la Información, o VENI, es el VEI menos el coste del informe; solo conviene comprarlo si es positivo. Finalmente, la información perfecta acierta el cien por cien de las veces, y su valor, el VEIP, marca el límite máximo absoluto que se puede pagar por cualquier información. Regla rápida de examen: si un informe imperfecto cuesta más que el VEIP, descártalo al instante sin perder tiempo.

## Programación lineal y resolución gráfica

La programación lineal busca optimizar, maximizando o minimizando, una función objetivo lineal Z igual a una combinación de variables, sujeta a restricciones lineales de desigualdad o igualdad y a condiciones de no negatividad, porque ninguna variable puede ser negativa.

Con dos variables podemos resolverlo gráficamente en cuatro pasos. Primero representamos las restricciones tratándolas como igualdades y acotamos la región de soluciones posibles o región factible en el primer cuadrante. Segundo, dibujamos la función objetivo dándole a Z un valor arbitrario para conocer su pendiente.

Tercero, trazamos rectas paralelas a esa función objetivo. Si los coeficientes de la función objetivo son positivos, alejamos la recta del origen al máximo dentro de la región factible para maximizar, o la acercamos al mínimo para minimizar. Pero cuidado con la trampa teórica: esta regla del origen solo sirve cuando ambos coeficientes son positivos. En general, para maximizar avanzas en la dirección del vector gradiente formado por los coeficientes de Z, y para minimizar en sentido opuesto. Cuarto, identificamos el vértice donde toca la última paralela: sus coordenadas dan la solución óptima.

## Gráficas de Gantt y construcción del grafo PERT

Para planificar proyectos, el gráfico de Gantt es la herramienta visual básica: en el eje de abscisas va el tiempo o las fechas, y en el de ordenadas las actividades, representadas mediante barras horizontales según su duración. Es muy claro para el seguimiento diario, pero insuficiente cuando las dependencias son complejas.

Ahí entra el método PERT, junto a técnicas afines como PEP, CPM y el método de los potenciales o método Roy. Para aplicarlo necesitamos listar las actividades, estimar sus duraciones y fijar su orden de precedencia. Sus objetivos son anticipar la duración mínima del proyecto, detectar las actividades críticas y calcular las holguras.

El grafo PERT se compone de nudos, que simbolizan estados, y flechas, que son las actividades entre un nudo origen y otro destino. Existen cuatro tipos de prelaciones: lineales, cuando una actividad depende de una sola previa; de convergencia, cuando requiere terminar dos o más previas; de divergencia, cuando al acabar una arrancan varias; y de convergencia y divergencia combinadas.

Todo grafo debe cumplir tres principios. El de designación sucesiva impide numerar un nudo mientras quede sin numerar otro previo con flechas hacia él. El de unicidad exige un único nudo inicial y un único nudo final. Y el de designación unívoca prohíbe dos flechas distintas con el mismo origen y el mismo destino, es decir, actividades paralelas.

Para cumplirlos sin inventar dependencias falsas usamos actividades ficticias, flechas discontinuas de duración cero. Aparecen cuando se mezclan prelaciones lineales con convergencias o divergencias, y también en actividades paralelas. Y apunta esta trampa de examen: en actividades paralelas, la flecha que va directa entre ambos nudos sin conectarse a la actividad ficticia es siempre la de duración más prolongada.

## Tiempos early, last, camino crítico y holguras

Con el grafo numerado calculamos dos tiempos en cada nudo. El tiempo early indica el momento mínimo necesario para alcanzar ese nudo, equivalente al camino más largo desde el inicio. Se calcula hacia delante sumando duraciones y, cuando convergen varias flechas, tomando el máximo. Es una trampa clásica elegir el mínimo por el nombre early, pero piensa que un hito no empieza hasta que acaba la tarea previa más lenta.

El tiempo last indica el momento más tardío admisible para alcanzar el nudo sin retrasar el proyecto. Se iguala al early en el nudo final y se calcula hacia atrás restando duraciones, tomando siempre el mínimo cuando divergen varias ramas. La oscilación de un nudo es su tiempo last menos su tiempo early. El camino crítico reúne las actividades donde ningún retraso es admisible sin alargar el proyecto, y en todos sus nudos la oscilación vale cero. Eso sí, comprueba siempre las holguras: unir dos nudos de oscilación cero no basta si hay otra actividad paralela más corta.

Para cualquier actividad de duración d entre el nudo origen i y el destino j existen tres holguras. La holgura total es tiempo last del destino menos tiempo early del origen menos la duración: margen si sales lo más pronto posible y llegas lo más tarde admisible. La holgura libre es tiempo early del destino menos tiempo early del origen menos la duración: margen llegando lo más pronto posible a ambos extremos, sin retrasar el inicio de la tarea siguiente. La holgura independiente es tiempo early del destino menos tiempo last del origen menos la duración: margen saliendo lo más tarde admisible y llegando lo más pronto posible. Trampa fija de examen: si la holgura independiente sale negativa, se trunca a cero. Y nunca lo olvides: en las actividades críticas las tres holguras valen exactamente cero.

## PERT en incertidumbre y PERT-coste

Cuando las duraciones son aleatorias, el PERT en incertidumbre estima tres tiempos por actividad: optimista, normal y pesimista, ajustados a una distribución beta. La duración esperada es la suma del tiempo optimista, cuatro veces el tiempo normal y el tiempo pesimista, dividida entre seis. La varianza es la diferencia entre el tiempo pesimista y el optimista elevada al cuadrado y dividida entre treinta y seis. Truco de memoria: la desviación típica divide entre seis, así que al elevar al cuadrado en la varianza sale treinta y seis; no lo confundas con un seis en el examen.

Con esas esperanzas calculamos el camino crítico como en certeza para hallar la duración esperada del proyecto. Si las actividades críticas son independientes, la varianza del proyecto suma únicamente las varianzas de las actividades del camino crítico; nunca sumes tareas no críticas. Aplicando el Teorema Central del Límite, la duración total sigue una distribución normal cuya desviación típica es la raíz cuadrada de esa varianza total.

Por último, el PERT-coste incorpora el presupuesto distinguiendo dos tipos de costes. Los costes directos dependen de cada actividad y aumentan cuando reducimos su duración, por ejemplo añadiendo recursos. Los costes indirectos dependen de la duración total del proyecto y aumentan cuando este se alarga. El coeficiente de costes o pendiente de coste de una actividad divide el incremento de coste directo, coste extremo menos coste normal, entre el tiempo ahorrado, duración normal menos duración extrema. Para acortar el proyecto de forma económica aceleramos primero las actividades críticas con menor pendiente de coste, hasta hallar la duración óptima que minimiza la suma de costes directos e indirectos.

## Resumen flash

Recuerda estas cinco ideas clave del tema cinco. En árboles de decisión los cuadrados eligen el óptimo, máximo en beneficios y mínimo en costes, los círculos calculan esperanzas y el VEIP marca el techo máximo de pago por información. En programación lineal el óptimo se halla en un vértice moviendo la función objetivo según su gradiente. En grafos PERT rigen designación sucesiva, unicidad y designación unívoca, con ficticias de duración cero dejando directa la actividad paralela más larga. En certeza, el tiempo early toma máximos hacia delante y el last toma mínimos hacia atrás, siendo nulas las tres holguras de las actividades críticas. En incertidumbre sumamos solo varianzas críticas, y en PERT-coste optimizamos el coste total combinando directos e indirectos.

## Mini-quiz de repaso

Cerramos con cuatro preguntas rápidas para fijar lo aprendido.

Primera pregunta. Un informe imperfecto cuesta quince mil euros y el VEIP de tu árbol es doce mil euros. ¿Conviene comprarlo? Tómate unos segundos para pensarlo... ... Exacto, no conviene. El VEIP es el límite máximo absoluto incluso para información perfecta, así que nunca pagaremos quince mil por un tope de doce mil.

Segunda pregunta. Calculando tiempos early hacia delante convergen en un nudo tres actividades con llegadas diez, catorce y diecinueve. ¿Cuál es su tiempo early? Piénsalo un instante... ... Muy bien, diecinueve. Hacia delante siempre tomamos el máximo porque hay que esperar a la actividad más lenta.

Tercera pregunta. Si la fórmula de la holgura independiente te da menos tres días, ¿qué valor debes responder? Date un segundo... ... Correcto, cero. Cuando la holgura independiente resulta negativa, se trunca a cero.

Cuarta pregunta. En PERT en incertidumbre, ¿qué varianzas sumas para obtener la varianza del proyecto? Piénsalo bien... ... Perfecto, sumas únicamente las varianzas de las actividades del camino crítico, y para tipificar en la distribución normal recuerdas sacar después su raíz cuadrada.

Repasa estas fórmulas en tu guía rápida, dibuja un par de grafos a mano y verás cómo aseguras este bloque en el examen. Mucho ánimo y hasta el próximo episodio.
