---
title: Tema 2. Administración Básica del sistema operativo UNIX
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - unix
---

# Tema 2. Administración Básica del sistema operativo UNIX

:::note[¿De qué va este tema?]
Aprenderás a moverte con soltura por UNIX/Linux como usuario y administrador: desde el acceso al sistema, la gestión de cuentas y permisos `rwx`, hasta la programación de scripts en Bash, el control de tareas en segundo plano, los ficheros de arranque y la función `system()`.

* **Recursos:** 🎧 [Podcast EP02](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep02---administración-básica-del-sistema-operativo-unix) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/03_daso_diseno_admin_so/02_repaso_y_chuletas/daso_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/03_daso_diseno_admin_so/00_moc_daso)

:::

:::note[Contexto y licencia de GNU/Linux]
Los ejemplos del libro están realizados sobre **GNU/Linux** (clon de UNIX conforme a POSIX con extensiones System V y BSD), distribuido bajo licencia **GPL** (*General Public License*, licencia pública del Proyecto **GNU**, acrónimo recursivo de *«GNU No es Unix»*).
:::

***

## 1. Consideraciones iniciales: acceso, consolas e intérpretes

### 1.1 Acceso al sistema

UNIX es multiusuario y exige identificación en dos pasos (distingue **mayúsculas y minúsculas**):

1. **Nombre de usuario (`login`)**: te identifica ante el sistema (`hostname login: usuario`).
2. **Contraseña (`password`)**: clave personal secreta (no se muestra al teclearla por seguridad).

### 1.2 Consolas virtuales y terminales

* **Consola del sistema**: monitor y teclado conectados directamente a la máquina.
* **Consolas virtuales**: permiten varias sesiones activas a la vez:
  * En modo texto: `Alt + F[n]` (`Alt + F1`, `Alt + F2`...).
  * Desde entorno gráfico: suele ser `Ctrl + Alt + F[n]`.
* **Terminal**: programa que abre una consola dentro de una ventana gráfica (ej. X Windows).

### 1.3 Intérpretes de comandos (*shell*)

El *shell* es el programa de utilidad que lee tus órdenes, busca sus ejecutables y los lanza (suspendiéndose mientras esperan a terminar). Formato general:

```bash
nombre_orden -opciones parámetro1 parámetro2 ... parámetroN
```

* **Opciones**: modifican el comportamiento por defecto (`-` en forma corta, `--` en forma larga). Las cortas de una letra se pueden agrupar sin importar el orden: `ls -a -l -s` = `ls -als` = `ls -l --inode`.
* El nombre de la orden cuenta como un parámetro más (`argc` en C / `$0` en el shell; en Bash `$#` excluye `$0`).

**Atajos útiles en la línea de órdenes**:

* `clear` / `Ctrl + l`: limpia la pantalla (`Ctrl + l` oculta el contenido visible sin borrarlo).
* `Ctrl + u`: borra la línea actual.
* `Ctrl + w`: borra una palabra de la línea de órdenes.
* `Ctrl + c`: **interrumpe** (mata) la orden en ejecución.
* `Ctrl + z`: **suspende** la orden en ejecución.

***

## 2. Comandos de UNIX más comunes

### 2.1 Manejo de directorios y ficheros

| Comando | Función                                     | Sintaxis / Opciones destacadas en el tema                                                                                                                                                                                                                                                                              |
| :------ | :------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cd`    | Cambia el directorio de trabajo actual      | `cd ruta` (absoluta o relativa), `cd ..` (padre), `cd -` (anterior), `cd` (directorio inicial, normalmente `/home/usuario`).                                                                                                                                                                                           |
| `pwd`   | Muestra ruta absoluta del directorio actual | `pwd`                                                                                                                                                                                                                                                                                                                  |
| `ls`    | Lista ficheros y directorios                | `ls [-opciones] [fichero(s)]`<br/>`-F`: tipo (`/` directorio, `*` ejecutable, nada ordinario)<br/>`-l`: listado largo (permisos, enlaces, propietario, grupo, tamaño, fecha, nombre)<br/>`-i` / `--inode`: nº de nodo-i en 1.ª columna<br/>`-r`: invierte orden<br/>`-a`: muestra ficheros ocultos (empezados por `.`) |
| `mkdir` | Crea nuevos directorios                     | `mkdir dir1 dir2 ... dirN`                                                                                                                                                                                                                                                                                             |
| `touch` | Crea un fichero vacío                       | `touch fich1`                                                                                                                                                                                                                                                                                                          |
| `cp`    | Copia ficheros                              | `cp fich1 ... fichN destino`                                                                                                                                                                                                                                                                                           |
| `mv`    | Mueve ficheros o los renombra               | `mv fich1 ... fichN destino` / `mv origen nuevo_nombre`                                                                                                                                                                                                                                                                |
| `rm`    | Borra ficheros (sin confirmar por defecto)  | `rm [-i] [-r] fich1 ... fichN`<br/>`-i`: pide confirmación<br/>`-r`: borra recursivamente directorio y contenido                                                                                                                                                                                                       |
| `rmdir` | Borra un directorio **solo si está vacío**  | `rmdir directorio`                                                                                                                                                                                                                                                                                                     |
| `cat`   | Muestra todo el contenido de golpe          | `cat fich1 ... fichN` (sin argumentos lee `stdin`)                                                                                                                                                                                                                                                                     |
| `more`  | Muestra contenido pantalla a pantalla       | `more fich1 ... fichN` (`Espacio`: avanzar; `b`: anterior; `q`: salir)                                                                                                                                                                                                                                                 |

### 2.2 Ayuda, edición y salida del sistema

* **Ayuda**:
  * `man nombre`: abre el manual. Si coinciden una orden y una llamada al sistema, se indica la sección (`man 2 mount` abre la sección 2, llamada al sistema `mount`).
    * Estructura de una página `man`: nombre y nº de sección, breve descripción, descripción detallada y opciones, ficheros necesarios, referencias afines, errores/detalles sorprendentes y autor.
    * Navegación: `Espacio` (siguiente parte), `b` (anterior), `Intro` (línea a línea), `q` (salir).
  * `info [nombre]`: manuales/libros info (sin argumentos muestra el índice).
* **Edición de ficheros**:
  * En línea de comandos: `vi`, `nano`.
  * En interfaz gráfica X: `gedit` (GNOME), `KWrite` (KDE).
* **Salir del sistema**:
  * `shutdown`: salida segura (permite indicar apagado o reinicio).
  * `halt` / `poweroff`: apagan rápidamente la máquina.
  * `reboot`: reinicia la máquina.
  * `exit` / `Ctrl + d`: cierra únicamente el intérprete de órdenes.

***

## 3. Gestión de usuarios y grupos

### 3.1 El superusuario `root` y `sudo`

* **`root`**: cuenta especial con poder total para leer, modificar o borrar cualquier fichero, cambiar permisos y ejecutar programas especiales. Su prompt termina en **`#`**, frente a **`$`** en usuarios normales.
* **`sudo`**: permite ejecutar un comando con privilegios de `root` (pidiendo contraseña y según lo configurado en **`/etc/sudoers`**) sin cambiar de cuenta.

### 3.2 Ficheros de cuentas: `/etc/passwd` y `/etc/shadow`

Cada línea de **`/etc/passwd`** contiene 7 campos separados por `:`:

```text
sistemas:x:1000:1000:sistemas,,,:/home/sistemas:/bin/bash
```

1. **Nombre de usuario (`login`)**: único; admite letras, dígitos, `_` y `.` (longitud limitada normalmente a **8 caracteres**).
2. **Contraseña (`password`)**: normalmente **`x`**, indicando que el hash cifrado reside en **`/etc/shadow`** (legible solo por `root`).
3. **Identificador de usuario real (`uid`)**: número único.
4. **Identificador de grupo real (`gid`)**: número único del grupo por defecto.
5. **Nombre real o completo del usuario**.
6. **Directorio de trabajo inicial** (normalmente `/home/usuario`).
7. **Intérprete de comandos inicial** (ej. `/bin/bash`).

:::note[Cuentas «extrañas» y bloqueo temporal]


* En `/etc/passwd` y `/etc/group` hay cuentas/grupos creados por servicios instalados; **no conviene tocarlos**.
* Para **deshabilitar temporalmente** una cuenta sin borrarla: anteponer **`*`** a la clave (en `/etc/shadow` o mediante `passwd -l` en sistemas modernos; en el texto aparece ilustrado sobre `/etc/passwd`: `sistemas:*x:...`).

:::

### 3.3 Comandos de gestión de usuarios y grupos

| Operación                                           | Comandos / Mecanismos en el texto                                 |
| :-------------------------------------------------- | :---------------------------------------------------------------- |
| Crear cuenta de usuario (solo `root`)               | `useradd` o `adduser`                                             |
| Eliminar cuenta de usuario (solo `root`)            | `userdel` o `deluser`                                             |
| Modificar cuenta de usuario (solo `root`)           | `usermod` (preferible a editar `/etc/passwd` a mano)              |
| Cambiar contraseña propia (o de otro siendo `root`) | `passwd` (pide la antigua y la nueva dos veces)                   |
| Añadir grupo (solo `root`)                          | `addgroup` o `groupadd` (preferible a editar `/etc/group` a mano) |

### 3.4 Grupos: `/etc/group` y `/etc/gshadow`

Cada línea de **`/etc/group`** tiene 4 campos:

```text
adm:x:4:syslog,sistemas
```

1. **Nombre del grupo**.
2. **Clave encriptada de acceso al grupo**: suele ser `*` (sin clave) o **`x`** (redirige a **`/etc/gshadow`**).
3. **`gid`**: identificador numérico del grupo.
4. **Lista de `login`** de otros miembros del grupo (además de quienes tienen este `gid` como principal en `/etc/passwd`).

En `/etc/gshadow`, `*` indica clave no establecida y `!` impide acceder al grupo con `newgrp` (ej. `sistemas:!::`).

***

## 4. Configuración de permisos de acceso a un fichero

### 4.1 Máscara de modo simbólica (`ls -l`)

Tiene estructura **`s9 s8 s7 s6 s5 s4 s3 s2 s1 s0`** (10 caracteres):

* **`s9` (tipo de fichero)**: `-` ordinario, `d` directorio, `c` especial carácter, `b` especial bloque, `p` FIFO/tubería, `l` enlace simbólico, `s` conector (*socket*).
* **`s8, s7` / `s5, s4` / `s2, s1`**: lectura (`r` o `-`) y escritura (`w` o `-`) para propietario, grupo y otros.
* **`s6`, `s3`, `s0`** (combinan ejecución `x` con bits especiales `S_ISUID`, `S_ISGID`, `S_ISVTX`):

| Carácter           | Bit especial       | Con permiso `x` habilitado            | Sin permiso `x` (`-`)                 |
| :----------------- | :----------------- | :------------------------------------ | :------------------------------------ |
| `s6` (propietario) | `S_ISUID` (SETUID) | **`s`** (activo) / **`x`** (inactivo) | **`S`** (activo) / **`-`** (inactivo) |
| `s3` (grupo)       | `S_ISGID` (SETGID) | **`s`** (activo) / **`x`** (inactivo) | **`S`** (activo) / **`-`** (inactivo) |
| `s0` (otros)       | `S_ISVTX` (sticky) | **`t`** (activo) / **`x`** (inactivo) | **`T`** (activo) / **`-`** (inactivo) |

:::note[Conversión simbólica ↔ octal ( `M3M2M1M0`)

* `M3` reúne los bits especiales de `s6`, `s3`, `s0` (`s`/`S` en `s6` = `4`, `s`/`S` en `s3` = `2`, `t`/`T` en `s0` = `1`).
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
* **Permisos**: `r`, `w`, `x`, `s` (`S_ISUID` con `u` y `S_ISGID` con `g`; ojo: `chmod o+s` **no hace nada**), `t` (`S_ISVTX`).

### 4.3 Significado de permisos en ficheros vs. directorios (¡muy preguntado!)

Un directorio es un archivo cuyo contenido es la lista de nombres de ficheros que alberga.

| Permiso         | Sobre un archivo                                                | Sobre un directorio                                                                                                             |
| :-------------- | :-------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `r` (lectura)   | Ver su contenido (`cat`)                                        | Listar los nombres que contiene (`ls`)                                                                                          |
| `w` (escritura) | Modificar su contenido (o vaciarlo, no borrar el archivo en sí) | Modificar la lista de archivos: **crear, eliminar o renombrar** archivos dentro (sin importar los permisos propios del archivo) |
| `x` (ejecución) | Ejecutar su contenido (binario o script)                        | **Entrar** al directorio (`cd`) y operar sobre sus archivos/atributos (`ls -l`, `cat`)                                          |

:::note[Trampas de examen con permisos de directorios (Ejemplo 2.18 y 2.6.4)]


* **`drw-------` (sin `x`)**: lista nombres (`ls dir`), pero **falla** `ls -l dir`, `cd dir` y leer/modificar los archivos internos.
* **`d-wx------` (sin `r`, con `wx`)**: **no** puede listar el directorio (`ls dir`), pero **sí** puede entrar (`cd dir`) y leer, escribir, renombrar o borrar archivos si conoce su nombre.
* **`d--x------` (solo `x`)**: no ve ni modifica la lista de archivos, pero **sí** puede leer o modificar un archivo dentro si conoce su nombre (`cat carta.txt`).
* Aunque un fichero sea `-rwxrwxrwx`, nadie accede a él sin permiso `x` en los directorios de su ruta (basta `drwx------` en el directorio padre para bloquear a terceros).

:::

***

## 5. Intérpretes de comandos: características y programación en Bash

### 5.1 Tipos de intérpretes de comandos

* **Bourne (`sh`, `/bin/sh`)**: sintaxis clásica de UNIX (System III).
* **C (`csh`, `/bin/csh`)**: sintaxis similar a C.
* **Bash (`Bourne Again Shell`, `/bin/bash`)**: equivalente a Bourne en GNU/Linux, con muchas características de C.
* **Tcsh (`/bin/tcsh`)**: versión extendida de C en GNU/Linux (`t` de TENEX).

Para órdenes corrientes (`cp`, `ls`...) la sintaxis coincide; las diferencias salen en la programación del shell.

### 5.2 Comodines (expansión de comodines)

El shell sustituye los comodines por nombres de ficheros del directorio actual:

* **`*`**: cualquier carácter o cadena de caracteres (`echo D*`).
* **`?`**: un **único** carácter (`echo Descarga?` casa con `Descargas`, no con `Descargados.txt`).
* **`[]`**: cualquiera de los caracteres indicados dentro (`echo *[sS]`).

### 5.3 Redirecciones y encadenamiento

| Mecanismo                        | Símbolo | Efecto                                                                                                           |
| :------------------------------- | :-----: | :--------------------------------------------------------------------------------------------------------------- |
| Redirección salida (sobrescribe) |   `>`   | Envía `stdout` al fichero (lo crea o **borra** contenido previo). Ej. `yes > /dev/null`                          |
| Redirección salida (añade)       |   `>>`  | Concatena `stdout` al final del fichero.                                                                         |
| Redirección entrada              |   `<`   | Toma `stdin` desde el fichero (`sort < borrador > definitivo`).                                                  |
| Redirección de errores           |   `2>`  | Redirige `stderr` (ej. `mv $i ./borrados/$i 2> /dev/null` en Ejemplo 2.41).                                      |
| Secuencia de órdenes             |   `;`   | Ejecuta una orden tras otra en la misma línea.                                                                   |
| Tubería (*pipe*)                 |   `\|`  | La `stdout` de la primera orden alimenta la `stdin` de la segunda (`ls \| sort -r`), como una cadena de montaje. |

:::note[Funcionamiento interno de una tubería ( `|`)]
El shell invoca `pipe()`, crea dos hijos `P1` y `P2` con `fork()`, redirige `stdout` de `P1` al extremo de escritura del pipe y `stdin` de `P2` al extremo de lectura (cerrando el descriptor estándar y usando `dup`/`dup2`), y ejecuta cada comando con `exec()`.
:::

### 5.4 Alias

* Crear: `alias nombre='definición'` (entre comillas simples `' '`).
* Listar todos: `alias`.
* Eliminar: `unalias nombre_alias`.
* Solo viven en la sesión abierta; para hacerlos permanentes hay que añadirlos a los ficheros de arranque.

### 5.5 Shell scripts y funcionamiento interno del intérprete

* **Shell scripts**: ficheros de texto con órdenes del shell. Exigen permisos de **lectura y ejecución** (`chmod u+x script`).
  * **Ventajas**: **portabilidad** sin recompilar y **facilidad de lectura/interpretación**.
  * **Inconvenientes**: **lentitud** frente a compilados y **código visible** a quien pueda ejecutarlo.
  * Comentarios con `#`. La primera línea `#!ruta_intérprete` (ej. `#!/bin/bash`) indica el intérprete que se lanzará como **subintérprete (*subshell*)**.
* **Órdenes internas vs. externas**:
  * **Internas (*builtin*)**: su código reside dentro del propio shell; **no crean un proceso nuevo** (ej. `cd`, `pwd`, `printf`, `read`; entre las citadas en el libro, `print`/`readline` no son *builtins* estándar de Bash). Ayuda con `help comando`.
  * **Externas**: obligan a localizar un ejecutable/script y crear un nuevo proceso mediante **`fork`** + **`exec`** (ej. `ls`, `mkdir`).
  * El intérprete comprueba primero si la orden es interna; si no, la busca como externa.

### 5.6 Variables del intérprete, variables de entorno y `PATH`

* **Variables del intérprete (locales)**: creadas al arrancar (ej. `SECONDS`) o definidas por ti (`PRUEBA=0`). Solo visibles dentro del propio shell y sus órdenes internas.
  * Ver todas: `set`. Leer valor: `echo $variable`.
  * Código de retorno de la última orden: **`$?`** (`0` éxito, distinto de `0` fallo).
* **Variables de entorno**: proceden del entorno heredado por el proceso del shell (ejemplos reales: **`PATH`**, **`HOME`**, **`USER`**).
  * Ver todas: `env`.
  * **Exportar**: al lanzar una orden externa o script, el hijo hereda una **copia del entorno**, **no** las variables locales sin exportar. Para exportarlas: `export VAR` o `export VAR=valor`. Borrar: `unset VAR`.
  * *Nota del libro oficial:* el texto cita `UID` como ejemplo de variable de entorno de solo lectura, aunque en Bash real `UID` es una variable **interna de solo lectura** del propio shell (visible con `set`, pero **no** exportada al entorno `env` por defecto).
* **Variable `PATH`**: funciona como la lista de cajones donde el cocinero busca un utensilio. Es una lista de directorios separados por `:` donde el shell busca ejecutables de **órdenes externas** (no se usa para ficheros ordinarios):
  * Añadir al principio: `PATH=ruta_nueva:$PATH`
  * Añadir al final: `PATH=$PATH:ruta_nueva` (ej. `PATH=$PATH:$PWD`)

### 5.7 Depuración en Bash y sintaxis de scripts

1. **Espacios en asignaciones**: `VAR=0` asigna; `VAR =0` falla buscando un comando llamado `VAR`.
2. **Sustitución de variables y comandos**:
   * `` `comando` `` o `$(comando)` ejecutan el comando en un subshell y sustituyen su salida.
   * Si una variable no existe o un comando no da salida, Bash sustituye por «nada».
3. **Trucos de depuración**:
   * Anteponer `echo` (`echo ls -l E*`) para inspeccionar expansiones antes de ejecutar.
   * Lanzar con `bash -x nombre_script`, o activar/desactivar por tramos con **`set -x`** / **`set +x`** (también `set -xv` / `set +xv`; imprime cada comando ejecutado precedido de `+`).
4. **Fin de línea Windows vs. UNIX**: Windows usa CR+LF (`\r\n`, visible como `^M$` con `cat -e`) y UNIX solo LF (`\n`), provocando errores como `intérprete erróneo`. El comando correcto para eliminar `\r` limpiamente es:
   ```bash
   tr -d '\r' < FicheroWindows.sh > FicheroWindowsReparado.sh
   ```

:::note[Errata del libro en la conversión CRLF → LF]
El libro oficial propone `tr "\r" " " < FicheroWindows.sh > FicheroWindowsReparado.sh`, pero sustituir `\r` por un espacio **rompe el _shebang_** (convierte `#!/bin/bash\r\n` en `#!/bin/bash \n`, buscando un intérprete terminado en espacio). En la práctica usa siempre `tr -d '\r'`.
:::

#### Estructuras y variables especiales vistas en los ejemplos (2.10)

* **Argumentos**: `$0` (nombre del comando invocado), `$1`, `$2`...; `$#` (número de argumentos sin `$0`); `$*` (todos los argumentos).
* **Entrada/salida**: `read VAR`, `echo -n "..."` (sin salto de línea).
* **Aritmética entera**: `$(($Cont + 1))` o `` `expr $Cont + 1` `` (para coma flotante usar `bc`).
* **Condicionales y selección**:
  ```bash
  if [ $# -eq 1 ]   # -le, -gt, -ne, ! -d dir, etc.
  then
      ...
  else
      ...
  fi

  case $AYER in
      -1) echo "Sabado";;
      *) echo "otro";;
  esac
  ```
* **Bucles**: `while [ condición ]; do ... done`, `for i in $*; do ... done`, `for (( n=1; n<=500000; n++ )); do ... done`, `break`.
* **Funciones y utilidades**: `function puntos () { ... }`, `sleep segundos`, `date +%w` (0=domingo..6=sábado), `wc -c`, `cut -c`, **`$!`** (PID del último proceso en segundo plano).

***

## 6. Control de tareas

| Estado / Acción                           | Detalles y comandos                                                                                                                                                                                                                                                          |
| :---------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ver procesos**                          | `ps` (columnas: `PID`, `TTY`, `TIME`, `CMD`); `ps aux` (todos los procesos con uso de CPU y memoria); `top` (tiempo real, refresco cada 5 s); `jobs` / `jobs -l` (tareas del shell y su PID).                                                                                |
| **Primer plano vs. segundo plano**        | Solo hay **un** proceso en primer plano (recibe teclado y envía a pantalla). Añadir **`&`** al final lanza en segundo plano (`[1] 324` → nº tarea y PID). En segundo plano **no** se desconecta de `stdout` si no se redirige (`yes > /dev/null &`) y no le afecta `Ctrl+c`. |
| **Detenida vs. segundo plano vs. muerta** | **Detenida/suspendida (`Ctrl+z`, `Stopped`)**: no usa CPU ni avanza (sigue en memoria, puede pasar a intercambio). **Segundo plano (`Running`)**: sigue ejecutándose. **Interrumpida (`Ctrl+c`)**: muere y no puede reanudarse.                                              |
| **Reanudar tareas**                       | `fg` (pasa a primer plano), `bg` (relanza en segundo plano).                                                                                                                                                                                                                 |
| **Eliminar procesos**                     | `kill PID` o `kill %n_tarea` (envía **`SIGTERM`** por defecto; `kill -9 $!` en Ejemplo 2.42); `pkill nombre_proceso`.                                                                                                                                                        |

***

## 7. Otros comandos útiles de UNIX

### 7.1 Información del sistema y búsqueda

Para localizarlos rápido al repasar, aquí tienes los comandos agrupados por función:

#### Sistema, fecha y usuarios conectados

* `date` (fecha/hora) · `cal` (calendario) · `uptime` (tiempo encendido y carga)
* `who` / `w` (usuarios conectados) · `who am i` / `whoami` (identidad actual) · `finger usuario` (info de cuenta)
* `uname -a` (información del núcleo y arquitectura)

#### Hardware, memoria y discos

* `cat /proc/cpuinfo` (procesadores) · `cat /proc/meminfo` (memoria) · `cat /proc/PID/status` (estado de un proceso)
* `df` (espacio libre en discos/sistemas de ficheros) · `du` (espacio ocupado por directorios) · `free` (memoria principal e intercambio)

#### Localización y búsqueda

* `whereis app` (localiza ejecutable, código fuente y páginas de manual)
* `which app` (muestra la ruta exacta del ejecutable encontrado en `PATH`)
* **`find [ruta] -name "patrón" [-ls]`**: busca ficheros recursivamente (desde el directorio actual si se omite `ruta`; `-ls` muestra info detallada).
  * *Nota técnica y del libro:* el libro oficial abrevia la orden como `find archivo` y comenta que admite expresiones regulares; técnicamente `-name` emplea **comodines _glob_** (`*`, `?`, `[]`), mientras que las **expresiones regulares** se especifican con `-regex`.
* `grep patrón fichero1 ... ficheroN`: filtra y muestra las líneas que coinciden con el patrón.

### 7.2 Empaquetado y compresión (`tar`, `gzip`, `bzip2`)

| Orden                                 | Acción                               |
| :------------------------------------ | :----------------------------------- |
| `tar cf fichero.tar f1 ... fN`        | Empaqueta (sin comprimir) en `.tar`  |
| `tar xf fichero.tar`                  | Extrae contenido de `.tar`           |
| `tar czf file.tar.gz f1 ... fN`       | Empaqueta y comprime con **`gzip`**  |
| `tar xzf file.tar.gz`                 | Extrae y descomprime con **`gzip`**  |
| `tar cjf file.tar.bz2 f1 ... fN`      | Empaqueta y comprime con **`bzip2`** |
| `tar xjf file.tar.bz2`                | Extrae y descomprime con **`bzip2`** |
| `gzip fichero` / `gzip -d fichero.gz` | Comprime a `.gz` / descomprime       |

### 7.3 Instalación de software

* **Desde código fuente** (`.tar.gz` libre): descomprimir → `./configure` (comprueba compilador, librerías, recursos) → `make` (compila) → `make install` (instala).
* **Binarios precompilados**: descomprimir y añadir al `PATH` (si instala `root` para todos los usuarios, se recomienda `/usr/local` o `/opt`).
* **Paquetes y repositorios** (incluyen binarios, scripts de configuración y dependencias; los repositorios resuelven dependencias automáticamente):
  * Red Hat y derivados (`.rpm`): `rpm -i paquete.rpm`
  * Debian (`.deb`): `apt`, `dpkg -i paquete.deb`
  * Slackware (`.tgz`): `pkgtool`, `installpkg`

### 7.4 Trabajo en red

* Redes **LAN** o **WAN**. Identificación por IP (`AAA.BBB.CCC.DDD`, valores 0–255) o nombre mediante **`/etc/hosts`** (solo modificable por `root`) o **DNS**.
* Diagnóstico: `ping`, `nslookup`.
* Conexión remota: **`ssh`** (cifrada y verifica servidor) frente a los inseguros `telnet`, `rlogin`, `remsh` (texto plano).
* Copia y transferencia: **`scp`** (frente a `rcp`) y **`sftp`** (frente a `ftp`). Exige permiso `r` en ficheros y `rx` en los directorios de la ruta, además de cuenta remota.
* Correo: `mail`, `mailx`, `elm` (`usuario@host`).

***

## 8. Ficheros de arranque del intérprete de comandos (`bash`)

Según cómo se invoque Bash, lee ficheros distintos al arrancar:

<picture><source height="983.390625" id="mermaid-dark-0" media="(prefers-color-scheme: dark)" srcset="data:image/svg+xml,%3csvg%20id=&#x27;mermaid-dark-0&#x27;%20width=&#x27;100%25&#x27;%20xmlns=&#x27;http://www.w3.org/2000/svg&#x27;%20style=&#x27;max-width:%20892.31640625px%3b&#x27;%20viewBox=&#x27;-8%20-8%20892.31640625%20983.390625&#x27;%20role=&#x27;graphics-document%20document&#x27;%20aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-dark-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20.error-icon%7bfill:%23a44141%3b%7d%23mermaid-dark-0%20.error-text%7bfill:%23ddd%3bstroke:%23ddd%3b%7d%23mermaid-dark-0%20.edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-dark-0%20.edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-dark-0%20.edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-dark-0%20.edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-dark-0%20.edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-dark-0%20.marker%7bfill:lightgrey%3bstroke:lightgrey%3b%7d%23mermaid-dark-0%20.marker.cross%7bstroke:lightgrey%3b%7d%23mermaid-dark-0%20svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-dark-0%20.label%7bfont-family:arial%2csans-serif%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.cluster-label%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster-label%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20.label%20text%2c%23mermaid-dark-0%20span%2c%23mermaid-dark-0%20p%7bfill:%23ccc%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.node%20rect%2c%23mermaid-dark-0%20.node%20circle%2c%23mermaid-dark-0%20.node%20ellipse%2c%23mermaid-dark-0%20.node%20polygon%2c%23mermaid-dark-0%20.node%20path%7bfill:%231f2020%3bstroke:%2381B1DB%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.flowchart-label%20text%7btext-anchor:middle%3b%7d%23mermaid-dark-0%20.node%20.katex%20path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.node%20.label%7btext-align:center%3b%7d%23mermaid-dark-0%20.node.clickable%7bcursor:pointer%3b%7d%23mermaid-dark-0%20.arrowheadPath%7bfill:lightgrey%3b%7d%23mermaid-dark-0%20.edgePath%20.path%7bstroke:lightgrey%3bstroke-width:2.0px%3b%7d%23mermaid-dark-0%20.flowchart-link%7bstroke:lightgrey%3bfill:none%3b%7d%23mermaid-dark-0%20.edgeLabel%7bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3btext-align:center%3b%7d%23mermaid-dark-0%20.edgeLabel%20rect%7bopacity:0.5%3bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3bfill:hsl(0%2c%200%25%2c%2034.4117647059%25)%3b%7d%23mermaid-dark-0%20.labelBkg%7bbackground-color:rgba(87.75%2c%2087.75%2c%2087.75%2c%200.5)%3b%7d%23mermaid-dark-0%20.cluster%20rect%7bfill:hsl(180%2c%201.5873015873%25%2c%2028.3529411765%25)%3bstroke:rgba(255%2c%20255%2c%20255%2c%200.25)%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.cluster%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(20%2c%201.5873015873%25%2c%2012.3529411765%25)%3bborder:1px%20solid%20rgba(255%2c%20255%2c%20255%2c%200.25)%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-dark-0%20.flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20:root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;6&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%200%20L%2010%205%20L%200%2010%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;4.5&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%205%20L%2010%2010%20L%2010%200%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;11&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossEnd&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;12&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossStart&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cg%20class=&#x27;root&#x27;%3e%3cg%20class=&#x27;clusters&#x27;/%3e%3cg%20class=&#x27;edgePaths&#x27;%3e%3cpath%20d=&#x27;M487.98%2c33L487.98%2c37.167C487.98%2c41.333%2c487.98%2c49.667%2c488.046%2c57.2C488.113%2c64.734%2c488.245%2c71.467%2c488.311%2c74.834L488.377%2c78.201&#x27;%20id=&#x27;L-START-Q1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-START%20LE-Q1&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M411.897%2c229.307L371.033%2c247.654C330.17%2c266.002%2c248.442%2c302.696%2c207.579%2c346.068C166.715%2c389.44%2c166.715%2c439.49%2c166.715%2c489.539C166.715%2c539.589%2c166.715%2c589.638%2c166.785%2c619.53C166.856%2c649.421%2c166.997%2c659.155%2c167.068%2c664.021L167.138%2c668.888&#x27;%20id=&#x27;L-Q1-L1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-Q1%20LE-L1&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M156.496%2c802.172L155.05%2c809.541C153.604%2c816.911%2c150.712%2c831.651%2c149.266%2c843.804C147.82%2c855.957%2c147.82%2c865.524%2c147.82%2c870.307L147.82%2c875.091&#x27;%20id=&#x27;L-L1-L2-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-L1%20LE-L2&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M204.444%2c775.662L218.119%2c787.45C231.795%2c799.238%2c259.145%2c822.814%2c285.355%2c844.231C311.564%2c865.648%2c336.632%2c884.905%2c349.167%2c894.533L361.701%2c904.162&#x27;%20id=&#x27;L-L1-END-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-L1%20LE-END&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M542.533%2c251.838L556.332%2c266.43C570.13%2c281.022%2c597.727%2c310.206%2c611.596%2c329.665C625.465%2c349.124%2c625.606%2c358.858%2c625.677%2c363.724L625.747%2c368.591&#x27;%20id=&#x27;L-Q1-Q2-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-Q1%20LE-Q2&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M574.614%2c554.977L563.331%2c569.096C552.049%2c583.214%2c529.483%2c611.451%2c518.275%2c632.957C507.067%2c654.463%2c507.216%2c669.238%2c507.29%2c676.625L507.365%2c684.013&#x27;%20id=&#x27;L-Q2-I1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-Q2%20LE-I1&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M531.796%2c773.388L541.718%2c785.555C551.64%2c797.722%2c571.484%2c822.056%2c581.406%2c842.007C591.328%2c861.957%2c591.328%2c877.524%2c591.328%2c885.307L591.328%2c893.091&#x27;%20id=&#x27;L-I1-I2-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-I1%20LE-I2&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M480.487%2c770.834L467.897%2c783.427C455.306%2c796.02%2c430.126%2c821.205%2c415.427%2c843.103C400.728%2c865.001%2c396.511%2c883.611%2c394.402%2c892.917L392.293%2c902.222&#x27;%20id=&#x27;L-I1-END-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-I1%20LE-END&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M677.034%2c554.977L688.15%2c569.096C699.266%2c583.214%2c721.498%2c611.451%2c732.614%2c637.661C743.73%2c663.871%2c743.73%2c688.055%2c743.73%2c700.147L743.73%2c712.239&#x27;%20id=&#x27;L-Q2-N1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-Q2%20LE-N1&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg%20class=&#x27;edgeLabels&#x27;%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(166.71484375%2c%20489.5390625)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-50.2578125%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;100.515625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eS%c3%ad:%20Login%20shell%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(147.8203125%2c%20846.390625)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-10.2265625%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;20.453125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eNo%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(286.49609375%2c%20846.390625)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-7.5625%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;15.125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eS%c3%ad%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(625.32421875%2c%20339.390625)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-10.2265625%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;20.453125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eNo%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(506.91796875%2c%20639.6875)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-84.046875%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;168.09375&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eS%c3%ad:%20Interactivo%20non-login%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(591.328125%2c%20846.390625)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-10.2265625%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;20.453125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eNo%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(404.9453125%2c%20846.390625)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-7.5625%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;15.125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eS%c3%ad%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(743.73046875%2c%20639.6875)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-100.921875%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;201.84375&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eNo:%20No%20interactivo%20(ej.%20script)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;nodes&#x27;%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-START-0&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;START&#x27;%20transform=&#x27;translate(487.98046875%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-71.1015625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;142.203125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-63.6015625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;127.203125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eArranque%20de%20bash%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-Q1-1&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;Q1&#x27;%20transform=&#x27;translate(487.98046875%2c%20194.1953125)&#x27;%3e%3cpolygon%20points=&#x27;111.1953125%2c0%20222.390625%2c-111.1953125%20111.1953125%2c-222.390625%200%2c-111.1953125&#x27;%20class=&#x27;label-container&#x27;%20transform=&#x27;translate(-111.1953125%2c111.1953125)&#x27;%20style=&#x27;&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-78.1953125%2c%20-18)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;156.390625&#x27;%20height=&#x27;36&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%c2%bfArg%200%20empieza%20por%20&#x27;-&#x27;%3cbr%20/%3eo%20lleva%20--login%3f%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-L1-3&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;L1&#x27;%20transform=&#x27;translate(166.71484375%2c%20743.0390625)&#x27;%3e%3cpolygon%20points=&#x27;69.3515625%2c0%20138.703125%2c-69.3515625%2069.3515625%2c-138.703125%200%2c-69.3515625&#x27;%20class=&#x27;label-container&#x27;%20transform=&#x27;translate(-69.3515625%2c69.3515625)&#x27;%20style=&#x27;&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-45.3515625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;90.703125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%c2%bf--noprofile%3f%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-L2-5&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;L2&#x27;%20transform=&#x27;translate(147.8203125%2c%20923.890625)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-147.8203125&#x27;%20y=&#x27;-43.5&#x27;%20width=&#x27;295.640625&#x27;%20height=&#x27;87&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-140.3203125%2c%20-36)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;280.640625&#x27;%20height=&#x27;72&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e1.%20/etc/profile%3cbr%20/%3e2.%20Primero%20legible%20entre:%3cbr%20/%3e~/.bash_profile%2c%20~/.bash_login%2c%20~/.profile%3cbr%20/%3e(Al%20salir:%20~/.bash_logout)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-END-7&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;END&#x27;%20transform=&#x27;translate(387.3828125%2c%20923.890625)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-41.7421875&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;83.484375&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-34.2421875%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;68.484375&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eShell%20listo%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-Q2-9&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;Q2&#x27;%20transform=&#x27;translate(625.32421875%2c%20489.5390625)&#x27;%3e%3cpolygon%20points=&#x27;116.1484375%2c0%20232.296875%2c-116.1484375%20116.1484375%2c-232.296875%200%2c-116.1484375&#x27;%20class=&#x27;label-container&#x27;%20transform=&#x27;translate(-116.1484375%2c116.1484375)&#x27;%20style=&#x27;&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-83.1484375%2c%20-18)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;166.296875&#x27;%20height=&#x27;36&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%c2%bfstdin/stdout%20a%20terminal%3cbr%20/%3eo%20lleva%20-i%3f%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-I1-11&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;I1&#x27;%20transform=&#x27;translate(506.91796875%2c%20743.0390625)&#x27;%3e%3cpolygon%20points=&#x27;54.2265625%2c0%20108.453125%2c-54.2265625%2054.2265625%2c-108.453125%200%2c-54.2265625&#x27;%20class=&#x27;label-container&#x27;%20transform=&#x27;translate(-54.2265625%2c54.2265625)&#x27;%20style=&#x27;&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-30.2265625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;60.453125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%c2%bf--norc%3f%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-I2-13&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;I2&#x27;%20transform=&#x27;translate(591.328125%2c%20923.890625)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-112.203125&#x27;%20y=&#x27;-25.5&#x27;%20width=&#x27;224.40625&#x27;%20height=&#x27;51&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-104.703125%2c%20-18)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;209.40625&#x27;%20height=&#x27;36&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e1.%20/etc/bashrc%20(seg%c3%ban%20distro)%3cbr%20/%3e2.%20~/.bashrc%20(o%20--rcfile%20fichero)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-N1-17&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;N1&#x27;%20transform=&#x27;translate(743.73046875%2c%20743.0390625)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-132.5859375&#x27;%20y=&#x27;-25.5&#x27;%20width=&#x27;265.171875&#x27;%20height=&#x27;51&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-125.0859375%2c%20-18)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;250.171875&#x27;%20height=&#x27;36&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eSi%20existe%20variable%20BASH_ENV:%3cbr%20/%3eejecuta%20ese%20fichero%20(sin%20usar%20PATH)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="892.31640625" /><img alt="" height="983.390625" id="mermaid-0" src="data:image/svg+xml,%3csvg id=&#x27;mermaid-0&#x27; width=&#x27;100%25&#x27; xmlns=&#x27;http://www.w3.org/2000/svg&#x27; style=&#x27;max-width: 892.31640625px%3b&#x27; viewBox=&#x27;-8 -8 892.31640625 983.390625&#x27; role=&#x27;graphics-document document&#x27; aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23333%3b%7d%23mermaid-0 .error-icon%7bfill:%23552222%3b%7d%23mermaid-0 .error-text%7bfill:%23552222%3bstroke:%23552222%3b%7d%23mermaid-0 .edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-0 .edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-0 .edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-0 .edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-0 .edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-0 .marker%7bfill:%23333333%3bstroke:%23333333%3b%7d%23mermaid-0 .marker.cross%7bstroke:%23333333%3b%7d%23mermaid-0 svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-0 .label%7bfont-family:arial%2csans-serif%3bcolor:%23333%3b%7d%23mermaid-0 .cluster-label text%7bfill:%23333%3b%7d%23mermaid-0 .cluster-label span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 .label text%2c%23mermaid-0 span%2c%23mermaid-0 p%7bfill:%23333%3bcolor:%23333%3b%7d%23mermaid-0 .node rect%2c%23mermaid-0 .node circle%2c%23mermaid-0 .node ellipse%2c%23mermaid-0 .node polygon%2c%23mermaid-0 .node path%7bfill:%23ECECFF%3bstroke:%239370DB%3bstroke-width:1px%3b%7d%23mermaid-0 .flowchart-label text%7btext-anchor:middle%3b%7d%23mermaid-0 .node .katex path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-0 .node .label%7btext-align:center%3b%7d%23mermaid-0 .node.clickable%7bcursor:pointer%3b%7d%23mermaid-0 .arrowheadPath%7bfill:%23333333%3b%7d%23mermaid-0 .edgePath .path%7bstroke:%23333333%3bstroke-width:2.0px%3b%7d%23mermaid-0 .flowchart-link%7bstroke:%23333333%3bfill:none%3b%7d%23mermaid-0 .edgeLabel%7bbackground-color:%23e8e8e8%3btext-align:center%3b%7d%23mermaid-0 .edgeLabel rect%7bopacity:0.5%3bbackground-color:%23e8e8e8%3bfill:%23e8e8e8%3b%7d%23mermaid-0 .labelBkg%7bbackground-color:rgba(232%2c 232%2c 232%2c 0.5)%3b%7d%23mermaid-0 .cluster rect%7bfill:%23ffffde%3bstroke:%23aaaa33%3bstroke-width:1px%3b%7d%23mermaid-0 .cluster text%7bfill:%23333%3b%7d%23mermaid-0 .cluster span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(80%2c 100%25%2c 96.2745098039%25)%3bborder:1px solid %23aaaa33%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-0 .flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23333%3b%7d%23mermaid-0 :root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;6&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 0 L 10 5 L 0 10 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;4.5&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 5 L 10 10 L 10 0 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;11&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;-1&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossEnd&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;12&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossStart&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;-1&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cg class=&#x27;root&#x27;%3e%3cg class=&#x27;clusters&#x27;/%3e%3cg class=&#x27;edgePaths&#x27;%3e%3cpath d=&#x27;M487.98%2c33L487.98%2c37.167C487.98%2c41.333%2c487.98%2c49.667%2c488.046%2c57.2C488.113%2c64.734%2c488.245%2c71.467%2c488.311%2c74.834L488.377%2c78.201&#x27; id=&#x27;L-START-Q1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-START LE-Q1&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M411.897%2c229.307L371.033%2c247.654C330.17%2c266.002%2c248.442%2c302.696%2c207.579%2c346.068C166.715%2c389.44%2c166.715%2c439.49%2c166.715%2c489.539C166.715%2c539.589%2c166.715%2c589.638%2c166.785%2c619.53C166.856%2c649.421%2c166.997%2c659.155%2c167.068%2c664.021L167.138%2c668.888&#x27; id=&#x27;L-Q1-L1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-Q1 LE-L1&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M156.496%2c802.172L155.05%2c809.541C153.604%2c816.911%2c150.712%2c831.651%2c149.266%2c843.804C147.82%2c855.957%2c147.82%2c865.524%2c147.82%2c870.307L147.82%2c875.091&#x27; id=&#x27;L-L1-L2-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-L1 LE-L2&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M204.444%2c775.662L218.119%2c787.45C231.795%2c799.238%2c259.145%2c822.814%2c285.355%2c844.231C311.564%2c865.648%2c336.632%2c884.905%2c349.167%2c894.533L361.701%2c904.162&#x27; id=&#x27;L-L1-END-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-L1 LE-END&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M542.533%2c251.838L556.332%2c266.43C570.13%2c281.022%2c597.727%2c310.206%2c611.596%2c329.665C625.465%2c349.124%2c625.606%2c358.858%2c625.677%2c363.724L625.747%2c368.591&#x27; id=&#x27;L-Q1-Q2-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-Q1 LE-Q2&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M574.614%2c554.977L563.331%2c569.096C552.049%2c583.214%2c529.483%2c611.451%2c518.275%2c632.957C507.067%2c654.463%2c507.216%2c669.238%2c507.29%2c676.625L507.365%2c684.013&#x27; id=&#x27;L-Q2-I1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-Q2 LE-I1&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M531.796%2c773.388L541.718%2c785.555C551.64%2c797.722%2c571.484%2c822.056%2c581.406%2c842.007C591.328%2c861.957%2c591.328%2c877.524%2c591.328%2c885.307L591.328%2c893.091&#x27; id=&#x27;L-I1-I2-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-I1 LE-I2&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M480.487%2c770.834L467.897%2c783.427C455.306%2c796.02%2c430.126%2c821.205%2c415.427%2c843.103C400.728%2c865.001%2c396.511%2c883.611%2c394.402%2c892.917L392.293%2c902.222&#x27; id=&#x27;L-I1-END-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-I1 LE-END&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M677.034%2c554.977L688.15%2c569.096C699.266%2c583.214%2c721.498%2c611.451%2c732.614%2c637.661C743.73%2c663.871%2c743.73%2c688.055%2c743.73%2c700.147L743.73%2c712.239&#x27; id=&#x27;L-Q2-N1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-Q2 LE-N1&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg class=&#x27;edgeLabels&#x27;%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(166.71484375%2c 489.5390625)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-50.2578125%2c -9)&#x27;%3e%3cforeignObject width=&#x27;100.515625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eS%c3%ad: Login shell%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(147.8203125%2c 846.390625)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-10.2265625%2c -9)&#x27;%3e%3cforeignObject width=&#x27;20.453125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eNo%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(286.49609375%2c 846.390625)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-7.5625%2c -9)&#x27;%3e%3cforeignObject width=&#x27;15.125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eS%c3%ad%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(625.32421875%2c 339.390625)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-10.2265625%2c -9)&#x27;%3e%3cforeignObject width=&#x27;20.453125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eNo%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(506.91796875%2c 639.6875)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-84.046875%2c -9)&#x27;%3e%3cforeignObject width=&#x27;168.09375&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eS%c3%ad: Interactivo non-login%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(591.328125%2c 846.390625)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-10.2265625%2c -9)&#x27;%3e%3cforeignObject width=&#x27;20.453125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eNo%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(404.9453125%2c 846.390625)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-7.5625%2c -9)&#x27;%3e%3cforeignObject width=&#x27;15.125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eS%c3%ad%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(743.73046875%2c 639.6875)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-100.921875%2c -9)&#x27;%3e%3cforeignObject width=&#x27;201.84375&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eNo: No interactivo (ej. script)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;nodes&#x27;%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-START-0&#x27; data-node=&#x27;true&#x27; data-id=&#x27;START&#x27; transform=&#x27;translate(487.98046875%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-71.1015625&#x27; y=&#x27;-16.5&#x27; width=&#x27;142.203125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-63.6015625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;127.203125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eArranque de bash%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-Q1-1&#x27; data-node=&#x27;true&#x27; data-id=&#x27;Q1&#x27; transform=&#x27;translate(487.98046875%2c 194.1953125)&#x27;%3e%3cpolygon points=&#x27;111.1953125%2c0 222.390625%2c-111.1953125 111.1953125%2c-222.390625 0%2c-111.1953125&#x27; class=&#x27;label-container&#x27; transform=&#x27;translate(-111.1953125%2c111.1953125)&#x27; style=&#x27;&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-78.1953125%2c -18)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;156.390625&#x27; height=&#x27;36&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%c2%bfArg 0 empieza por &#x27;-&#x27;%3cbr /%3eo lleva --login%3f%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-L1-3&#x27; data-node=&#x27;true&#x27; data-id=&#x27;L1&#x27; transform=&#x27;translate(166.71484375%2c 743.0390625)&#x27;%3e%3cpolygon points=&#x27;69.3515625%2c0 138.703125%2c-69.3515625 69.3515625%2c-138.703125 0%2c-69.3515625&#x27; class=&#x27;label-container&#x27; transform=&#x27;translate(-69.3515625%2c69.3515625)&#x27; style=&#x27;&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-45.3515625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;90.703125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%c2%bf--noprofile%3f%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-L2-5&#x27; data-node=&#x27;true&#x27; data-id=&#x27;L2&#x27; transform=&#x27;translate(147.8203125%2c 923.890625)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-147.8203125&#x27; y=&#x27;-43.5&#x27; width=&#x27;295.640625&#x27; height=&#x27;87&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-140.3203125%2c -36)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;280.640625&#x27; height=&#x27;72&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e1. /etc/profile%3cbr /%3e2. Primero legible entre:%3cbr /%3e~/.bash_profile%2c ~/.bash_login%2c ~/.profile%3cbr /%3e(Al salir: ~/.bash_logout)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-END-7&#x27; data-node=&#x27;true&#x27; data-id=&#x27;END&#x27; transform=&#x27;translate(387.3828125%2c 923.890625)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-41.7421875&#x27; y=&#x27;-16.5&#x27; width=&#x27;83.484375&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-34.2421875%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;68.484375&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eShell listo%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-Q2-9&#x27; data-node=&#x27;true&#x27; data-id=&#x27;Q2&#x27; transform=&#x27;translate(625.32421875%2c 489.5390625)&#x27;%3e%3cpolygon points=&#x27;116.1484375%2c0 232.296875%2c-116.1484375 116.1484375%2c-232.296875 0%2c-116.1484375&#x27; class=&#x27;label-container&#x27; transform=&#x27;translate(-116.1484375%2c116.1484375)&#x27; style=&#x27;&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-83.1484375%2c -18)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;166.296875&#x27; height=&#x27;36&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%c2%bfstdin/stdout a terminal%3cbr /%3eo lleva -i%3f%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-I1-11&#x27; data-node=&#x27;true&#x27; data-id=&#x27;I1&#x27; transform=&#x27;translate(506.91796875%2c 743.0390625)&#x27;%3e%3cpolygon points=&#x27;54.2265625%2c0 108.453125%2c-54.2265625 54.2265625%2c-108.453125 0%2c-54.2265625&#x27; class=&#x27;label-container&#x27; transform=&#x27;translate(-54.2265625%2c54.2265625)&#x27; style=&#x27;&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-30.2265625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;60.453125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%c2%bf--norc%3f%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-I2-13&#x27; data-node=&#x27;true&#x27; data-id=&#x27;I2&#x27; transform=&#x27;translate(591.328125%2c 923.890625)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-112.203125&#x27; y=&#x27;-25.5&#x27; width=&#x27;224.40625&#x27; height=&#x27;51&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-104.703125%2c -18)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;209.40625&#x27; height=&#x27;36&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e1. /etc/bashrc (seg%c3%ban distro)%3cbr /%3e2. ~/.bashrc (o --rcfile fichero)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-N1-17&#x27; data-node=&#x27;true&#x27; data-id=&#x27;N1&#x27; transform=&#x27;translate(743.73046875%2c 743.0390625)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-132.5859375&#x27; y=&#x27;-25.5&#x27; width=&#x27;265.171875&#x27; height=&#x27;51&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-125.0859375%2c -18)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;250.171875&#x27; height=&#x27;36&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eSi existe variable BASH_ENV:%3cbr /%3eejecuta ese fichero (sin usar PATH)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="892.31640625" /></picture>

| Tipo de shell                             | Cómo se identifica / arranca                                          | Ficheros que lee y ejecuta (por orden)                                                                                                                                        | Opciones que alteran el comportamiento                                |
| :---------------------------------------- | :-------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------- |
| **Intérprete de entrada (*login shell*)** | Arg 0 empieza por `-` o invocado con `--login`                        | 1. `/etc/profile` (si existe, de `root`)<br/>2. El **primero** existente y legible entre: `~/.bash_profile`, `~/.bash_login`, `~/.profile`<br/>*(Al salir: `~/.bash_logout`)* | `--noprofile` inhibe la lectura de estos ficheros.                    |
| **Intérprete interactivo (*non-login*)**  | `stdin`/`stdout` conectados a terminal o invocado con `-i`            | 1. `/etc/bashrc` (en algunas distros, de `root`)<br/>2. `~/.bashrc`                                                                                                           | `--norc` lo evita; `--rcfile fichero` usa otro en vez de `~/.bashrc`. |
| **Intérprete no interactivo**             | No cumple las condiciones anteriores (ej. subintérprete de un script) | Evalúa variable de entorno **`BASH_ENV`** (`if [ -n "$BASH_ENV" ]; then . "$BASH_ENV"; fi`; no usa `PATH`)                                                                    | —                                                                     |

Los ficheros empezados por `.` son **ocultos** (visibles con `ls -a`); `~` abrevia el directorio inicial del usuario. Si alguno de estos ficheros existe pero no puede leerse, `bash` informa de un error.

***

## 9. La función de librería `system()`

Permite invocar órdenes del intérprete desde un programa en C:

```c
#include <stdlib.h>
int system(const char *orden);
```

* Ejecuta `orden` invocando a **`/bin/sh`** y espera a que termine.
* **Valores de retorno**:
  * `-1`: falla la creación o espera del proceso hijo (`fork()` / `wait()`).
  * Estado codificado tipo `wait()` cuyo **`WEXITSTATUS(status) == 127`**: falla la invocación/ejecución de `/bin/sh` en el proceso hijo *(no devuelve el entero literal `127` sin decodificar)*.
  * En caso contrario: devuelve el estado de terminación de la orden (en POSIX decodificable con `WEXITSTATUS(status)`; `0` si terminó con éxito).

:::note[Nota sobre el texto del libro en `system()`]
En el texto oficial del libro (p. 112) **no** se invierten `-1` y `127`: acierta en asociar `127` al fallo de `/bin/sh` (aunque omite que va codificado en formato `wait()`, decodificable con `WEXITSTATUS(status)`), pero yerra en `-1` al atribuirlo a un error de la orden ejecutada en vez de a un fallo de `fork()`/`wait()`. Recuerda ambos detalles para el examen.
:::

***

## 10. Resumen de puntos clave del Tema 2

1. **Acceso y consolas**: `login` + `password` (*case-sensitive*), consolas virtuales (`Alt+F[n]` / `Ctrl+Alt+F[n]`) y terminales gráficos.
2. **Comandos básicos**: `cd`, `pwd`, `ls` (`-F`, `-l`, `-i`, `-a`), `mkdir`, `cp`, `mv`, `rm` (`-i`, `-r`), `rmdir`, `more`, `cat`, `man [sección]`, `info`, editores (`vi`, `nano`, `gedit`, `KWrite`), salida (`shutdown`, `halt`, `poweroff`, `reboot`, `exit`).
3. **Usuarios y grupos**: `root` (`#`), `sudo`, `/etc/passwd` + `/etc/shadow`, `/etc/group` + `/etc/gshadow`, `useradd`/`adduser`, `userdel`/`deluser`, `passwd`, `addgroup`/`groupadd`, deshabilitar con `*`.
4. **Permisos**: máscara simbólica `s9..s0` y octal `M3M2M1M0`, `chmod`, significado distinto de `rwx` en archivos vs. directorios.
5. **Shell y scripts**: `sh`, `csh`, `bash`, `tcsh`; comodines (`*`, `?`, `[]`); redirecciones (`>`, `>>`, `<`, `2>`); `;` y tuberías `|` (`pipe`, `fork`, `dup`/`dup2`, `exec`); `alias`/`unalias`; órdenes internas vs. externas; variables locales (`set`, `$?`) vs. entorno (`env`, `export`, `unset`, `PATH`); depuración (`set -x`/`+x`, `tr -d '\r'`); ficheros de arranque (`profile` vs `bashrc` vs `BASH_ENV`).
6. **Control de tareas y red**: `ps`, `ps aux`, `top`, `jobs`, `&`, `Ctrl+z`, `Ctrl+c`, `fg`, `bg`, `kill`, `pkill`; `find`, `grep`, `tar`, `gzip`, `bzip2`; `configure`/`make`/`make install`, `.rpm`/`.deb`/`.tgz`; `ping`, `nslookup`, `ssh`, `scp`, `sftp`; `system()`.

***

## 11. Autoevaluación oficial y respuestas (Apéndice A — 10.2)

### 2A) ¿Qué es una consola del sistema?

:::note[Respuesta oficial]
Por consola del sistema se entiende el monitor y teclado conectado directamente al sistema. UNIX proporciona acceso a consolas virtuales, lo que permitirá tener más de una sesión de trabajo activa.
:::

### 2B) ¿Qué es un intérprete de comandos?

:::note[Respuesta oficial]
Un intérprete de comandos (shell) es simplemente un programa de utilidad que permite al usuario comunicarse con el sistema. Básicamente lo que hace es leer las órdenes o comandos que teclea el usuario en la línea de órdenes, buscar los programas ejecutables asociados a las mismas y ejecutarlos.
El formato general de una orden o comando de UNIX es el siguiente:
`nombre_orden -opciones parámetro1 parámetro2 ... parámetroN`
:::

### 2C) ¿Qué orden se utiliza para crear un directorio?

:::note[Respuesta oficial]
Para crear un nuevo directorio se usa la orden `mkdir`. Su sintaxis es:
`mkdir dir1 dir2 ... dirN`
donde `dir1, dir2, ..., dirN` son los nombres de los directorios que se desean crear.
:::

### 2D) ¿Qué orden se utiliza para mover un fichero?

:::note[Respuesta oficial]
Para mover ficheros de un directorio a otro se puede usar la orden `mv` cuya sintaxis es:
`mv fichero1 fichero2 ... ficheroN destino`
donde `fichero1, fichero2, ..., ficheroN` son las rutas de acceso de los ficheros que se desean mover y `destino` es el directorio destino.
:::

### 2E) ¿Qué comandos se pueden emplear para salir del sistema?

:::note[Respuesta oficial]
Para salir del sistema UNIX de forma segura se recomienda usar el comando `shutdown`. En la invocación de este comando se puede especificar que tras salir del sistema la computadora se apague o se reinicie.
Si se desea salir del sistema UNIX más rápidamente y apagar la computadora se pueden teclear los comandos `halt` o `poweroff`. Si se desea reiniciar la computadora se puede usar el comando `reboot`.
:::

### 2F) ¿Qué información almacena el sistema sobre las cuentas de usuarios?

:::note[Respuesta oficial]
El sistema almacena información sobre las cuentas de usuarios en el fichero `/etc/passwd`. Cada línea de este fichero contiene la siguiente información acerca de un único usuario:

* Nombre de usuario (login). Es un identificador único dado a cada usuario del sistema. Este identificador puede contener los siguientes caracteres: letras, dígitos, `'_'` y `'.'`. Además su longitud está limitada normalmente a 8 caracteres.
* Identificador de usuario real (`uid`). Es un número único dado a cada usuario del sistema.
* Identificador de grupo real (`gid`). Es un número único dado a cada grupo de usuarios del sistema.
* Contraseña (password). Es una clave personal secreta que posee cada usuario para poder entrar en el sistema. Como medida de seguridad el sistema almacena encriptada esta clave. Es usual encontrar en este campo simplemente el carácter `'x'`. Esto significa que la contraseña se encuentra almacenada dentro del archivo `/etc/shadow` que únicamente puede leer el superusuario. De esta forma obtener la contraseña de un usuario es mucho más difícil.
* Nombre real o completo del usuario.
* Directorio de trabajo inicial. Es el directorio desde donde inicialmente empezará a trabajar el usuario cuando acceda al sistema. Cada usuario debe tener su propio directorio inicial, normalmente como un subdirectorio del directorio `/home`.
* Intérprete de comandos inicial. Es el intérprete de comandos con el que comenzará a trabajar el usuario cuando acceda al sistema.

:::

### 2G) ¿Cómo se obtiene la máscara de modo simbólica de un archivo?

:::note[Respuesta oficial]
El comando `ls -l` muestra información detallada sobre los ficheros contenidos en el directorio de trabajo actual. En concreto al principio de la línea asociada a cada fichero muestra una cadena de caracteres con información sobre la máscara de modo del fichero. A dicha cadena se le denominará máscara de modo simbólica.
:::

### 2H) ¿Qué utilidad tiene el comodín `*` y en qué se diferencia del carácter `?`?

:::note[Respuesta oficial]
El comodín `'*'` hace referencia a cualquier carácter o cadena de caracteres en el fichero. Por ejemplo, cuando se usa el carácter `'*'` en el nombre de un fichero, el intérprete de comandos lo sustituye por todas las combinaciones posibles provenientes de los ficheros en el directorio de trabajo.
El proceso de la sustitución de `'*'` en nombres de ficheros es llamado expansión de comodines y es efectuado por el intérprete de comandos.
La diferencia respecto al carácter `'?'` es que el comodín `'*'` se puede sustituir en la expansión por varios caracteres mientras que el carácter `'?'` se sustituye por uno solo.
:::

### 2I) ¿Se pueden asignar alias a los comandos?

:::note[Respuesta oficial]
Sí, en ciertas ocasiones se suelen utilizar comandos que son difíciles de recordar o que son demasiado extensos. En UNIX existe la posibilidad de dar un nombre alternativo o alias a un comando con el fin de que cada vez que se quiera ejecutar, solo se use el nombre alternativo. Obviamente se debe procurar que el alias que se utilice sea corto y fácil de recordar.
Para definir un alias solo se necesita usar el comando `alias`, su sintaxis es:
`alias nombre='definición'`
:::

### 2J) Explica qué es un shell script y sus principales ventajas e inconvenientes.

:::note[Respuesta oficial]
Los shell scripts son ficheros de texto que contienen programas escritos en el lenguaje del intérprete de comandos. Para poder ejecutar un shell script es necesario que su fichero de texto asociado tenga activados, al menos, los permisos de lectura y ejecución.
La principal ventaja que presenta un shell script frente a un programa compilado es la portabilidad. Otra ventaja es la facilidad de lectura e interpretación.
El principal inconveniente que presenta un shell script respecto a un programa compilado es la lentitud de ejecución. Otro inconveniente es que el código resulta visible a cualquier usuario que lo pueda ejecutar.
:::

### 2K) Describe el funcionamiento de un intérprete de comandos.

:::note[Respuesta oficial]
En primer lugar, un intérprete de comandos es un fichero ejecutable. El proceso que se crea asociado a la ejecución de dicho fichero lee y ejecuta las órdenes establecidas en los diferentes ficheros de arranque del intérprete para configurar sus variables internas. A continuación muestra el marcador en pantalla y se queda a la espera de recibir órdenes del usuario. De forma general, las órdenes que se pueden ejecutar en un intérprete de comandos pueden ser de dos tipos: órdenes internas y externas. Las internas son las órdenes implementadas en el propio intérprete y las externas corresponden a la invocación de otros ficheros ejecutables.
:::

### 2L) ¿Qué es una variable de intérprete de comandos?

:::note[Respuesta oficial]
Cuando se ejecuta un intérprete de comandos se crean, con los valores iniciales establecidos en diferentes ficheros de arranque, un conjunto de variables denominadas variables del intérprete de comandos. Estas variables son locales al intérprete y pueden ser utilizadas por todas sus órdenes internas.
:::

### 2M) ¿Qué es una variable de entorno?

:::note[Respuesta oficial]
Se denominan variables de entorno a aquellas variables del intérprete de comandos que proceden del entorno del proceso asociado al intérprete. Por ejemplo la variable `PATH`.
:::

### 2N) Describe el funcionamiento de la variable PATH.

:::note[Respuesta oficial]
La variable `PATH` es una variable de entorno que especifica las rutas de acceso a los directorios donde el intérprete debe buscar el fichero ejecutable asociado a una determinada orden externa. Esta variable no es usada, sin embargo, en la localización de los ficheros ordinarios.
Al entrar en el sistema, la variable `PATH` al igual que el resto de las variables de entorno es inicializada con un valor por defecto que se encuentra definido en los ficheros de arranque del sistema o del intérprete.
:::

### 2O) ¿Qué comando se emplea para la visualización de los procesos en ejecución?

:::note[Respuesta oficial]
El comando `ps` muestra por pantalla la lista de procesos que el usuario está ejecutando actualmente. Si se invoca con la opción `aux` (estilo BSD: `ps aux`; o `-ef` en System V), se mostrará además la utilización del procesador y de la memoria.
:::

### 2P) ¿Qué comando se emplea para eliminar un proceso?

:::note[Respuesta oficial]
Para eliminar un proceso, se utiliza el comando `kill`. Este comando toma como argumento el `pid` del proceso o el número de tarea que dicho proceso tiene asignado.
:::
