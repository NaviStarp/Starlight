---
title: Tema 2. Administración Básica del sistema operativo UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - unix
---

# Tema 2. Administración básica del sistema operativo UNIX

:::note[Contexto y licencia de GNU/Linux]
Los ejemplos del libro están realizados sobre **GNU/Linux** (clon de UNIX conforme a POSIX con extensiones System V y BSD), distribuido bajo licencia **GPL** (*General Public License*, licencia pública del Proyecto **GNU**, acrónimo recursivo de *«GNU No es Unix»*).
:::

***

## 1. Consideraciones iniciales: acceso, consolas e intérpretes

### 1.1 Acceso al sistema

UNIX es multiusuario y requiere identificación en dos pasos (distingue **mayúsculas y minúsculas**):

1. **Nombre de usuario (`login`)**: identifica al usuario ante el sistema (`hostname login: usuario`).
2. **Contraseña (`password`)**: clave personal secreta (no se muestra al teclearla por seguridad).

### 1.2 Consolas virtuales y terminales

* **Consola del sistema**: monitor y teclado conectados directamente al sistema.
* **Consolas virtuales**: permiten varias sesiones activas simultáneas:
  * En modo texto: `Alt + F[n]` (`Alt + F1`, `Alt + F2`...).
  * Desde un entorno gráfico: suele ser `Ctrl + Alt + F[n]`.
* **Terminal**: programa que muestra una consola dentro de una ventana de la interfaz gráfica (ej. X Windows).

### 1.3 Intérpretes de comandos (*shell*)

Programa de utilidad que lee órdenes del usuario, busca sus ejecutables y los ejecuta (suspendiendo su propia ejecución hasta que terminan).

Formato general de una orden:

```bash
nombre_orden -opciones parámetro1 parámetro2 ... parámetroN
```

* Las **opciones** modifican el comportamiento por defecto (prefijo `-` en forma corta, `--` en forma larga; las cortas de una letra pueden agruparse sin importar el orden: `ls -a -l -s` = `ls -als` = `ls -l --inode`).
* El nombre de la orden cuenta como un parámetro más en el total de parámetros (`argc` en C / `$0` en el shell; en Bash `$#` excluye `$0`).

**Atajos útiles en la línea de órdenes**:

* `clear` / `Ctrl + l`: limpia la pantalla (con `Ctrl+l` desaparece el contenido visible del terminal sin borrarlo).
* `Ctrl + u`: borra la línea actual.
* `Ctrl + w`: borra una palabra de la línea de órdenes.
* `Ctrl + c`: **interrumpe** (mata) la orden en ejecución.
* `Ctrl + z`: **suspende** la orden en ejecución.

***

## 2. Comandos de UNIX más comunes

### 2.1 Manejo de directorios y ficheros

| Comando | Función                                           | Sintaxis / Opciones destacadas en el tema                                                                                                                                                                                                                                                                             |
| ------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cd`    | Cambia el directorio de trabajo actual            | `cd ruta` (absoluta o relativa), `cd ..` (padre), `cd -` (directorio anterior), `cd` (directorio inicial, normalmente `/home/usuario`).                                                                                                                                                                               |
| `pwd`   | Muestra ruta absoluta del directorio actual       | `pwd`                                                                                                                                                                                                                                                                                                                 |
| `ls`    | Lista información de ficheros/directorios         | `ls [-opciones] [fichero(s)]`<br/>`-F`: tipo (`/` directorio, `*` ejecutable, nada ordinario)<br/>`-l`: listado largo (permisos, enlaces, propietario, grupo, tamaño, fecha, nombre)<br/>`-i` / `--inode`: nº de nodo-i en 1ª columna<br/>`-r`: invierte orden<br/>`-a`: muestra ficheros ocultos (empezados por `.`) |
| `mkdir` | Crea nuevos directorios                           | `mkdir dir1 dir2 ... dirN`                                                                                                                                                                                                                                                                                            |
| `touch` | Crea un fichero vacío                             | `touch fich1`                                                                                                                                                                                                                                                                                                         |
| `cp`    | Copia ficheros                                    | `cp fich1 ... fichN destino`                                                                                                                                                                                                                                                                                          |
| `mv`    | Mueve ficheros o cambia su nombre                 | `mv fich1 ... fichN destino` / `mv origen nuevo_nombre`                                                                                                                                                                                                                                                               |
| `rm`    | Borra ficheros (no pide confirmación por defecto) | `rm [-i] [-r] fich1 ... fichN`<br/>`-i`: pide confirmación<br/>`-r`: borra recursivamente directorio y todo su contenido                                                                                                                                                                                              |
| `rmdir` | Borra un directorio **solo si está vacío**        | `rmdir directorio`                                                                                                                                                                                                                                                                                                    |
| `cat`   | Muestra todo el contenido del fichero de una vez  | `cat fich1 ... fichN` (sin argumentos lee `stdin`)                                                                                                                                                                                                                                                                    |
| `more`  | Muestra el contenido pantalla a pantalla          | `more fich1 ... fichN` (`Espacio`: avanzar; `b`: página anterior; `q`: salir)                                                                                                                                                                                                                                         |

### 2.2 Ayuda, edición y salida del sistema

* **Ayuda**:
  * `man nombre`: abre el manual de ayuda (si el nombre coincide entre orden y llamada al sistema, se indica la sección: `man 2 mount` muestra la sección 2, llamada al sistema `mount`).
    * Estructura de una página `man`: nombre y nº sección, breve descripción, descripción detallada y opciones, ficheros necesarios, referencias afines, errores/detalles sorprendentes y autor.
    * Navegación: `Espacio` (siguiente parte), `b` (anterior), `Intro` (línea a línea), `q` (salir).
  * `info [nombre]`: manuales/libros info (sin argumentos muestra el índice).
* **Edición de ficheros**:
  * En línea de comandos: `vi`, `nano`.
  * En interfaz gráfica X: `gedit` (GNOME), `KWrite` (KDE).
* **Salir del sistema**:
  * `shutdown`: salida segura (permite especificar apagado o reinicio).
  * `halt` / `poweroff`: apagan rápidamente la computadora.
  * `reboot`: reinicia la computadora.
  * `exit` / `Ctrl + d`: cierra únicamente el intérprete de órdenes.

***

## 3. Gestión de usuarios y grupos

### 3.1 El superusuario `root` y `sudo`

* **`root`**: cuenta especial capaz de leer, modificar o borrar cualquier fichero, cambiar permisos y ejecutar programas especiales. Marcador del prompt: **`#`** para `root` frente a **`$`** para usuarios normales.
* **`sudo`**: permite ejecutar un comando con privilegios de `root` (previa contraseña y configuración en **`/etc/sudoers`**) sin cambiar de cuenta.

### 3.2 Ficheros de cuentas: `/etc/passwd` y `/etc/shadow`

Cada línea de **`/etc/passwd`** almacena 7 campos separados por `:`:

```text
sistemas:x:1000:1000:sistemas,,,:/home/sistemas:/bin/bash
```

1. **Nombre de usuario (`login`)**: único; admite letras, dígitos, `_` y `.` (longitud limitada normalmente a **8 caracteres**).
2. **Contraseña (`password`)**: normalmente **`x`**, indicando que la clave cifrada está en **`/etc/shadow`** (legible solo por `root`).
3. **Identificador de usuario real (`uid`)**: número único.
4. **Identificador de grupo real (`gid`)**: número único del grupo por defecto.
5. **Nombre real o completo del usuario**.
6. **Directorio de trabajo inicial** (normalmente `/home/usuario`).
7. **Intérprete de comandos inicial** (ej. `/bin/bash`).

:::note[Cuentas «extrañas» y bloqueo temporal]


* En `/etc/passwd` y `/etc/group` existen cuentas/grupos creados por programas instalados; **no conviene manipularlos**.
* Para **deshabilitar temporalmente** una cuenta sin borrarla: colocar **`*`** delante de la clave (en `/etc/shadow` o con `passwd -l` en sistemas modernos; en el texto figura sobre `/etc/passwd`: `sistemas:*x:...`).

:::

### 3.3 Comandos de gestión de usuarios y grupos

| Operación                                           | Comandos / Mecanismos en el texto                              |
| --------------------------------------------------- | -------------------------------------------------------------- |
| Crear cuenta de usuario (solo `root`)               | `useradd` o `adduser`                                          |
| Eliminar cuenta de usuario (solo `root`)            | `userdel` o `deluser`                                          |
| Modificar cuenta de usuario (solo `root`)           | `usermod` (mejor que editar `/etc/passwd` a mano)              |
| Cambiar contraseña propia (o de otro siendo `root`) | `passwd` (pide clave antigua y la nueva dos veces)             |
| Añadir grupo (solo `root`)                          | `addgroup` o `groupadd` (mejor que editar `/etc/group` a mano) |

### 3.4 Grupos: `/etc/group` y `/etc/gshadow`

Cada línea de **`/etc/group`** contiene 4 campos:

```text
adm:x:4:syslog,sistemas
```

1. **Nombre del grupo**.
2. **Clave encriptada de acceso al grupo**: suele ser `*` (sin clave) o **`x`** (redirige a **`/etc/gshadow`**).
3. **`gid`**: identificador numérico del grupo.
4. **Lista de `login`** de otros usuarios miembros del grupo (además de quienes tienen ese `gid` como principal en `/etc/passwd`).

En `/etc/gshadow`, `*` indica clave no establecida y `!` indica que no puede accederse al grupo mediante el comando `newgrp` (ej. `sistemas:!::`).

***

## 4. Configuración de permisos de acceso a un fichero

### 4.1 Máscara de modo simbólica (`ls -l`)

Tiene estructura **`s9 s8 s7 s6 s5 s4 s3 s2 s1 s0`** (10 caracteres):

* **`s9` (tipo de fichero)**:
  * `-`: fichero ordinario (regular)
  * `d`: directorio
  * `c`: especial modo carácter
  * `b`: especial modo bloque
  * `p`: FIFO o tubería
  * `l`: enlace simbólico
  * `s`: conector (*socket*)
* **`s8, s7` / `s5, s4` / `s2, s1`**: permisos de lectura (`r` o `-`) y escritura (`w` o `-`) para propietario, grupo y otros.
* **`s6`, `s3`, `s0`** (combinan permiso de ejecución con bits especiales `S_ISUID`, `S_ISGID`, `S_ISVTX`):

| Carácter           | Bit especial       | Con permiso `x` habilitado            | Sin permiso `x` (`-`)                 |
| ------------------ | ------------------ | ------------------------------------- | ------------------------------------- |
| `s6` (propietario) | `S_ISUID` (SETUID) | **`s`** (activo) / **`x`** (inactivo) | **`S`** (activo) / **`-`** (inactivo) |
| `s3` (grupo)       | `S_ISGID` (SETGID) | **`s`** (activo) / **`x`** (inactivo) | **`S`** (activo) / **`-`** (inactivo) |
| `s0` (otros)       | `S_ISVTX` (sticky) | **`t`** (activo) / **`x`** (inactivo) | **`T`** (activo) / **`-`** (inactivo) |

:::note[Conversión simbólica ↔ octal ( `M3M2M1M0`)

* `M3` se forma con los bits especiales de `s6`, `s3`, `s0` (`s`/`S` en `s6` = `4`, `s`/`S` en `s3` = `2`, `t`/`T` en `s0` = `1`).
* `M2`, `M1`, `M0` ponen `1` si está habilitado (`r`, `w`, `s`, `x`, `t`) y `0` si está deshabilitado (`S`, `T`, `-`).
* Ejemplos: `-rwsrwsrwt` = `7777`; `-rwSrwSrwT` = `7666`; `-rws--S--T` = `7700`; `-rw-r--r--` = `0644`.

:::

### 4.2 El comando `chmod`

```bash
chmod {u,g,o,a}{+,-,=}{r,w,x,s,t} <ficheros>
chmod [M3M2M1M0] <ficheros>
```

* **A quién afecta**: `u` (propietario), `g` (grupo), `o` (otros), `a` (todos; por defecto si se omite).
* **Operación**: `+` (añadir), `-` (quitar), `=` (asignar exactamente).
* **Permisos**: `r`, `w`, `x`, `s` (para `S_ISUID` con `u` y `S_ISGID` con `g`; ojo: `chmod o+s` **no hace nada**), `t` (para `S_ISVTX`).

### 4.3 Significado de permisos en ficheros vs. directorios (¡muy preguntado!)

Un directorio es un archivo cuyo contenido es la lista de nombres de ficheros que contiene.

| Permiso         | Sobre un archivo                                                | Sobre un directorio                                                                                                                 |
| --------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `r` (lectura)   | Ver su contenido (`cat`)                                        | Listar los nombres de los archivos que contiene (`ls`)                                                                              |
| `w` (escritura) | Modificar su contenido (o vaciarlo, no borrar el archivo en sí) | Modificar la lista de archivos: **crear, eliminar o renombrar** archivos contenidos (sin importar los permisos propios del archivo) |
| `x` (ejecución) | Ejecutar su contenido (binario o script)                        | **Entrar** en el directorio (`cd`) y operar sobre sus archivos/atributos (`ls -l`, `cat`)                                           |

:::note[Trampas de examen con permisos de directorios (Ejemplo 2.18 y 2.6.4)]


* **`drw-------` (sin `x`)**: puede listar nombres (`ls dir`), pero **falla** `ls -l dir`, `cd dir` y leer/modificar los archivos internos.
* **`d-wx------` (sin `r`, con `wx`)**: **no** puede listar el directorio (`ls dir`), pero **sí** puede entrar (`cd dir`) y leer, escribir, renombrar o borrar archivos cuyo nombre conozca.
* **`d--x------` (solo `x`)**: no puede ver ni modificar la lista de archivos, pero **sí** puede leer/modificar el contenido de un archivo dentro si conoce su nombre (`cat carta.txt`).
* Aunque un fichero tenga `-rwxrwxrwx`, nadie puede acceder a él si no tiene permiso de ejecución (`x`) en los directorios de su ruta (basta `drwx------` en el directorio de trabajo para impedir el acceso ajeno).

:::

***

## 5. Intérpretes de comandos: características y programación en Bash

### 5.1 Tipos de intérpretes de comandos

* **Bourne (`sh`, `/bin/sh`)**: sintaxis clásica de UNIX (System III).
* **C (`csh`, `/bin/csh`)**: sintaxis similar a C.
* **Bash (`Bourne Again Shell`, `/bin/bash`)**: equivalente a Bourne en GNU/Linux, con muchas características de C.
* **Tcsh (`/bin/tcsh`)**: versión extendida de C en GNU/Linux (la `t` viene de TENEX).

Para órdenes usuales (`cp`, `ls`...) la sintaxis es idéntica; las diferencias aparecen en programación avanzada del shell.

### 5.2 Comodines (expansión de comodines)

El intérprete sustituye los comodines por nombres de ficheros del directorio actual:

* **`*`**: cualquier carácter o cadena de caracteres (`echo D*`).
* **`?`**: un **único** carácter (`echo Descarga?` muestra `Descargas`, no `Descargados.txt`).
* **`[]`**: cualquiera de los caracteres incluidos dentro de los corchetes (`echo *[sS]`).

### 5.3 Redirecciones y encadenamiento

| Mecanismo                        | Símbolo | Efecto                                                                                                   |
| -------------------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| Redirección salida (sobrescribe) | `>`     | Envía `stdout` al fichero (lo crea o **elimina** contenido previo). Ej. `yes > /dev/null`                |
| Redirección salida (añade)       | `>>`    | Concatena `stdout` al final del fichero.                                                                 |
| Redirección entrada              | `<`     | Toma `stdin` desde el fichero (`sort < borrador > definitivo`).                                          |
| Redirección de errores           | `2>`    | Redirige `stderr` (ej. `mv $i ./borrados/$i 2> /dev/null` en Ejemplo 2.41).                              |
| Secuencia de órdenes             | `;`     | Ejecuta una orden tras otra en la misma línea.                                                           |
| Tubería (*pipe*)                 | `\|`    | La salida estándar de la primera orden se convierte en entrada estándar de la segunda (`ls \| sort -r`). |

:::note[Funcionamiento interno de una tubería ( `|`)]
El shell llama a `pipe()`, crea dos procesos hijos `P1` y `P2` con `fork()`, redirige `stdout` de `P1` al extremo de escritura del pipe y `stdin` de `P2` al extremo de lectura (cerrando el descriptor estándar y usando `dup`/`dup2`), y ejecuta cada comando mediante `exec()`.
:::

### 5.4 Alias

* Crear: `alias nombre='definición'` (la definición entre comillas simples `' '`).
* Listar todos: `alias`.
* Eliminar: `unalias nombre_alias`.
* Solo duran mientras esté abierta la sesión; para hacerlos persistentes hay que añadirlos a los ficheros de arranque.

### 5.5 Shell scripts y funcionamiento interno del intérprete

* **Shell scripts**: ficheros de texto con órdenes y estructuras de programación del shell. Deben tener permisos de **lectura y ejecución** (`chmod u+x script`).
  * **Ventajas**: **portabilidad** entre máquinas UNIX sin recompilar y **facilidad de lectura/interpretación**.
  * **Inconvenientes**: **lentitud de ejecución** frente a programas compilados y **código visible** a cualquier usuario que pueda ejecutarlo.
  * Comentarios con `#`. La primera línea `#!ruta_intérprete` (ej. `#!/bin/bash`) indica el intérprete que se lanzará como **subintérprete (*subshell*)**.
* **Órdenes internas vs. externas**:
  * **Internas (*builtin*)**: su código está dentro del propio intérprete; **no crean un nuevo proceso** (ej. `cd`, `pwd`, `printf`, `read`, entre las citadas en el libro `print`/`readline` no son *builtins* estándar de Bash). Ayuda con `help comando`.
  * **Externas**: requieren buscar un fichero ejecutable/script y crear al menos un nuevo proceso con **`fork`** + **`exec`** (ej. `ls`, `mkdir`).
  * El intérprete comprueba primero si la orden es interna; si no, la busca como externa.

### 5.6 Variables del intérprete, variables de entorno y `PATH`

* **Variables del intérprete (locales)**: creadas al arrancar (ej. `SECONDS`) o definidas por el usuario (`PRUEBA=0`). Solo accesibles en el propio intérprete y sus órdenes internas.
  * Ver todas: `set`.
  * Leer valor: `echo $variable`.
  * Código de retorno de la última orden: **`$?`** (`0` si éxito, distinto de `0` si fallo).
* **Variables de entorno**: proceden del entorno del proceso del intérprete (ej. `UID`, de solo lectura).
  * Ver todas: `env`.
  * **Exportar**: al lanzar una orden externa o script, el proceso hijo recibe una **copia del entorno**, **no** las variables locales sin exportar. Para que las hereden los subprocesos: `export VAR` o `export VAR=valor`.
  * Borrar variable: `unset`.
* **Variable `PATH`**: lista de directorios separados por `:` donde el shell busca los ejecutables de **órdenes externas** (no se usa para ficheros ordinarios).
  * Añadir al principio: `PATH=ruta_nueva:$PATH`
  * Añadir al final: `PATH=$PATH:ruta_nueva` (ej. `PATH=$PATH:$PWD`)

### 5.7 Depuración en Bash y sintaxis de scripts

1. **Espacios en asignaciones**: `VAR=0` asigna; `VAR =0` falla buscando un comando llamado `VAR`.
2. **Sustitución de variables y comandos**:
   * `` `comando` `` o `$(comando)` ejecutan el comando en un subshell y sustituyen su salida.
   * Si una variable no existe o un comando falla sin salida, Bash sustituye silenciosamente por «nada».
3. **Trucos de depuración**:
   * Anteponer `echo` (`echo ls -l E*`) para ver la expansión de comodines/variables antes de ejecutar.
   * Ejecutar script con `bash -x nombre_script`, o activar/desactivar por tramos con **`set -x`** / **`set +x`** (también `set -xv` para activar / `set +xv` para desactivar; imprime cada comando ejecutado precedido de `+`).
4. **Fin de línea Windows vs. UNIX**: Windows usa CR+LF (`\r\n`, visible como `^M$` con `cat -e`) y UNIX solo LF (`\n`), provocando errores como `intérprete erróneo`. Solución del libro (para eliminar `\r` limpiamente suele preferirse `tr -d '\r'`):
   ```bash
   tr "\r" " " < FicheroWindows.sh > FicheroWindowsReparado.sh
   ```

#### Estructuras y variables especiales vistas en los ejemplos (2.10)

* **Argumentos del script**: `$0` (nombre del comando invocado), `$1`, `$2`...; `$#` (número de argumentos sin contar `$0`); `$*` (todos los argumentos).
* **Entrada y salida**: `read VAR`, `echo -n "..."` (sin salto de línea).
* **Aritmética entera**: `$(($Cont + 1))` o `` `expr $Cont + 1` `` (para coma flotante usar herramientas externas como `bc`).
* **Condicionales**:
  ```bash
  if [ $# -eq 1 ]   # -le, -gt, -ne, ! -d dir, etc.
  then
      ...
  else
      ...
  fi
  ```
* **Selección múltiple (`case`)**:
  ```bash
  case $AYER in
      -1) echo "Sabado";;
      *) echo "otro";;
  esac
  ```
* **Bucles**: `while [ condición ]; do ... done`, `for i in $*; do ... done`, `for (( n=1; n<=500000; n++ )); do ... done`, `break`.
* **Funciones y utilidades**: `function puntos () { ... }`, `sleep segundos`, `date +%w` (0=domingo..6=sábado), `wc -c`, `cut -c`, **`$!`** (PID del último proceso en segundo plano).

***

## 6. Control de tareas

| Estado / Acción                    | Detalles y comandos                                                                                                                                                                                                                                                                      |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ver procesos**                   | `ps` (columnas: `PID`, `TTY`, `TIME`, `CMD`); `ps aux` (todos los procesos con uso de CPU y memoria); `top` (tiempo real, refresco cada 5 s); `jobs` / `jobs -l` (tareas del shell y su PID).                                                                                            |
| **Primer plano vs. segundo plano** | Solo hay **un** proceso en primer plano (recibe teclado y envía a pantalla). Añadir **`&`** al final lanza en segundo plano (`[1] 324` -> nº tarea y PID). El proceso en segundo plano **no** se desconecta de `stdout` si no se redirige (`yes > /dev/null &`) y no le afecta `Ctrl+c`. |
| **Detenida vs. segundo plano**     | **Detenida/suspendida (`Ctrl+z`, `Stopped`)**: no usa CPU ni avanza (sigue en memoria, puede intercambiarse a disco). **En segundo plano (`Running`)**: sigue ejecutándose. **Interrumpida (`Ctrl+c`)**: muere y no puede reanudarse.                                                    |
| **Reanudar tareas**                | `fg` (pasa a primer plano), `bg` (relanza en segundo plano).                                                                                                                                                                                                                             |
| **Eliminar procesos**              | `kill PID` o `kill %n_tarea` (envía **`SIGTERM`** por defecto; `kill -9 $!` en Ejemplo 2.42); `pkill nombre_proceso`.                                                                                                                                                                    |

***

## 7. Otros comandos útiles de UNIX

### 7.1 Información del sistema y búsqueda

* **Sistema**: `date`, `cal`, `uptime`, `who` / `w` (usuarios conectados), `who am i` / `whoami`, `finger usuario`, `uname -a` (núcleo), `cat /proc/cpuinfo`, `cat /proc/meminfo`, `cat /proc/PID/status`, `df` (espacio libre en discos), `du` (espacio usado por directorios), `free` (memoria principal e intercambio), `whereis app` (ejecutable, fuente y manual), `which app` (localiza comando).
* **Búsqueda**:
  * `find archivo` (desde directorio actual si no se especifica; `-ls` muestra info; admite expresiones regulares).
  * `grep patrón fichero1 ... ficheroN` (muestra líneas coincidentes).

### 7.2 Empaquetado y compresión (`tar`, `gzip`, `bzip2`)

| Orden                                 | Acción                               |
| ------------------------------------- | ------------------------------------ |
| `tar cf fichero.tar f1 ... fN`        | Empaqueta (sin comprimir) en `.tar`  |
| `tar xf fichero.tar`                  | Extrae contenido de `.tar`           |
| `tar czf file.tar.gz f1 ... fN`       | Empaqueta y comprime con **`gzip`**  |
| `tar xzf file.tar.gz`                 | Extrae y descomprime con **`gzip`**  |
| `tar cjf file.tar.bz2 f1 ... fN`      | Empaqueta y comprime con **`bzip2`** |
| `tar xjf file.tar.bz2`                | Extrae y descomprime con **`bzip2`** |
| `gzip fichero` / `gzip -d fichero.gz` | Comprime a `.gz` / descomprime       |

### 7.3 Instalación de software

* **Desde código fuente** (`.tar.gz` bajo licencia libre): descomprimir -> `./configure` (comprueba compilador, librerías, recursos) -> `make` (compila) -> `make install` (instala).
* **Binarios precompilados**: descomprimir y añadir al `PATH` (si instala `root` para todos los usuarios, se recomienda `/usr/local` o `/opt`).
* **Paquetes y repositorios** (incluyen binarios, scripts de configuración y dependencias; los repositorios las resuelven automáticamente):
  * Red Hat y derivados (`.rpm`): `rpm -i paquete.rpm`
  * Debian (`.deb`): `apt`, `dpkg -i paquete.deb`
  * Slackware (`.tgz`): `pkgtool`, `installpkg`

### 7.4 Trabajo en red

* Redes **LAN** o **WAN**. Identificación por IP (`AAA.BBB.CCC.DDD`, valores 0–255) o nombre mediante **`/etc/hosts`** (solo modificable por `root`) o **DNS**.
* Diagnóstico: `ping`, `nslookup`.
* Conexión remota: **`ssh`** (cifrada y verifica servidor) frente a los inseguros `telnet`, `rlogin`, `remsh` (texto plano).
* Copia y transferencia: **`scp`** (frente a `rcp`) y **`sftp`** (frente a `ftp`). Se requiere permiso `r` en ficheros y `rx` en los directorios de la ruta, además de cuenta remota.
* Correo: `mail`, `mailx`, `elm` (`usuario@host`).

***

## 8. Ficheros de arranque del intérprete de comandos (`bash`)

Según cómo se invoque, se distinguen tres tipos de shell:

| Tipo de shell                             | Cómo se identifica / arranca                                          | Ficheros que lee y ejecuta (por orden)                                                                                                                                                       | Opciones que alteran el comportamiento                                        |
| ----------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Intérprete de entrada (*login shell*)** | Arg 0 empieza por `-` o invocado con `--login`                        | 1. `/etc/profile` (si existe, propiedad de `root`)<br/>2. El **primero** que exista y sea legible entre: `~/.bash_profile`, `~/.bash_login`, `~/.profile`<br/>*(Al salir: `~/.bash_logout`)* | `--noprofile` inhibe la lectura de estos ficheros.                            |
| **Intérprete interactivo (*non-login*)**  | `stdin`/`stdout` conectados a terminal o invocado con `-i`            | 1. `/etc/bashrc` (en algunas distros, propiedad de `root`)<br/>2. `~/.bashrc`                                                                                                                | `--norc` lo evita; `--rcfile fichero` usa otro fichero en vez de `~/.bashrc`. |
| **Intérprete no interactivo**             | No cumple las condiciones anteriores (ej. subintérprete de un script) | Evalúa variable de entorno **`BASH_ENV`** (`if [ -n "$BASH_ENV" ]; then . "$BASH_ENV"; fi`; no usa `PATH`)                                                                                   | —                                                                             |

Los ficheros cuyo nombre empieza por `.` son **ocultos** (visibles con `ls -a`); `~` abrevia el directorio inicial del usuario. Si cualquiera de estos ficheros existe pero no puede leerse, `bash` informa de un error.

***

## 9. La función de librería `system()`

Permite invocar órdenes del intérprete de comandos desde un programa en C:

```c
#include <stdlib.h>
int system(const char *orden);
```

* Ejecuta `orden` invocando a **`/bin/sh`** y espera a que termine.
* **Valores de retorno**:
  * `-1`: falla la creación/espera del proceso hijo (`fork()`/`wait()`).
  * `127`: falla la invocación/ejecución de `/bin/sh` en el hijo *(en el texto del libro se invierte erróneamente el sentido de `-1` y `127`)*.
  * En caso contrario: devuelve el estado de terminación de la orden (en POSIX codificado con `WEXITSTATUS(status)`; `0` si fue correcta).

***

## 10. Resumen de puntos clave del Tema 2

1. **Acceso y consolas**: `login` + `password` (case-sensitive), consolas virtuales (`Alt+F[n]` / `Ctrl+Alt+F[n]`) y terminales gráficos.
2. **Comandos básicos**: `cd`, `pwd`, `ls` (`-F`, `-l`, `-i`, `-a`), `mkdir`, `cp`, `mv`, `rm` (`-i`, `-r`), `rmdir`, `more`, `cat`, `man [sección]`, `info`, editores (`vi`, `nano`, `gedit`, `KWrite`), salida (`shutdown`, `halt`, `poweroff`, `reboot`, `exit`).
3. **Usuarios y grupos**: `root` (`#`), `sudo`, `/etc/passwd` + `/etc/shadow`, `/etc/group` + `/etc/gshadow`, `useradd`/`adduser`, `userdel`/`deluser`, `passwd`, `addgroup`/`groupadd`, deshabilitar con `*`.
4. **Permisos**: máscara simbólica `s9..s0` y octal `M3M2M1M0`, `chmod`, significado distinto de `rwx` en archivos y directorios.
5. **Shell y scripts**: `sh`, `csh`, `bash`, `tcsh`; comodines (`*`, `?`, `[]`); redirecciones (`>`, `>>`, `<`, `2>`); `;` y tuberías `|` (`pipe`, `fork`, `dup`/`dup2`, `exec`); `alias`/`unalias`; órdenes internas vs. externas; variables locales (`set`, `$?`) vs. entorno (`env`, `export`, `unset`, `PATH`); depuración (`set -x`/`+x`, `tr "\r" " "`); ficheros de arranque (`profile` vs `bashrc` vs `BASH_ENV`).
6. **Control de tareas y red**: `ps`, `ps aux`, `top`, `jobs`, `&`, `Ctrl+z`, `Ctrl+c`, `fg`, `bg`, `kill`, `pkill`; `find`, `grep`, `tar`, `gzip`, `bzip2`; `configure`/`make`/`make install`, `.rpm`/`.deb`/`.tgz`; `ping`, `nslookup`, `ssh`, `scp`, `sftp`; `system()`.

***

## 11. Autoevaluación oficial y respuestas (Apéndice A — 10.2)

**2A) ¿Qué es una consola del sistema?**

> Por consola del sistema se entiende el monitor y teclado conectado directamente al sistema. UNIX proporciona acceso a consolas virtuales, lo que permitirá tener más de una sesión de trabajo activa.

**2B) ¿Qué es un intérprete de comandos?**

> Un intérprete de comandos (shell) es simplemente un programa de utilidad que permite al usuario comunicarse con el sistema. Básicamente lo que hace es leer las órdenes o comandos que teclea el usuario en la línea de órdenes, buscar los programas ejecutables asociados a las mismas y ejecutarlos.
> El formato general de una orden o comando de UNIX es el siguiente:
> `nombre_orden -opciones parámetro1 parámetro2 ... parámetroN`

**2C) ¿Qué orden se utiliza para crear un directorio?**

> Para crear un nuevo directorio se usa la orden `mkdir`. Su sintaxis es:
> `mkdir dir1 dir2 ... dirN`
> donde `dir1, dir2, ..., dirN` son los nombres de los directorios que se desean crear.

**2D) ¿Qué orden se utiliza para mover un fichero?**

> Para mover ficheros de un directorio a otro se puede usar la orden `mv` cuya sintaxis es:
> `mv fichero1 fichero2 ... ficheroN destino`
> donde `fichero1, fichero2, ..., ficheroN` son las rutas de acceso de los ficheros que se desean mover y `destino` es el directorio destino.

**2E) ¿Qué comandos se pueden emplear para salir del sistema?**

> Para salir del sistema UNIX de forma segura se recomienda usar el comando `shutdown`. En la invocación de este comando se puede especificar que tras salir del sistema la computadora se apague o se reinicie.
> Si se desea salir del sistema UNIX más rápidamente y apagar la computadora se pueden teclear los comandos `halt` o `poweroff`. Si se desea reiniciar la computadora se puede usar el comando `reboot`.

**2F) ¿Qué información almacena el sistema sobre las cuentas de usuarios?**

> El sistema almacena información sobre las cuentas de usuarios en el fichero `/etc/passwd`. Cada línea de este fichero contiene la siguiente información acerca de un único usuario:
>
> * Nombre de usuario (login). Es un identificador único dado a cada usuario del sistema. Este identificador puede contener los siguientes caracteres: letras, dígitos, `'_'` y `'.'`. Además su longitud está limitada normalmente a 8 caracteres.
> * Identificador de usuario real (`uid`). Es un número único dado a cada usuario del sistema.
> * Identificador de grupo real (`gid`). Es un número único dado a cada grupo de usuarios del sistema.
> * Contraseña (password). Es una clave personal secreta que posee cada usuario para poder entrar en el sistema. Como medida de seguridad el sistema almacena encriptada esta clave. Es usual encontrar en este campo simplemente el carácter `'x'`. Esto significa que la contraseña se encuentra almacenada dentro del archivo `/etc/shadow` que únicamente puede leer el superusuario. De esta forma obtener la contraseña de un usuario es mucho más difícil.
> * Nombre real o completo del usuario.
> * Directorio de trabajo inicial. Es el directorio desde donde inicialmente empezará a trabajar el usuario cuando acceda al sistema. Cada usuario debe tener su propio directorio inicial, normalmente como un subdirectorio del directorio `/home`.
> * Intérprete de comandos inicial. Es el intérprete de comandos con el que comenzará a trabajar el usuario cuando acceda al sistema.

**2G) ¿Cómo se obtiene la máscara de modo simbólica de un archivo?**

> El comando `ls -l` muestra información detallada sobre los ficheros contenidos en el directorio de trabajo actual. En concreto al principio de la línea asociada a cada fichero muestra una cadena de caracteres con información sobre la máscara de modo del fichero. A dicha cadena se le denominará máscara de modo simbólica.

**2H) ¿Qué utilidad tiene el comodín `*` y en qué se diferencia del carácter `?`?**

> El comodín `'*'` hace referencia a cualquier carácter o cadena de caracteres en el fichero. Por ejemplo, cuando se usa el carácter `'*'` en el nombre de un fichero, el intérprete de comandos lo sustituye por todas las combinaciones posibles provenientes de los ficheros en el directorio de trabajo.
> El proceso de la sustitución de `'*'` en nombres de ficheros es llamado expansión de comodines y es efectuado por el intérprete de comandos.
> La diferencia respecto al carácter `'?'` es que el comodín `'*'` se puede sustituir en la expansión por varios caracteres mientras que el carácter `'?'` se sustituye por uno solo.

**2I) ¿Se pueden asignar alias a los comandos?**

> Sí, en ciertas ocasiones se suelen utilizar comandos que son difíciles de recordar o que son demasiado extensos. En UNIX existe la posibilidad de dar un nombre alternativo o alias a un comando con el fin de que cada vez que se quiera ejecutar, solo se use el nombre alternativo. Obviamente se debe procurar que el alias que se utilice sea corto y fácil de recordar.
> Para definir un alias solo se necesita usar el comando `alias`, su sintaxis es:
> `alias nombre='definición'`

**2J) Explica qué es un shell script y sus principales ventajas e inconvenientes.**

> Los shell scripts son ficheros de texto que contienen programas escritos en el lenguaje del intérprete de comandos. Para poder ejecutar un shell script es necesario que su fichero de texto asociado tenga activados, al menos, los permisos de lectura y ejecución.
> La principal ventaja que presenta un shell script frente a un programa compilado es la portabilidad. Otra ventaja es la facilidad de lectura e interpretación.
> El principal inconveniente que presenta un shell script respecto a un programa compilado es la lentitud de ejecución. Otro inconveniente es que el código resulta visible a cualquier usuario que lo pueda ejecutar.

**2K) Describe el funcionamiento de un intérprete de comandos.**

> En primer lugar, un intérprete de comandos es un fichero ejecutable. El proceso que se crea asociado a la ejecución de dicho fichero lee y ejecuta las órdenes establecidas en los diferentes ficheros de arranque del intérprete para configurar sus variables internas. A continuación muestra el marcador en pantalla y se queda a la espera de recibir órdenes del usuario. De forma general, las órdenes que se pueden ejecutar en un intérprete de comandos pueden ser de dos tipos: órdenes internas y externas. Las internas son las órdenes implementadas en el propio intérprete y las externas corresponden a la invocación de otros ficheros ejecutables.

**2L) ¿Qué es una variable de intérprete de comandos?**

> Cuando se ejecuta un intérprete de comandos se crean, con los valores iniciales establecidos en diferentes ficheros de arranque, un conjunto de variables denominadas variables del intérprete de comandos. Estas variables son locales al intérprete y pueden ser utilizadas por todas sus órdenes internas.

**2M) ¿Qué es una variable de entorno?**

> Se denominan variables de entorno a aquellas variables del intérprete de comandos que proceden del entorno del proceso asociado al intérprete. Por ejemplo la variable `PATH`.

**2N) Describe el funcionamiento de la variable PATH.**

> La variable `PATH` es una variable de entorno que especifica las rutas de acceso a los directorios donde el intérprete debe buscar el fichero ejecutable asociado a una determinada orden externa. Esta variable no es usada, sin embargo, en la localización de los ficheros ordinarios.
> Al entrar en el sistema, la variable `PATH` al igual que el resto de las variables de entorno es inicializada con un valor por defecto que se encuentra definido en los ficheros de arranque del sistema o del intérprete.

**2O) ¿Qué comando se emplea para la visualización de los procesos en ejecución?**

> El comando `ps` muestra por pantalla la lista de procesos que el usuario está ejecutando actualmente. Si se invoca con la opción `aux` (estilo BSD: `ps aux`; o `-ef` en System V), se mostrará además la utilización del procesador y de la memoria.

**2P) ¿Qué comando se emplea para eliminar un proceso?**

> Para eliminar un proceso, se utiliza el comando `kill`. Este comando toma como argumento el `pid` del proceso o el número de tarea que dicho proceso tiene asignado.
