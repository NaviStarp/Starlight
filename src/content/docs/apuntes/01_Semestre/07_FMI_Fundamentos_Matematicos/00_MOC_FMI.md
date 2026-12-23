---
title: MOC — Fundamentos Matemáticos de la Informática (FMI)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - fmi
  - moc
---

# 📐 MOC: Fundamentos Matemáticos de la Informática (FMI)

:::note[Material en examen (2024–2026)]
Permitido **un único ejemplar de cualquier material escrito** (libros, apuntes, cuadernos resueltos con tus anotaciones). **Sin calculadora** (prohibida desde Febrero 2024).
:::

***

## 🎯 Reglas Oficiales de Examen y Evaluación (2026/27)

* **Formato:** **4 ejercicios de desarrollo** (puntuados sobre **9**, normalizados a $[0,10]$):
  * **Ej. 1 y 2 obligatorios** (suman 5 ptos: `2,5+2,5` o `3+2`).
  * **Ej. 3 y 4 optativos:** elegir **1 de 2 apartados** en cada uno (2 ptos c/u).
* **Duración:** **120 minutos**. Todas las respuestas deben estar razonadas.
* **PECs y NAA:** **2 PECs** (diciembre UD 1–3, enero UD 4–6; 5 test, `+0,1`/acierto, **no restan**, **PDF de cálculos obligatorio**, guardadas para septiembre) + **Actividades Adicionales (`NAA`)** hasta `+1` pto.
* **Fórmula de nota final (tope 10, todas las notas en $[0,10]$):**
  $$
  \text{Nota Final} = \begin{cases} 0{,}9 \cdot \text{NPP} + 0{,}1 \cdot \text{NPEC} + 0{,}1 \cdot \text{NAA} & \text{si } \text{NPP} \ge 3{,}6 \\ \text{NPP} & \text{si } \text{NPP} < 3{,}6 \end{cases}
  $$
  *(Sin PEC ni NAA hace falta **`5,0/9` ($\approx 5{,}6/10$)**. Con PEC completa sin NAA hace falta **`4,0/9` ($\approx 4{,}44/10$)**; el `3,6/10` solo aprueba sumando también `NAA`.)*

***

## 🧭 Ruta de Estudio Paso a Paso (Rol único de cada carpeta)

> *Para no liarte con el límite de **1 único ejemplar**:* **`01_Temario/`** (entender el porqué) → **`02_Repaso_y_Chuletas/Chuletas/`** (dossier único encuadernable para entrenar y llevar al examen) → **`FMI_Guia_Rapida_Examen`** (hoja rápida de escritorio, no llevar suelta junto al dossier).

1. [ ] **Paso 1 — Imprimir el dossier único [FMI_Dossier_Unico_Examen.md](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/fmi_dossier_unico_examen)** (Fichas `00–07` ya consolidadas con saltos de página) en un solo cuaderno encuadernado. A partir de hoy, practica **sin calculadora**.
2. [ ] **Paso 2 — Bloque Álgebra obligatorio (5/9 ptos, Ej. 1 y 2):** [UD 1](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-1-operaciones-algebraicas-matrices-y-determinantes) + [Ficha 01](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/01_algebra_matrices_operaciones_y_sistemas) → [UD 2](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-2-espacio-de-coordenadas-rn) + [Ficha 02](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/02_espacios_bases_cambios_y_subespacios) → [UD 3](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-3-espacios-vectoriales-y-aplicaciones-lineales) + [Ficha 03](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/03_aplicaciones_lineales_y_diagonalizacion). *(Meta: asegurar $\ge 4/5$ en la parte obligatoria).*
3. [ ] **Paso 3 — Bloque Cálculo 1D (UD 4 + [Ficha 04](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/04_calculo_1d_limites_derivadas_taylor_y_numerico)):** extremos en $[a,b]$, diferenciabilidad valor absoluto, función inversa y su derivada, Taylor 1D.
4. [ ] **Paso 4 — Integrales 1D (primera mitad UD 6 + [Ficha 06](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/06_integrales_1d_y_integrales_dobles) Tipos 6.1–6.2):** derivada de integral, racionales, sustitución y partes. *(La Regla del Trapecio NO entra en evaluación).*
5. [ ] **Paso 5 — Varias Variables e Integrales Dobles (UD 5 + [Ficha 05](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/05_calculo_varias_variables_y_optimizacion) + Ficha 06 Tipos 6.3–6.5):** derivada direccional, regla de la cadena, plano tangente, Hessiana/extremos, integrales dobles (triángulos y polares).
6. [ ] **Paso 6 — Simulacros sin calculadora (120 min):** hacer 4 exámenes recientes de `03_Practica_y_Examenes/Examenes/` (ya renombrados a `Febrero`/`Septiembre`) contrastando con [FM_Solucionario_Examenes.pdf](/apuntes/FM_Solucionario_Examenes.pdf) y el checklist anti-errores de [00_Indice_y_Radar_de_Examen](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/00_indice_y_radar_de_examen).

***

## 🗺️ Mapa de Contenidos (Temario)

* [UD 1. Operaciones Algebraicas, Matrices y Determinantes](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-1-operaciones-algebraicas-matrices-y-determinantes)
* [UD 2. Espacio de Coordenadas Rn](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-2-espacio-de-coordenadas-rn)
* [UD 3. Espacios Vectoriales y Aplicaciones Lineales](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-3-espacios-vectoriales-y-aplicaciones-lineales)
* [UD 4. Funciones de una Variable Real](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-4-funciones-de-una-variable-real)
* [UD 5. Funciones de Varias Variables Reales](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-5-funciones-de-varias-variables-reales)
* [UD 6. Introducción a la Integración](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/01_temario/ud-6-introducción-a-la-integración) *(Regla del Trapecio excluida oficialmente)*

***

## ⚡ Repaso, Práctica, Material Oficial y Podcast

* **Repaso y chuletas (`02_Repaso_y_Chuletas/`):**
  * [🗺️ Roadmap Visual de Aprobado (FMI — Prioridades 80/20 y Estrategia)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/fmi_roadmap)
  * [🖨️ Dossier Único Consolidado para Imprimir (Fichas 00–07)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/fmi_dossier_unico_examen)
  * [⚡ Guía Rápida de Escritorio (FMI — 2 págs.)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/fmi_guia_rapida_examen)
  * **Dossier único imprimible (`Chuletas/`):**
    * [Ficha 00 · Índice y Radar de Examen](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/00_indice_y_radar_de_examen)
    * [Ficha 01 · Gauss-Jordan, Sistemas, Inversa y Operaciones Internas](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/01_algebra_matrices_operaciones_y_sistemas)
    * [Ficha 02 · Bases, Cambios de Base y Subespacios](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/02_espacios_bases_cambios_y_subespacios)
    * [Ficha 03 · Aplicaciones Lineales y Diagonalización](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/03_aplicaciones_lineales_y_diagonalizacion)
    * [Ficha 04 · Cálculo 1D, Inversa, Taylor y Numérico](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/04_calculo_1d_limites_derivadas_taylor_y_numerico)
    * [Ficha 05 · Varias Variables, Regla de la Cadena y Extremos](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/05_calculo_varias_variables_y_optimizacion)
    * [Ficha 06 · Integrales 1D e Integrales Dobles](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/06_integrales_1d_y_integrales_dobles)
    * [Ficha 07 · Formulario de Derivadas, Integrales y Valores Exactos](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/07_formulario_derivadas_integrales_y_valores)
* **Práctica y exámenes (`03_Practica_y_Examenes/`):**
  * [📘 Solucionario de Exámenes](/apuntes/FM_Solucionario_Examenes.pdf) · [📘 Solucionario de PEDs/PECs](/apuntes/FM_Solucionario_PEDs.pdf)
  * `Examenes/`: **15 exámenes oficiales UNED** (2022–2026, renombrados a `Febrero` / `Septiembre`).
* **Material oficial (`04_Material_Oficial/`):**
  * `Orientaciones_UD1.pdf` .. `Orientaciones_UD6.pdf`.
* **Podcast (`05_Podcast/`):**
  * [EP01 - Operaciones Algebraicas, Matrices y Determinantes](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep01---operaciones-algebraicas-matrices-y-determinantes) *(\~14 min)*
  * [EP02 - Espacio de Coordenadas Rn](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep02---espacio-de-coordenadas-rn) *(\~14 min)*
  * [EP03 - Espacios Vectoriales y Aplicaciones Lineales](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep03---espacios-vectoriales-y-aplicaciones-lineales) *(\~14 min)*
  * [EP04 - Funciones de una Variable Real](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep04---funciones-de-una-variable-real) *(\~14 min)*
  * [EP05 - Funciones de Varias Variables Reales](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep05---funciones-de-varias-variables-reales) *(\~14 min)*
  * [EP06 - Introducción a la Integración](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep06---introducción-a-la-integración) *(\~12 min)*
