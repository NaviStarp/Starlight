---
title: EP01 - Introducción y Esquemas Algorítmicos
editUrl: false
tags:
  - uned
  - informatica
  - preda
  - podcast
---

# Episodio 1. Introducción y Esquemas Algorítmicos

Bienvenido, bienvenida, al primer episodio de estudio para Programación y Estructuras de Datos Avanzadas, PREDA, en la UNED. Puede que hayas mirado el Tema 1 por encima pensando que es solo una introducción histórica antes de entrar en algoritmos serios. Cuidado con esa trampa. Aquí se juegan dos pilares de tu nota: preguntas directas de tipo test que son puntos casi regalados y el mapa mental de toda la asignatura. Recuerda el formato del examen: ciento veinte minutos, sin material, con seis preguntas tipo test donde cada acierto suma un punto y cada fallo resta cero coma tres, necesitando al menos tres puntos para que te corrijan el problema de desarrollo. En ese problema tendrás que elegir en pocos minutos el esquema algorítmico adecuado. Arrancamos con claridad y mentalidad de examen.

## Mapa del episodio

En este episodio recorreremos cinco bloques conectados entre sí. Empezaremos viajando a los años cincuenta y sesenta para entender la crisis del software y cómo nacieron la programación estructurada y la verificación formal. Luego veremos la abstracción mediante tipos abstractos de datos, la frontera entre lo tratable y lo intratable, y la notación asintótica. En el tercer bloque definiremos qué es un esquema algorítmico y por qué decide el examen. En el cuarto repasaremos los cinco grandes esquemas de PREDA con analogías claras. Cerraremos con los prerrequisitos, las trampas típicas y un mini quiz hablado.

## De la crisis del software a la verificación formal

Imagina programar en los años cincuenta. Dependías de cada procesador concreto, faltaban lenguajes con abstracción suficiente y la metodología básica era el ensayo y error, prueba y error hasta que dejaba de fallar. En los años sesenta llegan FORTRAN y ALGOL, consolidando los primeros patrones algorítmicos. Pero conforme crecía la ambición de los proyectos hacia finales de esa década estalló la llamada crisis del software, marcada por programas poco fiables y difíciles de mantener.

Para responder a esa crisis nacieron dos líneas complementarias que conviene separar muy bien en el test. La primera apostó por métodos de programación manejables mentalmente, buscando reducir la complejidad cognitiva del código para entenderlo y validarlo sin perderse. De ahí surgieron la programación estructurada, con nombres como Dijkstra, Hoare, Dahl y Wirth, el concepto de módulo y descomposición modular de Parnas, y más adelante la orientación a objetos y los patrones de diseño. Piensa en ello como organizar una cocina por estaciones claras antes de preparar un banquete.

La segunda línea apostó por la verificación formal de programas: demostrar matemáticamente, a partir de su estructura lógica, que un código cumple sus especificaciones sin fiarse solo de baterías de prueba. Grábate dos nombres por orden cronológico. En mil novecientos sesenta y siete, Robert Floyd propuso asignar significados a los programas etiquetando sentencias con asertos lógicos. Dos años después, en mil novecientos sesenta y nueve, Charles Antony Richard Hoare formalizó el cálculo de precondiciones, postcondiciones e invariantes de bucle, dando origen a la Lógica de Hoare.

Y aquí va la cita estrella de Edsger Dijkstra, clásica en la UNED: los casos de prueba sirven para detectar la presencia de errores, pero nunca para asegurar su ausencia. Es como entrar en un cuarto oscuro con una linterna buscando unas llaves. Si las ves, pruebas que están ahí; si alumbras tres rincones y no ves nada, no demuestras que no existan. Si el test sugiere que probar muchos casos demuestra corrección total, marca falso sin dudarlo.

## Abstracción, complejidad y notación asintótica

Entre mediados de los sesenta y la década de los setenta maduran otros tres pilares fundamentales. El primero es el concepto de Tipo Abstracto de Datos, o TAD. Su razón de ser es separar formalmente la especificación, es decir, el comportamiento observable desde fuera, de la implementación concreta, que queda encapsulada en lenguajes como Pascal o Modula dos. Igual que al conducir un coche te importa el volante y los pedales, que son la especificación, sin necesitar ver si debajo hay un motor eléctrico o de combustión, que es la implementación.

El segundo pilar es la formalización de la complejidad computacional. Ya no bastaba con obtener una respuesta; importaba cómo crecía el coste al crecer la entrada. La tesis de Cobham y Edmonds, entre mil novecientos sesenta y cuatro y mil novecientos sesenta y cinco, distinguió el crecimiento polinomial, propio de problemas tratables, frente al crecimiento exponencial, intratable en cuanto la entrada aumenta. Poco después, entre mil novecientos setenta y uno y mil novecientos setenta y dos, Cook y Karp formalizaron la teoría de la NP completitud para clasificar los problemas combinatorios más duros.

El tercer pilar es el lenguaje matemático del rendimiento: la notación asintótica formal. Toma nota para el test: fue Donald Knuth quien popularizó y formalizó en computación las tres cotas asintóticas, O grande, Omega grande y Theta grande. No caigas en la trampa de atribuírselas a Dijkstra ni a Hoare.

## Qué es un esquema algorítmico y por qué importa en el examen

Con estas bases surge la noción de esquema algorítmico: una técnica de diseño que resuelve familias completas de problemas parametrizando o instanciando los elementos de una plantilla común al problema concreto. En lugar de inventar una solución desde cero cada vez, adaptas una arquitectura probada a los datos de tu enunciado. Esta idea arranca en los años sesenta y se populariza en la gran obra de Donald Knuth, El arte de programar ordenadores.

Lejos de ser pura teoría, los esquemas han convertido problemas aparentemente intratables en algoritmos eficientes en tiempo real. El ejemplo emblemático del tema es la transformada rápida de Fourier, o FFT, que hace viables las telecomunicaciones y el procesado digital moderno. Y en tu examen de PREDA, acertar el esquema en los primeros minutos del problema de desarrollo lo es todo. El enunciado nunca te dirá qué técnica aplicar; te dará un escenario de optimización, rutas o restricciones. Si reconoces el esquema correcto al instante, tienes ya media solución estructurada sobre el papel.

## Los cinco grandes esquemas de la asignatura

Veamos los cinco esquemas de PREDA y cuándo elegir cada uno en el examen.

Primero, los algoritmos voraces o greedy. En cada paso eligen la opción local más prometedora y esa decisión es irrevocable, sin marcha atrás. Como llenar una cesta buscando en cada instante el producto más rentable sin devolver nada. Lo verás en Prim, Kruskal y Dijkstra. Ojo a la trampa de examen: que parezca intuitivo no significa que sea óptimo; en el problema de desarrollo tendrás que demostrar su optimalidad mediante inducción, intercambio o conjunto prometedor.

Segundo, divide y vencerás. Parte recursivamente el problema en subproblemas independientes del mismo tipo hasta un caso base trivial y combina luego sus soluciones, como hacen mergesort y quicksort. En el examen deberás especificar qué es trivial, cómo descomponer, cómo combinar y resolver la ecuación de recurrencia. La trampa habitual es aplicarlo cuando los subproblemas no son independientes y se repiten.

Tercero, programación dinámica. Entra cuando los subproblemas sí se solapan y se cumple el principio de optimalidad de Bellman. Memorizas resultados en una tabla para no recalcular trabajo previo, igual que apuntas en una libreta el coste mínimo de cada tramo ya estudiado. Aparece en coeficientes binomiales, en el algoritmo de Floyd para todos los pares en grafos densos y en la mochila cero uno con volúmenes enteros pequeños. En el examen exige ecuación de recurrencia, tabla, orden de llenado por filas, columnas o diagonales, y reconstrucción de la solución.

Cuarto, vuelta atrás o backtracking. Es una búsqueda sistemática en profundidad sobre un árbol implícito de soluciones, retrocediendo cuando una rama parcial deja de ser completable. Es como explorar un laberinto con un hilo y deshacer pasos al topar con un muro. Sirve sobre todo para hallar una o todas las soluciones factibles bajo restricciones, como las ocho reinas, el coloreado de grafos o los ciclos hamiltonianos sin pesos. No olvides desmarcar las estructuras auxiliares al retroceder, un fallo clásico de examen.

Quinto, ramificación y poda o branch and bound. Se usa para optimizar sobre árboles implícitos cuando falla el voraz y no cabe programación dinámica polinomial. Emplea montículos de mínimos o máximos junto a cotas y estimaciones optimistas y pesimistas para podar ramas peores que la mejor solución ya hallada. Como descartar vuelos con escala en cuanto dos tramos ya superan el precio de un billete completo encontrado antes.

Fíjate en cómo un matiz del enunciado cambia el esquema en el problema clásico de la mochila. Con objetos fraccionables usas voraz en orden de ene por logaritmo de ene. Con objetos indivisibles cero uno y volúmenes enteros pequeños pasas a programación dinámica en orden de ene por uve. Con objetos indivisibles y pesos reales o capacidad enorme saltas a ramificación y poda con montículo de máximos.

## Prerrequisitos y trampas clásicas de examen

Antes de acabar, repasa los cuatro prerrequisitos que PREDA da por sabidos: matemáticas discretas y lógica con inducción, reducción al absurdo, sumatorios, límites y combinatoria; análisis de algoritmos con cotas O, Omega y Theta y ecuaciones de recurrencia; estructuras elementales como pilas, colas, listas enlazadas y árboles básicos; y dominio de Java para las dos prácticas. Si flaqueas en inducción o recurrencias, refuérzalas cuanto antes.

Ten presentes también las cuatro trampas fijas del Tema 1 en el test: Hoare formalizó precondiciones, postcondiciones e invariantes en el sesenta y nueve tras los asertos de Floyd en el sesenta y siete; Dijkstra enseñó que las pruebas detectan presencia de errores y nunca demuestran su ausencia; los TAD separan especificación de implementación; y Donald Knuth formalizó las cotas asintóticas. Y recuerda cuidar el riesgo en el test: cada fallo resta cero coma tres, así que no dispares a ciegas si quieres asegurar los tres puntos mínimos que abren la corrección del problema.

## Resumen flash

Quédate con estas cuatro ideas esenciales. Primera, la crisis del software impulsó la programación estructurada y modular por un lado, y la verificación formal de Floyd y Hoare por otro, asumiendo con Dijkstra que las pruebas nunca garantizan ausencia de errores. Segunda, los tipos abstractos de datos separan especificación de implementación, mientras la complejidad computacional separa lo polinomial tratable de lo exponencial intratable con las cotas formalizadas por Knuth. Tercera, un esquema algorítmico parametriza una plantilla general capaz de volver eficientes problemas complejos como la transformada rápida de Fourier. Cuarta, en PREDA elegirás entre voraz, divide y vencerás, programación dinámica, vuelta atrás y ramificación y poda según haya elección local segura, independencia, solapamiento, búsqueda de soluciones factibles u optimización con cotas.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar lo aprendido. Te dejo unos segundos después de cada una para que respondas mentalmente.

Primera pregunta. ¿A quién se debe la formalización de precondiciones, postcondiciones e invariantes de bucle? Tómate unos segundos para pensarlo... ... Exacto, a Charles Antony Richard Hoare en mil novecientos sesenta y nueve, apoyándose en las ideas previas de asertos de Robert Floyd.

Segunda pregunta. Según Dijkstra, ¿qué pueden demostrar exactamente los casos de prueba? Piénsalo un momento... ... Muy bien, solo pueden constatar la presencia de errores, jamás demostrar su ausencia.

Tercera pregunta. ¿Quién popularizó y formalizó en computación las cotas O, Omega y Theta? Unos segundos para recordarlo... ... Correcto, fue Donald Knuth.

Cuarta pregunta. En un problema de mochila con objetos indivisibles cero uno y pesos reales arbitrarios, ¿qué esquema elegirías entre voraz, programación dinámica o ramificación y poda? Tómate un instante para decidir... ... Así es, ramificación y poda, porque al no poder fraccionar falla el voraz y con pesos reales no puedes construir la tabla de programación dinámica.

Ya tienes la base del Tema 1 bien amarrada. Repasa estas distinciones clave y nos escuchamos en el siguiente episodio para profundizar en el análisis algorítmico. Mucho ánimo con el estudio.
