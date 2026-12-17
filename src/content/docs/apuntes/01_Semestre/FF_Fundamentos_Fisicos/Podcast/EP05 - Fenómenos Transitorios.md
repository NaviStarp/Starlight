---
title: EP05 - Fenómenos Transitorios
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 5. Fenómenos Transitorios

Hola, bienvenido a tu repaso de Fundamentos Físicos de la Informática. Hoy atacamos el Capítulo 5, Fenómenos Transitorios, y te adelanto algo clave: este tema es oro puro para tu nota. En los catorce exámenes oficiales analizados entre 2022 y 2026 ha caído siempre, sin excepción, como la pregunta cuatro. Además, en el formato 2026 y 2027 los transitorios juegan por partida doble: son candidatos directos a un miniproblema de respuesta numérica exacta, donde necesitas cuatro de seis para pasar el corte, y también protagonizan el problema práctico extenso de circuitos junto con alterna. Dominar su intuición y su método mecánico te asegura puntos vitales.

## Mapa del episodio

No vamos a recitar ecuaciones largas mientras vas caminando o en transporte público. Vamos a entender qué pasa dentro de un circuito cuando mueves un interruptor. Primero veremos la inercia de condensadores y bobinas y su estado tras mucho tiempo. Después entenderemos la ley universal de primer orden y la constante tau. En el tercer bloque repasaremos los circuitos básicos en serie, la energía disipada y la trampa de la polaridad inicial. En el cuarto montaremos el método en cuatro pasos con Thévenin y desmontaremos las trampas típicas de la UNED: corrientes derivadas que saltan, tiempos de porcentaje y doble conmutación. Cerraremos con el resumen flash y un mini-quiz.

## La inercia de condensadores y bobinas frente al cambio

En corriente continua con resistencias todo es instantáneo. Pero al introducir un condensador o una bobina aparece la memoria energética, y el circuito necesita un tiempo de adaptación entre el estado antiguo y el nuevo equilibrio. Ese viaje entre dos estados estables es el fenómeno transitorio.

Para recordarlo siempre, usa dos analogías físicas. Imagina el condensador como un depósito elástico donde la altura del agua es la tensión y el caudal es la corriente. ¿Puede cambiar el nivel del agua en cero segundos al tocar una válvula? Imposible, exigiría un caudal infinito. Por eso la tensión del condensador nunca salta bruscamente al conmutar: justo después vale igual que justo antes. Su corriente, en cambio, sí puede saltar de golpe, igual que abres o cierras un grifo.

Ahora imagina la bobina como un volante de inercia pesado girando en una tubería. Aquí la magnitud con inercia es la corriente, ligada al campo magnético. Frenar esa rueda en cero segundos exigiría una fuerza infinita, es decir, tensión infinita. Así que en una bobina la corriente nunca puede saltar bruscamente al conmutar: justo después vale igual que justo antes, aunque la tensión entre sus bornes sí puede saltar de golpe.

Esta intuición te da gratis el régimen permanente de continua cuando todo se estabiliza. En el condensador, con tensión constante ya no circula corriente: equivale a un circuito abierto. En la bobina, con corriente constante no hay tensión inducida: equivale a un cortocircuito, un cable ideal. Memoriza esta pareja: en continua estable, condensador abierto y bobina en corto; al conmutar, tensión continua en condensador y corriente continua en bobina.

## La curva maestra y el ritmo de la constante tau

La gran noticia del capítulo es que cualquier circuito lineal de primer orden con fuentes de continua constantes tras conmutar obedece siempre una única ley exponencial. No necesitas resolver ecuaciones diferenciales desde cero en el examen.

Intuitivamente, la fórmula maestra dice que la tensión del condensador o la corriente de la bobina viaja suavemente desde su valor inicial tras el cambio hasta su equilibrio final. En cualquier instante, vale el equilibrio final más la diferencia pendiente entre inicio y final multiplicada por una exponencial decreciente. En tiempo cero la exponencial vale uno y recuperas el inicio; en infinito se anula y queda el equilibrio final. Es un test mental rapidísimo para comprobar tu fórmula en el examen.

El ritmo de esa caída lo marca la constante de tiempo tau en segundos. Tras una tau ya has recorrido alrededor del sesenta y tres por ciento del cambio; tras cinco taus el transitorio prácticamente ha acabado. Para hallar tau, miras siempre el circuito en su configuración nueva tras conmutar, apagando fuentes independientes para calcular la resistencia de Thévenin desde los bornes del elemento reactivo.

Fíjate en la relación cualitativa, porque mucha gente la invierte. En un condensador, tau es resistencia de Thévenin por capacidad: más capacidad significa un depósito mayor, y más resistencia frena más el caudal, así que ambos hacen el transitorio más lento y suben tau. En una bobina, tau es inductancia entre resistencia de Thévenin: más inductancia da más inercia magnética y frena el cambio, pero más resistencia disipa antes la diferencia y acelera el transitorio. En condensadores la resistencia multiplica; en bobinas, divide.

## Circuitos básicos RC y RL y la trampa mortal de la polaridad

Visualiza los dos montajes en serie. Con una batería, una resistencia y un condensador descargado, al principio su tensión es cero y toda la batería cae en la resistencia, dando la corriente máxima. Conforme entra carga, la tensión del condensador sube hacia la fuente y la corriente cae a cero. Si desconectas la batería y cierras el condensador cargado sobre una resistencia, se descarga hasta cero con corriente negativa decreciente.

Hay un resultado muy preguntable: en la descarga completa sobre una resistencia, toda la energía inicial almacenada, un medio de la capacidad por la tensión inicial al cuadrado, se disipa íntegramente en calor sin importar el valor de la resistencia. Una resistencia grande da poca corriente durante mucho tiempo, y una pequeña da un pico breve, pero el calor total es idéntico. En el circuito serie con bobina ocurre lo dual: al conectar sin corriente previa, la bobina absorbe toda la tensión inicial de la fuente y luego su corriente sube hacia el cociente de tensión entre resistencia mientras la tensión en la bobina cae a cero.

Y cuidado con la trampa mortal de junio de 2023 y junio de 2024. Si el dibujo marca la placa superior del condensador con signo menos y la inferior con signo más, frente a una batería con el positivo arriba, y tomas la referencia positiva arriba, entonces la tensión inicial del condensador es negativa, menos la carga inicial entre la capacidad. Si por costumbre la pones positiva, el resultado numérico sale totalmente mal porque el condensador primero debe descargarse hasta cero antes de cargarse al revés. En un miniproblema exacto, ese despiste cuesta los cero coma cinco puntos.

## El método de los cuatro pasos y los casos difíciles de examen

Sea cual sea la complejidad del esquema, aplica siempre estos cuatro pasos mecánicos.

Paso uno: analiza el estado justo antes de conmutar. Toma el circuito antiguo en régimen permanente, con el condensador abierto y la bobina en corto, y calcula la tensión del condensador o la corriente de la bobina. Por continuidad, ese valor pasa intacto al instante justo después del cambio. Ojo con la trampa vista en junio de 2024 y junio de 2026: si un interruptor estaba abierto antes de cero, no asumas que la magnitud inicial vale cero sin mirar el otro lado, porque suele haber una segunda batería cargando al condensador o alimentando a la bobina.

Paso dos: redibuja siempre el circuito con la nueva posición de los interruptores. Desconecta temporalmente el condensador o la bobina y calcula la tensión de Thévenin en circuito abierto y la resistencia de Thévenin anulando fuentes. Distingue bien dos casos: si al abrir el interruptor el elemento reactivo queda en un lazo cerrado solo con resistencias y sin fuentes, la tensión de Thévenin es cero y las ramas sueltas no cuentan; pero si el interruptor cortocircuitaba una resistencia antes de cero y al abrirse deja de hacerlo, como en septiembre de 2025, esa resistencia entra en serie en la malla y suma para el equivalente.

Paso tres: obtén el nuevo equilibrio y tau. En un condensador, la tensión final es la tensión de Thévenin y tau es resistencia de Thévenin por capacidad. En una bobina, la corriente final es la tensión de Thévenin entre la resistencia de Thévenin, cuidando el sentido elegido, y tau es inductancia entre resistencia.

Paso cuatro: escribe la evolución temporal evitando tres trampas de la UNED. Primera: si piden la corriente por una resistencia, como en junio de 2022 y junio de 2023, no asumas continuidad en esa rama porque su corriente puede saltar al conmutar. Halla primero la tensión del condensador o la corriente de la bobina, y resuelve la rama pedida con Kirchhoff y Ohm. Segunda: si piden el tiempo hasta el ochenta o noventa por ciento del valor final, como en junio de 2022, septiembre de 2024 y junio de 2026, recuerda que tau por el logaritmo neperiano de diez solo sirve partiendo de cero. Con valor inicial distinto de cero hay que plantear la igualdad completa antes de tomar logaritmos. Tercera: ante doble conmutación, vista en junio de 2025 a los ocho milisegundos y en junio de 2026, encadena dos fases. Evalúa el condensador o la bobina al final de la fase uno, pasa ese dato por continuidad como inicio de la fase dos, redibuja el tercer circuito con nuevo Thévenin y nueva tau dos, y resta el instante intermedio en el exponente. Y antes de usar la calculadora, pasa milifaradios, microfaradios y milihenrios a unidades del Sistema Internacional.

## Resumen flash

Quédate con cuatro ideas clave. Primera, en toda conmutación manda la continuidad: la tensión del condensador y la corriente de la bobina no saltan bruscamente. Segunda, en continua estable el condensador es un circuito abierto y la bobina un cortocircuito. Tercera, cualquier transitorio de primer orden sale con cuatro pasos mecánicos: estado previo, Thévenin nuevo desde el elemento reactivo, equilibrio final con tau, y cálculo final de la variable pedida. Cuarta, vigila las trampas de examen: polaridad inicial del condensador, porcentajes sin partir de cero, y corrientes derivadas que sí pueden saltar.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar lo aprendido.

Primera pregunta. Una bobina lleva dos amperios justo antes de abrir un interruptor. Al instante siguiente de abrirlo, qué magnitud se mantiene en la bobina y cuál puede saltar bruscamente. Tómate unos segundos para pensarlo... ... Exacto, la corriente sigue valiendo dos amperios por inercia magnética, mientras que la tensión entre sus bornes puede dar un salto brusco para adaptarse al nuevo circuito.

Segunda pregunta. Si duplicas la resistencia equivalente de Thévenin vista desde el elemento reactivo, el transitorio se vuelve más lento o más rápido en un condensador, y qué ocurre en una bobina. Piénsalo un momento... ... Muy bien: en el condensador se vuelve el doble de lento porque tau es resistencia por capacidad, mientras que en la bobina se vuelve el doble de rápido porque la resistencia divide a la inductancia.

Tercera pregunta. El dibujo de examen muestra la placa superior de un condensador con signo menos y la inferior con signo más, conectado a una fuente con positivo arriba. Si mides la tensión positiva arriba respecto abajo, cómo entra la tensión inicial en la ecuación. Tómate unos segundos... ... Correcto, entra con signo negativo, menos la carga inicial entre la capacidad, porque parte cargado en sentido contrario a la fuente.

Cuarta pregunta. Te piden el tiempo hasta el noventa por ciento de la corriente final en una bobina que ya tenía corriente inicial no nula. Sirve multiplicar tau por el logaritmo neperiano de diez. Piénsalo bien... ... No, ese atajo solo vale partiendo desde cero; con corriente inicial distinta de cero debes despejar el tiempo desde la ecuación completa.

Con esto dominas el Capítulo 5. En el próximo episodio saltamos a corriente alterna con fasores, impedancias y potencia. Practica un par de ejercicios con estos cuatro pasos y convertirás los transitorios en puntos seguros. Mucho ánimo y hasta la próxima.
