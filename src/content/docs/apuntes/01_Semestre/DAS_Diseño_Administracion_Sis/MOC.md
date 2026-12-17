---
title: MOC — Diseño y Administración de Sistemas Operativos (DASO)
editUrl: false
tags:
  - uned
  - informatica
  - daso
  - unix
  - moc
---

# 🐧 MOC: Diseño y Administración de Sistemas Operativos (DASO)

:::note[Texto base de referencia]
**Fundamentos del Sistema Operativo UNIX** (2ª ed., rev. 25/09/2026) — José Manuel Díaz, Rocío Muñoz Mansilla y Dictino Chaos García (UNED). [LIBRO_DyASO_2026-2027.pdf](/apuntes/LIBRO_DyASO_2026-2027.pdf)
:::

***

## 🎯 Resultados de Aprendizaje del Texto Base

* Conocer los elementos y objetivos en el **diseño de un sistema operativo**.
* Comprender la **administración básica** de UNIX/GNU-Linux (usuarios, permisos, *shell*, *scripts*, tareas y red).
* Dominar la **visión interna del núcleo de UNIX** (estructuras de datos y algoritmos): gestión y control de procesos, planificación, IPC/sincronización, gestión de memoria, sistemas de archivos y subsistema de E/S.
* Manejar las órdenes del *shell* y programar en **C** con llamadas al sistema básicas bajo UNIX/Linux.

***

## 🗺️ Mapa de Contenidos (Temario)

### Bloque I — Visión General y Administración

* [Tema 1. Diseño del sistema operativo UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-1-diseño-del-sistema-operativo-unix)
  * Historia (BSD, System V, POSIX, GNU/Linux), arquitectura (4 niveles) y estructura (3 niveles), modos usuario/núcleo, interrupciones/excepciones, interfaz de ficheros (nodos-i, descriptores, `open`/`read`/`write`/`lseek`), `<stdio.h>` y procesos demonio.
* [Tema 2. Administración Básica del sistema operativo UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-2-administración-básica-del-sistema-operativo-unix)
  * Consolas, comandos de ficheros, usuarios/grupos (`/etc/passwd`, `/etc/shadow`, `/etc/group`), permisos octales/simbólicos y bits especiales, *shell scripts* (`bash`), redirecciones, tuberías, `PATH`, depuración, control de tareas (`jobs`, `fg`, `bg`, `kill`), ficheros de arranque y `system()`.

### Bloque II — Procesos, Planificación y Sincronización

* [Tema 3. Estructuras de datos de control de procesos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-3-estructuras-de-datos-de-control-de-procesos-en-unix)
  * Espacio de direcciones virtual y regiones, identificadores (`pid`, `uid`/`euid`, `gid`/`egid`, bits `S_ISUID`/`S_ISGID`), pila del núcleo, tabla de procesos, área U, tabla de regiones, contexto (estático y dinámico), interrupciones, interfaz de llamadas al sistema y diagrama de estados.
* [Tema 4. Algoritmos de control de procesos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-4-algoritmos-de-control-de-procesos-en-unix)
  * Creación (`fork()`), señales (`signal`, `kill`, `sigvec`/`sigaction`, máscaras y consistencia), `sleep()`/`wakeup()`, terminación (`exit`, zombi, `init`), espera (`wait`), invocación (`exec()`), hebras (núcleo, LWP, usuario).
* [Tema 5. Planificación de procesos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-5-planificación-de-procesos-en-unix)
  * Interrupciones de reloj, *callouts*, alarmas y llamadas de tiempo, planificador tradicional UNIX (`p_usrpri`, `p_cpu`, `p_nice`, colas `qs`), planificador SVR4 (clases TS, sistema, RT; `kprunrun`), planificador Solaris 2.x (núcleo expropiable, inversión y traspaso de prioridad).
* [Tema 6. Comunicación y sincronización de procesos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-6-comunicación-y-sincronización-de-procesos-en-unix)
  * IPC universales (señales, tuberías sin nombre `pipe` y FIFO), IPC System V (`ftok`, `ipc_perm`, semáforos, colas de mensajes, memoria compartida), sincronización tradicional (`npi`, `bloqueado`/`deseado`), `ptrace`, sincronización moderna (semáforos del núcleo, cerrojos *spinlocks*, variables de condición).

### Bloque III — Memoria, Archivos y Entrada/Salida

* [Tema 7. Gestión de memoria en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-7-gestión-de-memoria-en-unix)
  * Intercambio vs. demanda de páginas, estructuras SVR3 (tablas de páginas, `dbd`, `dmp`/`pfdata`, tabla de intercambio), `fork()` (COW) y `exec()` (`DF`/`DZ`), ladrón de páginas, fallos de validez y de protección, cambio de modo y área U con registros triples.
* [Tema 8. Sistemas de archivos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-8-sistemas-de-archivos-en-unix)
  * Ficheros especiales, montaje (`mount`, `/etc/fstab`), enlaces duros vs. simbólicos, caché de buffers de bloques, interfaz `nodo-v`/`sfv`, `s5fs` (nodos-i, direccionamiento directo/indirecto, superbloque, `nodo-im`), `fsck`, `FFS`/`UFS` (grupos de cilindros, fragmentos) y sistemas modernos (*journaling*, CoW/*snapshots*, *storage pools*).
* [Tema 9. Gestión de Entrada y Salida en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/temas/tema-9-gestión-de-entrada-y-salida-en-unix)
  * Hardware e interrupciones (`npi`), *drivers* (bloque, carácter, pseudodispositivos, STREAMS; parte superior/inferior), conmutadores `bdevsw[]`/`cdevsw[]`, `major`/`minor`, `specfs` y nodo-s común, arquitectura y multiplexión en STREAMS.

***

### ⚡ Recursos de Repaso para el Examen

* [⚡ Guía Rápida de Examen (Chuleta Integral: Estructuras, Fórmulas, Syscalls y Trampas)](/apuntes/01_semestre/das_diseño_administracion_sis/notas/guia_rapida_examen)

### 🎧 Podcast

* [EP01 - Diseño del sistema operativo UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep01---diseño-del-sistema-operativo-unix) *(\~17 min)*
* [EP02 - Administración Básica del sistema operativo UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep02---administración-básica-del-sistema-operativo-unix) *(\~17 min)*
* [EP03 - Estructuras de datos de control de procesos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep03---estructuras-de-datos-de-control-de-procesos-en-unix) *(\~17 min)*
* [EP04 - Algoritmos de control de procesos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep04---algoritmos-de-control-de-procesos-en-unix) *(\~17 min)*
* [EP05 - Planificación de procesos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep05---planificación-de-procesos-en-unix) *(\~17 min)*
* [EP06 - Comunicación y sincronización de procesos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep06---comunicación-y-sincronización-de-procesos-en-unix) *(\~17 min)*
* [EP07 - Gestión de memoria en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep07---gestión-de-memoria-en-unix) *(\~17 min)*
* [EP08 - Sistemas de archivos en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep08---sistemas-de-archivos-en-unix) *(\~17 min)*
* [EP09 - Gestión de Entrada y Salida en UNIX](/apuntes/01_semestre/das_diseño_administracion_sis/podcast/ep09---gestión-de-entrada-y-salida-en-unix) *(\~17 min)*

***

## 📅 Checklist de Preparación para el Examen

* [ ] **Temas 1–2**: Dominar máscara de 16 bits, cálculo de `~umask & modo`, descriptores vs. tabla de ficheros abiertos, permisos en directorios, `bash` arranque y `system()`.
* [ ] **Temas 3–4**: Memorizar estructuras del núcleo (tabla de procesos, área U, tabla de regiones por proceso y global), pasos de `fork()`, `exit()`, `wait()`, `exec()`, `sleep()`/`wakeup()` y señales.
* [ ] **Temas 5–6**: Practicar ejercicios de cálculo de prioridades (`p_usrpri`, `decay`), escalas tradicional (`0–127`) vs. SVR4 (`0–159`), reglas de `msgrcv`/`msgsnd`, semáforos/SHM System V y sincronización SMP.
* [ ] **Temas 7–9**: Dominar traducción de direcciones (`DIRV` → `DESV` → `DIRF`), fallos de validez vs. protección (COW), cálculos de direccionamiento de nodos-i en `s5fs`, `VOP`/`VFS`, `s5fs` vs. `FFS` y `bdevsw`/`cdevsw`/`specfs`/STREAMS.
* [ ] Repasar todas las cuestiones de autoevaluación incluidas al final de cada tema (extraídas con solución del Apéndice A).
