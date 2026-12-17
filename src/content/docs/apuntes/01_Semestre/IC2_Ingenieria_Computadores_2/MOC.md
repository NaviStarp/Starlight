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

:::note[Material en Examen]
**Permitido:** Libro de texto base oficial con **anotaciones manuscritas** + Calculadora no programable.
:::

***

## 🎯 Información del Examen y Evaluación

* **Formato:** Desarrollo (3 ejercicios prácticos/razonamiento).
* **Duración:** 120 minutos.
* **Nota mínima examen:** 5,5 (sin PED; umbral matemático exacto sin redondeo: $5 / 0{,}9 \approx 5{,}56$).
* **Fórmula de nota final:**

$$
\text{Nota Final} = 0{,}9 \cdot \text{Examen} + 0{,}1 \cdot \text{PED}
$$

***

## 🗺️ Mapa de Contenidos (Temario)

* [IC2 - Tema 1. Procesadores Segmentados](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-1-procesadores-segmentados)
  * [RISC vs CISC](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-1-procesadores-segmentados#1-procesadores-risc-frente-a-procesadores-cisc) y [Cauce Genérico (ASG)](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-1-procesadores-segmentados#5-arquitectura-segmentada-genérica-asg) (ver también [Clase 19.10.2026 (RISC vs CISC)](/apuntes/01_semestre/ic2_ingenieria_computadores_2/clase/clase-19102026-risc-vs-cisc))
  * [Riesgos Estructurales, de Datos y de Control](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-1-procesadores-segmentados#6-riesgos-en-la-segmentación)
  * [Técnicas de Bypassing / Cortocircuito](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-1-procesadores-segmentados#62-riesgos-por-dependencias-de-datos)
  * [Algoritmo de Tomasulo](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-1-procesadores-segmentados#7-planificación-dinámica-algoritmo-de-tomasulo)
* [IC2 - Tema 2. Procesadores Superescalares](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-2-procesadores-superescalares)
  * [Fase de Lectura](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-2-procesadores-superescalares#3-lectura-de-instrucciones-if-y-predicción-dinámica-de-saltos) y [Decodificación Superescalar](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-2-procesadores-superescalares#4-decodificación-id-distribución-ii-y-renombramiento)
  * [Predicción Dinámica de Saltos - BTAC, BTB, Smith, GShare](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-2-procesadores-superescalares#32-predicción-dinámica-de-saltos-tema-clave-de-examen)
  * [Estaciones de Reserva](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-2-procesadores-superescalares#42-ventana-de-instrucciones-y-estaciones-de-reserva-rs-271273) y [Renombramiento de Registros](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-2-procesadores-superescalares#43-renombramiento-de-registros-arf-y-rrf-274)
  * [Reorder Buffer (ROB) y Excepciones Precisas](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-2-procesadores-superescalares#5-terminación-rob-retirada-optimizaciones-ls-y-excepciones-precisas)
* [IC2 - Tema 3. Procesadores VLIW y Procesadores Vectoriales](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-3-procesadores-vliw-y-procesadores-vectoriales)
  * [Arquitectura VLIW y Planificación por Compilador](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-3-procesadores-vliw-y-procesadores-vectoriales#2-arquitectura-vliw-genérica-y-planificación-estática)
  * [Desenrollamiento de Bucles y Segmentación Software](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-3-procesadores-vliw-y-procesadores-vectoriales#3-técnicas-de-planificación-local-y-global-en-vliw)
  * [Instrucciones SIMD](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-3-procesadores-vliw-y-procesadores-vectoriales#4-arquitectura-vectorial-básica-y-repertorio) y [Rendimiento Vectorial](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-3-procesadores-vliw-y-procesadores-vectoriales#5-medida-del-rendimiento-vectorial-convoyes-encadenamiento-y-solapamiento)
* [IC2 - Tema 4. Procesamiento Paralelo](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-4-procesamiento-paralelo)
  * [Clasificación de Plataformas - Maestro-Esclavo y SPMD](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-4-procesamiento-paralelo#1-clasificación-de-plataformas-de-computación-paralela)
  * [Memoria Compartida vs Memoria Distribuida](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-4-procesamiento-paralelo#12-organización-física-arquitectura-hardware)
  * [Redes Estáticas](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-4-procesamiento-paralelo#2-redes-de-interconexión-estáticas-redes-directas) y [Redes Dinámicas](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-4-procesamiento-paralelo#3-redes-de-interconexión-dinámicas)
  * [Coherencia de Caché](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-4-procesamiento-paralelo#4-coherencia-de-caché-442) y [Clústeres](/apuntes/01_semestre/ic2_ingenieria_computadores_2/temas/ic2---tema-4-procesamiento-paralelo#5-sistemas-de-memoria-distribuida-clústeres-y-rendimiento-paralelo)

## ⚡ Repaso y Estrategia de Examen

* [⚡ Guía Rápida de Examen (IC2)](/apuntes/01_semestre/ic2_ingenieria_computadores_2/notas/guia_rapida_examen) — Radiografía de los 14 exámenes (2022–2026), recetarios paso a paso y qué anotar a mano en el libro oficial.

### 🎧 Podcast

* [EP01 - Procesadores Segmentados](/apuntes/01_semestre/ic2_ingenieria_computadores_2/podcast/ep01---procesadores-segmentados) *(\~17 min)*
* [EP02 - Procesadores Superescalares](/apuntes/01_semestre/ic2_ingenieria_computadores_2/podcast/ep02---procesadores-superescalares) *(\~17 min)*
* [EP03 - Procesadores VLIW y Procesadores Vectoriales](/apuntes/01_semestre/ic2_ingenieria_computadores_2/podcast/ep03---procesadores-vliw-y-procesadores-vectoriales) *(\~17 min)*
* [EP04 - Procesamiento Paralelo](/apuntes/01_semestre/ic2_ingenieria_computadores_2/podcast/ep04---procesamiento-paralelo) *(\~14 min)*

***

## 🛠️ Práctica / PED

* **Actividad:** 1 PED en ensamblador utilizando el simulador oficial.
* **Ponderación:** 10% (voluntaria, suma directa).
* **Fecha límite:** Lunes posterior a la última semana de exámenes.
* [ ] Instalar simulador oficial de procesador
* [ ] IC2 - Desarrollo de la PED

***

## 📅 Lista de Verificación (Checklist)

* [ ] Esquema y ejercicios del Tema 1 (Tomasulo y segmentación)
* [ ] Ejercicios de predicción dinámica de saltos (Tema 2)
* [ ] Ejercicios de bucles vectoriales y VLIW (Tema 3)
* [ ] Ejercicios de paralelismo y protocolos de coherencia (Tema 4)
* [ ] Marcar, indexar y anotar a mano el libro base para llevar al examen
