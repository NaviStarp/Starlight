---
title: MOC — Diseño y Administración de Sistemas Operativos (DASO)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - daso
  - unix
  - moc
---

# 🐧 MOC: Diseño y Administración de Sistemas Operativos (DASO)

:::note[Texto base y clave del examen]
**Fundamentos del Sistema Operativo UNIX** (2.ª ed., rev. 25/09/2026) — Díaz, Muñoz Mansilla y Chaos García (UNED). [LIBRO_DyASO_2026-2027.pdf](/apuntes/LIBRO_DyASO_2026-2027.pdf)
**¡Atención!** El examen es **100% DE DESARROLLO** (NO es tipo test).
:::

***

## 🎯 Reglas Oficiales de Examen y Evaluación (2026/27)

* **Formato:** **Desarrollo** — 4, 5 o 6 preguntas teórico-prácticas (tabla guía: 5).
* **Duración:** **120 minutos**.
* **Material permitido:** **Solo calculadora no programable** (sin libro ni apuntes).
* **PEDs (2 prácticas voluntarias en curso virtual, 20%):** PED 1 (ppios. dic.) y PED 2 (ppios. ene.); nota $= (\text{PED}_1 + \text{PED}_2)/2$. **Se guardan para septiembre.**
* **Fórmula de nota final:** $\text{Nota Final} = 0{,}8 \cdot \text{Examen} + 0{,}2 \cdot \text{Media\_PEDs}$.
* **Sin hacer las PEDs:** nota mínima en examen **`6,25`** (nota máxima final: **`8,0`**).

***

## 🧭 Ruta de Estudio Paso a Paso (Checklist para el Examen)

1. [ ] **Paso 1 — Temas 1–2 (Fundamentos, permisos y `bash`):** dominar máscara de 16 bits, `(~umask) & modo`, descriptores vs. tabla de ficheros abiertos, permisos en directorios, arranque de `bash`, scripts y `system()`. *(Arranque PED 1).*
2. [ ] **Paso 2 — Temas 3–4 (Procesos):** memorizar las 5 estructuras del núcleo (tabla procesos, área U, tabla regiones local y global, pila núcleo), `inthand()`, `syscall()`, `fork()`, `exit()`, `wait()`, `exec()`, `sleep()`/`wakeup()` y señales.
3. [ ] **Paso 3 — Tema 5 (Planificación):** practicar cálculos de `p_usrpri`/`decay` (SVR3 vs. BSD4.3, Ejemplo 5.5), escalas tradicional (`0–127`) vs. SVR4 (`0–159`) y Solaris 2.x. *(Entrega PED 1).*
4. [ ] **Paso 4 — Tema 6 (IPC y Sincronización):** dominar `pipe`/FIFO, IPC System V (`ftok`, `ipc_perm`, semáforos, `msgrcv`/`msgsnd`, memoria compartida) y sincronización clásica vs. SMP (*spinlocks*, variables de condición).
5. [ ] **Paso 5 — Tema 7 (Memoria SVR3):** practicar traducción `DIRV → DESV → DIRF`, contadores en COW/swap, `exec()` (`DF`/`DZ`), ladrón de páginas y fallos de validez (`SIGSEGV`) vs. protección (`SIGBUS`). *(Entrega PED 2).*
6. [ ] **Paso 6 — Temas 8–9 (Archivos y E/S):** dominar cálculos de direccionamiento de nodos-i en `s5fs`, `VOP`/`VFS`, `s5fs` vs. `FFS`, `bdevsw`/`cdevsw`, `specfs`/nodo-s común y `STREAMS`.
7. [ ] **Paso 7 — Autoevaluaciones y Simulacros (120 min):** repasar las **131 autoevaluaciones** al final de los temas, [DASO_Guia_Rapida_Examen](/apuntes/01_semestre/03_daso_diseno_admin_so/02_repaso_y_chuletas/daso_guia_rapida_examen) y hacer 3–4 exámenes de `03_Practica_y_Examenes/Examenes/` con solo calculadora no programable.

***

## 🗺️ Mapa de Contenidos (Temario)

### Bloque I — Visión General y Administración

* [Tema 1. Diseño del sistema operativo UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-1-diseño-del-sistema-operativo-unix)
* [Tema 2. Administración Básica del sistema operativo UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-2-administración-básica-del-sistema-operativo-unix)

### Bloque II — Procesos, Planificación y Sincronización

* [Tema 3. Estructuras de datos de control de procesos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-3-estructuras-de-datos-de-control-de-procesos-en-unix)
* [Tema 4. Algoritmos de control de procesos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-4-algoritmos-de-control-de-procesos-en-unix)
* [Tema 5. Planificación de procesos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-5-planificación-de-procesos-en-unix)
* [Tema 6. Comunicación y sincronización de procesos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-6-comunicación-y-sincronización-de-procesos-en-unix)

### Bloque III — Memoria, Archivos y Entrada/Salida

* [Tema 7. Gestión de memoria en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-7-gestión-de-memoria-en-unix)
* [Tema 8. Sistemas de archivos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-8-sistemas-de-archivos-en-unix)
* [Tema 9. Gestión de Entrada y Salida en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/01_temario/tema-9-gestión-de-entrada-y-salida-en-unix)

***

## ⚡ Repaso, Práctica, Material Oficial y Podcast

* **Repaso y chuletas (`02_Repaso_y_Chuletas/`):**
  * [🗺️ Roadmap Visual de Aprobado (DASO — Prioridades 80/20 y Estrategia)](/apuntes/01_semestre/03_daso_diseno_admin_so/02_repaso_y_chuletas/daso_roadmap)
  * [⚡ Guía Rápida de Examen (DASO — Estructuras, Fórmulas, Syscalls y Trampas)](/apuntes/01_semestre/03_daso_diseno_admin_so/02_repaso_y_chuletas/daso_guia_rapida_examen)
* **Práctica y exámenes (`03_Practica_y_Examenes/`):**
  * [📝 Problemas Numéricos, Recetario C/Bash y Guiones de Desarrollo](/apuntes/01_semestre/03_daso_diseno_admin_so/03_practica_y_examenes/daso_problemas_numericos_y_recetario_c_bash)
  * `Examenes/`: **14 exámenes oficiales UNED únicos** (15 PDFs de 2022–2026, Febrero y Septiembre; *nota: `2025_Septiembre.pdf` es una copia duplicada de `2024_Septiembre.pdf`*).
* **Material oficial (`04_Material_Oficial/`):**
  * [📘 Fundamentos del Sistema Operativo UNIX (2.ª ed., rev. 25/09/2026)](/apuntes/LIBRO_DyASO_2026-2027.pdf)
* **Podcast (`05_Podcast/`):**
  * [EP01 - Diseño del sistema operativo UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep01---diseño-del-sistema-operativo-unix) *(\~17 min)*
  * [EP02 - Administración Básica del sistema operativo UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep02---administración-básica-del-sistema-operativo-unix) *(\~17 min)*
  * [EP03 - Estructuras de datos de control de procesos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep03---estructuras-de-datos-de-control-de-procesos-en-unix) *(\~17 min)*
  * [EP04 - Algoritmos de control de procesos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep04---algoritmos-de-control-de-procesos-en-unix) *(\~17 min)*
  * [EP05 - Planificación de procesos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep05---planificación-de-procesos-en-unix) *(\~17 min)*
  * [EP06 - Comunicación y sincronización de procesos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep06---comunicación-y-sincronización-de-procesos-en-unix) *(\~17 min)*
  * [EP07 - Gestión de memoria en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep07---gestión-de-memoria-en-unix) *(\~17 min)*
  * [EP08 - Sistemas de archivos en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep08---sistemas-de-archivos-en-unix) *(\~17 min)*
  * [EP09 - Gestión de Entrada y Salida en UNIX](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep09---gestión-de-entrada-y-salida-en-unix) *(\~17 min)*
