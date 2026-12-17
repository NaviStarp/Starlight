---
title: EP03 - Estructuras de datos de control de procesos en UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 3. Estructuras de datos de control de procesos en UNIX

Hola, qué tal. Bienvenido al tercer episodio de Diseño y Administración de Sistemas Operativos. Hoy abrimos el capó del núcleo de UNIX clásico para entender qué es un proceso por dentro y qué estructuras usa el sistema operativo para gobernarlo.

Este Tema 3 es clave en la UNED. No solo aporta preguntas directas de tablas y estados en el examen, sino que sin dominar el área U, la pila de capas de contexto o la interfaz de llamadas al sistema, resulta imposible seguir los algoritmos de los temas cuatro y cinco. Vamos a construir ese mapa mental con claridad y sin rodeos.

## Mapa del episodio

Recorreremos seis bloques muy concretos. Primero, el espacio virtual del proceso, el formato de un ejecutable y las operaciones con regiones. Segundo, los identificadores numéricos y las trampas del bit set UID. Tercero, las cinco grandes estructuras del núcleo: cuáles son locales, cuáles globales y dónde reside cada una. Cuarto, el contexto del proceso y la pila de capas de contexto. Quinto, el tratamiento de interrupciones y la interfaz de llamadas al sistema hasta llegar a errno. Y sexto, los ocho estados de un proceso y las particularidades del estado dormido.

## Espacio virtual del proceso y formato de ejecutables

Un proceso es una instancia de un programa en ejecución. Al compilar, el compilador asume que el programa estará solo en la máquina y genera direcciones de memoria virtual que luego el hardware traduce a memoria física. Así pueden coexistir varias copias del mismo programa con iguales direcciones virtuales en distintas direcciones físicas. Además, los procesos son unidades funcionalmente independientes: ninguno puede ejecutar código ni leer o escribir datos o pila de otro.

Antes de ejecutarse, el programa reside en un archivo ejecutable con cuatro partes lógicas. Primero, la cabecera primaria, con el número mágico para identificar el tipo de ejecutable, el número de secciones y la dirección virtual de inicio. Segundo, las cabeceras de las secciones, con el tipo, tamaño y dirección virtual inicial de cada una. Tercero, las secciones: código o texto, datos inicializados y datos no inicializados o bss, acrónimo de block started by symbol. Cuarto, otras informaciones como la tabla de símbolos, habitualmente en tabla hash.

Con la llamada exec, el núcleo monta el espacio virtual de usuario en regiones contiguas: código, de tamaño fijo; datos estáticos inicializados, de tamaño fijo; datos dinámicos bss, que crecen con brk y sbrk; pila de usuario, ajustada dinámicamente mediante marcos de pila con parámetros, variables locales, dirección de retorno y puntero de pila; y memoria compartida opcional, fija tras inicializarse. Dentro del mismo espacio virtual existe además un espacio del núcleo, solo accesible en modo supervisor, para el área U y la pila del núcleo.

En System V Release 3, la tabla de regiones por proceso apunta a una tabla global de regiones dividida en lista libre y lista activa. Sobre ellas el núcleo ejecuta ocho operaciones: bloquear y desbloquear; asignar con alloc reg; ligar a un proceso con attach reg; cambiar tamaño con grow reg; cargar fichero con load reg; desligar con detach reg; liberar al quedar sin referencias con free reg; y duplicar en un fork con dup reg. Trampa clásica de examen: grow reg solo modifica datos y pila, nunca código ni memoria compartida tras inicializarse.

## Identificadores numéricos y los secretos del bit set UID

Cada proceso tiene un identificador numérico único llamado pid, desde cero hasta pid máximo; al llegar al tope, el núcleo busca libres desde cero. Al arrancar nacen el proceso cero, que crea al proceso uno llamado init y se convierte en el intercambiador o swapper. Init es el ancestro de todo el sistema y adopta a los huérfanos. Desde C se consultan con get pid y get p pid.

Para controlar permisos existen cuatro identificadores: usuario real o uid y grupo real o gid, que indican el responsable del proceso; y usuario efectivo o euid y grupo efectivo o egid, que deciden la propiedad de ficheros nuevos, el acceso a ficheros ajenos y el envío de señales. El superusuario root tiene siempre valor cero.

Si un usuario ejecuta un binario ajeno que tiene activado el bit set UID o el bit set GID, el identificador efectivo pasa a ser el del propietario del fichero. Es la única forma legítima de elevar privilegios en UNIX, como ocurre en login, sudo o passwd al acceder a etc passwd o etc sudoers.

Atención a la trampa estrella de set uid con un parámetro. Si el usuario efectivo es cero, es decir root, set uid cambia tanto el real como el efectivo de forma irreversible; para bajar privilegios temporalmente y poder volver a root hay que usar set euid. En cambio, si el usuario efectivo no es cero, set uid solo cambia el efectivo cuando el parámetro coincide con el real o, dentro de un programa setuidado, cuando es distinto de cero y coincide con el dueño del binario. Así es como un usuario normal que ejecuta un programa setuidado de otro puede alternar su identificador efectivo entre el propio y el del propietario. En el ejemplo clásico del libro, cuando el usuario dos con identificador quinientos tres ejecuta un programa propiedad del usuario uno con identificador quinientos uno y el bit set UID activado, el proceso arranca con usuario real quinientos tres y efectivo quinientos uno, pudiendo leer ficheros privados del usuario uno; después llama a set uid quinientos tres para bajar a sus permisos propios, y más adelante vuelve a llamar a set uid quinientos uno para recuperar los privilegios del propietario del binario.

## Estructuras de control del núcleo: dónde vive cada dato

El núcleo usa cinco estructuras fundamentales, todas propiedad suya y accesibles solo en modo núcleo. En examen debes dominar su ámbito, local o global, y su ubicación en memoria virtual.

En el espacio virtual de cada proceso residen dos estructuras locales. La primera es la pila del núcleo, necesaria porque los modos usuario y núcleo exigen pilas independientes. Guarda los marcos de las rutinas del núcleo ejecutadas por ese proceso y está vacía cuando el proceso corre en modo usuario. Recuerda también que en la pila de usuario nunca hay dos marcos de llamada al sistema simultáneos, salvo que se capture una señal.

La segunda estructura local en el espacio del proceso es el área U, que guarda datos que el núcleo solo necesita cuando ese proceso se ejecuta: puntero a la tabla de procesos, copias de identificadores, argumentos, retorno y código de error de la llamada en curso, manejadores de señales, descriptores de ficheros abiertos, directorio de trabajo y raíz actuales, terminal y estadísticas de CPU. Trampa vital de examen: el núcleo solo accede directamente al área U del proceso activo mediante la variable interna u; al cambiar de proceso reasigna u al nuevo, y jamás puede leer el área U ni el espacio de otro proceso.

En el espacio virtual del núcleo residen tres estructuras. Una es local: la tabla de regiones por proceso, cuyas entradas guardan dirección virtual inicial, permisos —solo lectura, lectura y escritura o lectura y ejecución— y un puntero a la tabla global de regiones, indirección que permite compartir código entre procesos.

Las otras dos son globales. La tabla de procesos guarda información siempre accesible aunque el proceso duerma: pid, identificadores, punteros al área U y a la tabla de regiones por proceso, estado, colas, canal de dormir, prioridad, máscaras de señales, genealogía y tiempos de CPU. La tabla de regiones guarda puntero al nodo i, tipo, tamaño, puntero a la tabla de páginas, estado y contador de referencias.

## El contexto de un proceso y la pila de capas

El contexto del proceso es todo lo que el núcleo necesita para iniciar o continuar su ejecución, como un marcapáginas al dejar una lectura. Tiene tres niveles: nivel de usuario con código, datos, pila y memoria compartida; nivel de registros con contador del programa, registro de estado incluyendo el nivel de prioridad de interrupción, puntero de pila y registros generales cero y uno; y nivel del sistema con tabla de procesos, área U, pila del núcleo, tablas de regiones, tablas de páginas y pila de capas de contexto.

Solo hace falta salvar la parte dinámica, formada por registros, pila del núcleo y pila de capas de contexto; el resto es parte estática. Cada instantánea salvada es una capa de contexto en la pila de capas del área U. Se añade capa al llegar una interrupción, hacer una llamada al sistema o salir en un cambio de contexto; y se extrae en los tres retornos simétricos. Con seis niveles de interrupción hay un máximo de ocho capas: una para modo usuario, una para llamada al sistema y seis para los niveles de interrupción. Imagina la secuencia paso a paso: en modo usuario haces una llamada al sistema y se apila la capa cero; mientras estás dentro llega una interrupción de disco más prioritaria y se apila la capa uno; si durante la rutina del disco llega una interrupción de reloj aún más prioritaria, se apila la capa dos. Al terminar cada rutina, todo se desapila en orden inverso hasta volver al modo usuario con la pila del núcleo vacía.

Salvar y restaurar suele ir en hardware o microcódigo. Además, para una vuelta abortiva el núcleo usa sus algoritmos internos set jump y long jump, distintos de los de la librería C. Un cambio de contexto ocurre por cinco causas: dormir esperando evento, ejecutar exit, agotar el cuanto en modo usuario, o volver de llamada al sistema o de interrupción habiendo otro proceso más prioritario. Antes de cambiar de contexto, el núcleo debe garantizar la consistencia de todas sus colas y bloqueos.

## Tratamiento de interrupciones y llamadas al sistema

Primera gran trampa sobre interrupciones: no las atienden procesos independientes del núcleo, sino rutinas del núcleo dentro del contexto del proceso actualmente en ejecución, aunque no tenga relación con el dispositivo. Por eso el tiempo se carga a su cuanto y un manejador defectuoso podría dañar su contexto.

Si la prioridad de la interrupción entrante supera la prioridad actual del procesador, se ejecuta int hand en cinco pasos: salva el contexto, eleva la prioridad actual para enmascarar niveles iguales o inferiores, obtiene el vector de interrupción, invoca al manejador y restaura el contexto junto con la prioridad previa.

Las llamadas al sistema son síncronas. El programa apila parámetros y llama a una función de la librería C, que carga el identificador de la llamada en el registro cero y ejecuta la instrucción trap para pasar a modo núcleo y lanzar syscall. Este consulta la tabla de llamadas, copia parámetros a la pila del núcleo, salva el contexto con set jump y ejecuta la rutina. Al acabar revisa el indicador de error del área U: si hubo fallo, pone el código de error en el registro cero salvado y activa el bit de acarreo en el registro de estado salvado; si fue bien, coloca el resultado en los registros cero y uno y apaga el bit de acarreo. Al volver a modo usuario, la librería C comprueba el bit de acarreo: si vale uno, copia el registro cero a la variable global errno y devuelve menos uno al programa. Para imprimirlo en C usa strerror o perror, nunca la obsoleta tabla sys err list.

## Estados del proceso y las anomalías del estado dormido

En SVR2 y SVR3 existen exactamente ocho estados oficiales, aunque una errata en la introducción del texto mencione nueve. Son: ejecutándose en modo usuario, ejecutándose en modo núcleo, preparado en memoria principal, dormido en memoria principal, preparado en memoria secundaria, dormido en memoria secundaria, creado tras fork sin estar preparado ni dormido, y zombi tras exit hasta que el padre recoge su estado. Variantes como BSD 4 y SVR4 añaden parado o suspendido y dormido y parado. Ten en cuenta además que el propio proceso controla muy pocas transiciones: puede crear hijos con fork, entrar a modo núcleo con una llamada al sistema y terminar con exit, pero todo lo demás obedece reglas rígidas del núcleo.

Un proceso entra al estado dormido en memoria principal siempre desde ejecución en modo núcleo, al esperar un recurso ocupado, una transferencia de entrada y salida o un fallo de página. Se anota en la lista de dormidos asociado a una dirección virtual llamada canal de dormir. Aquí surgen dos anomalías clásicas en sleep y wakeup: primero, al liberarse el recurso se despierta a todos los procesos de ese canal aunque solo uno lo aproveche y el resto vuelva a dormir; segundo, eventos distintos como fin de entrada y salida y desbloqueo de buffer pueden compartir la misma dirección de canal.

Por último, en BSD cuatro punto tres el umbral p zero vale veinticinco, y recuerda que a menor número, mayor prioridad. Con prioridad numérica menor o igual que veinticinco, el sueño es no interrumpible por señales, usado en esperas cortas como disco, nodo i o swapper. Con valor mayor que veinticinco, es interrumpible por señales, propio de esperas largas como teclado, tubería o espera de hijos.

## Resumen flash

Quédate con cinco claves de examen. Primera: solo datos y pila cambian de tamaño con grow reg; código y memoria compartida son fijos. Segunda: set uid como root altera real y efectivo sin retorno, mientras set euid permite volver; y el núcleo nunca accede al espacio de otro proceso, solo al área U activa vía la variable u. Tercera: la parte dinámica del contexto incluye registros, pila del núcleo y pila de capas. Cuarta: las interrupciones son rutinas en el contexto del proceso actual y las llamadas al sistema devuelven errores mediante el bit de acarreo hacia errno y menos uno. Quinta: hay ocho estados en SVR3 y se duerme siempre desde modo núcleo, siendo no interrumpible si la prioridad numérica no supera veinticinco.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas al estilo de la UNED.

Primera. Un programa de root con bit set UID llama a set uid con el identificador de un usuario normal. Podrá volver después a privilegios de root. Tómate unos segundos para pensarlo... ... No, porque con usuario efectivo cero la llamada set uid cambia también el usuario real de forma irreversible; tendría que haber usado set euid.

Segunda. Si una máquina tiene seis niveles de interrupción, cuál es el máximo de capas en la pila de capas de contexto. Piénsalo... ... Exacto, ocho capas: usuario, llamada al sistema y hasta seis niveles de interrupción.

Tercera. Cómo sabe la librería C que una llamada al sistema ha fallado tras volver del núcleo. Un segundo... ... Muy bien: comprueba que el bit de acarreo está activado, copia el código del registro cero a errno y retorna menos uno.

Cuarta. Un proceso espera entrada por teclado de terminal y recibe una señal. Su sueño es interrumpible o no interrumpible. Piénsalo... ... Correcto, interrumpible, porque la espera de terminal tiene prioridad numérica mayor que el umbral veinticinco.

Hasta aquí el Episodio 3. Repasa el diagrama de punteros entre tabla de procesos, área U y tablas de regiones en tus apuntes, y nos escuchamos en el próximo episodio con fork, exec y señales. Ánimo, lo llevas genial.
