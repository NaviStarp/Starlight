---
title: UD 2. Espacio de Coordenadas Rn
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - fmi
  - algebra
  - ud2
---

# 📐 UD 2. Espacio de Coordenadas $\mathbb{R}^n$

:::note[Orientación de la Unidad (Capítulos 2 y 3)]
Estudia las **combinaciones lineales**, la **independencia lineal**, el **Teorema de Rouché-Frobenius** (incluyendo $\ker A$), los **subespacios vectoriales**, las **bases y coordenadas**, las **matrices de cambio de base** y el paso entre **ecuaciones paramétricas e implícitas**.
:::

***

## Capítulo 2: Combinaciones Lineales en $\mathbb{R}^n$ y Sistemas Lineales

### 2.1 El conjunto $\mathbb{R}^n$ y sus operaciones vectoriales

$$
\mathbb{R}^n = \{(x_1, \dots, x_n) : x_1, \dots, x_n \in \mathbb{R}\}
$$

Sus operaciones naturales (como vectores columna $\mathbf{x} \in \mathcal{M}_{n \times 1}$) son:

* **Suma:** $(x_1, \dots, x_n) + (y_1, \dots, y_n) = (x_1 + y_1, \dots, x_n + y_n)$
* **Producto por escalar ($\lambda \in \mathbb{R}$):** $\lambda \cdot (x_1, \dots, x_n) = (\lambda x_1, \dots, \lambda x_n)$

### 2.2 Combinaciones lineales y notación vector columna

Un vector $\mathbf{b} \in \mathbb{R}^n$ es **combinación lineal** de los vectores $\{\mathbf{a}_1, \dots, \mathbf{a}_k\} \subset \mathbb{R}^n$ si existen escalares $x_1, \dots, x_k \in \mathbb{R}$ tales que:

$$
\mathbf{b} = x_1 \mathbf{a}_1 + x_2 \mathbf{a}_2 + \dots + x_k \mathbf{a}_k
$$

**Conexión clave con matrices:** Si formamos la matriz $A = (\mathbf{a}_1 \mid \mathbf{a}_2 \mid \dots \mid \mathbf{a}_k) \in \mathcal{M}_{n \times k}$ colocando cada vector como **columna**, entonces la ecuación anterior es exactamente el sistema lineal:

$$
A \mathbf{x} = \mathbf{b}, \qquad \mathbf{x} = (x_1, \dots, x_k)^T
$$

### 2.3 Independencia lineal y Rango

* Un sistema de vectores $\{\mathbf{a}_1, \dots, \mathbf{a}_k\} \subset \mathbb{R}^n$ es **linealmente independiente (L.I.)** si la única combinación lineal igual al vector nulo es la trivial:

  $$
  \lambda_1 \mathbf{a}_1 + \dots + \lambda_k \mathbf{a}_k = \mathbf{0} \implies \lambda_1 = \lambda_2 = \dots = \lambda_k = 0
  $$

  Si existe alguna solución con algún $\lambda_i \neq 0$, es **linealmente dependiente (L.D.)** (alguno es combinación lineal de los demás).
* **Rango de un conjunto de vectores:** Es igual al **rango de la matriz $A$** formada por ellos (en columnas o en filas).
* **Criterios prácticos:**
  1. $\{\mathbf{a}_1, \dots, \mathbf{a}_k\}$ son L.I. $\iff \text{rango}(A) = k$ ($\iff$ todas las columnas de $\text{red}(A)$ tienen pivote).
  2. Si $k > n$ en $\mathbb{R}^n$, los vectores son **siempre L.D.**
  3. **Caso cuadrado ($k = n$ en $\mathbb{R}^n$):** $n$ vectores en $\mathbb{R}^n$ son L.I. $\iff \det(A) \neq 0$.

### 2.4 Sistemas lineales y Teorema de Rouché-Frobenius (Teorema 2.1)

Dado el sistema $A\mathbf{x} = \mathbf{b}$ con $A \in \mathcal{M}_{m \times n}$ y matriz ampliada $(A \mid \mathbf{b}) \in \mathcal{M}_{m \times (n+1)}$:

| Condición sobre rangos                                      | Clasificación                      | Soluciones                                                      |
| :---------------------------------------------------------- | :--------------------------------- | :-------------------------------------------------------------- |
| $\text{rango}(A) \neq \text{rango}(A \mid \mathbf{b})$      | **Sistema Incompatible (SI)**      | Sin solución ($\mathbf{b}$ no es comb. lineal de cols. de $A$). |
| $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = n$     | **Compatible Determinado (SCD)**   | **Única solución.**                                             |
| $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = r < n$ | **Compatible Indeterminado (SCI)** | Infinitas soluciones con **$n - r$ parámetros libres**.         |

**Estructura afín del conjunto solución y núcleo ($\ker A$):**
Cuando el sistema $A\mathbf{x} = \mathbf{b}$ es compatible, toda solución se descompone como:

$$
\text{Sol}(A, \mathbf{b}) = \mathbf{x}_p + \ker A = \{\mathbf{x}_p + \mathbf{h} : \mathbf{h} \in \ker A\}
$$

donde:

* $\mathbf{x}_p$ es una **solución particular** del sistema completo (obtenida p. ej. poniendo todos los parámetros libres $= 0$).
* $\ker A = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\}$ es el **núcleo** (o espacio solución del sistema homogéneo asociado), que es un subespacio vectorial de dimensión $\dim(\ker A) = n - \text{rango}(A)$.

#### Ejemplo real (PEC 2023-24 — Ej. 1)

Se da $\text{red}(A) = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{pmatrix}$, $P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ ($PA = \text{red}(A)$) y $\mathbf{b} = (1, 0, -3)^T$.

* $P\mathbf{b} = (-2, -3, -3)^T$. El sistema equivalente $\text{red}(A)\mathbf{x} = P\mathbf{b}$ da:

  $$
  x_1 = -2,\quad x_2 = -3 - 3x_4,\quad x_3 = -3 - 2x_4
  $$

* Tomando $x_4 = \lambda$:

  $$
  \text{Sol}(A, \mathbf{b}) = (-2, -3, -3, 0) + \lambda(0, -3, -2, 1) \implies \ker A = G[\{(0, -3, -2, 1)\}]
  $$

***

## Capítulo 3: Estructura Vectorial de $\mathbb{R}^n$

### 3.1 y 3.2 Subespacios vectoriales de $\mathbb{R}^n$

Un subconjunto no vacío $W \subset \mathbb{R}^n$ es un **subespacio vectorial** si es cerrado bajo las operaciones vectoriales.

:::note[Teorema de Caracterización (Teorema 3.1)]
$W \subset \mathbb{R}^n$ ($W \neq \emptyset$) es subespacio vectorial $\iff$ para todo $\mathbf{u}, \mathbf{v} \in W$ y $\alpha, \beta \in \mathbb{R}$:

$$
\alpha \mathbf{u} + \beta \mathbf{v} \in W
$$

*(Consecuencia inmediata: si $\mathbf{0} \notin W$, entonces $W$ **no** es subespacio vectorial).*

:::

* **Subespacio generado (Proposición 3.1):** El conjunto de todas las combinaciones lineales de $S = \{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ es siempre un subespacio vectorial, denotado $G[S]$ o $G[\{\mathbf{v}_1, \dots, \mathbf{v}_k\}]$. Además, todo subespacio de $\mathbb{R}^n$ está generado por un conjunto finito de vectores.
* **Operaciones con subespacios:**
  * **Intersección ($E_1 \cap E_2$):** Es siempre subespacio. Sus ecuaciones implícitas se obtienen **uniendo las ecuaciones implícitas** de $E_1$ y de $E_2$.
  * **Suma ($E_1 + E_2$):** Es siempre subespacio. Un sistema generador suyo se obtiene **uniendo los generadores** de $E_1$ y de $E_2$.
  * **Fórmula de Grassmann:** $\dim(E_1 + E_2) = \dim E_1 + \dim E_2 - \dim(E_1 \cap E_2)$.

### 3.3 Sistemas generadores, Bases y Dimensión

Un conjunto $B = \{\mathbf{b}_1, \dots, \mathbf{b}_k\} \subset W$ es una **base** de $W$ si:

1. $B$ es **sistema generador** de $W$ ($W = G[B]$), **y**
2. $B$ es **linealmente independiente**.

* **Teorema de la base (Teorema 3.2):** Todas las bases de un subespacio $W$ tienen el mismo número de vectores, llamado **dimensión** ($\dim W$). Por convenio $\dim\{\mathbf{0}\} = 0$ y $\dim \mathbb{R}^n = n$.
* **Proposición 3.2 (criterio rápido en $\mathbb{R}^n$):** Cualquier conjunto de $n$ vectores L.I. en $\mathbb{R}^n$ es base de $\mathbb{R}^n$ ($\iff$ el determinante de la matriz formada por los $n$ vectores es $\neq 0$).
* **Coordenadas respecto a una base:** Si $B = \{\mathbf{b}_1, \dots, \mathbf{b}_k\}$ es base de $W$, todo $\mathbf{v} \in W$ se escribe de **forma única** como:

  $$
  \mathbf{v} = \lambda_1 \mathbf{b}_1 + \dots + \lambda_k \mathbf{b}_k \implies \mathbf{v}_B = (\lambda_1, \dots, \lambda_k)^T
  $$

  *(Si no se indica base, los vectores de $\mathbb{R}^n$ vienen en la **base canónica** $E = \{\mathbf{e}_1, \dots, \mathbf{e}_n\}$).*

***

### 3.4 Matrices de Cambio de Base

:::note[¡Cuidado con la notación UNED de $M_{A \to B}$!]
En las Unidades Didácticas de FMI, la matriz de cambio de base de $A$ a $B$ ($M_{A \to B}$) es la matriz que transforma las **coordenadas en base $A$** en las **coordenadas en base $B$**:

$$
\mathbf{x}_B = M_{A \to B}\, \mathbf{x}_A
$$

Sus **columnas** son las coordenadas de los vectores de la base **de partida ($A$)** expresados respecto a la base **de llegada ($B$)**:

$$
M_{A \to B} = \big( (\mathbf{a}_1)_B \mid (\mathbf{a}_2)_B \mid \dots \mid (\mathbf{a}_n)_B \big)
$$

:::

#### Reglas de oro y Proposición 3.5

1. **Con la base canónica $E$:**
   * $M_{A \to E} = A$ (la matriz que tiene por **columnas** los vectores de $A$).
   * $M_{E \to A} = (M_{A \to E})^{-1} = A^{-1}$.
2. **Entre dos bases cualesquiera $A$ y $B$ (Proposición 3.5):**

   $$
   M_{A \to B} = M_{E \to B}\, M_{A \to E} = B^{-1} A
   $$

   *(Leyendo los subíndices de derecha a izquierda: $A \to E \to B$).*
3. **Cambio inverso:**

   $$
   M_{B \to A} = (M_{A \to B})^{-1}
   $$

#### Ejemplo real de Examen (Febrero 2026, Modelo A — Ej. 1)

Dadas las bases de $\mathbb{R}^3$:
$A = \{(1,1,0), (0,1,1), (1,0,1)\}$ y $B = \{(1,0,0), (1,1,0), (1,1,1)\}$.

1. **¿Son bases?** Ponemos sus vectores por columnas:

   $$
   M_{A \to E} = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}, \quad |M_{A\to E}| = 2 \neq 0; \qquad M_{B \to E} = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}, \quad |M_{B\to E}| = 1 \neq 0
   $$

   Por la Prop. 3.2, ambas son bases de $\mathbb{R}^3$.
2. **Matrices de cambio de base:**

   $$
   M_{E \to B} = B^{-1} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix} \implies M_{A \to B} = B^{-1} A = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix}
   $$

   $$
   M_{B \to A} = (M_{A \to B})^{-1} = \begin{pmatrix} \frac{1}{2} & 1 & \frac{1}{2} \\ -\frac{1}{2} & 0 & \frac{1}{2} \\ \frac{1}{2} & 0 & \frac{1}{2} \end{pmatrix}
   $$

*(Caso especial de examen, Febrero 2020 / Febrero 2026 Modelo B: si te dan directamente $\mathbf{v}_i$ expresado en combinación lineal de $\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$, esas combinaciones lineales ya te dan directamente las columnas de $M_{V \to U}$, sin necesidad de conocer los vectores $\mathbf{u}_i$ en base canónica).*

***

### 3.5 Ecuaciones Paramétricas e Implícitas de Subespacios

Sea $W \subset \mathbb{R}^n$ un subespacio de dimensión $k = \dim W$ con base $\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$:

* **Ecuaciones paramétricas ($k$ parámetros $\lambda_1, \dots, \lambda_k$):**

  $$
  \mathbf{x} = \lambda_1 \mathbf{v}_1 + \dots + \lambda_k \mathbf{v}_k \iff \begin{cases} x_1 = \lambda_1 v_{11} + \dots + \lambda_k v_{k1} \\ \vdots \\ x_n = \lambda_1 v_{1n} + \dots + \lambda_k v_{kn} \end{cases}
  $$

* **Ecuaciones implícitas (cartesianas):** sistema homogéneo de **$n - k$ ecuaciones independientes**:

  $$
  C\mathbf{x} = \mathbf{0} \iff \begin{cases} c_{11}x_1 + \dots + c_{1n}x_n = 0 \\ \vdots \\ c_{n-k,1}x_1 + \dots + c_{n-k,n}x_n = 0 \end{cases}
  $$

#### Conversión 1: De Paramétricas (o Generadores) $\longrightarrow$ Implícitas

1. Primero extrae una **base** $\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ (eliminando vectores dependientes). Sabrás cuántas ecuaciones independientes necesitas: **$n - k$**.
2. **Método A (Eliminación de parámetros):** Despeja $\lambda_1, \dots, \lambda_k$ de $k$ ecuaciones y sustituye en las $n - k$ restantes.
3. **Método B (Por determinantes / rango, Sección 3.5.3):** Un vector $\mathbf{x} = (x_1, \dots, x_n)^T$ pertenece a $W$ si y solo si el rango de la matriz $(\mathbf{v}_1 \mid \dots \mid \mathbf{v}_k \mid \mathbf{x})$ sigue siendo $k$.
   * Si $k = n - 1$ (hiperplano, ej. plano en $\mathbb{R}^3$), basta un **único determinante** $(n \times n) = 0$.
   * En general, elige un menor de orden $k$ no nulo en $(\mathbf{v}_1 \mid \dots \mid \mathbf{v}_k)$ e **órlao** con la columna $\mathbf{x}$ y cada una de las $n-k$ filas restantes; igualando cada determinante $(k+1)\times(k+1)$ a $0$ obtienes directamente las $n-k$ ecuaciones implícitas independientes.

#### Ejemplo real (Septiembre 2022 Modelo A — Ej. 2.i)

Sea $W = G[\{(1, 0, 0, 1), (0, -1, 0, 1)\}] \subset \mathbb{R}^4$.

* Los dos vectores son L.I., luego $\dim W = 2$.
* **Paramétricas:** $x_1 = \lambda_1,\quad x_2 = -\lambda_2,\quad x_3 = 0,\quad x_4 = \lambda_1 + \lambda_2$.
* **Implícitas:** Necesitamos $n - k = 4 - 2 = 2$ ecuaciones. Eliminando $\lambda_1 = x_1$ y $\lambda_2 = -x_2$:

  $$
  x_3 = 0, \qquad x_1 - x_2 - x_4 = 0
  $$

  *(Con el método del determinante, usando las dos primeras filas como pivotes y orlando con fila 3 y fila 4 se obtienen exactamente las mismas ecuaciones).*

#### Conversión 2: De Implícitas $\longrightarrow$ Paramétricas y Base

1. Resuelve el sistema homogéneo $C\mathbf{x} = \mathbf{0}$ por Gauss-Jordan.
2. Si $\text{rango}(C) = r$, quedan $k = n - r$ incógnitas libres que se nombran $\lambda_1, \dots, \lambda_k$.
3. Despeja las incógnitas principales en función de $\lambda_1, \dots, \lambda_k$ (eso son las **paramétricas**).
4. Los vectores coeficientes de cada $\lambda_i$ forman automáticamente una **base** de $W$.
