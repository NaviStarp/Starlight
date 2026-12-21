---
title: EP08 - Familias Lógicas
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 8. Familias Lógicas

Hola, qué tal. Ponte los auriculares porque hoy conquistamos el capítulo ocho de Fundamentos Físicos de la Informática: las familias lógicas. No necesitas papel; hoy vas a entender cómo los diodos y los transistores trabajan en equipo para decidir entre ceros y unos.

En el examen de la UNED, este tema es oro puro. Aunque no entra en la segunda PEC, ha caído en diez de los catorce últimos exámenes finales. Con el formato de ciento veinte minutos, la primera parte trae seis miniproblemas de medio punto donde solo suma el número exacto, y necesitas cuatro aciertos para que corrijan la segunda parte. Ahí encajan los márgenes de ruido y el factor de carga. Y en la segunda parte, el análisis completo de una puerta TTL, DTL, NMOS o CMOS es candidato fijo.

## Mapa del episodio

Recorreremos cinco bloques. Empezaremos con los parámetros universales de cualquier puerta lógica. Luego veremos la lógica bipolar saturada y la puerta DTL. En el tercer bloque atacaremos la reina del examen: la puerta TTL y su variante triestado. En el cuarto descubriremos la familia ECL, rápida por evitar la saturación. Cerraremos con NMOS y CMOS, reglas infalibles para deducir su función lógica y la comparativa final.

## Parámetros clave y las reglas del juego digital

En lógica positiva, el nivel alto representa un uno lógico y el bajo un cero lógico. En las familias bipolares clásicas, un uno ronda cinco voltios y un cero ronda cero coma dos voltios.

Para que el ruido eléctrico en los cables no confunda un cero con un uno, existen cuatro umbrales de tensión. En la salida, el fabricante garantiza una tensión mínima en estado alto llamada V O H y una tensión máxima en estado bajo llamada V O L. En la entrada receptora, define la tensión mínima reconocida como uno llamada V I H y la máxima tolerada como cero llamada V I L.

La holgura entre lo que promete la salida y lo que exige la entrada es el margen de ruido. Imagina pasar un paquete entre dos andenes: la emisora lo entrega más alto o más bajo de lo necesario para absorber perturbaciones por el camino. En nivel alto, el margen de ruido es la tensión mínima de salida en alto menos la tensión mínima de entrada en alto. En nivel bajo, es la tensión máxima de entrada en bajo menos la tensión máxima de salida en bajo. Cuidado con la trampa de examen: nunca restes al revés; ambos márgenes deben salir positivos.

Otros dos parámetros muy preguntados son el fan in, que es el número máximo de entradas de la puerta, y el fan out o factor de carga, que indica cuántas entradas idénticas puede alimentar una salida sin salirse de sus niveles válidos. Funciona como la carga máxima de un ascensor: mandan dos límites y gana el más estricto. En estado bajo divides la corriente máxima que absorbe la salida entre la que inyecta cada entrada, truncando hacia abajo al entero inferior porque no puedes conectar media puerta. En estado alto divides la corriente máxima que entrega la salida entre la que pide cada entrada, y vuelves a truncar hacia abajo. El fan out es siempre el menor de los dos enteros.

Por último, la disipación de potencia es el consumo medio entre estado alto y estado bajo, y el retardo de propagación es el tiempo medio de conmutación entre subidas y bajadas. Al multiplicarlos obtienes el producto potencia retardo, medido en picojulios o femtojulios, que indica la energía gastada por conmutación: cuanto menor, más eficiente es la familia.

## Lógica bipolar saturada y el salto de DTL

Las familias RTL, DTL y TTL se llaman bipolares saturadas porque sus transistores conmutan entre corte y saturación. El precio de saturar un transistor bipolar es la carga acumulada en su base, cuyo vaciado limita la velocidad al apagarlo.

Para analizar circuitos bipolares en la UNED sin datos extra, usa siempre estas cifras estándar: alimentación y uno lógico de cinco voltios, cero lógico de cero coma dos voltios, diodos de silicio con caída de cero coma siete voltios, tensión base emisor de saturación de cero coma ocho voltios y tensión colector emisor de saturación de cero coma dos voltios.

La veterana lógica RTL conectaba transistores en paralelo implementando una puerta NOR, pero murió por su pobre margen de ruido y bajo fan out. Le sucedió la lógica DTL de diodos y transistores, segunda favorita de la UNED como puerta NAND.

Visualiza la DTL clásica. Las entradas A y B van a los cátodos de los diodos D uno y D dos, cuyos ánodos se juntan en un nudo P alimentado desde cinco voltios por una resistencia. Desde P hasta la base del transistor inversor de salida hay dos diodos en serie, D tres y D cuatro, y una resistencia de base a masa. Esos dos diodos actúan como desplazadores de nivel para subir el umbral de disparo: para saturar el transistor hacen falta cero coma siete de cada diodo más cero coma ocho del transistor, sumando dos coma dos voltios en el nudo P.

Si alguna entrada está a cero coma dos voltios, su diodo conduce en directa y clava P en cero coma nueve voltios, dejando en corte al otro diodo cuya entrada esté a cinco voltios. Con cero coma nueve voltios no alcanzas los dos coma dos necesarios: D tres y D cuatro quedan en corte, el transistor no recibe corriente y permanece en corte, subiendo la salida a cinco voltios, un uno lógico. En cambio, si todas las entradas valen cinco voltios, D tres y D cuatro conducen y saturan el transistor fijando P en dos coma dos voltios. Como cinco es mayor que dos coma dos, ambos diodos de entrada quedan en corte y la salida cae a cero coma dos voltios, un cero lógico. Trampa vital: cuando el transistor satura, jamás uses la ganancia beta; fija las tensiones de saturación y resuelve por mallas.

## La puerta TTL paso a paso en la UNED

Llegamos a la estrella absoluta de la UNED: la puerta TTL NAND y su versión triestado, presente en cinco exámenes recientes. Tiene tres etapas. Primero, el transistor multiemisor T A con entradas A y B. En el esquema clásico de la UNED incluye un transistor de inhibición T con entrada I, cuyo colector sube a cinco voltios por una resistencia y conecta a un tercer emisor de T A y al cátodo de un diodo D uno cuyo ánodo va al colector de la segunda etapa. Segundo, el separador de fase T B con resistencias en colector y emisor. Tercero, la salida en tótem: arriba el transistor T C, en medio el diodo D cero, y abajo el transistor T D hacia tierra.

Con la inhibición desactivada poniendo I a cero coma dos voltios, ese transistor queda en corte y la puerta funciona como una NAND estándar. Calcula primero el umbral clave en la base de T B: para saturar T B y T D necesitas dos caídas base emisor en saturación, es decir, uno coma seis voltios. Sumando cero coma siete de la unión base colector de T A, su base requeriría dos coma tres voltios.

Primer caso: alguna entrada A o B está en cero, a cero coma dos voltios. Ese emisor conduce en directa y fija la base de T A cerca de un voltio, cortando las entradas a cinco voltios. Como un voltio queda debajo de dos coma tres, T A satura y tira de la base de T B hasta cero coma cuatro voltios, dejándola descargada. Al ser menor que uno coma seis voltios, T B y T D quedan en corte. Toda la corriente de la resistencia de colector de T B entra en la base de T C, conduciendo junto con D cero. Trampa de examen: la salida alta TTL no son cinco voltios; tras restar la resistencia de base, T C y D cero, queda entre tres coma cuatro y tres coma seis voltios.

Segundo caso: todas las entradas valen cinco voltios. Las uniones base emisor de T A quedan en inversa, pero la corriente entra por su unión base colector en directa. T A trabaja en región activa inversa llevando la base de T B hasta uno coma seis voltios, lo que satura a T B y a T D y fija la salida en cero coma dos voltios, un cero lógico. ¿Para qué sirve el diodo D cero en el tótem? Al saturar T B con su emisor a cero coma ocho voltios, su colector queda a un voltio. Sin D cero, ese voltio encendería a T C provocando un cortocircuito contra T D. Gracias a los cero coma siete voltios extra de D cero, T C necesitaría uno coma seis voltios para abrirse y permanece en corte.

Si activan la inhibición poniendo I a cinco voltios, el transistor T satura a cero coma dos voltios, fuerza la saturación de T A cortando a T B y T D, y polariza en directa a D uno bajando la base de T C a cero coma nueve voltios para cortar también a T C y D cero. Con ambos transistores de salida en corte, aparece el tercer estado de alta impedancia. Y recuerda que la TTL Schottky añade un diodo Schottky entre base y colector para evitar la saturación profunda y ganar velocidad.

## ECL: velocidad extrema sin saturación

Para eliminar el freno de la saturación nace la familia ECL de emisores acoplados, que prohíbe saturar a los transistores. Su núcleo es un amplificador diferencial con fuente de corriente constante compartida en los emisores, enfrentando los transistores de entrada en paralelo contra un transistor de referencia.

La corriente fija simplemente cambia de rama sin saturar jamás ningún transistor, operando siempre entre corte y región activa. Sin carga almacenada que vaciar, ECL es la familia bipolar más rápida, y además entrega a la vez salidas complementarias NOR y OR mediante seguidores de emisor. El precio es alto: la fuente de corriente permanente genera un consumo estático muy elevado y constante, trabaja con alimentación negativa de menos cinco coma dos voltios, ofrece baja integración y tiene un margen de ruido reducido, con excursión lógica cercana a cero coma ocho voltios.

## NMOS, CMOS y la gran comparativa final

Pasamos a los transistores MOSFET controlados por tensión, sin corriente de puerta, protagonistas en dos mil veinticuatro y dos mil veinticinco. En NMOS, la red inferior de pull down contiene los transistores lógicos que conducen con un uno lógico, y arriba hay un único transistor NMOS de carga actuando siempre como resistencia. Esto provoca dos limitaciones: cuando la salida vale cero circula corriente continua desde alimentación a masa, disparando el consumo estático en nivel bajo; y cuando la salida sube a nivel alto, el transistor de carga corta al llegar a su umbral, dejando la salida en la tensión de alimentación menos la tensión umbral.

CMOS resuelve ambos fallos con dos redes duales y complementarias: arriba transistores PMOS que conducen con cero y cortan con uno, y abajo transistores NMOS que conducen con uno y cortan con cero. Serie abajo equivale a paralelo arriba, y viceversa. Así, en reposo una red siempre está cortada: consumo estático casi nulo, salida completa de cero voltios hasta toda la tensión de alimentación, margen de ruido excelente del treinta al cuarenta y cinco por ciento de la alimentación e integración máxima.

Para deducir la función lógica al vuelo en el examen, recuerda esta regla: en la red inferior NMOS, serie significa AND hacia masa y paralelo significa OR hacia masa, y como tira a cero, la salida final siempre es la negada. Por ejemplo, dos NMOS en serie en paralelo con otro dan la negación de A por B más C. En CMOS, NMOS en serie abajo con PMOS en paralelo arriba forman una NAND; NMOS en paralelo abajo con PMOS en serie arriba forman una NOR. Nunca olvides esa negación final.

Comparando todas: TTL equilibra velocidad media alta y margen de unos cero coma cuatro voltios; ECL lidera en velocidad a costa de consumo enorme y bajo margen; NMOS integra bien pero consume en nivel bajo; y CMOS domina en eficiencia, inmunidad al ruido e integración.

## Resumen flash

Quédate con cuatro claves. Primera, los márgenes de ruido miden la holgura positiva entre salida y entrada, y el fan out lo impone el mínimo truncado entre el estado alto y el bajo. Segunda, DTL y TTL son bipolares saturadas; en DTL dos diodos fijan el umbral en dos coma dos voltios, y en TTL el multiemisor, el separador con umbral de uno coma seis voltios y el diodo D cero gobiernan la conmutación y la alta impedancia triestado. Tercera, ECL logra máxima velocidad evitando saturar mediante un amplificador diferencial, pagando un consumo estático muy alto. Cuarta, CMOS une redes duales PMOS arriba y NMOS abajo para lograr consumo estático casi nulo, excursión completa y funciones siempre invertidas respecto a la red inferior.

## Mini-quiz de repaso

Tres preguntas rápidas de recuerdo activo para afianzar el tema.

Primera pregunta. Una puerta absorbe hasta dieciséis miliamperios en bajo frente a cero coma cuatro por entrada, y entrega cero coma cuatro miliamperios en alto frente a cero coma cero cinco por entrada. ¿Cuál es su fan out? Tómate unos segundos... ... Exacto, es ocho. En bajo salen cuarenta y en alto salen ocho, y siempre manda el límite inferior.

Segunda pregunta. En la TTL estándar con entradas a cinco voltios e inhibición desactivada, ¿en qué región trabaja el multiemisor y qué evita el diodo D cero? Piénsalo un momento... ... Muy bien. El multiemisor trabaja en región activa inversa conduciendo por su unión base colector hacia el separador de fase, y D cero evita que el transistor superior conduzca cuando el separador está saturado a un voltio.

Tercera pregunta. En CMOS sin inversor adicional, ves dos NMOS en paralelo abajo y dos PMOS en serie arriba. ¿Qué puerta es y por qué apenas consume en reposo? Tómate unos segundos... ... Efectivamente, es una NOR, porque paralelo abajo es suma y la salida se niega, y no consume en reposo porque una de las dos redes duales está siempre cortada.

Repasa estos esquemas en tu libro sin anotaciones usando marcadores limpios y asegurarás puntos clave en el examen. Hasta el próximo episodio.
