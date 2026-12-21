---
title: EP01 - Diseño del sistema operativo UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 1. Diseño del sistema operativo UNIX

Hola, bienvenido y bienvenida al primer episodio del podcast de estudio de Diseño y Administración de Sistemas Operativos. Si estás preparando esta asignatura de la UNED, ponte los auriculares porque hoy vamos a sentar los cimientos de todo el curso. El Tema 1, Diseño del sistema operativo UNIX, parece una introducción amable con historia y conceptos básicos, pero cuidado: en el examen caen preguntas muy finas sobre este tema, y aquí nace el vocabulario que usarás en todo el cuatrimestre.

Piénsalo como abrir el capó de un coche antes de tocar el motor: primero necesitas saber qué separa al conductor de las piezas mecánicas, qué protege la memoria y por qué en UNIX casi todo se trata como un flujo de bytes.

## Mapa del episodio

Vamos a recorrer cinco bloques muy claros. Primero veremos los conceptos iniciales, la filosofía de UNIX y su evolución desde los laboratorios Bell hasta BSD, System V y GNU Linux. En el segundo bloque distinguiremos la arquitectura lógica en cuatro niveles de la estructura interna en tres capas, repasando los servicios del núcleo. En el tercero entraremos en los modos de ejecución, los tres tipos de procesos y las interrupciones, donde se esconden dos trampas clásicas de examen. En el cuarto exploraremos el sistema de ficheros, los nodos i y la máscara de permisos de dieciséis bits con u mask. Y en el quinto cerraremos con los descriptores de ficheros, las llamadas de bajo nivel y la librería estándar de C, rematando con un resumen flash y un mini quiz hablado.

## Filosofía, historia y el nacimiento de UNIX y GNU Linux

Empecemos por tres definiciones que deben salirte sin dudar. Un programa es un fichero ejecutable guardado en disco, como una partitura en un cajón. Un proceso es una instancia de un programa en ejecución, la orquesta tocando esa partitura; en UNIX conviven muchos procesos a la vez, incluso varias copias del mismo programa. Y el núcleo o kernel es el único programa indispensable del sistema: controla el hardware, crea, destruye y administra procesos, presta servicios y define la interfaz de programación. Solo puede cargarse un núcleo en memoria principal, desde barra vmunix, barra unix o barra vmlinuz, permaneciendo residente hasta apagar el equipo. En sentido estricto, el libro usa sistema UNIX para referirse al núcleo, aunque en sentido amplio incluya shells, editores y compiladores.

El éxito de UNIX nace de su filosofía: está escrito en C para ser fácil de leer y portar, tiene una interfaz sencilla con primitivas combinables como piezas de Lego, usa un sistema de ficheros jerárquico y formato consistente de archivos, trata los periféricos con interfaz uniforme, es multiusuario y multiproceso, y oculta el hardware al programador.

Su historia explica su diseño. Tras cancelarse Multics en marzo de mil novecientos sesenta y nueve en los laboratorios Bell de la telefónica estadounidense, General Electric y el MIT, Ken Thompson y Dennis Ritchie crearon en una DEC PDP siete un sistema de ficheros origen del s cinco f s, un subsistema de procesos y el precursor del Bourne shell para correr Space Travel, llamándolo UNIX. Hacia mil novecientos setenta lo portaron a PDP once con Joseph Ossanna; Thompson creó B y Ritchie creó C. Fecha clave: en mil novecientos setenta y tres reescribieron UNIX en C, disparando su portabilidad.

Por las leyes antimonopolio, la telefónica cedió licencias gratuitas a universidades, surgiendo dos ramas clave. Primero, BSD, en Berkeley desde mil novecientos setenta y cuatro, donde Bill Joy impulsó el editor v i, el C shell y versiones hasta BSD cuatro punto cuatro, aportando memoria virtual por páginas de Ozalp Babaoglu, el sistema rápido FFS, TCP IP, sockets y señales fiables, aunque enfrentó demandas al comercializarse BSDI. Segundo, System V de los laboratorios Bell, desde System tres y System V en mil novecientos ochenta y tres hasta SVR cuatro en mil novecientos ochenta y nueve, con memoria virtual por regiones, comunicación entre procesos en SVR tres con semáforos, memoria compartida, colas de mensajes, librerías compartidas y streams; SVR cuatro unificó SVR tres, BSD cuatro, SunOS y XENIX.

También nacieron variantes comerciales como XENIX, SunOS y Solaris de Sun con NFS y nodo v, AIX, HP UX, ULTRIX y OSF uno. Para frenar la fragmentación surgieron estándares de interfaz como SVID, X Open con XPG y POSIX del IEEE en mil novecientos ochenta y seis, uniendo SVR tres y BSD cuatro punto tres. Tras la pugna entre OSF y UNIX International, la recesión y Windows los hicieron converger; Novell vendió derechos a Sun, y Apple basó macOS e iOS en BSD y XNU sobre Mach. En el software libre, Richard Stallman lanzó GNU en mil novecientos ochenta y tres y la Free Software Foundation con GPL en mil novecientos ochenta y cinco; en mil novecientos noventa y uno Linus Torvalds, ante las limitaciones de Minix de Andrew Tanenbaum, publicó Linux cero punto cero dos, lo licenció bajo GPL en mil novecientos noventa y dos y alcanzó la versión uno punto cero en mil novecientos noventa y cuatro, base hoy de servidores y Android.

## Arquitectura, servicios del núcleo y estructura interna

No confundas en el examen la arquitectura lógica en cuatro niveles con la estructura interna en tres niveles.

La arquitectura lógica tiene cuatro capas de abajo arriba. Nivel uno: hardware físico. Nivel dos: el núcleo, escrito en C y ensamblador para ocultar el hardware. Nivel tres: programas estándar y ejecutables de usuario que hablan con el núcleo mediante llamadas al sistema. Nivel cuatro: aplicaciones compuestas que invocan programas del nivel tres sin llamar al núcleo directamente, como el compilador c c llamando secuencialmente a c p p, c o m p, a s y l d.

Los servicios del núcleo son ocho: controlar procesos, planificar la CPU, asignar memoria principal volcando al dispositivo de intercambio por swapping de procesos enteros o demanda de páginas, proteger espacios de direcciones, gestionar memoria secundaria, regular periféricos, administrar archivos y dispositivos, y tratar interrupciones y excepciones.

En la estructura interna distinguimos tres niveles: usuario, núcleo y hardware. En usuario están los programas y demonios, invocando llamadas al sistema mediante librerías enlazadas o directamente en ensamblador, ejecutando siempre la instrucción trap que salta a modo supervisor. Dentro del núcleo conviven dos subsistemas y un módulo inferior. El subsistema de ficheros usa la interfaz nodo v para soportar formatos como s cinco f s, FFS, Ext cuatro o NTFS, manejando ficheros ordinarios, directorios, enlaces simbólicos, tuberías y FIFO, y dispositivos. Sus drivers trabajan en modo bloque con caché de buffers software en memoria principal, o en modo carácter sin buffers, pudiendo un disco soportar ambos. El subsistema de control de procesos administra memoria, planificación por cuanto y comunicación entre procesos. Debajo, el módulo de control del hardware gestiona interrupciones y periféricos.

## Modos de ejecución, tipos de procesos e interrupciones

Este bloque es una mina de preguntas tipo test. El compilador genera direcciones virtuales suponiendo una máquina aislada, y el hardware junto al núcleo las traduce a direcciones físicas. Existen dos modos de ejecución: modo usuario, con menor privilegio, donde el código solo accede a sus zonas permitidas de código, datos y pila; y modo núcleo o supervisor, donde el código del núcleo actúa en nombre del proceso con acceso total a su espacio y al del núcleo. Primera trampa clásica: un proceso en modo núcleo tampoco puede acceder al espacio de direcciones de otros procesos.

El paso de modo usuario a modo núcleo solo ocurre por tres causas: una llamada al sistema mediante trap, que es una interrupción software síncrona; una interrupción hardware asíncrona entre instrucciones, como el reloj o un periférico; o una excepción, evento síncrono e inesperado durante una instrucción por fallo del proceso, como división por cero, desbordamiento de pila, instrucción privilegiada o acceso ilegal.

Según su origen, hay tres tipos de procesos heredando usuario y grupo de su padre. Los procesos de usuario corren en modo usuario salvo en llamadas al sistema. Los demonios o daemons, nombre nacido en el proyecto MAC del MIT por el demonio de Maxwell, son hijos de init ligados administrativamente a root, sin terminal asociado, para tareas periódicas en segundo plano; corren también en modo usuario salvo en llamadas al sistema, y registran errores en archivos del sistema o vía otros demonios, nunca en salida estándar. Y los procesos del núcleo viven en memoria del núcleo exclusivamente en modo núcleo, como el intercambiador o el ladrón de páginas, sin llamadas al sistema pero menos flexibles porque modificarlos exige recompilar el núcleo. Segunda trampa mortal: las interrupciones y excepciones las atienden rutinas del núcleo en modo núcleo, nunca procesos del núcleo.

Para ordenar prioridades se usa el nivel de prioridad de interrupción o n p i en el registro de estado del procesador. Fijar un n p i enmascara ese nivel y los inferiores, dejando pasar solo los superiores. En el libro, cero permite todas y de mayor a menor van errores de máquina, reloj, discos, red, terminales e interrupciones software, aunque algunas distribuciones invierten el convenio.

## El sistema de ficheros, los nodos i y la máscara de permisos

Un fichero en UNIX es un contenedor permanente de bytes sin formato impuesto por el núcleo. Todo cuelga del directorio raíz barra, con carpetas como barra bin para ejecutables esenciales, barra etc para configuración, barra dev para dispositivos y barra u s r para utilidades. Los nombres aceptan ASCII salvo barra inclinada y carácter nulo. Las rutas absolutas parten de la raíz y las relativas del directorio actual con punto y dos puntos, modificables con chdir y chroot. Un enlace duro asocia un nombre en un directorio al fichero, pudiendo existir varios equivalentes, mientras que un enlace simbólico guarda el nombre de otro fichero.

Graba esto a fuego: las entradas de directorio solo guardan nombre y número de nodo i. Todos los atributos están en el nodo i en disco, único por fichero e identificado por la pareja dispositivo y número de nodo i: tipo, permisos, número de enlaces duros, tamaño, dispositivo, número de nodo i, usuario y grupo reales, y fechas de acceso, modificación y cambio de atributos. Se manipulan con stat, fstat, link, unlink, u times, chown y chmod. Trampa clásica: unlink solo borra un enlace duro; el fichero físico únicamente se borra cuando sus enlaces duros llegan a cero y ningún proceso lo mantiene abierto.

El control de acceso discrecional DAC usa una máscara de dieciséis bits. Los bits quince a doce indican el tipo de fichero y solo los fija el núcleo. Los bits once a cero son modificables por el dueño o root en cuatro cifras octales: eme tres, eme dos, eme uno y eme cero. Eme tres agrupa set U I D en el bit once para adoptar al ejecutar el usuario efectivo del propietario, set G I D en el bit diez para el grupo efectivo, y el sticky bit en el bit nueve, que en desuso para memoria ahora protege directorios evitando que nadie borre o renombre archivos ajenos salvo el dueño del archivo, el del directorio o el administrador.

Eme dos, eme uno y eme cero asignan lectura cuatro, escritura dos y ejecución uno a dueño, grupo y otros, como cero siete cinco cinco o cero seis cero cero. Trampa muy repetida en directorios: lectura lista nombres, escritura crea o borra entradas y ejecución permite atravesar o entrar. Sin permiso de ejecución en un directorio no puedes entrar con c d ni abrir nada dentro, aunque tengas lectura y escritura. Al crear un fichero, la máscara u mask apaga en el resultado los bits que tenga a uno mediante la negación bit a bit de u mask combinada con Y lógica sobre el modo pedido: con u mask cero cero cero dos, pedir cero siete siete siete da cero siete siete cinco, y con cero cero dos dos de root da cero siete cinco cinco.

## Descriptores de ficheros y operaciones de entrada y salida

Al llamar a open, el núcleo resuelve ruta y permisos una sola vez, crea un objeto de fichero abierto en la tabla global de ficheros del núcleo con el modo de apertura y el puntero de lectura y escritura a cero, y devuelve un entero no negativo llamado descriptor de fichero en la tabla local del proceso. Todo proceso arranca con tres descriptores abiertos: cero entrada estándar, uno salida estándar y dos salida de error estándar. Trampa estrella de examen: dos open distintos crean dos objetos de fichero abierto separados con punteros independientes; en cambio, dup, dup dos y fork duplican el descriptor apuntando al mismo objeto, compartiendo el mismo puntero de lectura y escritura.

Las llamadas de entrada y salida de bajo nivel son creat, que crea o trunca a cero; open, con banderas de f c n t l punto h combinadas con O lógica bit a bit; close, que libera el descriptor; read y write, recordando que read devuelve cero al fin de fichero y puede leer menos bytes de los pedidos en tuberías o dispositivos; y lseek, para acceso aleatorio con desplazamiento positivo o negativo desde seek set cero, seek cur uno o seek end dos. Ojo a open: entre solo lectura, solo escritura y lectura escritura debes poner exactamente una bandera básica o queda indefinido, pudiendo añadir o creat con su modo, o append u o trunc.

Por encima trabaja la librería estándar de C, s t d i o punto h, viendo los ficheros como flujos FILE con buffers intermedios vaciables con f flush y definiendo EOF como menos uno. Aquí viven getchar y putchar; scanf, que exige punteros salvo en arrays, y printf con sus especificadores; puts y gets, recordando que gets es peligrosa por desbordar memoria y debe sustituirse por f gets; y las funciones sobre FILE como f open con modos r, w, a, r más y w más, f read, f write, f close y f eof.

## Resumen flash

Cerramos condensando cuatro ideas maestras. Primera: un programa es un fichero en disco, un proceso es su instancia en ejecución y el núcleo es el único programa indispensable, organizado lógicamente en cuatro capas e internamente en tres mediante la instrucción trap. Segunda: en modo núcleo tampoco se accede al espacio de otros procesos, y las interrupciones y excepciones las atienden rutinas del núcleo, nunca procesos del núcleo. Tercera: los atributos viven en el nodo i en disco, unlink solo borra enlaces duros hasta llegar a cero referencias y cero aperturas, y los permisos octales quedan recortados por u mask. Cuarta: dos open crean objetos independientes, mientras que dup y fork comparten objeto y puntero bajo read, write, lseek y los buffers de s t d i o punto h.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para comprobar qué has retenido. Primera pregunta: un proceso sufre una división por cero durante una instrucción. ¿Qué evento ha ocurrido y quién lo atiende? Tómate unos segundos para pensarlo... ... Exacto, es una excepción, síncrona e inesperada durante la instrucción, y la atiende una rutina del núcleo en modo núcleo, nunca un proceso del núcleo.

Segunda pregunta: si un proceso con u mask cero cero dos dos crea un fichero pidiendo permisos cero siete siete siete, ¿cuáles serán sus permisos efectivos? Piénsalo un momento... ... Muy bien, serán cero siete cinco cinco, porque los unos de u mask apagan la escritura de grupo y otros.

Tercera pregunta: ¿en qué se diferencia abrir un fichero dos veces con open frente a duplicar su descriptor con dup o fork? Tómate unos segundos... ... Eso es: dos open crean dos objetos de fichero abierto con punteros independientes, mientras que dup y fork comparten el mismo objeto y el mismo puntero.

Cuarta pregunta: si un directorio tiene lectura y escritura pero no ejecución para tu usuario, ¿puedes entrar en él o abrir un fichero suyo? Piénsalo bien... ... Justo, no puedes atravesarlo ni abrir nada dentro sin permiso de ejecución.

Enhorabuena por completar el Episodio 1 de DASO. Repasa estos conceptos en tus apuntes y nos escuchamos en el Episodio 2 sobre administración básica y shell. Mucho ánimo con el estudio.
