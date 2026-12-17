---
title: EP04 - Funciones de una Variable Real
editUrl: false
tags:
  - uned
  - informatica
  - fmi
  - podcast
---

# Episodio 4. Funciones de una Variable Real

Hola, qué tal. Bienvenido al cuarto episodio de Fundamentos Matemáticos de la Informática. Hoy cambiamos de tercio en la asignatura: dejamos el Álgebra Lineal para arrancar el Cálculo Diferencial en una variable real.

Este tema es decisivo para tu nota. En los exámenes de la UNED, el ejercicio tres se dedica a una variable real, vale dos puntos sobre nueve y suele dar a elegir entre dos apartados. Además, lo que entiendas hoy sobre límites, derivadas y aproximaciones será el cimiento para varias variables e integrales. Como vas escuchando sin papel delante, nos centraremos en la intuición geométrica y física, en cuándo elegir cada método y en las trampas de examen.

## Mapa del episodio

Recorreremos cinco bloques. Empezaremos por la recta real, las sucesiones y la inducción. En el segundo bloque veremos funciones, función inversa, límites, asíntotas y los teoremas de Bolzano y Weierstrass. En el tercero atacaremos la derivada, Rolle, el Valor Medio y L'Hôpital. En el cuarto analizaremos extremos, curvatura y el polinomio de Taylor. Y cerraremos en el quinto bloque con los métodos numéricos: bisección, Newton-Raphson y diferencias finitas.

## El terreno de juego real, sucesiones e inducción

Para hacer cálculo necesitamos entender la recta real. A diferencia de los racionales, no tiene huecos, algo recogido en el axioma del supremo. Si un conjunto tiene techo superior, existe un techo mínimo ajustado llamado supremo; por abajo, el suelo máximo ajustado es el ínfimo. Aquí cae la primera trampa de examen: un conjunto acotado por arriba siempre tiene supremo, pero solo tiene máximo cuando ese supremo pertenece al conjunto. Piensa en una habitación de tres metros donde te acercas al techo sin tocarlo: el supremo es tres, pero como el tres no está dentro, no hay máximo. En cuanto una desigualdad es estricta, el supremo sigue ahí, pero el máximo desaparece.

En los extremos aparecen los infinitos. Casi todo está determinado salvo siete indeterminaciones: cero entre cero, infinito entre infinito, cero por infinito, infinito menos infinito, y las potencias uno elevado a infinito, cero elevado a cero e infinito elevado a cero. Recuerda especialmente uno elevado a infinito: cuando una base tiende a uno sin ser uno exacto y el exponente va a infinito, suele aparecer el número e.

Pasando a sucesiones, listas infinitas ordenadas, tener límite significa que desde cierto paso todos los términos quedan tan cerca del límite como quieras. Tienes cuatro estrategias clave. Primera, en cocientes al infinito manda la escala de velocidades: logaritmo avanza lento; luego potencias de ene; después exponenciales; más rápido el factorial; y en la cima, ene elevado a ene. Segunda, ante restas de raíces que dan infinito menos infinito, multiplica y divide por el conjugado. Tercera, si algo oscila como seno de ene o menos uno elevado a ene multiplicando a algo que va a cero, usa el teorema del emparedado acorralándolo entre dos muros que tienden a cero. Y cuarta, para uno elevado a infinito usa la fórmula práctica del número e: es la exponencial del límite del exponente por la base menos uno.

Cierra el bloque la inducción matemática para demostrar propiedades válidas desde un natural inicial. Es una fila de dominó: pruebas el caso base empujando la primera ficha, asumes la hipótesis de inducción para k y demuestras que empuja a k más uno. El error clásico en examen es demostrar el paso siguiente sin usar la hipótesis de inducción: si no la usas, la cadena lógica está rota.

## Funciones, inversa, límites y los teoremas de existencia

Saltamos a funciones reales, donde la entrada fluye de manera continua. Una función es inyectiva si nunca repite alturas, lo que garantiza que toda recta horizontal la corta como máximo una vez; si es estrictamente creciente o decreciente, es inyectiva seguro. Es suprayectiva si cubre todo el codominio, y biyectiva si cumple ambas.

Ser inyectiva permite tener función inversa, que intercambia entradas y salidas reflejando la gráfica respecto a la diagonal principal. Atención a una trampa muy reciente en exámenes de la UNED, como febrero de dos mil veintiséis: al calcular una inversa despejando equis en función de ye, debes indicar su dominio, que es exactamente la imagen de la función original. Si partes de una raíz cuadrada cuya imagen empieza en uno hacia infinito, al despejar sale una parábola, pero la inversa solo existe desde uno en adelante.

En límites funcionales debes vigilar que los límites laterales por izquierda y derecha coincidan. La caracterización por sucesiones afirma que toda sucesión que tienda al punto debe producir imágenes convergentes al mismo límite; en examen es el arma perfecta para demostrar que un límite no existe encontrando dos sucesiones con distinto resultado. También aceleras cálculos con infinitésimos equivalentes cuando una expresión interior u tiende a cero: seno de u, tangente de u, e elevado a u menos uno y logaritmo de uno más u equivalen a u, y uno menos coseno de u equivale a u al cuadrado partido por dos. Úsalos en productos y cocientes, nunca sin comprobar que u tiende a cero ni dentro de sumas o restas.

Las asíntotas describen el comportamiento lejano o explosivo: verticales si la curva explota a infinito en un punto; horizontales si se estabiliza hacia más o menos infinito; y oblicuas, rectas inclinadas, cuando no hay horizontal en ese infinito pero crece casi linealmente. En un mismo lado del infinito nunca conviven horizontal y oblicua. Por su parte, la continuidad falla cuando hay agujeros o saltos: la discontinuidad es evitable si existe límite finito distinto del valor en el punto; de salto finito si los límites laterales existen pero no coinciden; y esencial si algún lateral se va a infinito u oscila sin límite, como seno de uno partido por equis en cero.

Rematan el bloque dos teoremas estrella. Bolzano asegura que una curva continua en un intervalo cerrado que cambia de signo en los extremos corta al cero al menos una vez dentro. Para demostrar además que la raíz es única, añade que es estrictamente monótona mirando el signo constante de su derivada. Weierstrass garantiza que toda función continua en un intervalo cerrado y acotado alcanza máximo y mínimo absolutos. Cuidado: en intervalos abiertos o con discontinuidades, Weierstrass deja de protegerte.

## La derivada en acción, teoremas del cálculo y L'Hôpital

Entramos en la derivada: geométricamente es la pendiente de la recta tangente y físicamente la velocidad instantánea en ese instante.

Si en examen aparece una función a trozos o con valor absoluto, no vayas directo a derivar los tramos. Para ser derivable en un punto exige dos pasos en orden: primero continuidad, porque un salto impide trazar tangente; segundo, que las derivadas laterales existan finitas y coincidan. Si no coinciden, como en el pico del valor absoluto en cero, es continua pero no derivable.

Con la regla de la cadena derivas funciones compuestas de fuera hacia dentro. Y para la derivada de la función inversa recuerda que reflejar la curva invierte su pendiente: la derivada de la inversa en la salida ye sub cero es uno partido por la derivada original evaluada en la entrada equis sub cero, si esta no es nula. Trampa habitual: no evalúes la derivada original en ye sub cero; halla primero qué equis produce esa salida ye.

Dos teoremas gobiernan las derivadas en intervalos. Rolle dice que si una curva continua en el cerrado y derivable en el abierto empieza y termina a la misma altura, en algún punto interior su tangente es horizontal con derivada cero. El Valor Medio de Lagrange lo generaliza: si recorres cien kilómetros en una hora, en algún instante tu velocímetro marcó exactamente cien por hora, es decir, existe una tangente paralela a la cuerda entre los extremos.

Por último, la regla de L'Hôpital deshace indeterminaciones derivando numerador y denominador por separado, nunca aplicando la regla del cociente. Pero exige estrictamente un cociente cero entre cero o infinito entre infinito. Si tienes cero por infinito o una potencia como uno elevado a infinito, transforma primero la expresión en cociente mediante un inverso o aplicando logaritmos.

## Anatomía de una curva, extremos y polinomio de Taylor

En el cuarto bloque usamos derivadas para radiografiar funciones y aproximarlas. La primera derivada positiva indica crecimiento y negativa decrecimiento. Si te piden extremos absolutos en un intervalo cerrado, aplica la lista completa de candidatos: puntos críticos interiores donde la derivada es cero, puntos interiores no derivables como picos, y los dos extremos del intervalo cerrado. Evalúa la función en todos y compara los valores.

Para clasificar puntos críticos interiores puedes ver el cambio de signo de la primera derivada o usar la segunda derivada: positiva indica convexidad, curva sonriendo y mínimo local; negativa indica concavidad y máximo local. Si la segunda derivada también es cero, aplica el criterio de derivadas sucesivas: busca la primera derivada no nula en ese punto. Si su orden es impar, hay punto de inflexión con tangente horizontal; si es par, hay extremo local decidido por su signo. La segunda derivada también marca la curvatura global y sus cambios de signo señalan los puntos de inflexión.

Cerramos con el polinomio de Taylor, que aproxima una función cerca de un centro a mediante un polinomio que imita su valor y sus primeras n derivadas, dividiendo cada término por el factorial de su orden. En cero se llama Maclaurin, donde conviene recordar exponencial, seno, coseno, serie geométrica y logaritmo de uno más equis. El error cometido lo acotamos con el resto de Lagrange usando el máximo absoluto de la derivada de orden n más uno en el tramo. Y apunta este truco de examen: para escribir un polinomio cualquiera en potencias de equis menos a, basta calcular su polinomio de Taylor en a.

## Métodos numéricos, cuando el papel no llega a la raíz

Cerramos conectando con la informática mediante algoritmos iterativos para resolver ecuaciones o derivar datos sin fórmula exacta. Para aproximar raíces, la bisección traduce el teorema de Bolzano: partes de un intervalo con cambio de signo y lo divides por la mitad paso a paso quedándote con la mitad que mantiene el cambio de signo. Es lento pero infalible y su cota de error te permite calcular de antemano cuántas iteraciones necesitas.

En el extremo opuesto, Newton-Raphson traza la tangente en el punto actual y salta adonde corta al eje horizontal. Tiene convergencia cuadrática y duplica decimales por paso, pero puede estrellarse si empiezas lejos de la raíz o caes donde la derivada se anula.

Finalmente, para aproximar derivadas desde tablas de datos separadas un paso h usas diferencias finitas. Las diferencias progresiva y regresiva tienen error lineal en h. En cambio, la diferencia centrada usa simetría entre un paso adelante y uno atrás dividiendo entre dos h, cancelando errores y logrando precisión cuadrática en h al cuadrado para primera y segunda derivada.

## Resumen flash

Cuatro ideas para llevar contigo. Primera, el supremo existe siempre que haya cota superior, pero solo es máximo si pertenece al conjunto, y uno elevado a infinito suele esconder al número e. Segunda, Bolzano más monotonía estricta garantizan raíz única, mientras Weierstrass asegura extremos absolutos en compactos revisando críticos, picos y bordes. Tercera, L'Hôpital exige cero entre cero o infinito entre infinito derivando arriba y abajo por separado, y Taylor aproxima curvas controlando el error con el resto de Lagrange. Cuarta, bisección es segura, Newton-Raphson es cuadráticamente rápido salvo derivada nula, y las diferencias centradas ganan en precisión por simetría.

## Mini-quiz de repaso

Cuatro preguntas rápidas para fijar ideas. Tómate unos segundos tras cada una.

Primera. Una función continua en un intervalo cerrado cambia de signo en los extremos y tiene derivada siempre positiva. ¿Qué garantizan ambos datos? Piénsalo un momento. Exacto: por Bolzano hay raíz, y por ser estrictamente creciente es única.

Segunda. Buscas extremos absolutos de una función continua entre menos uno y cuatro. Ya tienes donde la derivada se anula. ¿Qué candidatos faltan? Tómate unos segundos. Muy bien: puntos interiores no derivables y los bordes menos uno y cuatro.

Tercera. Buscas la derivada de la inversa en seis sabiendo que la función original vale seis en dos. ¿En qué número evalúas la derivada original antes de invertir? Piénsalo. Claro: en dos, nunca en seis.

Cuarta. En un punto crítico con primera y segunda derivada nulas, la primera derivada distinta de cero es la tercera. ¿Es extremo o inflexión? Tómate unos segundos. Perfecto: orden impar indica punto de inflexión con tangente horizontal.

Hasta aquí este cuarto episodio. Repasa estas intuiciones y nos escuchamos en el próximo episodio con varias variables. Mucho ánimo.
