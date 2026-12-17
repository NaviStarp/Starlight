---
title: EP03 - Campos Magnéticos
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 3. Campos Magnéticos

Hola, qué tal. Bienvenido al tercer episodio de tu podcast de estudio para Fundamentos Físicos de la Informática de la UNED. Ponte los auriculares porque hoy cerramos el bloque electromagnético con un tema decisivo: los campos magnéticos.

Este capítulo pesa veinte horas en la guía, cierra la primera prueba de evaluación continua y ha sido siempre la tercera pregunta fija de examen. En el formato actual de la guía veintiséis veintisiete aparece por partida doble: en los seis miniproblemas de solución exacta, donde necesitas cuatro aciertos para pasar el corte, y en el problema extenso de electromagnetismo. Hoy lo entenderás con intuición pura, sin recitar fórmulas largas, detectando las trampas clásicas.

## Mapa del episodio

Recorreremos cinco bloques ordenados. Primero veremos la fuerza magnética sobre cargas, cables y efecto Hall. Segundo, el campo creado por corrientes mediante Biot y Savart con sus atajos geométricos. Tercero, el flujo magnético, Gauss y Ampère en cilindros, solenoides y toroides. Cuarto, la inducción de Faraday y Lenz con sus cuatro montajes estrella. Y quinto, la autoinducción, la inductancia mutua y la energía magnética, terminando con un resumen flash y un mini-quiz hablado. Vamos allá.

## Fuerza magnética sobre cargas, corrientes y efecto Hall

Un campo eléctrico empuja a cualquier carga, esté quieta o moviéndose. El campo magnético, medido en teslas, solo actúa sobre cargas en movimiento cuya trayectoria no sea paralela al campo. Si la carga está parada o viaja paralela a las líneas magnéticas, la fuerza es cero.

Cuando actúa, la fuerza magnética de Lorentz es siempre perpendicular a la velocidad y al campo. De ahí nace una regla clave de teoría: como es perpendicular al desplazamiento instantáneo, el campo magnético nunca realiza trabajo ni cambia la rapidez de la carga; únicamente curva su trayectoria. Si entra perpendicular en un campo uniforme, describe un círculo a rapidez constante. A mayor masa o velocidad, mayor radio; a mayor carga o campo, giro más cerrado. Y atento a la frecuencia ciclotrónica: el tiempo por vuelta no depende ni de la velocidad ni del radio, solo de la carga, la masa y el campo.

En un cable con corriente ocurre lo mismo a escala colectiva. Por eso dos hilos paralelos con corriente se atraen si van en el mismo sentido y se repelen si van en sentidos opuestos, con una fuerza por unidad de longitud proporcional a ambas corrientes e inversamente proporcional a la distancia. Esto resuelve el miniproblema típico de una espira rectangular junto a un hilo infinito: los dos lados perpendiculares sufren fuerzas opuestas que se anulan por simetría, así que la fuerza neta es la resta entre la fuerza sobre el lado paralelo cercano y el lejano. Además, una espira con corriente en un campo uniforme experimenta un par que alinea su momento magnético con el campo hasta su mínima energía.

Cerramos con el efecto Hall. Al meter una lámina plana con corriente dentro de un campo perpendicular, los portadores se desvían hacia un borde hasta que un campo eléctrico transversal equilibra la fuerza magnética, creando la tensión Hall entre bordes. Su signo delata si los portadores mayoritarios son huecos positivos o electrones negativos, y en función de la corriente resulta inversamente proporcional al espesor de la lámina, mientras la anchura se cancela.

## Ley de Biot y Savart y geometría de corrientes

Ahora preguntamos qué campo crean las corrientes. La ley universal es Biot y Savart: cada elemento de corriente aporta un campo proporcional a la intensidad, inversamente proporcional al cuadrado de la distancia y perpendicular al hilo y al vector hacia el punto. Con la mano derecha, el pulgar sigue la corriente y los dedos curvados indican si el campo entra o sale.

En examen combinarás segmentos rectos y arcos circulares usando resultados conocidos. Aquí van tus atajos. Primero, un segmento finito depende de la distancia perpendicular y los ángulos hacia sus extremos, pero comprueba siempre la geometría antes de operar: si la prolongación de un tramo recto pasa por el punto donde calculas el campo, su aporte es exactamente cero. En espiras de dos arcos unidos por tramos radiales, los tramos radiales valen cero en el centro.

Segundo, un hilo recto infinito cae inversamente con la distancia radial, y uno semi-infinito medido frente a su extremo da justo la mitad. Tercero, un arco circular en su centro es proporcional al ángulo dividido por el radio. Trampa mortal: el ángulo debe ir en radianes, nunca en grados. Sesenta grados son pi tercios radianes. Si combinas dos arcos concéntricos con sentidos de corriente opuestos, uno horario y otro antihorario, uno entra y otro sale, así que sus módulos se restan y manda el arco de menor radio. Por último, sobre el eje de una espira, el campo cae rápidamente al alejarte del centro. Marca estas tablas en tu libro original con un separador limpio.

## Flujo magnético, ley de Gauss y ley de Ampère

El flujo magnético, en webers, mide cuántas líneas atraviesan una superficie. La ley de Gauss magnética dice que el flujo neto en cualquier superficie cerrada es cero porque no hay monopolos magnéticos: todas las líneas son cerradas.

La ley de Ampère establece que la circulación del campo magnético a lo largo de una curva cerrada es proporcional a la corriente neta enlazada en su interior, con signo según la mano derecha. ¿Cuándo eliges Ampère frente a Biot y Savart? Biot y Savart funciona siempre, pero exige integrar. Ampère solo permite despejar el campo cuando la simetría garantiza módulo constante y tangente a la curva: hilos infinitos, cilindros largos, solenoides ideales y toroides. Para tramos finitos o arcos, usa Biot y Savart.

Repasa las zonas de los cilindros en Ampère. En un cilindro macizo uniforme, fuera encierras toda la corriente y el campo cae inversamente con el radio como un hilo; dentro, la corriente enlazada crece con el área, o sea con el radio al cuadrado, así que al dividir por la longitud de la curva el campo crece linealmente desde cero hasta la superficie. Si el cilindro es hueco, en el agujero interior el campo es cero; dentro de la pared conductora la corriente enlazada es la fracción del área anular entre el radio interior y tu radio respecto al área metálica total; y fuera decae como un hilo. Con varios cilindros concéntricos, suma con su signo todas las corrientes interiores a tu curva; en un cable coaxial con ida y vuelta iguales, fuera el campo es cero. Por último, un solenoide largo tiene campo interior uniforme proporcional a espiras por metro y corriente, y nulo fuera; en un toroide el campo queda dentro del núcleo y decae inversamente con el radio.

## Inducción electromagnética: ley de Faraday y ley de Lenz

Llegamos al bloque estrella: la inducción. Faraday descubrió que la fuerza electromotriz inducida equivale a menos la derivada temporal del flujo magnético. Ese menos es la ley de Lenz: la corriente inducida crea un campo que se opone a la variación del flujo, nunca al campo en sí. Si el flujo hacia dentro sube, crea campo hacia fuera; si baja, crea campo hacia dentro. Dividiendo esa tensión entre la resistencia obtienes la corriente inducida.

Repasemos los cuatro casos estrella de la UNED. Caso uno: espira fija en campo variable en el tiempo. Cuidado con la trampa del área efectiva: si el campo variable ocupa un círculo de diez centímetros y tu espira mide doce, el flujo solo atraviesa la zona con campo, así que usa siempre el área menor. Si el campo proviene de hilos con corriente variable, integras el inverso de la distancia a lo ancho de la espira, saliendo logaritmos naturales de distancias, y derivas la corriente respecto al tiempo.

Caso dos: espira girando a velocidad angular constante en campo uniforme. El flujo sigue un coseno y al derivar aparece un seno multiplicado por la velocidad angular. La fuerza electromotriz máxima vale el producto del número de espiras, el campo, el área y la velocidad angular.

Caso tres: barra deslizándose sobre raíles en el campo de un hilo infinito. Tanto por variación de área como por fuerza electromotriz de movimiento integrando velocidad por campo, aparece la velocidad instantánea de la barra multiplicada por el logaritmo natural del cociente de radios de ambos raíles. Si parte del reposo con aceleración constante, sustituye la velocidad por aceleración por tiempo.

Caso cuatro: varilla o disco girando en un campo uniforme paralelo al eje. La velocidad tangencial crece linealmente desde el centro al borde, lo que al integrar produce un factor un medio: la tensión entre eje y borde vale un medio del campo por la velocidad angular y por el radio al cuadrado. Trampa de unidades: pasa siempre las revoluciones por minuto a radianes por segundo multiplicando por dos pi y dividiendo entre sesenta, y pasa centímetros a metros.

## Autoinducción, inductancia mutua y energía magnética

Cuando cambia la corriente en una bobina, su propio flujo varía e induce una tensión interna que frena el cambio. Es la autoinducción, medida en henrios, la inercia eléctrica del circuito. Depende solo de la geometría: en un solenoide largo crece con el cuadrado de las espiras y el área, dividido por la longitud; en un cable coaxial depende de la longitud y del logaritmo natural de la razón de radios. Si hay dos bobinas cercanas, la variación en una induce tensión en la otra mediante la inductancia mutua, simétrica entre ambas. Y la energía almacenada en una bobina vale un medio de la autoinducción por la corriente al cuadrado, con una densidad espacial de energía proporcional al cuadrado del campo magnético.

## Resumen flash

Quédate con cuatro ideas. Primera: la fuerza magnética no hace trabajo porque es perpendicular a la velocidad, mientras corrientes paralelas iguales se atraen y opuestas se repelen. Segunda: usa Biot y Savart en segmentos y arcos descartando tramos alineados y usando radianes, y reserva Ampère para geometrías simétricas. Tercera: por Faraday y Lenz la corriente inducida frena el cambio de flujo, vigilando el área efectiva con campo. Cuarta: pasa revoluciones por minuto y centímetros al Sistema Internacional antes de teclear ningún miniproblema.

## Mini-quiz de repaso

Tres preguntas rápidas para fijar conceptos.

Primera. Dos arcos concéntricos unidos por dos tramos rectos radiales hacia el centro común. ¿Cuánto aportan los tramos radiales al campo en el centro? Tómate unos segundos para pensarlo... ... Exacto, cero. Su prolongación pasa por el centro y el producto vectorial se anula.

Segunda. Una espira de quince centímetros de radio rodea un campo variable confinado en un círculo de diez centímetros. ¿Qué radio usas para el área del flujo? Piénsalo un momento... ... Muy bien, diez centímetros pasados a metros. Donde no hay campo, no hay flujo.

Tercera. En una varilla girando en campo uniforme paralelo al eje, si duplicas la velocidad angular, ¿qué ocurre con la tensión entre extremos? Date unos segundos... ... Exacto, se duplica, porque es proporcional a un medio del campo por la velocidad angular y por el radio al cuadrado.

Buen trabajo hoy. Repasa estas ideas antes de practicar problemas y asegurarás puntos clave. Nos escuchamos en el próximo episodio.
