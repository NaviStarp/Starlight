---
title: EP04 - Algoritmos de control de procesos en UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 4. Algoritmos de control de procesos en UNIX

Hola, futuro ingeniero o ingeniera. Bienvenido al cuarto episodio de Diseño y Administración de Sistemas Operativos. En el episodio anterior vimos las estructuras estáticas de un proceso en UNIX. Hoy ponemos esa maquinaria en movimiento. Este tema es un pilar central del examen de la UNED, tanto en preguntas de desarrollo como en tipo test llenos de matices sobre el orden exacto de cada algoritmo del núcleo. Vamos a dominarlo juntos.

## Mapa del episodio

Recorreremos seis bloques esenciales. Empezaremos con el nacimiento de procesos mediante fork, diferenciando qué se copia y qué se comparte. Seguiremos con las señales, los tres únicos instantes en que el núcleo las comprueba y cómo se corrigieron los fallos de System V revisión dos. Luego destriparemos sleep y wakeup con su famosa trampa de prioridad umbral. Conectaremos exit y wait para entender el estado zombi. Veremos cómo exec cambia el programa conservando el identificador de proceso. Y cerraremos comparando hebras del núcleo, procesos ligeros y hebras de usuario.

## Creación de procesos y la llamada fork

En UNIX, la única forma que tiene un usuario de crear un proceso nuevo es invocando la llamada al sistema fork. La única excepción es el proceso cero, el intercambiador, creado internamente por el núcleo al arrancar. Todo lo demás cuelga de él en un árbol de padres e hijos. La llamada fork no admite parámetros y ofrece un retorno dual: devuelve el identificador del hijo al padre, devuelve cero al hijo y devuelve menos uno si hay error.

Sus seis pasos bajo política de intercambio son clave. Primero, el núcleo comprueba dos cosas: que existen recursos suficientes en memoria principal o secundaria, o para tablas de páginas bajo demanda, y que el usuario no supera el límite de procesos simultáneos, tope del que solo escapa el superusuario. Segundo, asigna entrada libre en la tabla de procesos e identificador al hijo, copia la entrada del padre heredando identificadores de usuario y grupo, fija estado creado, inicializa prioridades y actualiza la genealogía. Tercero, incrementa el contador de referencias de los nodos i de trabajo y raíz, y suma uno al contador de cada fichero abierto del padre en la tabla de archivos.

Ojo a esta trampa clásica. En el cuarto paso, el núcleo crea la parte estática del hijo duplicando regiones privadas con dupreg y enlazándolas con attachreg, y apunta el área U del hijo a su nueva entrada en la tabla de procesos. Por ello, las variables en memoria del hijo son copias independientes: si modifica una variable global, el padre no se entera. Sin embargo, para los ficheros abiertos antes de fork, ambos comparten la misma entrada en la tabla de archivos y su mismo puntero de lectura y escritura, causando condiciones de carrera si escriben sin sincronizarse, al contrario que con dos open independientes.

En el quinto paso crea la parte dinámica: reserva la pila de capas de contexto del hijo, copia la capa cero del padre, duplica la pila del núcleo y añade una capa uno con una marca en el registro cero y el contador de programa apuntando a la instrucción c dentro de fork. En el sexto paso, pasa al hijo a preparado en memoria principal. El padre devuelve el identificador del hijo a syscall; cuando el hijo sea planificado, restaurará la capa uno, saltará a la instrucción c y devolverá cero. Si el padre muere antes, init, el proceso uno, adopta al huérfano, que pasa a demonio si se desvincula del terminal.

## Señales, consistencia entre versiones y llamadas de control

Las señales notifican eventos al proceso, ya sean interrupciones asíncronas como control más c o excepciones síncronas como división por cero o acceso ilegal a memoria. Tienen dos fases: generación y tratamiento, quedando pendientes entre ambas. Evolucionaron de quince en System V a treinta y dos en BSD cuatro y System V revisión cuatro, o cuarenta y cinco en Solaris, por lo que usamos constantes simbólicas. Nacen de siete fuentes: excepciones, otros procesos mediante kill, sigsend o raise, interrupciones del terminal, control de tareas, cuotas, notificaciones de entrada y salida y alarmas. Sus cinco acciones por defecto son abortar generando volcado core, finalizar, ignorar, parar o continuar. Si asociamos un manejador propio, la señal queda capturada. Y recuerda la regla de oro: sig kill y sig stop nunca pueden capturarse, bloquearse ni ignorarse.

Solo el proceso receptor trata sus señales al ser planificado. Grábate los tres únicos momentos en que el núcleo llama a issig para comprobar señales pendientes: antes de volver a modo usuario tras una llamada o interrupción, justo antes de entrar en dormido interrumpible y justo después de despertar de ese estado. El algoritmo issig consulta el mapa de bits p sig en la tabla de procesos; al haber un solo bit por señal, el núcleo no cuenta ocurrencias repetidas. Si hay señal pendiente no bloqueada, limpia el bit y devuelve verdadero para que psig actúe. Si hay manejador en el vector u signal del área U, psig invoca a sendsig, que lee el contador de programa y puntero de pila salvados en la capa cero, crea un marco en la pila de usuario para retornar ahí tras el manejador y pone en la capa cero la dirección del manejador. Si interrumpe una llamada bloqueante, suele abortarla con longjmp devolviendo menos uno y errno igual a e intr.

System V revisión dos tenía tres fallos clásicos de examen. Primero, manejadores no persistentes: restauraba la acción por defecto antes de ejecutar el manejador, permitiendo que una segunda señal igual matara el proceso. Segundo, despertar inútil de dormidos: toda la información estaba en el área U, inaccesible si el proceso no corría, despertándolo aunque ignorase la señal. Tercero, imposibilidad de bloquear señales.

BSD cuatro punto dos y System V revisión tres y cuatro lo resolvieron con manejadores persistentes, enmascaramiento temporal y cuatro máscaras en la tabla de procesos además de u signal en el área U: p cursig para la señal actual, p sig para pendientes, p hold para bloqueadas y p ignore para ignoradas. Así, si una señal se ignora, ni se despierta al proceso. Desde usuario tenemos kill, donde positivo apunta a un identificador, cero al grupo, menos uno al mismo usuario efectivo salvo cero y uno en superusuario, y menor que menos uno a un grupo concreto; raise para uno mismo; pause que devuelve siempre menos uno con e intr; y sigprocmask en POSIX sustituyendo a sigsetmask y sigblock.

## Dormir y despertar procesos con sleep y wakeup

Para esperar un evento, el núcleo llama a sleep con una prioridad para dormir y una dirección llamada canal. Primero salva el nivel de prioridad de interrupción, el n p i, y lo eleva para bloquear interrupciones. Segundo, marca al proceso como dormido en memoria principal en la tabla de procesos, guarda prioridad y canal y lo inserta en la lista de dormidos. Tercero, compara la prioridad con el umbral p zero igual a veinticinco.

Atento a la trampa del signo: en la escala tradicional, menor número significa mayor prioridad. Por eso, prioridades mayores que el umbral, numéricamente menores o iguales a veinticinco como disco o memoria, forman el caso uno no interrumpible: hace cambio de contexto y cualquier señal queda pendiente sin despertarlo. Prioridades menores que el umbral, numéricamente mayores a veinticinco como terminal, tubería, pause o wait, entran en el caso dos interrumpible.

En este caso dos, sleep llama a issig antes del cambio de contexto. Si hay señal pendiente entra en el caso dos punto uno: saca al proceso de la lista de dormidos, restaura el nivel de prioridad de interrupción y llama a psig. Ojo: en el caso dos punto uno nunca entra formalmente en estado dormido al no haber cambio de contexto. Si no hay señales pendientes, entra en el caso dos punto dos, cambia de contexto dejando dos capas en su pila de capas de contexto y, al despertar, vuelve a llamar a issig antes de restaurar el nivel de prioridad de interrupción.

Cuando ocurre el evento, wakeup recibe el canal, eleva el nivel de prioridad de interrupción y busca en la lista de dormidos a quienes esperen ese canal. Los pasa a preparados, borra su canal y los mueve a elegibles. Si estaban en memoria secundaria despierta al intercambiador; si estaban en memoria principal y son más elegibles que el actual, activa el indicador runrun. Dos avisos clave: wakeup no planifica inmediatamente al proceso despertado, y sufre dos anomalías, despertar en estampida a todos los procesos del canal aunque solo uno logre el recurso, y posibles colisiones de eventos distintos en un mismo canal.

## Terminación y sincronización mediante exit y wait

Un proceso muere con exit pasando un código de condición, sea explícitamente, al terminar main o forzado por el núcleo ante una señal no capturada, y nunca retorna. En ocho pasos: deshabilita señales, cierra ficheros abiertos y libera nodos i de trabajo y raíz, libera regiones con detachreg y freereg, marca estado zombi en la tabla de procesos guardando código de salida y estadísticas de CPU para el fichero de contabilidad, entrega todos sus hijos, tanto vivos como zombis, en adopción a init, el proceso uno, envía sig chld a init si tenía hijos zombis previos, envía sig chld a su propio padre y hace cambio de contexto.

El estado zombi libera memoria y ficheros, pero guarda la casilla en la tabla de procesos hasta que el padre ejecuta wait. Si no tiene hijos, wait devuelve menos uno. Si los tiene, busca en bucle algún hijo zombi: al hallarlo, extrae identificador y código de salida, suma los tiempos de CPU del hijo al área U del padre, borra la entrada del hijo y retorna. Si ningún hijo ha terminado, duerme con sleep en modo interrumpible; cuando un hijo llama a exit, manda sig chld y llama a wakeup, despertando al padre para que issig y psig ignoren sig chld por defecto y el bucle de wait limpie al zombi. Así funciona bash al esperar cada comando hijo, mientras los nietos huérfanos pasan a init y bash devuelve el prompt de inmediato.

## Sustitución del programa con exec

La llamada exec sustituye código, datos y pila del proceso actual por otro ejecutable manteniendo exactamente el mismo proceso y su mismo identificador, conservando los ficheros abiertos salvo los marcados para cerrar al ejecutar. Si triunfa no retorna; si falla devuelve menos uno.

Sus seis envoltorios en C se distinguen por sus letras: execl, execv, execle, execve, execlp y execvp. La ele usa lista terminada en nulo; la uve, vector terminado en nulo con argumento cero apuntando al programa; la e pasa un entorno propio; y la pe busca en los directorios de path. Si falta número mágico binario, se pasa a barra bin barra s h.

El algoritmo de exec sigue ocho pasos: localiza el nodo i, verifica ejecución y cabecera actualizando identificadores efectivos si están activos set u i d o set g i d, y salva argumentos y entorno en el núcleo. Luego desliga las regiones viejas con detachreg, punto de no retorno. Después carga código y datos con allocreg, attachreg y loadreg, amplía los datos no inicializados con growreg, prepara la nueva pila con los parámetros salvados y apunta el contador de programa de la capa cero al inicio del ejecutable. Y recuerda la gran trampa del séptimo paso: en el área U, exec restablece a defecto los manejadores capturados porque su código desapareció de memoria, pero mantiene intactas las señales ignoradas y bloqueadas.

## Hebras del núcleo, procesos ligeros y hebras de usuario

Clonar procesos con fork cuesta demasiada sobrecarga, aísla espacios de direcciones y usa un único procesador por proceso. Por eso System V revisión cuatro y Solaris dividen el proceso en recursos compartidos, como memoria y ficheros, y varias hebras con contador de programa, pila y registros privados.

Tenemos tres tipos de hebras. Las hebras del núcleo son primitivas internas invisibles al usuario, baratísimas, con pila propia y capaces de usar sleep y wakeup para interrupciones o el ladrón de páginas. Los procesos ligeros o L W P son hebras visibles en usuario apoyadas una a una en hebras del núcleo: ofrecen paralelismo real en multiprocesadores, bloqueos independientes y sincronización del núcleo, pero exigen llamadas al sistema con doble cambio de modo y consumen memoria física para pilas del núcleo. Las hebras de usuario, gestionadas por librerías como p threads o c threads sin que el núcleo las vea, cambian de contexto en menos de cien instrucciones con tamaño crítico diminuto, pero sobre un único L W P una llamada bloqueante congela a todas, sufren planificación dividida y requieren librerías thread safe. El modelo híbrido multiplexa hebras de usuario sobre varios L W P. Recuerda la diferencia entre fork y p threads: fork aísla variables globales entre padre e hijo, mientras las hebras comparten la misma memoria global y exigen sincronización como pthread join.

## Resumen flash

Cinco ideas clave para el examen. Primera: fork es la única vía de usuario para crear procesos, copia variables pero comparte punteros de ficheros ya abiertos y devuelve el identificador del hijo al padre y cero al hijo. Segunda: issig comprueba señales solo al volver a usuario, antes de dormir interrumpiblemente y al despertar; las versiones modernas corrigieron System V revisión dos con manejadores persistentes y máscaras en la tabla de procesos. Tercera: en sleep interrumpible con señal pendiente ocurre el caso dos punto uno sin dormir formalmente, y wakeup solo marca elegibles sin planificar al instante. Cuarta: exit deja estado zombi hasta que wait limpia la entrada y entrega hijos vivos a init, mientras exec mantiene el identificador y conserva señales ignoradas y bloqueadas aunque restablezca las capturadas. Quinta: los L W P dan paralelismo real vía llamadas al sistema, y las hebras de usuario aportan velocidad extrema multiplexadas sobre varios L W P.

## Mini-quiz de repaso

Cuatro preguntas rápidas tipo test con unos segundos para pensar tu respuesta.

Primera pregunta. Un proceso fija una variable global a diez, abre un fichero y llama a fork. El hijo cambia la variable a veinte y escribe cinco bytes. ¿Qué lee el padre en su variable y dónde está su puntero de fichero? Tómate unos segundos para pensarlo... ... Exacto: el padre sigue viendo diez porque las regiones de datos son copias independientes, pero el puntero avanzó cinco bytes al compartir entrada en la tabla de ficheros.

Segunda pregunta. Un proceso captura sig usr uno, bloquea sig usr dos e ignora sig term, y ejecuta exec. ¿Qué ocurre con las tres? Piénsalo un momento... ... Muy bien: sig usr uno vuelve a su acción por defecto al desaparecer su manejador, mientras sig usr dos sigue bloqueada y sig term sigue ignorada.

Tercera pregunta. En sleep interrumpible, issig detecta una señal pendiente antes del cambio de contexto. ¿Entra formalmente en estado dormido? Date unos segundos... ... Correcto: no entra formalmente, es el caso dos punto uno; sale de la lista de dormidos, restaura el nivel de prioridad de interrupción y trata la señal devolviendo error e intr.

Cuarta pregunta. Un proceso llama a exit teniendo dos hijos vivos y un hijo zombi. ¿Qué pasa con ellos? Tómate un instante... ... Perfecto: init, el proceso uno, adopta a los dos vivos y recibe sig chld para limpiar la entrada del hijo zombi.

Has superado un tema clave de la asignatura. Repasa los diagramas de flujo con calma y nos escuchamos en el próximo episodio sobre planificación de procesos. Mucho ánimo y hasta pronto.
