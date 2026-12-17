---
title: EP09 - Dispositivos Fotónicos
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 9. Dispositivos Fotónicos

Bienvenido de nuevo, futuro ingeniero o ingeniera. Hoy cerramos Fundamentos Físicos de la Informática con el capítulo nueve, dedicado a los dispositivos fotónicos. Al ver que la guía docente le asigna apenas cuatro horas y que no salió en las preguntas de desarrollo entre dos mil veintidós y dos mil veintiséis, quizá pienses en saltártelo. Sería un error estratégico grave. En el nuevo formato de examen de ciento veinte minutos, la primera parte incluye seis miniproblemas teórico-prácticos de solución numérica exacta, a medio punto cada uno, y necesitas al menos dos puntos, es decir, cuatro aciertos, para que te corrijan los dos problemas largos. Este tema es el candidato perfecto para un miniproblema rápido sobre energía del fotón, longitud de onda de corte, ángulo crítico o apertura numérica. Así que sube el volumen y vamos a dominar la óptica electrónica sin mirar ni una hoja.

## Mapa del episodio

En este episodio recorreremos cuatro bloques claros. Empezaremos por la dualidad onda-partícula de la luz, la absorción fotoeléctrica en semiconductores y la diferencia física entre un lede y un diodo láser. Después repasaremos el catálogo de sensores optoelectrónicos, desde el humilde fotorresistor hasta el fotomultiplicador, fijando cómo se polariza cada uno. En tercer lugar entraremos en la fibra óptica para visualizar la reflexión interna total, el ángulo límite y la apertura numérica. Terminaremos viendo los tipos de fibra, la dispersión modal, la atenuación y las trampas de examen más frecuentes en la UNED.

## La doble cara de la luz y el salto cuántico

La luz combina dos comportamientos complementarios: viaja como una onda electromagnética y golpea la materia como una lluvia de paquetes discretos llamados fotones. Como onda, avanza en el vacío a unos trescientos millones de metros por segundo, y al entrar en vidrio o silicio se frena según el índice de refracción del medio, que es siempre mayor que uno. Cuanto mayor es el índice, menor es la velocidad de propagación y más se acorta la longitud de onda dentro del material, mientras la frecuencia permanece intacta.

Al interactuar con un semiconductor, la luz actúa como granizo. Cada fotón aporta una energía proporcional a su frecuencia e inversamente proporcional a su longitud de onda: longitud de onda corta significa fotón muy energético, como el azul o ultravioleta; longitud de onda larga significa fotón débil, como el rojo o infrarrojo.

Imagina un semiconductor con la banda de valencia abajo y la banda de conducción arriba, separadas por un escalón llamado gap. Para crear un par electrón-hueco, un fotón individual debe superar ese gap; si trae menos energía, atraviesa el material sin absorción. Esto fija la longitud de onda de corte: por debajo hay detección y por encima no. Para comprobar cálculos mentales rápidos, recuerda que el producto de la energía en electronvoltios por la longitud de onda en nanómetros ronda siempre mil doscientos cuarenta; así, seiscientos veinte nanómetros equivalen a unos dos electronvoltios.

El proceso inverso ocurre cuando electrones y huecos se recombinan emitiendo luz. Un diodo emisor de luz o lede usa una unión PN de gap directo, como arseniuro de galio o nitruro de galio, polarizada en directa; la recombinación es espontánea y produce luz incoherente. Un diodo láser encierra esa unión en una cavidad resonante con inversión de población: cada fotón que pasa provoca emisión estimulada, obligando a caer a otros electrones al mismo compás. Así logra un haz coherente, monocromático y direccional, ideal para inyectar datos en fibra óptica.

## El zoo de los dispositivos optoelectrónicos

Para no confundir los detectores ópticos en el examen, pregúntate siempre si tienen unión PN y cómo se polarizan. El más sencillo es el fotorresistor o LDR, un elemento pasivo sin unión PN basado en fotoconductividad: al recibir luz aumentan los portadores libres y su resistencia eléctrica cae en picado. Es barato y útil para sensores crepusculares o luxómetros simples, aunque lento.

Con unión PN tenemos tres piezas clave. La célula fotovoltaica o solar funciona sin polarización externa: la luz separa pares electrón-hueco y el dispositivo opera en el cuarto cuadrante generando tensión en circuito abierto y corriente de cortocircuito para entregar energía eléctrica. El fotodiodo, en cambio, trabaja siempre en polarización inversa. Al invertir la unión casi no circula corriente en oscuridad y se ensancha la zona de agotamiento, de modo que los fotones generan una fotocorriente inversa rápida y estrictamente proporcional al flujo luminoso. Es el estándar en receptores de fibra óptica y optoacopladores. El fototransistor lleva esa lógica a un transistor bipolar con la base al aire y una ventana en la unión base-colector: la fotocorriente actúa como corriente de base y se amplifica por la ganancia del transistor más uno. Gana sensibilidad frente al fotodiodo, pero pierde velocidad.

En aplicaciones especiales destacan dos dispositivos más. El dispositivo de carga acoplada o CCD forma una matriz de condensadores MOS que acumulan carga proporcional a la luz incidente y la desplazan en serie mediante relojes de transferencia, siendo la base clásica de las cámaras digitales y sensores de imagen. Por su parte, el tubo fotomultiplicador combina el efecto fotoeléctrico en un fotocátodo con una cascada de emisión secundaria entre dinodos sometidos a alta tensión de kilovoltios. Alcanza ganancias cercanas al millón, lo que permite detectar fotones individuales en física o medicina.

Para comparar sensores usamos dos magnitudes. La responsividad mide los amperios de fotocorriente por cada vatio óptico recibido. La eficiencia cuántica es la fracción de fotones incidentes que produce un par electrón-hueco recogido. A mayor eficiencia cuántica, mayor responsividad; además, a igual eficiencia, longitudes de onda más largas llevan menos energía por fotón, exigiendo más fotones por vatio, así que la responsividad crece hasta caer al superar la longitud de onda de corte.

## Fibra óptica y la trampa de la luz guiada

La fibra óptica guía impulsos luminosos por un hilo transparente aprovechando la reflexión interna total. Consta de un núcleo central de índice de refracción alto rodeado por un revestimiento o cladding de índice ligeramente menor. Cuando un rayo intenta salir del núcleo hacia el revestimiento, la ley de Snell indica que se aleja de la perpendicular a la pared, llamada normal. Si lo inclinamos cada vez más, alcanza el ángulo límite o crítico, instante en que el rayo saldría rasante a noventa grados de la normal. Todo rayo que incida sobre la frontera núcleo-revestimiento con un ángulo respecto a la normal mayor o igual que ese ángulo crítico rebota íntegro hacia el interior sin escapar.

Comprueba siempre el sentido físico de tu resultado en el examen: el seno del ángulo crítico es igual al índice del revestimiento dividido entre el índice del núcleo. Como el seno nunca puede superar la unidad, el índice pequeño siempre va arriba y el grande abajo; si la calculadora te da error, los invertiste.

La luz entra desde el aire, de índice prácticamente uno, por la cara frontal. Si entra muy inclinada respecto al eje longitudinal, chocará contra la pared por debajo del ángulo crítico y se fugará. El semiángulo máximo que queda guiado define el cono de aceptación, y su seno por el índice exterior es la apertura numérica. Equivale a la raíz cuadrada de la diferencia entre el núcleo al cuadrado y el revestimiento al cuadrado: mayor contraste de índices implica mayor apertura numérica y cono más ancho.

## Tipos de fibra, dispersión y pérdidas en el enlace

Un cono muy ancho facilita acoplar luz de un lede, pero provoca dispersión modal. En una fibra multimodo de índice escalonado, con un núcleo ancho de unos cincuenta a sesenta y dos coma cinco micrómetros y salto abrupto de índice, coexisten rayos axiales casi rectos y rayos en zigzag. Los rayos en zigzag recorren más distancia y llegan retrasados respecto a los centrales, ensanchando cada pulso digital hasta confundir unos bits con otros.

Para frenar la dispersión modal existen dos soluciones. La fibra multimodo de índice gradual reduce suavemente el índice desde el centro hacia el borde del núcleo, de modo que los rayos periféricos recorren más camino pero viajan más rápido por vidrio menos denso y empatan con los centrales. La solución definitiva para largas distancias es la fibra monomodo: estrecha su núcleo hasta ocho o diez micrómetros, de forma que solo admite un único modo de propagación. Así elimina la dispersión modal por completo y alcanza decenas de kilómetros con enorme ancho de banda.

La señal también sufre atenuación en decibelios por kilómetro debida a absorción, dispersión de Rayleigh y curvaturas, medida comparando logarítmicamente la potencia de entrada y de salida por unidad de longitud. Las fibras de sílice presentan tres ventanas estándar de mínima atenuación: ochocientos cincuenta, mil trescientos diez y mil quinientos cincuenta nanómetros.

Antes de terminar, grábate cuatro alertas anti-trampas para el examen de la UNED. Primero, convierte todo al Sistema Internacional antes de teclear: pasa nanómetros a metros multiplicando por diez elevado a menos nueve, y distingue julios de electronvoltios. Segundo, no mezcles el ángulo crítico, que se mide contra la normal a la pared lateral, con el ángulo de aceptación, que se mide contra el eje longitudinal de la fibra. Tercero, vigila si la calculadora está en grados o en radianes al resolver funciones trigonométricas. Cuarto, lleva el libro original limpio de anotaciones con un marcador en las fórmulas del capítulo nueve para verificar en segundos y asegurar esos cuatro miniproblemas exactos de corte.

## Resumen flash

Quédate con cuatro pilares del capítulo nueve. Primero, la luz viaja frenada según el índice de refracción y entrega energía en fotones que solo excitan electrones en un semiconductor si superan el gap por debajo de la longitud de onda de corte. Segundo, el fotorresistor cambia su resistencia sin unión PN, la célula solar genera potencia sin polarización, el fotodiodo opera rápido en inversa, el fototransistor amplifica perdiendo velocidad y el láser usa emisión estimulada frente a la espontánea del lede. Tercero, la fibra guía luz por reflexión interna total cuando el índice del núcleo supera al del revestimiento y el ángulo respecto a la normal alcanza el ángulo crítico. Cuarto, la fibra monomodo suprime la dispersión modal en las ventanas de baja atenuación.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas de recuerdo activo. Haz una breve pausa tras cada una antes de escuchar la respuesta.

Primera pregunta. Si iluminas un fotodiodo con luz por encima de la longitud de onda de corte, ¿por qué no genera fotocorriente aunque aumentes la intensidad, y cómo debe polarizarse? Tómate unos segundos para pensarlo.

Exacto. Cada fotón trae menos energía que el gap y no puede excitar electrones, sin importar cuántos lleguen; además, debe polarizarse en inversa para ser rápido y lineal.

Segunda pregunta. Si bajas ligeramente el índice del revestimiento manteniendo el del núcleo, ¿qué pasa con la apertura numérica y el cono de aceptación? Piénsalo un instante.

Correcto. Aumenta la diferencia de cuadrados entre ambos índices, así que sube la apertura numérica y se ensancha el cono de aceptación.

Tercera pregunta. ¿Qué distingue físicamente a un diodo láser de un lede, y qué desventaja tiene el fototransistor frente al fotodiodo? Tómate un momento para responder.

Muy bien. El láser emplea emisión estimulada en cavidad resonante logrando luz coherente frente a la emisión espontánea del lede, y el fototransistor gana sensibilidad pero es mucho más lento que el fotodiodo.

Cuarta pregunta. ¿Por qué una fibra monomodo elimina la dispersión modal frente a una multimodo escalonada? Tómate unos segundos.

Eso es. Su núcleo estrecho de ocho a diez micrómetros admite un único modo, suprimiendo diferencias de recorrido entre rayos.

Has completado los nueve capítulos de Fundamentos Físicos de la Informática. Ya dominas la intuición y las trampas del examen. Confía en tu preparación, cuida las unidades y a por esa nota. ¡Hasta el próximo repaso!
