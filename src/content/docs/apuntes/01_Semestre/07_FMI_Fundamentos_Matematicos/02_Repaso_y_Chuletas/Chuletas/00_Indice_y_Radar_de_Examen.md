---
title: 00_Indice_y_Radar_de_Examen
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - fmi
  - chuleta
  - examen
---

# Índice y Radar de Examen — FMI (UNED)

:::note[Normativa y formato actual del examen (2024–2026)]


* **Duración:** 120 minutos. **Sin calculadora** (prohibida desde Febrero 2024).
* **Material permitido:** **un único ejemplar** de cualquier material escrito (apuntes, libros, etc.), con tus anotaciones. **Imprime y grapa/encuaderna las Fichas 00–07 en un solo cuaderno.**
* **Puntuación y escalas:** Examen sobre **9 puntos** (se convierte a escala $[0,10]$). Fórmula oficial (con tope **10**): $\text{Final} = 0{,}9 \cdot \text{NPP} + 0{,}1 \cdot \text{NPEC} + 0{,}1 \cdot \text{NAA}$ (Actividades Adicionales) si $\text{NPP} \ge 3{,}6$. **Sin PEC ni NAA:** hace falta **$5{,}0/9$ ($\approx 5{,}6/10$)**. **Con PEC completa ($\text{NPEC}=10$) sin NAA:** hace falta **$4{,}0/9$ ($\approx 4{,}44/10$)**; el $3{,}6/10$ solo aprueba sumando también `NAA`. **Todas las respuestas deben estar debidamente razonadas.**
* **4 ejercicios de desarrollo:**
  * **Ej. 1 (obligatorio, 2.5 – 3 ptos):** Álgebra básica — Gauss-Jordan (`red(A)` y matriz de paso `P`), sistemas lineales / `ker A`, o cambios de base `M_{A->B}`.
  * **Ej. 2 (obligatorio, 2 – 2.5 ptos):** Aplicaciones lineales (`M(F; A, B)`, cambio de bases, `ker F`, `Im F`) o **diagonalización** (`D`, `B` y `C^k`).
  * **Ej. 3 (elegir 1 de 2 apartados, 2 ptos):** Cálculo 1D (extremos locales/globales, Weierstrass, diferenciabilidad, función inversa y su derivada, Taylor 1D, integrales 1D, derivada de integral) o derivada/Taylor/cadena en varias variables.
  * **Ej. 4 (elegir 1 de 2 apartados, 2 ptos):** Varias variables (derivada direccional, plano tangente, Hessiana, puntos críticos, derivada de integral en `(x,y)`) o **integral doble** (triángulos Tipo I/II, cambio de orden, polares).

:::

***

## Radar Instantáneo: Si el enunciado pide... -> Ve a...

| Si el enunciado te pide...                                                                         |     Frecuencia    | Ficha y Tipo                                                                                                                                                                       |
| :------------------------------------------------------------------------------------------------- | :---------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `red(A)`, matriz de paso `P` (`PA = red(A)`), producto de elementales, `P^{-1}`, o reconstruir `A` |   Muy frecuente   | \[\[01_Algebra_Matrices_Operaciones_y_Sistemas#Tipo 1.1 — Gauss-Jordan, matriz de paso P y matrices elementales `[Muy frecuente]`\|Ficha 01 · Tipo 1.1]]                           |
| Clasificar y resolver un sistema lineal `Ax = b` (Rouché-Frobenius) o hallar base de `ker A`       |   Muy frecuente   | \[\[01_Algebra_Matrices_Operaciones_y_Sistemas#Tipo 1.2 — Sistemas lineales (Rouché-Frobenius y núcleo) `[Muy frecuente]`\|Ficha 01 · Tipo 1.2]]                                   |
| Calcular un determinante o la matriz inversa `A^{-1}` (por adjunta o por Gauss-Jordan)             |     Frecuente     | \[\[01_Algebra_Matrices_Operaciones_y_Sistemas#Tipo 1.3 — Determinantes y Matriz Inversa `[Frecuente]`\|Ficha 01 · Tipo 1.3]]                                                      |
| Operación interna (`*`, `+`, `o`, `<>`): conmutativa, asociativa, neutro o simétrico               |     Ocasional     | \[\[01_Algebra_Matrices_Operaciones_y_Sistemas#Tipo 1.4 — Operaciones internas y propiedades `[Ocasional]`\|Ficha 01 · Tipo 1.4]]                                                  |
| Probar si un conjunto es base, independencia lineal o coordenadas en `R^n`, `P_n`, `M_2`           |     Frecuente     | \[\[02_Espacios_Bases_Cambios_y_Subespacios#Tipo 2.1 — Independencia lineal, bases y coordenadas `[Frecuente]`\|Ficha 02 · Tipo 2.1]]                                              |
| Matrices de cambio de base `M_{A->B}` y `M_{B->A}` (en canónica o con relaciones entre bases)      |   Muy frecuente   | \[\[02_Espacios_Bases_Cambios_y_Subespacios#Tipo 2.2 — Matrices de cambio de base `[Muy frecuente]`\|Ficha 02 · Tipo 2.2]]                                                         |
| Ecuaciones paramétricas e implícitas de un subespacio (también en base `A`) o `E_1 \cap E_2`       |     Frecuente     | \[\[02_Espacios_Bases_Cambios_y_Subespacios#Tipo 2.3 — Subespacios: paramétricas, implícitas e intersección `[Frecuente]`\|Ficha 02 · Tipo 2.3]]                                   |
| Calcular `F(v)` por linealidad o matriz asociada `M(F; A, B)` (en `R^n`, `P_n`, `M_2`, `R`)        |   Muy frecuente   | \[\[03_Aplicaciones_Lineales_y_Diagonalizacion#Tipo 3.1 — Evaluación por linealidad y Matriz asociada M(F; A, B) `[Muy frecuente]`\|Ficha 03 · Tipo 3.1]]                          |
| Calcular `M(F; A', B')` por cambio de bases en una aplicación lineal                               |     Frecuente     | \[\[03_Aplicaciones_Lineales_y_Diagonalizacion#Tipo 3.2 — Cambio de bases en aplicaciones lineales `[Frecuente]`\|Ficha 03 · Tipo 3.2]]                                            |
| Dimensión, base y ecuaciones implícitas de `ker F` e `Im F` en base `A` o `B`                      |     Frecuente     | \[\[03_Aplicaciones_Lineales_y_Diagonalizacion#Tipo 3.3 — Núcleo e Imagen (dimensión, base y ecuaciones) `[Frecuente]`\|Ficha 03 · Tipo 3.3]]                                      |
| Autovalores, subespacios propios, diagonalización (`D`, `B`) y potencias `C^k`                     |   Muy frecuente   | \[\[03_Aplicaciones_Lineales_y_Diagonalizacion#Tipo 3.4 — Diagonalización de matrices y potencias `[Muy frecuente]`\|Ficha 03 · Tipo 3.4]]                                         |
| Diferenciabilidad (valor absoluto), monotonía, extremos locales/globales y Weierstrass             |   Muy frecuente   | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.1 — Diferenciabilidad, monotonía, extremos y Weierstrass `[Muy frecuente]`\|Ficha 04 · Tipo 4.1]]                     |
| Función inversa `f^{-1}`, dominio, diferenciabilidad y derivada `(f^{-1})'(y_0)`                   |   Muy frecuente   | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.2 — Función inversa, dominio y derivada `[Muy frecuente]`\|Ficha 04 · Tipo 4.2]]                                      |
| Polinomio de Taylor 1D, reescribir en potencias de `(x-a)` o cota de error (Lagrange)              |   Muy frecuente   | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.3 — Polinomio de Taylor 1D y Cota de Error (Lagrange) `[Muy frecuente]`\|Ficha 04 · Tipo 4.3]]                        |
| Límites (L'Hôpital, `1^inf`), continuidad, asíntotas y raíces reales (Bolzano)                     |     Frecuente     | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.4 — Límites (L'Hôpital), Continuidad, Asíntotas y Bolzano `[Frecuente]`\|Ficha 04 · Tipo 4.4]]                        |
| Supremo, ínfimo, sucesiones e inducción matemática                                                 |     Ocasional     | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.5 — Supremo, ínfimo, sucesiones e Inducción `[Ocasional]`\|Ficha 04 · Tipo 4.5]]                                      |
| Bisección, Newton-Raphson y diferencias finitas                                                    |     Ocasional     | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.6 — Métodos Numéricos (Bisección, Newton y Diferencias Finitas) `[Ocasional]`\|Ficha 04 · Tipo 4.6]]                  |
| Parciales, orden superior `D_{12121}`, derivada direccional o plano tangente                       |   Muy frecuente   | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.1 — Derivadas parciales, orden superior, direccional y plano tangente `[Muy frecuente]`\|Ficha 05 · Tipo 5.1]]               |
| Regla de la cadena: jacobiana de composición, EDPs o derivada de integral en `(x, y)`              |   Muy frecuente   | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.2 — Regla de la Cadena (jacobianas, EDPs e integrales en $(x,y)$) `[Muy frecuente]`\|Ficha 05 · Tipo 5.2]]                   |
| Matriz Hessiana, formas cuadráticas y Taylor orden 2 en `R^2` o `R^k`                              |   Muy frecuente   | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.3 — Matriz Hessiana, Formas Cuadráticas y Taylor en $\mathbb{R}^2$ y $\mathbb{R}^k$ `[Muy frecuente]`\|Ficha 05 · Tipo 5.3]] |
| Gradiente, puntos críticos, extremos locales/globales y convexidad en `R^2`                        |     Frecuente     | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.4 — Extremos relativos, globales y convexidad en $\mathbb{R}^2$ `[Frecuente]`\|Ficha 05 · Tipo 5.4]]                         |
| Topología en `R^k` (abierto, cerrado, compacto) y límites en varias variables                      |     Ocasional     | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.5 — Topología en $\mathbb{R}^k$ y Límites en varias variables `[Ocasional]`\|Ficha 05 · Tipo 5.5]]                           |
| Derivación de integral con límites variables y su Polinomio de Taylor                              |   Muy frecuente   | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.1 — Derivación de integrales con límites variables y Taylor `[Muy frecuente]`\|Ficha 06 · Tipo 6.1]]                               |
| Integrales 1D (inmediatas, partes, sustitución, racionales, valor absoluto)                        |   Muy frecuente   | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.2 — Integrales 1D (inmediatas, partes, sustitución, racionales y valor absoluto) `[Muy frecuente]`\|Ficha 06 · Tipo 6.2]]          |
| Integrales dobles sobre rectángulos (elegir o invertir orden)                                      |     Frecuente     | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.3 — Integrales dobles sobre rectángulos (Fubini) `[Frecuente]`\|Ficha 06 · Tipo 6.3]]                                              |
| Triángulos y recintos Tipo I / Tipo II, cambio de orden y caso degenerado                          |   Muy frecuente   | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.4 — Triángulos, recintos Tipo I / Tipo II y cambio de orden `[Muy frecuente]`\|Ficha 06 · Tipo 6.4]]                               |
| Integrales dobles en coordenadas polares (cuadrantes, círculos desplazados)                        |   Muy frecuente   | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.5 — Coordenadas Polares y Cambio de Variable en el plano `[Muy frecuente]`\|Ficha 06 · Tipo 6.5]]                                  |
| Sumas de Riemann (límite de sumas)                                                                 |     Ocasional     | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.6 — Sumas de Riemann e Integración Numérica `[Ocasional]`\|Ficha 06 · Tipo 6.6]]                                                   |
| Tabla rápida de derivadas, integrales inmediatas, trigonometría, `ln`/`e` y aproximaciones         | Consulta continua | [Ficha 07 · Formulario y Valores](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/07_formulario_derivadas_integrales_y_valores)                  |

***

## Checklist Anti-Errores (Revisar antes de entregar)

1. **Matrices elementales (`PA = red(A)`):** la primera operación va **a la derecha** (`P = E_k ... E_1`). Al invertir el producto, se invierte el orden (`P^{-1} = E_1^{-1} ... E_k^{-1}`). Comprueba siempre `P * A = red(A)` o `P * P^{-1} = I`.
2. **Inversa por adjunta:** no olvides **transponer** `Adj(A)` antes de dividir por `det A`.
3. **Cambio de base `M_{A->B}`:** sus **columnas** son las coordenadas de `A` en base `B` (`M_{A->B} = B^{-1} A`, `x_B = M_{A->B} x_A`). Si `B = {c}` en `R`, la coordenada de `k` es `k / c`.
4. **Diagonalización:** comprueba `C * v = lambda * v` en cada autovector obtenido, y verifica que `sum(lambda) = traza(C)`.
5. **Extremos 1D y 2D:** en `[a, b]` evalúa siempre los **bordes** `a, b`; al resolver `grad f = 0`, **nunca dividas por una incógnita** sin considerar el caso en que vale `0` (saca factor común).
6. **Derivada direccional:** si `||v|| != 1`, indica explícitamente si aplicas `grad f(a)^T v` (Prop. 14.5) o normalizas `u = v / ||v||` (Def. 14.1).
7. **Taylor 2D:** lleva `1/2` delante de `D_{11}` y `D_{22}`, pero **`1`** delante de `D_{12}(x - a)(y - b)`.
8. **Triángulos e integrales dobles:** sustituye **ambos vértices** en cada recta que halles; si los 3 vértices están alineados, el área y la integral son `0`.
9. **Polares:** no olvides multiplicar por el jacobiano **`r`** (`dx dy = r dr dtheta`).
10. **Sustitución en definida:** al hacer `t = g(x)`, cambia también los límites a `g(a)` y `g(b)`.
11. **Operaciones internas:** comprueba siempre que el neutro `e` y el simétrico `x'` **pertenecen al conjunto** `M`.
