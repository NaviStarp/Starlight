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

# 📗 Ficha 02: Bases, Coordenadas, Cambios de Base y Subespacios

***

## Tipo 2.1 — Independencia lineal, bases y coordenadas

### 🧭 Guía paso a paso

1. **Para probar si $S = \{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ es L.I.:**
   * Plantea $\lambda_1 \mathbf{v}_1 + \dots + \lambda_k \mathbf{v}_k = \mathbf{0}$ y comprueba que $\lambda_1 = \dots = \lambda_k = 0$ es la única solución ($\iff \text{rango}(M) = k$).
   * **Caso cuadrado ($n$ vectores en un espacio de dimensión $n$):** por la Proposición 3.2, basta poner sus coordenadas en la base canónica por columnas (o filas) y comprobar que **$\det \neq 0$**. Si $\det \neq 0$, es automáticamente L.I. y **base**.
2. **En espacios abstractos ($\mathcal{P}_n$, $\mathcal{M}_{2}$):** usa el **isomorfismo canónico** (Prop. 4.3):
   * $a + bx + cx^2 \longleftrightarrow (a, b, c)^T$ (o $(c, b, a)^T$ según el orden fijado en la base canónica).
   * $\begin{pmatrix} a & b \\ c & d \end{pmatrix} \longleftrightarrow (a, b, c, d)^T$.
3. **Para hallar las coordenadas $\mathbf{q}_A = (\alpha, \beta, \dots)$ respecto de $A = \{\mathbf{a}_1, \dots, \mathbf{a}_n\}$:**
   * Plantea $\mathbf{q} = \alpha \mathbf{a}_1 + \beta \mathbf{a}_2 + \dots$
   * Agrupa coeficientes (de $1, x, x^2$ o de cada posición de la matriz), iguala componente a componente y resuelve el sistema lineal.

***

### ✅ Ejercicios resueltos (Tipo 2.1)

#### Resuelto A — Coordenadas en polinomios $\mathcal{P}_2$ (PEC 2022-23 — Ej. 2.i)

> **Enunciado:** Calcule las coordenadas de $q(x) = -x^2 + x$ respecto de $A = \{a_1, a_2, a_3\} = \{-1+x^2,\ -5+2x,\ -x^2\}$.

Planteamos $q(x) = \alpha a_1(x) + \beta a_2(x) + \gamma a_3(x)$:
$-x^2 + x = \alpha(-1 + x^2) + \beta(-5 + 2x) + \gamma(-x^2) = (\alpha - \gamma)x^2 + (2\beta)x + (-\alpha - 5\beta)$
Igualando coeficientes de $x^2$, $x$ y término independiente:
$\begin{cases} \alpha - \gamma = -1 \\ 2\beta = 1 \\ -\alpha - 5\beta = 0 \end{cases} \implies \beta = \frac{1}{2},\quad \alpha = -5\beta = -\frac{5}{2},\quad \gamma = \alpha + 1 = -\frac{3}{2}$
$\mathbf{q}_A = \left(-\frac{5}{2},\ \frac{1}{2},\ -\frac{3}{2}\right)$

#### Resuelto B — Coordenadas en matrices $\mathcal{M}_2$ (Febrero 2022, Modelo B — Ej. 2.i)

> **Enunciado:** En $\mathcal{M}_2$, dadas $A = \left\{\begin{pmatrix}0&0\\0&-1\end{pmatrix}, \begin{pmatrix}0&1\\0&0\end{pmatrix}, \begin{pmatrix}2&0\\0&0\end{pmatrix}, \begin{pmatrix}0&0\\1&0\end{pmatrix}\right\}$ y $B = \left\{\begin{pmatrix}0&1\\1&0\end{pmatrix}, \begin{pmatrix}1&0\\0&1\end{pmatrix}, \begin{pmatrix}0&0\\-2&0\end{pmatrix}, \begin{pmatrix}0&0\\0&2\end{pmatrix}\right\}$, halle las coordenadas de $C = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}$ respecto de $A$ y de $B$.

1. **Respecto de $A$:** $C = \alpha_1 \begin{pmatrix}0&0\\0&-1\end{pmatrix} + \alpha_2 \begin{pmatrix}0&1\\0&0\end{pmatrix} + \alpha_3 \begin{pmatrix}2&0\\0&0\end{pmatrix} + \alpha_4 \begin{pmatrix}0&0\\1&0\end{pmatrix} = \begin{pmatrix} 2\alpha_3 & \alpha_2 \\ \alpha_4 & -\alpha_1 \end{pmatrix}$
   Igualando: $2\alpha_3 = 1,\ \alpha_2 = 0,\ \alpha_4 = 2,\ -\alpha_1 = -1 \implies C_A = \left(1,\ 0,\ \frac{1}{2},\ 2\right)$.
2. **Respecto de $B$:** $C = \beta_1 \begin{pmatrix}0&1\\1&0\end{pmatrix} + \beta_2 \begin{pmatrix}1&0\\0&1\end{pmatrix} + \beta_3 \begin{pmatrix}0&0\\-2&0\end{pmatrix} + \beta_4 \begin{pmatrix}0&0\\0&2\end{pmatrix} = \begin{pmatrix} \beta_2 & \beta_1 \\ \beta_1 - 2\beta_3 & \beta_2 + 2\beta_4 \end{pmatrix}$
   Igualando: $\beta_2 = 1,\ \beta_1 = 0,\ 0 - 2\beta_3 = 2 \implies \beta_3 = -1,\ 1 + 2\beta_4 = -1 \implies \beta_4 = -1$:
   $C_B = (0,\ 1,\ -1,\ -1)$

***

## Tipo 2.2 — Matrices de cambio de base

### 🧭 Guía paso a paso (Convención oficial UNED)

:::note[Regla de oro de $M_{A \to B}$

* $M_{A \to B}$ tiene por **columnas** las coordenadas de los vectores de la base **de salida ($A$)** respecto de la base **de llegada ($B$)**:
  $M_{A \to B} = \big((\mathbf{a}_1)_B \mid \dots \mid (\mathbf{a}_n)_B\big)$
* Transforma coordenadas de $A$ en coordenadas de $B$:
  $\mathbf{x}_B = M_{A \to B}\, \mathbf{x}_A$
* Si $A$ y $B$ vienen dadas en base canónica $E$ (colocando sus vectores como columnas de matrices $A$ y $B$):
  $M_{A \to E} = A, \qquad M_{E \to B} = B^{-1}, \qquad \boxed{M_{A \to B} = B^{-1} A}, \qquad \boxed{M_{B \to A} = (M_{A \to B})^{-1} = A^{-1} B}$

:::

***

### ✅ Ejercicios resueltos (Tipo 2.2)

#### Resuelto A — Formato 1: Bases explícitas en canónica (Febrero 2026, Modelo A — Ej. 1)

> **Enunciado:** En $\mathbb{R}^3$, $A = \{(1,1,0), (0,1,1), (1,0,1)\}$ y $B = \{(1,0,0), (1,1,0), (1,1,1)\}$. Pruebe que son bases y halle $M_{A\to B}$ y $M_{B\to A}$.

1. **Probar que son bases (Prop. 3.2):** Colocamos sus vectores por columnas:
   $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} \implies |A| = 2 \neq 0; \qquad B = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} \implies |B| = 1 \neq 0$
   Al tener determinante no nulo en $\mathbb{R}^3$, ambas son bases.
2. **Calcular $M_{A \to B} = B^{-1} A$:**
   $B^{-1} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix} \implies M_{A \to B} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix}$
3. **Calcular $M_{B \to A} = (M_{A \to B})^{-1}$:** (por adjunta o Gauss-Jordan; $\det(M_{A\to B}) = 2$):
   $M_{B \to A} = \begin{pmatrix} \frac{1}{2} & 1 & \frac{1}{2} \\ -\frac{1}{2} & 0 & \frac{1}{2} \\ \frac{1}{2} & 0 & \frac{1}{2} \end{pmatrix}$

#### Resuelto B — Formato 2: Relación directa entre bases sin conocer $A$ en canónica (Febrero 2026, Modelo B — Ej. 1)

> **Enunciado:** En $\mathbb{R}^3$, $A = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ y $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = \{(1,1,0), (0,1,2), (2,3,1)\}$ verifican $\mathbf{v}_1 = -\mathbf{u}_2 + \mathbf{u}_3$, $\mathbf{v}_2 = \mathbf{u}_1 + \mathbf{u}_2 - \mathbf{u}_3$, $\mathbf{v}_3 = -2\mathbf{u}_1 - \mathbf{u}_2 + 2\mathbf{u}_3$. Calcule las coordenadas de $\mathbf{v} = (3,2,1)$ respecto de $B$ y respecto de $A$.

1. **Coordenadas $\mathbf{v}_B = (\alpha, \beta, \gamma)^T$:**
   $\alpha(1,1,0) + \beta(0,1,2) + \gamma(2,3,1) = (3,2,1) \implies \begin{cases} \alpha + 2\gamma = 3 \\ \alpha + \beta + 3\gamma = 2 \\ 2\beta + \gamma = 1 \end{cases} \implies \alpha = 9,\ \beta = 2,\ \gamma = -3$
   Luego $\mathbf{v}_B = (9, 2, -3)^T$.
2. **Coordenadas $\mathbf{v}_A$ usando $M_{B \to A}$:**
   Las relaciones del enunciado nos dan directamente las columnas de $M_{B \to A}$ (los $\mathbf{v}_i$ en base $A$):
   $M_{B \to A} = \begin{pmatrix} 0 & 1 & -2 \\ -1 & 1 & -1 \\ 1 & -1 & 2 \end{pmatrix} \implies \mathbf{v}_A = M_{B \to A}\, \mathbf{v}_B = \begin{pmatrix} 0 & 1 & -2 \\ -1 & 1 & -1 \\ 1 & -1 & 2 \end{pmatrix} \begin{pmatrix} 9 \\ 2 \\ -3 \end{pmatrix} = \begin{pmatrix} 8 \\ -4 \\ 1 \end{pmatrix}$

***

## Tipo 2.3 — Subespacios: paramétricas, implícitas e intersección

### 🧭 Guía paso a paso

Sea $W \subset \mathbb{R}^n$ de dimensión $k = \dim W$ (o en un espacio de dimensión $n$ trabajando por coordenadas respecto a una base $A$):

1. **De generadores $G[S]$ a Base y Paramétricas:**
   * Extrae un subconjunto L.I. $\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ (por filas con Gauss o buscando menores no nulos).
   * **Paramétricas ($k$ parámetros):** $\mathbf{x} = \lambda_1 \mathbf{v}_1 + \dots + \lambda_k \mathbf{v}_k$.
2. **De Paramétricas/Base a Implícitas ($n - k$ ecuaciones independientes):**
   * **Método 1 (Eliminar parámetros):** Despeja $\lambda_1, \dots, \lambda_k$ de $k$ ecuaciones y sustituye en las $n - k$ restantes.
   * **Método 2 (Determinante / Rango, Sección 3.5.3):** Forma la matriz $(\mathbf{v}_1 \mid \dots \mid \mathbf{v}_k \mid \mathbf{x})$. Localiza un menor de orden $k$ no nulo y **órlao** con la columna $\mathbf{x}$ y cada una de las $n-k$ filas sobrantes; iguala cada determinante $(k+1)\times(k+1)$ a $0$. *(Si $k = n-1$, es un único determinante $n\times n = 0$).*
3. **De Implícitas a Paramétricas y Base:**
   * Resuelve el sistema homogéneo $C\mathbf{x} = \mathbf{0}$ por Gauss-Jordan. Si $\text{rango}(C) = r$, quedan $k = n - r$ incógnitas libres $\lambda_i$, y los vectores que las multiplican forman una **base**.
4. **Intersección de subespacios ($E_1 \cap E_2$):**
   * Pasa ambos a **ecuaciones implícitas**, **junta todas las ecuaciones** en un único sistema y elimina las redundantes (Gauss).

***

### ✅ Ejercicios resueltos (Tipo 2.3)

#### Resuelto A — Paramétricas e implícitas en $\mathbb{R}^4$ (Septiembre 2022, Modelo A — Ej. 2.i)

> **Enunciado:** Sea $W = G[(1, 0, 0, 1), (0, -1, 0, 1)] \subset \mathbb{R}^4$. Calcule ecuaciones paramétricas e implícitas.

1. Los 2 vectores son L.I. (no proporcionales) $\implies \dim W = 2$.
2. **Paramétricas:** $(x_1, x_2, x_3, x_4) = \lambda_1(1,0,0,1) + \lambda_2(0,-1,0,1) \implies \begin{cases} x_1 = \lambda_1 \\ x_2 = -\lambda_2 \\ x_3 = 0 \\ x_4 = \lambda_1 + \lambda_2 \end{cases}$
3. **Implícitas ($4 - 2 = 2$ ecuaciones):**
   * *Por eliminación:* $\lambda_1 = x_1,\ \lambda_2 = -x_2$, sustituimos en las otras dos: $x_3 = 0$ y $x_4 = x_1 - x_2 \iff x_1 - x_2 - x_4 = 0$.
   * *Por determinantes (orlando el menor de las 2 primeras filas):*
     $\begin{vmatrix} 1 & 0 & x_1 \\ 0 & -1 & x_2 \\ 0 & 0 & x_3 \end{vmatrix} = -x_3 = 0 \implies x_3 = 0; \qquad \begin{vmatrix} 1 & 0 & x_1 \\ 0 & -1 & x_2 \\ 1 & 1 & x_4 \end{vmatrix} = -x_4 + x_1 - x_2 = 0 \implies x_1 - x_2 - x_4 = 0$

#### Resuelto B — Subespacio de polinomios en coordenadas de una base $A$ (PEC 2022-23 — Ej. 2.ii)

> **Enunciado:** Con $q(x)=-x^2+x$ y $A=\{a_1,a_2,a_3\}=\{-1+x^2,-5+2x,-x^2\}$ (del Tipo 2.1 Resuelto A, donde $q_A = (-\frac{5}{2}, \frac{1}{2}, -\frac{3}{2})$), halle paramétricas e implícitas de $V = G[\{q, a_1\}] \subset \mathcal{P}_2$ en coordenadas respecto de $A$.

1. En coordenadas de $A$: $q_A = (-\frac{5}{2}, \frac{1}{2}, -\frac{3}{2})$ y $(a_1)_A = (1, 0, 0)$. Son L.I. $\implies \dim V = 2$.
2. **Paramétricas (en coordenadas $(y_1, y_2, y_3)$ respecto de $A$):**
   $y_1 = -\frac{5}{2}\lambda_1 + \lambda_2, \qquad y_2 = \frac{1}{2}\lambda_1, \qquad y_3 = -\frac{3}{2}\lambda_1$
3. **Implícitas ($3 - 2 = 1$ ecuación):**
   $\begin{vmatrix} y_1 & -\frac{5}{2} & 1 \\ y_2 & \frac{1}{2} & 0 \\ y_3 & -\frac{3}{2} & 0 \end{vmatrix} = 1\cdot\left(-\frac{3}{2}y_2 - \frac{1}{2}y_3\right) = 0 \iff 3y_2 + y_3 = 0$

#### Resuelto C — Intersección de subespacios $E_1 \cap E_2$ (PED 2010)

> **Enunciado:** Sean $E_1 = \{(x,y,z)\in\mathbb{R}^3 : x - y + z = 0\}$ y $E_2 = G[\{(0,1,0), (1,1,0)\}]$. Halle las implícitas de $E_1 \cap E_2$.

1. Ecuación implícita de $E_2$: $\begin{vmatrix} 0 & 1 & x \\ 1 & 1 & y \\ 0 & 0 & z \end{vmatrix} = -z = 0 \implies z = 0$.
2. **Intersección:** juntamos las implícitas de ambos:
   $E_1 \cap E_2 = \{(x,y,z) \in \mathbb{R}^3 : x - y + z = 0,\ z = 0\} \quad (\text{equiv. } x - y = 0,\ z = 0)$
