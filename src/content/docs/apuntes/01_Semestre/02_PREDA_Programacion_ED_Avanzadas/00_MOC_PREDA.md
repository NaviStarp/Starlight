---
title: MOC — Programación y Estructuras de Datos Avanzadas (PREDA)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - preda
  - moc
---

# 💻 MOC: Programación y Estructuras de Datos Avanzadas (PREDA)

:::note[Condiciones Excluyentes (Guía 2026/27)]


1. **2 Prácticas Java (BlueJ/JDK) OBLIGATORIAS:** sin ambas aprobadas, **el examen presencial no se corrige**. Exigen **asistencia presencial obligatoria** a las sesiones de laboratorio (también si vas a septiembre).
2. **Trampa del test:** `3` aciertos + `1` fallo = **$2{,}7 < 3 \Rightarrow$ suspenso automático sin corrección del problema**.
3. **Apartado 1 del problema excluyente:** en el problema de desarrollo (**4 puntos**), **fallar el apartado 1 anula los 4 puntos enteros** (los apartados 2, 3 y 4 solo se puntúan si el 1 es correcto).

:::

***

## 🎯 Reglas Oficiales de Examen y Evaluación (2026/27)

* **Formato:** Mixto — **6 preguntas tipo test** (contestadas en **hoja de lectura óptica**) + **1 problema de desarrollo (4 puntos)**.
* **Duración:** **120 minutos**. **Material permitido:** **Ninguno**.
* **Corrección test:** Acierto **`+1`**, Fallo **`-0,3`**, Blanco `0`. Mínimo **`3` puntos** en el test para corregir el problema.
* **Rúbrica obligatoria del problema de desarrollo (4 puntos, en orden estricto):**
  1. Elección razonada del esquema + **estructura general del esquema** + aplicación al problema (**0,5 pts** — *excluyente: fallarlo anula los 4 puntos*).
  2. Descripción de estructuras de datos necesarias (**0,5 pts, solo si 1 es correcto**).
  3. Algoritmo completo refinando el esquema (**2,5 pts, solo si 1 es correcto**; demostración de optimalidad si Voraz; ecuaciones de recurrencia si PD).
  4. Estudio del coste (**0,5 pts, solo si 1 es correcto**).
* **Nota mínima en examen para aprobar:** **`4,5`** sobre 10, pero **solo aprueba si $0{,}8\cdot \text{Examen} + P_1 + P_2 \ge 5{,}0$** (sacar `4,5` requiere $P_1 + P_2 \ge 1{,}4$, p. ej. 2 Notables `+1,5`; con 2 Aprobados `+1,0` se necesita al menos **`5,0`** en el examen).
* **Baremo discreto de prácticas (máx. +2 ptos):** por cada práctica aprobada: **Aprobado `+0,5`**, **Notable `+0,75`**, **Sobresaliente `+1`**. Compilación independiente del IDE + especificar versión de JDK. Plagio = suspenso todo el curso. Se conservan 1 curso adicional solo si **ambas** están aprobadas.
* **Fórmula de nota final:**
  $$
  \text{Nota Final} = 0{,}8 \cdot \text{Examen} + P_1 + P_2 \qquad (P_1, P_2 \in \{0{,}5,\ 0{,}75,\ 1{,}0\};\ \text{Test} \ge 3,\ \text{Examen} \ge 4{,}5,\ \text{Nota Final} \ge 5{,}0)
  $$

***

## 🧭 Ruta de Estudio Paso a Paso (Checklist para el Examen)

1. [ ] **Paso 1 — Arranque + Prácticas:** contactar con el tutor del Centro Asociado, confirmar asistencia presencial obligatoria y preparar JDK + BlueJ.
2. [ ] **Paso 2 — [Tema 1](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-1-introducción-y-esquemas-algorítmicos) + [Tema 2](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-2-estructuras-de-datos-avanzadas) (base obligatoria):** estudiar Grafos (apoyado en [Matriz y lista de adyacencia](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/matriz-y-lista-de-adyacencia) y [PREDA_Dudas_Grafos](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/preda_dudas_grafos)), Montículos (`CreaMonticuloLineal` $O(n)$, `Heapsort`) y Tablas Hash (practicar a mano colisiones lineal/cuadrático/doble).
3. [ ] **Paso 3 — [Tema 3 (Voraz)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-3-algoritmos-voraces-greedy) + Práctica 1:** dominar Prim, Kruskal, Dijkstra, Planificación con plazos (`libre[]`/Union-Find), Mochila fraccionable y **demostraciones de optimalidad**.
4. [ ] **Paso 4 — [Tema 4 (Divide y Vencerás)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-4-divide-y-vencerás):** memorizar tablas de recurrencias geométrica/aritmética y practicar `Mergesort`, `Quicksort`, `Mayoritario`, `Liga de equipos` y `Skyline`.
5. [ ] **Paso 5 — [Tema 5 (Programación Dinámica)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-5-programación-dinámica):** dominar los 4 pasos (recurrencia, tabla, orden llenado y reconstrucción) en Cambio, Mochila 0-1, Distancia de edición, Matrices y Floyd.
6. [ ] **Paso 6 — [Tema 6 (Backtracking)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-6-vuelta-atrás-backtracking) + Práctica 2:** practicar representación ($2^n$ vs. $n!$), podas, desmarcado y cotas superiores.
7. [ ] **Paso 7 — [Tema 7 (Ramificación y Poda)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-7-ramificación-y-poda-branch-and-bound):** dominar `EstimacionOpt`/`EstimacionPes`, empates `<=`/`>=`, `cota <- infinito` en TSP y bugs del libro (ver [Fe_de_erratas.pdf](/apuntes/Fe_de_erratas.pdf)).
8. [ ] **Paso 8 — Simulacros (120 min sin material):** repasar [PREDA_Guia_Rapida_Examen](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen) y resolver 3–4 exámenes de `03_Practica_y_Examenes/Examenes/` (jamás arriesgar un `3+1` en el test).

***

## 🗺️ Mapa de Contenidos (Temario)

* [Tema 1. Introducción y Esquemas Algorítmicos](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-1-introducción-y-esquemas-algorítmicos)
* [Tema 2. Estructuras de Datos Avanzadas](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-2-estructuras-de-datos-avanzadas)
* [Tema 3. Algoritmos Voraces (Greedy)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-3-algoritmos-voraces-greedy)
* [Tema 4. Divide y Vencerás](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-4-divide-y-vencerás)
* [Tema 5. Programación Dinámica](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-5-programación-dinámica)
* [Tema 6. Vuelta Atrás (Backtracking)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-6-vuelta-atrás-backtracking)
* [Tema 7. Ramificación y Poda (Branch and Bound)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-7-ramificación-y-poda-branch-and-bound)

***

## ⚡ Repaso, Práctica, Material Oficial y Podcast

* **Repaso y chuletas (`02_Repaso_y_Chuletas/`):**
  * [🗺️ Roadmap Visual de Aprobado (PREDA — Prioridades 80/20 y Estrategia)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_roadmap)
  * [⚡ Guía Rápida de Examen (PREDA — Esquemas y Complejidades)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen)
* **Práctica y exámenes (`03_Practica_y_Examenes/`):**
  * [📝 Plantillas de Desarrollo, Pseudocódigos Modelo y Checklist de Prácticas](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/03_practica_y_examenes/preda_plantillas_y_pseudocodigos_examen)
  * `Examenes/`: **30 exámenes oficiales UNED** (2022–2026, Febrero y Septiembre, Tipos A/B).
  * [ ] **PREDA - Práctica 1 (Java)** *(obligatoria)*
  * [ ] **PREDA - Práctica 2 (Java)** *(obligatoria)*
* **Material oficial y apoyo (`04_Material_Oficial/`):**
  * [📘 Libro base: Programación y Estructuras de Datos Avanzadas](</apuntes/Programacion y estructuras.pdf>)
  * [🛠️ Fe de erratas oficial (2.ª Reimpresión 2020)](/apuntes/Fe_de_erratas.pdf)
  * [Apoyo: Matriz y lista de adyacencia](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/matriz-y-lista-de-adyacencia)
  * [Apoyo: Conceptos clave resueltos de Grafos](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/preda_dudas_grafos)
* **Podcast (`05_Podcast/`):**
  * [EP01 - Introducción y Esquemas Algorítmicos](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep01---introducción-y-esquemas-algorítmicos) *(\~12 min)*
  * [EP02 - Estructuras de Datos Avanzadas](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep02---estructuras-de-datos-avanzadas) *(\~14 min)*
  * [EP03 - Algoritmos Voraces (Greedy)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep03---algoritmos-voraces-greedy) *(\~14 min)*
  * [EP04 - Divide y Vencerás](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep04---divide-y-vencerás) *(\~12 min)*
  * [EP05 - Programación Dinámica](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep05---programación-dinámica) *(\~14 min)*
  * [EP06 - Vuelta Atrás (Backtracking)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep06---vuelta-atrás-backtracking) *(\~12 min)*
  * [EP07 - Ramificación y Poda (Branch and Bound)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep07---ramificación-y-poda-branch-and-bound) *(\~12 min)*
