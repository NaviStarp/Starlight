---
title: EP08 - Sistemas de archivos en UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - podcast
---

# Episodio 8. Sistemas de archivos en UNIX

Bienvenido o bienvenida a este repaso de Diseño y Administración de Sistemas Operativos. Hoy abordamos el Tema 8, Sistemas de archivos en UNIX, un capítulo esencial y muy preguntado en los exámenes de la UNED. Aquí confluyen la filosofía clásica de UNIX, donde hasta discos e impresoras se tratan como archivos, y la ingeniería del núcleo: caché de buffers, interfaz de nodo virtual y direccionamiento de bloques en System V. Ponte cómodo y vamos a dejarlo claro.

## Mapa del episodio

Recorreremos cinco bloques: primero, evolución histórica, ficheros especiales, montaje y enlaces; segundo, caché de buffers de bloques y sus excepciones; tercero, interfaz nodo virtual y sistema de archivos virtual en System V Release 4; cuarto, sistema clásico System V, direccionamiento por nodo índice y f s c k; y quinto, F F S y sistemas modernos.

## Ficheros especiales, montaje y enlaces

Un sistema de archivos abstrae el almacenamiento físico como una jerarquía lógica de archivos y directorios. En UNIX evolucionó desde s 5 f s de System V hasta F F S o U F S de B S D, sistemas distribuidos como N F S o R F S, formatos ajenos como FAT, la capa nodo v y s f v de System V Release 4, y sistemas modernos como ext3, ext4, Btrfs, Z F S o HAMMER.

En UNIX todo objeto de entrada y salida se generaliza como archivo: ficheros ordinarios, directorios, enlaces simbólicos, tuberías, conectores y periféricos comparten descriptores y llamadas como read o write, aunque no todos admitan acceso aleatorio y se compruebe su tipo con f stat. Los periféricos residen como ficheros especiales en el directorio dev. Se dividen en dispositivos modo bloque, como discos y lectores ópticos que pasan por la caché de buffers, y modo carácter, como terminales o impresoras sin caché de buffers, además de pseudodispositivos sin hardware físico como dev mem. El nodo índice de un dispositivo no guarda bloques de datos, sino el número principal o major, que elige el controlador, y el secundario o minor, que identifica la unidad. Trampa clásica de examen: los números principales de modo bloque y carácter son independientes, así que el cinco en bloque puede ser un disco duro y en carácter una impresora. El núcleo los indexa en tablas separadas, b dev s w y c dev s w, con punteros a rutinas como d open, d close, d read y d write. En un read sobre dispositivo, el núcleo sigue primero el descriptor, verifica el modo y bloquea el nodo índice en memoria de forma genérica; después usa el número principal en c dev s w, pasa el secundario y ejecuta d read del driver antes de desbloquear.

Respecto al almacenamiento, un disco físico es un vector de bloques físicos y un disco lógico una secuencia lineal traducida por el driver. Con f disk creamos particiones, incluida la partición activa de arranque y el área de intercambio o swap. Recuerda que solo los dispositivos modo bloque pueden alojar un sistema de archivos UNIX mediante newfs o mkfs. El árbol único que cuelga de la raíz se forma montando sistemas secundarios sobre un directorio llamado punto de montaje, cuya raíz oculta el contenido previo hasta desmontar con u mount. Montar aporta espacio homogéneo y mantenimiento independiente, pero un archivo no puede rebasar el espacio de su propio sistema ni los enlaces duros o renombrados pueden cruzar sistemas distintos.

Segunda trampa clásica: no confundas etc fstab con etc mtab. El archivo etc fstab es la tabla de montaje de inicio al arrancar y apagar; ni mount ni u mount la tocan, así que debes editarla para montajes permanentes. En cambio, etc mtab refleja los montajes actuales en ejecución, sí la actualizan mount y u mount, y mount sin argumentos la muestra. Hoy etc fstab usa identificadores UUID consultables con b l k i d en vez de dev s d a, opciones como defaults que activa lectura, escritura, ejecución y bits set UID y set GID, y sistemas virtuales como proc, creado en System V Release 4 sustituyendo a p trace. La llamada mount clásica recibe dispositivo, directorio y flags donde el bit cero a uno indica solo lectura, mientras System V Release 4 añade tipo, puntero a datos extra y longitud.

Cerramos el bloque con los enlaces. Un enlace duro es solo una entrada de directorio que apunta al mismo nodo índice e incrementa su contador de enlaces; no gasta bloques extra, no cruza sistemas de archivos ni apunta a directorios para evitar ciclos. Trampa de cuotas: si otro usuario crea un enlace duro a tu fichero y tú borras el tuyo, el fichero sigue vivo cargándose a tu cuota. Por el contrario, un enlace simbólico nacido en B S D cuatro punto dos es un fichero propio con nodo índice de tipo V L N K que almacena la ruta hacia el destino. Cruza sistemas de archivos, apunta a directorios o rutas inexistentes y se rompe si mueves el original. Sus permisos mostrados en listado largo son meramente simbólicos; mandan los del destino y c h mod modifica el destino.

## La caché de buffers de bloques

Leer un bloque de quinientos doce bytes del disco tarda milisegundos, frente a microsegundos en RAM, mil veces menos. Por eso los UNIX clásicos como System V Release 3 destinan cerca del diez por ciento de la memoria a la caché de buffers de bloques, mientras System V Release 4 y SunOS cuatro en adelante la integraron con la paginación.

Cada buffer tiene cabecera struct buf y copia del bloque. El núcleo los organiza en dos listas circulares doblemente enlazadas con buffer mudo: colas hash indexadas por dispositivo y bloque para búsquedas rápidas, y la lista libre L R U donde la cabeza guarda el buffer usado menos recientemente, primer candidato a reutilizar, y el final recibe los recién liberados.

Frente a la escritura inmediata o write through, pésima porque un tercio de las operaciones son escrituras y muchas son temporales, UNIX aplica post-escritura o write back: al modificar un bloque en caché se marca sucio con el indicador b del w r i y solo se escribe a disco cuando toca reciclarlo. La sincronización usa b busy para bloquear y b wanted para dormir a procesos en espera, desactivando interrupciones de disco al adquirir un buffer.

Trampa estrella del bloque: la lista libre L R U tiene dos excepciones. Primera, un buffer inválido por error o archivo borrado o truncado se inserta en la cabeza de la lista libre, no al final, pues no volverá a usarse. Segunda, un buffer sucio con b del w r i que llega a la cabeza se envía al driver y, al terminar limpio, se reinserta en la cabeza de la lista libre, no al final, ya que recorrió toda la cola sin ser reclamado. La caché reduce drásticamente las lecturas y escrituras a disco, pero arriesga pérdida de datos ante un corte antes de sincronizar, implica doble copia hasta el usuario y sufre vaciado de caché en lecturas secuenciales enormes que no se reúsan, algo que Veritas VxFS evita desactivando la caché bajo demanda.

## La interfaz de nodo virtual y sistema de ficheros virtual

En System V Release 4 se adopta la interfaz nodo virtual y sistema de archivos virtual, nodo v y s f v, creada por Sun Microsystems para separar lo independiente del formato concreto. Permite soportar simultáneamente sistemas locales como s 5 f s o u f s, formatos ajenos como FAT y sistemas distribuidos como N F S bajo un árbol homogéneo y extensible. Se implementa con programación orientada a objetos en C: estructuras con campos públicos más un puntero a tablas de funciones virtuales, actuando cada sistema concreto como subclase con su tabla de métodos y datos privados mediante un puntero opaco.

Hay dos clases centrales. La clase struct vnode o nodo v representa un fichero activo y guarda tipo, banderas como V R O O T si es raíz montada, contador de referencias v count, puntero v vfsp a su sistema, puntero v vfsmountedhere si es punto de montaje, páginas residentes v page, datos privados v data y el puntero v op a la tabla vnodeops de operaciones virtuales. La clase struct vfs o s f v representa un sistema montado; forman una lista enlazada desde rootvfs con vfs next, vector vfsops, datos privados vfs data y el nodo v cubierto en vfs vnodecovered. Todos los tipos soportados figuran en la tabla global v f s s w.

Al abrir un fichero con open se enlazan tres niveles: la tabla de descriptores del proceso con banderas como f close exec, el objeto global de fichero abierto struct file con desplazamiento de lectura y escritura, modo y contador de referencias compartido tras dup o fork, y el nodo v.

Pregunta clave de examen: distingue bloqueo de contador de referencias v count. El bloqueo da exclusividad durante una operación puntual; v count garantiza la persistencia del nodo v en memoria mediante v n hold y v n rele mientras siga abierto, sea directorio actual, punto de montaje o esté en análisis de ruta. Así, si un fichero abierto se borra del directorio con unlink, desaparece su nombre para nuevas aperturas, pero sigue existiendo mientras v count sea mayor que cero; solo al cerrarse la última referencia se invoca v o p inactive para liberar el nodo índice y los bloques.

Para traducir rutas a nodo v, lookuppn avanza componente a componente desde la raíz o el directorio actual. Si topa con dos puntos en una raíz montada con V R O O T sube por vfs vnodecovered; si halla un punto de montaje baja por v vfsmountedhere y vfs root; si encuentra un enlace simbólico lo expande con v o p readlink; y para cada nombre llama a v o p lookup, que consulta antes la caché global L R U de nombres en directorios evitando lecturas de disco. Al montar, v f s mount valida permisos, crea vfs data e inicializa el nodo v raíz accesible vía v f s root.

## El sistema de archivos System V y la herramienta fsck

Bajamos al clásico s 5 f s de System V. La partición usa bloques fijos de quinientos doce, mil veinticuatro o dos mil cuarenta y ocho bytes en cuatro zonas secuenciales: bloque de arranque, un único superbloque, lista lineal fija de nodos índice dinode de sesenta y cuatro bytes y bloques de datos. Los directorios tienen entradas de dieciséis bytes: dos para el número de nodo índice, limitando a sesenta y cinco mil quinientos treinta y cinco ficheros al ser cero libre, y catorce para el nombre, aunque en memoria dirent admita más. Punto y dos puntos en la raíz tienen nodo índice dos.

Cada dinode almacena modo donde cero es libre, enlaces, usuario y grupo, tamaño, generación, tres fechas y el array d i addr. Distingue las fechas: a time es último acceso, m time modificación de datos, y c time modificación del propio nodo índice con c h mod o c h own.

Trampa numérica estrella: d i addr ocupa treinta y nueve bytes con trece entradas de tres bytes en disco, expandidas a cuatro en memoria. Pese a una errata en cierto resumen del libro que cita nueve, son diez entradas directas de la cero a la nueve, la diez indirecta simple, la once doble y la doce triple. Con bloque de un kilobyte y direcciones de cuatro bytes caben doscientas cincuenta y seis direcciones por bloque: las diez directas cubren diez kilobytes, la simple doscientos cincuenta y seis kilobytes, la doble sesenta y cuatro megabytes y la triple dieciséis gigabytes. Para traducir un desplazamiento lógico en bytes, el bloque lógico es la parte entera de dividirlo por el tamaño de bloque y el desplazamiento interno es el resto. Recuerda: hallar un bloque en indirección triple requiere en el peor caso cuatro lecturas de disco, nodo índice más tres bloques indirectos, aunque la caché ayude en lecturas secuenciales. Las entradas a cero crean huecos sin gasto físico en ficheros dispersos.

El superbloque guarda una lista parcial de nodos índice libres que recarga desde el nodo recordado, y una lista enlazada completa de bloques libres. En memoria los nodos activos o nodos i m se buscan con i get en colas hash y al quedar inactivos no siguen L R U puro: si v page está vacía van a la cabeza de la lista libre, pero si conservan páginas en memoria pasan al final para aprovecharlas. Sus defectos son tener un único superbloque vulnerable, segregar nodos índice de datos, carecer de localidad, desordenar bloques libres y desperdiciar medio bloque por fichero.

Ante caídas, demonios como syncer o update llaman periódicamente a sync para volcar la caché. Tras un fallo, f s c k revisa diez inconsistencias y traslada los ficheros huérfanos sin directorio padre a lost and found nombrados por su número de nodo índice.

## De FFS a los sistemas de archivos modernos

Para superar a s 5 f s nació en B S D cuatro punto dos el Fast File System o F F S, adoptado en System V Release 4 como u f s, aprovechando la geometría del disco en platos, pistas, sectores y cilindros. Divide la partición en grupos de cilindros o extents con mapas locales y copias rotadas del superbloque.

Usa bloques de al menos cuatro kilobytes, alcanzando cuatro gigabytes con solo dos indirecciones, y los divide en hasta ocho fragmentos de mínimo quinientos doce bytes con mapa de bits. Solo el último bloque de un fichero admite fragmentos contiguos de un mismo bloque físico, y únicamente en bloques directos para evitar copias continuas al crecer. Sus cinco reglas de asignación agrupan nodos índice de un directorio, separan subdirectorios nuevos en otro grupo, juntan datos con su nodo índice, cambian de grupo cada cuarenta y ocho kilobytes correspondientes a doce directas de cuatro kilobytes y luego cada megabyte, y aplican entrelazado rotacional. Reserva un diez por ciento solo para root para evitar degradación. Suma nombres de doscientos cincuenta y cinco caracteres, enlaces simbólicos, rename atómico y cuotas con límite suave y duro, bajando el desperdicio medio a medio fragmento.

Los sistemas modernos aportan tres avances. Primero, transacciones y registro por diario o journaling en ext3, ext4 y ReiserFS, anotando cambios antes de aplicarlos para recuperarse al instante tras cortes eléctricos. Segundo, copy on write con instantáneas o snapshots en Btrfs, Z F S y HAMMER: escriben en bloques nuevos propagando punteros en transacciones con sumas C R C o hash. Trampa de examen: una instantánea reside en el mismo disco físico, así que no sustituye a una copia de seguridad externa. Tercero, los espacios de almacenamiento o storage pools de Btrfs y Z F S, que agrupan varios discos físicos en un almacén compartido con redundancia RAID cinco o seis.

## Resumen flash

Quédate con cuatro ideas nucleares. Primera, los dispositivos en dev usan número principal y secundario en tablas separadas de bloque y carácter, y mount actualiza etc mtab mientras etc fstab solo rige el arranque. Segunda, la caché de buffers combina colas hash, lista libre L R U y post-escritura con el indicador de sucio, devolviendo a la cabeza buffers inválidos o sucios recién volcados. Tercera, la interfaz nodo v y s f v logra polimorfismo en C y mantiene vivo un fichero borrado pero abierto hasta que v count llega a cero. Cuarta, s 5 f s tiene diez directas y exige hasta cuatro lecturas en indirección triple; F F S mejora con grupos de cilindros y fragmentos; y los modernos culminan con journaling, copy on write y pools de almacenamiento.

## Mini-quiz de repaso

Cuatro preguntas rápidas para fijar conceptos.

Primera pregunta. Un proceso tiene abierto un fichero y otro lo borra con unlink. ¿Se liberan al instante sus bloques en disco? Tómate unos segundos para pensarlo. Exacto, no se liberan. Desaparece la entrada del directorio, pero mientras v count sea mayor que cero el fichero sigue vivo hasta cerrar la última referencia.

Segunda pregunta. En s 5 f s con caché vacía, ¿cuántas lecturas de disco exige en el peor caso hallar la dirección de un bloque en indirección triple? Piénsalo un momento. Muy bien, cuatro lecturas: el nodo índice más los tres niveles indirectos.

Tercera pregunta. Montas un disco manualmente con mount. ¿Se actualiza etc fstab o etc mtab? Tómate un instante. Correcto, etc mtab; etc fstab es solo para el arranque y ni mount ni u mount la modifican.

Cuarta pregunta. ¿Una instantánea en Z F S equivale a una copia de seguridad externa? Razónalo unos segundos. Justo, no equivale, porque vive en el mismo disco físico y si el disco falla se pierde todo.

Repasa un par de ejercicios numéricos de s 5 f s en papel y llegarás al examen con total seguridad. Mucho ánimo y hasta el próximo episodio.
