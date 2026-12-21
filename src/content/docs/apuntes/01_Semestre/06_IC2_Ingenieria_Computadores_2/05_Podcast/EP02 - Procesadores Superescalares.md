---
title: EP02 - Procesadores Superescalares
editUrl: false
tags:
  - uned
  - informatica
  - ic2
  - podcast
---

# Episodio 2. Procesadores Superescalares

Hola, qué tal. Bienvenido al segundo episodio de Ingeniería de Computadores Dos. Tras dominar los cauces segmentados clásicos, hoy entramos en los procesadores superescalares.

Este es el tema más denso del programa, con cuarenta horas entre el capítulo dos y el apéndice A de memoria virtual. Pero también es clave en el examen presencial de ciento veinte minutos, el problema dos vale cuatro puntos y en febrero suele preguntar predicción dinámica de saltos con máquinas de Smith. Vamos a dominarlo de principio a fin.

## Mapa del episodio

Recorreremos cinco bloques. Primero veremos por qué superamos el supersegmentado, los pilares del superescalar y los cinco estados de una instrucción. Segundo abordaremos la lectura y la predicción dinámica de saltos. Tercero explicaremos la decodificación, las estaciones de reserva y el renombramiento de registros. Cuarto cerraremos con el búfer de reordenamiento, memoria, excepciones precisas y memoria virtual. Y quinto veremos las trampas de examen, el resumen flash y un mini quiz.

## Del procesador segmentado al superescalar y su arquitectura

Piensa en la cocina de un restaurante. Un cauce segmentado clásico es una fila de cinco cocineros. Si partes esas tareas en muchísimas etapas pequeñas para subir la frecuencia, obtienes un procesador supersegmentado, pero multiplicas registros intermedios, agravas detenciones por dependencias y fallos de salto, y disparas consumo y calor.

La solución superescalar abre varias cadenas en paralelo. Combina paralelismo temporal, varias instrucciones en distintas etapas, con paralelismo espacial, hardware replicado para procesar varias instrucciones simultáneas en la misma etapa. Un cauce de profundidad cinco y ancho cuatro mantiene hasta veinte instrucciones en vuelo, aunque su techo real lo marca el paralelismo intrínseco del código, limitado por dependencias verdaderas RAW y saltos.

Todo superescalar se apoya en tres atributos, paralelismo con cachés anchas, bancos multipuerto y buses de cortocircuito; diversificación mediante múltiples unidades funcionales heterogéneas y segmentadas; y dinamismo, pues lectura, decodificación, distribución y terminación mantienen el orden del programa, mientras emisión y finalización ocurren fuera de orden eliminando riesgos falsos WAR y WAW.

La arquitectura tiene tres bloques, frontal en orden, núcleo dinámico fuera de orden con estaciones de reserva y unidades funcionales, y parte trasera en orden con el búfer de reordenamiento o ROB y el búfer de almacenamiento.

Anota los cinco estados exactos de una instrucción. Distribuida, entra en orden desde decodificación a una estación de reserva y al ROB. Emitida, sale de la estación hacia una unidad funcional al estar listos operandos y unidad (siempre fuera de orden, distinta de la distribución en orden incluso en estaciones centralizadas). Finalizada, sale de la unidad, escribe su resultado temporal en el archivo de renombre o en el búfer de almacenamiento y espera en el ROB. Terminada, llega en orden a la cola del ROB y vuelca su valor al archivo de registros arquitectónicos, garantizando consistencia del procesador. Y retirada, solo distinta en almacenamientos que pasan del búfer a la caché de datos en orden, garantizando consistencia de memoria. Como referencia, un PowerPC novecientos setenta alcanza dieciséis ciclos en enteros, dieciocho en memoria, veintiuno en coma flotante y doscientas quince instrucciones en vuelo.

## Lectura de instrucciones y predicción dinámica de saltos

En lectura el ancho suele superar al de decodificación usando un búfer amortiguador. Aquí surgen dos problemas. El primero es la falta de alineamiento, si un grupo cruza el límite de línea de caché de instrucciones hacen falta dos accesos, reduciendo a la mitad el ancho de banda. Se resuelve alineando desde compilador, con redes de alineamiento de multiplexores o redes de desplazamiento, más una cola de prebúsqueda.

El segundo problema es la rotura de secuencialidad por saltos. Un salto efectivo anula instrucciones posteriores del grupo y vacía las especulativas, perdiendo como mínimo el ancho por los ciclos de penalización. Cuidado, el salto retardado no sirve en superescalares porque el motor fuera de orden podría ejecutar el hueco antes del salto o mezclar iteraciones. Por eso se detectan saltos pronto mediante bits de predecodificación y se predicen en lectura en paralelo con la caché.

La predicción estática ronda el setenta u ochenta por ciento, mientras la dinámica alcanza del ochenta al noventa y cinco por ciento prediciendo dirección destino y sentido, efectivo o no efectivo.

La caché de direcciones destino BTAC es asociativa, indexada por contador de programa, y guarda pareja dirección salto y dirección destino solo de saltos efectivos. Si acierta predice efectivo y lee el destino; si falla predice no efectivo. Su fallo cuesta los ciclos de decodificación, distribución y ejecución del salto, más vaciado y actualización. Con direcciones parciales surgen saltos fantasma detectados luego en decodificación. La variante BTIB guarda directamente las primeras instrucciones destino.

El búfer de destino BTB añade un campo de historial a cada entrada. Si acierta en BTB decide el historial; si falla predice no efectivo, reemplazando por menos recientemente usado o entradas probablemente no efectivas.

El rey del examen es el predictor de Smith o bimodal, un contador de saturación de k bits cuyo bit más significativo predice efectivo si vale uno o no efectivo si vale cero. Smith de un bit cambia tras un solo fallo, fallando doblemente en bucles al salir y al volver a entrar.

Smith de dos bits estándar usa cuatro estados, uno uno fuertemente efectivo, uno cero débilmente efectivo, cero uno débilmente no efectivo y cero cero fuertemente no efectivo. Si es efectivo suma uno saturando en uno uno; si es no efectivo resta uno saturando en cero cero. Desde los extremos exige dos fallos seguidos para cambiar de predicción.

Para capturar saltos correlacionados existen predictores de dos niveles. Un primer nivel con registro de desplazamiento donde el último resultado entra por la derecha indexa una tabla de historial de patrones PHT de contadores de dos bits. En historial global un único registro de h bits se concatena con m bits del resumen del contador de programa dando dos elevado a h más m entradas. En historial local una tabla intermedia guarda historiales separados por salto. En el predictor ge share se aplica una o exclusiva entre los bits altos del resumen del contador de programa y el registro global en una tabla de dos elevado a m entradas. Los predictores híbridos, como en PowerPC novecientos setenta, combinan bimodal y ge share con una tabla selectora.

Completan este bloque la pila de direcciones de retorno RAS y la recuperación de fallos. En llamadas a subrutina la RAS apila el contador de programa más cuatro, y en retornos desapila anulando a la BTB, limitada por desbordamientos en recursión profunda. Para recuperar fallos, cada entrada del ROB lleva validez a uno y una máscara de especulación de N bits, cero cuando no es especulativa. Un salto especulativo hereda la máscara padre y activa el bit cero más significativo, pasando por ejemplo de cero cero cero a uno cero cero y luego a uno uno cero. Si acierta se limpia ese bit a cero, pues solo termina quien tenga máscara cero y validez uno. Si falla se pone validez a cero, se purgan las instrucciones con ese bit a uno y se redirige el contador de programa.

## Decodificación, estaciones de reserva y renombramiento de registros

La predecodificación añade metadatos al llenar la caché de instrucciones desde L dos, de cuatro a siete bits en RISC, cinco en PowerPC novecientos setenta, y en CISC como AMD Opteron tres bits por byte más cuatro cada dieciséis bytes, mientras Intel Core predecodifica tras la caché. Esto acorta la decodificación y baja el coste de fallos de salto. Como el núcleo interno es RISC, CISC traduce a microoperaciones; Intel Core aplica macrofusión uniendo comparación y salto, y microfusión dejando un almacenamiento como única entrada en el ROB aunque se emita como dirección y dato.

Luego las instrucciones pasan a las estaciones de reserva, que pueden ser centralizadas para todas las unidades pero complejas en puertos, individuales por unidad con red de encaminamiento, o agrupadas como en PowerPC novecientos setenta. Cada entrada contiene ocupado, código de operación, los dos operandos con sus bits de validez, etiqueta destino en el archivo de renombre y bit de lista. Operan en tres fases, distribución en orden, supervisión espiando el bus común de datos CDB para activar operandos pendientes, y emisión fuera de orden de instrucciones listas. Leer operandos al distribuir evita lecturas tardías, mientras leer en emisión estrecha la estación aumentando latencia.

El renombramiento elimina riesgos falsos WAR y WAW sin romper dependencias RAW. Cada destino recibe un registro físico libre del archivo de renombre RRF, y los operandos fuente apuntan al último RRF asignado a su registro arquitectónico en el ARF. Para distribuir una instrucción hacen falta tres recursos libres, entrada en RRF, en estación de reserva y en ROB. Existen tres organizaciones del RRF, independiente indexado donde el ARF guarda el índice vigente y el antiguo queda en el ROB; independiente asociativo donde el RRF guarda registro destino y bit de último; e integrado dentro del propio ROB ahorrando buses pero desperdiciando campos de datos en saltos y almacenamientos.

## Terminación, memoria, excepciones precisas y memoria virtual

El ROB es un búfer circular con cabecera de entrada y cola de salida en orden. La instrucción en la cola termina cuando está finalizada, sin especulación, válida y sin interrupción. Copia el dato del RRF al ARF, libera el RRF y pone a cero ocupado en el ARF solo si el índice del ARF coincide con el renombre que termina, manteniendo ocupado si existe un renombre más joven.

En memoria, una carga calcula dirección efectiva, traduce en la TLB y lee caché de datos difundiendo por el bus común. Un almacenamiento solo calcula y traduce en ejecución, pasando al búfer de almacenamiento en zona finalizada; al terminar en el ROB pasa a zona terminada y en retirada escribe en la caché de datos en orden dando prioridad a cargas.

Ante ambigüedad RAW en memoria, con emisión en orden de cargas y almacenamientos se usa reenvío de almacenamiento a carga desde el búfer mediante codificador de prioridad y dos puertos de lectura. Con emisión fuera de orden se usa terminación adelantada de cargas, las cargas anotan su dirección en un búfer y cuando un almacenamiento anterior termina en el ROB comprueba si alguna carga posterior se adelantó; de ser así, vacía esa carga y las siguientes desde el ROB.

Para excepciones precisas, dejando estado visible idéntico al secuencial previo a la instrucción fallida, frente a esquemas antiguos como búfer de historial o archivo futuro, el ROB espera a que la instrucción marcada llegue a la cola, vacía esa instrucción y las posteriores, guarda estado y lanza el manejador. Recuerda que aunque otro renombre haya pisado un registro como R cuatro, el ROB debe actualizarlo en el ARF al terminar la instrucción vieja para evitar valores desactualizados ante una excepción posterior.

Aun así, los superescalares chocan con dos barreras, el área de selección crece como orden de n elevado a k y el retardo como logaritmo de n más retardos de cableado, y el paralelismo de un hilo está acotado, impulsando VLIW, multihilo simultáneo y multinúcleos.

En el Apéndice A de memoria virtual, la paginación bajo demanda divide la memoria virtual en páginas de dos elevado a g bytes y la física en marcos gestionados por la MMU. La tabla de páginas en RAM guarda el marco y bits de presencia, modificada, referenciada, permisos e inhibición de caché. Si presencia vale cero salta fallo de página, tardando el sistema operativo cientos de miles de ciclos desde disco; en cambio un fallo de TLB, la caché de traducciones de la MMU, solo cuesta unos ciclos hardware leyendo RAM. En cálculos de campos, la dirección virtual de v más g bits se traduce en TLB a física de f más g bits para acceder a caché. Con W vías en TLB, los conjuntos son tamaño entre W por tamaño entrada, su logaritmo en base dos da el índice y v menos índice la etiqueta. En caché de tamaño C, bloque dos elevado a b y W vías, conjuntos son C entre W por dos elevado a b, dando índice i y etiqueta f más g menos i menos b. En PowerPC novecientos setenta, la caché L uno se indexa virtualmente en paralelo con la TLB y se etiqueta físicamente, mientras la L dos es física en ambos.

## Estrategia y trampas de examen en predicción de saltos

Vamos directo a los cuatro puntos del problema dos en febrero. En ciento veinte minutos llevas libro anotado a mano y calculadora no programable, pero sin evaluación a distancia necesitas cinco con cincuenta y seis para aprobar.

Primera regla, traduce el código a saltos reales. Un bucle for o hacer mientras de K iteraciones con comprobación al final evalúa K veces, K menos una efectivo y la última no efectivo. Atención a la trampa clásica del condicional if dentro de un bucle, como en junio de dos mil veintidós y junio de dos mil veinticuatro. Si pone si x es par haz operación A, el compilador invierte la condición para saltar el bloque si es falsa, luego el salto es efectivo si x es impar y no efectivo si es par. Acláralo por escrito y anótalo en la página ciento tres junto a la figura dos dieciséis.

Segunda regla, distingue historial exclusivo e historial único. En exclusivo cada salto tiene su predictor. En único todos comparten un predictor actualizado por estricto orden cronológico. En un bucle de uno a diez con dos condicionales S dos y S tres y cierre S uno, el orden es S dos, S tres y S uno. En junio de dos mil veinticuatro, con predictor con histéresis iniciando en uno uno, en x igual a seis tanto S dos como S tres son no efectivos: S dos baja de uno uno a uno cero y S tres cae directamente de uno cero a cero cero. Así S uno predice no efectivo y falla subiendo a cero uno, y en x igual a siete S dos también falla prediciendo no efectivo desde cero uno. Con histéresis, S uno queda en ochenta por ciento, S dos baja al cuarenta por ciento y el global cae al sesenta y tres con treinta y tres por ciento frente al setenta por ciento exclusivo. En bucles anidados de cien por mil de junio de dos mil veintidós segunda semana, ciento un mil saltos, el salto interno ejecuta noventa y nueve efectivos y uno no efectivo antes del externo. Con Smith de un bit desde no efectivo acumulas dos mil fallos, noventa y ocho con cero dos por ciento; con Smith de dos bits desde uno uno el único fallo interno solo baja a uno cero sin contaminar al externo, cayendo los fallos a mil uno y subiendo a noventa y nueve con cero uno por ciento.

Tercera regla, lee siempre las flechas del diagrama del examen. Tanto en junio de dos mil veintitrés como en junio de dos mil veinticuatro usaron histéresis, en junio de dos mil veintitrés segunda semana pusieron un autómata propio de cuatro estados A, B, C y D (sin flecha directa entre C y D), y en junio de dos mil veintidós usaron estados de los dos últimos resultados.

Cuarta regla, el porcentaje global en exclusivo es aciertos totales entre ejecuciones totales por cien, nunca la media de porcentajes. Y para subir un bucle al cien por cien de aciertos necesitas predictor de bucles con contador de iteraciones, predictor de dos niveles con historial largo o desenrollar el bucle.

## Resumen flash

Quédate con cuatro ideas. Primero, el superescalar une paralelismo espacial, unidades diversificadas y ejecución fuera de orden con entrada y salida en orden. Segundo, la predicción dinámica con BTB, Smith, dos niveles y RAS reduce vaciados usando la máscara especulativa del ROB. Tercero, renombrar entre ARF y RRF suprime riesgos WAR y WAW mientras ROB y búfer de almacenamiento dan excepciones precisas y orden en memoria. Cuarto, en el examen invierte los condicionales if, sigue las flechas del diagrama, respeta el orden cronológico en historial único y promedia sobre totales reales.

## Mini-quiz de repaso

Cuatro preguntas rápidas para afianzar conceptos.

Primera pregunta. ¿Por qué no funciona el salto retardado en un procesador superescalar? Tómate unos segundos para pensarlo... ... Exacto, porque el motor fuera de orden podría ejecutar el hueco antes que el salto o mezclarlo con otra iteración.

Segunda pregunta. ¿Cuándo limpia el ROB el bit de ocupado en el ARF al terminar una instrucción? Tómate unos segundos para pensarlo... ... Muy bien, solo cuando el índice del ARF coincide con el registro de renombre que termina, aunque siempre actualice el dato en el ARF para mantener excepciones precisas.

Tercera pregunta. ¿Qué distingue a un fallo de TLB de un fallo de página? Tómate unos segundos para pensarlo... ... Correcto, el fallo de TLB lee la tabla en RAM por hardware en pocos ciclos, mientras el fallo de página implica presencia a cero y carga desde disco por el sistema operativo en cientos de miles de ciclos.

Cuarta pregunta. En si x es múltiplo de tres haz operación B, ¿cuándo es efectivo el salto compilado? Tómate unos segundos para pensarlo... ... Eso es, cuando x no es múltiplo de tres, porque se invierte la condición para saltar el bloque.

Dominas ya el tema más exigente de Ingeniería de Computadores Dos. Practica dos trazas de Smith con reloj en mano y asegurarás esos cuatro puntos. Ánimo y hasta el próximo episodio.
