---
title: MOC — Ingeniería de Computadores II (IC2)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - ic2
  - moc
---

# 🏗️ MOC: Ingeniería de Computadores II (IC2)

:::note[Material permitido en examen (Guía 2026/27)]
Un **texto sobre la temática de la asignatura** (óptimamente el libro base oficial) con **anotaciones manuscritas de aclaraciones y correcciones de erratas** + **Calculadora no programable**. Descarga antes la **lista oficial de erratas del libro** en Ágora.
:::

***

## 🎯 Reglas Oficiales de Examen y Evaluación (2026/27)

* **Formato:** Desarrollo — **3 problemas prácticos/razonamiento** (120 minutos).
* **PED (voluntaria, 10%):** 1 práctica en ensamblador en simulador oficial (Temas 1 y 3). Plazo: lunes posterior a la última semana de exámenes (febrero o septiembre). **Se guarda para septiembre** (no para otros cursos).
* **Nota mínima en PEP para sumar la PED:** **`0`**. Sin PED hace falta **`5,5`** (`5/0,9 ≈ 5,56`).
* **Fórmula de nota final:** $\text{Nota Final} = 0{,}9 \cdot \text{PEP} + 0{,}1 \cdot \text{PED}$.

***

## 🧭 Ruta de Estudio Paso a Paso (Checklist para el Examen)

1. [ ] **Paso 1 — Preparar libro base:** descargar de Ágora la **lista oficial de erratas**, poner pestañas y anotar a mano las aclaraciones clave (ver [IC2_Guia_Rapida_Examen](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/02_repaso_y_chuletas/ic2_guia_rapida_examen)).
2. [ ] **Paso 2 — Blindar Problema 1 ([Tema 1](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-1-procesadores-segmentados), 3 pts en 100% de exámenes):** dominar cronogramas ASG en 25 min (`LD`→`JUMP`, `SD`, `ADD`/`MULT` multiciclo) y repasar Tomasulo.
3. [ ] **Paso 3 — Blindar Problema 3 ([Tema 4](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-4-procesamiento-paralelo), 3 pts en 100% de exámenes):** dominar Tabla 4.1, clasificación 1D/2D, hipercubos (LSB→MSB), Omega/Baseline/Butterfly $8\times 8$, Omega $64\times 64$ y MSI.
4. [ ] **Paso 4 — Dominar Problema 2A ([Tema 2](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-2-procesadores-superescalares), muy frecuente en Febrero):** predicción dinámica de saltos — **comprobar SIEMPRE si es saturación o histéresis (`2023`/`2024`)**, historial exclusivo vs. único, Apéndice A (Memoria Virtual).
5. [ ] **Paso 5 — Dominar Problema 2B ([Tema 3](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-3-procesadores-vliw-y-procesadores-vectoriales), vectoriales + VLIW):** bancos/`stride`/convoyes/encadenamiento/solapamiento y VLIW (desenrollamiento, segmentación software, predicados).
6. [ ] **Paso 6 — PED (opcional, +1,0 pto directo):** \[ ] Instalar simulador oficial · \[ ] Desarrollar y entregar PED.
7. [ ] **Paso 7 — Simulacros cronometrados (120 min):** resolver 3 exámenes completos de `03_Practica_y_Examenes/Examenes/` (ya renombrados a `Febrero`/`Septiembre`; *reparto: 30 min P1 + 50 min P2 + 30 min P3 + 10 min revisión*).

***

## 🗺️ Mapa de Contenidos (Temario)

* [IC2 - Tema 1. Procesadores Segmentados](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-1-procesadores-segmentados) *(ver también [Clase 19.10.2026 (Segmentacion y Riesgos)](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/04_material_oficial/clases/clase-19102026-segmentacion-y-riesgos))*
* [IC2 - Tema 2. Procesadores Superescalares](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-2-procesadores-superescalares) *(incluye **Apéndice A: Memoria Virtual**)*
* [IC2 - Tema 3. Procesadores VLIW y Procesadores Vectoriales](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-3-procesadores-vliw-y-procesadores-vectoriales)
* [IC2 - Tema 4. Procesamiento Paralelo](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-4-procesamiento-paralelo)

***

## ⚡ Repaso, Práctica, Material Oficial y Podcast

* **Repaso y chuletas (`02_Repaso_y_Chuletas/`):**
  * [🗺️ Roadmap Visual de Aprobado (IC2 — Prioridades 80/20 y Estrategia)](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/02_repaso_y_chuletas/ic2_roadmap)
  * [⚡ Guía Rápida de Examen (IC2 — Radiografía 2022–2026 y Recetarios)](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/02_repaso_y_chuletas/ic2_guia_rapida_examen)
* **Práctica y exámenes (`03_Practica_y_Examenes/`):**
  * [📝 Problemas Adicionales Resueltos y Guía de Anotaciones del Libro](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/03_practica_y_examenes/ic2_problemas_adicionales_y_anotaciones_libro)
  * `Examenes/`: **15 exámenes oficiales UNED** (2022–2026, renombrados a `Febrero` / `Septiembre`). *(Nota: `2022_Febrero*` corresponden en pie de página a 2020/21 y `2022_Septiembre` a 2021/22).*
* **Material oficial (`04_Material_Oficial/`):**
  * [📘 Libro base: Ingeniería de Computadores II](</apuntes/Ingenieria de Computadores II.pdf>)
  * [Apoyo: Clase 19.10.2026 (Segmentación y Riesgos)](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/04_material_oficial/clases/clase-19102026-segmentacion-y-riesgos)
* **Podcast (`05_Podcast/`):**
  * [EP01 - Procesadores Segmentados](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/05_podcast/ep01---procesadores-segmentados) *(\~17 min)*
  * [EP02 - Procesadores Superescalares](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/05_podcast/ep02---procesadores-superescalares) *(\~17 min)*
  * [EP03 - Procesadores VLIW y Procesadores Vectoriales](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/05_podcast/ep03---procesadores-vliw-y-procesadores-vectoriales) *(\~17 min)*
  * [EP04 - Procesamiento Paralelo](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/05_podcast/ep04---procesamiento-paralelo) *(\~14 min)*
