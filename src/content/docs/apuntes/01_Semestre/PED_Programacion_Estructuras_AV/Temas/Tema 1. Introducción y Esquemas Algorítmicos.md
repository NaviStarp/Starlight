---
title: Tema 1. Introducción y Esquemas Algorítmicos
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
  - tema1
---

# Tema 1. Introducción y Esquemas Algorítmicos

### 1. Evolución histórica y crisis del software

* **Década de 1950:** La programación dependía de los procesadores; la metodología básica era el ensayo y error (*prueba y error*) y no existían lenguajes con abstracción suficiente.

* **Década de 1960:** Surgen FORTRAN y ALGOL, consolidando los primeros patrones algorítmicos. A finales de los 60 surge una fuerte preocupación por la falta de fiabilidad del software (la "crisis del software"). Para abordarla nacen **dos líneas de trabajo complementarias**:

  1. **Métodos de programación manejables mentalmente:** Reducir la complejidad cognitiva del código para entenderlo y validarlo fácilmente. Esto dio paso a:

     * La **programación estructurada** (Dijkstra, Hoare, Dahl, Wirth).

     * El concepto de **módulo y descomposición modular** (Parnas).

     * Posteriormente, la **orientación a objetos** y los patrones de diseño.

  2. **Métodos de verificación formal de programas:** Comprobar matemáticamente si un programa cumple sus especificaciones por su estructura lógica y no solo mediante baterías de prueba. Destacan:

     * **Robert Floyd (1967):** Asignación de significados a programas etiquetando sentencias con asertos lógicos.

     * **C.A.R. Hoare (1969):** Cálculo de precondiciones, postcondiciones e invariantes de bucle (origen de la *Lógica de Hoare*).

     * Frase/principio clave de Dijkstra: *«Los casos de prueba sirven para detectar la presencia de errores, pero no para asegurar su ausencia»*.

* **Mediados de 1960 y década de 1970:**

  * **Tipos Abstractos de Datos (TAD):** Se separa formalmente la especificación (el comportamiento observable) de la implementación concreta (encapsulamiento en lenguajes como Pascal o Modula-2).

  * **Formalización de la complejidad computacional:** Distinción formal entre crecimiento polinomial (problemas tratables) y crecimiento exponencial (tesis de Cobham-Edmonds, 1964–1965; y formalización de la NP-completitud por Cook y Karp en 1971–1972).

  * **Notación asintótica formal:** D. Knuth populariza y formaliza el uso de las cotas asintóticas $O$, $\Omega$ y $\Theta$.

### 2. Noción de Esquema Algorítmico

* **Definición:** Técnica de diseño de algoritmos que sirve para resolver familias completas de problemas parametrizando o instanciando los elementos de un esquema común al problema concreto.

* **Origen:** Comienza a gestarse en los años 60 y se populariza ampliamente en la obra de Donald Knuth (*The Art of Computer Programming*).

* **Importancia:** No solo simplifica el diseño de soluciones, sino que ha permitido transformar problemas intratables en computables/eficientes en tiempo real (por ejemplo, la transformada rápida de Fourier, FFT).

#### Panorámica de los esquemas que se verán en la asignatura:

1. **Algoritmos voraces (*Greedy*):** Toman la decisión local más prometedora e irrevocable en cada etapa para construir una solución global óptima (ej. Prim, Kruskal, Dijkstra).

2. **Divide y vencerás:** Divide recursivamente el problema en subproblemas independientes de la misma naturaleza hasta un caso base trivial y combina sus soluciones (ej. *Mergesort*, *Quicksort*).

3. **Programación dinámica:** Descompone en subproblemas que se solapan y memoriza sus soluciones en tablas para no recalcular trabajo previo (ej. coeficientes binomiales, problema de la mochila).

4. **Vuelta atrás (*Backtracking*):** Búsqueda sistemática y exhaustiva en un espacio de soluciones (árbol implícito), retrocediendo al detectar que una vía no conduce a una solución válida (ej. problema de las 8 reinas, coloreado de grafos).

5. **Ramificación y poda (*Branch and Bound*):** Aplicado a optimización sobre árboles implícitos; usa cotas y montículos (colas de prioridad) para podar ramas peores que la mejor solución ya encontrada.

### 3. Prerrequisitos que la asignatura da por sabidos

* **Matemáticas discretas y lógica:** Inducción matemática, demostraciones por reducción al absurdo, sumatorios, cálculo de límites y combinatoria básica.

* **Análisis de algoritmos:** Cálculo de complejidad asintótica ($O$, $\Omega$, $\Theta$) y resolución de ecuaciones de recurrencia en algoritmos recursivos.

* **Estructuras de datos elementales:** Pilas, colas, listas enlazadas y árboles básicos.

* **Java:** Manejo fluido para implementar las dos prácticas de la asignatura.

### 4. Preguntas tipo test habituales del Tema 1

En los exámenes de PREDA, las preguntas del Tema 1 suelen centrarse en:

* *¿A quién se debe la formalización de invariantes de bucle y pre/postcondiciones?* $\rightarrow$ **C.A.R. Hoare** (basándose en ideas previas de Robert Floyd).

* *¿A qué obedece el concepto de TAD?* $\rightarrow$ A distinguir la **especificación** o comportamiento observable de su **implementación** interna.

* *¿Quién introdujo las cotas asintóticas $O$, $\Omega$ y $\Theta$ en computación?* $\rightarrow$ **Donald Knuth**.

* *¿Para qué sirven las pruebas según Dijkstra?* $\rightarrow$ Para constatar la **presencia** de errores, pero nunca para demostrar su **ausencia**.
