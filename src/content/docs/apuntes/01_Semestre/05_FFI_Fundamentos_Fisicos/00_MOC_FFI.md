---
title: MOC — Fundamentos Físicos de la Informática (FFI)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - ffi
  - moc
---

# ⚡ MOC: Fundamentos Físicos de la Informática (FFI)

:::note[Requisito de Libro Original (Guía 2026/27)]
**Único libro permitido en examen:** **Margarita Bachiller Mayoral**, *Fundamentos Físicos de la Informática* (UNED, **`ISBN 978-84-362-6977-2`**, ejemplar **original impreso** — *no fotocopias; Tipler y Delgado/Mira/Canto NO se permiten*).
**Corte obligatorio:** 6 miniproblemas (3 ptos, solución exacta) — necesitas **mínimo 2,0 ptos (4/6)** para que corrijan los 2 problemas extensos (6 ptos).
:::

***

## 🎯 Reglas Oficiales de Examen y Evaluación (2026/27)

* **Formato:** **6 miniproblemas exactos** (`3,0` ptos; corte `4/6 = 2,0` ptos) + **2 problemas extensos** (`6,0` ptos) = **9,0 ptos examen**.
* **Duración:** **120 minutos**.
* **Material permitido:** **Libro base original** (`978-84-362-6977-2`) + **Calculadora no programable**.
* **PECs (10% = 1,0 pto, no recuperables en septiembre):**
  * **PEC 1 Online** (5%, finales nov.): Parte I (**Caps. 1–3**).
  * **PEC 2 Online** (5%, ppios. ene.): Parte II + **Cap. 7** (*Caps. 8 y 9 NO entran en PEC 2*).
* **Condición y fórmula:** Examen $\ge 4{,}5$ para sumar PECs; aprobado sin PECs: **`5,0`** (nota máx. sin PECs: `9,0`).
  $$
  \text{Nota Final} = \text{Examen (sobre 9)} + 0{,}05 \cdot \text{PEC}_1 + 0{,}05 \cdot \text{PEC}_2
  $$

***

## 🧭 Ruta de Estudio Paso a Paso (Rol único de cada carpeta)

> *Para no duplicar esfuerzo:* **`00_Desde_Cero/`** (aprender) → **`01_Temario/`** (completar epígrafes oficiales) → **`03_Practica_y_Examenes/`** (entrenar) → **`02_Repaso_y_Chuletas/`** (repaso final + pestañas libro).

1. [ ] **Paso 1 — Base matemática (2–3 días):** [00_FFI_Ruta_y_Base_Matematica](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/00_ffi_ruta_y_base_matematica) (y [Clase 19.10.2026 (Repaso Matematico)](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/04_material_oficial/clases/clase-19102026-repaso-matematico) si hace falta). Practicar con tu calculadora no programable (`DEG`/`RAD`, complejos, `ln`).
2. [ ] **Paso 2 — Bloque PEC 1 (Caps. 1–3):** `00_Desde_Cero/01..03` → extras de `01_Temario/` (dipolo, $\vec{D}$, equipotenciales $V=0$, par en espiras, $M$) → problemas en [FFI_Problemas_Tipo_Examen](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/03_practica_y_examenes/ffi_problemas_tipo_examen) con el libro original al lado.
3. [ ] **Paso 3 — Bloque PEC 2 (Caps. 4–7):** `00_Desde_Cero/04..07` → extras de `01_Temario/` → dominar método de 4 pasos en transitorios, admitancias/potencia eficaz y comprobación de saturación en BJT.
4. [ ] **Paso 4 — Bloque Post-PEC 2 (Caps. 8–9):** `00_Desde_Cero/08..09` + `01_Temario/` (TTL triestado, RTL, ECL con esquemas de exámenes; fotónica para miniproblemas rápidos).
5. [ ] **Paso 5 — Preparar libro original y simulacros:** marcar páginas del libro de Bachiller Mayoral usando [FFI_Guia_Rapida_Examen](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/02_repaso_y_chuletas/ffi_guia_rapida_examen) y realizar [10_FFI_Plan_de_Aprobado_y_Simulacro](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/10_ffi_plan_de_aprobado_y_simulacro) + simulacros de `03_Practica_y_Examenes/Examenes/` (ya renombrados a `Febrero`/`Septiembre`; *ojo: exámenes 2022–2026 puntuaban sobre 8,0*).

***

## 🗺️ Mapa de Contenidos (Temario)

### 🪜 Rampa de entrada (`01_Temario/00_Desde_Cero/`)

* [00. Ruta y Base Matemática](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/00_ffi_ruta_y_base_matematica) · [01. Electrostática](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/01_ffi_cap1_campos_electrostaticos) · [02. Potencial](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/02_ffi_cap2_potencial_electrico) · [03. Magnetismo](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/03_ffi_cap3_campos_magneticos) · [04. CC](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/04_ffi_cap4_circuitos_cc) · [05. Transitorios](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/05_ffi_cap5_fenomenos_transitorios) · [06. CA](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/06_ffi_cap6_circuitos_ca) · [07. Electrónica](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/07_ffi_cap7_dispositivos_electronicos) · [08. Familias Lógicas](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/08_ffi_cap8_familias_logicas) · [09. Fotónica](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/09_ffi_cap9_dispositivos_fotonicos) · [10. Plan y Simulacro](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/10_ffi_plan_de_aprobado_y_simulacro)

### 📚 Temario oficial de referencia (`01_Temario/`)

* **Parte I — Campos Electromagnéticos:** [FFI - Cap 1. Campos Electrostáticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-1-campos-electrostáticos) · [FFI - Cap 2. Potencial Eléctrico](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-2-potencial-eléctrico) · [FFI - Cap 3. Campos Magnéticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-3-campos-magnéticos)
* **Parte II — Teoría de Circuitos:** [FFI - Cap 4. Circuitos de Corriente Continua](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-4-circuitos-de-corriente-continua) · [FFI - Cap 5. Fenómenos Transitorios](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-5-fenómenos-transitorios) · [FFI - Cap 6. Circuitos de Corriente Alterna](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-6-circuitos-de-corriente-alterna)
* **Parte III — Dispositivos Electrónicos y Fotónicos:** [FFI - Cap 7. Dispositivos Electrónicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-7-dispositivos-electrónicos) · [FFI - Cap 8. Familias Lógicas](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-8-familias-lógicas) · [FFI - Cap 9. Dispositivos Fotónicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-9-dispositivos-fotónicos)

***

## ⚡ Repaso, Práctica, Material Oficial y Podcast

* **Repaso y chuletas (`02_Repaso_y_Chuletas/`):**
  * [🗺️ Roadmap Visual de Aprobado (FFI — Prioridades 80/20 y Estrategia)](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/02_repaso_y_chuletas/ffi_roadmap)
  * [⚡ Guía Rápida y Formulario de Examen (FFI)](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/02_repaso_y_chuletas/ffi_guia_rapida_examen)
* **Práctica y exámenes (`03_Practica_y_Examenes/`):**
  * [📝 Problemas Tipo de Examen Resueltos (2022–2026)](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/03_practica_y_examenes/ffi_problemas_tipo_examen)
  * `Examenes/`: **15 exámenes oficiales UNED** (2022–2026, renombrados a `Febrero` / `Septiembre`).
* **Material oficial y apoyo (`04_Material_Oficial/`):**
  * [Clase 19.10.2026 (Repaso Matemático)](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/04_material_oficial/clases/clase-19102026-repaso-matematico) + PDFs complementarios *(recordatorio: solo entra el ejemplar físico original de M. Bachiller Mayoral al examen)*.
* **Podcast (`05_Podcast/`):**
  * [EP01 - Campos Electrostáticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep01---campos-electrostáticos) · [EP02 - Potencial Eléctrico](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep02---potencial-eléctrico) · [EP03 - Campos Magnéticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep03---campos-magnéticos) · [EP04 - Circuitos de Corriente Continua](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep04---circuitos-de-corriente-continua) · [EP05 - Fenómenos Transitorios](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep05---fenómenos-transitorios) · [EP06 - Circuitos de Corriente Alterna](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep06---circuitos-de-corriente-alterna) · [EP07 - Dispositivos Electrónicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep07---dispositivos-electrónicos) · [EP08 - Familias Lógicas](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep08---familias-lógicas) · [EP09 - Dispositivos Fotónicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep09---dispositivos-fotónicos)
