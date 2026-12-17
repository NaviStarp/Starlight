---
title: EP10 - La capacidad de producción
editUrl: false
tags:
  - uned
  - informatica
  - gei
  - podcast
---

# Episodio 10. La capacidad de producción

Hola, bienvenido y bienvenida a este décimo episodio de Gestión de Empresas Informáticas. Ponte cómodo o cómoda, porque hoy vamos a dominar el Tema 10, dedicado a la capacidad de producción. En el examen de la UNED este tema es clave. Como sabes, te enfrentas a un test de veinte preguntas en ciento veinte minutos, mitad teoría y mitad problemas numéricos, donde cada acierto suma medio punto, cada fallo resta cero coma quince y necesitas al menos un cinco coma seis para aprobar. El Tema 10 brilla precisamente ahí: mezcla trampas conceptuales muy habituales en las preguntas de teoría con cálculos muy agradecidos en la parte práctica, como el modelo de Huff o las tablas de localización.

Piensa en una empresa tecnológica que monta un centro de datos, fabrica hardware o abre tiendas de informática. Tiene que decidir cuánto puede producir, dónde ubicarse, cómo responder cuando la demanda sube o baja y cómo repartir sus recursos cada semana. Vamos a verlo paso a paso con ejemplos claros y avisándote de cada trampa de examen.

## Mapa del episodio

En los próximos doce minutos recorreremos cuatro bloques. Primero veremos los tres horizontes de planificación y definiremos qué es exactamente la capacidad de las instalaciones, sus tipos y los seis pasos para decidirla, desmontando dos confusiones clásicas del test. Segundo, analizaremos la localización en cuatro escenarios distintos, incluyendo los modelos aditivo y multiplicativo, la programación lineal en redes y el modelo de Huff. Tercero, bajaremos al medio plazo para explorar la planificación conjunta con marketing y cómo incidir en la demanda o en la oferta. Y cuarto, cerraremos en el corto plazo con la programación lineal, el vector de existencias, la matriz tecnológica y las herramientas PERT, CPM y Gantt. Terminaremos con un resumen flash y un mini quiz hablado.

## Horizontes de planificación y capacidad de las instalaciones

Empecemos por la brújula temporal de la producción. En el largo plazo se deciden la capacidad de las instalaciones y su localización. En el medio plazo se aborda la planificación conjunta de todas las líneas de productos. Y en el corto plazo se ejecutan la programación de la producción y la planificación de proyectos. Memoriza bien qué va en cada horizonte, porque mezclar plazos es una trampa clásica de enunciado.

Entrando en el largo plazo, la capacidad es el máximo nivel de producción que puede alcanzarse en un período. Siempre va referida a un plazo de tiempo determinado, por ejemplo servidores ensamblados al mes o peticiones procesadas por minuto.

Aquí saltan dos errores conceptuales que caen muchísimo en el examen. El primero es confundir el tamaño con la capacidad. El tamaño es estático y no tiene en cuenta el tiempo, como decir que un centro de datos tiene quinientos servidores. La capacidad siempre incluye el factor tiempo, como indicar cuántas operaciones por segundo soportan esos servidores. El segundo error es confundir el volumen de producción con la capacidad. El volumen de producción es lo que realmente se fabrica en un período, mientras que la capacidad es el techo máximo alcanzable. Si una planta puede producir mil placas al mes pero este mes solo fabrica setecientas por falta de pedidos, su capacidad sigue siendo mil y su volumen de producción es setecientas.

Además, en sistemas de producción múltiple es difícil medir la capacidad porque no se pueden sumar unidades de productos distintos, igual que en una consultora no puedes sumar horas de auditoría con licencias vendidas.

Distinguimos tres tipos de capacidad. La capacidad normal es la alcanzable con las horas trabajadas en condiciones normales. La capacidad punta solo puede mantenerse durante un breve período de tiempo forzando equipos o turnos. Y la capacidad sostenida es la que se mantiene de forma prolongada. Para saber cuánto ampliar, calculamos la capacidad necesaria restando la capacidad disponible futura a la capacidad requerida según la demanda prevista.

Para decidir esa capacidad seguimos seis pasos: medir la capacidad actual, prever la demanda, determinar la capacidad necesaria, generar alternativas indicando cuánta capacidad, cuándo y dónde, evaluar esas alternativas mediante el valor actual neto y la tasa interna de retorno, el VAN y la TIR, y finalmente decidir. Recuerda otra pregunta típica: esta decisión corresponde a la alta dirección por su impacto a largo plazo en toda la empresa.

## La localización de instalaciones y el modelo de Huff

Una vez definida la capacidad, toca elegir dónde ubicarse. Distinguimos cuatro situaciones.

La primera es la localización de una instalación independiente, donde analizamos cada emplazamiento uno a uno. Aunque los ingresos sean semejantes, cambian los costes y pagos, como el terreno, el local, el equipo, las materias primas, la mano de obra, los servicios, los impuestos y los seguros. También pesan factores cualitativos esenciales como la continuidad de suministro, la mano de obra cualificada, la conflictividad laboral y sindical, la normativa local o la calidad de vida.

Para puntuar estas localizaciones manejamos dos modelos ponderados a partir de la puntuación pe sub i jota de cada factor i en la localización jota y del peso uve doble sub i de cada factor. En el modelo aditivo, la puntuación total te sub jota es la suma de cada puntuación multiplicada por su peso. En el modelo multiplicativo, la puntuación total te sub jota es el producto de cada puntuación elevada a su peso. Cuidado con la trampa: en el modelo aditivo una mala nota se compensa con otras altas, mientras que en el multiplicativo una puntuación muy baja o cercana a cero hunde todo el resultado. Lee siempre bien cuál te pide el problema.

La segunda situación son varias instalaciones interdependientes. Con las capacidades ya fijadas, se busca minimizar los costes de distribución entre fábricas y almacenes aplicando programación lineal.

La tercera situación es la localización de centros comerciales mediante el modelo de Huff, un clásico de los problemas numéricos de GEI. Aquí los ingresos dependen de la ubicación, en concreto del tamaño del local y del tiempo de desplazamiento desde cada zona. Para calcular la probabilidad pe sub i ka de que un cliente de la zona i vaya al centro ka, dividimos el atractivo de ese centro, que es su tamaño ese sub ka partido por el tiempo de desplazamiento te sub i ka elevado al parámetro A de sensibilidad al tiempo, entre la suma de esa misma proporción para todos los centros competidores. Después, multiplicando esa probabilidad por el número de clientes residentes en la zona, ce sub i, obtenemos el número esperado de clientes ene sub i ka. No olvides elevar el tiempo al parámetro A en cada término antes de sumar y dividir.

La cuarta situación son los servicios de emergencia, donde el criterio determinante es la rapidez de prestación del servicio. Ocurre con bomberos y ambulancias, pero también en servicios postventa de reparación de sistemas informáticos o maquinaria crítica donde cada minuto de caída cuenta.

## Planificación conjunta a medio plazo

Bajamos al medio plazo para hacer la planificación conjunta de todas las líneas de productos. Dos reglas clave para el test: esta planificación está limitada por la capacidad actual de las instalaciones y debe coordinarse estrechamente con la dirección de marketing.

Ante oscilaciones de la demanda podemos actuar en dos frentes. El primero es incidir en la demanda para modular al cliente. Esto se logra con variables mercadotécnicas como precios y promoción, gestionando la espera del cliente y la reserva de capacidad, o lanzando productos de ciclo inverso cuya demanda suba cuando baja la del producto principal.

El segundo frente es incidir en la oferta para adaptar nuestra capacidad operativa. Aquí disponemos de seis herramientas: plantilla flexible, horas extraordinarias y jornadas reducidas, trabajadores de temporada, acumulación de inventarios, subcontratación temporal y acuerdos con otras empresas. En el examen suelen mezclar medidas de ambos grupos; recuerda que precios, reservas y ciclo inverso actúan sobre la demanda, mientras que inventarios, horas extra o subcontratación actúan sobre la oferta.

## Programación a corto plazo y proyectos productivos

En el corto plazo pasamos a la programación de la producción, que consiste en distribuir recursos limitados entre productos, tareas o clientes. Cada combinación posible de reparto se llama programa productivo.

La técnica principal es la programación lineal. Su objetivo es maximizar una función de rendimiento zeta, formada por la suma de los rendimientos unitarios ce sub jota multiplicados por el nivel de realización equis sub jota de cada proceso. Esta optimización está sujeta a restricciones: para cada factor i, la suma del consumo unitario por el nivel de realización debe ser menor o igual que la cantidad disponible be sub i, y todos los niveles equis sub jota han de ser mayores o iguales que cero. Quédate con dos nombres propios de examen: el conjunto de disponibilidades be forma el vector de existencias, y los coeficientes a sub i jota que miden cuánto factor i consume una unidad del proceso jota forman la matriz tecnológica.

Por último, cuando a corto plazo debemos planificar y controlar proyectos productivos concretos, como desplegar una infraestructura informática, recurrimos a las técnicas PERT y CPM y a los gráficos de Gantt.

## Resumen flash

Cerramos la teoría con cuatro ideas clave. Primera: el largo plazo decide capacidad y localización; el medio plazo hace la planificación conjunta con marketing; el corto plazo programa la producción y los proyectos. Segunda: la capacidad es el máximo alcanzable en un período, nunca la confundas con el tamaño ni con el volumen real de producción, y recuerda que decide la alta dirección tras evaluar con VAN y TIR. Tercera: para localizar instalaciones aisladas usamos el modelo aditivo o el multiplicativo; para redes interdependientes, programación lineal; para centros comerciales, el modelo de Huff combinando tamaño y tiempo elevado al parámetro A; y en emergencias manda la rapidez. Cuarta: a medio plazo distinguimos entre incidir en la demanda y en la oferta, y a corto plazo aplicamos programación lineal con su vector de existencias y su matriz tecnológica, junto a PERT, CPM y Gantt para proyectos.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar lo aprendido.

Primera pregunta. Una fábrica de portátiles puede ensamblar dos mil equipos al mes en condiciones habituales, pero este mes solo ha fabricado mil cuatrocientos. ¿Qué magnitud representa cada cifra? Tómate unos segundos para pensarlo... ... Exacto, dos mil equipos al mes es la capacidad normal, el máximo alcanzable en un período, mientras que mil cuatrocientos es el volumen de producción real.

Segunda pregunta. Si en un problema de localización usas un modelo donde una puntuación muy baja en suministro eléctrico hunde toda la valoración de una sede aunque el terreno sea baratísimo, ¿qué modelo estás aplicando? Piénsalo un instante... ... Muy bien, el modelo multiplicativo, porque al multiplicar las puntuaciones elevadas a sus pesos, un valor cercano a cero arrastra todo el producto.

Tercera pregunta. En el modelo de Huff, ¿qué dos variables determinan la probabilidad de que un cliente acuda a un centro comercial y en qué dirección influye cada una? Date unos segundos... ... Perfecto, influyen el tamaño del local de forma directa en el numerador y el tiempo de desplazamiento elevado al parámetro A de forma inversa en el denominador.

Cuarta pregunta. Si una empresa acumula inventarios en primavera y recurre a subcontratación temporal en verano para atender picos de trabajo, ¿incide en la oferta o en la demanda? Tómate un momento... ... Claro que sí, incide en la oferta, porque adapta su capacidad productiva sin modificar el comportamiento del cliente.

Enhorabuena por completar este décimo episodio. Repasa un par de ejercicios numéricos de Huff y de localización y sumarás puntos seguros en el test. Mucho ánimo y hasta el próximo episodio.
