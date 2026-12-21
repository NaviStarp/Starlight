---
title: EP07 - Dispositivos Electrónicos
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 7. Dispositivos Electrónicos

Hola, ¿qué tal? Ponte los auriculares y camina a buen ritmo, porque hoy entramos en el corazón físico de los ordenadores: los dispositivos electrónicos. Dejamos atrás los componentes pasivos lineales para descubrir los semiconductores, los diodos, los transistores bipolares y los transistores MOSFET.

¿Por qué es tan rentable dominar este capítulo para la UNED? Cierra la segunda PEC con doce horas de peso y en las convocatorias de dos mil veintidós a dos mil veintiséis ha sido el protagonista habitual de la sexta pregunta, tanto con diodos en continua o recortadores como con el punto de trabajo de un BJT. En el formato actual de ciento veinte minutos, su valor es doble: es candidato directo a un miniproblema numérico donde necesitas el valor exacto para superar el corte de cuatro sobre seis, y además es la base obligatoria para resolver el problema extenso de puertas lógicas del capítulo ocho. Vamos a construir una intuición física clara, sin papel ni lápiz, para evitar sus trampas.

## Mapa del episodio

Recorreremos cuatro bloques. Primero veremos qué ocurre dentro de un semiconductor y cómo el dopado transforma su comportamiento. Segundo, analizaremos la unión PN y los diodos, sus tres modelos de circuito, los tipos Zener y Schottky, y los métodos para recortadores y mallas con varios diodos. Tercero, abordaremos el transistor bipolar BJT y la gran trampa de la saturación. Cuarto, cerraremos con los transistores MOSFET, comparando sus regiones con las del bipolar.

## Bandas de energía y semiconductores dopados

Para entender un chip hay que saber por qué el cobre conduce, el vidrio aísla y el silicio permite elegir. La respuesta está en la teoría de bandas de energía. Imagina un edificio de dos plantas para los electrones: la planta baja es la banda de valencia, donde siguen atados a sus átomos, y la primera planta es la banda de conducción, donde se mueven libremente creando corriente.

En un conductor, ambas bandas se solapan o la superior ya está medio llena; no hay escalón y la corriente fluye enseguida. En un aislante hay una banda prohibida enorme, de cinco electronvoltios o más, imposible de saltar normalmente. En medio están los semiconductores, como el silicio con un salto de uno coma doce electronvoltios o el germanio con cero coma sesenta y siete.

En un semiconductor puro o intrínseco, la agitación térmica hace que algunos electrones salten arriba, dejando abajo un hueco que actúa como carga positiva móvil. Cada salto crea un par de electrón y hueco en igual concentración. Aquí manda la ley de acción de masas: a temperatura constante, el producto de electrones por huecos es igual al cuadrado de la concentración intrínseca. Si disparas una población, la otra se desploma en igual proporción.

Ese truco es el dopado, que crea semiconductores extrínsecos. Con impurezas pentavalentes como fósforo, arsénico o antimonio sobran electrones libres: obtenemos material tipo N, con mayoría de electrones y minoría de huecos. Con impurezas trivalentes como boro, aluminio, galio o indio faltan enlaces y nacen huecos: obtenemos material tipo P, con mayoría de huecos.

Estas cargas se mueven de dos formas. La corriente de arrastre o deriva surge al aplicar un campo eléctrico: las cargas bajan como pelotas por una rampa, más rápido cuanto mayor sea su movilidad. La corriente de difusión no necesita campo eléctrico, solo diferencia de concentración: como abrir un perfume en una esquina y ver cómo se reparte hacia donde hay menos densidad. Einstein demostró que difusión y movilidad quedan ligadas por la tensión térmica, que a trescientos kelvin vale entre veinticinco y veintiséis milivoltios.

## La unión PN y los diodos en circuito

Al juntar un bloque P con otro N nace el diodo. En la frontera, electrones y huecos se difunden y recombinan, dejando una franja vacía llamada zona de deplexión con una barrera de potencial interna.

En polarización directa, positivo al ánodo P y negativo al cátodo N, reduces esa barrera. Al superar la tensión umbral, unos cero coma seis a cero coma siete voltios en silicio o cero coma dos a cero coma tres en germanio, la corriente sube exponencialmente según la ecuación de Shockley. En polarización inversa ensanchas la zona vacía y el diodo corta: solo pasa una diminuta corriente inversa de saturación, hasta alcanzar la tensión de ruptura.

En la UNED usamos tres modelos equivalentes del diodo. El diodo ideal es un cortocircuito en conducción y un circuito abierto en corte; sirve en recortadores con señales grandes frente al umbral o análisis cualitativos. El modelo de fuente umbral sustituye el diodo encendido por una pila fija de cero coma seis o cero coma siete voltios en contra; es el estándar en continua y puertas DTL y TTL. El modelo lineal por tramos añade en serie una resistencia dinámica; úsalo solo cuando el enunciado te dé esa resistencia en ohmios.

Recuerda dos diodos especiales. El diodo Zener trabaja en polarización inversa dentro de la ruptura manteniendo una tensión fija muy útil como desplazador de nivel, mientras que en directa es un diodo normal. El diodo Schottky es una unión metal con semiconductor de menor caída directa, unos cero coma tres voltios, y conmutación ultrarrápida al no almacenar portadores minoritarios; de ahí viene la familia TTL Schottky.

En recortadores de onda usa el método de puntos extremos con diodo ideal: evalúa el pico positivo, el pico negativo y el cruce por cero. Si conduce en serie deja pasar la señal; si conduce en paralelo hacia una pila o masa, recorta la salida a esa tensión. Para mallas continuas con varios diodos aplica el método de hipótesis: supón estados encendido o apagado, resuelve por nudos o Millman y comprueba coherencia. Todo diodo encendido debe llevar corriente positiva o nula de ánodo a cátodo, y todo diodo apagado debe quedar con tensión de ánodo menos cátodo por debajo del umbral. Si falla una condición, cambia la hipótesis y recalcula.

## El transistor bipolar BJT y la trampa de la saturación

Pasamos al transistor bipolar BJT, con Base, Colector y Emisor. La flecha del símbolo siempre está en el Emisor y marca el sentido real de su corriente: saliente en NPN y entrante en PNP, donde se invierten polaridades. Siempre se cumple que la corriente de emisor suma la de base más la de colector.

Imagina un NPN como un grifo regulado por la base según sus dos uniones. En corte ambas están en inversa, la base no llega a cero coma siete voltios y no hay corrientes: interruptor abierto. En activa directa la unión base con emisor conduce fija a cero coma siete voltios y la de colector sigue en inversa: el transistor amplifica, la corriente de colector es beta veces la de base y la tensión entre colector y emisor supera el mínimo de saturación. En saturación ambas uniones están en directa: el circuito externo limita la corriente, el transistor cierra como interruptor con tensión entre colector y emisor muy baja, unos cero coma dos voltios o cero si se idealiza, y la corriente de colector pasa a ser menor que beta veces la de base.

Aquí cae la gran trampa de examen: ver una beta en el enunciado y usar que la corriente de colector es beta por la de base sin comprobar si saturó. Si está saturado, te saldrá una tensión colector con emisor imposible o negativa.

Aplica siempre este protocolo. Primero, reduce cualquier divisor en la base a su equivalente de Thévenin. Segundo, comprueba corte viendo si esa tensión supera cero coma siete voltios. Tercero, asume activa: despeja la corriente de base en la malla de entrada usando que la de emisor vale beta más uno veces la de base, calcula la de colector con beta y halla la tensión entre colector y emisor en la salida. Cuarto, comprueba: si esa tensión iguala o supera la de saturación, estaba en activa y terminaste; si es menor o negativa, está saturado. Entonces descarta beta, fija las tensiones de saturación en entrada y salida y resuelve las dos mallas acopladas para hallar las corrientes reales, verificando al final que la nueva corriente de colector es positiva y menor que beta veces la de base.

Recuerda además que en pequeña señal la transconductancia sube con la corriente de colector y la resistencia de entrada baja, y que en conmutación rápida el gran retraso al apagar un BJT saturado es el tiempo de almacenamiento para evacuar los minoritarios de la base.

## Transistores MOSFET de efecto campo

Cerramos con los transistores MOSFET, protagonistas de la electrónica digital moderna. Frente al BJT controlado por corriente, el MOSFET se controla por tensión entre Puerta y Fuente. Sus terminales son Puerta, Drenador, Fuente y sustrato, y gracias al óxido aislante la corriente de puerta en reposo es exactamente cero.

En un NMOS de enriquecimiento con umbral positivo hay tres regiones. Si la tensión entre puerta y fuente no supera el umbral, está en corte sin corriente. Si lo supera, nace el canal y manda el exceso de puerta sobre el umbral. Cuando la tensión entre drenador y fuente es menor que ese exceso, trabaja en zona óhmica o de triodo como una resistencia controlada por puerta, ideal para dar un cero lógico sólido. Cuando la tensión entre drenador y fuente iguala o supera ese exceso, entra en saturación.

Cuidado con la segunda trampa del tema: en un MOSFET, saturación significa lo contrario que en un BJT. En el bipolar es interruptor cerrado; en el MOSFET es la meseta plana de corriente constante cuadrática, equivalente a la zona activa del bipolar. Además, recuerda tres claves: el PMOS invierte signos conduciendo cuando la fuente supera a la puerta en más del umbral; un MOSFET de carga con puerta unida al drenador siempre está en saturación cuando conduce; y un MOSFET de deplexión ya tiene el canal formado con umbral negativo en NMOS, conduciendo incluso con cero voltios en puerta.

## Resumen flash

Sintetizamos cinco ideas clave. Primera: la ley de acción de masas mantiene constante el producto de electrones por huecos, y el dopado dispara un portador hundiendo al otro. Segunda: en recortadores usa diodo ideal y puntos extremos, y en varios diodos continuos usa hipótesis comprobando signos de corriente y tensión umbral. Tercera: en BJT verifica siempre que la tensión entre colector y emisor no caiga bajo saturación antes de aceptar la relación con beta. Cuarta: el retardo al apagar un BJT saturado es evacuar los minoritarios de la base, algo que evita el diodo Schottky. Quinta: en MOSFET no entra corriente de puerta, la zona óhmica cierra el interruptor y la saturación es la zona de corriente constante.

## Mini-quiz de repaso

Comprobemos tu dominio con tres preguntas rápidas.

Primera pregunta. Supones encendidos dos diodos en continua y al resolver las mallas por el segundo circula una corriente negativa desde el ánodo al cátodo. ¿Es válida tu solución? Tómate unos segundos para pensarlo... ... Exacto, no es válida. Un diodo encendido debe llevar corriente positiva o nula de ánodo a cátodo; ese signo negativo delata que está en corte y debes recalcular abriéndolo.

Segunda pregunta. Calculas un BJT suponiendo activa con beta y obtienes menos un voltio entre colector y emisor. ¿Qué significa y qué haces? Piénsalo un momento... ... Muy bien. Ese valor negativo indica saturación. Descartas beta, fijas las tensiones de saturación y resuelves el sistema de dos mallas acopladas.

Tercera pregunta. Un NMOS de enriquecimiento tiene umbral de un voltio, cuatro voltios en puerta y medio voltio en drenador respecto a fuente. ¿En qué región trabaja? Tómate unos segundos... ... Perfecto. El exceso de puerta es tres voltios y la tensión de drenador es medio voltio, menor que tres, así que trabaja en zona óhmica como una resistencia controlada.

Con esto dominas la base de la electrónica digital que veremos en el Episodio 8. Sigue con ese ritmo y nos escuchamos pronto. ¡Mucho ánimo!
