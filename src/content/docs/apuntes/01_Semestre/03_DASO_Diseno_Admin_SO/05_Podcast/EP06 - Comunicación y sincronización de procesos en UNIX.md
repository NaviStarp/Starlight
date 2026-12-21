---
title: EP06 - Comunicación y sincronización de procesos en UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 6. Comunicación y sincronización de procesos en UNIX

Hola y bienvenido al sexto episodio de Diseño y Administración de Sistemas Operativos. Ya conoces cómo nacen, mueren y compiten por la CPU los procesos en UNIX, pero un sistema operativo real no funciona con procesos aislados. En cuanto encadenas órdenes en la consola, sirves peticiones en red o depuras un programa, los procesos necesitan hablar entre ellos y coordinarse sin pisarse.

Este Tema 6 es un filón para el examen de la UNED. En casi todas las convocatorias aparecen preguntas sobre tuberías, semáforos del System V, colas de mensajes o sobre por qué las defensas clásicas de un núcleo monoprocesador fallan en multiprocesador. Todo el tema gira en torno a cinco objetivos: transferir datos desde un byte hasta megabytes, compartir datos con modificaciones visibles, notificar eventos de forma síncrona o asíncrona, compartir recursos con acceso exclusivo y controlar procesos, como hace un depurador.

## Mapa del episodio

Recorreremos el tema en cuatro bloques claros. Primero veremos los mecanismos universales clásicos: señales y tuberías, tanto sin nombre como ficheros FIFO. Segundo, entraremos en el modelo colectivo del System V con sus llaves, tablas del núcleo, permisos y conjuntos de semáforos. Tercero, completaremos System V con colas de mensajes y memoria compartida, repasando sus trampas de examen. Cuarto, abordaremos el seguimiento con ptrace y la sincronización interna del núcleo, comparando monoprocesador y multiprocesador. Terminaremos con un resumen flash y un mini quiz de repaso activo.

## Servicios IPC universales: señales y tuberías

Las primeras versiones de UNIX traían tres mecanismos universales de comunicación entre procesos: señales, tuberías y ptrace, que veremos en el cuarto bloque.

Empecemos por las señales. Son notificaciones de eventos asíncronos pensadas originalmente para tratar errores. Un UNIX moderno reconoce treinta y dos señales distintas, cuarenta y cinco en Solaris, casi todas con significado fijo salvo dos libres para el programador: sig user uno y sig user dos. Se envían entre procesos con la llamada kill o las genera el propio núcleo. Como mecanismo IPC general tienen tres limitaciones claras que suelen caer en autoevaluación: resultan costosas porque el emisor hace una llamada al sistema y el núcleo debe interrumpir al receptor, manipular su pila de usuario para invocar el manejador y restaurar luego la ejecución; tienen un ancho de banda mínimo de treinta y dos tipos; y apenas transportan información más allá del propio aviso.

Para mover datos nacieron las tuberías. Piensa en una cinta transportadora unidireccional: por un extremo se escriben bytes sin estructura y por el otro se leen, borrándose al ser leídos. En cada instante solo un proceso usa la tubería y el núcleo aplica control de flujo automático: leer de una tubería vacía bloquea al lector, y escribir en una llena bloquea al emisor. En las tuberías sin nombre, creadas con pipe sobre un vector de dos enteros, regla de oro: el índice cero es lectura y el índice uno es escritura. Devuelve cero si acierta o menos uno si falla, y solo pueden usarla el creador y sus descendientes tras fork.

Recuerda sus tres limitaciones de diseño: no sirven para difundir a varios receptores a la vez porque al leer se borran; con varios lectores o escritores nadie puede dirigir los datos a un receptor concreto ni identificar qué emisor escribió; y no conservan fronteras entre mensajes, ya que varios mensajes escritos juntos se leen como un flujo continuo. Además, cada UNIX las implementó a su manera: System V release dos en el sistema de ficheros con un nodo i; BSD mediante conectores o sockets sin acceso a disco; y System V release cuatro como tuberías bidireccionales basadas en streams.

Si necesitas comunicar procesos sin parentesco familiar, usas tuberías con nombre o ficheros FIFO. Se crean en C con mknod combinando s ififo y permisos recortados por umask, o desde consola con mkfifo. Frente a pipe, tienen nombre en el sistema de archivos, conectan procesos sin parentesco y persisten en disco hasta borrarse con unlink. Sus desventajas: hay que borrarlas manualmente, son menos seguras por accesibilidad, son más difíciles de configurar y consumen más recursos; además, con múltiples escritores o lectores tampoco garantizan ordenación.

Fíjate en la semántica de lectura y escritura. La constante pipe buf vale cinco mil ciento veinte bytes por defecto; escrituras mayores en una sola llamada no garantizan atomicidad. Al leer con read, si pides más bytes de los disponibles devuelve los que haya; solo bloquea si está vacía, salvo modo no bloqueante con o ndelay, que en POSIX y System V release cuatro se pasa al abrir con open. Por contadores del núcleo, si cierra el último emisor, despierta receptores y al vaciarse read devuelve cero indicando fin de fichero; si cierra el último receptor, envía sigpipe a emisores bloqueados y las siguientes escrituras fallan con epipe.

## El modelo System V: llaves, permisos y semáforos

System V introdujo tres mecanismos colectivos más potentes: semáforos, colas de mensajes y memoria compartida. Todos comparten la misma arquitectura en tres niveles: el mecanismo, que es la tabla del núcleo; el recurso, que es una fila concreta indexada por I sub T; y la instancia, identificada por un número global del sistema N sub IPC que comparten los procesos usuarios de ese recurso.

Cada fila incluye la estructura ipc perm con el propietario y grupo actuales, el creador y su grupo, los permisos, la llave numérica y un número de secuencia llamado seq. Este contador evita que un proceso acceda por error a una entrada reciclada con un descriptor viejo, porque al cerrar se incrementa seq. El descriptor global N sub IPC se calcula multiplicando seq por el tamaño de la tabla y sumando el índice I sub T. Así, el núcleo localiza la fila al instante tomando el resto de dividir N sub IPC entre el tamaño de la tabla.

Para encontrarse, dos procesos independientes generan una llave numérica de treinta y dos bits con ftok pasándole una ruta y una letra. Ojo al detalle de examen: el fichero de esa ruta debe existir previamente, porque ftok combina la letra, el número de nodo i y el número de dispositivo, devolviendo menos uno si falla. Con la llave se invocan las llamadas get: semget, msgget y shmget. Si pasas ipc creat, crea el recurso si no existe; si añades ipc excl, falla si ya existía; y si usas la llave especial ipc private, creas un recurso privado solo accesible por el creador y sus hijos. Para consultar, cambiar permisos o eliminar existen las llamadas ctl con ipc stat, ipc set e ipc rmid. Recuerda que los recursos System V persisten en el núcleo tras morir los procesos hasta borrarse con ipc rmid o desde consola con ipcrm tras consultarlos con ipcs.

Vamos con los semáforos del System V. En UNIX un recurso no es un semáforo suelto, sino un conjunto o array de semáforos. La tabla guarda una estructura semid ds que apunta al array de estructuras sem, donde cada semáforo almacena su valor actual semval, el último proceso que actuó y los contadores de procesos esperando incremento o esperando cero.

Con semget creas u obtienes un conjunto indicando cuántos semáforos quieres. Las operaciones se hacen con semop, que ejecuta de forma atómica un array de operaciones descritas por índice del semáforo, operación entera y banderas. Si la operación es positiva, se suma a semval y despierta a quienes esperaban incremento. Si es cero, bloquea hasta que semval valga cero. Y aquí va una trampa clásica de examen: si la operación es negativa, el proceso bloquea hasta que semval sea mayor o igual que el valor absoluto de la operación, y entonces lo resta. A diferencia de la primitiva P clásica de Dijkstra, en UNIX semval nunca pasa a ser negativo mientras el proceso espera.

Entre las banderas de semop destacan ipc nowait, que devuelve menos uno en vez de bloquear, y sem undo, con la que el núcleo registra las operaciones del proceso para deshacerlas automáticamente si termina de golpe y evitar interbloqueos. Con semctl puedes leer o fijar valores, consultar contadores o destruir el conjunto con ipc rmid, despertando a los procesos dormidos con el error eidrm.

## Colas de mensajes y memoria compartida en System V

El segundo mecanismo del System V son las colas de mensajes, que funcionan como un buzón gestionado por el núcleo con mensajes discretos e indivisibles. Cada mensaje tiene dos partes: un tipo, que debe ser un entero positivo, y el texto o cuerpo en bytes sin interpretar. Internamente el núcleo mantiene tres estructuras: la tabla de colas, una lista enlazada de cabeceras con tipo, tamaño y puntero, y un área de datos en el núcleo con los textos.

Tras crear u obtener la cola con msgget, envías mensajes con msgsnd. Apunta esta trampa estrella de examen: el parámetro de tamaño indica exclusivamente la longitud del texto, sin incluir el campo tipo. En msgsnd, el núcleo verifica permiso de escritura, límites de longitud y tipo positivo; luego comprueba si se supera el límite de bytes de la cola (durmiendo si está llena, o devolviendo menos uno y error eagain si lleva ipc nowait). Solo cuando hay espacio reserva memoria en su área de datos, copia el mensaje desde usuario, enlaza la cabecera al final, actualiza estadísticas y despierta lectores.

Para recibir usas msgrcv indicando msgtipo con tres modos. Si vale cero, extrae el mensaje más antiguo. Si es positivo, extrae el primero de ese tipo exacto. Si es negativo, extrae el primero cuyo tipo sea menor o igual que el valor absoluto de msgtipo y además sea el menor existente en la cola; por ejemplo, con tipos tres, uno y dos, pedir menos dos devuelve el uno. Si no hay mensaje válido, bloquea salvo ipc nowait, dando error enomsg; y si supera tu buffer receptor, falla salvo msg noerror, que trunca el texto. Devuelve los bytes de texto recibidos sin contar el tipo. Su gran pega es la doble copia en memoria entre usuario y núcleo, siendo lentas para grandes volúmenes y sin difusión; por eso en UNIX modernos se prefieren los streams.

El tercer mecanismo, la memoria compartida, es el IPC más rápido al evitar copias en el núcleo. Varios procesos mapean las mismas páginas físicas de RAM en sus espacios virtuales y acceden con punteros de C sin llamadas al sistema. Como no aporta sincronización implícita, conviene combinarla con semáforos para evitar carreras.

Su ciclo usa cuatro llamadas. Con shmget creas o buscas el segmento; el núcleo asigna una región con allocreg y activa los bits de memoria compartida y de persistencia para conservar los datos aunque nadie esté enlazado. Con shmat enlazas la región a tu espacio virtual; pasar dirección cero deja elegir al núcleo, shm rnd redondea a shmlba y shm rdonly la monta solo para lectura. Con shmdt la desligas. Con shmctl consultas, borras con ipc rmid cuando todos se desliguen, o fijas páginas en RAM con shm lock y shm unlock, solo para superusuario; en el libro aparece con errata tipográfica como shm unlok sin la c.

## Depuración con ptrace y sincronización en el núcleo

Cerramos los mecanismos universales con ptrace, pensado para depuradores. Permite a un padre controlar a su hijo directo para leer o escribir en su memoria, área U o registros, interceptar señales mientras el hijo queda suspendido, fijar puntos de ruptura, avanzar paso a paso o terminarlo. Pero tiene tres limitaciones claras de examen: solo controla a su hijo directo y nunca a nietos; es lentísimo por requerir varios cambios de contexto por cada palabra transferida; y no puede seguir a un proceso ya en ejecución, ya que el hijo debe invocar ptrace antes para dejarse depurar. System V release cuatro y Solaris trajeron depuración mucho más eficiente.

Miremos ahora cómo se sincroniza el propio núcleo al manipular sus tablas. En UNIX clásico monoprocesador se usaban tres defensas. Primero, núcleo no expropiable: un proceso en modo núcleo no pierde la CPU al expirar su cuanto hasta volver a modo usuario o dormir. Segundo, bloqueo de interrupciones: antes de tocar estructuras compartidas con un manejador, como la cola de buffers de disco, eleva el nivel de prioridad de interrupción npi y luego lo restaura. Tercero, indicadores bloqueado y deseado para mantener exclusión mutua al dormir esperando disco: si está ocupado activa deseado y duerme, y al liberarse despierta a los dormidos.

¿Dónde falla todo esto? En sistemas multiprocesador. Allí varias CPUs ejecutan código del núcleo al mismo tiempo en paralelo, así que la no expropiabilidad en una CPU no protege frente a otra CPU. Por eso el núcleo moderno usa tres primitivas válidas tanto en monoprocesador como en multiprocesador.

Primero, los semáforos del núcleo, atómicos en paralelo, que se inicializan a uno para exclusión mutua, a cero para espera de evento y a ene para recursos con ene instancias. Tienen tres pegas: requieren primitivas más bajas para protegerse a sí mismos, son lentos para retenciones breves por los cambios de contexto, y ocultan si el proceso llegó a dormir; en funciones como getblk de la caché de buffers, al despertar tras dormir en el semáforo el buffer pudo haber cambiado de bloque.

Segundo, los cerrojos con bucle de espera o spin locks, que son variables escalares de cero libre o uno cerrado operadas con la instrucción atómica hardware test and set de comprobar y configurar. Sin disputa cuestan una sola instrucción cerrar y otra abrir, siendo ideales para operaciones relámpago en listas enlazadas y para implementar la atomicidad de los semáforos. Regla de oro de examen: mantenlos cerrados instantes mínimos, bloquea interrupciones antes y jamás duermas ni cedas la CPU mientras retienes un cerrojo, o provocarás bucles infinitos en monoprocesador.

Tercero, las variables de condición, asociadas a un predicado lógico sobre un dato compartido. Su operación wait recibe un cerrojo cerrado y atómicamente bloquea al proceso y abre el cerrojo, volviendo a cerrarlo antes de retornar al despertar, evitando así perder notificaciones entre comprobar la condición y dormir.

## Resumen flash

Quedémonos con cuatro ideas clave. Primera: las señales avisan eventos con treinta y dos tipos pero son costosas y pobres en datos, mientras las tuberías mueven un flujo sin fronteras atómico hasta cinco mil ciento veinte bytes, usando ficheros FIFO persistentes si no hay parentesco. Segunda: los recursos System V persisten hasta borrarse con ipc rmid o ipcrm, indexan por el resto del identificador entre el tamaño de tabla y usan ftok sobre un fichero existente. Tercera: los semáforos System V operan por conjuntos y semval nunca es negativo; las colas de mensajes hacen doble copia y excluyen el campo tipo en el tamaño; y la memoria compartida evita copias siendo la más rápida. Cuarta: en multiprocesador no bastan núcleo no expropiable, subida del npi ni bloqueado y deseado; hacen falta semáforos del núcleo, variables de condición y cerrojos spin lock sin ceder jamás la CPU.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar lo aprendido. Piénsalas unos segundos antes de escuchar la respuesta.

Primera pregunta. En una cola de mensajes hay mensajes de tipos cuatro, dos y tres. Si llamas a msgrcv pidiendo tamaño máximo treinta y dos bytes y msgtipo menos tres, ¿qué mensaje sale y qué incluye ese tamaño de treinta y dos bytes? Tómate unos segundos para pensarlo. ... ... Exacto. Con msgtipo negativo busca el menor tipo existente que sea menor o igual que tres, así que extrae el de tipo dos. Y esos treinta y dos bytes miden solo el texto, sin contar el campo del tipo.

Segunda pregunta. Un semáforo del System V vale uno y dos procesos ejecutan seguidos una operación menos uno. ¿Pasa el campo semval a valer menos uno como en Dijkstra? Tómate unos segundos para pensarlo. ... ... Muy bien. No pasa a negativo: el primero lo deja en cero y el segundo queda bloqueado esperando a que semval sea mayor o igual que uno, manteniéndose el contador en cero.

Tercera pregunta. Se cierra el último descriptor de lectura de una tubería mientras otro proceso intenta escribir en ella. ¿Qué ocurre exactamente? Tómate unos segundos para pensarlo. ... ... Correcto. El núcleo envía la señal sigpipe a los emisores bloqueados y las siguientes escrituras fallan con error epipe. Si cerrase el último escritor, entonces read devolvería cero indicando fin de fichero al vaciarse.

Cuarta pregunta. ¿Por qué no basta el núcleo no expropiable en multiprocesador y cuál es la regla sagrada de un spin lock? Tómate unos segundos para pensarlo. ... ... Perfecto. Porque varias CPUs ejecutan código del núcleo a la vez y pueden colisionar sobre las mismas tablas. Y con un spin lock jamás debes dormir ni ceder la CPU mientras lo retienes, o dejarás el sistema colgado en un bucle infinito.

Enhorabuena por llegar hasta el final del Episodio 6. Ya dominas la comunicación y sincronización en UNIX y sus trampas más habituales. Repasa estas ideas antes de seguir con el Episodio 7 sobre gestión de memoria. Mucho ánimo con el estudio y hasta la próxima.
