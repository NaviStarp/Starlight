---
title: EP02 - Potencial Eléctrico
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 2. Potencial Eléctrico

Hola, qué tal estás. Ponte cómodo, porque hoy vamos con el segundo episodio de Fundamentos Físicos de la Informática: el potencial eléctrico, los condensadores y los dieléctricos. Si en el primer tema peleaste con los vectores del campo eléctrico, hoy verás la magnitud escalar que simplifica las cuentas, aunque esconde trampas clásicas de signo y concepto en la UNED.

Este capítulo pesa veinte horas en la guía, entra en la primera PEC y sale en casi todos los exámenes. Con el formato veintiséis veintisiete tienes seis miniproblemas exactos donde necesitas cuatro aciertos para pasar a los dos problemas extensos. El potencial cae en ambos: como diferencia de potencial o condensadores con dieléctricos en los miniproblemas, y junto a Gauss en esferas o cilindros concéntricos en el problema largo.

## Mapa del episodio

Vamos a recorrer el tema sin papel delante, a base de intuición. Veremos qué es el potencial frente al campo, cómo integrarlo desde fuera hacia dentro y por qué en hilos o planos infinitos no vale cero en el infinito. Pasaremos a equipotenciales, energía, trabajo del campo frente al externo y esferas conectadas. Luego repasaremos capacidad, condensadores y puentes en serie y paralelo. Cerraremos con dieléctricos, vector desplazamiento, batería conectada o desconectada y cortes mixtos.

## Del campo al potencial y el cálculo por regiones

Empecemos por la intuición física. El campo electrostático es conservativo: el trabajo para mover una carga no depende del camino, igual que subir una mochila del primer piso al cuarto cuesta la misma energía por la escalera que en ascensor. El potencial eléctrico es esa altura eléctrica. Es un escalar en voltios, julios por culombio, que mide el trabajo por unidad de carga para llevar una carga positiva en contra del campo.

Grábate esta regla: en la dirección del campo eléctrico, el potencial siempre disminuye. Una pelota rueda cuesta abajo; una carga positiva libre se mueve hacia potenciales más bajos. Por eso el campo es menos el gradiente del potencial: el gradiente apunta hacia la máxima subida y el signo menos indica justo la caída.

Con cargas finitas, sumar escalares es muy cómodo. En un examen pidieron el potencial de un arco cargado en un punto del eje perpendicular por su centro. Como todo el arco equidista de ese punto, sacas la distancia de la integral y el potencial es la constante por la carga total entre esa distancia diagonal, sin descomponer vectores.

Cuidado ahora con la gran trampa de distribuciones infinitas: hilos y planos infinitos. Como la carga llega hasta el infinito, el potencial divergiría si fijaras el cero allí. Por eso en hilos y planos infinitos está prohibido tomar potencial cero en el infinito; el enunciado siempre fija una referencia finita. En un hilo infinito el potencial varía con el logaritmo natural del cociente de distancias perpendiculares al hilo. Ojo: si el hilo va por el eje equis, la distancia perpendicular usa solo y griega y zeta. En un plano infinito el campo es uniforme, así que el potencial varía de forma lineal con la distancia al plano.

Para el problema largo estrella de esferas o cilindros concéntricos con cortezas conductoras, sigue dos pasos en orden sagrado. Primero sacas el campo en todas las regiones por Gauss. Segundo integras el potencial desde el exterior hacia dentro. Si el sistema está aislado con carga finita, arrancas en el infinito con cero; si una corteza externa está a tierra, partes de ahí con potencial cero. En cada frontera exiges continuidad: el valor final de una capa es el inicial de la siguiente. Recuerda que dentro de un conductor en equilibrio el campo es nulo, así que el potencial es constante en todo el metal e igual al de su superficie, mientras que dentro de una esfera maciza aislante cargada uniformemente el potencial sigue una parábola con máximo en el centro.

## Superficies equipotenciales, energía y esferas conectadas

Pensemos ahora en las curvas de nivel de un mapa topográfico. En electrostática son las superficies equipotenciales, donde el potencial es constante. De ahí salen dos reglas fijas: mover una carga sobre una equipotencial cuesta trabajo cero, y las líneas de campo eléctrico son siempre perpendiculares a ellas, porque cualquier componente tangencial realizaría trabajo.

Un clásico de examen es hallar la superficie de potencial cero de dos cargas opuestas. Si tienen igual magnitud, se anulan en el plano mediatriz. Si tienen distinto valor absoluto, el cociente de distancias iguala al cociente de magnitudes; al completar cuadrados en cartesianas aparece una esfera cerrada que envuelve a la carga más pequeña, o una circunferencia en el plano.

Pasemos al trabajo y la energía, otro nido de fallos de signo. La energía potencial de un sistema de cargas mide lo que costó reunirlas desde el infinito, dividiendo por dos la suma de pares para no duplicarlos. Al mover una carga entre dos puntos, distingue quién actúa. El trabajo del campo eléctrico es la carga por el potencial inicial menos el final, o sea, menos la variación de energía potencial. El trabajo de un agente externo que mueve la carga despacio es al revés: carga por potencial final menos inicial, igual a la energía ganada. Lee dos veces quién hace el trabajo antes de poner el signo.

Cerramos este bloque con dos casos típicos de esferas conductoras. Primero: dos esferas alejadas en contacto o unidas por un hilo. La carga fluye hasta igualar potenciales conservando la carga total. Como el potencial va como carga entre radio, la esfera grande guarda más carga total. Pero cuidado con la trampa: como el área crece con el radio al cuadrado, la densidad superficial es inversamente proporcional al radio; la esfera pequeña concentra mayor densidad y campo más intenso. Segundo caso: dos esferas concéntricas conectadas a baterías que fijan sus voltajes. Por superposición, el potencial de la interna suma su carga entre su radio más la carga externa entre el radio externo, y el de la externa suma ambas cargas entre el radio externo. Restando ambas ecuaciones despejas las cargas.

## Capacidad, condensadores y asociaciones

En el tercer bloque entra la capacidad. Un condensador son dos conductores con cargas opuestas, y su capacidad es la carga entre la diferencia de potencial, medida en faradios. Pero cuidado: la capacidad no depende ni de la carga ni del voltaje aplicados. Si doblas la tensión, se dobla la carga y el cociente no cambia. La capacidad solo depende de la geometría y del medio dieléctrico.

Memoriza la intuición de las cuatro geometrías básicas en vacío. Una esfera aislada tiene capacidad proporcional a su radio. En placas plano-paralelas es proporcional al área e inversamente proporcional a la distancia: placas grandes y pegadas dan gran capacidad. En el condensador cilíndrico crece con la longitud y decrece con el logaritmo del cociente de radios. Y en el esférico es proporcional al producto de radios dividido por su resta.

La energía almacenada vive en el campo eléctrico entre placas, con una densidad por volumen proporcional a la permitividad y al cuadrado del campo. La energía total puedes expresarla como un medio de carga por voltaje, un medio de capacidad por voltaje al cuadrado, o carga al cuadrado entre el doble de la capacidad.

En asociaciones ocurre justo lo contrario que con resistencias. En paralelo comparten nodos y tensión, se suman cargas y por tanto se suman directo las capacidades. En serie forman un único camino con la misma carga en todos los condensadores, se reparten tensiones y se suman los inversos de las capacidades, quedando un equivalente menor que el más pequeño. Para el puente de condensadores con dos ramas en paralelo alimentadas por una fuente y conectadas abajo a tierra, calcula por separado la capacidad equivalente y la carga de cada rama en serie; luego divide la carga de cada rama entre su condensador inferior para sacar la tensión de cada punto intermedio respecto a tierra, y réstalas.

## Dieléctricos y condensadores mixtos

Rematamos con el tema favorito de los últimos exámenes: los dieléctricos. Un dieléctrico es un aislante que se polariza en un campo externo, generando cargas ligadas de signo opuesto junto a las placas metálicas. Ese efecto debilita el campo interno un factor kappa, la constante dieléctrica relativa siempre mayor que uno, y multiplica la permitividad por kappa.

Para aplicar Gauss sin líos usamos el vector desplazamiento eléctrico, igual a permitividad por campo. Su flujo en Gauss depende exclusivamente de las cargas libres de los conductores. Así, en capas esféricas o cilíndricas calculas primero el desplazamiento como en vacío usando solo la carga libre encerrada, y luego en cada capa divides por su permitividad para hallar el campo real. La densidad ligada en la superficie vale la carga libre por uno menos el inverso de kappa, con signo opuesto a la placa contigua.

Aquí va la trampa número uno del capítulo. Al llenar por completo un condensador con dieléctrico, su capacidad siempre se multiplica por kappa. Pero qué pasa con el resto depende de la batería. Si la batería sigue conectada, mantiene fija la tensión y el campo, pero envía más carga: tanto la carga como la energía aumentan multiplicadas por kappa. Si en cambio desconectas la batería antes de meter el dieléctrico, la carga queda atrapada constante: al polarizarse el material caen divididos por kappa el campo, el voltaje y también la energía almacenada, porque el propio campo gastó energía atrayendo el bloque hacia dentro.

Por último, en condensadores con varios dieléctricos, mira el corte. Si es perpendicular a las placas, cada dieléctrico toca ambas placas con parte del área: comparten voltaje porque las placas son equipotenciales, luego están en paralelo y sumas capacidades. Si el corte es paralelo a las placas, en capas apiladas, el campo atraviesa una capa tras otra con igual carga libre: están en serie y sumas inversos. En los miniproblemas pasa siempre centímetros a metros y microfaradios a faradios antes de calcular, y lleva tu libro original con marcadores limpios sin texto para ubicar rápido las tablas.

## Resumen flash

Cerramos con cuatro ideas clave. Primera: el campo apunta hacia potenciales menores, integrando desde fuera con continuidad en fronteras y referencia finita en hilos o planos infinitos. Segunda: las equipotenciales son perpendiculares al campo con trabajo nulo, y el trabajo del campo lleva signo opuesto al del agente externo. Tercera: la capacidad depende solo de geometría y medio; en paralelo se suman capacidades y en serie sus inversos. Cuarta: un dieléctrico multiplica la capacidad por kappa; con batería conectada suben carga y energía a voltaje fijo, y desconectado la carga es fija y bajan campo, voltaje y energía.

## Mini-quiz de repaso

Cuatro preguntas rápidas para afianzar conceptos.

Primera. En un hilo recto infinito sobre el eje equis con referencia finita, ¿qué distancia va dentro del logaritmo del potencial y por qué no pones cero en el infinito? Tómate unos segundos para pensarlo. Exacto: metes la distancia perpendicular usando solo y griega y zeta, y no pones cero en el infinito porque el logaritmo divergería.

Segunda. Conectas con un hilo dos esferas alejadas, una de radio doble que la otra. ¿Cuál acaba con más carga y cuál con mayor densidad superficial? Piénsalo un instante. Muy bien: igualan potencial, así que la grande tiene el doble de carga total, pero la pequeña concentra el doble de densidad superficial.

Tercera. Desconectas un condensador de la batería e introduces un dieléctrico de constante tres llenando el hueco. ¿Qué pasa con capacidad, voltaje y energía? Date unos segundos. Perfecto: la capacidad se triplica, la carga sigue igual, y tanto el voltaje como la energía bajan divididos por tres.

Cuarta. Un condensador lleva dos dieléctricos en capas apiladas paralelas a las placas. ¿Están en serie o en paralelo? Visualiza el campo un momento. Exacto: el campo atraviesa ambas capas con la misma carga libre, así que están en serie.

Ya tienes bajo control toda la intuición y las trampas de este capítulo. Mucho ánimo con los problemas y nos escuchamos en el episodio tres con los campos magnéticos.
