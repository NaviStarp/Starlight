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

# 🖨️ Índice y Radar de Examen — FMI (UNED)

:::note[Formato actual del examen (120 min · Material escrito + Calculadora no programable)]


* **Puntuación:** 9 puntos examen + 1 punto PEC (necesario $\ge 3.6$ en examen para sumar PEC; aprobado directo sin PEC: $5.6$).
* **4 ejercicios de desarrollo:**
  * **Ej. 1 (2.5 – 3 ptos):** Álgebra básica (Operaciones internas, Gauss-Jordan $\text{red}(A)$ y matriz de paso $P$, Sistemas lineales / $\ker A$, Cambios de base).
  * **Ej. 2 (2 – 2.5 ptos):** Aplicaciones lineales ($M(F; A, B)$, cambio de bases, $\ker F$ e $\text{Im}\, F$) o **Diagonalización** ($D, B$ y $C^k$).
  * **Ej. 3 (2 ptos — suele dar a elegir 1 de 2 apartados):** Cálculo 1D (Monotonía, extremos locales/globales, función inversa y su derivada, Taylor 1D, integrales definidas/racionales/cambio de variable, derivada de integral).
  * **Ej. 4 (2 ptos — suele dar a elegir 1 de 2 apartados):** Cálculo varias variables (Derivada direccional, jacobiana y regla de la cadena, plano tangente, Hessiana, Taylor 2D, extremos) o **Integral doble** (triángulos Tipo I/II, cambio de orden, polares).

:::

***

## 🎯 Radar Instantáneo: Si el enunciado pide... $\rightarrow$ Ve a...

| Si el enunciado te pide...                                                                                                                                 | Ficha y Tipo                                                                                                                     |
| :--------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| Estudiar si una **operación interna** ($*$, $\oplus$, $\otimes$, $\diamond$) es conmutativa, asociativa, tiene neutro o simétrico (o tabla de Cayley)      | \[\[01_Algebra_Matrices_Operaciones_y_Sistemas#Tipo 1.1 — Operaciones internas y propiedades                                     | Ficha 01 · Tipo 1.1]] |
| Calcular $\text{red}(A)$, el **rango**, la **matriz de paso $P$** ($PA = \text{red}(A)$) como producto de matrices elementales, $P^{-1}$ o reconstruir $A$ | \[\[01_Algebra_Matrices_Operaciones_y_Sistemas#Tipo 1.2 — Gauss-Jordan, matriz de paso P y matrices elementales                  | Ficha 01 · Tipo 1.2]] |
| Calcular un **determinante** con parámetros o la **matriz inversa $A^{-1}$** (por adjunta o por Gauss-Jordan + producto de elementales)                    | \[\[01_Algebra_Matrices_Operaciones_y_Sistemas#Tipo 1.3 — Determinantes y Matriz Inversa                                         | Ficha 01 · Tipo 1.3]] |
| **Clasificar y resolver un sistema lineal** $Ax=b$ (Rouché-Frobenius) o hallar la base del **$\ker A$**                                                    | \[\[01_Algebra_Matrices_Operaciones_y_Sistemas#Tipo 1.4 — Sistemas lineales (Rouché-Frobenius y núcleo)                          | Ficha 01 · Tipo 1.4]] |
| Probar si un conjunto es **base**, estudiar **independencia lineal** o hallar **coordenadas** en $\mathbb{R}^n$, $\mathcal{P}_n$ o $\mathcal{M}_2$         | \[\[02_Espacios_Bases_Cambios_y_Subespacios#Tipo 2.1 — Independencia lineal, bases y coordenadas                                 | Ficha 02 · Tipo 2.1]] |
| Calcular **matrices de cambio de base** $M_{A \to B}$ y $M_{B \to A}$ (dadas en canónica o una base en función de otra)                                    | \[\[02_Espacios_Bases_Cambios_y_Subespacios#Tipo 2.2 — Matrices de cambio de base                                                | Ficha 02 · Tipo 2.2]] |
| Hallar **ecuaciones paramétricas e implícitas** de un subespacio (o intersección $E_1 \cap E_2$), también en coordenadas de una base                       | \[\[02_Espacios_Bases_Cambios_y_Subespacios#Tipo 2.3 — Subespacios: paramétricas, implícitas e intersección                      | Ficha 02 · Tipo 2.3]] |
| Calcular $F(\mathbf{v})$ por linealidad o la **matriz asociada $M(F; A, B)$** (en $\mathbb{R}^n$, $\mathcal{P}_n$ o $\mathcal{M}_2$)                       | \[\[03_Aplicaciones_Lineales_y_Diagonalizacion#Tipo 3.1 — Evaluación por linealidad y Matriz asociada M(F; A, B)                 | Ficha 03 · Tipo 3.1]] |
| Calcular $M(F; A', B')$ aplicando **cambio de bases** en una aplicación lineal                                                                             | \[\[03_Aplicaciones_Lineales_y_Diagonalizacion#Tipo 3.2 — Cambio de bases en aplicaciones lineales                               | Ficha 03 · Tipo 3.2]] |
| Hallar dimensión, base y ecuaciones de **$\ker F$** e **$\text{Im}\, F$** (en coordenadas de $A$ o $B$)                                                    | \[\[03_Aplicaciones_Lineales_y_Diagonalizacion#Tipo 3.3 — Núcleo e Imagen (dimensión, base y ecuaciones)                         | Ficha 03 · Tipo 3.3]] |
| Estudiar si una matriz es **diagonalizable**, hallar $D$, la base/$B$ y calcular potencias **$C^k = B D^k B^{-1}$**                                        | \[\[03_Aplicaciones_Lineales_y_Diagonalizacion#Tipo 3.4 — Diagonalización de matrices y potencias                                | Ficha 03 · Tipo 3.4]] |
| Calcular **supremo, ínfimo, máx/mín** de un conjunto, **límites de sucesiones** (número $e$) o demostrar por **inducción**                                 | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.1 — Supremo, ínfimo, sucesiones e Inducción                         | Ficha 04 · Tipo 4.1]] |
| Calcular **límites de funciones** (L'Hôpital, $1^\infty$), estudiar **continuidad / discontinuidades** o hallar **asíntotas**                              | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.2 — Límites de funciones (L'Hôpital), Continuidad y Asíntotas       | Ficha 04 · Tipo 4.2]] |
| Contar o localizar **raíces** (**Bolzano**) o probar existencia de extremos absolutos (**Weierstrass**)                                                    | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.3 — Teoremas de Bolzano y Weierstrass                               | Ficha 04 · Tipo 4.3]] |
| Hallar la **función inversa $f^{-1}$**, su **dominio** y su **derivada $(f^{-1})'(y_0)$**                                                                  | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.4 — Función inversa, dominio y derivada                             | Ficha 04 · Tipo 4.4]] |
| Estudiar **diferenciabilidad** (valor absoluto / trozos), **monotonía**, **extremos locales/globales**, **concavidad** e **inflexión**                     | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.5 — Diferenciabilidad, monotonía, extremos y convexidad 1D          | Ficha 04 · Tipo 4.5]] |
| Calcular **Polinomio de Taylor 1D**, reescribir polinomio en potencias de $(x-a)$ o **acotar el error** (Resto de Lagrange)                                | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.6 — Polinomio de Taylor 1D y Cota de Error (Lagrange)               | Ficha 04 · Tipo 4.6]] |
| Aproximar raíz por **Bisección** o **Newton-Raphson**, o derivar numéricamente (**diferencias finitas**)                                                   | \[\[04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico#Tipo 4.7 — Métodos Numéricos (Bisección, Newton y Diferencias Finitas)     | Ficha 04 · Tipo 4.7]] |
| Analizar **topología** (abierto, cerrado, compacto, frontera) o calcular **límites en $\mathbb{R}^2$** (trayectorias / polares)                            | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.1 — Topología en R^k y Límites en varias variables                         | Ficha 05 · Tipo 5.1]] |
| Calcular **parciales** (incluso por definición en $(0,0)$ o iteradas $D_{12121}$), **derivada direccional** o **plano tangente**                           | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.2 — Derivadas parciales, orden superior, direccional y plano tangente      | Ficha 05 · Tipo 5.2]] |
| Calcular **matriz jacobiana** de una composición (**regla de la cadena**), probar EDPs o derivar integral dependiente de $(x,y)$                           | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.3 — Regla de la Cadena (jacobianos, EDPs e integrales)                     | Ficha 05 · Tipo 5.3]] |
| Calcular **matriz Hessiana**, clasificar **formas cuadráticas** o hallar **Taylor de orden 2 (o 3)** en varias variables                                   | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.4 — Matriz Hessiana, Formas Cuadráticas y Taylor en varias variables       | Ficha 05 · Tipo 5.4]] |
| Hallar **extremos relativos / globales** y estudiar **convexidad / concavidad** en $\mathbb{R}^2$ (incluyendo caso $\det H = 0$)                           | \[\[05_Calculo_Varias_Variables_y_Optimizacion#Tipo 5.5 — Extremos relativos y Convexidad en varias variables                    | Ficha 05 · Tipo 5.5]] |
| Derivar una función definida como **integral con límites variables** o hallar su **Polinomio de Taylor**                                                   | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.1 — Derivación de integrales con límites variables y Taylor                      | Ficha 06 · Tipo 6.1]] |
| Calcular una **integral 1D** (inmediata, por partes, sustitución, **racional** con división/raíces complejas, o **valor absoluto**)                        | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.2 — Integrales 1D (inmediatas, partes, sustitución, racionales y valor absoluto) | Ficha 06 · Tipo 6.2]] |
| Calcular una **integral doble sobre un rectángulo** $[a,b]\times[c,d]$                                                                                     | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.3 — Integrales dobles sobre rectángulos (Fubini)                                 | Ficha 06 · Tipo 6.3]] |
| Representar un **triángulo o recinto** en **Tipo I / Tipo II**, integrar o **cambiar el orden de integración**                                             | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.4 — Triángulos y recintos Tipo I / Tipo II y cambio de orden                     | Ficha 06 · Tipo 6.4]] |
| Calcular una **integral doble en polares** (cuadrantes, sectores, **círculos desplazados**) o cambio afín                                                  | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.5 — Coordenadas Polares y Cambio de Variable en el plano                         | Ficha 06 · Tipo 6.5]] |
| Convertir un **límite de sumas** en integral (**Sumas de Riemann**)                                                                                        | \[\[06_Integrales_1D_y_Integrales_Dobles#Tipo 6.6 — Sumas de Riemann y nota sobre Integración Numérica                           | Ficha 06 · Tipo 6.6]] |

***

## 🛡️ Checklist Anti-Errores (Revisar antes de entregar)

1. **Operaciones internas:** Tras despejar el neutro $e$ o simétrico $x'$, comprueba siempre que **pertenece al conjunto** $M$ (ej. en intervalos $[a,b]$, exigir $a \le b$). Si falla una propiedad, da un **contraejemplo numérico**.
2. **Matrices elementales ($PA = \text{red}(A)$):** La primera operación va **pegada a $A$** (a la derecha): $P = E_k \cdots E_2 E_1$. Y al invertir el producto, **se invierte el orden**: $(E_k \cdots E_1)^{-1} = E_1^{-1} \cdots E_k^{-1}$.
3. **Inversa por adjunta:** No olvides **transponer** $\text{Adj}(A)$ antes de dividir por $\det A$.
4. **Cambio de base $M_{A \to B}$:** Sus **columnas** son los vectores de $A$ expresados en base $B$, y cumple $\mathbf{x}_B = M_{A\to B}\mathbf{x}_A$. Con canónica $E$: $M_{A\to B} = B^{-1}A$.
5. **Derivada direccional:** Si $\mathbf{v}$ no tiene norma $1$, indica si aplicas $D_{\mathbf{v}}f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{v}$ (sin normalizar) o $\nabla f(\mathbf{a})^T \frac{\mathbf{v}}{\|\mathbf{v}\|}$ (normalizada, Def. 14.1). En Sept 2026 aceptaron ambas si se razona.
6. **Taylor en 2 variables:** Lleva $\frac{1}{2}$ en $D_{11}$ y $D_{22}$, pero en el término cruzado $\frac{1}{2} \cdot 2 D_{12} = \mathbf{1} \cdot D_{12}(x-a)(y-b)$.
7. **Cambio a polares:** Nunca olvides multiplicar por el **jacobiano $r$**: $dx\,dy = r\,dr\,d\theta$.
8. **Sustitución en integral definida:** Al hacer $t = g(x)$, **cambia también los límites** de integración a $g(a)$ y $g(b)$ (o deshaz el cambio antes de evaluar en $a$ y $b$).
