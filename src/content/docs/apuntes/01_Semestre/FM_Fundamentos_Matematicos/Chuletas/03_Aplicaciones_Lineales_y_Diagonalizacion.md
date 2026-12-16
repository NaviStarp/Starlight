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

# 📙 Ficha 03: Aplicaciones Lineales y Diagonalización

***

## Tipo 3.1 — Evaluación por linealidad y Matriz asociada M(F; A, B)

### 🧭 Guía paso a paso

1. **Evaluar $F(\mathbf{v})$ por linealidad:** Expresa $\mathbf{v}$ como combinación lineal de los vectores cuyas imágenes ya conoces ($\mathbf{v} = \alpha_1 \mathbf{w}_1 + \dots + \alpha_n \mathbf{w}_n$), y aplica $F(\mathbf{v}) = \alpha_1 F(\mathbf{w}_1) + \dots + \alpha_n F(\mathbf{w}_n)$.
2. **Construir $M(F; A, B)$ directamente (Definición 5.1):**
   * Toma cada vector $\mathbf{a}_j$ de la base de salida $A = \{\mathbf{a}_1, \dots, \mathbf{a}_n\}$.
   * Calcula su imagen $F(\mathbf{a}_j)$.
   * Halla las **coordenadas** $F(\mathbf{a}_j)_B$ respecto de la base de llegada $B = \{\mathbf{b}_1, \dots, \mathbf{b}_m\}$.
   * Colócalas como **columnas**:
     $M(F; A, B) = \big( F(\mathbf{a}_1)_B \mid \dots \mid F(\mathbf{a}_n)_B \big) \in \mathcal{M}_{m \times n}$
3. **Ecuación de comprobación:** Para cualquier $\mathbf{v}$, se cumple $F(\mathbf{v})_B = M(F; A, B)\, \mathbf{v}_A$.

***

### ✅ Ejercicios resueltos (Tipo 3.1)

#### Resuelto A — $F$ dada sobre base no canónica en $\mathbb{R}^2$ (Febrero 2025, Modelo B — Ej. 2)

> **Enunciado:** $F: \mathbb{R}^2 \to \mathbb{R}^2$ lineal tal que $F(1,0) = (1,3)$ y $F(1,-1) = (1,0)$. Halle $F(5,4)$ y $M(F; A, B)$ para $A = \{(1,1), (0,-2)\}$ y $B = \{(0,2), (-1,0)\}$.

1. **Imagen $F(5,4)$:** Escribimos $(5,4) = \alpha(1,0) + \beta(1,-1) \implies \beta = -4,\ \alpha = 9$:
   $F(5,4) = 9 F(1,0) - 4 F(1,-1) = 9(1,3) - 4(1,0) = (5, 27)$
2. **Matriz $M(F; A, B)$:**
   * $(1,1) = 2(1,0) - 1(1,-1) \implies F(1,1) = 2(1,3) - (1,0) = (1,6) = 3(0,2) - 1(-1,0) \implies F(\mathbf{a}_1)_B = (3, -1)^T$.
   * $(0,-2) = -2(1,0) + 2(1,-1) \implies F(0,-2) = -2(1,3) + 2(1,0) = (0,-6) = -3(0,2) + 0(-1,0) \implies F(\mathbf{a}_2)_B = (-3, 0)^T$.
     $M(F; A, B) = \begin{pmatrix} 3 & -3 \\ -1 & 0 \end{pmatrix}$

#### Resuelto B — Aplicación con polinomios $\mathcal{P}_2 \to \mathbb{R}^2$ (PEC 2023-24 — Ej. 2)

> **Enunciado:** $F: \mathcal{P}_2 \to \mathbb{R}^2$, $F(p) = (p'(1), p(0))$, bases $A = \{x^2, -2x^2-2x+1, -1\}$ y $B = \{(0,1), (-1,0)\}$. Halle $M(F; A, B)$ y compruebe con $q(x) = -x^2 + 7$.

1. Imágenes de $A$ en base $B$:
   * $F(x^2) = (2, 0) = 0(0,1) - 2(-1,0) \implies (0, -2)^T$.
   * $F(-2x^2-2x+1) = (-6, 1) = 1(0,1) + 6(-1,0) \implies (1, 6)^T$.
   * $F(-1) = (0, -1) = -1(0,1) + 0(-1,0) \implies (-1, 0)^T$.
     $M(F; A, B) = \begin{pmatrix} 0 & 1 & -1 \\ -2 & 6 & 0 \end{pmatrix}$
2. Comprobación con $q(x) = -x^2 + 7$:
   * $-x^2+7 = \alpha x^2 + \beta(-2x^2-2x+1) + \gamma(-1) \implies \beta=0,\ \alpha=-1,\ \gamma=-7 \implies q_A = (-1, 0, -7)^T$.
   * $M(F; A, B)q_A = \begin{pmatrix} 0 & 1 & -1 \\ -2 & 6 & 0 \end{pmatrix}\begin{pmatrix}-1\\0\\-7\end{pmatrix} = \begin{pmatrix}7\\2\end{pmatrix}$.
   * Directamente: $F(q) = (q'(1), q(0)) = (-2, 7) = 7(0,1) + 2(-1,0) \implies F(q)_B = (7,2)^T$. ¡Coincide!

#### Resuelto C — Aplicación con integral en $\mathcal{P}_1 \to \mathbb{R}^3$ (PEC 2021-22 — Ej. 2)

> **Enunciado:** $F(p) = \left(\int_{-1}^0 p(s)\,ds,\ p(-2),\ 0\right)$, con $A = \{x+1, -2x\}$ y $B = \{(0,-1,0), (2,0,0), (0,0,-1)\}$.

* $F(x+1) = \left(\left[\frac{s^2}{2}+s\right]_{-1}^0,\ -1,\ 0\right) = \left(\frac{1}{2}, -1, 0\right) = 1\mathbf{b}_1 + \frac{1}{4}\mathbf{b}_2 + 0\mathbf{b}_3$.
* $F(-2x) = \left(\left[-s^2\right]_{-1}^0,\ 4,\ 0\right) = (1, 4, 0) = -4\mathbf{b}_1 + \frac{1}{2}\mathbf{b}_2 + 0\mathbf{b}_3$.
  $M(F; A, B) = \begin{pmatrix} 1 & -4 \\ \frac{1}{4} & \frac{1}{2} \\ 0 & 0 \end{pmatrix}$

***

## Tipo 3.2 — Cambio de bases en aplicaciones lineales

### 🧭 Guía paso a paso (Fórmula 5.2 / Proposición 5.1)

Si conocemos $M(F; A, B)$ y queremos $M(F; A', B')$:
$M(F; A', B') = M_{B \to B'} \; M(F; A, B) \; M_{A' \to A}$

* **Regla de lectura (de derecha a izquierda):** $A' \xrightarrow{M_{A'\to A}} A \xrightarrow{M(F;A,B)} B \xrightarrow{M_{B\to B'}} B'$.
* **Caso frecuente con canónica ($E_n, E_m$):** $M(F; A, B) = B^{-1} M(F; E_n, E_m) A$.

***

### ✅ Ejercicios resueltos (Tipo 3.2)

#### Resuelto A — Hallar $M(F; U, U)$ y $M(F; V, U)$ (Febrero 2022, Modelo A — Ej. 2.i)

> **Enunciado:** $F(\mathbf{u}_1) = -\mathbf{u}_1$, $F(\mathbf{u}_2) = \mathbf{u}_1 - \mathbf{u}_2$, $F(\mathbf{u}_3) = \mathbf{0}$, con $U = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ y $V = \{\mathbf{u}_2, \mathbf{u}_3, -\mathbf{u}_1\}$.

1. Por definición, $M(F; U, U) = \begin{pmatrix} -1 & 1 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$.
2. Aplicando $M(F; V, U) = M_{U\to U}\, M(F; U, U)\, M_{V\to U} = M(F; U, U)\, M_{V\to U}$, donde $M_{V\to U} = \begin{pmatrix} 0 & 0 & -1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$:
   $M(F; V, U) = \begin{pmatrix} -1 & 1 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 & -1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 1 \\ -1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$

#### Resuelto B — Hallar $M(F; B, A)$ dada $M(F; A, B)$ y $M_{A\to B}$ (Febrero 2024, Modelo A — Ej. 2.ii)

> **Enunciado:** $F(\mathbf{a}_1) = \mathbf{b}_1 - 2\mathbf{b}_2$, $F(\mathbf{a}_2) = \mathbf{b}_1 + \mathbf{b}_2$, con $\mathbf{a}_1 = 7\mathbf{b}_1 + \mathbf{b}_2$, $\mathbf{a}_2 = -\mathbf{b}_1 + \mathbf{b}_2$. Halle $M(F; B, A)$.

1. $M(F; A, B) = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}$ y $M_{A\to B} = \begin{pmatrix} 7 & -1 \\ 1 & 1 \end{pmatrix} \implies M_{B\to A} = (M_{A\to B})^{-1} = \begin{pmatrix} \frac{1}{8} & \frac{1}{8} \\ -\frac{1}{8} & \frac{7}{8} \end{pmatrix}$.
2. Fórmula ($A' = B,\ B' = A$):
   $M(F; B, A) = M_{B\to A}\, M(F; A, B)\, M_{B\to A} = \begin{pmatrix} \frac{1}{8} & \frac{1}{8} \\ -\frac{1}{8} & \frac{7}{8} \end{pmatrix} \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix} \begin{pmatrix} \frac{1}{8} & \frac{1}{8} \\ -\frac{1}{8} & \frac{7}{8} \end{pmatrix} = \begin{pmatrix} -\frac{3}{64} & \frac{13}{64} \\ -\frac{21}{64} & \frac{27}{64} \end{pmatrix}$

***

## Tipo 3.3 — Núcleo e Imagen (dimensión, base y ecuaciones)

### 🧭 Guía paso a paso

Sea $M = M(F; A, B) \in \mathcal{M}_{m \times n}$:

1. **$\ker F$ (en coordenadas de $A$):**
   * Resuelve $M \mathbf{x}_A = \mathbf{0}$.
   * **Ecuaciones implícitas:** las filas independientes de $M$ (o $\text{red}(M)$) igualadas a $0$.
   * **Dimensión y base:** $\dim(\ker F) = n - \text{rango}(M)$; parametriza las variables libres para obtener la base.
2. **$\text{Im}\, F$ (en coordenadas de $B$):**
   * $\dim(\text{Im}\, F) = \text{rango}(M)$ (comprueba el **Teorema de la dimensión**: $\dim(\ker F) + \dim(\text{Im}\, F) = n$).
   * **Base de $\text{Im}\, F$:** toma las columnas de $M$ correspondientes a las columnas pivote de $\text{red}(M)$.
   * **Ecuaciones implícitas de $\text{Im}\, F$:** usa el método de Tipo 2.3 (determinantes orlados o eliminación) sobre esa base.

***

### ✅ Ejercicios resueltos (Tipo 3.3)

#### Resuelto A — $\ker F$ en distintas bases $U$ y $V$ (Febrero 2022, Modelo A — Ej. 2.ii)

> **Enunciado:** Con $M(F;U,U)$ y $M(F;V,U)$ del Tipo 3.2 Resuelto A, halle $\dim(\ker F)$, implícitas y base en $U$ y en $V$.

* **En base $U$:** $M(F;U,U)\mathbf{u} = \mathbf{0} \iff \begin{cases} -u_1 + u_2 = 0 \\ -u_2 = 0 \end{cases} \iff u_1 = 0,\ u_2 = 0$ (implícitas).
  Luego $\ker F = \{(0, 0, u_3)_U\} = G[\{(0,0,1)_U\}]$, $\dim(\ker F) = 1$, base en $U$: $\{(0,0,1)\}$.
* **En base $V$:** $M(F;V,U)\mathbf{v} = \mathbf{0} \iff \begin{cases} v_1 + v_3 = 0 \\ -v_1 = 0 \end{cases} \iff v_1 = 0,\ v_3 = 0$ (implícitas).
  Luego $\ker F = \{(0, v_2, 0)_V\} = G[\{(0,1,0)_V\}]$, base en $V$: $\{(0,1,0)\}$.

#### Resuelto B — Ecuaciones implícitas de $\text{Im}\, F$ y $\ker F$ en $\mathcal{M}_2$ (PEC 2024-25 — Ej. 2)

> **Enunciado:** $F: \mathcal{M}_2 \to \mathcal{M}_2$, $F(X) = \frac{1}{2}(X + X^T)$, con $A = \left\{\begin{pmatrix}1&0\\1&0\end{pmatrix}, \begin{pmatrix}0&0\\1&1\end{pmatrix}, \begin{pmatrix}0&1\\0&1\end{pmatrix}, \begin{pmatrix}1&0\\0&3\end{pmatrix}\right\}$. Halle $M(F;A,A)$ e implícitas de $\ker F$ e $\text{Im}\, F$ en base $A$.

1. Calculando $F(\mathbf{a}_i)$ y sus coordenadas en $A$:
   * $F(\mathbf{a}_1) = \begin{pmatrix}1&1/2\\1/2&0\end{pmatrix} \implies (1, -\frac{1}{2}, \frac{1}{2}, 0)^T$; $\quad F(\mathbf{a}_2) = F(\mathbf{a}_3) = \begin{pmatrix}0&1/2\\1/2&1\end{pmatrix} \implies (0, \frac{1}{2}, \frac{1}{2}, 0)^T$; $\quad F(\mathbf{a}_4) = \mathbf{a}_4 \implies (0,0,0,1)^T$.
     $M(F; A, A) = \begin{pmatrix} 1 & 0 & 0 & 0 \\ -\frac{1}{2} & \frac{1}{2} & \frac{1}{2} & 0 \\ \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$
2. **$\text{Im}\, F$:** Cols. 1, 2 y 4 tienen menor $3\times 3$ no nulo ($\det = -\frac{1}{2} \neq 0$) y cols. 2 y 3 son iguales, luego $\dim(\text{Im}\, F) = 3$. Ecuación implícita ($4 - 3 = 1$):
   $\begin{vmatrix} 1 & 0 & 0 & x_1 \\ -\frac{1}{2} & \frac{1}{2} & 0 & x_2 \\ \frac{1}{2} & \frac{1}{2} & 0 & x_3 \\ 0 & 0 & 1 & x_4 \end{vmatrix} = 0 \iff x_1 + x_2 - x_3 = 0$
3. **$\ker F$:** $\dim(\ker F) = 4 - 3 = 1$ ($3$ ecuaciones implícitas). Resolviendo $M(F;A,A)\mathbf{x}_A = \mathbf{0}$:
   $x_1 = 0,\quad x_2 + x_3 = 0,\quad x_4 = 0$

***

## Tipo 3.4 — Diagonalización de matrices y potencias

### 🧭 Guía paso a paso

1. **Polinomio característico:** $p(\lambda) = |C - \lambda I| = 0 \implies$ halla todas las raíces $\lambda_i$ y su multiplicidad algebraica $m_i$. *(Comprobación: suma de autovalores $=$ traza de $C$; producto $=\det C$).*
2. **Criterio rápido:** Si hay $n$ autovalores reales **distintos**, es **diagonalizable** directamente (Prop. 7.3). Si hay alguna raíz **compleja no real**, **NO** es diagonalizable en $\mathbb{R}$.
3. **Si hay raíces repetidas ($m_i > 1$):** Para cada $\lambda_i$, halla una base del subespacio propio $\mathbb{E}_i = \ker(C - \lambda_i I)$ y su dimensión (multiplicidad geométrica):
   $d_i = \dim \mathbb{E}_i = n - \text{rango}(C - \lambda_i I)$
   * Es diagonalizable $\iff \dim \mathbb{E}_i = m_i$ para **todo** $\lambda_i$ (Teorema 7.1).
   * Si en algún $\lambda_i$ ocurre $\dim \mathbb{E}_i < m_i \implies$ **NO es diagonalizable**.
4. **Construir $D$ y $B$:**
   * $B$: coloca las bases de los $\mathbb{E}_i$ como **columnas** en un orden fijo (esa es la base $\mathcal{A}$ de autovectores).
   * $D$: matriz diagonal con los $\lambda_i$ en el **mismo orden** que sus autovectores en $B$.
   * Se verifica $D = B^{-1} C B \iff C = B D B^{-1}$.
5. **Potencias $C^k$:** $C^k = B D^k B^{-1}$ (donde $D^k$ eleva cada elemento diagonal a $k$).

***

### ✅ Ejercicios resueltos (Tipo 3.4)

#### Resuelto A — Matriz $4\times 4$ con autovalor triple diagonalizable (Febrero 2023, Modelo A — Ej. 2)

> **Enunciado:** Estudie si $B = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ -1 & 1 & 1 & -1 \\ -1 & 1 & 0 & 0 \end{pmatrix}$ es diagonalizable; halle $D$ y base de autovectores.

1. $p(\lambda) = |B - \lambda I| = (1-\lambda)^3(-\lambda) = 0 \implies \lambda_1 = 1\ (m_1 = 3),\quad \lambda_2 = 0\ (m_2 = 1)$.
2. **Para $\lambda_1 = 1$:** $B - I = \begin{pmatrix} 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ -1 & 1 & 0 & -1 \\ -1 & 1 & 0 & -1 \end{pmatrix}$ tiene rango $1 \implies \dim \mathbb{E}_1 = 4 - 1 = 3 = m_1$.
   Ecuación: $-x + y - t = 0 \implies y = x + t$. Base de $\mathbb{E}_1$: $\{(1,1,0,0),\ (0,1,0,1),\ (0,0,1,0)\}$.
3. **Para $\lambda_2 = 0$:** $B - 0I = B$ tiene rango $3 \implies \dim \mathbb{E}_2 = 4 - 3 = 1 = m_2$.
   Sistema: $x=0,\ y=0,\ z-t=0 \implies$ base de $\mathbb{E}_2$: $\{(0,0,1,1)\}$.
4. **Conclusión:** Coinciden todas las multiplicidades $\implies$ **Sí es diagonalizable**, con base $\{(1,1,0,0), (0,1,0,1), (0,0,1,0), (0,0,1,1)\}$ y $D = \text{diag}(1, 1, 1, 0)$.

#### Resuelto B — Matriz $2\times 2$ diagonalizable y potencia $C^7$ (Septiembre 2026, Modelo A — Ej. 2)

> **Enunciado:** Dada $C = \begin{pmatrix} -1 & -2 \\ 3 & 4 \end{pmatrix}$, halle $D$ y $B$ tal que $C = BDB^{-1}$, y calcule $C^7$.

1. $p(\lambda) = (-1-\lambda)(4-\lambda) + 6 = \lambda^2 - 3\lambda + 2 = (\lambda - 2)(\lambda - 1) = 0 \implies \lambda_1 = 2,\ \lambda_2 = 1$ (distintos $\implies$ diagonalizable).
2. **Subespacios propios:**
   * $\lambda_1 = 2$: $(C-2I)\mathbf{x}=\mathbf{0} \implies -3x-2y=0 \implies \mathbf{v}_1 = (-2, 3)^T$.
   * $\lambda_2 = 1$: $(C-I)\mathbf{x}=\mathbf{0} \implies -2x-2y=0 \implies \mathbf{v}_2 = (-1, 1)^T$.
3. $D = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} -2 & -1 \\ 3 & 1 \end{pmatrix}$, $B^{-1} = \begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix}$ ($\det B = 1$).
4. **Potencia $C^7$:**
   $C^7 = B D^7 B^{-1} = \begin{pmatrix} -2 & -1 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 128 & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix} = \begin{pmatrix} -256 & -1 \\ 384 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix} = \begin{pmatrix} -253 & -254 \\ 381 & 382 \end{pmatrix}$

#### Resuelto C — Ejemplo modelo de matriz NO diagonalizable

> **Caso típico:** Sea $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$.

* $p(\lambda) = (1-\lambda)^2(2-\lambda) = 0 \implies \lambda_1 = 1\ (m_1 = 2),\ \lambda_2 = 2\ (m_2 = 1)$.
* Para $\lambda_1 = 1$: $A - I = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ tiene **rango $2$**, luego $\dim \mathbb{E}_1 = 3 - 2 = 1 \neq 2 = m_1$.
* **Conclusión:** No existe base de autovectores, luego **$A$ no es diagonalizable**.
