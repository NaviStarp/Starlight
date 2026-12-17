---
title: EP05 - Planificación de procesos en UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 5. Planificación de procesos en UNIX

Hola y bienvenido al quinto episodio de Diseño y Administración de Sistemas Operativos. Hoy respondemos a una pregunta clave del núcleo: cuando decenas de procesos compiten por la CPU, ¿cómo decide UNIX quién se ejecuta en cada instante?

Este Tema 5 es oro para el examen de la UNED, pero esconde trampas clásicas: las escalas de prioridad invertidas entre UNIX tradicional y System V Release 4, el alcance real del cuanto, los callouts diferidos, las fórmulas de prioridad y el núcleo expropiable de Solaris dos punto equis. Vamos a desarmarlo todo para que no falles ni una.

## Mapa del episodio

Veremos primero las bases de la planificación, el reloj hardware, los callouts, las alarmas y las llamadas de tiempo. Luego analizaremos el planificador tradicional de BSD cuatro punto tres y System V Release 3 con sus fórmulas y sus treinta y dos colas. En el tercer bloque saltaremos al modelo modular por clases de System V Release 4 y sus puntos de expropiación. Terminaremos con Solaris dos punto equis, un resumen flash y un mini-quiz hablado.

## El reloj del sistema, los callouts y el control del tiempo

Imagina la CPU como una consulta muy solicitada. Como UNIX es un sistema de tiempo compartido, cede la CPU a cada proceso durante un cuanto antes de cambiar a otro, creando la ilusión de concurrencia. El planificador toma esa decisión.

Distinguimos tres tipos de aplicaciones. Las interactivas, como editores o intérpretes de comandos, esperan entradas de teclado o ratón y exigen respuesta rápida. Las batch, como compiladores o cálculo científico en segundo plano, buscan alta productividad; ojo a cómo se mide su eficiencia según el libro: es la diferencia entre lo que tardan junto a otras tareas y lo que tardarían en solitario. Y las de tiempo real, como control físico o procesamiento de vídeo, requieren planificación predecible con límites garantizados de respuesta.

En todo planificador se separan política e implementación. La política son las reglas para elegir proceso y momento de cambio, buscando cinco objetivos en conflicto: respuesta rápida en interactivas, alta productividad en batch, límites garantizados en tiempo real, evitar el abandono de procesos y asegurar la ejecución de las funciones del núcleo como paginación e interrupciones. La implementación son las estructuras y algoritmos que la materializan con mínima sobrecarga.

Un reloj hardware interrumpe periódicamente cada tic de reloj, típicamente diez milisegundos, cien hercios, rearmándose solo o por software. Como tiene un nivel de prioridad de interrupción, n p i, altísimo, superado solo por errores de máquina, su rutina realiza rápidamente siete tareas: rearmar el reloj, actualizar estadísticas de CPU del proceso actual, enviar SIGXCPU si excede su cuota, ajustar el reloj de hora del día, comprobar callouts, despertar procesos del sistema como el intercambiador o el ladrón de páginas, y comprobar alarmas.

Ojo a la trampa de los callouts, mecanismos internos del núcleo sin control de usuario para invocar funciones tras ciertos tics en red, memoria o dispositivos. La rutina del reloj nunca los ejecuta directamente: solo comprueba si vence alguno y activa un indicador para que el manipulador se ejecute al volver al n p i base, atendidas las interrupciones pendientes. En BSD cuatro punto tres la lista se ordena por tiempo de disparo usando tiempos diferenciales: cada nodo guarda la diferencia respecto al anterior, por ejemplo dos, uno, cuatro y cero para disparos en dos, tres, siete y siete tics, de modo que cada tic basta decrementar la cabeza y lanzar al llegar a cero. La alternativa guarda tiempos absolutos de finalización.

Las alarmas permiten a un proceso pedir una señal tras un tiempo: tiempo real cuenta en reloj calendario y envía SIGALRM; tiempo virtual descuenta solo en modo usuario y envía SIGVTALRM; y de perfil descuenta en usuario y supervisor y envía SIGPROF. System V usa alarm para tiempo real y BSD usa setitimer en microsegundos convertidos a tics. Trampa clásica entre resolución y precisión: la alarma de tiempo real sufre retardo de planificación y solo es precisa en procesos prioritarios; las virtual y de perfil no sufren ese retardo, pero cargan el tic completo al proceso activo, resultando precisas en intervalos largos e imprecisas en cortos.

Para gestionar la fecha están stime, solo superusuario, que fija segundos desde el uno de enero de mil novecientos setenta GMT; time, que los lee en segundos, o gettimeofday para mayor precisión; y times, que rellena la estructura t m s en tics con tiempo en usuario, tiempo en núcleo y sus sumas para hijos esperados con wait. Recuerda que sysconf da los tics por segundo, que times no cuenta tiempo dormido ni cambios de contexto de procesos del sistema, y que devuelve los tics reales desde un instante pasado fijo o menos uno si falla.

## El planificador tradicional de BSD cuatro tres y System V Release 3

El planificador tradicional de BSD cuatro punto tres y System V Release 3 aplica round robin con colas multinivel con realimentación, eligiendo siempre al proceso listo en memoria principal o expropiado con mayor prioridad. Si despierta uno más prioritario, expropia al actual aunque no agote su cuanto, pero recuerda la regla de oro: el núcleo es estrictamente no expropiable. En modo núcleo nadie le quita la CPU por la fuerza; solo la cede al dormir o al volver a modo usuario.

La escala tradicional es la trampa número uno: va de cero a ciento veintisiete, pero a menor número, mayor prioridad. De cero a cuarenta y nueve son prioridades de dormir del núcleo, como veinte para disco o veintiocho para terminal, y de cincuenta a ciento veintisiete corresponden a modo usuario.

En la tabla de procesos destacan cuatro campos: p pri es la prioridad de planificación actual; en modo usuario iguala a p usr pri, pero al despertar de dormir en una llamada al sistema toma temporalmente la prioridad del evento entre cero y cuarenta y nueve para terminarla y liberar recursos antes que los procesos de usuario. Luego está p cpu, uso reciente de CPU en tics hasta ciento veintisiete, y p nice, amabilidad entre cero y treinta y nueve, veinte por defecto, donde subirlo reduce la prioridad. La llamada nice suma un incremento propio entre menos veinte y diecinueve; valores negativos solo los permite el superusuario y ante error devuelve menos uno, aunque en el apartado cinco cuatro uno del libro aparezca un uno por errata tipográfica.

Cada segundo, schedcpu reduce p cpu multiplicándolo por decay y recalcula p usr pri como cincuenta, PUSER, más la división entera de p cpu entre cuatro, más el doble de p nice. En System V Release 3, decay es un medio fijo, generando un promedio exponencial simple cuyo defecto es elevar las prioridades cuando sube mucho la carga. BSD cuatro punto tres usa decay igual a dos veces la carga media dividido entre dos veces la carga media más uno; con carga alta queda cerca de uno, penalizando más a procesos intensivos en CPU frente a los limitados por entrada y salida, que mantienen baja su p cpu y responden rápido.

Para implementarlo usa el array q s de treinta y dos colas doblemente enlazadas, cuatro prioridades por cola, de cero a tres hasta ciento veinticuatro a ciento veintisiete, junto al mapa de bits whichqs; swtch busca el primer bit activo y extrae su cabeza.

Atención a la trampa del cuanto: en BSD cuatro punto tres dura cien milisegundos, diez tics, gestionado por el callout roundrobin, pero solo alterna procesos de la misma cola. Si el resto está en colas menos prioritarias, el actual sigue aunque expire su cuanto. Si despierta uno más prioritario, activa runrun para expropiar al volver a usuario. El reloj recalcula al actual cada cuatro tics y cada segundo schedcpu reubica a todos. En el ejemplo cinco punto cinco, tres procesos en prioridad noventa arrancan en ochenta y ocho a noventa y uno; A corre cien milisegundos empeorando hasta noventa y dos, luego rotan B y C, y al segundo llegan con cuarenta, treinta y treinta tics; tras decay un medio pasan a veinte, quince y quince tics, quedando en noventa y cinco, noventa y tres y noventa y tres dentro de la cola noventa y dos a noventa y cinco con B primero.

Sus cuatro limitaciones son mala escalabilidad al recorrer todo cada segundo, falta de garantías de CPU, control pobre con nice e inversión de prioridades por núcleo no expropiable.

## La revolución modular del planificador de System V Release 4

System V Release 4 rediseñó el planificador con seis objetivos: soportar aplicaciones diversas incluyendo tiempo real, separar política e implementación, dar más control a las aplicaciones, definir una interfaz limpia con el núcleo, añadir clases modularmente e incluso de forma dinámica, y acotar el retardo de distribución.

Introduce la abstracción orientada a objetos de clase de planificación, con tiempo compartido, TS, y tiempo real, RT, además de prioridades del sistema. En la capa independiente reside el giro de escala clave del examen: hay ciento sesenta prioridades globales de cero a ciento cincuenta y nueve, donde mayor número implica mayor prioridad. De cero a cincuenta y nueve es tiempo compartido, de sesenta a noventa y nueve sistema, y de cien a ciento cincuenta y nueve tiempo real. Usa ciento sesenta colas en dispq y el mapa dqactmap, con setfrontdq al principio si hubo expropiación previa al fin de cuanto, setbackdq al final para nuevos listos, y dispdeq para retirar.

Para acotar el retardo de distribución sin hacer el núcleo totalmente expropiable, define puntos de expropiación en sitios estables antes de cómputos largos, como búsqueda de rutas, open antes de crear un fichero inexistente o al liberar páginas. La macro PREEMPT comprueba kprunrun, activo si hay un proceso de tiempo real listo, llamando a preempt, la función de clase, swtch y pswtch, que limpia runrun y kprunrun, selecciona el más prioritario, fija estado S ON PROC y actualiza área U y mapas.

En la capa dependiente, cada clase implementa el vector classfuncs en la tabla global de clases. La tabla de procesos guarda su índice de clase, puntero a funciones y estructura privada. Los hijos heredan la clase y priocntl permite cambiarla. El reloj delega cada tic en CL TICK, con cuanto desde un tic hasta infinito.

La clase de tiempo compartido, de cero a cincuenta y nueve, es conducida por eventos en orden de uno: penaliza al agotar cuanto y premia al bloquearse o esperar demasiado. Paradoja de examen: a menor prioridad corresponde mayor cuanto por defecto, compensando que se ejecutan menos veces. Usa ts proc y la tabla de parámetros de distribución para fijar el cuanto y las nuevas prioridades al expirar, despertar o superar el tiempo máximo de espera.

La clase de tiempo real, de cien a ciento cincuenta y nueve, solo para superusuario vía priocntl, tiene prioridad y cuanto fijos. Distingue retardo de distribución, desde listo hasta arranque si es el más prioritario, y tiempo de respuesta, sumando interrupción, retardo de distribución y código del proceso. Añadir una clase requiere cuatro pasos: implementar classfuncs, dar función de inicialización, registrarla en el directorio master punto d y reconstruir el núcleo. Sus pegas son perjudicar interactivos con alta CPU que apenas bloquean, restringir priocntl al superusuario y la difícil sintonización manual de tablas.

## Solaris dos punto x: núcleo expropiable, multiprocesadores y tiempo real

Solaris dos punto equis extiende SVR4 a multihebra y multiprocesadores simétricos, SMP, logrando retardos mínimos con cuatro pilares: núcleo completamente expropiable protegido con cerrojos y semáforos sin apenas elevar n p i; interrupciones como hebras del núcleo capaces de sincronizarse y bloquearse; cola única global para todos los procesadores con interrupciones cruzadas; y estructura por procesador con hebra actual, última elegida, hebra de ocio, indicadores TS y RT y nivel entrante.

Resuelve dos problemas clave de tiempo real. Contra la planificación oculta, donde los callouts a n p i bajo superaban a procesos de tiempo real, ejecuta una hebra de callout en la máxima prioridad del sistema, dentro de sesenta a noventa y nueve, por debajo de todo tiempo real. Contra la inversión de prioridad, cuando una hebra baja retiene un recurso que espera una alta, aplica el traspaso de prioridad, prestando temporalmente la prioridad alta a la dueña del recurso para liberarlo cuanto antes a lo largo de la cadena de sincronización.

## Resumen flash

Recuerda cuatro claves. Primera, en BSD cuatro punto tres y System V Release 3 las prioridades van de cero a ciento veintisiete con menor igual a mayor prioridad, núcleo no expropiable y cuanto de cien milisegundos solo dentro de la misma cola. Segunda, el reloj activa un indicador para los callouts sin ejecutarlos directamente, y en alarmas distingue retardo de planificación en tiempo real frente a carga de tic entero en virtual y de perfil. Tercera, System V Release 4 invierte la escala de cero a ciento cincuenta y nueve con mayor igual a mayor prioridad, separa clases modulares, usa eventos en tiempo compartido y define puntos de expropiación. Cuarta, Solaris dos punto equis aporta núcleo totalmente expropiable, interrupciones como hebras, cola única SMP, hebra de callout y traspaso de prioridad.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas. Te dejo unos segundos tras cada una antes de dar la solución.

Primera pregunta. En BSD cuatro punto tres, un proceso en la cola noventa agota su cuanto de cien milisegundos y salta roundrobin; todos los demás preparados están en colas ciento cuatro a ciento veinte. ¿Pierde la CPU? Tómate unos segundos... ... No, sigue ejecutándose, porque roundrobin solo alterna procesos de la misma cola y no hay ninguno más prioritario.

Segunda pregunta. En System V Release 4 compiten un proceso del sistema con prioridad ochenta y otro de tiempo real con prioridad ciento diez. ¿Quién gana y qué regla sigue la escala? Piénsalo un momento... ... Gana el de tiempo real con ciento diez, porque en SVR4 la escala va de cero a ciento cincuenta y nueve donde mayor número significa mayor prioridad.

Tercera pregunta. ¿Por qué son imprecisas las alarmas virtual y de perfil en intervalos cortos? Date unos segundos... ... Porque la rutina del reloj carga el tic completo al proceso activo aunque usara solo una fracción, error que se compensa en intervalos largos pero pesa en cortos.

Cuarta pregunta. ¿Con qué dos técnicas resuelve Solaris dos punto equis la planificación oculta y la inversión de prioridad? Repasa los nombres... ... Resuelve la planificación oculta con una hebra de callout de prioridad del sistema, y la inversión de prioridad mediante el traspaso de prioridad a la hebra dueña del recurso.

Con esto dominas el Tema 5. Repasa las fórmulas de decay y el ejemplo cinco punto cinco, y nos escuchamos en el próximo episodio. Mucho ánimo y a por el aprobado.
