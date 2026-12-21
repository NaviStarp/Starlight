---
title: EP09 - Gestión de Entrada y Salida en UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 9. Gestión de Entrada y Salida en UNIX

Bienvenido o bienvenida a este noveno y último episodio de Diseño y Administración de Sistemas Operativos. Ya conoces cómo nacen los procesos, cómo se planifican, cómo se comunican, cómo se pagina su memoria y cómo viven los ficheros en disco. Hoy cerramos el círculo con el puente hacia el mundo físico: la gestión de entrada y salida en UNIX.

En el examen de la UNED este tema suele decidir puntos clave porque mezcla hardware, interrupciones y arquitectura pura del núcleo. Es habitual que te pregunten por las dos mitades de un driver, qué tiene prohibido hacer un manipulador de interrupciones, cómo funcionan los números principal y secundario, por qué existe el nodo s común en specfs o cómo se comunican las colas de STREAMS. Vamos a verlo con ejemplos claros y alertas directas sobre las trampas clásicas.

## Mapa del episodio

Recorreremos cinco bloques bien ordenados. Primero veremos la arquitectura general de la entrada y salida, los controladores hardware y las interrupciones con sus niveles de prioridad. Segundo, entraremos en los drivers, su clasificación, la división entre parte superior e inferior y los conmutadores de bloque y carácter. Tercero, explicaremos los números principal y secundario junto con los ficheros especiales del directorio dev. Cuarto, desentrañaremos specfs y el nodo s común de System V Release 4. Quinto, cerraremos con STREAMS y la multiplexión en redes, seguidos de un resumen flash y un mini quiz de repaso.

## Arquitectura de la entrada y salida e interrupciones

En UNIX todo intenta parecer un fichero. Cuando un proceso de usuario lee o escribe, usa siempre las mismas llamadas al sistema: open, read, write, ioctl y close, sin importarle si detrás hay un archivo en disco o una impresora. Quien sostiene esa interfaz uniforme es el subsistema de entrada y salida del núcleo, encargado del procesamiento independiente del dispositivo: control de acceso, almacenamiento temporal e identificación.

Debajo actúan los drivers de dispositivos. Un driver reúne estructuras de datos y funciones para controlar uno o varios periféricos similares, como varios discos duros. Es el único código del núcleo que trata con pistas, sectores o cabezas, y nunca interactúa con otros drivers: solo recibe órdenes del subsistema de entrada y salida y avisos del hardware mediante interrupciones.

Por qué aísla UNIX los drivers del resto del núcleo? Es una pregunta clásica. Piénsalo como los enchufes estándar de una vivienda: puedes conectar aparatos nuevos sin rehacer la instalación eléctrica. Aislar el código dependiente del hardware en módulos separados facilita añadir dispositivos, permite al núcleo mantener una interfaz pequeña y uniforme, y logra que los fabricantes desarrollen sus propios drivers sin disponer del código fuente del núcleo ni obligar al diseñador del sistema a conocer todos los periféricos existentes.

En el plano físico, el bus del sistema conecta la CPU, a través de la unidad de gestión de memoria, con los controladores o adaptadores. Todo periférico tiene parte mecánica y parte electrónica, que es el controlador conectado al bus. Un solo controlador SCSI puede gobernar a la vez discos, disqueteras, lectores ópticos y cintas. Cada dispositivo cuenta en su controlador con Registros de Control y de Estado, o RCE, cuyas direcciones se asignan al arrancar desde un fichero de configuración. El driver escribe órdenes en ellos y los lee para consultar estado o errores. Ojo a la trampa: leer un registro de estado puede tener efectos secundarios, como limpiarlo; por eso leerlo dos veces seguidas o leer tras escribir no devuelve necesariamente el mismo valor.

El hardware ofrece dos criterios clave de diseño. Respecto al espacio de entrada y salida, puede ser aislada de memoria, como en Intel 80x86 con instrucciones especiales y espacio aparte, o localizada en memoria, como en Motorola 68000 con direcciones reservadas en RAM accesibles mediante instrucciones normales. Respecto a la transferencia de datos, en la entrada y salida controlada por programa la CPU mueve los datos byte a byte con interrupciones, típico de módems o impresoras en línea; mientras que en el acceso directo a memoria, o DMA, el núcleo indica dirección y tamaño, el dispositivo transfiere directamente a RAM y solo interrumpe al acabar, como ocurre en los discos.

Cuando un dispositivo requiere atención lanza una interrupción. Muchos UNIX usan niveles de prioridad de interrupción, o npi. El nivel cero es el más bajo, propio del código de usuario y casi todo el núcleo normal, y el máximo depende de la máquina, como seis, siete, quince o treinta y uno. Cualquier interrupción con npi menor o igual que el actual queda bloqueada hasta que descienda el nivel del sistema. Al atenderla, el núcleo sube el npi al del dispositivo mediante macros como spltty para terminal y splx para restaurar el previo, también usadas al proteger estructuras compartidas como las colas hash de la caché de buffers.

En las interrupciones vectorizadas, el dispositivo aporta un número de vector que indexa la tabla de vectores de interrupción. Una rutina común salva registros, eleva el npi, ejecuta el manipulador y restaura contexto. Mucho cuidado con la trampa estrella de la guía rápida: las interrupciones no las atienden procesos independientes del núcleo, sino rutinas del núcleo que prevalecen sobre cualquier proceso. Deben ser cortas, rápidas y en la mayoría de UNIX no pueden dormir jamás; si un recurso está ocupado, intentan tomarlo sin bloquearse. Solo hay una excepción moderna en el temario: Solaris 2 usa hebras para interrupciones que sí pueden bloquearse. Además, al concluir una operación, el manipulador notifica al núcleo y lanza enseguida la siguiente petición pendiente para no dejar ocioso el dispositivo.

## Drivers de dispositivos y conmutadores

UNIX clasifica los dispositivos en cuatro grupos. El modo bloque organiza los datos como un array de bloques de tamaño fijo, múltiplo de quinientos doce bytes, y usa la caché de buffers de bloques en software para lograr gran velocidad en discos y cintas. El modo carácter carece de caché intermedia y maneja un flujo lineal de bytes más lento; abarca todo lo que no encaja en bloque, como terminales serie, impresoras en línea o el reloj hardware, que lanza unas cien interrupciones por segundo. Los pseudodispositivos usan interfaz de driver sin controlar hardware físico: mem permite leer o escribir RAM en depuradores y null actúa como sumidero de bits que absorbe todo sin hacer nada. Por último, los drivers STREAMS ofrecen una interfaz modular por mensajes derivada de modo carácter para redes y terminales.

El núcleo invoca a un driver por cuatro motivos: configuración al arranque, entrada y salida para leer o escribir, control como abrir o rebobinar una cinta, e interrupciones al terminar una operación o cambiar el estado.

Por eso todo driver se divide en dos mitades. La parte superior contiene las rutinas síncronas: se ejecuta en contexto del proceso invocador, puede acceder a su espacio de direcciones y al área U, y puede ponerlo a dormir. La parte inferior contiene las rutinas asíncronas: se ejecuta en contexto del sistema sin relación con el proceso en curso, por lo que no puede acceder ni a su memoria ni a su área U, y tiene prohibido poner a dormir a ningún proceso porque bloquearía a uno inocente. Cuando ambas partes comparten datos, la parte superior eleva el npi para bloquear interrupciones mientras los manipula.

El enlace con cada driver se hace mediante dos arrays de estructuras llamados conmutadores: b dev s w para modo bloque y c dev s w para modo carácter. Si un aparato admite ambos accesos, figura en ambas tablas. Cada driver usa un prefijo de dos letras, como d k para disco o t t para terminal. Si no soporta una operación, rellena el hueco con nodev, que devuelve error E NODEV, o con nulldev, que devuelve cero indicando éxito vacío. En c dev s w, el campo d str vale nulo en dispositivos de carácter normales y apunta a una estructura streamtab en drivers STREAMS.

Repasemos sus puntos de entrada. Las rutinas d open y d close existen en ambos conmutadores y son de la parte superior: d open inicializa y gestiona accesos exclusivos, mientras d close solo se llama al cerrar la última referencia al dispositivo, ideal para rebobinar una cinta.

Atención especial a d strategy en b dev s w: equivale a d read y d write del modo carácter, pero pertenece a la parte inferior asíncrona. Reordena peticiones pendientes según una estrategia, por ejemplo orden rotacional óptimo en disco; si el dispositivo está ocupado, encola la petición y retorna sin dormir, para que el manipulador de interrupciones lance la siguiente al acabar.

Completan la tabla d size en bloque para el tamaño de partición, y en carácter d read, d write, d ioctl para órdenes de control dependientes del driver con comando y argumentos, d xpoll para encuestar eventos sin bloquear, d xhalt fuera de la parte superior para apagar el dispositivo al cerrar el sistema, y el par d segmap y d mmap para traducir memoria ante mmap; si d segmap es nulo, spec segmap llama a d mmap para validar el desplazamiento y obtener el número de marco de página físico.

Finalmente, los vectores de interrupción y direcciones base de RCE figuran en el fichero de configuración maestro. En System V Release 4 los drivers registran además dos rutinas de inicialización: i o init antes de iniciar el núcleo e i o start después.

## El subsistema de entrada y salida y los ficheros de dispositivos

Cómo sabe el núcleo qué driver y qué aparato concreto estás abriendo? Combinando el tipo, bloque o carácter, con dos números: principal o major y secundario o minor.

El número principal identifica al driver siendo su índice en b dev s w o c dev s w. Cuidado con la trampa de examen: los conjuntos de bloque y carácter son independientes, así que el mismo número principal cinco puede ser un disco en bloque y una impresora en carácter. El número secundario identifica la instancia física o una variante de comportamiento que traduce el driver internamente, como dos números secundarios distintos en una misma cinta magnética para elegir cierre con autorebobinado o sin rebobinado.

Ambos valores se empaquetan en la variable dev t, con el principal en los bits altos y el secundario en los bajos, y se extraen mediante las macros getmajor y getminor. En el UNIX clásico, dev t medía dieciséis bits, ocho más ocho, limitando a doscientos cincuenta y seis secundarios por driver. System V Release 4 la amplía a treinta y dos bits, catorce para el principal y dieciocho para el secundario, y distingue números externos, guardados en el campo i rdev del nodo i, de números internos en las tablas conmutadoras. En equipos autoconfigurables como el 3B2 de A T y T, el núcleo traduce del externo al interno usando el array MAJOR al arrancar solo con los drivers presentes; en Intel x86 coinciden.

Para no recordar números, UNIX asocia cada aparato a un fichero especial en el directorio dev. Sus diferencias frente a un fichero ordinario son pregunta fija: carece de bloques de datos en disco porque su nodo i guarda en d i mode el tipo I F BLK o I F CHR y en d i rdev los números principal y secundario; solo el superusuario puede crearlo con la llamada al sistema mknod; y hereda los permisos estándar de propietario, grupo y otros para controlar quién accede al hardware.

## El sistema de ficheros specfs y el nodo s común

El fichero especial barra dev barra l p reside en un sistema de ficheros real como u f s. Si al abrirlo nos devolviera un nodo v de u f s, no sabría llamar a los conmutadores de dispositivos. Por eso System V Release 4 interpone el sistema de ficheros especial specfs.

Cuando llamas a open sobre barra dev barra l p, u f s lookup encuentra su nodo v y ve que es tipo I F CHR o I F BLK. Entonces extrae los números principal y secundario y llama a specvp, que busca en la tabla de dispersión de specfs o crea un nuevo nodo s, de shadow node. Ese nodo s oculta al nodo v real apuntándolo en s real v p, fija su vector de operaciones en spec v n ops y redirige open hacia spec open y d open del driver.

Por qué hace falta además un nodo s común? Porque pueden existir varios ficheros especiales distintos apuntando al mismo dispositivo físico con idéntico d i rdev. Sin un punto central habría dos fallos: se llamaría a d close antes de cerrar la última referencia global, y en la memoria virtual de System V Release 4, donde cada página se identifica por nodo v y desplazamiento, dos nodos v distintos crearían copias incoherentes de la misma página en RAM. Por ello existe un único nodo s común por dispositivo físico, con s real v p nulo y s common v p apuntando a sí mismo, al que apuntan los campos s common v p de cada nodo s particular, mientras s real v p conserva el nodo v en disco para permisos y propietario.

## El entorno modular STREAMS

Creado por Dennis Ritchie, STREAMS supera tres limitaciones de los drivers tradicionales de carácter: duplicación de código entre fabricantes, ausencia de buffering uniforme y una interfaz read y write reducida a un flujo FIFO de bytes sin límites de mensaje, prioridades ni control de flujo para redes en capas.

Un stream es un camino full-duplex en el núcleo formado por una cabeza del stream junto al usuario, cero o más módulos intermedios combinables dinámicamente y un extremo del driver. Cada pieza tiene una cola de escritura hacia abajo y una cola de lectura hacia arriba, enlazadas dentro del mismo módulo como colas compañeras.

Recuerda la regla clave de examen: el paso de mensajes es el único mecanismo de comunicación en STREAMS, transportando datos, control, errores y eventos. Una cola habla con su vecina o con su compañera, y ante un mensaje puede pasarlo sin cambios, procesarlo y pasarlo, aplazarlo planificándolo, devolverlo a su compañera o descartarlo. En System V Release 4 sustenta redes con TPI y TLI, conectores o sockets, terminales, FIFOs y tuberías.

Por último, los drivers multiplexores conectan varios streams en pilas de protocolos. Un multiplexor superior o fan in une varios streams arriba, como TCP o UDP atendiendo varias cabezas. Un multiplexor inferior o fan out conecta varios streams abajo. Y un multiplexor de doble sentido admite múltiples conexiones arriba y abajo, como IP conectando TCP y UDP por arriba con drivers token ring y ethernet por debajo.

## Resumen flash

Cinco ideas para el examen. Primera, UNIX aísla los drivers del subsistema de entrada y salida para facilitar nuevos periféricos sin código fuente del núcleo, usando controladores con registros RCE de lectura sensible y transferencias por programa o DMA. Segunda, las interrupciones usan niveles npi y rutinas vectorizadas que no pueden dormir salvo hebras en Solaris 2, dividiendo el driver en parte superior síncrona con acceso al área U y parte inferior asíncrona donde reside d strategy. Tercera, existen dispositivos de bloque con caché en b dev s w, de carácter en c dev s w incluyendo pseudodispositivos mem y null, y STREAMS con d str. Cuarta, major y minor en dev t enlazan los ficheros de dev creados por root con mknod, y specfs usa un único nodo s común para coordinar d close y la coherencia de páginas. Quinta, STREAMS es full-duplex, funciona solo por paso de mensajes y soporta multiplexión fan in, fan out y de doble sentido.

## Mini-quiz de repaso

Cuatro preguntas rápidas para comprobar lo aprendido.

Primera. En un driver de bloque, si el disco está ocupado cuando llega una petición a d strategy, puedes poner a dormir al proceso llamante? Piénsalo unos segundos... ... No. d strategy pertenece a la parte inferior asíncrona; encola la petición y retorna enseguida para que el manipulador de interrupciones lance la siguiente al terminar.

Segunda. Si un dispositivo de bloque y uno de carácter comparten el número principal cuatro, usan el mismo driver? Tómate un instante... ... No necesariamente. Los índices de b dev s w y c dev s w son independientes entre sí.

Tercera. Con dos ficheros especiales distintos para el mismo disco físico, qué estructura de specfs evita un d close prematuro y páginas duplicadas en RAM? Piénsalo... ... El único nodo s común de ese dispositivo, referenciado mediante s common v p desde el nodo s de cada fichero especial.

Cuarta. Qué único mecanismo de comunicación usan las colas de STREAMS y qué tipo de multiplexor representa IP entre TCP arriba y ethernet o token ring abajo? Responde mentalmente... ... Usan exclusivamente el paso de mensajes, e IP es un multiplexor de doble sentido.

Enhorabuena por completar los nueve episodios de Diseño y Administración de Sistemas Operativos. Repasa estas ideas clave y ve a por el examen con toda confianza. Hasta la próxima.
