---
title: UD 3. Espacios Vectoriales y Aplicaciones Lineales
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
  - ud3
---

# 📐 UD 3. Espacios Vectoriales y Aplicaciones Lineales

:::note[Orientación de la Unidad (Capítulos 4, 5, 6 y 7)]
Generaliza los conceptos de $\mathbb{R}^n$ a cualquier **espacio vectorial** (polinomios, matrices, funciones) mediante el **isomorfismo canónico**, estudia las **aplicaciones lineales** y sus **matrices asociadas** (incluyendo cambios de base, núcleo, imagen y teorema de la dimensión) y concluye con la **diagonalización de matrices** (autovalores, autovectores y potencias).
:::

***

## Capítulo 4: Espacios Vectoriales Generales y Aplicaciones Lineales

### 4.1 Espacios vectoriales generales $(V, +, \cdot)$

Un conjunto $V$ con una suma interna $+$ y un producto por escalares de $\mathbb{R}$ es un **espacio vectorial** si $(V, +)$ es grupo abeliano y el producto por escalar cumple las 4 propiedades (distributividad respecto a escalares, distributividad respecto a vectores, asociatividad mixta y $1 \cdot \mathbf{v} = \mathbf{v}$).

**Ejemplos fundamentales de examen:**

* $\mathbb{R}^n$: dimensión $n$, base canónica $\{\mathbf{e}_1, \dots, \mathbf{e}_n\}$.
* **Polinomios de grado $\le n$ ($\mathcal{P}_n$):**

  $$
  \mathcal{P}_n = \{a_0 + a_1 x + \dots + a_n x^n : a_i \in \mathbb{R}\}
  $$

  Tiene **dimensión $n + 1$** y su base canónica es $\{1, x, x^2, \dots, x^n\}$.
  *(En cambio, el espacio $\mathcal{P}$ de todos los polinomios de cualquier grado tiene **dimensión infinita**).*
* **Matrices $\mathcal{M}_{m \times n}$:** tiene **dimensión $m \cdot n$**. Para $\mathcal{M}_2$ ($\dim = 4$), la base canónica es $\left\{\begin{pmatrix}1&0\\0&0\end{pmatrix}, \begin{pmatrix}0&1\\0&0\end{pmatrix}, \begin{pmatrix}0&0\\1&0\end{pmatrix}, \begin{pmatrix}0&0\\0&1\end{pmatrix}\right\}$.
* **Funciones reales $\mathcal{F}(X, \mathbb{R})$** (dimensión infinita en general).

### 4.2 Aplicaciones lineales

Una aplicación $F: V \to W$ entre dos espacios vectoriales es **lineal** si conserva las combinaciones lineales:

$$
\forall \mathbf{u}, \mathbf{v} \in V,\ \forall \alpha, \beta \in \mathbb{R}:\quad F(\alpha \mathbf{u} + \beta \mathbf{v}) = \alpha F(\mathbf{u}) + \beta F(\mathbf{v})
$$

*(Equivalentemente: $F(\mathbf{u}+\mathbf{v}) = F(\mathbf{u})+F(\mathbf{v})$ y $F(\lambda\mathbf{u}) = \lambda F(\mathbf{u})$. Siempre se cumple $F(\mathbf{0}_V) = \mathbf{0}_W$; si $F(\mathbf{0}_V) \neq \mathbf{0}_W$, no es lineal).*

**Los dos subespacios fundamentales asociados a $F: V \to W$:**

1. **Núcleo ($\ker F \subset V$):** vectores del dominio cuya imagen es cero.

   $$
   \ker F = \{\mathbf{v} \in V : F(\mathbf{v}) = \mathbf{0}_W\}
   $$

   * Propiedad clave: $F$ es **inyectiva** $\iff \ker F = \{\mathbf{0}_V\}$.
2. **Imagen ($\text{Im}\, F \subset W$):** conjunto de todos los valores alcanzados.

   $$
   \text{Im}\, F = \{F(\mathbf{v}) : \mathbf{v} \in V\}
   $$

   * Propiedad clave: si $\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ genera $V$, entonces $\text{Im}\, F = G[\{F(\mathbf{a}_1), \dots, F(\mathbf{a}_n)\}]$.
   * $F$ es **suprayectiva** $\iff \text{Im}\, F = W$.

### 4.4 Isomorfismos e Isomorfismo Canónico con $\mathbb{R}^n$

* Un **isomorfismo** es una aplicación lineal **biyectiva** (inyectiva y suprayectiva). Dos espacios isomorfos tienen exactamente la misma estructura (y en dimensión finita, la misma dimensión).
* **Isomorfismo canónico (Proposición 4.3):** Si $\dim V = n$ y fijamos una base $A = \{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ de $V$, la aplicación que asigna a cada vector sus **coordenadas** respecto de $A$:

  $$
  \Phi_A : V \longrightarrow \mathbb{R}^n, \qquad \mathbf{v} \longmapsto \mathbf{v}_A
  $$

  es un **isomorfismo vectorial**.

  * **Consecuencia práctica brutal:** Cualquier problema de independencia lineal, coordenadas, bases o ecuaciones de subespacios en $\mathcal{P}_n$ o $\mathcal{M}_2$ se resuelve exactamente igual que en $\mathbb{R}^{n+1}$ o $\mathbb{R}^4$ trabajando con sus vectores de coordenadas (ej. PEC 2022-23 Ej. 2.ii, PEC 2024-25 Ej. 2.ii).

***

## Capítulo 5: Aplicaciones Lineales entre Espacios de Dimensión Finita

### 5.1 Matriz asociada a una aplicación lineal (Definición 5.1)

Sean $V$ ($\dim V = n$) con base $A = \{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ y $W$ ($\dim W = m$) con base $B = \{\mathbf{b}_1, \dots, \mathbf{b}_m\}$.
La **matriz asociada a $F$ respecto a las bases $A$ y $B$**, denotada $M(F; A, B) \in \mathcal{M}_{m \times n}$, se construye poniendo por **columnas** las **coordenadas en base $B$** de las imágenes de la base $A$:

$$
M(F; A, B) = \Big( F(\mathbf{a}_1)_B \;\Big|\; F(\mathbf{a}_2)_B \;\Big|\; \dots \;\Big|\; F(\mathbf{a}_n)_B \Big)
$$

**Ecuación fundamental de evaluación:** Para todo vector $\mathbf{v} \in V$:

$$
F(\mathbf{v})_B = M(F; A, B)\, \mathbf{v}_A
$$

#### Ejemplo real (PEC 2023-24 — Ej. 2)

Sea $F: \mathcal{P}_2 \to \mathbb{R}^2$ definida por $F(p) = (p'(1),\, p(0))$, con bases $A = \{p_0(x) = x^2,\ p_1(x) = -2x^2 - 2x + 1,\ p_2(x) = -1\}$ y $B = \{(0,1),\, (-1,0)\}$.

1. Calculamos las imágenes de $A$:
   * $F(x^2) = (2, 0) = 0(0,1) - 2(-1,0) \implies F(p_0)_B = (0, -2)^T$
   * $F(-2x^2 - 2x + 1) = (-6, 1) = 1(0,1) + 6(-1,0) \implies F(p_1)_B = (1, 6)^T$
   * $F(-1) = (0, -1) = -1(0,1) + 0(-1,0) \implies F(p_2)_B = (-1, 0)^T$

2. Colocamos por columnas:

   $$
   M(F; A, B) = \begin{pmatrix} 0 & 1 & -1 \\ -2 & 6 & 0 \end{pmatrix}
   $$

3. Para $q(x) = -x^2 + 7$, sus coordenadas en $A$ son $q_A = (-1, 0, -7)^T$, y multiplicando:

   $$
   F(q)_B = \begin{pmatrix} 0 & 1 & -1 \\ -2 & 6 & 0 \end{pmatrix} \begin{pmatrix} -1 \\ 0 \\ -7 \end{pmatrix} = \begin{pmatrix} 7 \\ 2 \end{pmatrix}
   $$

   Comprobación directa: $F(q) = (-2, 7) = 7(0,1) + 2(-1,0)$, luego $F(q)_B = (7,2)^T$. ¡Coincide!

### 5.2 Cambio de bases en aplicaciones lineales (Fórmula 5.2 / Prop. 5.1)

Si ya conocemos $M(F; A, B)$ y queremos $M(F; A', B')$ respecto a otras bases $A'$ de $V$ y $B'$ de $W$:

$$
M(F; A', B') = M_{B \to B'} \; M(F; A, B) \; M_{A' \to A}
$$

:::note[Regla mnemotécnica infalible (leer de derecha a izquierda)]
Para ir de coordenadas en $A'$ al resultado en $B'$:

$$
\mathbf{v}_{A'} \xrightarrow{M_{A' \to A}} \mathbf{v}_A \xrightarrow{M(F;A,B)} F(\mathbf{v})_B \xrightarrow{M_{B \to B'}} F(\mathbf{v})_{B'}
$$

* **Caso frecuente 1:** En $V = \mathbb{R}^n, W = \mathbb{R}^m$, si conocemos $M = M(F; E_n, E_m)$ en canónicas, entonces:

  $$
  M(F; A, B) = M_{E_m \to B}\, M\, M_{A \to E_n} = B^{-1} M A
  $$

* **Caso frecuente 2 (Endomorfismo $V = W$ con misma base $A$ y $A'$):**

  $$
  M(F; A', A') = M_{A' \to A}^{-1}\, M(F; A, A)\, M_{A' \to A}
  $$

  Las matrices de un mismo endomorfismo en distintas bases se llaman **matrices semejantes**.

:::

***

## Capítulo 6: Aplicaciones Lineales entre Espacios de Coordenadas

Toda aplicación lineal $F: \mathbb{R}^n \to \mathbb{R}^m$ respecto de las bases canónicas tiene la forma:

$$
F(\mathbf{x}) = M \mathbf{x}, \qquad M \in \mathcal{M}_{m \times n}
$$

### Cálculo práctico de $\ker F$ e $\text{Im}\, F$ (en bases $A, B$)

Sea $M = M(F; A, B) \in \mathcal{M}_{m \times n}$:

1. **Para $\ker F$ (expresado en coordenadas de $A$):**

   $$
   \ker F = \{\mathbf{x}_A \in \mathbb{R}^n : M \mathbf{x}_A = \mathbf{0}\}
   $$

   * **Ecuaciones implícitas directas:** las filas independientes de $M$ (o de $\text{red}(M)$) igualadas a $0$.
   * **Base y paramétricas:** resolver el sistema homogéneo $M\mathbf{x}_A = \mathbf{0}$.
2. **Para $\text{Im}\, F$ (expresado en coordenadas de $B$):**

   $$
   \text{Im}\, F = G[\text{columnas de } M]
   $$

   * **Dimensión:** $\dim(\text{Im}\, F) = \text{rango}(M)$.
   * **Base de $\text{Im}\, F$:** las columnas de $M$ correspondientes a las columnas con pivote en $\text{red}(M)$ (¡ojo: tomar las columnas **originales** de $M$, no las de $\text{red}(M)$, si usas Gauss por filas!).
   * **Ecuaciones implícitas de $\text{Im}\, F$:** usar el método de paramétricas a implícitas (UD 2 Sec. 3.5.3) sobre esa base.

### Teorema de la Dimensión (Teorema 6.2)

$$
\dim(\ker F) + \dim(\text{Im}\, F) = \dim V = n
$$

*(Sirve siempre para comprobar tus cuentas en el examen: si $M$ tiene $n$ columnas y rango $r$, $\dim(\text{Im}\,F) = r$ y $\dim(\ker F) = n - r$).*

***

## Capítulo 7: Diagonalización de Matrices

Sea $C \in \mathcal{M}_n$ una matriz cuadrada. **Diagonalizar** $C$ consiste en encontrar una base de $\mathbb{R}^n$ formada por autovectores en la cual la matriz asociada sea diagonal: $D = B^{-1} C B$.

### 7.1 Autovalores y Autovectores

1. **Polinomio característico y ecuación característica:**

   $$
   p(\lambda) = |C - \lambda I_n|, \qquad p(\lambda) = 0
   $$

   Sus raíces reales $\lambda_1, \dots, \lambda_k$ son los **autovalores** de $C$. El exponente $m_i$ con que aparece $(\lambda - \lambda_i)^{m_i}$ en la factorización de $p(\lambda)$ es la **multiplicidad algebraica** de $\lambda_i$.
2. **Autovectores:** Un vector no nulo $\mathbf{v} \neq \mathbf{0}$ es autovector asociado a $\lambda_i$ si $C\mathbf{v} = \lambda_i \mathbf{v}$.

### 7.2 Subespacios Propios y Multiplicidad Geométrica

Para cada autovalor $\lambda_i$, su **subespacio propio** asociado es:

$$
\mathbb{E}_i = \ker(C - \lambda_i I_n) = \{\mathbf{x} \in \mathbb{R}^n : (C - \lambda_i I_n)\mathbf{x} = \mathbf{0}\}
$$

La dimensión de este subespacio es la **multiplicidad geométrica** de $\lambda_i$:

$$
d_i = \dim \mathbb{E}_i = n - \text{rango}(C - \lambda_i I_n)
$$

Siempre se cumple: $1 \le \dim \mathbb{E}_i \le m_i$.

### 7.3 Método completo de diagonalización (Teorema 7.1 / 7.2 y Prop. 7.3)

:::note[Condición necesaria y suficiente de diagonalización en $\mathbb{R}$]
Una matriz $C \in \mathcal{M}_n$ es **diagonalizable** sobre $\mathbb{R}$ $\iff$ se cumplen **ambas** condiciones:

1. **Todas las raíces** de $p(\lambda) = |C - \lambda I|$ son **reales** (es decir, $\sum_{i=1}^k m_i = n$).
2. Para todo autovalor $\lambda_i$, su multiplicidad geométrica coincide con su multiplicidad algebraica:

   $$
   \dim \mathbb{E}_i = m_i \quad \forall i
   $$

*(Atajo de examen — Proposición 7.3: Si $C$ tiene **$n$ autovalores reales distintos**, entonces automáticamente $m_i = 1 \implies \dim \mathbb{E}_i = 1$, luego **es diagonalizable** sin necesidad de comprobar multiplicidades).*

:::

**Pasos para construir $D$ y $B$ (matriz de paso):**

1. Halla el polinomio característico $p(\lambda) = |C - \lambda I|$ y factorízalo para obtener $\lambda_i$ y $m_i$. *(Truco: si todas las raíces son reales, la suma de autovalores con su multiplicidad algebraica = traza de $C$; el producto de autovalores = $\det(C)$).*
2. Para cada $\lambda_i$, resuelve $(C - \lambda_i I)\mathbf{x} = \mathbf{0}$ para hallar una base de $\mathbb{E}_i$ y comprobar que $\dim \mathbb{E}_i = m_i$.
3. Si falla en algún autovalor (o hay raíces complejas no reales), **no es diagonalizable** y terminas ahí.
4. Si es diagonalizable:
   * La **base de autovectores** $\mathcal{A}$ se forma reuniendo las bases de todos los $\mathbb{E}_i$.
   * La matriz **regular $B$** (o $A$) tiene por **columnas** los vectores de la base $\mathcal{A}$ en un orden fijo.
   * La matriz **diagonal $D$** tiene en su diagonal los autovalores $\lambda_i$ **en el mismo orden** que sus autovectores en $B$.
   * Se cumple:

     $$
     D = B^{-1} C B \iff C = B D B^{-1}
     $$

### Aplicación clásica de examen: Potencias de una matriz $C^k$ (Septiembre 2026 — Ej. 2)

Como $C = B D B^{-1}$, al multiplicar $C$ consigo misma $k$ veces las matrices $B^{-1} B = I$ se cancelan en cadena:

$$
C^k = B D^k B^{-1}
$$

donde $D^k$ simplemente eleva a $k$ cada elemento de la diagonal: $\text{diag}(\lambda_1^k, \dots, \lambda_n^k)$.

**Ejemplo real (Septiembre 2026 Modelo A — Ej. 2):**
Sea $C = \begin{pmatrix} -1 & -2 \\ 3 & 4 \end{pmatrix}$. Calcule $C^7$.

1. $p(\lambda) = \begin{vmatrix} -1-\lambda & -2 \\ 3 & 4-\lambda \end{vmatrix} = \lambda^2 - 3\lambda + 2 = (\lambda - 2)(\lambda - 1) = 0 \implies \lambda_1 = 2,\ \lambda_2 = 1$ (distintos $\implies$ diagonalizable).
2. Subespacios propios:
   * $\lambda_1 = 2$: $(C - 2I)\mathbf{x} = \mathbf{0} \implies -3x - 2y = 0 \implies \mathbb{E}_1 = G[\{(-2, 3)\}]$.
   * $\lambda_2 = 1$: $(C - I)\mathbf{x} = \mathbf{0} \implies -2x - 2y = 0 \implies \mathbb{E}_2 = G[\{(-1, 1)\}]$.
3. Matrices: $D = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} -2 & -1 \\ 3 & 1 \end{pmatrix}$, $B^{-1} = \begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix}$.
4. Potencia $C^7$:

   $$
   C^7 = B D^7 B^{-1} = \begin{pmatrix} -2 & -1 \\ 3 & 1 \end{pmatrix} \begin{pmatrix} 2^7 & 0 \\ 0 & 1^7 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix} = \begin{pmatrix} -253 & -254 \\ 381 & 382 \end{pmatrix}
   $$
