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

:::note[¿De qué va este tema?]
Antes de lanzarte a programar algoritmos avanzados, necesitas entender de dónde vienen las grandes ideas de la algoritmia y qué herramientas componen tu caja de diseño. Aquí repasamos cómo nació la ingeniería del software moderna y presentamos los **5 esquemas algorítmicos** que guiarán toda la asignatura.

🎧 [Podcast EP01](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep01---introducción-y-esquemas-algorítmicos) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/00_moc_preda)

:::

***

## 1. Evolución histórica y crisis del software

Cuando nacieron los primeros ordenadores, programar consistía en pelear directamente con la máquina. Con el tiempo, la disciplina maduró desde el «ensayo y error» hasta los fundamentos matemáticos actuales:

* **Década de 1950:** La programación dependía estrechamente de los procesadores; la metodología básica era el ensayo y error (*prueba y error*) y no existían lenguajes con abstracción suficiente.
* **Finales de 1950 y década de 1960:** Surgen **FORTRAN (1957)** y **ALGOL (1958–1960)**, consolidando los primeros patrones algorítmicos. A finales de los 60 estalla una fuerte preocupación por la falta de fiabilidad, los retrasos y los sobrecostes del software (la **«crisis del software»**). Para superarla nacen **dos líneas de trabajo complementarias**:
  1. **Métodos de programación manejables mentalmente:** Reducir la complejidad cognitiva del código para entenderlo, mantenerlo y validarlo fácilmente. Esto dio paso a:
     * La **programación estructurada** (Dijkstra, Hoare, Dahl, Wirth).
     * El concepto de **módulo y descomposición modular** (Parnas).
     * Posteriormente, la **orientación a objetos** y los patrones de diseño.
  2. **Métodos de verificación formal de programas:** Comprobar matemáticamente si un programa cumple sus especificaciones por su estructura lógica, y no solo mediante baterías de prueba. Destacan:
     * **Robert Floyd (1967):** Asignación de significados a programas etiquetando sentencias con asertos lógicos.
     * **C.A.R. Hoare (1969):** Cálculo de precondiciones, postcondiciones e invariantes de bucle (origen de la *Lógica de Hoare*).
     * **Principio clave de Dijkstra:** *«Los casos de prueba sirven para detectar la presencia de errores, pero no para asegurar su ausencia»*.
* **Mediados de 1960 y década de 1970:**
  * **Tipos Abstractos de Datos (TAD):** Se separa formalmente la **especificación** (el comportamiento observable desde fuera) de la **implementación** concreta interna.

    :::note[Matiz sobre encapsulamiento (Pascal vs. Modula-2)]
    El libro de la UNED menciona Pascal y Modula-2 al hablar de encapsulamiento. Conviene recordar con rigor técnico que el **Pascal estándar carecía de módulos de ocultación** (no aislaba la implementación de la interfaz); fue **Modula-2** (también de Wirth) el lenguaje que incorporó módulos con separación explícita entre definición e implementación.
    :::
  * **Formalización de la complejidad computacional:** Distinción formal entre crecimiento polinomial (problemas **tratables**) y crecimiento exponencial (tesis de **Cobham-Edmonds**, 1964–1965; y formalización de la **NP-completitud** por **Cook y Karp**, 1971–1972).
  * **Notación asintótica formal:** **Donald Knuth** populariza y formaliza el uso de las cotas asintóticas $O$, $\Omega$ y $\Theta$.

***

## 2. Noción de Esquema Algorítmico

Piensa en un **esquema algorítmico** como una *plantilla maestra* o un molde arquitectónico: en lugar de inventar una solución desde cero para cada problema nuevo, reconoces su estructura y rellenas las piezas específicas del molde.

* **Definición:** Técnica de diseño de algoritmos que sirve para resolver **familias completas de problemas**, parametrizando o instanciando los elementos de un esquema común al problema concreto.
* **Origen:** Comienza a gestarse en los años 60 y se populariza ampliamente en la obra de **Donald Knuth** (*The Art of Computer Programming*).
* **Importancia práctica (caso FFT):** El uso de esquemas adecuados no solo simplifica el diseño, sino que produce saltos espectaculares de eficiencia. Un ejemplo célebre citado en el texto es la **Transformada Rápida de Fourier (FFT)**:

  :::note[Rigor técnico: DFT vs. FFT y «tratabilidad»]
  La Transformada Discreta de Fourier (**DFT**) directa cuesta $O(n^2)$, por lo que **ya era computable y tratable** (tiempo polinomial) antes de la FFT. Lo que logra el esquema Divide y Vencerás con la **FFT** (Cooley y Tukey, 1965) es rebajar su coste a **$O(n \log n)$**, haciéndola **viable en tiempo real** y a gran escala en procesamiento de señales. *(En preguntas tipo test donde el libro hable en sentido informal de hacer «viables/eficientes» cálculos antes prohibitivos en la práctica, ten presente este matiz).*
  :::

### Panorámica de los 5 esquemas de la asignatura

Cada esquema responde a una filosofía distinta para explorar o construir la solución:

| Esquema                                    | Intuición cotidiana                                                                                      | Tipo de problemas                                                              | Ejemplos clave                                        | Enlace al tema                                                                                                                                                   |
| :----------------------------------------- | :------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------- | :---------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Algoritmos voraces (*Greedy*)**          | «Coge siempre lo mejor que tengas delante ahora mismo y no mires atrás».                                 | Optimización (cuando la elección local garantiza el óptimo global).            | Prim, Kruskal, Dijkstra, Mochila fraccionable         | [Tema 3. Algoritmos Voraces (Greedy)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-3-algoritmos-voraces-greedy)                       |
| **Divide y vencerás**                      | «Parte el problema grande en trozos independientes más pequeños y luego junta los resultados».           | Búsqueda, ordenación y geometría con subproblemas **disjuntos**.               | *Mergesort*, *Quicksort*, Búsqueda binaria, *Skyline* | [Tema 4. Divide y Vencerás](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-4-divide-y-vencerás)                                         |
| **Programación dinámica**                  | «No repitas el mismo cálculo dos veces: apunta los subresultados en una tabla».                          | Optimización/conteo con subproblemas **que se solapan**.                       | Fibonacci, Mochila 0-1, Floyd, Distancia de edición   | [Tema 5. Programación Dinámica](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-5-programación-dinámica)                                 |
| **Vuelta atrás (*Backtracking*)**          | «Prueba un camino en un laberinto; si chocas con un muro, retrocede y prueba otro».                      | Búsqueda exhaustiva de **una o todas** las soluciones factibles.               | $N$ reinas, Coloreado, Ciclos Hamiltonianos           | [Tema 6. Vuelta Atrás (Backtracking)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-6-vuelta-atrás-backtracking)                       |
| **Ramificación y poda (*Branch & Bound*)** | «Como *Backtracking*, pero con una brújula (cotas) para ir primero a lo más prometedor y podar lo peor». | **Optimización** en árboles implícitos usando colas de prioridad (montículos). | Mochila 0-1, Pastelería, Viajante (TSP)               | [Tema 7. Ramificación y Poda (Branch and Bound)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-7-ramificación-y-poda-branch-and-bound) |

***

## 3. Prerrequisitos que la asignatura da por sabidos

Para seguir con fluidez el resto de temas (y aprobar las prácticas), la asignatura asume base en cuatro pilares:

* **Matemáticas discretas y lógica:** Inducción matemática, demostraciones por reducción al absurdo, sumatorios, cálculo de límites y combinatoria básica.
* **Análisis de algoritmos:** Cálculo de complejidad asintótica ($O$, $\Omega$, $\Theta$) y resolución de ecuaciones de recurrencia en algoritmos recursivos.
* **Estructuras de datos elementales:** Pilas, colas, listas enlazadas y árboles básicos *(ampliado en el [Tema 2. Estructuras de Datos Avanzadas](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-2-estructuras-de-datos-avanzadas) con grafos, montículos y tablas hash)*.
* **Java:** Manejo fluido del lenguaje para implementar las dos prácticas obligatorias de la asignatura.

***

## 4. Preguntas tipo test habituales del Tema 1

:::note[Repaso rápido de examen (Test Tema 1)]
En los exámenes de PREDA, las preguntas de este primer tema suelen ser directas y conceptuales:

1. **¿A quién se debe la formalización de invariantes de bucle y pre/postcondiciones?**
   $\rightarrow$ A **C.A.R. Hoare (1969)**, basándose en las ideas previas de asertos lógicos de **Robert Floyd (1967)**.
2. **¿A qué obedece el concepto de TAD (Tipo Abstracto de Datos)?**
   $\rightarrow$ A separar formalmente la **especificación** (comportamiento observable) de su **implementación** interna.
3. **¿Quién formalizó y popularizó las cotas asintóticas $O$, $\Omega$ y $\Theta$ en computación?**
   $\rightarrow$ **Donald Knuth**.
4. **¿Para qué sirven los casos de prueba según Dijkstra?**
   $\rightarrow$ Para detectar la **presencia** de errores, pero nunca para demostrar su **ausencia**.

:::
