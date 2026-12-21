---
title: EP06 - Introducción a la Integración
editUrl: false
tags:
  - uned
  - informatica
  - fmi
  - podcast
---

# Episodio 6. Introducción a la Integración

Hola y bienvenido al sexto y último episodio de Fundamentos Matemáticos de la Informática. Hoy cerramos el temario con la Unidad Didáctica 6, dedicada a la introducción a la integración. Si antes nos centrábamos en derivar y medir velocidades de cambio, hoy damos la vuelta a la pregunta: queremos saber cuánto se acumula en total.

Dominar este tema es muy rentable en el examen de la UNED porque aparece en los dos últimos bloques. En el Ejercicio 3, de una variable, suele haber una opción con integral definida, racional, cambio de variable o derivada de integral con límites variables. Y en el Ejercicio 4, de varias variables, es habitual poder elegir una integral doble sobre un triángulo o en coordenadas polares.

## Mapa del episodio

Recorreremos cuatro bloques sin necesidad de papel delante. Primero entenderemos las sumas de Riemann, los dos Teoremas Fundamentales del Cálculo y la trampa de los límites variables. Luego veremos la escalera para elegir método de integración: inmediatas, partes con ALPES, sustitución y fracciones simples. En el tercer bloque saltaremos al plano con integrales dobles sobre rectángulos y recintos de Tipo uno y Tipo dos, incluyendo el cambio de orden. Y en el cuarto cerraremos con el cambio de variable en el plano, las coordenadas polares y su factor radio.

## Qué significa integrar y los dos teoremas fundamentales

Imagina un reloj que mide tu velocidad instantánea mientras caminas. Si fuese constante, bastaría multiplicar velocidad por tiempo. Como aceleras, frenas o retrocedes, las sumas de Riemann trocean el tiempo en intervalos diminutos, calculan el área de cada rectángulo finito y los suman todos. Cuando el número de rectángulos tiende a infinito, esa suma se convierte en la integral definida.

Si la función es positiva, la integral mide el área bajo la curva. Si toma valores negativos, esas zonas restan en lugar de sumar: mide el área neta con signo, igual que un depósito con un grifo que a veces llena y a veces desagua. Esta idea explica además un truco clásico de examen: un límite al infinito de uno entre ene por un sumatorio evaluado en ka partido por ene equivale a la integral definida de esa función entre cero y uno.

De esta geometría nacen las propiedades básicas: linealidad, orientación al invertir límites y, sobre todo, la aditividad para partir intervalos. Es obligatoria siempre que aparezca un valor absoluto o una función a trozos. Nunca integres un valor absoluto de golpe; busca dónde se anula lo de dentro, parte ahí el intervalo y estudia el signo en cada tramo.

Ahora llegan los dos Teoremas Fundamentales. El Primer Teorema Fundamental dice que si defines la función área acumulada desde un punto fijo hasta un límite superior variable equis, su derivada es la altura de la curva en equis. Derivar e integrar son procesos inversos.

En exámenes de la UNED, como en febrero de dos mil veintitrés, este teorema suele salir generalizado con regla de la cadena. Si ambos límites dependen de equis y te piden derivar la integral o hallar su polinomio de Taylor, no calcules la primitiva primero. Evalúa la función de dentro en el límite superior multiplicando por su derivada, y réstale la evaluación en el límite inferior multiplicando por su propia derivada.

El Segundo Teorema Fundamental, o Regla de Barrow, nos da el cálculo práctico: buscas cualquier primitiva, la evalúas en el extremo superior y restas su valor en el inferior. Y sobre integración numérica y la regla del trapecio: su idea consiste en usar trapecios en vez de rectángulos para ajustar mejor la curva, pero según las orientaciones oficiales estas fórmulas no entran en evaluación.

## Cómo elegir el método de integración sin atascarte

Frente a una integral del Ejercicio 3, sigue siempre cuatro escalones ordenados. El primero son las inmediatas con regla de la cadena mental. Comprueba si la derivada de lo de dentro acompaña multiplicando, salvo ajustar una constante. Así salen potencias, exponenciales y logaritmos cuando arriba está la derivada de abajo. Vigila también dos formas frecuentes: constante entre uno más función al cuadrado da arcotangente, y debajo con raíz de uno menos la función al cuadrado da arcoseno.

Si hay producto de familias distintas, sube al segundo escalón: integración por partes. Elige qué parte derivar usando la regla ALPES de mayor a menor prioridad: Arco, Logaritmos, Polinomios, Exponenciales y Senos o cosenos. Los arcos y logaritmos se derivan porque al derivarlos se limpian, y los polinomios bajan de grado. Y si ves un logaritmo o una arcotangente solos, tómalos como parte a derivar y usa un uno invisible como parte a integrar.

El tercer escalón es la sustitución o cambio de variable, ideal ante una raíz incómoda dentro de otra función, como ocurrió en febrero de dos mil veinticinco con la exponencial de raíz de dos equis. Cuidado con la trampa mortal en integrales definidas: si cambias la variable, o bien transformas también los límites al nuevo mundo, o bien deshaces el cambio antes de aplicar Barrow. Mezclar límites antiguos con variable nueva es fallo grave.

El cuarto escalón son las integrales racionales, cocientes de polinomios. Antes de descomponer, compara siempre los grados. Si el grado del numerador es mayor o igual que el del denominador, primero debes dividir los polinomios hasta obtener un resto de grado estrictamente menor. Después factorizas el denominador: cada raíz simple aporta un logaritmo; una raíz múltiple pide potencias crecientes hasta su multiplicidad; y un factor cuadrático irreducible lleva arriba un término lineal, que se parte en un logaritmo usando la derivada y una arcotangente completando cuadrados.

## Saltando al plano con integrales dobles sobre rectángulos y recintos

En el Capítulo 17 saltamos de la recta al plano. Ahora integramos la altura de una superficie sobre una región plana para obtener un volumen. Y si esa altura vale uno en todo el recinto, la integral doble nos devuelve directamente el área de la región.

Sobre un rectángulo con límites fijos en ambos ejes, el Teorema de Fubini permite integrar en dos pasos seguidos en el orden que prefieras, congelando la otra variable como una constante mientras integras la primera.

Cuando la región no es rectangular sino un triángulo o una cuña entre curvas, es obligatorio dibujar el recinto antes de escribir ninguna integral. Describimos el dibujo como conjunto proyectable de Tipo uno o de Tipo dos, recordando siempre la regla de oro: la integral exterior lleva límites numéricos constantes, mientras que la interior puede llevar funciones de la variable de fuera.

Para distinguirlos, imagina escanear el dibujo con un láser. En Tipo uno fijas equis entre constantes y trazas rayos verticales de suelo a techo para acotar la i griega. En Tipo dos fijas i griega entre constantes y trazas rayos horizontales de izquierda a derecha para acotar la equis. Elegir bien ahorra trabajo: en el triángulo de septiembre de dos mil veintiséis, con base horizontal arriba y vértice abajo, Tipo uno obliga a partir en dos integrales, mientras que Tipo dos sale en una sola pieza.

De aquí nace el truco estrella de examen: el cambio de orden de integración. Si te dan una integral doble cuya integral interior es imposible, como el coseno de equis al cubo respecto de equis que cayó en septiembre de dos mil veinticuatro, dibuja el recinto desde los límites, pásalo de Tipo dos a Tipo uno e invierte el orden. Al integrar primero en i griega, aparece una equis al cuadrado multiplicando y la integral se vuelve inmediata.

## Coordenadas polares y cambio de variable en el plano

Cuando el recinto tiene círculos, sectores o coronas, usamos el cambio de variable en el plano para convertirlo en un rectángulo cómodo. Como curvar la cuadrícula altera el tamaño de cada parche, piensa en porciones de pizza mucho más anchas en el borde que en el centro, multiplicamos siempre por el valor absoluto del determinante jacobiano.

En el Ejercicio 4 reinan las coordenadas polares, con radio erre al origen y ángulo theta. Aquí equis al cuadrado más i griega al cuadrado se simplifica en erre al cuadrado, y el jacobiano nos da la regla sagrada: el elemento de área pasa a ser erre multiplicado por diferencial de erre y diferencial de theta.

Activa aquí las dos alertas rojas antes de entregar. Primera alerta: nunca olvides añadir esa erre del jacobiano dentro de la integral; olvidarla arruina todo el ejercicio. Segunda alerta: comprueba los límites del ángulo en tu dibujo. Un círculo completo va de cero a dos pi; el primer cuadrante, de cero a pi medios; el segundo cuadrante, como en febrero de dos mil veintiséis, va de pi medios a pi; y el semiplano derecho, de menos pi medios a pi medios. Y si el círculo está desplazado fuera del origen, usa polares desplazadas sumando el centro: el jacobiano sigue siendo exactamente la misma erre.

Recuerda también brevemente las transformaciones afines entre triángulos, que llevan cualquier triángulo oblicuo al triángulo unidad con un jacobiano constante igual al doble de su área.

## Resumen flash

Cerramos las cuatro ideas clave. Integrar mide área neta con signo, y derivar una integral con límites variables exige aplicar la regla de la cadena en ambos extremos. Para hallar primitivas sigue el orden de inmediatas, partes con ALPES, sustitución actualizando límites si es definida y división previa en racionales impropias. En integrales dobles dibuja siempre el recinto, pon constantes en la integral exterior y cambia el orden si la interior no tiene primitiva elemental. Por último, en polares recuerda multiplicar por la erre del jacobiano y revisar el cuadrante del ángulo.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar conceptos.

Primera pregunta. Tienes que derivar una integral cuyos límites van desde equis hasta equis al cuadrado. ¿Qué paso no puedes saltarte? Tómate unos segundos para pensarlo.

Exacto, aplicar la regla de la cadena en ambos extremos: evalúas dentro en equis al cuadrado multiplicando por dos equis y restas la evaluación en equis multiplicando por uno.

Segunda pregunta. Integras una fracción de polinomios con grado cuatro arriba y grado dos abajo. ¿Qué haces antes de descomponer en fracciones simples? Tómate unos segundos para pensarlo.

Muy bien, primero divides los polinomios hasta que el grado del resto sea menor que el del denominador.

Tercera pregunta. Te dan una integral doble con el coseno de equis al cubo dentro, imposible de integrar respecto de equis. ¿Cómo la desbloqueas? Tómate unos segundos para pensarlo.

Perfecto, dibujas el recinto y cambias el orden de integración al tipo contrario para que salga un factor equis al cuadrado multiplicando.

Cuarta pregunta. Pasas a polares una integral sobre el segundo cuadrante de un círculo de radio tres. ¿Qué límites tienen radio y ángulo, y qué factor añades? Tómate unos segundos para pensarlo.

Exacto, radio de cero a tres, ángulo de pi medios a pi, y multiplicas obligatoriamente por el factor erre del jacobiano.

Con esto terminamos la serie de Fundamentos Matemáticos de la Informática. Ya tienes todo el mapa mental de la asignatura. Ahora toca practicar con exámenes anteriores y repasar la lista anti-errores antes de entregar. Mucho ánimo y a por todas.
