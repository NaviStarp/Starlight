---
title: EP04 - Circuitos de Corriente Continua
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 4. Circuitos de Corriente Continua

Hola y bienvenido al episodio cuatro de Fundamentos Físicos de la Informática. Hoy damos un giro clave: dejamos la electrostática y el magnetismo en el vacío para entrar en la teoría de circuitos, arrancando con la corriente continua.

Quizá hayas notado que en los exámenes pasados la corriente continua pura apenas sale como cuestión aislada, como en septiembre de dos mil veintidós. ¡No te fíes! Este capítulo pesa diez horas en la guía, entra en la segunda evaluación continua y es el cimiento indispensable de toda la segunda mitad del temario. Sin dominar lo de hoy, no puedes atacar los transitorios del capítulo cinco, la alterna del capítulo seis ni la polarización de diodos, transistores y puertas lógicas de los capítulos siete y ocho.

Ten presente el formato de examen de la guía veintiséis veintisiete: ciento veinte minutos con seis miniproblemas iniciales donde solo puntúa la solución numérica exacta, exigiendo al menos cuatro de seis, es decir, dos puntos sobre tres, para que te corrijan los dos problemas extensos. Así que, mientras caminas o viajas, vamos a construir intuición física y a detectar las trampas típicas.

## Mapa del episodio

Recorreremos cinco bloques conectados. Primero veremos corriente, resistencia, ley de Ohm, efecto Joule y fuentes reales. En el segundo pasaremos a asociaciones en serie y paralelo junto con divisores de tensión y corriente. En el tercero cubriremos las leyes de Kirchhoff, mallas, nudos y superposición. El cuarto estará dedicado a Thévenin, Norton y transformación de fuentes. Y en el quinto veremos el atajo de Millman y las trampas críticas de examen, cerrando con el resumen flash y el mini quiz.

## Corriente, resistencia, ley de Ohm y fuentes reales

Imagina agua fluyendo por una tubería. La intensidad de corriente es el caudal de carga que cruza una sección del conductor cada segundo, medida en amperios, culombios por segundo. Ojo al convenio histórico: el sentido de la corriente es el de las cargas positivas, opuesto al movimiento real de los electrones en un metal.

Dentro del cable aparece la densidad de corriente, que mide la intensidad por unidad de superficie según la velocidad de deriva, la conductividad del material y el campo eléctrico. La oposición a ese paso es la resistencia eléctrica, en ohmios. Piensa en un pasillo: cuanto más largo, más cuesta cruzarlo, luego crece con la longitud; cuanto más ancho, más gente cabe a la vez, luego baja al aumentar la sección. La constante del material es la resistividad, inversa de la conductividad. Recuerda que en los metales, al subir la temperatura vibran más los átomos de la red y la resistividad crece linealmente.

En elementos lineales que cumplen la ley de Ohm, la caída de tensión es intensidad por resistencia, disipando calor por efecto Joule. La potencia es tensión por intensidad, que equivale a intensidad al cuadrado por resistencia o tensión al cuadrado entre resistencia. Elige según lo que sea común: si comparten intensidad, piensa en intensidad al cuadrado por resistencia; si comparten tensión, en tensión al cuadrado entre resistencia.

Además, ninguna pila es ideal: una fuente real combina una fuerza electromotriz ideal en serie con una resistencia interna. Al entregar corriente por el polo positivo pierde voltaje dentro, dando en bornes la fuerza electromotriz menos la caída interna. Pero ¡cuidado con la trampa! Si un cargador mete corriente hacia dentro por el polo positivo, la fuente se carga y la tensión en bornes supera a la fuerza electromotriz, sumando la caída interna.

## Asociaciones de resistencias y divisores de tensión y corriente

Al combinar resistencias en serie van una tras otra sin bifurcaciones: comparten la misma intensidad y se reparten la tensión. La resistencia equivalente es su suma directa, siempre mayor que la mayor del grupo.

En paralelo comparten los mismos dos extremos, soportando igual tensión mientras la intensidad se divide entre las ramas. Al abrir caminos alternativos facilitas el flujo, así que la resistencia equivalente siempre es menor que la resistencia más pequeña conectada. Su inversa suma las inversas individuales, y para dos resistencias es producto dividido por suma. Regla de control rápido: si el paralelo de diez y veinte ohmios te da más de diez, revisa la calculadora.

De aquí salen los divisores. En el divisor de tensión para resistencias en serie, la tensión de cada una es la tensión total por esa resistencia entre la suma total: la mayor resistencia se lleva más voltaje.

El divisor de corriente aplica a ramas en paralelo y guarda una trampa clásica. La corriente busca el camino fácil, la resistencia menor. Por eso, con dos resistencias en paralelo, la corriente por la primera lleva en el numerador la resistencia contraria, la segunda, dividida entre la suma de ambas. Compruébalo al límite: si la primera vale cero, toda la corriente va por ella; poniendo la segunda arriba, el cociente da uno.

## Leyes de Kirchhoff, mallas, nudos y superposición

Cuando hay puentes o varias fuentes usamos Kirchhoff. Nudo es la unión de tres o más cables, rama el tramo entre dos nudos seguidos y malla cualquier camino cerrado. La primera ley, de los nudos, conserva la carga: lo que entra iguala a lo que sale. La segunda, de las mallas, conserva la energía: en una vuelta cerrada la suma algebraica de tensiones es cero.

Regla de signos al recorrer una malla: de polo negativo a positivo en una fuente subes y sumas; de positivo a negativo restas. Al cruzar una resistencia en el sentido supuesto de corriente restas intensidad por resistencia; en sentido opuesto, sumas. Si una corriente despejada sale negativa, simplemente circula al revés de tu flecha inicial.

¿Mallas o nudos? En tensiones de nudo pones una tierra a cero voltios y aplicas conservación de carga en los demás nudos. Gana por goleada cuando hay muchas ramas en paralelo y pocos nudos, como en puentes de polarización y puertas lógicas.

En redes lineales sirve también la superposición: calculas el efecto de cada fuente independiente anulando las demás y sumas. Trampa mortal al anular fuentes ideales: anular una fuente de tensión fija cero voltios, es decir, cortocircuito; anular una de corriente fija cero amperios, es decir, circuito abierto. Nunca las cambies entre sí.

## Teoremas de Thévenin, Norton y transformación de fuentes

Thévenin es el teorema estrella del examen, clave para transitorios del capítulo cinco y transistores del capítulo siete. Cualquier red lineal vista desde dos terminales A y B equivale a una fuente de tensión ideal en serie con una resistencia.

Dos pasos bastan. Primero desconectas la carga y calculas la tensión entre A y B en circuito abierto: esa es la tensión de Thévenin. Segundo, manteniendo la carga fuera, anulas todas las fuentes independientes, tensión a corto y corriente a abierto, y hallas la resistencia equivalente vista desde A y B: esa es la resistencia de Thévenin. Si hubiera fuentes dependientes no puedes apagarlas; tendrías que aplicar una fuente de prueba o dividir la tensión en abierto entre la corriente de cortocircuito.

El dual exacto es Norton: una fuente de corriente en paralelo con una resistencia. La resistencia de Norton iguala a la de Thévenin, y su intensidad es la de cortocircuito entre A y B, es decir, tensión de Thévenin entre resistencia de Thévenin. De aquí surge la transformación de fuentes: pasar de fuente de tensión en serie con resistencia a fuente de corriente en paralelo con la misma resistencia, ideal para colapsar ramas antes de montar sistemas.

## El teorema de Millman y estrategia frente al examen

Millman es el atajo secreto para ahorrar minutos en el examen. Aplica a varias ramas en paralelo entre un nudo A y tierra, cada una con una fuente en serie con una resistencia, tomando tensión nula si una rama no lleva fuente.

Su intuición es una media ponderada de las tensiones de cada rama pesada por su conductancia, la inversa de su resistencia. En el numerador sumas cada tensión dividida por su resistencia y en el denominador sumas las inversas de todas las resistencias. La rama con resistencia más baja pesa más y tira del voltaje del nudo hacia su valor.

Vigila dos trampas. En el numerador pones signo positivo si el polo positivo apunta hacia A, y negativo si apunta hacia tierra. Y en el denominador no olvides las ramas puramente resistivas sin fuente: aportan cero arriba, pero abajo siguen sumando su inversa porque drenan corriente a tierra.

En los exámenes de la UNED, Millman brilla en los transitorios del capítulo cinco con dos baterías y tres resistencias: al quitar el condensador o la bobina quedan dos ramas paralelas con fuente, sacando la tensión de Thévenin en una línea y la resistencia equivalente como su paralelo más la tercera resistencia en serie. Igual ocurre en la polarización con tres fuentes de un transistor bipolar, reduciendo la entrada a una malla simple.

Por último, recuerda la logística de la guía veintiséis veintisiete: puedes llevar el libro original de Margarita Bachiller Mayoral sin anotaciones y calculadora no programable. Pasa siempre todo al Sistema Internacional antes de operar y vigila cada signo en los miniproblemas exactos.

## Resumen flash

Condensamos cuatro ideas maestras. Primero, Ohm rige la caída en resistencias, la potencia sigue el efecto Joule y una fuente real pierde tensión en bornes al entregar corriente pero sube al cargarse. Segundo, en serie manda la intensidad común y en paralelo la tensión común, llevando el divisor de corriente la resistencia contraria arriba. Tercero, Kirchhoff conserva carga en nudos y energía en mallas, y al anular fuentes ideales la de tensión pasa a corto y la de corriente a circuito abierto. Cuarto, Thévenin reduce redes complejas a tensión en serie con resistencia, dual de Norton, y Millman resuelve en una línea nudos paralelos ponderando por conductancias.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas de recuerdo activo.

Primera pregunta. Tienes en paralelo diez ohmios y mil ohmios. En el divisor de corriente para hallar la intensidad por la resistencia de diez ohmios, ¿qué resistencia va en el numerador? Tómate unos segundos... ... Exacto, la resistencia contraria, mil ohmios, porque casi toda la corriente va por el camino fácil de diez.

Segunda pregunta. Al anular fuentes ideales para calcular Thévenin o superposición, ¿por qué sustituyes una fuente de tensión y por qué una de corriente? Piénsalo un momento... ... Muy bien, la de tensión va a cortocircuito y la de corriente a circuito abierto.

Tercera pregunta. Una pila real de doce voltios recibe corriente entrando por su polo positivo desde un cargador. ¿Su tensión en bornes será mayor o menor que doce voltios? Tómate unos segundos... ... Correcto, mayor que doce voltios, porque la caída interna se suma durante la carga.

Cuarta pregunta. Entre un nudo y tierra hay dos ramas con pila y una tercera rama que solo tiene una resistencia sin fuente. En Millman, ¿esa tercera rama entra en el denominador? Piénsalo brevemente... ... Así es, su inversa suma siempre en el denominador aunque arriba aporte cero.

Con estas bases dominadas tienes media segunda parte del examen encarrilada. Confía en la intuición antes de calcular y nos escuchamos en el próximo episodio. ¡Mucho ánimo!
