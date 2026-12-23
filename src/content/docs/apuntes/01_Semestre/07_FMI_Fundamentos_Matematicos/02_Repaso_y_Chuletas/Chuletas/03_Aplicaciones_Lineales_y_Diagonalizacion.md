---
title: 03_Aplicaciones_Lineales_y_Diagonalizacion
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
  - algebra
---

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
