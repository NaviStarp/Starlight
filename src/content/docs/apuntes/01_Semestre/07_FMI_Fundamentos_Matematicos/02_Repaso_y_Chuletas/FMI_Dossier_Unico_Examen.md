---
title: Dossier Único de Examen — Fundamentos Matemáticos (FMI)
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
  - dossier
  - examen
---

# 📐 Dossier Único de Examen — FMI (Fichas 00–07 Consolidado)

:::note[Listo para exportar a **1 único PDF encuadernado**]
Este archivo unifica las Fichas `00` a `07` con saltos de página entre fichas para cumplir la norma de **un único ejemplar escrito** en el examen (sin calculadora).
*En Obsidian: menú `⋮` → Exportar a PDF.*
:::

<div style="page-break-after: always;"></div>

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

| Si el enunciado te pide...                                                                         |     Frecuencia    | Ficha y Tipo                                                                                             |
| :------------------------------------------------------------------------------------------------- | :---------------: | :------------------------------------------------------------------------------------------------------- |
| `red(A)`, matriz de paso `P` (`PA = red(A)`), producto de elementales, `P^{-1}`, o reconstruir `A` |   Muy frecuente   | [Ficha 01 · Tipo 1.1](#tipo-11--gauss-jordan-matriz-de-paso-p-y-matrices-elementales)                    |
| Clasificar y resolver un sistema lineal `Ax = b` (Rouché-Frobenius) o hallar base de `ker A`       |   Muy frecuente   | [Ficha 01 · Tipo 1.2](#tipo-12--sistemas-lineales-rouché-frobenius-y-núcleo)                             |
| Calcular un determinante o la matriz inversa `A^{-1}` (por adjunta o por Gauss-Jordan)             |     Frecuente     | [Ficha 01 · Tipo 1.3](#tipo-13--determinantes-y-matriz-inversa)                                          |
| Operación interna (`*`, `+`, `o`, `<>`): conmutativa, asociativa, neutro o simétrico               |     Ocasional     | [Ficha 01 · Tipo 1.4](#tipo-14--operaciones-internas-y-propiedades)                                      |
| Probar si un conjunto es base, independencia lineal o coordenadas en `R^n`, `P_n`, `M_2`           |     Frecuente     | [Ficha 02 · Tipo 2.1](#tipo-21--independencia-lineal-bases-y-coordenadas)                                |
| Matrices de cambio de base `M_{A->B}` y `M_{B->A}` (en canónica o con relaciones entre bases)      |   Muy frecuente   | [Ficha 02 · Tipo 2.2](#tipo-22--matrices-de-cambio-de-base)                                              |
| Ecuaciones paramétricas e implícitas de un subespacio (también en base `A`) o `E_1 \cap E_2`       |     Frecuente     | [Ficha 02 · Tipo 2.3](#tipo-23--subespacios-paramétricas-implícitas-e-intersección)                      |
| Calcular `F(v)` por linealidad o matriz asociada `M(F; A, B)` (en `R^n`, `P_n`, `M_2`, `R`)        |   Muy frecuente   | [Ficha 03 · Tipo 3.1](#tipo-31--evaluación-por-linealidad-y-matriz-asociada-mf-a-b)                      |
| Calcular `M(F; A', B')` por cambio de bases en una aplicación lineal                               |     Frecuente     | [Ficha 03 · Tipo 3.2](#tipo-32--cambio-de-bases-en-aplicaciones-lineales)                                |
| Dimensión, base y ecuaciones implícitas de `ker F` e `Im F` en base `A` o `B`                      |     Frecuente     | [Ficha 03 · Tipo 3.3](#tipo-33--núcleo-e-imagen-dimensión-base-y-ecuaciones)                             |
| Autovalores, subespacios propios, diagonalización (`D`, `B`) y potencias `C^k`                     |   Muy frecuente   | [Ficha 03 · Tipo 3.4](#tipo-34--diagonalización-de-matrices-y-potencias)                                 |
| Diferenciabilidad (valor absoluto), monotonía, extremos locales/globales y Weierstrass             |   Muy frecuente   | [Ficha 04 · Tipo 4.1](#tipo-41--diferenciabilidad-monotonía-extremos-y-weierstrass)                      |
| Función inversa `f^{-1}`, dominio, diferenciabilidad y derivada `(f^{-1})'(y_0)`                   |   Muy frecuente   | [Ficha 04 · Tipo 4.2](#tipo-42--función-inversa-dominio-y-derivada)                                      |
| Polinomio de Taylor 1D, reescribir en potencias de `(x-a)` o cota de error (Lagrange)              |   Muy frecuente   | [Ficha 04 · Tipo 4.3](#tipo-43--polinomio-de-taylor-1d-y-cota-de-error-lagrange)                         |
| Límites (L'Hôpital, `1^inf`), continuidad, asíntotas y raíces reales (Bolzano)                     |     Frecuente     | [Ficha 04 · Tipo 4.4](#tipo-44--límites-lhôpital-continuidad-asíntotas-y-bolzano)                        |
| Supremo, ínfimo, sucesiones e inducción matemática                                                 |     Ocasional     | [Ficha 04 · Tipo 4.5](#tipo-45--supremo-ínfimo-sucesiones-e-inducción)                                   |
| Bisección, Newton-Raphson y diferencias finitas                                                    |     Ocasional     | [Ficha 04 · Tipo 4.6](#tipo-46--métodos-numéricos-bisección-newton-y-diferencias-finitas)                |
| Parciales, orden superior `D_{12121}`, derivada direccional o plano tangente                       |   Muy frecuente   | [Ficha 05 · Tipo 5.1](#tipo-51--derivadas-parciales-orden-superior-direccional-y-plano-tangente)         |
| Regla de la cadena: jacobiana de composición, EDPs o derivada de integral en `(x, y)`              |   Muy frecuente   | [Ficha 05 · Tipo 5.2](#tipo-52--regla-de-la-cadena-jacobianas-edps-e-integrales-en-x-y)                  |
| Matriz Hessiana, formas cuadráticas y Taylor orden 2 en `R^2` o `R^k`                              |   Muy frecuente   | [Ficha 05 · Tipo 5.3](#tipo-53--matriz-hessiana-formas-cuadráticas-y-taylor-en-r2-y-rk)                  |
| Gradiente, puntos críticos, extremos locales/globales y convexidad en `R^2` o `R^k`                |     Frecuente     | [Ficha 05 · Tipo 5.4](#tipo-54--extremos-relativos-globales-y-convexidad-en-r2-y-rk)                     |
| Topología en `R^k` (abierto, cerrado, compacto) y límites en varias variables                      |     Ocasional     | [Ficha 05 · Tipo 5.5](#tipo-55--topología-en-rk-y-límites-en-varias-variables)                           |
| Derivación de integral con límites variables y su Polinomio de Taylor                              |   Muy frecuente   | [Ficha 06 · Tipo 6.1](#tipo-61--derivación-de-integrales-con-límites-variables-y-taylor)                 |
| Integrales 1D (inmediatas, partes, sustitución, racionales, valor absoluto)                        |   Muy frecuente   | [Ficha 06 · Tipo 6.2](#tipo-62--integrales-1d-inmediatas-partes-sustitución-racionales-y-valor-absoluto) |
| Integrales dobles sobre rectángulos (elegir o invertir orden)                                      |     Frecuente     | [Ficha 06 · Tipo 6.3](#tipo-63--integrales-dobles-sobre-rectángulos-fubini)                              |
| Triángulos y recintos Tipo I / Tipo II, cambio de orden y caso degenerado                          |   Muy frecuente   | [Ficha 06 · Tipo 6.4](#tipo-64--triángulos-recintos-tipo-i--tipo-ii-y-cambio-de-orden)                   |
| Integrales dobles en coordenadas polares (cuadrantes, círculos desplazados)                        |   Muy frecuente   | [Ficha 06 · Tipo 6.5](#tipo-65--coordenadas-polares-y-cambio-de-variable-en-el-plano)                    |
| Sumas de Riemann (límite de sumas)                                                                 |     Ocasional     | [Ficha 06 · Tipo 6.6](#tipo-66--sumas-de-riemann-e-integración-numérica)                                 |
| Tabla rápida de derivadas, integrales inmediatas, trigonometría, `ln`/`e` y aproximaciones         | Consulta continua | [Ficha 07 · Formulario y Valores](#ficha-07-formulario-de-derivadas-integrales-y-valores-exactos)        |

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

<div style="page-break-after: always;"></div>

# Ficha 01: Gauss-Jordan, Sistemas, Inversa y Operaciones Internas

***

## Tipo 1.1 — Gauss-Jordan, matriz de paso P y matrices elementales

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule `red(A)`", "halle la matriz de paso `P` tal que `PA = red(A)`", "exprese `P` (o `A`) como producto de matrices elementales", "calcule `P^{-1}`", o "dadas `red(A)` y `P`, reconstruya `A` y resuelva `Ax = b`".

### Tabla de matrices elementales (notación oficial UNED)

| Operación elemental                             |                       Matriz elemental                      |                  Inversa                  |       Efecto en $\det$       |
| :---------------------------------------------- | :---------------------------------------------------------: | :---------------------------------------: | :--------------------------: |
| $F_i \leftrightarrow F_j$                       |    $F_{ij}$ *(identidad con filas $i,j$ intercambiadas)*    |           $F_{ij}^{-1} = F_{ij}$          | Cambia signo ($\times (-1)$) |
| $F_i \leftarrow \lambda F_i$ ($\lambda \neq 0$) |  $F_i(\lambda)$ *(cambia el $1$ de fila $i$ por $\lambda$)* |    $F_i(\lambda)^{-1} = F_i(1/\lambda)$   |   Multiplica por $\lambda$   |
| $F_i \leftarrow F_i + \lambda F_j$ ($i \neq j$) | $F_{ij}(\lambda)$ *(pone $\lambda$ en la posición $(i,j)$)* | $F_{ij}(\lambda)^{-1} = F_{ij}(-\lambda)$ |    No cambia ($\times 1$)    |

### Receta paso a paso

**Algoritmo base de Gauss-Jordan (columna a columna):**

1. Busca el primer pivote no nulo en la columna actual (si es $0$, intercambia con una fila inferior).
2. Haz que el pivote valga $1$ (multiplicando la fila por el inverso si hace falta).
3. Haz ceros **debajo** del pivote sumando múltiplos de la fila del pivote.
4. Repite con la siguiente columna hasta llegar al final.
5. De derecha a izquierda, haz ceros **arriba** de cada pivote $1$. El número de pivotes es $\text{rango}(A)$.

**Los 3 subcasos de examen:**

1. **Dada $A$, hallar $\text{red}(A)$, $P$ ($PA = \text{red}(A)$) y $P^{-1}$:**
   * Forma la ampliada $(A \mid I_m)$ y aplica operaciones por filas $E_1, \dots, E_k$ hasta obtener $(\text{red}(A) \mid P)$.
   * **Orden:** la **primera** operación va **pegada a $A$** (a la derecha):
     $\boxed{P = E_k \cdots E_2 E_1} \qquad \text{y} \qquad \boxed{P^{-1} = E_1^{-1} E_2^{-1} \cdots E_k^{-1}}$
   * Toda matriz de paso $P$ es siempre invertible (por ser producto de matrices elementales regulares).
2. **Dada una matriz invertible $P$ (o $A$), expresarla como producto de elementales:**
   * Reduce $(P \mid I_m) \xrightarrow{E_1, \dots, E_k} (I_m \mid P^{-1})$, de modo que $E_k \cdots E_1 P = I_m$.
   * Despejando $P$ (mismo orden, cada matriz invertida):
     $\boxed{P = E_1^{-1} E_2^{-1} \cdots E_k^{-1}}$
   * *Alternativa:* calcula $P^{-1}$ y reduce $(P^{-1} \mid I_m) \xrightarrow{Q_1, \dots, Q_r} (I_m \mid P)$; entonces $P = Q_r \cdots Q_1$.
3. **Dadas $\text{red}(A)$, $P$ y $\mathbf{b}$ (sin darte $A$):**
   * **Reconstruir $A$:** $\boxed{A = P^{-1}\text{red}(A)}$.
   * **Resolver $A\mathbf{x} = \mathbf{b}$:** equivale a $\boxed{\text{red}(A)\mathbf{x} = P\mathbf{b}}$ (no hace falta calcular $A$).
   * **Hallar $\ker A$:** coincide directamente con $\boxed{\ker A = \ker(\text{red}(A))}$.

**Comprobación rápida (sin calculadora):**

* Multiplica $P \cdot A$: tiene que salir exactamente $\text{red}(A)$.
* Multiplica $P \cdot P^{-1}$: tiene que salir $I_m$.
* En el subcaso 2, multiplica tus matrices elementales de derecha a izquierda sobre $I$: debe reconstruir $P$.

**Errores típicos a evitar:**

* Escribir $P = E_1 E_2 \cdots E_k$ al revés. Recuerda: al multiplicar por la izquierda, la primera operación que aplicaste queda **a la derecha**.
* Al invertir un producto, olvidar invertir el orden: $(E_k \cdots E_1)^{-1} = E_1^{-1} \cdots E_k^{-1}$.

***

### Ejercicios de examen resueltos (Tipo 1.1)

#### Resuelto A — $\text{red}(A)$, $P$ como producto de elementales y $P^{-1}$ (Febrero 2023, Modelo A — Ej. 1)

> **Enunciado:** Dada $A = \begin{pmatrix} 0 & 1 \\ 0 & 1 \\ 1 & 1 \\ 1 & 1 \end{pmatrix}$, calcule $\text{red}(A)$, exprese $P$ ($PA = \text{red}(A)$) como producto de elementales, estudie si existe $P^{-1}$ y calcúlela.

1. **Reducción sobre $(A \mid I_4)$:**
   $\left(\begin{array}{cc|cccc} 0 & 1 & 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right) \xrightarrow{F_1 \leftrightarrow F_3} \left(\begin{array}{cc|cccc} 1 & 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right) \xrightarrow{F_4 \leftarrow F_4 - F_1} \left(\begin{array}{cc|cccc} 1 & 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & -1 & 1 \end{array}\right)$
   $\xrightarrow{F_1 \leftarrow F_1 - F_2} \left(\begin{array}{cc|cccc} 1 & 0 & 0 & -1 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & -1 & 1 \end{array}\right) \xrightarrow{F_3 \leftarrow F_3 - F_2} \left(\begin{array}{cc|cccc} 1 & 0 & 0 & -1 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & -1 & 0 & 0 \\ 0 & 0 & 0 & 0 & -1 & 1 \end{array}\right)$
   *(La columna 2 ya tiene pivote $1$ en la fila $2$ y ceros arriba y abajo.)* Por tanto:
   $\text{red}(A) = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \\ 0 & 0 \end{pmatrix}, \qquad P = \begin{pmatrix} 0 & -1 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & -1 & 0 & 0 \\ 0 & 0 & -1 & 1 \end{pmatrix}$
2. **$P$ como producto de elementales** (primera operación $F_{13}$ a la derecha):
   $P = F_{32}(-1)\, F_{12}(-1)\, F_{41}(-1)\, F_{13}$
3. **Existencia y cálculo de $P^{-1}$:** $P$ es invertible por ser producto de matrices elementales regulares. Invertimos orden y signo:
   $P^{-1} = F_{13}^{-1}\, F_{41}(-1)^{-1}\, F_{12}(-1)^{-1}\, F_{32}(-1)^{-1} = F_{13}\, F_{41}(1)\, F_{12}(1)\, F_{32}(1)$
   Aplicamos las operaciones de derecha a izquierda sobre $I_4$:
   $I_4 \xrightarrow{F_3 + F_2} \begin{pmatrix} 1&0&0&0\\0&1&0&0\\0&1&1&0\\0&0&0&1 \end{pmatrix} \xrightarrow{F_1 + F_2} \begin{pmatrix} 1&1&0&0\\0&1&0&0\\0&1&1&0\\0&0&0&1 \end{pmatrix} \xrightarrow{F_4 + F_1} \begin{pmatrix} 1&1&0&0\\0&1&0&0\\0&1&1&0\\1&1&0&1 \end{pmatrix} \xrightarrow{F_1 \leftrightarrow F_3} \begin{pmatrix} 0&1&1&0\\0&1&0&0\\1&1&0&0\\1&1&0&1 \end{pmatrix} = P^{-1}$
   *Comprobación:* $P\cdot P^{-1}$ fila 4 $\times$ col 1 $= 0\cdot 0 + 0\cdot 0 + (-1)\cdot 1 + 1\cdot 1 = 0$; fila 4 $\times$ col 4 $= 1$. Da $I_4$, y $P^{-1}\text{red}(A) = A$.

#### Resuelto B — Dadas $\text{red}(A)$ y $P$: $\ker A$, sistema incompatible y $P$ en elementales (Septiembre 2025, Modelo A — Ej. 1)

> **Enunciado:** Con $\text{red}(A) = \begin{pmatrix} 1 & 0 & 0 & 4 \\ 0 & 1 & 2 & -1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$, $P = \begin{pmatrix} 1 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ ($PA=\text{red}(A)$) y $\mathbf{b} = (1, 2, 3)^T$: (i) halle base de $\ker A$; (ii) resuelva $A\mathbf{x}=\mathbf{b}$; (iii) exprese $P$ como producto de elementales.

1. **Base de $\ker A = \ker(\text{red}(A))$:**
   $\begin{cases} x_1 + 4x_4 = 0 \\ x_2 + 2x_3 - x_4 = 0 \end{cases} \xrightarrow{x_3 = \lambda_1,\ x_4 = \lambda_2} (x_1,x_2,x_3,x_4) = (-4\lambda_2,\ -2\lambda_1+\lambda_2,\ \lambda_1,\ \lambda_2)$
   $\text{Base}(\ker A) = \{(0, -2, 1, 0),\ (-4, 1, 0, 1)\}$
2. **Sistema $A\mathbf{x} = \mathbf{b} \iff \text{red}(A)\mathbf{x} = P\mathbf{b}$:**
   $P\mathbf{b} = \begin{pmatrix} 1 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} = \begin{pmatrix} -2 \\ 6 \\ 3 \end{pmatrix} \implies \left(\begin{array}{cccc|c} 1 & 0 & 0 & 4 & -2 \\ 0 & 1 & 2 & -1 & 6 \\ 0 & 0 & 0 & 0 & 3 \end{array}\right)$
   La tercera ecuación es $0 = 3$ (absurdo) $\implies$ **Sistema Incompatible ($\text{Sol} = \emptyset$)**.
3. **$P$ como producto de elementales** (reducimos $P \to I_3$):
   $\begin{pmatrix} 1 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} \xrightarrow{F_2 \leftarrow F_2 - F_1} \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix} \xrightarrow{F_2 \leftarrow F_2 - 2F_3} \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} \xrightarrow{F_1 \leftarrow F_1 + F_3} I_3$
   Como $F_{13}(1)\, F_{23}(-2)\, F_{21}(-1)\, P = I_3$, despejando $P$ (mismo orden, signos opuestos):
   $P = F_{21}(1)\, F_{23}(2)\, F_{13}(-1)$
   *Comprobación:* $F_{23}(2)F_{13}(-1) = \begin{pmatrix} 1&0&-1\\0&1&2\\0&0&1 \end{pmatrix}$, y al aplicar $F_2 \leftarrow F_2 + F_1$ obtenemos $\begin{pmatrix} 1&0&-1\\1&1&1\\0&0&1 \end{pmatrix} = P$.

#### Resuelto C — Reconstruir $A$, resolver sistema compatible y paramétricas de $\ker A$ (Septiembre 2024, Modelo A — Ej. 1)

> **Enunciado:** Con $\text{red}(A) = \begin{pmatrix} 1 & 0 & 0 & -1 \\ 0 & 1 & 1 & 0 \end{pmatrix}$, $P = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ ($PA = \text{red}(A)$) y $\mathbf{b} = (2, -3)^T$, halle $A$, $\text{Sol}(A,\mathbf{b})$ y las ecuaciones paramétricas de $\ker A$.

1. **Matriz $A = P^{-1}\text{red}(A)$:** Como $P = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, su inversa es $P^{-1} = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}$:
   $A = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 & 0 & -1 \\ 0 & 1 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & -2 & -2 & -1 \\ 0 & 1 & 1 & 0 \end{pmatrix}$
2. **Solución de $\text{red}(A)\mathbf{x} = P\mathbf{b}$:**
   $P\mathbf{b} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ -3 \end{pmatrix} = \begin{pmatrix} -4 \\ -3 \end{pmatrix} \implies \begin{cases} x_1 - x_4 = -4 \\ x_2 + x_3 = -3 \end{cases}$
   Tomando $x_3 = \lambda_1,\ x_4 = \lambda_2$:
   $\text{Sol}(A,\mathbf{b}) = \{(-4 + \lambda_2,\ -3 - \lambda_1,\ \lambda_1,\ \lambda_2) : \lambda_1, \lambda_2 \in \mathbb{R}\}$
   *Comprobación:* en la fila 1 de $A$, $(-4+\lambda_2) - 2(-3-\lambda_1) - 2\lambda_1 - \lambda_2 = -4+6 = 2$. Coincide.
3. **Ecuaciones paramétricas de $\ker A$** (parte homogénea, $\text{red}(A)\mathbf{x} = \mathbf{0}$):
   $x_1 = \lambda_2, \qquad x_2 = -\lambda_1, \qquad x_3 = \lambda_1, \qquad x_4 = \lambda_2 \qquad (\lambda_1, \lambda_2 \in \mathbb{R})$

***

## Tipo 1.2 — Sistemas lineales (Rouché-Frobenius y núcleo)

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Clasifique y resuelva el sistema lineal", "halle la matriz `A` del sistema y una base del `ker A`".

### Receta paso a paso

1. Escribe $A\mathbf{x} = \mathbf{b}$ y reduce la matriz ampliada $(A \mid \mathbf{b}) \to (\text{red}(A) \mid \mathbf{b}')$.
2. **Clasifica (Teorema de Rouché-Frobenius, Teorema 2.1):**
   * Si aparece una fila $(0, \dots, 0 \mid c)$ con $c \neq 0$: $\text{rango}(A) < \text{rango}(A \mid \mathbf{b}) \implies$ **Sistema Incompatible (SI)**, $\text{Sol} = \emptyset$.
   * Si $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = n$ (nº de incógnitas): **Compatible Determinado (SCD)**, solución única.
   * Si $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = r < n$: **Compatible Indeterminado (SCI)** con **$n - r$ parámetros libres**.
3. Asigna parámetros $\lambda_1, \dots, \lambda_{n-r}$ a las variables de columnas **sin pivote** y despeja las variables con pivote.
4. Escribe $\text{Sol}(A, \mathbf{b}) = \mathbf{x}_p + G[\{\mathbf{v}_1, \dots, \mathbf{v}_{n-r}\}]$; los vectores $\{\mathbf{v}_1, \dots, \mathbf{v}_{n-r}\}$ forman automáticamente una **base de $\ker A$**.

**Comprobación rápida (sin calculadora):**

* Sustituye $\mathbf{x}_p$ en todas las ecuaciones originales (debe dar $\mathbf{b}$).

* Sustituye cada vector $\mathbf{v}_j$ de la base de $\ker A$ en las ecuaciones originales (debe dar $\mathbf{0}$).

* **Ejemplo rápido con parámetros $k, m$ (Rouché-Frobenius):**
  $\begin{cases} x+y+z=1 \\ x+2y+z=2 \\ 2x+3y+kz=m \end{cases} \xrightarrow{F_2-F_1,\; F_3-2F_1,\; F_3-F_2} \begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & k-2 & m-3 \end{pmatrix}$:
  * $k \neq 2 \implies$ **SCD** (única solución para todo $m$).
  * $k = 2,\ m = 3 \implies$ **SCI** (1 parámetro libre).
  * $k = 2,\ m \neq 3 \implies$ **SI** (fila $(0,0,0 \mid m-3 \neq 0)$).

***

### Ejercicios de examen resueltos (Tipo 1.2)

#### Resuelto A — Sistema $3\times 4$ no homogéneo SCI y base de $\ker A$ (Febrero 2024, Modelo B — Ej. 1)

> **Enunciado:** Clasifique y resuelva $\begin{cases} x + y + z + t = 1 \\ y + 2z - t = 2 \\ x + 3z + 5t = 3 \end{cases}$ y halle $A$ y una base de $\ker A$.

1. Matriz $A = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & -1 \\ 1 & 0 & 3 & 5 \end{pmatrix}$. Escalonamos la ampliada:
   $\left(\begin{array}{cccc|c} 1 & 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & -1 & 2 \\ 1 & 0 & 3 & 5 & 3 \end{array}\right) \xrightarrow{F_3 \leftarrow F_3 - F_1} \left(\begin{array}{cccc|c} 1 & 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & -1 & 2 \\ 0 & -1 & 2 & 4 & 2 \end{array}\right) \xrightarrow{F_3 \leftarrow F_3 + F_2} \left(\begin{array}{cccc|c} 1 & 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & -1 & 2 \\ 0 & 0 & 4 & 3 & 4 \end{array}\right)$
   Como $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = 3 < 4 = n$, es **SCI con $4 - 3 = 1$ parámetro libre**.
2. Despejamos desde abajo tomando $t = \lambda$:
   * Fila 3: $4z + 3\lambda = 4 \implies z = 1 - \frac{3}{4}\lambda$.
   * Fila 2: $y = 2 - 2z + \lambda = 2 - 2\left(1 - \frac{3}{4}\lambda\right) + \lambda = \frac{5}{2}\lambda$.
   * Fila 1: $x = 1 - y - z - \lambda = 1 - \frac{5}{2}\lambda - \left(1 - \frac{3}{4}\lambda\right) - \lambda = -\frac{11}{4}\lambda$.
     *Comprobación en ecuación 3:* $-\frac{11}{4}\lambda + 3\left(1-\frac{3}{4}\lambda\right) + 5\lambda = 3 + \left(-\frac{20}{4} + 5\right)\lambda = 3$. Exacto.
3. **Solución y $\ker A$:**
   $\text{Sol} = \left\{(0, 0, 1, 0) + \lambda\left(-\frac{11}{4},\ \frac{5}{2},\ -\frac{3}{4},\ 1\right) : \lambda \in \mathbb{R}\right\}$
   $$\text{Base}(\ker A) = \left\{\left(-\frac{11}{4},\ \frac{5}{2},\ -\frac{3}{4},\ 1\right)\right\} \quad \text{(o multiplicado por $4$: $\{(-11, 10, -3, 4)\}$)}$$

#### Resuelto B — Sistema homogéneo con 3 parámetros, $\text{red}(A)$ y $P$ (Septiembre 2026, Modelo A — Ej. 1)

> **Enunciado:** $\begin{cases} x + 2y + 3z + 4w = 0 \\ 2x + 4y + 6z + 8w = 0 \\ -x - 2y - 3z - 4w = 0 \end{cases}$. Clasifique, resuelva y halle $A$, $\text{red}(A)$ y $P$.

1. $A = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 2 & 4 & 6 & 8 \\ -1 & -2 & -3 & -4 \end{pmatrix}$. Aplicando $F_2 \leftarrow F_2 - 2F_1$ ($F_{21}(-2)$) y $F_3 \leftarrow F_3 + F_1$ ($F_{31}(1)$):
   $\text{red}(A) = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}, \qquad P = F_{31}(1)\, F_{21}(-2) = \begin{pmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$
2. $\text{rango}(A) = 1 < 4$: **SCI con $4 - 1 = 3$ parámetros**. Ecuación única: $x = -2y - 3z - 4w$.
   Tomando $y = \lambda_1,\ z = \lambda_2,\ w = \lambda_3$:
   $\text{Sol} = \ker A = \{(-2\lambda_1 - 3\lambda_2 - 4\lambda_3,\ \lambda_1,\ \lambda_2,\ \lambda_3) : \lambda_1, \lambda_2, \lambda_3 \in \mathbb{R}\}$

***

## Tipo 1.3 — Determinantes y Matriz Inversa

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Calcule el determinante", "estudie si es invertible y halle `A^{-1}`", "exprese `A^{-1}` y `A` como producto de matrices elementales".

### Receta paso a paso

1. **Determinante $n\times n$:** Elige la fila o columna con **más ceros** y desarrolla:
   $\det A = \sum_{j=1}^n a_{ij}(-1)^{i+j}\det(M_{ij})$
   Antes puedes hacer ceros sumando múltiplos de filas/columnas (no altera $\det$).
   * **Matriz $3\times 3$ (Sarrus):** $\det = (a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31}+a_{11}a_{23}a_{32}+a_{12}a_{21}a_{33})$.
   * **Triangular:** producto de los elementos de la diagonal principal.
2. **Inversa por Adjunta (Teorema 1.3):** Existe $A^{-1} \iff \det A \neq 0$.
   $\boxed{A^{-1} = \frac{1}{\det A}\,(\text{Adj}(A))^T}, \qquad (\text{Adj}(A))_{ij} = (-1)^{i+j}\det(M_{ij})$
   * **Atajo $2\times 2$:** $\boxed{\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}}$.
3. **Inversa por Gauss-Jordan y elementales:**
   $(A \mid I_n) \xrightarrow{E_1, \dots, E_k} (I_n \mid A^{-1}) \implies A^{-1} = E_k \cdots E_1, \quad A = E_1^{-1} \cdots E_k^{-1}$

**Comprobación rápida (sin calculadora):** multiplica una fila de $A$ por todas las columnas de $A^{-1}$ (debe dar la fila correspondiente de $I_n$).

**Error típico a evitar:** olvidar **transponer** $\text{Adj}(A)$ antes de dividir por $\det A$, o olvidar el patrón de signos de tablero de ajedrez $\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$.

***

### Ejercicios de examen resueltos (Tipo 1.3)

#### Resuelto A — Determinante $4\times 4$ con parámetros (PED 2010 / Febrero 2011)

> **Enunciado:** Calcule $\det M$ siendo $M = \begin{pmatrix} a & b & c & d \\ e & 0 & e & 0 \\ 0 & f & 0 & 0 \\ 0 & 0 & g & 0 \end{pmatrix}$.

Desarrollamos por la **4ª columna** (3 ceros):
$\det M = (-1)^{1+4} \cdot d \cdot \det\begin{pmatrix} e & 0 & e \\ 0 & f & 0 \\ 0 & 0 & g \end{pmatrix} = -d \cdot (efg) = -defg$
*(La submatriz $3\times 3$ es triangular superior, luego su determinante es el producto de su diagonal.)*

#### Resuelto B — Inversa por Adjunta (Febrero 2026, Modelo A — cálculo de $B^{-1}$)

> **Enunciado:** Calcule $B^{-1}$ para $B = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ mediante la matriz adjunta.

1. $\det B = 1 \cdot 1 \cdot 1 = 1 \neq 0$ (triangular superior).
2. Matriz de adjuntos $\text{Adj}(B)$ con signos $(-1)^{i+j}$:
   $\text{Adj}(B) = \begin{pmatrix} +1 & -0 & +0 \\ -1 & +1 & -0 \\ +0 & -1 & +1 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & -1 & 1 \end{pmatrix}$
3. **Transponemos** y dividimos por $\det B = 1$:
   $B^{-1} = (\text{Adj}(B))^T = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}$

#### Resuelto C — Inversa por Gauss-Jordan + $A^{-1}$ y $A$ en elementales (PEC 2021-22 — Ej. 1.ii)

> **Enunciado:** Dada $A = \begin{pmatrix} 0 & -1 & 1 \\ 1 & -2 & 1 \\ 0 & 2 & -1 \end{pmatrix}$, halle $A^{-1}$ y exprese $A^{-1}$ y $A$ como producto de elementales.

1. Reducción $(A \mid I_3) \to (I_3 \mid A^{-1})$:
   $\left(\begin{array}{ccc|ccc} 0 & -1 & 1 & 1 & 0 & 0 \\ 1 & -2 & 1 & 0 & 1 & 0 \\ 0 & 2 & -1 & 0 & 0 & 1 \end{array}\right) \xrightarrow{F_1 \leftrightarrow F_2} \left(\begin{array}{ccc|ccc} 1 & -2 & 1 & 0 & 1 & 0 \\ 0 & -1 & 1 & 1 & 0 & 0 \\ 0 & 2 & -1 & 0 & 0 & 1 \end{array}\right) \xrightarrow{F_2 \leftarrow -F_2} \left(\begin{array}{ccc|ccc} 1 & -2 & 1 & 0 & 1 & 0 \\ 0 & 1 & -1 & -1 & 0 & 0 \\ 0 & 2 & -1 & 0 & 0 & 1 \end{array}\right)$
   $\xrightarrow{F_3 \leftarrow F_3 - 2F_2} \left(\begin{array}{ccc|ccc} 1 & -2 & 1 & 0 & 1 & 0 \\ 0 & 1 & -1 & -1 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 1 \end{array}\right) \xrightarrow{F_1 \leftarrow F_1 + 2F_2} \left(\begin{array}{ccc|ccc} 1 & 0 & -1 & -2 & 1 & 0 \\ 0 & 1 & -1 & -1 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 1 \end{array}\right)$
   $\xrightarrow[F_1 \leftarrow F_1 + F_3]{F_2 \leftarrow F_2 + F_3} \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 2 & 0 & 1 \end{array}\right) \implies A^{-1} = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 2 & 0 & 1 \end{pmatrix}$
2. **Descomposiciones en elementales:**
   $A^{-1} = F_{13}(1)\, F_{23}(1)\, F_{12}(2)\, F_{32}(-2)\, F_2(-1)\, F_{12}$
   $A = (A^{-1})^{-1} = F_{12}\, F_2(-1)\, F_{32}(2)\, F_{12}(-2)\, F_{23}(-1)\, F_{13}(-1)$

***

## Tipo 1.4 — Operaciones internas y propiedades

*Frecuencia en examen: Ocasional*

**Cuándo usarlo:** "Estudie si la operación `*` (o `+`, `o`, `<>`) es conmutativa, asociativa, si existe elemento neutro o elemento simétrico" (o tabla de Cayley).

### Receta paso a paso

1. **Cerradura (Paso 0):** Comprueba que $\forall x, y \in M$, el resultado $x * y \in M$.
2. **Conmutativa:** Comprueba si $x * y = y * x$ para todos $x, y \in M$. Si falla, da un **contraejemplo numérico**.
3. **Asociativa:** Calcula por separado $(x * y) * z$ y $x * (y * z)$ y comprueba si coinciden. Si falla, da un contraejemplo.
4. **Elemento neutro ($e \in M$):** Plantea $x * e = x$ (y también $e * x = x$ si no es conmutativa). Despeja $e$: debe ser **único**, **independiente de $x$** y **pertenecer a $M$** (ej. en $\mathbb{Z}$, $e = 1/4 \notin \mathbb{Z}$; en intervalos $[a,b]$, exige $e_1 \le e_2$).
5. **Elemento simétrico ($x' \in M$):** Solo si existe neutro $e$. Plantea $x * x' = e$ (y $x' * x = e$), despeja $x'$ y comprueba para qué elementos $x$ pertenece $x'$ a $M$ (cuidado con dividir por $0$).

*(Nota — Tabla de Cayley en $M = \{a,b,c\}$: es **conmutativa** $\iff$ la tabla es simétrica respecto a la diagonal principal; **neutro $e$** $\iff$ su fila y su columna repiten exactamente la cabecera en el mismo orden.)*

***

### Ejercicios de examen resueltos (Tipo 1.4)

#### Resuelto A — Intervalos compactos (Febrero 2022, Modelo A — Ej. 1.i)

> **Enunciado:** Sea $M = \{[a, b] : a \le b,\ a, b \in \mathbb{R}\}$ y $[a, b] \oplus [c, d] = [a+c, b+d]$. Estudie si es conmutativa, asociativa y si existe neutro.

* **Cerradura:** $a \le b$ y $c \le d \implies a+c \le b+d \implies [a+c, b+d] \in M$.
* **Conmutativa:** $[a,b] \oplus [c,d] = [a+c, b+d] = [c+a, d+b] = [c,d] \oplus [a,b]$. **Sí.**
* **Asociativa:** $([a,b]\oplus[c,d])\oplus[e,f] = [(a+c)+e, (b+d)+f] = [a+(c+e), b+(d+f)] = [a,b]\oplus([c,d]\oplus[e,f])$. **Sí.**
* **Neutro:** $[a,b]\oplus[e_1,e_2] = [a,b] \iff e_1 = 0,\ e_2 = 0$. Como $0 \le 0$, $[0,0] \in M$ (y por conmutatividad vale a ambos lados). **Sí, es $[0,0]$.**

#### Resuelto B — Operación con valor absoluto sin neutro (PEC 2021-22 — Ej. 1.i)

> **Enunciado:** En $\mathbb{R}$, $a \star b = \frac{1}{2}(|a|b + a|b|)$. Estudie conmutatividad, asociatividad y neutro.

Por signos: $a \star b = ab$ si $a, b > 0$; $-ab$ si $a, b < 0$; $0$ en otro caso.

* **Conmutativa:** $\frac{1}{2}(|a|b + a|b|) = \frac{1}{2}(|b|a + b|a|) = b \star a$. **Sí.**
* **Asociativa:** Ambos miembros valen $abc$ si $a,b,c > 0$; $abc$ si $a,b,c < 0$ (pues $a\star b = -ab < 0 \implies (a\star b)\star c = -(-ab)c = abc$, e igual $a\star(b\star c) = abc$); $0$ en cualquier otro caso. **Sí.**
* **Neutro:** Si existiera $e$, para $a = 1$ debería ser $1 \star e = 1 \implies e = 1$. Comprobando en $a = -1$:
  $(-1) \star 1 = \frac{1}{2}\big(|-1|\cdot 1 + (-1)\cdot |1|\big) = 0 \neq -1$
  **No existe elemento neutro.**

#### Resuelto C — Neutro e inverso en $\mathbb{Z}$ y en $\mathbb{R}$ (Febrero 2020 A + Febrero 2019 1ª sem)

1. **En $\mathbb{Z}$, $n \circ m = nm + n + m$ (Febrero 2020 A):**
   * Conmutativa y asociativa: $n \circ (m \circ r) = n + m + r + mn + mr + nr + mnr$ (simétrica en $n, m, r$). **Sí.**
   * Neutro: $ne + n + e = n \iff e(n+1) = 0\ \forall n \in \mathbb{Z} \implies e = 0 \in \mathbb{Z}$. **Sí.**
2. **En $\mathbb{R}$, $a \diamond b = (a+b)^2 - (a-b)^2$ (Febrero 2019 1ª sem):**
   * Simplifica primero: $a \diamond b = 4ab$.
   * Neutro: $4ae = a\ \forall a \implies e = \frac{1}{4} \in \mathbb{R}$.
   * Inverso de $a = \frac{1}{2}$: $4 \cdot \frac{1}{2} \cdot a' = \frac{1}{4} \implies 2a' = \frac{1}{4} \implies a' = \frac{1}{8}$. *(En general $a' = \frac{1}{16a}$ para $a \neq 0$.)*

<div style="page-break-after: always;"></div>

# Ficha 02: Bases, Coordenadas, Cambios de Base y Subespacios

***

## Tipo 2.1 — Independencia lineal, bases y coordenadas

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Pruebe que `A` y `B` son bases", "estudie si son linealmente independientes", "calcule las coordenadas de `v` (o polinomio `q`, o matriz `C`) respecto de la base `A`".

### Receta paso a paso

1. **Probar si $S = \{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ es L.I.:**
   * Plantea $\lambda_1 \mathbf{v}_1 + \dots + \lambda_k \mathbf{v}_k = \mathbf{0}$ y comprueba que $\lambda_1 = \dots = \lambda_k = 0$ es la única solución ($\iff \text{rango}(M) = k$).
   * **Atajo cuadrado ($n$ vectores en un espacio de dimensión $n$, Proposición 3.2):** pon sus coordenadas en la base canónica como columnas (o filas) y comprueba que **$\det \neq 0$**. Entonces es automáticamente L.I. y **base**.
2. **En espacios abstractos ($\mathcal{P}_n$, $\mathcal{M}_2$), usa el isomorfismo canónico (Proposición 4.3):**
   * $a + bx + cx^2 \longleftrightarrow (a, b, c)^T$ *(respeta siempre el orden elegido en la base canónica)*.
   * $\begin{pmatrix} a & b \\ c & d \end{pmatrix} \longleftrightarrow (a, b, c, d)^T$.
3. **Coordenadas $\mathbf{q}_A = (\alpha_1, \dots, \alpha_n)^T$ respecto de $A = \{\mathbf{a}_1, \dots, \mathbf{a}_n\}$:**
   * Plantea $\mathbf{q} = \alpha_1 \mathbf{a}_1 + \dots + \alpha_n \mathbf{a}_n$.
   * Agrupa coeficientes (componentes, potencias $1, x, x^2$, o entradas de matriz), iguala y resuelve el sistema.

**Comprobación rápida (sin calculadora):** sustituye las coordenadas obtenidas en $\alpha_1 \mathbf{a}_1 + \dots + \alpha_n \mathbf{a}_n$ y verifica que recuperas $\mathbf{q}$ exacto.

***

### Ejercicios de examen resueltos (Tipo 2.1)

#### Resuelto A — Coordenadas en polinomios $\mathcal{P}_2$ (PEC 2022-23 — Ej. 2.i)

> **Enunciado:** Calcule las coordenadas de $q(x) = -x^2 + x$ respecto de $A = \{-1+x^2,\ -5+2x,\ -x^2\}$.

Planteamos $q(x) = \alpha(-1+x^2) + \beta(-5+2x) + \gamma(-x^2) = (\alpha - \gamma)x^2 + (2\beta)x + (-\alpha - 5\beta)$:
$\begin{cases} \alpha - \gamma = -1 \\ 2\beta = 1 \\ -\alpha - 5\beta = 0 \end{cases} \implies \beta = \frac{1}{2},\quad \alpha = -5\beta = -\frac{5}{2},\quad \gamma = \alpha + 1 = -\frac{3}{2}$
$\mathbf{q}_A = \left(-\frac{5}{2},\ \frac{1}{2},\ -\frac{3}{2}\right)^T$

#### Resuelto B — Coordenadas en matrices $\mathcal{M}_2$ (Febrero 2022, Modelo B — Ej. 2.i)

> **Enunciado:** En $\mathcal{M}_2$, dadas $A = \left\{\begin{pmatrix}0&0\\0&-1\end{pmatrix}, \begin{pmatrix}0&1\\0&0\end{pmatrix}, \begin{pmatrix}2&0\\0&0\end{pmatrix}, \begin{pmatrix}0&0\\1&0\end{pmatrix}\right\}$ y $B = \left\{\begin{pmatrix}0&1\\1&0\end{pmatrix}, \begin{pmatrix}1&0\\0&1\end{pmatrix}, \begin{pmatrix}0&0\\-2&0\end{pmatrix}, \begin{pmatrix}0&0\\0&2\end{pmatrix}\right\}$, halle las coordenadas de $C = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}$ respecto de $A$ y de $B$.

1. **Respecto de $A$:** $C = \begin{pmatrix} 2\alpha_3 & \alpha_2 \\ \alpha_4 & -\alpha_1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix} \implies \alpha_1 = 1,\ \alpha_2 = 0,\ \alpha_3 = \frac{1}{2},\ \alpha_4 = 2$:
   $C_A = \left(1,\ 0,\ \frac{1}{2},\ 2\right)^T$
2. **Respecto de $B$:** $C = \begin{pmatrix} \beta_2 & \beta_1 \\ \beta_1 - 2\beta_3 & \beta_2 + 2\beta_4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix} \implies \beta_2 = 1,\ \beta_1 = 0,\ -2\beta_3 = 2 \implies \beta_3 = -1,\ 1 + 2\beta_4 = -1 \implies \beta_4 = -1$:
   $C_B = (0,\ 1,\ -1,\ -1)^T$

***

## Tipo 2.2 — Matrices de cambio de base

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Señale / calcule las matrices de cambio de base de `A` a `B` y de `B` a `A`", "dadas relaciones entre `u_i` y `v_i`, halle las coordenadas de `v` respecto de `A` y de `B`".

:::note[Regla de oro de $M_{A \to B}$ (Proposición 3.5)

* Las **columnas** de $M_{A \to B}$ son las coordenadas de los vectores de la base **de salida ($A$)** expresados en la base **de llegada ($B$)**:
  $M_{A \to B} = \big((\mathbf{a}_1)_B \mid \dots \mid (\mathbf{a}_n)_B\big)$
* Transforma coordenadas de $A$ en coordenadas de $B$:
  $\boxed{\mathbf{x}_B = M_{A \to B}\, \mathbf{x}_A}$
* Si $A$ y $B$ vienen dadas en la base canónica $E$ (poniendo sus vectores como **columnas** de las matrices $A$ y $B$):
  $M_{A \to E} = A, \qquad M_{E \to B} = B^{-1}, \qquad \boxed{M_{A \to B} = B^{-1} A}, \qquad \boxed{M_{B \to A} = (M_{A \to B})^{-1} = A^{-1} B}$

:::

### Receta paso a paso

* **Formato 1 (te dan $A$ y $B$ en base canónica):**
  1. Coloca los vectores de $A$ por columnas y los de $B$ por columnas.
  2. Si piden probar que son bases, comprueba $\det A \neq 0$ y $\det B \neq 0$ (Prop. 3.2).
  3. **Atajo Gauss-Jordan (una sola reducción):** forma $(B \mid A) \longrightarrow (I_n \mid B^{-1} A) = (I_n \mid M_{A \to B})$. *(O calcula $B^{-1}$ y multiplica $B^{-1}A$.)*
  4. Calcula $M_{B \to A} = (M_{A \to B})^{-1}$.
* **Formato 2 (te dan los vectores de $B$ en función de los de $A$):**
  1. Los coeficientes de cada $\mathbf{v}_j = c_{1j}\mathbf{u}_1 + \dots + c_{nj}\mathbf{u}_n$ forman directamente la **columna $j$ de $M_{B \to A}$**.
  2. Halla $\mathbf{v}_B$ resolviendo $\mathbf{v} = \alpha\mathbf{v}_1 + \beta\mathbf{v}_2 + \gamma\mathbf{v}_3$.
  3. Multiplica $\mathbf{v}_A = M_{B \to A}\,\mathbf{v}_B$.

**Comprobación rápida (sin calculadora):**

* $M_{A \to B} \cdot M_{B \to A} = I_n$.
* Verifica una columna $j$: $\sum_i (M_{A\to B})_{ij}\,\mathbf{b}_i$ tiene que ser igual a $\mathbf{a}_j$.

***

### Ejercicios de examen resueltos (Tipo 2.2)

#### Resuelto A — Bases explícitas en canónica (Febrero 2026, Modelo A — Ej. 1)

> **Enunciado:** En $\mathbb{R}^3$, $A = \{(1,1,0), (0,1,1), (1,0,1)\}$ y $B = \{(1,0,0), (1,1,0), (1,1,1)\}$. Pruebe que son bases y halle $M_{A \to B}$ y $M_{B \to A}$.

1. **Probar que son bases (Prop. 3.2):**
   $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} \implies \det A = 1(1-0) + 1(1-0) = 2 \neq 0; \qquad B = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} \implies \det B = 1 \neq 0$
   Por ser 3 vectores L.I. en $\mathbb{R}^3$, ambas son bases.
2. **Calcular $M_{A \to B} = B^{-1} A$:**
   $B^{-1} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix} \implies M_{A \to B} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix}$
   *Comprobación col. 1:* $0\mathbf{b}_1 + 1\mathbf{b}_2 + 0\mathbf{b}_3 = (1,1,0) = \mathbf{a}_1$. Exacto.
3. **Calcular $M_{B \to A} = (M_{A \to B})^{-1}$** (por adjunta, $\det(M_{A\to B}) = 2$):
   $M_{B \to A} = \begin{pmatrix} \frac{1}{2} & 1 & \frac{1}{2} \\ -\frac{1}{2} & 0 & \frac{1}{2} \\ \frac{1}{2} & 0 & \frac{1}{2} \end{pmatrix}$

#### Resuelto B — Relación directa entre bases sin conocer $A$ en canónica (Febrero 2026, Modelo B — Ej. 1)

> **Enunciado:** En $\mathbb{R}^3$, $A = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ y $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = \{(1,1,0), (0,1,2), (2,3,1)\}$ verifican $\mathbf{v}_1 = -\mathbf{u}_2 + \mathbf{u}_3$, $\mathbf{v}_2 = \mathbf{u}_1 + \mathbf{u}_2 - \mathbf{u}_3$, $\mathbf{v}_3 = -2\mathbf{u}_1 - \mathbf{u}_2 + 2\mathbf{u}_3$. Calcule las coordenadas de $\mathbf{v} = (3, 2, 1)$ respecto de $B$ y de $A$.

1. **Coordenadas $\mathbf{v}_B = (\alpha, \beta, \gamma)^T$:**
   $\alpha(1,1,0) + \beta(0,1,2) + \gamma(2,3,1) = (3,2,1) \implies \begin{cases} \alpha + 2\gamma = 3 \\ \alpha + \beta + 3\gamma = 2 \\ 2\beta + \gamma = 1 \end{cases}$
   De la 1ª: $\alpha = 3 - 2\gamma$. Sustituyendo en la 2ª: $(3 - 2\gamma) + \beta + 3\gamma = 2 \implies \beta + \gamma = -1$.
   Restando a la 3ª ($2\beta + \gamma = 1$): $\beta = 2 \implies \gamma = -3 \implies \alpha = 3 - 2(-3) = 9$.
   Luego $\mathbf{v}_B = (9, 2, -3)^T$.
2. **Coordenadas $\mathbf{v}_A$ usando $M_{B \to A}$:**
   Las relaciones dan directamente las columnas de $M_{B \to A}$ (los $\mathbf{v}_j$ expresados en base $A$):
   $M_{B \to A} = \begin{pmatrix} 0 & 1 & -2 \\ -1 & 1 & -1 \\ 1 & -1 & 2 \end{pmatrix} \implies \mathbf{v}_A = M_{B \to A}\,\mathbf{v}_B = \begin{pmatrix} 0 & 1 & -2 \\ -1 & 1 & -1 \\ 1 & -1 & 2 \end{pmatrix}\begin{pmatrix} 9 \\ 2 \\ -3 \end{pmatrix} = \begin{pmatrix} 8 \\ -4 \\ 1 \end{pmatrix}$

***

## Tipo 2.3 — Subespacios: paramétricas, implícitas e intersección

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Calcule unas ecuaciones paramétricas e implícitas del subespacio `W`", "determine ecuaciones implícitas de `G[{v}]` en coordenadas respecto a `A`", "halle `E_1 \cap E_2`".

### Receta paso a paso

Sea $W \subset \mathbb{R}^n$ de dimensión $k = \dim W$ (o trabajando en coordenadas $(y_1, \dots, y_n)$ respecto a una base $A$):

1. **De generadores $G[S]$ a Base y Paramétricas ($k$ parámetros):**
   * Extrae un subconjunto L.I. $\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ (por Gauss o menor no nulo).
   * Paramétricas: $\mathbf{x} = \lambda_1 \mathbf{v}_1 + \dots + \lambda_k \mathbf{v}_k$.
2. **De Paramétricas/Base a Implícitas (**$n - k$ ecuaciones independientes\*\*):\*\*
   * **Método 1 (Eliminación):** despeja $\lambda_1, \dots, \lambda_k$ de $k$ ecuaciones y sustituye en las $n - k$ restantes.
   * **Método 2 (Determinantes orlados, Sección 3.5.3):** forma $(\mathbf{v}_1 \mid \dots \mid \mathbf{v}_k \mid \mathbf{x})$. Localiza un menor $k\times k$ no nulo y órlao con la columna $\mathbf{x}$ y cada una de las $n - k$ filas sobrantes; iguala cada determinante $(k+1)\times(k+1)$ a $0$.
3. **De Implícitas a Paramétricas y Base:**
   * Resuelve $C\mathbf{x} = \mathbf{0}$ por Gauss-Jordan. Si $\text{rango}(C) = r$, quedan $k = n - r$ incógnitas libres $\lambda_i$.
4. **Intersección ($E_1 \cap E_2$):**
   * Pasa ambos subespacios a **implícitas**, junta todas las ecuaciones en un mismo sistema y elimina las redundantes.

**Comprobación rápida (sin calculadora):** comprueba que **número de implícitas $= n - k$** y sustituye cada vector de la base en todas las ecuaciones implícitas (debe dar $0$).

***

### Ejercicios de examen resueltos (Tipo 2.3)

#### Resuelto A — Paramétricas e implícitas en $\mathbb{R}^4$ (Septiembre 2022, Modelo A — Ej. 2.i)

> **Enunciado:** Sea $W = G[(1, 0, 0, 1),\ (0, -1, 0, 1)] \subset \mathbb{R}^4$. Calcule ecuaciones paramétricas e implícitas.

1. Los 2 vectores no son proporcionales $\implies$ L.I. $\implies k = \dim W = 2$.
2. **Paramétricas ($2$ parámetros):**
   $x_1 = \lambda_1, \qquad x_2 = -\lambda_2, \qquad x_3 = 0, \qquad x_4 = \lambda_1 + \lambda_2$
3. **Implícitas ($4 - 2 = 2$ ecuaciones):**
   * *Por eliminación:* $\lambda_1 = x_1,\ \lambda_2 = -x_2$, sustituimos en las otras dos: $x_3 = 0$ y $x_1 - x_2 - x_4 = 0$.
   * *Por determinantes orlados (menor no nulo en filas 1 y 2):*
     $\begin{vmatrix} 1 & 0 & x_1 \\ 0 & -1 & x_2 \\ 0 & 0 & x_3 \end{vmatrix} = -x_3 = 0 \implies x_3 = 0; \qquad \begin{vmatrix} 1 & 0 & x_1 \\ 0 & -1 & x_2 \\ 1 & 1 & x_4 \end{vmatrix} = -x_4 + x_1 - x_2 = 0 \implies x_1 - x_2 - x_4 = 0$

#### Resuelto B — Subespacio en coordenadas de una base $A$ (Febrero 2025, Modelo B — Ej. 1.ii)

> **Enunciado:** Con $A = \{(0,0,1), (0,2,0), (3,0,0)\}$ y $\mathbf{v} = (2, -2, 1)$, determine unas ecuaciones implícitas de $G[\{\mathbf{v}\}]$ en términos de las coordenadas $(y_1, y_2, y_3)$ respecto de $A$.

1. **Primero, coordenadas de $\mathbf{v}$ respecto de $A$:**
   $(2, -2, 1) = y_1(0,0,1) + y_2(0,2,0) + y_3(3,0,0) = (3y_3,\ 2y_2,\ y_1) \implies \mathbf{v}_A = \left(1,\ -1,\ \frac{2}{3}\right)^T$
2. **Paramétricas en coordenadas de $A$** ($\dim = 1$, $1$ parámetro):
   $y_1 = \lambda, \qquad y_2 = -\lambda, \qquad y_3 = \frac{2}{3}\lambda$
3. **Implícitas en coordenadas de $A$** ($3 - 1 = 2$ ecuaciones): eliminamos $\lambda = y_1$:
   $y_2 = -y_1 \iff y_1 + y_2 = 0, \qquad y_3 = \frac{2}{3}y_1 \iff 2y_1 - 3y_3 = 0$
   *Comprobación:* en $\mathbf{v}_A = (1,-1,\frac{2}{3})$: $1 + (-1) = 0$ y $2(1) - 3(\frac{2}{3}) = 0$. Exacto.

#### Resuelto C — Subespacio de polinomios en coordenadas de $A$ (PEC 2022-23 — Ej. 2.ii)

> **Enunciado:** Con $q(x) = -x^2 + x$ y $A = \{a_1, a_2, a_3\} = \{-1+x^2, -5+2x, -x^2\}$ (del Tipo 2.1 Resuelto A, donde $q_A = (-\frac{5}{2}, \frac{1}{2}, -\frac{3}{2})^T$), halle paramétricas e implícitas de $V = G[\{q, a_1\}] \subset \mathcal{P}_2$ en coordenadas respecto de $A$.

1. $q_A = (-\frac{5}{2}, \frac{1}{2}, -\frac{3}{2})^T$ y $(a_1)_A = (1, 0, 0)^T$ son L.I. $\implies \dim V = 2$.
2. **Paramétricas:** $y_1 = -\frac{5}{2}\lambda_1 + \lambda_2$, $y_2 = \frac{1}{2}\lambda_1$, $y_3 = -\frac{3}{2}\lambda_1$.
3. **Implícitas ($3 - 2 = 1$ ecuación):**
   $\begin{vmatrix} y_1 & -\frac{5}{2} & 1 \\ y_2 & \frac{1}{2} & 0 \\ y_3 & -\frac{3}{2} & 0 \end{vmatrix} = -\frac{3}{2}y_2 - \frac{1}{2}y_3 = 0 \iff 3y_2 + y_3 = 0$

*(Ejemplo rápido de intersección — PED 2010: si $E_1 = \{x - y + z = 0\}$ y $E_2 = G[(0,1,0),(1,1,0)]$, la implícita de $E_2$ es $z = 0$; juntándolas, $E_1 \cap E_2 = \{x - y + z = 0,\ z = 0\} \equiv \{x - y = 0,\ z = 0\}$.)*

<div style="page-break-after: always;"></div>

# Ficha 03: Aplicaciones Lineales y Diagonalización

***

## Tipo 3.1 — Evaluación por linealidad y Matriz asociada M(F; A, B)

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule razonadamente `F(v)`", "halle la matriz asociada `M(F; A, B)`" (en $\mathbb{R}^n$, $\mathcal{P}_n$ o $\mathcal{M}_2$).

### Receta paso a paso

1. **Evaluar $F(\mathbf{v})$ por linealidad:** expresa $\mathbf{v} = \alpha_1 \mathbf{w}_1 + \dots + \alpha_n \mathbf{w}_n$ usando los vectores cuyas imágenes ya conoces, y aplica $F(\mathbf{v}) = \alpha_1 F(\mathbf{w}_1) + \dots + \alpha_n F(\mathbf{w}_n)$.
2. **Construir $M(F; A, B)$ directamente (Definición 5.1):**
   * Para cada vector $\mathbf{a}_j$ de la base de salida $A = \{\mathbf{a}_1, \dots, \mathbf{a}_n\}$: calcula $F(\mathbf{a}_j)$.
   * Halla sus coordenadas $F(\mathbf{a}_j)_B$ respecto de la base de llegada $B = \{\mathbf{b}_1, \dots, \mathbf{b}_m\}$.
   * Colócalas por **columnas**:
     $\boxed{M(F; A, B) = \big(F(\mathbf{a}_1)_B \mid \dots \mid F(\mathbf{a}_n)_B\big) \in \mathcal{M}_{m \times n}}$
3. **Ecuación fundamental:** $\boxed{F(\mathbf{v})_B = M(F; A, B)\,\mathbf{v}_A}$.

**Comprobación rápida (sin calculadora):** toma un vector $\mathbf{v}$, halla $F(\mathbf{v})_B$ por un lado multiplicando $M(F; A, B)\,\mathbf{v}_A$ y por otro evaluando $F(\mathbf{v})$ directamente y pasando a base $B$. Deben coincidir.

**Error típico a evitar:** cuando el espacio de llegada es $\mathbb{R}$ y te dan una base no canónica $B = \{c\}$ con $c \neq 1$, la coordenada de un escalar $k \in \mathbb{R}$ respecto de $B$ es **$k / c$** (NO $k$).

***

### Ejercicios de examen resueltos (Tipo 3.1)

#### Resuelto A — $F$ dada sobre base no canónica en $\mathbb{R}^2$ (Febrero 2025, Modelo B — Ej. 2)

> **Enunciado:** $F: \mathbb{R}^2 \to \mathbb{R}^2$ lineal tal que $F(1,0) = (1,3)$ y $F(1,-1) = (1,0)$. Halle $F(5,4)$ y $M(F; A, B)$ para $A = \{(1,1), (0,-2)\}$ y $B = \{(0,2), (-1,0)\}$.

1. **Imagen $F(5,4)$:** $(5,4) = \alpha(1,0) + \beta(1,-1) \implies -\beta = 4 \implies \beta = -4,\ \alpha = 9$:
   $F(5,4) = 9F(1,0) - 4F(1,-1) = 9(1,3) - 4(1,0) = (5, 27)$
2. **Matriz $M(F; A, B)$:**
   * $\mathbf{a}_1 = (1,1) = 2(1,0) - 1(1,-1) \implies F(\mathbf{a}_1) = 2(1,3) - (1,0) = (1,6) = 3(0,2) - 1(-1,0) \implies (3, -1)^T$.
   * $\mathbf{a}_2 = (0,-2) = -2(1,0) + 2(1,-1) \implies F(\mathbf{a}_2) = -2(1,3) + 2(1,0) = (0,-6) = -3(0,2) + 0(-1,0) \implies (-3, 0)^T$.
     $M(F; A, B) = \begin{pmatrix} 3 & -3 \\ -1 & 0 \end{pmatrix}$

#### Resuelto B — $F: \mathbb{R}^3 \to \mathbb{R}^2$ con comprobación sobre $\mathbf{v}_A$ (Febrero 2024, Modelo B — Ej. 2)

> **Enunciado:** $F(x,y,z) = (x+2y,\ x-y)$, $A = \{(1,1,0), (0,2,0), (0,0,-1)\}$ y $B = \{(1,-1), (1,1)\}$. Halle $F(\mathbf{v})$ para $\mathbf{v}_A = (1,2,1)^T$, calcule $M(F; A, B)$ y compruebe.

1. **Imagen de $\mathbf{v}$:** $\mathbf{v} = 1(1,1,0) + 2(0,2,0) + 1(0,0,-1) = (1, 5, -1) \implies F(\mathbf{v}) = (11, -4)$.
2. **Matriz $M(F; A, B)$:** primero $M(F; A, E_2)$ y luego multiplicamos por $M_{E_2 \to B} = B^{-1}$:
   * $F(\mathbf{a}_1) = (3,0)$, $\ F(\mathbf{a}_2) = (4,-2)$, $\ F(\mathbf{a}_3) = (0,0) \implies M(F; A, E_2) = \begin{pmatrix} 3 & 4 & 0 \\ 0 & -2 & 0 \end{pmatrix}$.
   * $B = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix} \implies B^{-1} = \frac{1}{2}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$.
     $M(F; A, B) = \frac{1}{2}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 3 & 4 & 0 \\ 0 & -2 & 0 \end{pmatrix} = \begin{pmatrix} \frac{3}{2} & 3 & 0 \\ \frac{3}{2} & 1 & 0 \end{pmatrix}$
3. **Comprobación:** $F(\mathbf{v})_B = \begin{pmatrix} \frac{3}{2} & 3 & 0 \\ \frac{3}{2} & 1 & 0 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix} = \begin{pmatrix} \frac{15}{2} \\ \frac{7}{2} \end{pmatrix}$.
   En canónica: $\frac{15}{2}(1,-1) + \frac{7}{2}(1,1) = (11, -4) = F(\mathbf{v})$. Coincide.

#### Resuelto C — $F: \mathcal{P}_2 \to \mathbb{R}$ con integral y base no canónica $B = \{5\}$ (Septiembre 2024, Modelo A — Ej. 3.i)

> **Enunciado:** $F(p) = p(1) + \int_{-1}^1 p(s)\,ds$, con bases $A = \{-1,\ x,\ -2x^2\}$ y $B = \{5\}$. Calcule $M(F; A, B)$.

Calculamos $F(\mathbf{a}_j)$ y dividimos por $b_1 = 5$ para obtener la coordenada respecto de $B$:

* $F(-1) = -1 + \int_{-1}^1 (-1)\,ds = -1 - 2 = -3 = \left(-\frac{3}{5}\right)\cdot 5 \implies -\frac{3}{5}$.
* $F(x) = 1 + \int_{-1}^1 s\,ds = 1 + 0 = 1 = \left(\frac{1}{5}\right)\cdot 5 \implies \frac{1}{5}$.
* $F(-2x^2) = -2 + \int_{-1}^1 (-2s^2)\,ds = -2 - 2\left[\frac{s^3}{3}\right]_{-1}^1 = -2 - \frac{4}{3} = -\frac{10}{3} = \left(-\frac{2}{3}\right)\cdot 5 \implies -\frac{2}{3}$.
  $M(F; A, B) = \begin{pmatrix} -\frac{3}{5} & \frac{1}{5} & -\frac{2}{3} \end{pmatrix} \in \mathcal{M}_{1 \times 3}$

***

## Tipo 3.2 — Cambio de bases en aplicaciones lineales

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Conociendo `M(F; A, B)`, calcule `M(F; A', B')`", "dada `F` en base `U`, halle `M(F; V, U)`", o "calcule `M(F; B, A)`".

### Receta paso a paso (Fórmula 5.2 / Proposición 5.1)

$\boxed{M(F; A', B') = M_{B \to B'} \; M(F; A, B) \; M_{A' \to A}}$

* **Regla de lectura (de derecha a izquierda):** $A' \xrightarrow{M_{A'\to A}} A \xrightarrow{M(F; A, B)} B \xrightarrow{M_{B\to B'}} B'$.
* **Caso frecuente con canónica ($E_n, E_m$):** $M(F; A, B) = B^{-1}\, M(F; E_n, E_m)\, A$.

***

### Ejercicios de examen resueltos (Tipo 3.2)

#### Resuelto A — Hallar $M(F; U, U)$ y $M(F; V, U)$ (Febrero 2022, Modelo A — Ej. 2.i)

> **Enunciado:** $F(\mathbf{u}_1) = -\mathbf{u}_1$, $F(\mathbf{u}_2) = \mathbf{u}_1 - \mathbf{u}_2$, $F(\mathbf{u}_3) = \mathbf{0}$, con $U = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ y $V = \{\mathbf{u}_2, \mathbf{u}_3, -\mathbf{u}_1\}$.

1. Por columnas: $M(F; U, U) = \begin{pmatrix} -1 & 1 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$.
2. $M_{V \to U} = \begin{pmatrix} 0 & 0 & -1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ y $M_{U \to U} = I_3$. Aplicando la fórmula:
   $M(F; V, U) = M(F; U, U)\, M_{V \to U} = \begin{pmatrix} -1 & 1 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 & -1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 1 \\ -1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$

#### Resuelto B — Hallar $M(F; B, A)$ dada $M(F; A, B)$ y $M_{A \to B}$ (Febrero 2024, Modelo A — Ej. 2.ii)

> **Enunciado:** $F(\mathbf{a}_1) = \mathbf{b}_1 - 2\mathbf{b}_2$, $F(\mathbf{a}_2) = \mathbf{b}_1 + \mathbf{b}_2$, con $\mathbf{a}_1 = 7\mathbf{b}_1 + \mathbf{b}_2$, $\mathbf{a}_2 = -\mathbf{b}_1 + \mathbf{b}_2$. Halle $M(F; B, A)$.

1. $M(F; A, B) = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}$ y $M_{A \to B} = \begin{pmatrix} 7 & -1 \\ 1 & 1 \end{pmatrix} \implies M_{B \to A} = (M_{A \to B})^{-1} = \frac{1}{8}\begin{pmatrix} 1 & 1 \\ -1 & 7 \end{pmatrix}$.
2. Fórmula ($A' = B,\ B' = A$):
   $M(F; B, A) = M_{B \to A}\, M(F; A, B)\, M_{B \to A} = \frac{1}{64}\begin{pmatrix} 1 & 1 \\ -1 & 7 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -1 & 7 \end{pmatrix} = \begin{pmatrix} -\frac{3}{64} & \frac{13}{64} \\ -\frac{21}{64} & \frac{27}{64} \end{pmatrix}$

***

## Tipo 3.3 — Núcleo e Imagen (dimensión, base y ecuaciones)

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Determine la dimensión, base y/o ecuaciones implícitas de `ker F` o `Im F` respecto de la base `A` (o `B`)".

### Receta paso a paso

Sea $M = M(F; A, B) \in \mathcal{M}_{m \times n}$:

1. **$\ker F$ (siempre en coordenadas de la base de salida $A$):**
   * Resuelve $M\mathbf{x}_A = \mathbf{0}$.
   * **Implícitas:** las filas independientes de $M$ (o $\text{red}(M)$) igualadas a $0$.
   * **Dimensión y base:** $\dim(\ker F) = n - \text{rango}(M)$; parametriza las variables libres.
2. **$\text{Im}\, F$ (siempre en coordenadas de la base de llegada $B$):**
   * $\dim(\text{Im}\, F) = \text{rango}(M)$ (comprueba el **Teorema de la dimensión, Teorema 6.2:** $\dim(\ker F) + \dim(\text{Im}\, F) = n$).
   * **Base de $\text{Im}\, F$:** toma las columnas de $M$ correspondientes a las columnas pivote de $\text{red}(M)$.
   * **Implícitas de $\text{Im}\, F$:** aplica el Tipo 2.3 (determinantes orlados o eliminación) sobre esa base.

***

### Ejercicios de examen resueltos (Tipo 3.3)

#### Resuelto A — $\ker F$ en distintas bases $U$ y $V$ (Febrero 2022, Modelo A — Ej. 2.ii)

> **Enunciado:** Con $M(F; U, U)$ y $M(F; V, U)$ del Tipo 3.2 Resuelto A, halle $\dim(\ker F)$, implícitas y base en $U$ y en $V$.

* **En base $U$:** $M(F; U, U)\mathbf{u} = \mathbf{0} \iff -u_1 + u_2 = 0,\ -u_2 = 0 \iff u_1 = 0,\ u_2 = 0$ (implícitas).
  Luego $\dim(\ker F) = 1$, base en $U$: $\{(0, 0, 1)\}$.
* **En base $V$:** $M(F; V, U)\mathbf{v} = \mathbf{0} \iff v_1 + v_3 = 0,\ -v_1 = 0 \iff v_1 = 0,\ v_3 = 0$ (implícitas).
  Base en $V$: $\{(0, 1, 0)\}$.

#### Resuelto B — $M(F; A, A)$ e implícitas de $\ker F$ en $\mathcal{P}_2$ (Septiembre 2025, Modelo A — Ej. 2)

> **Enunciado:** $F: \mathcal{P}_2 \to \mathcal{P}_2$, $F(p) = p(0) + 2p'(x)$, con base $A = \{1,\ -2x,\ x^2\}$. Halle $M(F; A, A)$ e implícitas de $\ker F$ respecto de $A$.

1. Imágenes en coordenadas de $A$:
   * $F(1) = 1 + 0 = 1 = 1\mathbf{a}_1 \implies (1, 0, 0)^T$.
   * $F(-2x) = 0 + 2(-2) = -4 = -4\mathbf{a}_1 \implies (-4, 0, 0)^T$.
   * $F(x^2) = 0 + 2(2x) = 4x = -2(-2x) = -2\mathbf{a}_2 \implies (0, -2, 0)^T$.
     $M(F; A, A) = \begin{pmatrix} 1 & -4 & 0 \\ 0 & 0 & -2 \\ 0 & 0 & 0 \end{pmatrix}$
2. **Implícitas de $\ker F$ en coordenadas $(\alpha, \beta, \gamma)$ respecto de $A$:**
   $M(F; A, A)\begin{pmatrix} \alpha \\ \beta \\ \gamma \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} \iff \alpha - 4\beta = 0, \quad \gamma = 0$
   *Comprobación:* si $\alpha = 4,\ \beta = 1,\ \gamma = 0$, entonces $p(x) = 4 - 2x$, y $F(p) = 4 + 2(-2) = 0$. Exacto.

#### Resuelto C — Implícitas de $\ker F$ e $\text{Im}\, F$ en $\mathcal{M}_2$ (PEC 2024-25 — Ej. 2)

> **Enunciado:** $F(X) = \frac{1}{2}(X + X^T)$, $A = \left\{\begin{pmatrix}1&0\\1&0\end{pmatrix}, \begin{pmatrix}0&0\\1&1\end{pmatrix}, \begin{pmatrix}0&1\\0&1\end{pmatrix}, \begin{pmatrix}1&0\\0&3\end{pmatrix}\right\}$. Halle $M(F;A,A)$ e implícitas de $\ker F$ e $\text{Im}\, F$ en $A$.

1. $M(F; A, A) = \begin{pmatrix} 1 & 0 & 0 & 0 \\ -\frac{1}{2} & \frac{1}{2} & \frac{1}{2} & 0 \\ \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$.
2. **$\text{Im}\, F$:** Cols. 1, 2 y 4 son L.I. (menor de las **filas 2, 3 y 4**: $\det = -\frac{1}{2} \neq 0$) y col. 2 $=$ col. 3 $\implies \dim(\text{Im}\, F) = 3$ ($1$ implícita):
   $\begin{vmatrix} 1 & 0 & 0 & x_1 \\ -\frac{1}{2} & \frac{1}{2} & 0 & x_2 \\ \frac{1}{2} & \frac{1}{2} & 0 & x_3 \\ 0 & 0 & 1 & x_4 \end{vmatrix} = 0 \iff x_1 + x_2 - x_3 = 0$
3. **$\ker F$:** $\dim(\ker F) = 4 - 3 = 1$ ($3$ implícitas): $x_1 = 0,\ x_2 + x_3 = 0,\ x_4 = 0$.

***

## Tipo 3.4 — Diagonalización de matrices y potencias

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Determine los valores propios y subespacios asociados", "estudie si es diagonalizable y halle `D` y `B` (o la base `A`)", "calcule `C^k`".

### Receta paso a paso

1. **Polinomio característico:** $p(\lambda) = |C - \lambda I| = 0 \implies$ autovalores $\lambda_i$ y multiplicidad algebraica $m_i$.
   * *Truco sin calculadora ($3\times 3$):* busca primero una fila/columna con ceros para desarrollar directamente (sin multiplicar un cúbico entero). Si aparece un cúbico, prueba con Ruffini los divisores del término independiente.
   * *Comprobación inmediata:* $\sum \lambda_i = \text{traza}(C)$ y $\prod \lambda_i = \det(C)$ (contando multiplicidades).
2. **Criterio rápido:**
   * Si hay $n$ autovalores reales **distintos**: **es diagonalizable** directamente (Proposición 7.3).
   * Si alguna raíz es compleja no real: **NO** es diagonalizable en $\mathbb{R}$.
3. **Si hay raíces repetidas ($m_i > 1$):** halla el subespacio propio $\mathbb{E}_i = \ker(C - \lambda_i I)$ y su dimensión (multiplicidad geométrica):
   $d_i = \dim \mathbb{E}_i = n - \text{rango}(C - \lambda_i I)$
   * **Es diagonalizable $\iff \dim \mathbb{E}_i = m_i$ para todo $\lambda_i$** (Teorema 7.1).
   * Si en algún $\lambda_i$ ocurre $\dim \mathbb{E}_i < m_i \implies$ **NO es diagonalizable**.
4. **Construir $D$ y $B$:** pon las bases de $\mathbb{E}_i$ como **columnas de $B$** y sus respectivos $\lambda_i$ en la diagonal de $D$ en el **mismo orden**. Cumple $\boxed{C = B D B^{-1}} \iff D = B^{-1} C B$.
5. **Potencias:** $\boxed{C^k = B D^k B^{-1}}$ (donde $D^k$ eleva cada elemento de la diagonal a $k$).

**Comprobación rápida (sin calculadora):** para cada autovector $\mathbf{v}_j$ que calcules, multiplica $C \mathbf{v}_j$: tiene que salir exactamente $\lambda_j \mathbf{v}_j$. Tarda 5 segundos y detecta cualquier fallo de signo.

***

### Ejercicios de examen resueltos (Tipo 3.4)

#### Resuelto A — Matriz $3\times 3$ con autovalor doble diagonalizable (Febrero 2026, Modelo B — Ej. 2)

> **Enunciado:** Dada $A = \begin{pmatrix} 4 & -6 & -2 \\ 0 & 7 & 1 \\ 0 & 3 & 5 \end{pmatrix}$, halle autovalores, subespacios propios, y si es diagonalizable dé $D$ y la base de autovectores.

1. **Polinomio característico** (desarrollando por la **1ª columna**, dos ceros):
   $p(\lambda) = |A - \lambda I| = (4 - \lambda)\begin{vmatrix} 7-\lambda & 1 \\ 3 & 5-\lambda \end{vmatrix} = (4-\lambda)(\lambda^2 - 12\lambda + 32) = (4-\lambda)(\lambda-4)(\lambda-8)$
   Autovalores: $\lambda_1 = 4\ (m_1 = 2)$ y $\lambda_2 = 8\ (m_2 = 1)$. *(Check: $4+4+8 = 16 = \text{tr}(A)$.)*
2. **Subespacio $\mathbb{E}_1 = \ker(A - 4I)$:**
   $A - 4I = \begin{pmatrix} 0 & -6 & -2 \\ 0 & 3 & 1 \\ 0 & 3 & 1 \end{pmatrix} \implies \text{rango} = 1 \implies \dim \mathbb{E}_1 = 3 - 1 = 2 = m_1$
   Ecuación única: $3y + z = 0 \implies z = -3y$ ($x, y$ libres).
   $(x, y, -3y) = x(1, 0, 0) + y(0, 1, -3) \implies \text{Base}(\mathbb{E}_1) = \{(1, 0, 0),\ (0, 1, -3)\}$
3. **Subespacio $\mathbb{E}_2 = \ker(A - 8I)$:**
   $A - 8I = \begin{pmatrix} -4 & -6 & -2 \\ 0 & -1 & 1 \\ 0 & 3 & -3 \end{pmatrix} \implies \begin{cases} -y + z = 0 \implies z = y \\ -4x - 6y - 2y = 0 \implies x = -2y \end{cases}$
   $\text{Base}(\mathbb{E}_2) = \{(-2, 1, 1)\}$ ($\dim \mathbb{E}_2 = 1 = m_2$).
4. **Conclusión (Teorema 7.1):** **Sí es diagonalizable**, con:
   $\text{Base} = \{(1, 0, 0),\ (0, 1, -3),\ (-2, 1, 1)\}, \qquad D = \begin{pmatrix} 4 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 8 \end{pmatrix}$

#### Resuelto B — Matriz $2\times 2$ diagonalizable y potencia $C^7$ (Septiembre 2026, Modelo A — Ej. 2)

> **Enunciado:** Dada $C = \begin{pmatrix} -1 & -2 \\ 3 & 4 \end{pmatrix}$, halle $D$ y $B$ tal que $C = BDB^{-1}$, y calcule $C^7$.

1. $p(\lambda) = (-1-\lambda)(4-\lambda) + 6 = \lambda^2 - 3\lambda + 2 = (\lambda-2)(\lambda-1) = 0 \implies \lambda_1 = 2,\ \lambda_2 = 1$ (distintos $\implies$ diagonalizable, Prop. 7.3).
2. **Autovectores:**
   * $\lambda_1 = 2$: $(C-2I)\mathbf{x}=\mathbf{0} \implies -3x-2y=0 \implies \mathbf{v}_1 = (-2, 3)^T$.
   * $\lambda_2 = 1$: $(C-I)\mathbf{x}=\mathbf{0} \implies -2x-2y=0 \implies \mathbf{v}_2 = (-1, 1)^T$.
3. $D = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} -2 & -1 \\ 3 & 1 \end{pmatrix}$, $B^{-1} = \begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix}$ ($\det B = 1$).
4. **Potencia $C^7$:**
   $C^7 = B D^7 B^{-1} = \begin{pmatrix} -2 & -1 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 128 & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix} = \begin{pmatrix} -256 & -1 \\ 384 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix} = \begin{pmatrix} -253 & -254 \\ 381 & 382 \end{pmatrix}$

#### Resuelto C — Matriz $4\times 4$ con autovalor triple diagonalizable (Febrero 2023, Modelo A — Ej. 2)

> **Enunciado:** Estudie si $B = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ -1 & 1 & 1 & -1 \\ -1 & 1 & 0 & 0 \end{pmatrix}$ es diagonalizable; halle $D$ y base de autovectores.

1. $p(\lambda) = (1-\lambda)^3(-\lambda) = 0 \implies \lambda_1 = 1\ (m_1=3),\ \lambda_2 = 0\ (m_2=1)$.
2. $\lambda_1 = 1$: $B - I$ tiene rango $1$ (ecuación $-x + y - t = 0 \implies y = x + t$) $\implies \dim \mathbb{E}_1 = 4 - 1 = 3 = m_1$.
   Base: $\{(1,1,0,0),\ (0,1,0,1),\ (0,0,1,0)\}$.
3. $\lambda_2 = 0$: $B$ tiene rango $3$ ($x=0,\ y=0,\ z-t=0$) $\implies \dim \mathbb{E}_2 = 1 = m_2$. Base: $\{(0,0,1,1)\}$.
4. **Conclusión:** **Sí es diagonalizable**, con $D = \text{diag}(1, 1, 1, 0)$ y la unión de ambas bases.

#### Resuelto D — Ejemplo modelo de matriz NO diagonalizable

> **Caso típico:** $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$.

* $p(\lambda) = (1-\lambda)^2(2-\lambda) = 0 \implies \lambda_1 = 1\ (m_1=2),\ \lambda_2 = 2\ (m_2=1)$.
* $A - I = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ tiene **rango $2$**, luego $\dim \mathbb{E}_1 = 3 - 2 = 1 < 2 = m_1$.
* **Conclusión:** **$A$ no es diagonalizable**.

<div style="page-break-after: always;"></div>

# Ficha 04: Cálculo 1D — Extremos, Inversa, Taylor, Límites y Numérico

***

## Tipo 4.1 — Diferenciabilidad, monotonía, extremos y Weierstrass

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Estudie la diferenciabilidad de `f` y calcule `f'`", "pruebe la existencia de mínimos/máximos absolutos", "determine los subintervalos de crecimiento/decrecimiento, puntos críticos y extremos locales/globales".

### Receta paso a paso

1. **Diferenciabilidad en valor absoluto / a trozos (Proposición 10.5):**
   * Deshaz el valor absoluto por ramas separando en los puntos donde se anula lo de dentro.
   * En cada punto de cambio de rama $x_0$: comprueba **continuidad** y compara $f'(x_0^-)$ con $f'(x_0^+)$. Solo es derivable si ambas existen finitas y **coinciden**.
2. **Existencia de extremos globales (Teorema de Weierstrass, Teorema 9.6):**
   * Comprueba que $f$ es **continua** en un intervalo cerrado y acotado $[a, b]$ (compacto) $\implies$ alcanza máximo y mínimo absolutos en $[a, b]$.
3. **Monotonía y extremos en $[a, b]$:**
   * Halla todos los **candidatos**: $\{f'(x) = 0\} \cup \{\text{puntos no derivables}\} \cup \{a, b\}$.
   * Estudia el signo de $f'$ en cada subintervalo ($>0$ creciente, $<0$ decreciente).
   * **Clasificación de un crítico $c$ con $f'(c) = 0$:**
     * $f''(c) > 0 \implies$ **mínimo local**; $f''(c) < 0 \implies$ **máximo local**.
     * **Si $f''(c) = 0$ (Teorema 10.12):** calcula derivadas sucesivas hasta la primera $f^{(n)}(c) \neq 0$: si $n$ es **impar** $\implies$ punto de inflexión (ni máximo ni mínimo); si $n$ es **par** $\implies$ extremo ($>0$ mínimo, $<0$ máximo). *(O mira directamente si $f'$ cambia de signo alrededor de $c$.)*
   * **Extremos globales:** evalúa $f$ en **todos** los candidatos y compara (el mayor es el máximo global, el menor el mínimo global).
4. **Concavidad / Convexidad:** En un intervalo, $f''(x) \ge 0 \implies$ **convexa** ($\cup$); $f''(x) \le 0 \implies$ **cóncava** ($\cap$). Cambio de signo de $f''$ (con $f$ continua) $\implies$ punto de inflexión.

**Error típico a evitar:** olvidar evaluar los **extremos del intervalo $[a, b]$** al buscar extremos globales, o concluir que un punto con $f'(c) = f''(c) = 0$ es extremo sin revisar el cambio de signo de $f'$ ni las derivadas superiores.

***

### Ejercicios de examen resueltos (Tipo 4.1)

#### Resuelto A — Diferenciabilidad con valor absoluto (Febrero 2025, Modelo B — Ej. 3.i.a)

> **Enunciado:** Estudie la diferenciabilidad de $f(x) = x\left|x - \frac{1}{2}\right|$ en $\mathbb{R}$ y calcule $f'(x)$.

1. Deshacemos el valor absoluto en $x = \frac{1}{2}$:
   $f(x) = \begin{cases} x^2 - \frac{1}{2}x & \text{si } x \ge \frac{1}{2}, \\ -x^2 + \frac{1}{2}x & \text{si } x < \frac{1}{2}. \end{cases}$
2. Para $x \neq \frac{1}{2}$ es derivable (polinomios): $f'(x) = 2x - \frac{1}{2}$ si $x > \frac{1}{2}$, y $f'(x) = -2x + \frac{1}{2}$ si $x < \frac{1}{2}$.
3. En $x = \frac{1}{2}$: es continua ($f(\frac{1}{2}) = 0$), pero las derivadas laterales difieren:
   $f'\!\left(\frac{1}{2}^+\right) = 2\cdot\frac{1}{2} - \frac{1}{2} = \frac{1}{2}, \qquad f'\!\left(\frac{1}{2}^-\right) = -2\cdot\frac{1}{2} + \frac{1}{2} = -\frac{1}{2}$
   Por tanto, **$f$ es derivable en $\mathbb{R} \setminus \left\{\frac{1}{2}\right\}$** y **no** en $x = \frac{1}{2}$.

#### Resuelto B — Extremos locales y globales en intervalo cerrado (Febrero 2026, Modelo A — Ej. 3.i)

> **Enunciado:** Calcule los extremos locales y globales de $f(x) = x + \frac{1}{x}$ en $\left[\frac{1}{2}, 10\right]$.

1. $f'(x) = 1 - \frac{1}{x^2} = 0 \implies x = \pm 1$. Dentro de $\left[\frac{1}{2}, 10\right]$ solo está $x = 1$.
2. Signo de $f'$: negativa en $[\frac{1}{2}, 1)$ (decrece) y positiva en $(1, 10]$ (crece).
3. Evaluamos candidatos: $f(\frac{1}{2}) = 2.5$, $\ f(1) = 2$, $\ f(10) = 10.1$.
   * **Mínimo local y global:** $x = 1$ ($f(1) = 2$).
   * **Máximos locales (en los bordes):** $x = \frac{1}{2}$ y $x = 10$; **máximo global:** $x = 10$ ($f(10) = 10.1$).

#### Resuelto C — Weierstrass y mínimos absolutos (Febrero 2025, Modelo A — Ej. 3.i)

> **Enunciado:** Dada $f(x) = \cos(2x) - 2\sin(x)$ en $[-\pi, \pi]$, pruebe que existen mínimos absolutos y calcúlelos.

1. **Existencia:** $f$ es continua sobre el compacto $[-\pi, \pi]$; por el **Teorema de Weierstrass (Teorema 9.6)**, alcanza máximo y mínimo absolutos.
2. **Puntos críticos ($f'(x) = 0$):** usando $\sin(2x) = 2\sin x \cos x$:
   $f'(x) = -2\sin(2x) - 2\cos(x) = -2\cos(x)\,(2\sin x + 1) = 0$
   * $\cos x = 0 \implies x = -\frac{\pi}{2},\ \frac{\pi}{2}$.
   * $\sin x = -\frac{1}{2} \implies x = -\frac{\pi}{6},\ -\frac{5\pi}{6}$.
3. **Evaluación en críticos y extremos:**
   * $f(-\pi) = 1$, $\quad f(\pi) = 1$, $\quad f(-\pi/2) = -1 + 2 = 1$, $\quad f(\pi/2) = -1 - 2 = \mathbf{-3}$.
   * $f(-\pi/6) = \frac{1}{2} + 1 = \frac{3}{2}$, $\quad f(-5\pi/6) = \frac{1}{2} + 1 = \frac{3}{2}$.
     **Conclusión:** El mínimo absoluto es $-3$ y se alcanza en $x = \dfrac{\pi}{2}$.

#### Resuelto D — Taylor orden 2 + críticos con $f''(c) = 0$ y extremos globales (Septiembre 2024, Modelo A — Ej. 2)

> **Enunciado:** Dada $f(x) = \sin^3(3x)$: (i) calcule su polinomio de Taylor de orden 2 en $x = \frac{\pi}{2}$; (ii) clasifique sus puntos críticos y extremos globales en $[0, \pi]$.

1. **Derivadas y Taylor en $x = \frac{\pi}{2}$:** ($\sin\frac{3\pi}{2} = -1,\ \cos\frac{3\pi}{2} = 0$)
   * $f(x) = \sin^3(3x) \implies f\!\left(\frac{\pi}{2}\right) = (-1)^3 = -1$.
   * $f'(x) = 9\sin^2(3x)\cos(3x) \implies f'\!\left(\frac{\pi}{2}\right) = 0$.
   * $f''(x) = 54\sin(3x)\cos^2(3x) - 27\sin^3(3x) \implies f''\!\left(\frac{\pi}{2}\right) = 0 - 27(-1)^3 = 27$.
     $p_2(x) = -1 + \frac{27}{2}\left(x - \frac{\pi}{2}\right)^2$
2. **Puntos críticos en $[0, \pi]$** ($3x \in [0, 3\pi]$): $f'(x) = 0 \iff \sin(3x) = 0$ o $\cos(3x) = 0$:
   * $\cos(3x) = 0 \implies x = \frac{\pi}{6},\ \frac{\pi}{2},\ \frac{5\pi}{6}$:
     * $x = \frac{\pi}{6},\ \frac{5\pi}{6}$: $\sin(3x) = 1 \implies f'' = -27 < 0$ (**máximos locales y globales**, $f = 1$).
     * $x = \frac{\pi}{2}$: $\sin(3x) = -1 \implies f'' = 27 > 0$ (**mínimo local y global**, $f = -1$).
   * $\sin(3x) = 0 \implies x = 0,\ \frac{\pi}{3},\ \frac{2\pi}{3},\ \pi$ (todos con $f = 0$):
     * En $x = \frac{\pi}{3},\ \frac{2\pi}{3}$: como $\sin^2(3x) \ge 0$, $f'$ **no cambia de signo** al cruzarlos (mismo signo que $\cos(3x)$: negativo en $\frac{\pi}{3}$ y positivo en $\frac{2\pi}{3}$), luego son **puntos de inflexión** (ni máx. ni mín.; por Teorema 10.12, $f'' = 0$ y $f''' \neq 0$).
     * En los bordes: $x = 0$ ($f'$ positiva a la derecha $\implies$ mínimo local de valor $0$), $x = \pi$ ($f'$ negativa a la izquierda $\implies$ mínimo local de valor $0$). *(Ninguno es global porque el mínimo global vale $-1$.)*

***

## Tipo 4.2 — Función inversa, dominio y derivada

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Determine la función inversa `f^{-1}` (y su dominio)", "estudie la diferenciabilidad de `f^{-1}` en `x = ...` y calcule su derivada `(f^{-1})'(y_0)`".

### Receta paso a paso

1. **Existencia de inversa:** $f$ tiene inversa en un intervalo si es inyectiva (basta probar que es **estrictamente monótona**: $f'(x) > 0$ o $f'(x) < 0$).
2. **Dominio de $f^{-1}$:** $\boxed{\text{Dom}(f^{-1}) = \text{Im}(f)}$.
3. **Cálculo explícito de $f^{-1}$:** plantea $y = f(x)$ y despeja $x$ en función de $y$. *(Si te piden $f^{-1}(x)$, al final intercambia $x \leftrightarrow y$.)*
4. **Derivada $(f^{-1})'(y_0)$ — dos vías:**
   * **Vía 1 (directa):** deriva la expresión obtenida de $f^{-1}(y)$ y evalúa en $y_0$.
   * **Vía 2 (por fórmula):** $\boxed{(f^{-1})'(y_0) = \frac{1}{f'(x_0)}}$ donde $f(x_0) = y_0$ (si $f'(x_0) \neq 0$).

**Comprobación rápida (sin calculadora):** calcula $(f^{-1})'(y_0)$ por la **Vía 2** para comprobar la derivada obtenida por la **Vía 1**.

***

### Ejercicios de examen resueltos (Tipo 4.2)

#### Resuelto A — Inversa racional y derivada (Septiembre 2026, Modelo A — Ej. 3.i)

> **Enunciado:** $f(x) = \dfrac{2x - 1}{x + 3}$. Determine $f^{-1}(y)$ y $(f^{-1})'(1)$.

1. Despejamos $x$ de $y = \frac{2x-1}{x+3}$:
   $y(x + 3) = 2x - 1 \iff x(y - 2) = -1 - 3y \iff x = \frac{-1 - 3y}{y - 2} = \frac{3y + 1}{2 - y}$
   Luego $f^{-1}(y) = \dfrac{-1 - 3y}{y - 2}$ (con $\text{Dom}(f^{-1}) = \mathbb{R} \setminus \{2\}$).
2. Derivamos y evaluamos en $y = 1$:
   $(f^{-1})'(y) = \frac{-3(y - 2) - 1(-1 - 3y)}{(y - 2)^2} = \frac{7}{(y - 2)^2} \implies (f^{-1})'(1) = \frac{7}{(1 - 2)^2} = 7$
   *Comprobación (Vía 2):* $f^{-1}(1) = \frac{-4}{-1} = 4$; $f'(x) = \frac{2(x+3)-(2x-1)}{(x+3)^2} = \frac{7}{(x+3)^2} \implies f'(4) = \frac{7}{49} = \frac{1}{7} \implies (f^{-1})'(1) = \frac{1}{1/7} = 7$. Exacto.

#### Resuelto B — Inversa con raíz cuadrada, dominio y diferenciabilidad (Febrero 2026, Modelo B — Ej. 3.i)

> **Enunciado:** $f(x) = \sqrt{x - 2} + 1$ ($x \ge 2$). Halle $f^{-1}(x)$, su dominio, y estudie la diferenciabilidad de $f^{-1}$ en $x = 3$.

1. Como $x \ge 2 \implies \sqrt{x-2} \ge 0 \implies f(x) \ge 1$. Luego $\text{Dom}(f^{-1}) = \text{Im}(f) = [1, +\infty)$.
2. $y = \sqrt{x-2} + 1 \iff y - 1 = \sqrt{x-2} \iff x = (y-1)^2 + 2$. Intercambiando variables:
   $f^{-1}(x) = (x - 1)^2 + 2, \qquad x \in [1, +\infty)$
3. En $x = 3 \in (1, +\infty)$ es un polinomio, luego es diferenciable y $(f^{-1})'(3) = \left.2(x - 1)\right|_{x=3} = 4$.

#### Resuelto C — Inversa logarítmica justificando inyectividad (PEC 2024-25 — Ej. 3.ii)

> **Enunciado:** $g(x) = \ln(1+x) - \ln(1-x)$ en $(-1, 1)$. Estudie si existe $g^{-1}$ y calcúlela.

1. $g'(x) = \frac{1}{1+x} + \frac{1}{1-x} = \frac{2}{1-x^2} > 0\ \forall x \in (-1,1)$: estrictamente creciente $\implies$ inyectiva $\implies$ **existe $g^{-1}$**.
2. $y = \ln\left(\frac{1+x}{1-x}\right) \iff e^y = \frac{1+x}{1-x} \iff x(1 + e^y) = e^y - 1 \implies g^{-1}(x) = \dfrac{e^x - 1}{e^x + 1}$ ($\forall x \in \mathbb{R}$).

***

## Tipo 4.3 — Polinomio de Taylor 1D y Cota de Error (Lagrange)

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule el polinomio de Taylor de orden `n` en el punto `x = a`", "reescriba el polinomio en potencias de `(x - a)`", "acote el error `|f(x) - p_n(x)|`".

### Receta paso a paso

1. **Fórmula** *(para $f$ derivable $n$ veces en $a$)*:
   $\boxed{p_n(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}\,(x - a)^k = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n}$
2. **Reescribir un polinomio en potencias de $(x - a)$:** coincide exactamente con su Taylor de grado $n$ en $a$: $a_k = \frac{p^{(k)}(a)}{k!}$.
3. **Acotar el error en $[c, d]$ (Resto de Lagrange):** si $f \in C^n([c, d])$, derivable $n+1$ veces en $(c, d)$ y $a \in [c, d]$, existe $\xi$ entre $a$ y $x$ tal que:
   $|f(x) - p_n(x)| = \frac{|f^{(n+1)}(\xi)|}{(n+1)!}\,|x - a|^{n+1} \le \frac{\max_{t\in[c,d]} |f^{(n+1)}(t)|}{(n+1)!}\cdot \left(\max_{x\in[c,d]} |x - a|\right)^{n+1}$

**Error típico a evitar:** olvidar dividir por $k!$ (especialmente $2! = 2$ y $3! = 6$), o en la derivada segunda no simplificar/evaluar **antes** de expandir si solo te piden el valor en $a$.

***

### Ejercicios de examen resueltos (Tipo 4.3)

#### Resuelto A — Taylor de orden 2 en $x = 0$ (Febrero 2024, Modelo A — Ej. 3.i, enunciado corregido)

> **Enunciado:** Dada $f(x) = e^{x\cos x}$, calcule su polinomio de Taylor de orden 2 en $x = 0$.

1. $f(0) = e^0 = 1$.
2. $f'(x) = (x\cos x)'\, e^{x\cos x} = (\cos x - x\sin x)\, e^{x\cos x} \implies f'(0) = (1 - 0)\cdot 1 = 1$.
3. $f''(x) = (-2\sin x - x\cos x)\, e^{x\cos x} + (\cos x - x\sin x)^2 e^{x\cos x} \implies f''(0) = 0 + 1^2\cdot 1 = 1$.
4. **Polinomio:**
   $p_2(x) = 1 + x + \frac{1}{2}x^2$

#### Resuelto B — Reescribir polinomio en potencias de $(x - 2)$ (PEC 2021-22 — Ej. 3.i)

> **Enunciado:** Halle $a, b, c, d$ tales que $p(x) = x^3 - 2x^2 + x - 3 = a + b(x-2) + c(x-2)^2 + d(x-2)^3$.

$a = p(2) = -1, \quad b = p'(2) = (3x^2 - 4x + 1)|_{x=2} = 5, \quad c = \frac{p''(2)}{2!} = \frac{8}{2} = 4, \quad d = \frac{p'''(2)}{3!} = \frac{6}{6} = 1$
Luego $p(x) = -1 + 5(x-2) + 4(x-2)^2 + (x-2)^3$.

#### Resuelto C — Taylor y cota de error de Lagrange (Febrero 2019, 1ª sem — Problema b)

> **Enunciado:** Para $f(x) = (x+1)e^{x^2}$, halle $p_2(x)$ en $x = 0$ y una cota superior de $\max_{x\in[-1,1]} |f(x) - p_2(x)|$.

1. $f(0) = 1$; $f'(x) = e^{x^2}(2x^2+2x+1) \implies f'(0) = 1$; $f''(x) = e^{x^2}(4x^3+4x^2+6x+2) \implies f''(0) = 2$.
   $p_2(x) = 1 + x + x^2$
2. $f'''(x) = 2e^{x^2}(4x^4 + 4x^3 + 12x^2 + 6x + 3)$. En $[-1, 1]$: $|x| \le 1$ y $e^{x^2} \le e$, luego:
   $\max_{x\in[-1,1]} |f'''(x)| \le 2e(4 + 4 + 12 + 6 + 3) = 58e \implies \max_{x\in[-1,1]} |f(x) - p_2(x)| \le \frac{58e}{3!}\cdot 1^3 = \frac{29}{3}e$

***

## Tipo 4.4 — Límites (L'Hôpital), Continuidad, Asíntotas y Bolzano

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Calcule el límite", "estudie la continuidad / discontinuidades", "halle las asíntotas", "determine el número de raíces reales de `f(x) = 0`".

### Receta paso a paso

1. **Regla de L'Hôpital:** exige $f, g$ derivables y $g'(x) \neq 0$ en un entorno reducido de $a$, e indeterminación $\frac{0}{0}$ o $\frac{\infty}{\infty}$. Deriva numerador y denominador **por separado**. *(Si $\lim f'/g'$ no existe porque oscila, la regla **no decide**: el límite original puede existir igualmente.)*
   * Si es $0 \cdot \infty$: pasa uno al denominador ($\frac{f}{1/g}$).
   * Si es $1^\infty, 0^0, \infty^0$: $L = \exp(\lim g\ln f)$ (o $\exp(\lim g(f-1))$ si es $1^\infty$).
2. **Continuidad en $x = a$:** $\lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = f(a)$.
   * $\lim = L \neq f(a)$: evitable. Laterales finitos distintos: salto finito. Alguno $\pm\infty$: salto infinito.
3. **Asíntotas:** Vertical $x=a$ (límite lateral $\pm\infty$); Horizontal $y=L$ ($\lim_{x\to\pm\infty} f(x)=L$); Oblicua $y=mx+n$ ($m=\lim\frac{f(x)}{x}\neq 0$ finito, $n=\lim(f(x)-mx)$ finito).
4. **Teorema de Bolzano (raíces):** $f$ continua en $[a, b]$ y $f(a)f(b) < 0 \implies \exists c \in (a, b) : f(c) = 0$. Para contar el número exacto de raíces, estudia el signo de $f'$ (monotonía entre extremos locales; por Rolle, entre dos raíces de $f$ hay al menos una de $f'$).

***

### Ejercicios de examen resueltos (Tipo 4.4)

#### Resuelto A — L'Hôpital en $\frac{\infty}{\infty}$ y en $0\cdot(-\infty)$ (Feb 2022 B Ej. 3.i y Feb 2018)

1. **$\lim_{x\to\infty} \dfrac{x^2}{e^x \ln x}$ (Febrero 2022, Modelo B — Ej. 3.i):**
   Es $\frac{\infty}{\infty}$. Aplicando L'Hôpital:
   $\lim_{x\to\infty} \frac{2x}{e^x\ln x + \frac{e^x}{x}} = \lim_{x\to\infty} \frac{2x^2}{e^x(x\ln x + 1)} \xrightarrow{\text{L'Hôpital}} \lim_{x\to\infty} \frac{4x}{e^x(x\ln x + \ln x + 2)} \xrightarrow{\text{L'Hôpital}} 0$
2. **$\lim_{x\to 0} x^2 \ln(x^2)$ (Febrero 2018, 2ª sem):**
   $\lim_{x\to 0} \frac{\ln(x^2)}{x^{-2}} \xrightarrow{\text{L'Hôpital}} \lim_{x\to 0} \frac{2/x}{-2/x^3} = \lim_{x\to 0} (-x^2) = 0$

#### Resuelto B — Límite en el exponente (Febrero 2011, Modelo A — Ej. 6)

$\lim_{x\to 0} \frac{1 + x - e^x}{x^2} \xrightarrow{\text{L'Hôpital}} \lim_{x\to 0} \frac{1 - e^x}{2x} \xrightarrow{\text{L'Hôpital}} \lim_{x\to 0} \frac{-e^x}{2} = -\frac{1}{2} \implies \lim_{x\to 0} \exp\!\left(\frac{1+x-e^x}{x^2}\right) = e^{-1/2} = \frac{1}{\sqrt{e}}$

#### Resuelto C — Contar raíces reales por Bolzano + monotonía (Febrero 2011, Modelo A — Ej. 7)

> **Enunciado:** Determine el número de raíces reales de $f(x) = x^3 - x + 1 = 0$.

1. $f$ es continua en $\mathbb{R}$, $f(-2) = -5 < 0$ y $f(0) = 1 > 0 \implies$ por Bolzano, hay **al menos $1$ raíz** en $(-2, 0)$.
2. $f'(x) = 3x^2 - 1 = 0 \implies x = \pm \frac{1}{\sqrt{3}}$:
   * $f(-1/\sqrt{3}) = 1 + \frac{2}{3\sqrt{3}} > 0$ (máximo local).
   * $f(1/\sqrt{3}) = 1 - \frac{2}{3\sqrt{3}} > 0$ (mínimo local, ya que $\frac{2}{3\sqrt{3}} < 1$).
3. En $(-\infty, -\frac{1}{\sqrt{3}})$ se cumple $f'(x) > 0$ ($f$ estrictamente creciente), lo que garantiza la **unicidad** de la raíz en ese intervalo; y en $[-\frac{1}{\sqrt{3}}, +\infty)$ el mínimo es $f(1/\sqrt{3}) > 0$, así que no corta más el eje $X$. Tiene **exactamente $1$ raíz real**.

***

## Tipo 4.5 — Supremo, ínfimo, sucesiones e Inducción

*Frecuencia en examen: Ocasional*

1. **Supremo / ínfimo / máx / mín:** resuelve la inecuación como unión de intervalos. $\inf A$ (extremo izq.) es $\min A$ **solo si** $\inf A \in A$; análogo para $\sup A$ y $\max A$.
   * *Ejemplo (PED 2010):* $A = \{x : 1 < x^2 \le 2\} = [-\sqrt{2}, -1) \cup (1, \sqrt{2}] \implies \inf A = \min A = -\sqrt{2}$, $\sup A = \max A = \sqrt{2}$.
2. **Sucesión $1^\infty$:** $\lim_{n\to\infty} a_n^{b_n} = \exp\!\big(\lim_{n\to\infty} b_n(a_n - 1)\big)$.
   * *Ejemplo (Febrero 2019, 2ª sem):* $\lim \left(\frac{1+2n}{2n-1}\right)^{(n-2)/3} = \exp\!\left(\lim \frac{n-2}{3}\cdot\frac{2}{2n-1}\right) = e^{1/3}$.
3. **Inducción ($P(n)\ \forall n \ge n_0$):** (1) comprobar base $P(n_0)$; (2) suponer $P(k)$; (3) demostrar $P(k+1)$ sustituyendo la hipótesis.
   * *Ejemplo:* $\sum_{i=1}^n i = \frac{n(n+1)}{2}$. Base $n=1$: $1 = \frac{1\cdot 2}{2}$. Paso: $\sum_{i=1}^{k+1} i = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2}$. **Cierto $\forall n \ge 1$.**
4. **Continuidad a trozos con parámetro:** $f(x) = \begin{cases} x^2 + a & x \le 1 \\ 3x - 1 & x > 1 \end{cases}$ es continua en $x=1 \iff f(1^-) = f(1^+) \iff 1 + a = 2 \iff \mathbf{a = 1}$.

***

## Tipo 4.6 — Métodos Numéricos (Bisección, Newton y Diferencias Finitas)

*Frecuencia en examen: Ocasional*

:::note[Exámenes sin calculadora (2024–2026)]
Desde Febrero 2024 no se permite calculadora, por lo que no suelen pedirse iteraciones decimales largas. Conserva las fórmulas por si preguntan la expresión teórica o una iteración sencilla.
:::

* **Bisección** en $[a_0, b_0]$ con $f(a_0)f(b_0) < 0$: $c_k = \frac{a_k+b_k}{2}$; conserva el subintervalo con cambio de signo. Cota de error: $|c_n - r| \le \frac{b_0 - a_0}{2^{n+1}}$.
* **Newton-Raphson:** $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.
* **Diferencias finitas (paso $h > 0$):**
  * Progresiva: $f'(x) \approx \frac{f(x+h)-f(x)}{h}$. Regresiva: $f'(x) \approx \frac{f(x)-f(x-h)}{h}$.
  * Centrada (1ª deriv.): $f'(x) \approx \frac{f(x+h)-f(x-h)}{2h}$. Centrada (2ª deriv.): $f''(x) \approx \frac{f(x+h)-2f(x)+f(x-h)}{h^2}$.
* *Ejemplo rápido ($f(x) = x^3 - x - 1$, $[1, 2]$):* $c_0 = 1.5$ ($f(1.5) = 0.875 > 0 \implies [1, 1.5]$), $c_1 = 1.25$. Con Newton desde $x_0 = 1.5$: $x_1 = 1.5 - \frac{0.875}{5.75} = \frac{31}{23} \approx 1.3478$.

<div style="page-break-after: always;"></div>

# Ficha 05: Varias Variables, Regla de la Cadena, Taylor y Extremos

***

## Tipo 5.1 — Derivadas parciales, orden superior, direccional y plano tangente

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule la derivada direccional / según el vector `v`", "calcule el plano tangente", "calcule la derivada parcial `D_{12121} F`", "encuentre las direcciones con `D_v f = 1`".

### Receta paso a paso

1. **Derivada parcial por definición en un punto problema $(0,0)$:**
   $D_1 f(0,0) = \lim_{t\to 0}\frac{f(t,0)-f(0,0)}{t}, \qquad D_2 f(0,0) = \lim_{t\to 0}\frac{f(0,t)-f(0,0)}{t}$
2. **Atajo clave de examen (norma euclídea):**
   $\boxed{\nabla\!\left(\sqrt{x^2 + y^2}\right) = \left(\frac{x}{\sqrt{x^2+y^2}},\ \frac{y}{\sqrt{x^2+y^2}}\right)}, \qquad \text{en general } \nabla(\|\mathbf{x}\|) = \frac{\mathbf{x}}{\|\mathbf{x}\|} \quad (\mathbf{x} \neq \mathbf{0})$
3. **Derivadas de orden superior $D_{i_1 \dots i_r} f$:** deriva sucesivamente según cada índice. Si $f$ es $C^r$, el orden de las cruzadas no altera el resultado (Teorema de Schwarz).
4. **Derivada direccional / según vector $\mathbf{v}$ (cuando $f$ es diferenciable en $\mathbf{a}$):**
   * **Sin normalizar (Proposición 14.5):** $\boxed{D_{\mathbf{v}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{v} = v_1 D_1 f(\mathbf{a}) + \dots + v_k D_k f(\mathbf{a})}$.
   * **Normalizando (Definición 14.1):** si $\|\mathbf{v}\| \neq 1$, toma $\mathbf{u} = \frac{\mathbf{v}}{\|\mathbf{v}\|}$ y usa $D_{\mathbf{u}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{u}$.
   * *Criterio de examen (Septiembre 2026):* si el vector $\mathbf{v}$ no tiene norma $1$, **indica explícitamente** qué criterio aplicas; se han aceptado ambas respuestas razonándolas (y si quieres asegurar, añade la otra en una línea).
5. **Plano tangente a $z = f(x, y)$ en $(a, b, f(a, b))$ (Definición 14.5):**
   $\boxed{z = f(a, b) + D_1 f(a, b)(x - a) + D_2 f(a, b)(y - b)}$

***

### Ejercicios de examen resueltos (Tipo 5.1)

#### Resuelto A — Derivada direccional con norma euclídea (Febrero 2026, Modelo A — Ej. 4.i)

> **Enunciado:** $G(x, y) = \dfrac{1}{1 + \sqrt{x^2 + y^2}}$. Calcule la derivada direccional en $\mathbf{a} = (2, 3)$ según $\mathbf{v} = (1, -1)$. *(Análogo a Febrero 2023, Modelo B — Ej. 4.i.)*

1. Usamos el atajo $\frac{\partial}{\partial x}\sqrt{x^2+y^2} = \frac{x}{\sqrt{x^2+y^2}}$ y la regla de la cadena sobre $u^{-1}$ ($-u^{-2}u'$):
   $D_1 G(x,y) = \frac{-x}{\sqrt{x^2+y^2}\,(1 + \sqrt{x^2+y^2})^2}, \qquad D_2 G(x,y) = \frac{-y}{\sqrt{x^2+y^2}\,(1 + \sqrt{x^2+y^2})^2}$
2. En $(2, 3)$, $\sqrt{x^2+y^2} = \sqrt{13}$:
   $\nabla G(2, 3) = \frac{1}{\sqrt{13}\,(1 + \sqrt{13})^2}\,(-2,\ -3)^T$
3. Producto escalar con $\mathbf{v} = (1, -1)$:
   * **Según $\mathbf{v}$ (Prop. 14.5):** $D_{\mathbf{v}} G(2, 3) = \dfrac{(-2)(1) + (-3)(-1)}{\sqrt{13}\,(1 + \sqrt{13})^2} = \dfrac{1}{\sqrt{13}\,(1 + \sqrt{13})^2}$.
   * **Normalizando $\mathbf{u} = \frac{1}{\sqrt{2}}(1, -1)$ (Def. 14.1):** $D_{\mathbf{u}} G(2, 3) = \dfrac{1}{\sqrt{26}\,(1 + \sqrt{13})^2}$.

#### Resuelto B — Derivada direccional con raíz (Septiembre 2026, Modelo A — Ej. 4.i)

> **Enunciado:** $G(x, y) = 1 + \sqrt{2x^2 + y^3}$. Calcule la derivada direccional en $\mathbf{a} = (1, 1)$ según $\mathbf{v} = (1, -1)$.

1. Gradiente en $(1, 1)$:
   $D_1 G(1,1) = \left.\frac{2x}{\sqrt{2x^2+y^3}}\right|_{(1,1)} = \frac{2}{\sqrt{3}}, \qquad D_2 G(1,1) = \left.\frac{3y^2}{2\sqrt{2x^2+y^3}}\right|_{(1,1)} = \frac{3}{2\sqrt{3}} = \frac{\sqrt{3}}{2}$
2. Aplicando $\mathbf{v} = (1, -1)$:
   * **Prop. 14.5:** $D_{\mathbf{v}} G(1,1) = \frac{2}{\sqrt{3}} - \frac{\sqrt{3}}{2} = \frac{4 - 3}{2\sqrt{3}} = \frac{1}{2\sqrt{3}} = \dfrac{\sqrt{3}}{6}$.
   * **Normalizada (Def. 14.1):** $D_{\mathbf{u}} G(1,1) = \dfrac{1}{\sqrt{2}}\cdot\dfrac{\sqrt{3}}{6} = \dfrac{\sqrt{6}}{12}$.

#### Resuelto C — Plano tangente (Septiembre 2025, Modelo A — Ej. 4.i)

> **Enunciado:** Calcule el plano tangente a $f(x, y) = \ln(x - 2y)$ en $(3, 1, 0)$.

* $f(3,1) = \ln 1 = 0$, $\ D_1 f(3,1) = \left.\frac{1}{x-2y}\right|_{(3,1)} = 1$, $\ D_2 f(3,1) = \left.\frac{-2}{x-2y}\right|_{(3,1)} = -2$.
* **Plano tangente:** $z = 0 + 1(x - 3) - 2(y - 1) \iff x - 2y - z - 1 = 0$.

#### Resuelto D — Derivada parcial de orden superior (Febrero 2023, Modelo A — Ej. 4.i)

> **Enunciado:** $F(x, y) = e^{7x - 2y}$. Calcule $D_{12121} F(1, -1)$.

Hay $3$ derivadas respecto a $x_1 = x$ ($\times 7$ cada una) y $2$ respecto a $x_2 = y$ ($\times (-2)$ cada una):
$D_{12121} F(x, y) = 7^3 (-2)^2 e^{7x-2y} = 343 \cdot 4\, e^{7x-2y} = 1372 e^{7x-2y} \implies D_{12121} F(1, -1) = 1372 e^9$

#### Resuelto E — Direcciones unitarias con $D_{\mathbf{v}} f(\mathbf{a}) = 1$ (Febrero 2020, Modelo B — Ej. 4.i)

> **Enunciado:** Halle $\mathbf{v} = (v_1, v_2)$ con $\|\mathbf{v}\| = 1$ tales que $D_{\mathbf{v}} f(1, 0) = 1$ para $f(x, y) = x^2 + \sin(xy)$.

1. $\nabla f(1, 0) = (2x + y\cos(xy),\ x\cos(xy))^T|_{(1,0)} = (2, 1)^T$.
2. $2v_1 + v_2 = 1$ y $v_1^2 + v_2^2 = 1 \implies v_1^2 + (1 - 2v_1)^2 = 1 \iff 5v_1^2 - 4v_1 = 0 \implies v_1 = 0$ o $v_1 = \frac{4}{5}$.
   Soluciones: $\mathbf{v} = (0, 1)$ y $\mathbf{v} = \left(\frac{4}{5}, -\frac{3}{5}\right)$.

*(Nota — Parciales por definición en función a trozos, Febrero 2018: para $f(x,y) = \frac{xy(x^2-y^2)}{x^2+y^2}$ si $(x,y)\neq(0,0)$ y $f(0,0)=0$, se tiene $D_1 f(0,0) = \lim_{t\to 0}\frac{f(t,0)-0}{t} = 0$ y $D_2 f(0,0) = \lim_{t\to 0}\frac{f(0,t)-0}{t} = 0$.)*

***

## Tipo 5.2 — Regla de la Cadena (jacobianas, EDPs e integrales en (x, y))

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Determine la matriz jacobiana de la composición `f = g o h` en el punto...", "pruebe la identidad en derivadas parciales", "calcule la derivada de `g(x,y) = int_0^{u(x,y)} ... ds`".

### Receta paso a paso (Proposición 14.4)

* Para $\mathbf{f} = \mathbf{g} \circ \mathbf{h}$ ($\mathbb{R}^k \xrightarrow{\mathbf{h}} \mathbb{R}^p \xrightarrow{\mathbf{g}} \mathbb{R}^m$):
  $\boxed{\mathbf{f}'(\mathbf{a}) = \mathbf{g}'(\mathbf{h}(\mathbf{a})) \cdot \mathbf{h}'(\mathbf{a}) \in \mathcal{M}_{m \times k}}$
  En la **fila $i$** de cada jacobiana van las derivadas parciales de la **componente $i$**.
  *(Si la composición es sencilla, puedes sustituir $\mathbf{h}$ dentro de $\mathbf{g}$ y derivar directamente para comprobar.)*
* Para $h(x, y, z) = f(u(x,y,z),\ v(x,y,z))$ con $f: \mathbb{R}^2 \to \mathbb{R}$ genérica:
  $D_i h = D_1 f(u, v)\, D_i u + D_2 f(u, v)\, D_i v$
* Para $g(x, y) = \int_c^{u(x,y)} \varphi(s)\,ds$: escribe $g = H \circ u$ con $H'(t) = \varphi(t)$ (1er TFC, Teorema 16.1), luego $\boxed{\nabla g(\mathbf{a}) = \varphi(u(\mathbf{a}))\,\nabla u(\mathbf{a})}$. En el caso general con ambos límites variables, $g(x, y) = \int_{v(x,y)}^{u(x,y)} \varphi(s)\,ds \implies \boxed{\nabla g(\mathbf{a}) = \varphi(u(\mathbf{a}))\,\nabla u(\mathbf{a}) - \varphi(v(\mathbf{a}))\,\nabla v(\mathbf{a})}$.

***

### Ejercicios de examen resueltos (Tipo 5.2)

#### Resuelto A — Jacobiana de composición en un punto (Septiembre 2026, Modelo A — Ej. 3.ii)

> **Enunciado:** $\mathbf{h}(x,y) = (x^2+y,\ x-y,\ 2y)$, $g(x,y,z) = \dfrac{1}{x+2y-z+5}$. Halle $f'(1, 2)$ para $f = g \circ \mathbf{h}$.

1. $\mathbf{h}(1, 2) = (3, -1, 4)$ y $\mathbf{h}'(1, 2) = \left.\begin{pmatrix} 2x & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix}\right|_{(1,2)} = \begin{pmatrix} 2 & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix}$.
2. $g'(3, -1, 4) = \left.\dfrac{-1}{(x+2y-z+5)^2}(1,\ 2,\ -1)\right|_{(3,-1,4)} = -\dfrac{1}{2^2}(1,\ 2,\ -1) = \left(-\frac{1}{4},\ -\frac{1}{2},\ \frac{1}{4}\right)$.
3. Producto matricial:
   $f'(1, 2) = \left(-\frac{1}{4},\ -\frac{1}{2},\ \frac{1}{4}\right)\begin{pmatrix} 2 & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix} = \left(-1,\ \frac{3}{4}\right)$

#### Resuelto B — Derivada direccional de integral en $(x,y)$ (Febrero 2025, Modelo B — Ej. 3.ii)

> **Enunciado:** $g(x, y) = \int_0^{x-2y+2} (2s - 1)^2\,ds$. Calcule la derivada en $\mathbf{a} = (1, 0)$ según $\mathbf{v} = (1, -1)$.

Con $H(t) = \int_0^t (2s-1)^2 ds$ ($H'(t) = (2t-1)^2$) y $u(x,y) = x - 2y + 2$:

* En $(1, 0)$: $u(1, 0) = 3 \implies H'(3) = (2\cdot 3 - 1)^2 = 25$.
* $\nabla g(1, 0) = 25\,\nabla u(1, 0) = 25\cdot (1, -2)^T = (25, -50)^T$.
* Según $\mathbf{v} = (1, -1)$: $D_{\mathbf{v}} g(1, 0) = 25(1) + (-50)(-1) = 75$ *(normalizada: $\frac{75}{\sqrt{2}}$)*.

#### Resuelto C — Identidad en derivadas parciales (PEC 2024-25 — Ej. 4.ii)

> **Enunciado:** Para $f: \mathbb{R}^2 \to \mathbb{R}$ diferenciable y $h(x,y,z) = f\!\left(\frac{y-x}{xy},\ \frac{z-x}{zx}\right)$, pruebe $x^2 D_1 h + y^2 D_2 h + z^2 D_3 h = 0$.

Sea $u = \frac{1}{x} - \frac{1}{y}$ y $v = \frac{1}{x} - \frac{1}{z}$:
$D_1 h = -\frac{1}{x^2}(D_1 f + D_2 f), \qquad D_2 h = \frac{1}{y^2} D_1 f, \qquad D_3 h = \frac{1}{z^2} D_2 f$
Multiplicando y sumando: $x^2 D_1 h + y^2 D_2 h + z^2 D_3 h = (-D_1 f - D_2 f) + D_1 f + D_2 f = 0$.

***

## Tipo 5.3 — Matriz Hessiana, Formas Cuadráticas y Taylor en R2 y Rk

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule la matriz Hessiana de `G` en `a`", "clasifique la forma cuadrática", "determine el polinomio de Taylor de orden 2 de `f` en `(a, b)` o en `a \in R^k`".

### Receta paso a paso

1. **Matriz Hessiana:** $\nabla^2 f(\mathbf{a}) = \big(D_{ij} f(\mathbf{a})\big)_{i,j=1}^k$ (simétrica si $f$ es $C^2$).
2. **Clasificar forma cuadrática $Q(\mathbf{x}) = \mathbf{x}^T H \mathbf{x}$ ($H$ simétrica, Teorema 15.2):**
   * **Por menores principales dominantes ($\Delta_1, \dots, \Delta_k$):**
     * $\Delta_i > 0\ \forall i \implies$ **Definida positiva (DP)**.
     * $(-1)^i \Delta_i > 0$ ($\Delta_1 < 0,\ \Delta_2 > 0,\ \Delta_3 < 0, \dots$) $\implies$ **Definida negativa (DN)**.
     * $\Delta_k \neq 0$ sin seguir ninguno de los dos patrones $\implies$ **Indefinida**.
   * **Por autovalores $\lambda_1, \dots, \lambda_k$ de $H$** *(imprescindible si algún menor principal es nulo, en particular $\Delta_k = 0$)*:
     * Todos $\lambda_i > 0 \implies$ **DP**; todos $\lambda_i < 0 \implies$ **DN**.
     * Todos $\lambda_i \ge 0$ (y alguno $= 0$) $\implies$ **Semidefinida positiva (SDP)** ($Q(\mathbf{x}) \ge 0$).
     * Todos $\lambda_i \le 0$ (y alguno $= 0$) $\implies$ **Semidefinida negativa (SDN)** ($Q(\mathbf{x}) \le 0$).
     * Existen $\lambda_i > 0$ y $\lambda_j < 0 \implies$ **Indefinida**.
3. **Taylor de orden 2 en $\mathbb{R}^k$ (fórmula vectorial):**
   $\boxed{p_2(\mathbf{x}) = f(\mathbf{a}) + \nabla f(\mathbf{a})^T (\mathbf{x} - \mathbf{a}) + \frac{1}{2}(\mathbf{x} - \mathbf{a})^T \nabla^2 f(\mathbf{a})\,(\mathbf{x} - \mathbf{a})}$
   * **Caso 2D en $(a, b)$:**
     $p_2(x,y) = f(a,b) + D_1 f(a,b)(x-a) + D_2 f(a,b)(y-b) + \frac{1}{2}D_{11}f(a,b)(x-a)^2 + D_{12}f(a,b)(x-a)(y-b) + \frac{1}{2}D_{22}f(a,b)(y-b)^2$
   * **Derivadas matriciales inmediatas:** $\nabla(\mathbf{x}^T\mathbf{x}) = 2\mathbf{x}$, $\nabla^2(\mathbf{x}^T\mathbf{x}) = 2I_k$; $\nabla(\mathbf{x}^T\mathbf{a}) = \mathbf{a}$, $\nabla^2(\mathbf{x}^T\mathbf{a}) = 0$.

**Error típico a evitar:** en Taylor 2D, el término cruzado lleva factor **$1$** (no $\frac{1}{2}$), porque $\frac{1}{2}(D_{12} + D_{21}) = D_{12}$.

***

### Ejercicios de examen resueltos (Tipo 5.3)

#### Resuelto A — Matriz Hessiana (Febrero 2026, Modelo B — Ej. 4.i)

> **Enunciado:** Calcule la matriz Hessiana de $G(x, y) = \dfrac{1}{1 + x^2 + y}$ en $\mathbf{a} = (1, 1)$.

* $D_1 G = \dfrac{-2x}{(1+x^2+y)^2}$, $\quad D_2 G = \dfrac{-1}{(1+x^2+y)^2}$.
* $D_{11} G = \dfrac{6x^2 - 2y - 2}{(1+x^2+y)^3}$, $\quad D_{12} G = \dfrac{4x}{(1+x^2+y)^3}$, $\quad D_{22} G = \dfrac{2}{(1+x^2+y)^3}$.
* En $(1, 1)$ ($1 + x^2 + y = 3,\ 3^3 = 27$):
  $\nabla^2 G(1, 1) = \begin{pmatrix} \frac{2}{27} & \frac{4}{27} \\ \frac{4}{27} & \frac{2}{27} \end{pmatrix}$
  *(Nota: $\Delta_1 = \frac{2}{27} > 0$, $\Delta_2 = \frac{4 - 16}{729} < 0 \implies$ indefinida.)*

#### Resuelto B — Taylor de orden 2 vectorial en $\mathbb{R}^3$ (Septiembre 2025, Modelo A — Ej. 3.ii)

> **Enunciado:** Dado $\mathbf{a} = (1, 2, 3)^T$, sea $f(\mathbf{x}) = \mathbf{x}^T\mathbf{x} + 2\mathbf{x}^T\mathbf{a} + 3$ para $\mathbf{x} \in \mathbb{R}^3$. Determine su polinomio de Taylor de orden 2 en $\mathbf{a}$.

*(Nota: el solucionario oficial tenía una errata usando $+2$ en vez de $+3$ y $(z-1)$ en vez de $(z-3)$; aquí está el resultado exacto del enunciado.)*

* En forma desarrollada: $f(x,y,z) = x^2 + y^2 + z^2 + 2x + 4y + 6z + 3$.
* $f(1, 2, 3) = (1 + 4 + 9) + (2 + 8 + 18) + 3 = 14 + 28 + 3 = 45$.
* $\nabla f(\mathbf{x}) = 2\mathbf{x} + 2\mathbf{a} \implies \nabla f(\mathbf{a}) = 4\mathbf{a} = (4, 8, 12)^T$.
* $\nabla^2 f(\mathbf{x}) = 2I_3$ (constante).
* **Polinomio de Taylor:**
  $p_2(x, y, z) = 45 + 4(x - 1) + 8(y - 2) + 12(z - 3) + (x - 1)^2 + (y - 2)^2 + (z - 3)^2$
  *(Comprobación en $\mathbf{x} = (0, 0, 0)$: $p_2(0,0,0) = 45 - 4 - 16 - 36 + 1 + 4 + 9 = 3 = f(0,0,0)$. Exacto.)*

#### Resuelto C — Taylor de orden 2 en $\mathbb{R}^2$ (PEC 2024-25 — Ej. 4.i)

> **Enunciado:** Calcule el polinomio de Taylor de orden 2 de $f(x, y) = \dfrac{1}{1 + 2x + 3y}$ en $(1, 0)$.

En $(1, 0)$, $1 + 2x + 3y = 3$:

* $f(1,0) = \frac{1}{3}$, $\quad D_1 f(1,0) = -\frac{2}{9}$, $\quad D_2 f(1,0) = -\frac{1}{3}$.
* $D_{11} f(1,0) = \frac{8}{27}$, $\quad D_{12} f(1,0) = \frac{4}{9}$, $\quad D_{22} f(1,0) = \frac{2}{3}$.
  $p_2(x, y) = \frac{1}{3} - \frac{2}{9}(x - 1) - \frac{1}{3}y + \frac{4}{27}(x - 1)^2 + \frac{4}{9}(x - 1)y + \frac{1}{3}y^2$

***

## Tipo 5.4 — Extremos relativos, globales y convexidad en R2 y Rk

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Determine el gradiente y todos los puntos críticos", "halle los máximos y mínimos locales y absolutos de `f(x, y)`".

### Receta paso a paso (Teorema 15.3)

1. **Puntos críticos:** resuelve $\nabla f(\mathbf{x}) = \mathbf{0}$.
2. **Clasificación en cada punto crítico $\mathbf{a}$ ($f \in C^2$, criterio general en $\mathbb{R}^k$, $k \ge 2$):** clasifica $H = \nabla^2 f(\mathbf{a})$ (por menores o autovalores):
   * $H$ **definida positiva (DP)** $\implies$ **Mínimo local estricto**.
   * $H$ **definida negativa (DN)** $\implies$ **Máximo local estricto**.
   * $H$ **indefinida** $\implies$ **Punto de silla** (no es extremo).
   * $H$ **semidefinida o nula** $\implies$ **No decide** (estudiar directamente el signo de $\Delta f = f(\mathbf{x}) - f(\mathbf{a})$).
   * **Caso particular en $\mathbb{R}^2$** con $\Delta_1 = D_{11}f(\mathbf{a})$ y $\Delta_2 = \det \nabla^2 f(\mathbf{a}) = D_{11}D_{22} - (D_{12})^2$:
     * $\Delta_1 > 0,\ \Delta_2 > 0 \implies$ **Mínimo local estricto** (DP).
     * $\Delta_1 < 0,\ \Delta_2 > 0 \implies$ **Máximo local estricto** (DN).
     * $\Delta_2 < 0 \implies$ **Punto de silla** (indefinida).
     * $\Delta_2 = 0 \implies$ **No decide**: evaluar $\Delta f = f(\mathbf{x}) - f(\mathbf{a})$ por trayectorias/curvas sirve para **probar punto de silla** (si cambia de signo), pero **no basta** para probar extremo local (se exige demostrar signo constante en todo un entorno de $\mathbf{a}$).
3. **Atajo para extremos globales:**
   * Si $f(\mathbf{x})$ es **suma de cuadrados** ($\ge 0$) y existe $\mathbf{a}$ con $f(\mathbf{a}) = 0$, entonces $\mathbf{a}$ es **mínimo absoluto (global)** directamente.
   * Si $\nabla^2 f(\mathbf{x})$ es semidefinida positiva en todo un abierto convexo, $f$ es convexa y todo mínimo local es global.

**Error típico a evitar:** **nunca dividas por una incógnita** (como $x$) al resolver $\nabla f = \mathbf{0}$ sin contemplar el caso en que esa incógnita vale $0$; saca siempre **factor común**.

***

### Ejercicios de examen resueltos (Tipo 5.4)

#### Resuelto A — Gradiente y los 9 puntos críticos (Febrero 2025, Modelo B — Ej. 4.i)

> **Enunciado:** Para $f(x, y) = \frac{1}{4}\big((1 - x^2)^2 + (1 - y^2)^2\big)$, calcule $\nabla f(x, y)$ y todos sus puntos críticos.

1. $D_1 f(x,y) = \frac{1}{4}\cdot 2(1-x^2)(-2x) = x(x^2 - 1)$; $\quad D_2 f(x,y) = y(y^2 - 1)$.
   $\nabla f(x, y) = \big(x(x^2 - 1),\ y(y^2 - 1)\big)$
2. $\nabla f = (0, 0) \iff x \in \{-1, 0, 1\}$ e $y \in \{-1, 0, 1\}$. Combinando todas las parejas salen **9 puntos críticos**:
   $(0,0),\ (0,1),\ (0,-1),\ (1,0),\ (1,1),\ (1,-1),\ (-1,0),\ (-1,1),\ (-1,-1)$

#### Resuelto B — Suma de cuadrados: extremos locales y absolutos (Septiembre 2022, Modelo A — Ej. 4.i)

> **Enunciado:** Determine los extremos absolutos y locales de $f(x, y) = \frac{1}{2}(x^2 - y)^2 + \frac{1}{2}(1 - y)^2$.

1. **Puntos críticos:** $\nabla f = \big(2x(x^2 - y),\ 2y - x^2 - 1\big) = (0, 0)$:
   * Si $x = 0$: de la 2ª, $2y - 1 = 0 \implies y = \frac{1}{2} \implies \mathbf{a}_1 = \left(0, \frac{1}{2}\right)$.
   * Si $x^2 - y = 0$ ($y = x^2$): de la 2ª, $y - 1 = 0 \implies y = 1 \implies x = \pm 1 \implies \mathbf{a}_2 = (1, 1),\ \mathbf{a}_3 = (-1, 1)$.
2. **Clasificación:**
   * Como $f(x, y) \ge 0$ en todo $\mathbb{R}^2$ y $f(1, 1) = f(-1, 1) = 0$, **$(1, 1)$ y $(-1, 1)$ son mínimos locales y absolutos**. *(También $\Delta_1 = 4 > 0,\ \Delta_2 = 4\cdot 2 - (\mp 2)^2 = 4 > 0$.)*
   * En $\left(0, \frac{1}{2}\right)$: $\nabla^2 f = \begin{pmatrix} 2(3x^2 - y) & -2x \\ -2x & 2 \end{pmatrix} \implies \nabla^2 f\!\left(0, \frac{1}{2}\right) = \begin{pmatrix} -1 & 0 \\ 0 & 2 \end{pmatrix}$, con $\Delta_2 = -2 < 0 \implies$ **punto de silla**.
   * **Máximos absolutos:** no existen ($f(0, y) \to +\infty$ cuando $y \to +\infty$).

#### Resuelto C — Extremos trigonométricos en abierto (Febrero 2022, Modelo A — Ej. 4.i)

> **Enunciado:** Halle extremos relativos de $f(x, y) = \sin x + \sin y + \sin(x+y)$ en $(0, \pi) \times (0, \pi)$.

1. $\cos x + \cos(x+y) = 0$ y $\cos y + \cos(x+y) = 0 \implies \cos x = \cos y \implies x = y$ (inyectivo en $(0, \pi)$).
2. $\cos x + \cos(2x) = 2\cos^2 x + \cos x - 1 = 0 \implies \cos x = \frac{1}{2} \implies x = y = \frac{\pi}{3}$.
3. $\nabla^2 f\!\left(\frac{\pi}{3}, \frac{\pi}{3}\right) = \begin{pmatrix} -\sqrt{3} & -\frac{\sqrt{3}}{2} \\ -\frac{\sqrt{3}}{2} & -\sqrt{3} \end{pmatrix}$: $\Delta_1 = -\sqrt{3} < 0,\ \Delta_2 = \frac{9}{4} > 0 \implies$ **máximo local estricto**.

#### Resuelto D — Caso dudoso con Hessiana nula (PEC 2023-24 — Ej. 4.ii)

> **Enunciado:** Estudie los puntos críticos de $f(x, y) = x^3 - 2x^2 y + y^3$.

1. Único crítico: $(0, 0)$, donde $\nabla^2 f(0, 0) = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ (**no decide**).
2. Sobre la recta $y = 0$: $f(x, 0) = x^3$ cambia de signo alrededor de $x = 0$ ($>0$ si $x>0$, $<0$ si $x<0$) $\implies$ **$(0, 0)$ es punto de silla**.

***

## Tipo 5.5 — Topología en Rk y Límites en varias variables

*Frecuencia en examen: Ocasional*

* **Topología de $A \subset \mathbb{R}^k$** *(regla práctica válida para recintos regulares definidos por inecuaciones de funciones continuas; no para segmentos ni puntos aislados)*: $\text{Int}(A)$ (desigualdades estrictas $<$), $\partial A$ (bordes $=$), $\overline{A} = A \cup \partial A$. **Abierto:** $A = \text{Int}(A)$. **Cerrado:** $\partial A \subset A$. **Compacto:** cerrado y acotado.
  * *Ejemplo:* $A = \{1 < x^2 + y^2 \le 4\}$ no es abierto (contiene borde $r=2$), no es cerrado (falta borde $r=1$), es acotado, luego no es compacto.
* **Límites en $\mathbb{R}^2$:**
  * **No existe:** límites iterados distintos o trayectorias ($y = mx$, $y = mx^2$) cuyo resultado depende de $m$. *(Ej. $\frac{xy}{x^2+y^2}$ por $y=mx$ da $\frac{m}{1+m^2}$; $\frac{x^2y}{x^4+y^2}$ por $y=mx^2$ da $\frac{m}{1+m^2}$.)*
  * **Sí existe:** acotar $|f(x,y) - L| \le g(x,y) \to 0$ (p. ej. $|x^2\ln(x^2)\cos(\frac{\pi}{xy})| \le |x^2\ln(x^2)| \to 0$), o **acotación uniforme en polares**: $|f(a+r\cos\theta, b+r\sin\theta) - L| \le g(r) \to 0$ con $g(r)$ independiente de $\theta$. *(Ojo: que el límite puntual $\lim_{r\to 0^+} f(a+r\cos\theta, b+r\sin\theta) = L$ sea independiente de $\theta$ NO garantiza la existencia del límite; p. ej. $\frac{x^2 y}{x^4+y^2} = \frac{r\cos^2\theta\sin\theta}{r^2\cos^4\theta+\sin^2\theta} \to 0$ para todo $\theta$ fijo, pero por $y = x^2$ vale $\frac{1}{2}$.)*
* **Definición formal de diferenciabilidad en $\mathbf{a} = (0,0)$:**
  * Comprueba que existen parciales en $(0,0)$ y verifica $\displaystyle\lim_{\mathbf{h}\to\mathbf{0}} \frac{f(\mathbf{h}) - f(\mathbf{0}) - \nabla f(\mathbf{0})^T \mathbf{h}}{\|\mathbf{h}\|} = 0$.
  * *Ejemplo:* $f(x,y) = \dfrac{x^2 y^2}{x^2+y^2}$ si $(x,y)\neq(0,0)$, $0$ en $(0,0) \implies \nabla f(0,0) = (0,0)$ y en polares $\dfrac{r^4\cos^2\theta\sin^2\theta}{r^3} \le r \to 0 \implies$ **diferenciable en $(0,0)$**.
* **Convexidad / concavidad en $\mathbb{R}^2$:** una función $C^2$ en un dominio convexo abierto es **estrictamente convexa** si $\Delta_1 > 0, \Delta_2 > 0$ en todo el dominio (p. ej. $f(x,y) = x^2 + xy + y^2$ tiene $\nabla^2 f = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, $\Delta_1 = 2 > 0$, $\Delta_2 = 3 > 0$ en todo $\mathbb{R}^2$).

<div style="page-break-after: always;"></div>

# Ficha 06: Integrales 1D e Integrales Dobles

***

## Tipo 6.1 — Derivación de integrales con límites variables y Taylor

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Dada `f(x) = int_{g(x)}^{h(x)} varphi(s) ds`, calcule `f'(a)` o su polinomio de Taylor de orden 2 en `x = a`".

### Receta paso a paso (1er Teorema Fundamental del Cálculo, Teorema 16.1)

Si $F(x) = \displaystyle\int_{g(x)}^{h(x)} \varphi(s)\,ds$ con $\varphi$ continua y $g, h$ derivables:
$\boxed{F'(x) = \varphi(h(x))\,h'(x) - \varphi(g(x))\,g'(x)}$
Para el polinomio de Taylor $p_2(x)$ en $x = a$:

1. Calcula $F(a) = \int_{g(a)}^{h(a)} \varphi(s)\,ds$ *(si $g(a) = h(a)$, vale $0$ directamente)*.
2. Calcula $F'(x)$ con la fórmula anterior y evalúa $F'(a)$.
3. Deriva $F'(x)$ para hallar $F''(x)$ y evalúa $F''(a)$.
4. Sustituye en $p_2(x) = F(a) + F'(a)(x - a) + \frac{F''(a)}{2}(x - a)^2$.

**Error típico a evitar:** olvidar multiplicar por $h'(x)$ o $g'(x)$ (la derivada del límite), o cambiar el signo del límite inferior.

***

### Ejercicios de examen resueltos (Tipo 6.1)

#### Resuelto A — Derivada en un punto con límite $x^3$ (Febrero 2024, Modelo B — Ej. 4.i)

> **Enunciado:** Dada $f(x) = \int_1^{x^3} \dfrac{3s}{1 + s^2}\,ds$, calcule $f'(2)$.

$f'(x) = \frac{3x^3}{1 + (x^3)^2}\cdot 3x^2 \implies f'(2) = \frac{3\cdot 8}{1 + 8^2}\cdot 12 = \frac{24}{65}\cdot 12 = \frac{288}{65}$

#### Resuelto B — Integral logarítmica y Taylor orden 2 (Febrero 2023, Modelo A — Ej. 3)

> **Enunciado:** $f(x) = \int_1^{2x} \ln(s)\,ds$. Calcule $f(1)$ y $p_2(x)$ en $x = 1$.

1. **$f(1)$ por partes** ($u = \ln s,\ dv = ds$): $f(1) = [s\ln s - s]_1^2 = (2\ln 2 - 2) - (0 - 1) = 2\ln 2 - 1$.
2. **Derivadas:** $f'(x) = \ln(2x)\cdot 2 = 2\ln(2x) \implies f'(1) = 2\ln 2$; $\quad f''(x) = \frac{2}{x} \implies f''(1) = 2$.
3. **Polinomio:** $p_2(x) = (2\ln 2 - 1) + 2\ln 2\,(x - 1) + (x - 1)^2$.

#### Resuelto C — Ambos límites variables (Septiembre 2025, Modelo A — Ej. 3.i)

> **Enunciado:** $f(x) = \int_{-x}^{x^2} \left(\frac{s}{2} - 1\right)^2 ds$. Halle $p_2(x)$ en $x = 1$.

1. **$f(1)$:** $\left[\frac{2}{3}\left(\frac{s}{2} - 1\right)^3\right]_{-1}^1 = \frac{2}{3}\left(\left(-\frac{1}{2}\right)^3 - \left(-\frac{3}{2}\right)^3\right) = \frac{2}{3}\cdot\frac{26}{8} = \dfrac{13}{6}$.
2. **Derivadas:**
   * $f'(x) = \left(\frac{x^2}{2} - 1\right)^2 (2x) - \left(\frac{-x}{2} - 1\right)^2 (-1) = 2x\left(\frac{x^2}{2} - 1\right)^2 + \left(\frac{x}{2} + 1\right)^2 \implies f'(1) = \frac{1}{2} + \frac{9}{4} = \dfrac{11}{4}$.
   * $f''(x) = 2\left(\frac{x^2}{2} - 1\right)^2 + 4x^2\left(\frac{x^2}{2} - 1\right) + \left(\frac{x}{2} + 1\right) \implies f''(1) = \frac{1}{2} - 2 + \frac{3}{2} = 0$.
3. **Polinomio:** $p_2(x) = \dfrac{13}{6} + \dfrac{11}{4}(x - 1)$.

***

## Tipo 6.2 — Integrales 1D (inmediatas, partes, sustitución, racionales y valor absoluto)

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule la integral indefinida / definida", "usando un cambio de variable adecuado".

### Receta paso a paso

1. **Inmediata / casi inmediata:** busca $\frac{u'}{u}$ ($\ln|u|$), $u' u^n$, $u' e^u$, $\frac{u'}{1+u^2}$ ($\arctan u$).
2. **Por partes:** $\int u\,dv = uv - \int v\,du$. Elige $u$ con la regla **ALPES** (Arcos, Logaritmos, Polinomios, Exponenciales, Sen/Cos).
3. **Sustitución ($t = g(x)$):** úsala con raíces $\sqrt{ax+b}$ o composiciones repetidas. **En definidas, actualiza siempre los límites** a $g(a)$ y $g(b)$.
4. **Racional $\frac{P(x)}{Q(x)}$:**
   * Si $\deg P \ge \deg Q$: **divide primero** ($\frac{P}{Q} = C + \frac{R}{Q}$).
   * Descompón en fracciones simples: real simple $\frac{A}{x-r}$ ($\to \ln$); real múltiple $\frac{A_1}{x-r} + \dots + \frac{A_k}{(x-r)^k}$; cuadrático irreducible $\frac{Mx+N}{ax^2+bx+c}$ ($\to \ln + \arctan$).
5. **Valor absoluto $|g(x)|$:** parte la integral donde $g(x) = 0$.

***

### Ejercicios de examen resueltos (Tipo 6.2)

#### Resuelto A — Racional con división, $\ln$ y $\arctan$ (Febrero 2024, Modelo A — Ej. 3.ii)

> **Enunciado:** Calcule $\int_0^1 \dfrac{x^3 - 1}{1 + x^2}\,dx$.

1. Dividimos $x^3 - 1$ entre $x^2 + 1$: cociente $x$, resto $-x - 1 \implies \dfrac{x^3 - 1}{1 + x^2} = x - \dfrac{x + 1}{1 + x^2}$.
2. Descomponemos en tres inmediatas:
   $\int_0^1 \left(x - \frac{1}{2}\cdot\frac{2x}{1 + x^2} - \frac{1}{1 + x^2}\right)dx = \left[\frac{x^2}{2} - \frac{1}{2}\ln(1 + x^2) - \arctan x\right]_0^1$
   $= \left(\frac{1}{2} - \frac{1}{2}\ln 2 - \frac{\pi}{4}\right) - (0 - 0 - 0) = \frac{1}{2} - \frac{1}{2}\ln 2 - \frac{\pi}{4}$

#### Resuelto B — Racional con factor cuadrático irreducible (Febrero 2022, Modelo A — Ej. 3.ii)

> **Enunciado:** Calcule $\int_1^3 \dfrac{2}{x^3 + 2x}\,dx$.

1. Factorizamos $x^3 + 2x = x(x^2 + 2)$: $\frac{2}{x(x^2+2)} = \frac{A}{x} + \frac{Bx+C}{x^2+2} \implies A = 1,\ B = -1,\ C = 0$.
2. Integramos y aplicamos Barrow:
   $\int_1^3 \left(\frac{1}{x} - \frac{x}{x^2+2}\right)dx = \left[\ln x - \frac{1}{2}\ln(x^2+2)\right]_1^3 = \left(\ln 3 - \frac{1}{2}\ln 11\right) - \left(0 - \frac{1}{2}\ln 3\right) = \frac{3}{2}\ln 3 - \frac{1}{2}\ln 11$

#### Resuelto C — Sustitución con cambio de límites e indefinida (Feb 2026 B Ej. 3.ii y Feb 2025 A Ej. 4.i)

1. **$\int_0^1 \dfrac{x}{\sqrt{x+1}}\,dx$ (Febrero 2026, Modelo B — Ej. 3.ii):**
   Cambio $t = \sqrt{x+1} \iff x = t^2 - 1,\ dx = 2t\,dt$. Límites: $x = 0 \to t = 1$, $x = 1 \to t = \sqrt{2}$:
   $\int_1^{\sqrt{2}} \frac{t^2 - 1}{t}\,2t\,dt = 2\left[\frac{t^3}{3} - t\right]_1^{\sqrt{2}} = 2\left(\frac{2\sqrt{2}}{3} - \sqrt{2} - \frac{1}{3} + 1\right) = \frac{4}{3} - \frac{2\sqrt{2}}{3}$
2. **$\int e^{\sqrt{2x}}\,dx$ (Febrero 2025, Modelo A — Ej. 4.i):**
   Cambio $u = \sqrt{2x} \iff x = \frac{u^2}{2},\ dx = u\,du$; luego partes ($u$, $dv = e^u du$):
   $\int u e^u\,du = (u - 1)e^u + C = (\sqrt{2x} - 1)e^{\sqrt{2x}} + C$

#### Resuelto D — Por partes doble (Febrero 2011, Modelo A — Ej. 8)

$\int_0^{\pi/2} x^2\cos x\,dx = \big[x^2\sin x\big]_0^{\pi/2} - 2\int_0^{\pi/2} x\sin x\,dx = \frac{\pi^2}{4} - 2\left(\big[-x\cos x\big]_0^{\pi/2} + \int_0^{\pi/2}\cos x\,dx\right) = \frac{\pi^2}{4} - 2$

#### Resuelto E — Valor absoluto (Febrero 2025, Modelo B — Ej. 3.i.b)

$\int_{-1}^1 x\left|x - \frac{1}{2}\right|dx = \int_{-1}^{1/2}\left(\frac{1}{2}x - x^2\right)dx + \int_{1/2}^1\left(x^2 - \frac{1}{2}x\right)dx = -\frac{9}{16} + \frac{5}{48} = -\frac{11}{24}$

***

## Tipo 6.3 — Integrales dobles sobre rectángulos (Fubini)

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Calcule `\int_a^b \int_c^d f(x, y) dx dy`" sobre un rectángulo $[a, b] \times [c, d]$.

### Receta paso a paso

Sobre un rectángulo puedes **invertir el orden** libremente. Elige como variable interior aquella cuya primitiva sea inmediata (sin partes ni funciones raras). Al integrar en $y$, trata $x$ como constante (y viceversa).

***

### Ejercicios de examen resueltos (Tipo 6.3)

#### Resuelto A — Invertir el orden sobre $[0, 1] \times [0, 1]$ (Febrero 2024, Modelo B — Ej. 4.ii)

> **Enunciado:** Calcule $\int_0^1 \int_0^1 y^x\,dx\,dy$.

En $x$, $y^x$ es exponencial con $\ln y$ en el denominador; invertimos para integrar primero en **$y$** (potencia simple):
$\int_0^1 \left(\int_0^1 y^x\,dy\right)dx = \int_0^1 \left[\frac{y^{x+1}}{x + 1}\right]_{y=0}^{y=1} dx = \int_0^1 \frac{1}{x + 1}\,dx = \big[\ln(x + 1)\big]_0^1 = \ln 2$

#### Resuelto B — Elección óptima del orden (Febrero 2019, 2ª sem — Problema b.ii)

> **Enunciado:** Calcule $\iint_{[\frac{\pi}{2}, \pi]\times[1, 2]} x\sin(xy)\,dx\,dy$.

Integramos primero en **$y$** (primitiva inmediata $-\cos(xy)$):
$\int_{\pi/2}^\pi \big[-\cos(xy)\big]_{y=1}^{y=2}\,dx = \int_{\pi/2}^\pi \big(\cos x - \cos(2x)\big)\,dx = \left[\sin x - \frac{\sin(2x)}{2}\right]_{\pi/2}^\pi = -1$

***

## Tipo 6.4 — Triángulos, recintos Tipo I / Tipo II y cambio de orden

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Dé una representación de tipo I / tipo II del recinto / triángulo `T`", "represente el recinto y calcule la integral doble".

### Receta paso a paso

1. **Dibuja el recinto** situando todos los vértices.
2. **Halla la ecuación de cada recta entre dos puntos $(x_1, y_1)$ y $(x_2, y_2)$:**
   $\boxed{y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}\,(x - x_1)}$
   **Comprobación obligatoria:** sustituye **ambos vértices** en la recta obtenida para asegurar que no hay ningún error de signo.
3. **Caso degenerado:** si los 3 vértices están **alineados** (ej. **Febrero 2026, Modelo B — Ej. 4.ii**: $(-1,0)$, $(0,0)$, $(1,0)$), el recinto es un segmento de área $0 \implies$ la integral vale **$0$**.
4. **Describe en Tipo I o Tipo II** (elige el que salga en **una sola pieza** o permita integrar fácil):
   * **Tipo I ($x$ entre constantes, líneas verticales):** $a \le x \le b,\ g_1(x) \le y \le g_2(x) \implies \displaystyle\int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right)dx$.
   * **Tipo II ($y$ entre constantes, líneas horizontales):** $c \le y \le d,\ h_1(y) \le x \le h_2(y) \implies \displaystyle\int_c^d \left(\int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\right)dy$.
5. **Cambio de orden obligatorio:** si la integral interior no tiene primitiva elemental (ej. $\cos(x^3)$ o $e^{x^2}$), dibuja el recinto, pásalo al otro tipo e integra al revés.

***

### Ejercicios de examen resueltos (Tipo 6.4)

#### Resuelto A — Triángulo Tipo II directo (Septiembre 2026, Modelo A — Ej. 4.ii)

> **Enunciado:** $T$ triángulo de vértices $(-1, 0)$, $(0, -1)$ y $(1, 0)$. Dé representación Tipo II y calcule $\iint_T x^2 y\,dx\,dy$.

1. Recta izq. entre $(-1,0)$ y $(0,-1)$: $y = -x - 1 \iff x = -1 - y$.
   Recta dcha. entre $(0,-1)$ y $(1,0)$: $y = x - 1 \iff x = 1 + y$.
   *(Check: en $(0,-1)$ ambas dan $x=0$; en $(-1,0)$ y $(1,0)$ dan $x=-1$ y $x=1$.)*
   **Tipo II:** $T = \{(x, y) : -1 \le y \le 0,\ -1 - y \le x \le 1 + y\}$.
2. Integración:
   $\int_{-1}^0 y\left[\frac{x^3}{3}\right]_{-1-y}^{1+y} dy = \frac{2}{3}\int_{-1}^0 y(1+y)^3\,dy \xrightarrow{z = 1+y} \frac{2}{3}\int_0^1 (z^4 - z^3)\,dz = \frac{2}{3}\left(\frac{1}{5} - \frac{1}{4}\right) = -\frac{1}{30}$

#### Resuelto B — Triángulo oblicuo en Tipo II (Febrero 2022, Modelo B — Ej. 4.ii)

> **Enunciado:** $T$ triángulo de vértices $(1,0)$, $(2,1)$ y $(3,0)$. Exprese $T$ en Tipo II y calcule $\iint_T xy\,dx\,dy$.

1. Rectas: $x = y + 1$ y $x = 3 - y$. **Tipo II:** $T = \{(x, y) : 0 \le y \le 1,\ y + 1 \le x \le 3 - y\}$.
2. Integración:
   $\int_0^1 y\left[\frac{x^2}{2}\right]_{y+1}^{3-y} dy = \frac{1}{2}\int_0^1 y\big((3-y)^2 - (y+1)^2\big)dy = \int_0^1 (4y - 4y^2)\,dy = 2 - \frac{4}{3} = \frac{2}{3}$

#### Resuelto C — Recinto Tipo I directo (Septiembre 2025, Modelo A — Ej. 4.ii)

> **Enunciado:** Calcule $\iint_M \dfrac{y}{1 + x^5}\,dx\,dy$ con $M = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le x^2\}$.

$\int_0^1 \frac{1}{1+x^5}\left[\frac{y^2}{2}\right]_0^{x^2} dx = \frac{1}{2}\int_0^1 \frac{x^4}{1 + x^5}\,dx = \frac{1}{10}\big[\ln(1 + x^5)\big]_0^1 = \frac{1}{10}\ln 2$

#### Resuelto D — Cambio de orden obligatorio (Septiembre 2024, Modelo A — Ej. 4.ii)

> **Enunciado:** Dada $I = \int_0^1 \int_{\sqrt{y}}^1 \cos(x^3)\,dx\,dy$, represente en Tipo I y II y calcule $I$.

* **Tipo II (dada):** $0 \le y \le 1,\ \sqrt{y} \le x \le 1$ (entre la parábola $y = x^2$ y la recta $x = 1$).
* **Tipo I:** $0 \le x \le 1,\ 0 \le y \le x^2$. Cambiamos el orden:
  $I = \int_0^1 \int_0^{x^2} \cos(x^3)\,dy\,dx = \int_0^1 x^2\cos(x^3)\,dx = \left[\frac{\sin(x^3)}{3}\right]_0^1 = \frac{\sin(1)}{3}$

***

## Tipo 6.5 — Coordenadas Polares y Cambio de Variable en el plano

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Dibuje el recinto y expréselo en coordenadas polares", "calcule la integral doble" sobre círculos, sectores, semicírculos o con $\sqrt{x^2+y^2}$ / $x^2+y^2$.

### Receta paso a paso (Teorema 17.1)

1. **Polares estándar:** $x = r\cos\theta$, $y = r\sin\theta$, $x^2 + y^2 = r^2$, y **$\boxed{dx\,dy = r\,dr\,d\theta}$**.
   * **Ángulo $\theta$:** 1er cuad. $[0, \frac{\pi}{2}]$; 2º cuad. $[\frac{\pi}{2}, \pi]$; 3er cuad. $[\pi, \frac{3\pi}{2}]$; 4º cuad. $[\frac{3\pi}{2}, 2\pi]$; bisectriz $y = x$ es $\theta = \frac{\pi}{4}$.
2. **Círculo desplazado de centro $(x_0, y_0)$ y radio $R$:**
   $x = x_0 + r\cos\theta, \qquad y = y_0 + r\sin\theta, \qquad 0 \le r \le R,\quad 0 \le \theta \le 2\pi, \qquad dx\,dy = r\,dr\,d\theta$
3. **Transformación afín entre triángulos:** para pasar $T^* = \{u \ge 0, v \ge 0, u+v \le 1\}$ al triángulo de vértices $P, Q, R$: $\Phi(u,v) = P + u(Q-P) + v(R-P)$, jacobiano constante $|\det(Q-P \mid R-P)|$.

**Error típico a evitar:** olvidar multiplicar por el **jacobiano $r$**. También vigila el orden de los diferenciales en enunciados: la **integral interior** corresponde siempre a la variable en función de la cual están los límites internos (ej. si el límite superior es $\sqrt{1 - x^2}$, se integra primero en $y$).

***

### Ejercicios de examen resueltos (Tipo 6.5)

#### Resuelto A — Segundo cuadrante en polares (Febrero 2026, Modelo A — Ej. 4.ii)

> **Enunciado:** Calcule $\iint_M \sqrt{x^2 + y^2}\,dx\,dy$ con $M = \{(x,y) : x^2+y^2 \le 4,\ x \le 0,\ y \ge 0\}$.

* 2º cuadrante del disco de radio $2$: $0 \le r \le 2$, $\frac{\pi}{2} \le \theta \le \pi$.
* $\sqrt{x^2+y^2} = r$, $dx\,dy = r\,dr\,d\theta$:
  $\int_{\pi/2}^\pi \int_0^2 r\cdot r\,dr\,d\theta = \frac{\pi}{2}\left[\frac{r^3}{3}\right]_0^2 = \frac{\pi}{2}\cdot\frac{8}{3} = \frac{4\pi}{3}$

#### Resuelto B — Primer cuadrante en polares (Febrero 2025, Modelo B — Ej. 4.ii)

> **Enunciado:** Calcule $\int_0^1 \int_0^{\sqrt{1-x^2}} \dfrac{x}{\sqrt{x^2 + y^2}}\,dy\,dx$. *(En el examen impreso figuraba `dxdy` por errata.)*

* 1er cuadrante del disco unidad: $0 \le r \le 1$, $0 \le \theta \le \frac{\pi}{2}$.
* Integrando: $\dfrac{r\cos\theta}{r} = \cos\theta$; multiplicando por el jacobiano $r$:
  $\int_0^{\pi/2} \int_0^1 \cos\theta\cdot r\,dr\,d\theta = \left(\int_0^{\pi/2}\cos\theta\,d\theta\right)\left(\int_0^1 r\,dr\right) = \big[\sin\theta\big]_0^{\pi/2}\left[\frac{r^2}{2}\right]_0^1 = 1\cdot\frac{1}{2} = \frac{1}{2}$

#### Resuelto C — Círculo desplazado (Febrero 2023, Modelo A — Ej. 4.ii)

> **Enunciado:** Calcule $\iint_M (x^2 + y^2)\,dx\,dy$ donde $M$ es el círculo de centro $(1, 0)$ y radio $1$.

* $x = 1 + r\cos\theta$, $y = r\sin\theta$, $0 \le r \le 1$, $0 \le \theta \le 2\pi$, $dx\,dy = r\,dr\,d\theta$.
* $x^2 + y^2 = 1 + 2r\cos\theta + r^2$:
  $\int_0^{2\pi} \int_0^1 (r + 2r^2\cos\theta + r^3)\,dr\,d\theta = 2\pi\left[\frac{r^2}{2} + \frac{r^4}{4}\right]_0^1 + 0 = 2\pi\cdot\frac{3}{4} = \frac{3\pi}{2}$

#### Resuelto D — Transformación afín entre triángulos

> **Enunciado:** Calcule $\iint_T (x - 1)\,dx\,dy$ donde $T$ es el triángulo de vértices $P=(1,0)$, $Q=(3,0)$, $R=(1,2)$.

* $Q - P = (2, 0)$, $R - P = (0, 2) \implies \Phi(u,v) = (1 + 2u,\ 2v)$ con jacobiano $|J| = \left|\det\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}\right| = \mathbf{4}$.
* Sobre el triángulo estándar $T^* = \{0 \le u \le 1,\ 0 \le v \le 1 - u\}$:
  $\int_0^1 \int_0^{1-u} (2u)\cdot 4\,dv\,du = 8\int_0^1 u(1-u)\,du = 8\left(\frac{1}{2} - \frac{1}{3}\right) = \mathbf{\frac{4}{3}}$

***

## Tipo 6.6 — Sumas de Riemann e Integración Numérica

*Frecuencia en examen: Ocasional*

* **Sumas de Riemann:** $\displaystyle\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n f\!\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx$.
  * *Ejemplo:* $\lim_{n\to\infty}\sum_{k=1}^n \frac{n}{n^2+k^2} = \int_0^1 \frac{dx}{1+x^2} = [\arctan x]_0^1 = \frac{\pi}{4}$.

:::note[Integración numérica (Orientaciones UD 6 vs. `Matematicas.pdf`)]
Las *Orientaciones oficiales de la UD 6* excluyen la integración numérica y **no entra en examen presencial sin calculadora**; no obstante, `Matematicas.pdf` (p. 19) aún menciona la Regla del Trapecio 1D/2D *(consulta `UD 6 §16.5` por si apareciera en alguna PEC)*.
:::

<div style="page-break-after: always;"></div>

# Ficha 07: Formulario de Derivadas, Integrales y Valores Exactos

*Hoja de consulta rápida para examen sin calculadora.*

***

## 1. Tabla de Derivadas y Regla de la Cadena

| Función $f(x)$   | Derivada $f'(x)$                     | Con cadena $u = u(x)$         |
| :--------------- | :----------------------------------- | :---------------------------- |
| $k$ (constante)  | $0$                                  | $0$                           |
| $x^n$            | $n x^{n-1}$                          | $n u^{n-1} u'$                |
| $\dfrac{1}{x}$   | $-\dfrac{1}{x^2}$                    | $-\dfrac{u'}{u^2}$            |
| $\dfrac{1}{u^n}$ | —                                    | $-\dfrac{n u'}{u^{n+1}}$      |
| $\sqrt{x}$       | $\dfrac{1}{2\sqrt{x}}$               | $\dfrac{u'}{2\sqrt{u}}$       |
| $e^x$            | $e^x$                                | $u' e^u$                      |
| $a^x$ ($a > 0$)  | $a^x \ln a$                          | $u' a^u \ln a$                |
| $\ln x$          | $\dfrac{1}{x}$                       | $\dfrac{u'}{u}$               |
| $\sin x$         | $\cos x$                             | $u' \cos u$                   |
| $\cos x$         | $-\sin x$                            | $-u' \sin u$                  |
| $\tan x$         | $\dfrac{1}{\cos^2 x} = 1 + \tan^2 x$ | $\dfrac{u'}{\cos^2 u}$        |
| $\arctan x$      | $\dfrac{1}{1 + x^2}$                 | $\dfrac{u'}{1 + u^2}$         |
| $\arcsin x$      | $\dfrac{1}{\sqrt{1 - x^2}}$          | $\dfrac{u'}{\sqrt{1 - u^2}}$  |
| $\arccos x$      | $-\dfrac{1}{\sqrt{1 - x^2}}$         | $-\dfrac{u'}{\sqrt{1 - u^2}}$ |

**Reglas:** $(f \cdot g)' = f'g + fg'$, $\qquad \left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$.

**Derivadas vectoriales frecuentes ($\mathbf{x}, \mathbf{a} \in \mathbb{R}^k$):**

* $\nabla(\|\mathbf{x}\|) = \nabla\!\left(\sqrt{x_1^2 + \dots + x_k^2}\right) = \dfrac{\mathbf{x}}{\|\mathbf{x}\|}$ ($\mathbf{x} \neq \mathbf{0}$).
* $\nabla(\mathbf{x}^T \mathbf{x}) = 2\mathbf{x}$, $\qquad \nabla^2(\mathbf{x}^T \mathbf{x}) = 2I_k$.
* $\nabla(\mathbf{x}^T \mathbf{a}) = \mathbf{a}$, $\qquad \nabla^2(\mathbf{x}^T \mathbf{a}) = 0$.

***

## 2. Tabla de Integrales Inmediatas y Métodos

| Integral                                  | Primitiva ($+ C$)                                |
| :---------------------------------------- | :----------------------------------------------- |
| $\int x^n\,dx$ ($n \neq -1$)              | $\dfrac{x^{n+1}}{n+1}$                           |
| $\int \dfrac{1}{x}\,dx$                   | $\ln\lvert x\rvert$                              |
| $\int \dfrac{u'}{u}\,dx$                  | $\ln\lvert u\rvert$                              |
| $\int u' u^n\,dx$ ($n \neq -1$)           | $\dfrac{u^{n+1}}{n+1}$                           |
| $\int e^{ax}\,dx$ ($a \neq 0$)            | $\dfrac{1}{a} e^{ax}$                            |
| $\int a^x\,dx$ ($a > 0, a \neq 1$)        | $\dfrac{a^x}{\ln a}$                             |
| $\int \ln x\,dx$ ($x > 0$)                | $x\ln x - x$                                     |
| $\int \sin(ax)\,dx$ ($a \neq 0$)          | $-\dfrac{1}{a}\cos(ax)$                          |
| $\int \cos(ax)\,dx$ ($a \neq 0$)          | $\dfrac{1}{a}\sin(ax)$                           |
| $\int \dfrac{1}{1 + x^2}\,dx$             | $\arctan x$                                      |
| $\int \dfrac{1}{a^2 + x^2}\,dx$ ($a > 0$) | $\dfrac{1}{a}\arctan\!\left(\dfrac{x}{a}\right)$ |
| $\int \dfrac{1}{\sqrt{1 - x^2}}\,dx$      | $\arcsin x$                                      |
| $\int \dfrac{u'}{\sqrt{u}}\,dx$           | $2\sqrt{u}$                                      |

* **Por partes:** $\displaystyle\int u\,dv = uv - \int v\,du$. Orden para elegir $u$ (**ALPES**): **A**rcos, **L**ogaritmos, **P**olinomios, **E**xponenciales, **S**eno/Coseno.
* **Racional $\frac{P}{Q}$:** si $\deg P \ge \deg Q$, divide antes. Factor cuadrático irreducible $\frac{Mx+N}{a^2+x^2}$ se separa en $\frac{M}{2}\frac{2x}{a^2+x^2}$ ($\ln$) $+$ $\frac{N}{a^2+x^2}$ ($\arctan$). Si el denominador es $ax^2 + bx + c$ con $b \neq 0$, tras ajustar el término $2ax + b$ para el $\ln$, **completa el cuadrado** $a\!\left(x + \frac{b}{2a}\right)^2 + \left(c - \frac{b^2}{4a}\right)$ para llegar al $\arctan$.

***

## 3. Logaritmos y Exponenciales

| Expresión   |     Valor     | Propiedad clave                                                |
| :---------- | :-----------: | :------------------------------------------------------------- |
| $\ln(1)$    |      $0$      | $\ln(ab) = \ln a + \ln b$                                      |
| $\ln(e)$    |      $1$      | $\ln(a/b) = \ln a - \ln b$                                     |
| $\ln(e^k)$  |      $k$      | $\ln(x^k) = k\ln x$ ($x > 0$); $\ln(x^2) = 2\ln\lvert x\rvert$ |
| $e^0$       |      $1$      | $e^{a+b} = e^a e^b$, $\ e^{-a} = 1/e^a$                        |
| $e^{\ln k}$ | $k$ ($k > 0$) | $a^b = e^{b\ln a}$ ($a > 0$)                                   |

***

## 4. Trigonometría Exacta e Identidades

### Ángulos en los ejes

|  $\alpha$ (rad)  |    Grados   | $\sin(\alpha)$ | $\cos(\alpha)$ | $\tan(\alpha)$ |
| :--------------: | :---------: | :------------: | :------------: | :------------: |
|        $0$       |  $0^\circ$  |       $0$      |       $1$      |       $0$      |
|  $\frac{\pi}{2}$ |  $90^\circ$ |       $1$      |       $0$      |    No existe   |
|       $\pi$      | $180^\circ$ |       $0$      |      $-1$      |       $0$      |
| $\frac{3\pi}{2}$ | $270^\circ$ |      $-1$      |       $0$      |    No existe   |
|      $2\pi$      | $360^\circ$ |       $0$      |       $1$      |       $0$      |

### Ángulos notables (1er cuadrante)

|  $\alpha$ (rad) |   Grados   |    $\sin(\alpha)$    |    $\cos(\alpha)$    |    $\tan(\alpha)$    |
| :-------------: | :--------: | :------------------: | :------------------: | :------------------: |
| $\frac{\pi}{6}$ | $30^\circ$ |     $\frac{1}{2}$    | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{3}}{3}$ |
| $\frac{\pi}{4}$ | $45^\circ$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ |          $1$         |
| $\frac{\pi}{3}$ | $60^\circ$ | $\frac{\sqrt{3}}{2}$ |     $\frac{1}{2}$    |      $\sqrt{3}$      |

### Signos por cuadrante e inversas

| Cuadrante |     Rango de $\alpha$    | $\sin$ | $\cos$ | $\tan$ |
| :-------: | :----------------------: | :----: | :----: | :----: |
|   **I**   |   $(0, \frac{\pi}{2})$   |   $+$  |   $+$  |   $+$  |
|   **II**  |  $(\frac{\pi}{2}, \pi)$  |   $+$  |   $-$  |   $-$  |
|  **III**  |  $(\pi, \frac{3\pi}{2})$ |   $-$  |   $-$  |   $+$  |
|   **IV**  | $(\frac{3\pi}{2}, 2\pi)$ |   $-$  |   $+$  |   $-$  |

* $\arctan(0) = 0$, $\ \arctan(1) = \frac{\pi}{4}$, $\ \arctan(-1) = -\frac{\pi}{4}$.
* $\arcsin(0) = 0$, $\ \arcsin(1) = \frac{\pi}{2}$, $\ \arcsin(-1) = -\frac{\pi}{2}$.
* $\arccos(1) = 0$, $\ \arccos(0) = \frac{\pi}{2}$, $\ \arccos(-1) = \pi$.

### Identidades usadas en exámenes

* $\sin^2 x + \cos^2 x = 1$, $\qquad \sin(-x) = -\sin x$, $\qquad \cos(-x) = \cos x$.
* $\sin(2x) = 2\sin x \cos x$.
* $\cos(2x) = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x$.

***

## 5. Valores Numéricos Aproximados (para comparar extremos sin calculadora)

| Constante | Valor aproximado |   Constante  | Valor aproximado |
| :-------: | :--------------: | :----------: | :--------------: |
|   $\pi$   |      $3.142$     |  $\sqrt{2}$  |      $1.414$     |
|  $\pi^2$  |      $9.870$     |  $\sqrt{3}$  |      $1.732$     |
|    $e$    |      $2.718$     |  $\sqrt{5}$  |      $2.236$     |
|  $\ln 2$  |      $0.693$     |    $\ln 3$   |      $1.099$     |
|   $1/e$   |      $0.368$     | $1/\sqrt{e}$ |      $0.607$     |
