---
title: 02_Espacios_Bases_Cambios_y_Subespacios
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
