---
title: EP01 - Procesadores Segmentados
editUrl: false
tags:
  - uned
  - informatica
  - ic2
  - podcast
---

# Episodio 1. Procesadores Segmentados

Bienvenido al primer episodio de repaso de Ingeniería de Computadores Dos. Si preparas la asignatura en la UNED, este tema vale oro puro. El examen dura ciento veinte minutos y tiene tres problemas prácticos. En el cien por cien de las convocatorias de dos mil veintidós a dos mil veintiséis, el Problema uno corresponde íntegramente al Tema uno y aporta entre tres y cuatro puntos sobre diez. Recuerda que la nota final pondera un noventa por ciento el examen y un diez por ciento la evaluación continua, así que sin práctica necesitas al menos un cinco con cincuenta y seis para aprobar. Dominar este tema para resolver el cronograma en veinticinco minutos te da medio aprobado. Aunque te dejan llevar el libro oficial anotado a mano, en dos horas no da tiempo a improvisar reglas.

## Mapa del episodio

Recorreremos cinco bloques enlazados. Empezaremos por la transición de CISC a RISC, la taxonomía de Flynn, los niveles de paralelismo y las métricas de rendimiento con la ley de Amdahl. En el segundo bloque veremos la Arquitectura Segmentada Genérica de cinco etapas y sus reglas clave. Después estudiaremos los riesgos estructurales, de datos y de control junto a sus soluciones. En el cuarto bloque abordaremos la planificación dinámica con el algoritmo de Tomasulo. Y cerraremos con el recetario del Problema uno, sus trampas clásicas y el caso de junio de dos mil veinticinco.

## Del CISC al RISC, taxonomías y medida del rendimiento

En los años ochenta la arquitectura dio un vuelco. Hasta entonces dominaba CISC, repertorio complejo con formatos variables, pocos registros y unidad de control microprogramada en memoria de solo lectura. Patterson y Hennessy descubrieron la regla ochenta veinte: el ochenta por ciento del tiempo se consume en el veinte por ciento de las instrucciones más simples, sobre todo cargas, almacenamientos y saltos. Como los procesadores aceleraban mucho más que la memoria principal, había que reducir accesos a memoria y simplificar el cauce.

Así nació RISC: instrucciones fijas de treinta y dos bits en nuestra arquitectura didáctica, pocos modos de direccionamiento, modelo carga y almacenamiento donde solo acceden a memoria LD y SD, muchos registros generales y control cableado de un ciclo base. Aunque ejecute más instrucciones máquina, su ciclo corto y menor CPI dan mayor velocidad global. Al reducir la unidad de control, queda más silicio para registros y caché, baja el consumo, gana fiabilidad y facilita la segmentación, dejando al compilador la tarea crítica de planificar el código.

En hardware hay dos vías paralelas: replicar unidades, como en multiprocesadores, superescalares o VLIW, o segmentar en etapas encadenadas. La taxonomía de Flynn distingue cuatro clases según flujos de instrucciones y datos: SISD, uniprocesador secuencial; SIMD, una instrucción sobre múltiples datos en procesadores vectoriales, matriciales y sistólicos; MIMD, múltiples instrucciones y datos en multiprocesadores y multicomputadores para paralelismo funcional o SPMD; y MISD, sin máquinas comerciales específicas. Cuidado con una pregunta trampa: Flynn no cubre bien el paralelismo a nivel de instrucción, ILP, que es la granularidad más fina frente a bucles, funciones y programas. Para explotar ILP, el segmentado busca una instrucción por ciclo; el superescalar emite varias instrucciones por ciclo bajando el CPI por debajo de uno; y el supersegmentado divide cada etapa en subetapas para elevar la frecuencia manteniendo el CPI cerca de uno.

El tiempo de CPU iguala el número de instrucciones máquina por el CPI medio y por el periodo de reloj, o dividido entre la frecuencia. Con varias operaciones por instrucción, como SIMD o VLIW, dividimos el total de operaciones entre las operaciones por instrucción antes de multiplicar por CPI y periodo. No te fíes de los MIPS, millones de instrucciones por segundo, porque dependen del repertorio y pueden invertirse al comparar CISC y RISC; los MFLOPS miden operaciones en coma flotante por segundo. Y la ley de Amdahl dicta el techo de mejora: si aceleras una parte por un factor p y llamas f a la fracción original que no mejora, el speedup máximo es p dividido entre uno más f por p menos uno, con límite absoluto de uno entre f cuando p tiende a infinito.

## Latencia, productividad y las cinco etapas de la ASG

Imagina un túnel de lavado de cinco puestos de dos minutos. Cada coche sigue tardando diez minutos en salir, pero con el túnel lleno sale un coche cada dos minutos. La segmentación no reduce la latencia individual; suele subirla algo porque todas las etapas duran como la más lenta más el retardo de los cerrojos inter-etapa. En el ejemplo del libro, cinco etapas que suman doscientos cincuenta nanosegundos pasan, con etapa máxima de sesenta y cerrojos de cinco, a trescientos veinticinco nanosegundos de latencia individual. Lo que se dispara es la productividad o throughput.

Trabajamos sobre la Arquitectura Segmentada Genérica, ASG, un RISC de treinta y dos bits carga y almacenamiento de tres operandos. Tiene treinta y dos registros enteros de erre cero a erre treinta y uno, valiendo erre cero siempre cero, y treinta y dos flotantes que en doble precisión de sesenta y cuatro bits forman pares pares de efe cero a efe treinta. Sus instrucciones incluyen aritmético-lógicas y comparaciones, cargas LD con destino primero y solo registro base leído, almacenamientos SD con desplazamiento y base primero y dato después leyendo ambos registros y sin escribir ninguno, saltos condicionales relativos al contador de programa y saltos incondicionales JUMP a etiqueta o registro erre k leído.

Cada instrucción recorre cinco etapas: IF, ID, EX, MEM y WB, con caché de instrucciones en IF separada de la caché de datos en MEM y banco multipuerto con al menos dos lecturas en ID y una escritura en WB. En IF se lee la instrucción y se suma cuatro al contador. En ID se decodifica y se leen registros. En EX opera la ALU o se calcula la dirección efectiva, condición o destino del salto. En MEM las aritméticas no usan caché, LD lee datos, SD escribe datos y los saltos actualizan el contador. En WB escriben su destino las aritméticas y LD, quedando libres SD y saltos.

Grábate tres reglas de examen. Primera: lectura y escritura simultánea en el banco significa que WB escribe en la primera mitad del ciclo e ID lee en la segunda, así que el ID consumidor coincide con el WB productor. Segunda: JUMP actualiza el contador en MEM; leyendo instrucción en ese mismo ciclo, el destino entra en IF durante el MEM del salto, con dos ciclos de penalización en vez de tres. Tercera: IF, ID, MEM y WB son exclusivas de una sola instrucción por ciclo.

## Riesgos estructurales, de datos y de control

Los riesgos frenan el cauce cuando faltan recursos o hay dependencias. Son de tres tipos: estructurales, de datos y de control.

Los riesgos estructurales surgen al disputar el mismo hardware. Una memoria única haría chocar IF con MEM, resuelto separando cachés de instrucciones y datos. Otro conflicto ocurre con unidades funcionales multiciclo en EX, como multiplicar en dos o tres ciclos: con una unidad aritmética, otra operación aritmética espera en ID; con dos unidades aritméticas, pueden solaparse dos EX aritméticas. La unidad de direccionamiento para LD y SD es independiente y siempre convive con la aritmética. Además, recuerda esta trampa clásica: MEM y WB tienen puerto único, así que si una instrucción rápida alcanza a una multiplicación lenta, debe detenerse un ciclo antes de entrar en MEM.

En riesgos de datos, si i precede a j, hay riesgo RAW cuando j lee un registro antes de que i lo escriba. En la ASG en orden es el único riesgo de datos posible porque ID precede siempre a WB. Los riesgos WAR y WAW solo aparecen en ejecución desordenada, y RAR nunca es riesgo. También existen dependencias en memoria entre SD y LD a la misma dirección.

Frente al riesgo RAW hay tres técnicas. El compilador puede reorganizar código o meter dos NOPs con doble acceso al banco. El interbloqueo hardware detiene a la consumidora en IF hasta el WB de la productora, frenando fuera de IF a las posteriores. Y el adelantamiento o bypass tiende caminos desde la salida de EX y MEM hacia la entrada de la ALU eliminando esperas entre operaciones aritméticas seguidas. Pero apunta este límite: un LD seguido de una instrucción dependiente sigue sufriendo un ciclo obligatorio de parada porque el dato sale al terminar MEM.

Los riesgos de control provienen de saltos. La instrucción siguiente entra especulativamente en IF y se anula si el salto es efectivo, perdiendo tres ciclos en el libro o dos con la regla de examen. Las cuatro soluciones estáticas son: insertar tres NOPs; salto retardado rellenando tres huecos con instrucciones útiles; predecir como no efectivo sin alterar el estado permanente, cero ciclos si acierta y tres si falla; o llevar comparador y sumador a ID para bajar la penalización a un ciclo.

## Planificación dinámica con el algoritmo de Tomasulo

En planificación estática, un bloqueo RAW detiene todo detrás aunque sea independiente. La planificación dinámica divide ID en decodificación, comprobando si hay estación de reserva libre, y emisión o instruction issue, esperando operandos sin bloquear al resto y ejecutando fuera de orden.

El algoritmo de Tomasulo para la unidad flotante del IBM trescientos sesenta modelo noventa y uno modificado usa una cola FLOS que envía hasta dos instrucciones por ciclo en orden hacia las estaciones de reserva: tres para suma, cero uno a cero tres, y dos para multiplicación y división, cero cuatro y cero cinco, más seis buffers de carga y tres de almacenamiento. Cada estación guarda operandos listos con etiqueta cero cero, o la etiqueta de quien los producirá. Cada registro flotante guarda su bit de ocupado y la etiqueta de la última estación que escribirá en él.

Al terminar una operación, normalmente en dos ciclos para suma y tres o cuatro para multiplicación, en su último ciclo difunde etiqueta y dato por el Bus Común de Datos, CDB. Estaciones, registros y buffers de almacenamiento escuchan mediante snooping y capturan el dato si coincide su etiqueta, permitiendo arrancar al ciclo siguiente, o en el mismo ciclo de entrada si ya estaba todo listo.

Tomasulo elimina riesgos WAR y WAW mediante renombramiento implícito con etiquetas. Si la instrucción uno promete efe cuatro con etiqueta cero uno, la dos lee ese efe cuatro y la tres va a sobrescribirlo con cero dos, la dos guarda la etiqueta cero uno y el registro apunta a cero dos. Cuando uno difunde cero uno por el CDB, la dos lo recoge y efe cuatro lo ignora, protegiendo tanto lecturas antiguas como el orden final.

## Estrategia paso a paso y trampas del Problema 1

Para resolver el Problema uno en veinticinco minutos, anota primero junto a cada instrucción qué lee en ID, qué escribe en WB y qué unidad usa en EX. Cuidado con las trampas repetidas en los exámenes. Primera: en SD cuatro sobre erre ocho, coma, erre cinco, se leen ambos registros en ID y no se escribe ninguno en WB. Segunda, repetida en cinco convocatorias: un LD escribiendo erre k justo antes de JUMP erre k provoca RAW, deteniendo el salto en IF hasta el WB de la carga; luego el JUMP hace ID, EX y actualiza el contador en MEM, arrancando allí el IF del destino mientras la instrucción secuencial posterior se anula tras IF.

Sigue cinco reglas mecánicas. IF empieza tras el IF anterior o cuando la anterior entra en ID si estuvo parada. ID empieza tras su IF, tras el ID previo y no antes del WB de cualquier productora dependiente. EX empieza tras ID si hay unidad libre de su tipo. MEM empieza tras EX y tras el MEM previo. WB empieza tras MEM y tras el WB previo.

En el examen real de junio de dos mil veinticinco, primera sesión, tenemos una multiplicación que escribe erre cinco, un SD que lee erre ocho y erre cinco, una suma que escribe erre dos, dos cargas LD encadenadas produciendo erre siete, un JUMP erre siete que anula la siguiente instrucción y salta a una multiplicación y suma finales. En el apartado a, con EX de un ciclo, la multiplicación acaba en cinco, el SD entra en ID en cinco, la suma escribe en nueve, las cargas terminan en doce y quince, y el salto actualiza el contador en diecisiete, cerrando el destino en veintidós ciclos.

En el apartado b salta la tercera trampa: tanto suma como multiplicación tardan dos ciclos en EX, con dos unidades aritméticas y una de direccionamiento. La multiplicación inicial escribe en seis, la suma en once, y el JUMP actualiza el contador en diecinueve. Al final, las dos instrucciones destino multiplicación y suma solapan su EX en el ciclo veintidós gracias a las dos unidades aritméticas sin chocar en MEM, acabando en veinticinco ciclos. Anota estas reglas a lápiz en la página veintisiete del libro junto a la figura uno punto trece.

## Resumen flash

Quédate con cuatro ideas clave. Primera, RISC usa instrucciones simples, regulares y cableadas para acortar el ciclo y multiplicar la productividad segmentando, sin reducir la latencia individual. Segunda, en la ASG, el doble acceso al banco iguala ID consumidor con WB productor, JUMP actualiza el contador en MEM permitiendo leer el destino en ese ciclo, y las etapas IF, ID, MEM y WB son exclusivas. Tercera, en la ASG en orden solo hay riesgos RAW, reducidos con bypass salvo una parada obligatoria tras LD. Cuarta, Tomasulo logra ejecución fuera de orden y elimina WAR y WAW mediante estaciones de reserva, CDB y renombramiento por etiquetas.

## Mini-quiz de repaso

Cerramos con cuatro preguntas habladas para fijar el tema.

Primera pregunta. En SD cuatro sobre erre ocho, coma, erre cinco, ¿qué registros se leen en ID y cuál se escribe en WB? Tómate unos segundos... ... Exacto, en ID se leen ambos, erre ocho y erre cinco, y en WB no se escribe ninguno.

Segunda pregunta. Con bypass completo en la ASG, ¿cuántos ciclos se detiene una suma tras otra suma dependiente, y cuántos tras un LD dependiente? Piénsalo un momento... ... Muy bien, cero ciclos entre sumas, pero un ciclo obligatorio tras el LD porque el dato llega al final de MEM.

Tercera pregunta. Por la ley de Amdahl, si un veinte por ciento del tiempo original no puede mejorarse, ¿cuál es el speedup máximo teórico con mejora infinita en el resto? Calcula... ... Correcto, uno entre cero con dos, igual a cinco.

Cuarta pregunta. ¿Cómo elimina Tomasulo los riesgos WAR y WAW? Tómate un instante... ... Eso es, mediante renombramiento implícito con etiquetas de estaciones de reserva difundidas por el CDB.

Ya tienes el Tema uno dominado para asegurar esos tres o cuatro puntos. Haz hoy el cronograma de junio de dos mil veinticinco en papel y comprueba esos veintidós y veinticinco ciclos. Nos vemos en el siguiente episodio con el Tema dos. Mucho ánimo y a por todas.
