---
title: EP02 - Administración Básica del sistema operativo UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 2. Administración Básica del sistema operativo UNIX

Bienvenido o bienvenida de nuevo a Diseño y Administración de Sistemas Operativos. Si en el primer tema vimos la arquitectura interna de UNIX, hoy tomamos el mando del teclado. Aunque parezca un tema simple de comandos, en los exámenes de la UNED está lleno de preguntas quirúrgicas: qué ocurre al borrar un fichero en un directorio sin permiso de ejecución, por qué una variable local desaparece en un script, o cómo responde un proceso en segundo plano. Recorreremos el Tema dos con claridad, analogías y avisos directos de cada trampa.

## Mapa del episodio

Veremos seis bloques: acceso al sistema, consolas y órdenes básicas; usuarios, grupos y la trampa de permisos en directorios; programación en Bash con comodines, redirecciones, tuberías por dentro y variables; control de tareas en primer plano, segundo plano y detenidas; utilidades de sistema, compresión, software, red y arranque de Bash; y cierre con la función system en C y su errata del manual, antes del resumen flash y el mini-quiz.

## Acceso al sistema, consolas y primeros comandos

Los ejemplos del libro están hechos sobre GNU Linux, clon de UNIX conforme a POSIX con extensiones System cinco y BSD, bajo licencia pública general GPL del Proyecto GNU, acrónimo recursivo de GNU No es Unix.

UNIX es multiusuario y exige identificarse en dos pasos: nombre de usuario o login y contraseña o password, distinguiendo mayúsculas y minúsculas y ocultando la clave al teclearla. Distingue tres elementos: la consola del sistema es el monitor y teclado conectados directamente al equipo; las consolas virtuales permiten varias sesiones simultáneas cambiando con Alt más tecla de función en texto o Control más Alt más tecla de función en gráfico; y un terminal es una ventana gráfica que muestra una consola, como en X Windows.

El shell lee tus órdenes, busca ejecutables y los ejecuta suspendiéndose hasta que terminan. Su sintaxis es nombre de orden, opciones y parámetros. Las opciones cortas llevan un guion y se agrupan en cualquier orden, igual da ls menos a menos ele menos ese que ls menos als; las largas llevan doble guion, como doble guion inode. Ojo: el nombre cuenta como un parámetro más en argc en C y en dólar cero, aunque dólar almohadilla en Bash excluye a dólar cero.

Atajos clave: clear o Control más ele limpia lo visible sin borrar historial; Control más u borra la línea; Control más doble uve borra una palabra; Control más ce mata la orden; y Control más zeta la suspende.

Para archivos recuerda: pwd muestra el directorio actual; cd cambia con ruta absoluta, relativa, dos puntos al padre, guion al anterior o sin argumentos al inicial. Con ls listas: menos F marca directorios con barra y ejecutables con asterisco; menos ele saca formato largo; menos i o doble guion inode muestra el nodo i; menos erre invierte el orden; y menos a muestra ocultos que empiezan por punto. Creas directorios con mkdir, ficheros vacíos con touch, copias con cp y mueves o renombras con mv. Para borrar, rm no pide confirmación por defecto; menos i confirma y menos erre borra recursivamente. Trampa clásica: rmdir solo borra directorios vacíos. Para leer, cat vuelca todo o lee entrada estándar sin argumentos, y more pagina con espacio, retrocede con be y sale con cu.

Para ayuda usas man o info; si un nombre coincide entre orden y llamada al sistema, como mount, indica sección: man dos mount. Editas en consola con vi o nano, y en gráfico con gedit o KWrite. Para salir con seguridad usa shutdown, que apaga o reinicia; halt y poweroff apagan rápido y reboot reinicia. Cuidado: exit o Control más de solo cierran el intérprete, no apagan el ordenador.

## Gestión de usuarios, grupos y permisos de acceso

El superusuario root tiene control total y su prompt muestra almohadilla frente al dólar del usuario normal. Con sudo ejecutas órdenes concretas como root sin cambiar de sesión, previa configuración en etc sudoers.

Las cuentas viven en etc passwd en líneas de siete campos separados por dos puntos: login único de hasta ocho caracteres con letras, dígitos, guion bajo y punto; contraseña, habitualmente una equis que remite a etc shadow, legible solo por root; uid numérico; gid principal; nombre completo; directorio inicial; y shell inicial como bin bash. No toques las cuentas extrañas de servicios instalados. Para deshabilitar temporalmente una cuenta sin borrarla, antepón un asterisco a su clave cifrada. Gestiona siempre con useradd o adduser, userdel o deluser, usermod, passwd y addgroup o groupadd en vez de editar a mano.

Los grupos están en etc group con cuatro campos: nombre, clave normalmente con asterisco o equis hacia etc gshadow, gid y lista de miembros adicionales. En etc gshadow, asterisco indica sin clave y exclamación impide acceder con newgrp.

Entremos en la máscara simbólica de ls menos ele, diez caracteres de ese nueve a ese cero. Ese nueve indica tipo: guion ordinario, de directorio, ce carácter, be bloque, pe FIFO, ele enlace simbólico y ese socket. Siguen tres ternas para propietario, grupo y otros: lectura erre, escritura doble uve y una tercera posición para ejecución equis y los bits especiales set UID en ese seis, set GID en ese tres y sticky bit en ese cero.

Regla visual: van en minúscula, ese o te, si tienen equis activo, y en mayúscula, ese mayúscula o te mayúscula, si falta la equis. En octal de cuatro dígitos, eme tres suma cuatro por set UID, dos por set GID y uno por sticky bit; eme dos, eme uno y eme cero suman cuatro, dos y uno por lectura, escritura y ejecución, valiendo cero las mayúsculas. Al crear archivos, el núcleo aplica una operación Y entre el modo solicitado y la negación de umask. Con chmod cambias permisos en octal o simbólico usando u, g, o, a y más, menos o igual. Trampa: chmod o más ese no hace nada porque en otros corresponde sticky bit con te.

Llegamos a la trampa estrella: permisos en ficheros frente a directorios. Un directorio es una lista de nombres. Sobre un fichero, lectura muestra contenido, escritura lo modifica sin poder borrarlo, y ejecución lo ejecuta. Sobre un directorio, lectura lista nombres con ls; escritura crea, renombra o borra archivos dentro aunque sean de otro usuario, salvo con sticky bit donde solo dueño o root borran; y ejecución permite entrar con cd y acceder a atributos y datos internos.

Repasa tres casos trampa: lectura y escritura sin ejecución deja hacer ls a secas, pero falla cd, ls menos ele y abrir archivos. Sin lectura pero con escritura y ejecución impide ls, pero deja hacer cd y borrar o leer un fichero si sabes su nombre exacto. Solo ejecución no deja listar ni crear, pero deja leer carta punto te equis te con cat si conoces su nombre. Y aunque un fichero tenga permisos totales, nadie llega sin ejecución en toda su ruta.

## El intérprete de comandos y programación en Bash

Los cuatro intérpretes del tema son Bourne shell en bin sh, C shell o csh parecido a C, Bash o Bourne Again Shell como estándar en GNU Linux, y Tcsh basado en TENEX. Comparten sintaxis básica pero difieren en programación.

El shell expande los comodines antes de ejecutar: asterisco equivale a cualquier cadena incluso vacía; interrogación equivale a un único carácter, así que Descarga interrogación casa con Descargas pero no con Descargados punto te equis te; y corchetes eligen un carácter del conjunto indicado.

Con redirecciones, mayor que sobrescribe salida estándar, doble mayor que añade al final, menor que redirige entrada estándar y dos mayor que redirige errores, por ejemplo a dev null. El punto y coma encadena órdenes seguidas y la barra vertical crea una tubería o pipe. Mecanismo interno fijo de examen: el shell llama a pipe, crea dos hijos con fork, redirige salida estándar del primero a escritura del pipe y entrada estándar del segundo a lectura con dup o dup dos, y ejecuta cada orden con exec.

Los alias temporales de sesión se crean con alias nombre igual definición entre comillas simples, se listan con alias y se borran con unalias.

Un shell script es un texto con permiso de lectura y ejecución. Ventajas frente a compilados: portabilidad sin recompilar y lectura sencilla. Inconvenientes: lentitud y código visible. Lleva comentarios con almohadilla y primera línea shebang con almohadilla exclamación y ruta del intérprete para lanzar un subshell.

Distinción clave: las órdenes internas como cd, pwd, read o export viven dentro del shell y no crean proceso; las externas como ls o mkdir buscan un ejecutable y lanzan un hijo con fork más exec. El shell comprueba primero si es interna y si no busca en PATH, lista de directorios separados por dos puntos usada solo para órdenes externas, nunca para ficheros ordinarios. Igualmente, las variables locales, listadas con set, solo existen en el shell actual; las de entorno, listadas con env, se copian a los hijos. Para que un subproceso vea tu variable debes usar export. Lees con dólar variable, borras con unset y miras el retorno de la última orden en dólar interrogación, siendo cero el éxito.

Tres trampas al programar en Bash: no pongas espacios junto al igual al asignar o Bash buscará un comando llamado como tu variable; la sustitución de comandos con comillas invertidas o dólar paréntesis corre en un subshell y una variable inexistente se expande a vacío, depurándose con echo, bash menos equis o set menos equis y más equis; y los saltos de línea Windows provocan intérprete erróneo y marcas de control eme en cat menos e, reparables quitando el retorno de carro con tr. Recuerda que if cierra con fi, case con esac, los enteros usan doble paréntesis o expr frente a bc para decimales, y dólar exclamación guarda el PID del último proceso en segundo plano.

## Control de tareas y procesos en ejecución

Con ps ves tus procesos: PID, TTY, tiempo y comando. Con ps aux en BSD o ps menos e f en System cinco ves todos los procesos con CPU y memoria; top actualiza cada cinco segundos; y jobs menos ele muestra las tareas del shell con número de tarea y PID.

Solo hay un proceso en primer plano dueño de teclado y pantalla. Terminar una orden con ampersand la envía a segundo plano mostrando número de tarea entre corchetes y PID. Dos trampas clásicas: un proceso en segundo plano sigue escribiendo en pantalla si no rediriges su salida estándar, y es inmune a Control más ce.

Distingue tres estados: Control más ce mata el proceso de forma irreversible; Control más zeta lo deja en estado stopped sin usar CPU aunque en memoria o intercambio, reanudable con fg en primer plano o bg en segundo plano usando porcentaje y tarea; y en segundo plano sigue en estado running. Para terminar procesos usas kill con PID o porcentaje y tarea, mandando SIGTERM por defecto, kill menos nueve para SIGKILL o pkill por nombre.

## Herramientas del sistema, software, red y arranque de Bash

En información y búsqueda destacan date, cal, uptime, who, whoami, uname menos a para el núcleo, y proc cpuinfo o proc meminfo. No confundas df, espacio libre en discos, con du, uso por directorios; free muestra RAM e intercambio; whereis localiza binario, fuente y manual, mientras which busca el ejecutable en PATH. Además, find busca archivos en directorios y grep busca texto dentro de ficheros.

Con tar usas ce para crear, equis para extraer y efe para el archivo. Sin más solo empaqueta; zeta comprime con gzip en tar punto gz y jota con bzip dos en tar punto bz dos. Comprimes sueltos con gzip y descomprimes con gzip menos de.

Desde código fuente instalas con configure, make y make install. Los binarios precompilados van a usr local u opt y al PATH. Los gestores resuelven dependencias: rpm en Red Hat, apt o dpkg en Debian y pkgtool o installpkg en Slackware.

En red se identifica por IP o nombre vía etc hosts, editable solo por root, o DNS, usando ping y nslookup. Distingue herramientas cifradas como ssh, scp y sftp frente a inseguras en texto plano como telnet, rlogin, remsh, rcp y ftp. Copiar por red exige lectura en el archivo, lectura y ejecución en los directorios de la ruta y cuenta remota.

Cerramos con el arranque de Bash, puro oro para el examen. Si es login shell, argumento cero con guion o doble guion login, lee etc profile y luego únicamente el primer fichero legible entre punto bash profile, punto bash login y punto profile, además de punto bash logout al salir; doble guion noprofile lo evita. Si es interactivo no login, lee etc bashrc si existe y punto bashrc, evitable con doble guion norc o sustituible con doble guion rcfile. Y si es no interactivo, como en un script, lee solo el fichero apuntado por BASH ENV sin usar PATH.

## La función system y las trampas finales del tema

El tema cierra con la función C system en stdlib punto h, que ejecuta una orden invocando a bin sh y esperando a que termine.

Atención a sus retornos por una imprecisión famosa del libro. Según POSIX, system devuelve menos uno si falla fork o wait al crear o esperar al hijo, devuelve un estado codificado tipo wait cuyo código de salida extraído con WEXITSTATUS vale ciento veintisiete si falla la ejecución de bin sh en el hijo, y si la orden corre devuelve su estado de terminación en formato wait (cero si éxito). El libro impreso acierta asociando ciento veintisiete al fallo de bin sh pero omite la codificación de wait, y yerra en menos uno al atribuirlo a un error de la orden en vez de a un fallo de fork o wait. Conocer la regla real y esa errata te blinda en el examen.

## Resumen flash

Llévate cinco ideas esenciales. Primera: etc passwd guarda siete campos donde equis remite a etc shadow, y anteponer un asterisco a la clave deshabilita cuentas temporalmente. Segunda: en directorios, lectura lista nombres, escritura crea o borra entradas salvo sticky bit, y ejecución permite entrar y acceder a los ficheros; en permisos simbólicos, las mayúsculas ese o te delatan falta de ejecución. Tercera: una tubería conecta dos hijos mediante pipe, fork, dup o dup dos y exec; las internas no crean procesos y solo las variables exportadas pasan a hijos. Cuarta: un proceso con ampersand conserva salida estándar si no se redirige y resiste a Control más ce, mientras Control más zeta lo detiene hasta usar bg o fg. Quinta: Bash lee profile en login shell, bashrc en interactivo normal y BASH ENV en no interactivo, mientras system devuelve menos uno si falla fork o wait y un estado tipo wait con código ciento veintisiete si falla bin sh.

## Mini-quiz de repaso

Pon a prueba tu recuerdo activo con cuatro preguntas de examen.

Primera. Un directorio secretos tiene lectura y escritura para el dueño pero sin ejecución, y dentro hay un fichero con permisos totales. ¿Funciona ls secretos? ¿Y cd secretos o cat sobre el archivo? Tómate unos segundos para pensarlo... ... Exacto. El ls a secas muestra el nombre porque tienes lectura sobre la lista del directorio, pero cd, ls menos ele y cat fallan por faltar ejecución para atravesarlo.

Segunda. En Bash defines MI VAR igual hola sin export y lanzas un script externo que imprime dólar MI VAR. ¿Qué imprime? Tómate unos segundos para pensarlo... ... Muy bien, no imprime nada. Las variables locales no pasan al entorno de subprocesos externos salvo que uses export.

Tercera. Lanzas una orden con ampersand y pulsas Control más ce al ver que escribe en pantalla. ¿Se detiene? ¿Cómo la paras? Tómate unos segundos para pensarlo... ... Correcto, no se detiene porque en segundo plano es inmune a Control más ce y conserva salida estándar salvo redirección. Debes usar kill con su PID o porcentaje y tarea, o traerla con fg para cortarla.

Cuarta. Entras por ssh en un login shell y en tu directorio existen punto bash profile y punto profile. ¿Cuál ejecuta tras etc profile? Tómate unos segundos para pensarlo... ... Exacto, ejecuta solo punto bash profile porque de los tres posibles en el directorio personal lee únicamente el primero que exista, e ignora punto profile.

Repasa lo que hayas dudado, descansa un momento y nos escuchamos en el Episodio tres para entrar en la arquitectura del núcleo y sus procesos. ¡Mucho ánimo!
