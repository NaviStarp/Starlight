---
title: EP01 - Campos Electrostáticos
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 1. Campos Electrostáticos

Bienvenido al primer episodio de Fundamentos Físicos de la Informática. Hoy estrenamos el bloque de electromagnetismo con el Capítulo 1, Campos Electrostáticos. Como probablemente vas caminando o en el transporte público sin papel delante, no vamos a recitar ecuaciones símbolo a símbolo. Vamos a construir la intuición física y geométrica para que entiendas qué ocurre en el espacio cuando colocas cargas eléctricas.

Este tema es una inversión segura. Supone veinte horas de estudio, entra en la primera PEC y cae siempre en examen. Con el formato de la guía veintiséis veintisiete dispones de ciento veinte minutos: seis miniproblemas que exigen resultado numérico exacto, necesitando al menos cuatro aciertos para corregir el resto, y dos problemas largos. Este capítulo es candidato fijo en ambas partes.

## Mapa del episodio

En doce minutos recorreremos cinco bloques esenciales. Empezaremos por la carga eléctrica, densidades continuas y Ley de Coulomb con equilibrio estático. Pasaremos al campo eléctrico, sus geometrías clave y trayectorias parabólicas. Veremos los dipolos eléctricos dentro y fuera de un campo externo. Abordaremos el flujo eléctrico y la Ley de Gauss paso a paso. Y cerraremos con conductores en equilibrio, cargas inducidas, cavidades y conexión a tierra.

## Carga eléctrica, distribuciones continuas y Ley de Coulomb

La carga eléctrica cumple dos leyes básicas: está cuantizada, es decir, toda carga libre es múltiplo entero de la carga del electrón, y se conserva en cualquier sistema aislado. Cuando dejamos las cargas puntuales y pasamos a objetos continuos de la UNED, usamos tres densidades: la densidad lineal para hilos o arcos, culombios por metro; la superficial para planos o cortezas, culombios por metro cuadrado; y la volumétrica para esferas o cilindros macizos, culombios por metro cúbico.

Aquí aparece la primera trampa típica de examen, muy repetida entre dos mil veintidós y dos mil veinticinco: si te dan una esfera o cilindro con densidad volumétrica variable con el radio, no multipliques por el volumen entero. Imagina la esfera como capas de cebolla o el cilindro como tubos concéntricos de papel, e integra capa a capa hasta el radio pedido. Y en miniproblemas exactos, pasa siempre centímetros a metros y microculombios a culombios antes de operar.

Para saber cómo se empujan las cargas manda la Ley de Coulomb. Cargas iguales se repelen y opuestas se atraen siguiendo la recta que las une, cayendo la fuerza con el cuadrado de la distancia: al duplicar la separación, la fuerza cae a la cuarta parte. Con varias cargas aplicas superposición sumando cada fuerza como vector. Este equilibrio aparece en miniproblemas clásicos, como una bolita colgada formando un péndulo frente a un plano infinito, o una carga levitando bajo una placa cuando la fuerza eléctrica compensa exactamente el peso.

## El campo eléctrico y sus geometrías clave

El campo eléctrico cambia el enfoque: en lugar de mirar dos cargas, describe la alteración invisible que una carga crea a su alrededor, medida como la fuerza por unidad de carga positiva de prueba. Las cargas positivas son fuentes de las que salen líneas de campo, y las negativas son sumideros donde entran.

En el examen debes dominar cómo se comporta el campo según la geometría. En una carga puntual es radial y cae con el cuadrado de la distancia. En un hilo infinito sale perpendicular al hilo como las púas de un limpiabotellas y cae más despacio, inversamente proporcional a la distancia. En un anillo cargado, justo en su centro el campo se anula por simetría, mientras que a lo largo de su eje crece hasta un máximo y luego vuelve a caer. En un disco el comportamiento es similar hasta que lo hacemos inmenso y llegamos al plano infinito aislante.

Quédate con este dato clave: el campo de un plano infinito aislante es perpendicular al plano y constante a cualquier distancia. Al alejarte, cada trozo empuja menos pero abarcas más superficie empujando en perpendicular, y ambos efectos se compensan. Cuidado con la comparación clásica: en la superficie de un conductor en equilibrio, el campo vale el doble que en un plano aislante con la misma densidad, porque dentro del metal es cero y todo sale hacia fuera. Y entre dos placas paralelas con cargas opuestas, sus campos se suman dentro y se anulan fuera.

Atención a una trampa frecuente en exámenes recientes como junio de dos mil veintitrés o dos mil veinticinco: te piden el campo en un punto debido a un plano infinito junto a un hilo infinito, o varios planos inclinados. No apliques Gauss al conjunto porque no hay simetría global. Usa superposición vectorial: calcula el campo del plano por un lado, el campo perpendicular del hilo por otro usando la distancia perpendicular al punto, y súmalos vectorialmente.

También es habitual lanzar una carga dentro de un campo uniforme en dirección perpendicular al campo. El campo genera aceleración constante y describe una parábola, como un proyectil bajo la gravedad. ¡Ojo al signo! Si es un electrón, su carga negativa invierte la fuerza y se desvía en sentido contrario al campo.

## Los dipolos eléctricos en reposo y en campos externos

Un dipolo eléctrico son dos cargas iguales y opuestas separadas una pequeña distancia. Su momento dipolar apunta de la carga negativa a la positiva, al revés que las líneas de campo entre cargas sueltas.

Desde lejos ambas cargas casi se cancelan, así que su campo cae rápido, con el cubo de la distancia. En el eje lleva el mismo sentido que el momento dipolar, mientras que en la mediatriz perpendicular lleva sentido opuesto y vale la mitad a igual distancia.

En un campo uniforme externo los tirones se compensan y la fuerza neta es cero, sin traslación. Pero surge un par de torsión que lo gira como una brújula buscando el norte. Su equilibrio es estable y su energía potencial mínima cuando queda alineado en el mismo sentido que el campo.

## Flujo eléctrico y la intuición detrás de la Ley de Gauss

El flujo eléctrico mide cuántas líneas de campo atraviesan una superficie, como el viento pasando por una ventana según la orientes de frente o de canto. En cualquier superficie cerrada el vector normal apunta siempre hacia el exterior: las líneas que salen dan flujo positivo y las que entran dan flujo negativo.

Aquí entra en juego la Ley de Gauss: el flujo neto a través de cualquier superficie cerrada es igual a la carga total encerrada en su interior dividida entre la permitividad del vacío. Las cargas exteriores entran por un lado y salen por otro, aportando flujo neto cero.

De aquí salen dos atajos oro para los miniproblemas exactos. Primero, si un hilo infinito o un plano atraviesan un prisma o una esfera y te piden el flujo neto, olvídate de integrar caras: halla la carga atrapada dentro y divídela entre la permitividad del vacío. Segundo, como ocurrió en junio de dos mil veintiséis con una pirámide hexagonal sin carga interior, si no hay carga dentro el flujo total es cero, así que el flujo que sale por todas las caras laterales inclinadas compensa exactamente al flujo que entra por la base. Y si el campo depende de una coordenada y te piden el flujo por una cara plana paralela a un plano coordenado, esa coordenada es constante en toda la cara y basta multiplicar su valor por el área.

En los problemas largos con alta simetría aplicamos Gauss al revés para despejar el campo en cuatro pasos fijos. Primero elegimos la superficie gaussiana según la simetría: esfera concéntrica en simetría esférica, cilindro coaxial en simetría cilíndrica infinita con flujo nulo en las tapas, o cilindro perpendicular con dos tapas en simetría plana infinita. Segundo dividimos el espacio en regiones según cada radio frontera. Tercero sumamos toda la carga encerrada hasta ese radio, incluyendo cargas puntuales, conductores interiores e integrales de densidad donde corresponda. Cuarto igualamos el campo por el área gaussiana a la carga encerrada entre la permitividad del vacío y despejamos.

## Conductores en equilibrio, cargas inducidas y apantallamiento

Cerramos con los conductores en equilibrio electrostático, la estrella de los problemas extensos. Al tener electrones libres, cuando alcanzan el equilibrio el campo en el interior del metal es siempre cero, todo el conductor forma una región equipotencial y toda la carga neta se sitúa exclusivamente en sus superficies.

Si trazamos una superficie gaussiana por dentro del metal de una corteza conductora, como el campo es cero, la carga encerrada debe ser cero. Por tanto, en la superficie interior de la corteza se induce una carga igual y opuesta a la carga que haya en el hueco interior. ¡Cuidado con este fallo clásico! Si te piden la densidad superficial en esa cara interna, recuerda incluir su signo negativo. Por conservación de la carga, si la corteza está aislada, en su superficie exterior aparecerá la carga neta propia de la corteza más la carga del hueco interior.

¿Y qué pasa si conectamos la corteza conductora a tierra, como cayó en junio de dos mil veintiséis? Conectar a tierra fija el potencial a cero y deja escapar hacia tierra la carga de la cara exterior. Si no hay nada cargado por fuera, la carga exterior se hace cero y el campo eléctrico fuera de la corteza se anula. Pero atención a la trampa: la carga inducida en la cara interior sigue intacta, porque el metal sigue exigiendo campo nulo en su interior.

Por último, si hay una cavidad descentrada con una carga dentro de una esfera conductora, la carga inducida se reparte de forma desigual por las paredes del hueco. Sin embargo, el metal apantalla por completo esa asimetría, de modo que en la superficie exterior de la esfera la carga se distribuye uniformemente y fuera todo actúa como si estuviera centrado en el origen. Es el efecto jaula de Faraday.

## Resumen flash

Quédate con cuatro ideas clave. Primera, usa Gauss cuando haya simetría global clara y superposición vectorial cuando mezcles un hilo y un plano. Segunda, recuerda cómo cae cada campo: el plano infinito es constante, el hilo cae con la distancia, la carga puntual con el cuadrado y el dipolo con el cubo. Tercera, dentro de un conductor en equilibrio el campo es cero siempre, lo que obliga a inducir carga opuesta en la cara interna incluso si conectas a tierra. Cuarta, en los miniproblemas exactos convierte unidades al sistema internacional, vigila los signos negativos y busca atajos de Gauss antes de integrar.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar lo aprendido.

Primera pregunta. Una corteza esférica conductora rodea una carga positiva central y la conectamos a tierra. ¿Desaparece la carga inducida en su cara interior? Tómate unos segundos. Exacto, no desaparece: escapa a tierra la carga exterior anulando el campo fuera, pero la carga negativa inducida en la cara interior permanece para mantener nulo el campo dentro del metal.

Segunda pregunta. Si un campo uniforme entra perpendicularmente por la base de una pirámide vacía de cargas, ¿cuánto vale el flujo por sus caras laterales inclinadas? Piénsalo un momento. Muy bien, al no haber carga dentro el flujo neto es cero, así que el flujo saliente lateral es igual en magnitud y opuesto en signo al flujo entrante de la base.

Tercera pregunta. Comparando un plano infinito aislante y la superficie de un conductor con igual densidad positiva, ¿en cuál es doble el campo exterior? Tómate un instante. Correcto, en la superficie del conductor vale el doble que en el plano aislante.

Cuarta pregunta. Un electrón entra perpendicularmente a un campo uniforme dirigido hacia arriba. ¿Hacia dónde se curva? Piénsalo bien. Exacto, al tener carga negativa sufre una fuerza opuesta al campo y se curva hacia abajo.

Buen trabajo completando este primer capítulo con intuición y criterio. En el próximo episodio pasaremos al potencial eléctrico, la energía y los condensadores. ¡Mucho ánimo y hasta el Episodio 2!
