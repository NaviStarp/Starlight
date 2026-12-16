---
title: UD 1. Operaciones Algebraicas, Matrices y Determinantes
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
  - ud1
---

# 📐 UD 1. Operaciones Algebraicas, Matrices y Determinantes

:::note[Orientación de la Unidad (Capítulo 1)]
Formalización de las **operaciones internas** y **estructuras algebraicas**, el uso de **matrices elementales** en la eliminación de **Gauss-Jordan**, el cálculo de **determinantes** y **rangos**, y los dos métodos de cálculo de la **matriz inversa**.
:::

***

## 1.1 Matrices: Operaciones y Tipos

Una matriz $A \in \mathcal{M}_{m \times n}(\mathbb{R})$ es una tabla rectangular de $m$ filas y $n$ columnas de números reales: $A = (a_{ij})$ con $1 \le i \le m$, $1 \le j \le n$. Si $m = n$, se dice **matriz cuadrada** de orden $n$ ($A \in \mathcal{M}_n$).

### Tipos principales de matrices cuadradas

* **Matriz diagonal:** $a_{ij} = 0$ para todo $i \neq j$.
* **Matriz identidad (o unidad) $I_n$:** matriz diagonal con $1$ en toda la diagonal principal ($a_{ii} = 1$, $a_{ij} = 0$ si $i \neq j$). Es el elemento neutro del producto: $A I_n = I_m A = A$.
* **Matriz triangular superior / inferior:** ceros por debajo (respectivamente, por encima) de la diagonal principal.
* **Matriz transpuesta $A^T$:** intercambia filas por columnas, $(A^T)_{ij} = a_{ji}$.
  * **Propiedades clave:**
    1. $(A^T)^T = A$
    2. $(A + B)^T = A^T + B^T$
    3. $(\lambda A)^T = \lambda A^T$
    4. $(AB)^T = B^T A^T$ *(¡cambia el orden!)*
* **Matriz simétrica:** $A^T = A$. **Matriz antisimétrica:** $A^T = -A$ (su diagonal es necesariamente nula).
* **Matriz regular (o invertible):** existe $A^{-1} \in \mathcal{M}_n$ tal que $A A^{-1} = A^{-1} A = I_n$. Si existe, es única, y cumple $(AB)^{-1} = B^{-1} A^{-1}$ *(¡también invierte el orden!)*.

### Particularidades de las operaciones con matrices

* **Suma** $A + B$: definida solo si tienen la misma dimensión $m \times n$ (se suma componente a componente).
* **Producto por escalar** $\lambda A$: multiplica cada elemento por $\lambda$.
* **Producto matricial** $AB$: si $A \in \mathcal{M}_{m \times p}$ y $B \in \mathcal{M}_{p \times n}$, entonces $AB \in \mathcal{M}_{m \times n}$ con $(AB)_{ij} = \sum_{k=1}^p a_{ik} b_{kj}$.
* **Diferencias críticas frente a $\mathbb{R}$:**
  1. **No es conmutativo** en general: $AB \neq BA$.
  2. Existen **divisores de cero**: puede ocurrir $AB = 0$ con $A \neq 0$ y $B \neq 0$.
  3. **No hay cancelación directa**: $AB = AC$ con $A \neq 0$ no implica $B = C$ (salvo que $A$ sea invertible).

***

## 1.2 Operaciones Internas y Propiedades

Dado un conjunto cualquiera $A$, una **operación interna** (ley de composición interna) $*$ toma dos elementos de $A$ y devuelve otro elemento **que pertenece a $A$**:

$$
*: A \times A \longrightarrow A, \qquad (x, y) \longmapsto x * y
$$

:::note[Paso 0 obligatorio en examen]
Antes de estudiar propiedades, comprueba siempre que la operación es **cerrada** en $A$ (que al operar dos elementos de $A$, el resultado sigue estando dentro de $A$).
:::

### Las 4 propiedades a verificar

1. **Conmutativa:** $\forall x, y \in A,\quad x * y = y * x$.
2. **Asociativa:** $\forall x, y, z \in A,\quad (x * y) * z = x * (y * z)$.
3. **Existencia de elemento neutro ($e \in A$):** existe un único $e \in A$ tal que

   $$
   \forall x \in A,\quad x * e = e * x = x
   $$

   * *Cuidado:* Si no es conmutativa, hay que comprobar **por la izquierda y por la derecha**. Además, tras despejar el candidato $e$, **hay que comprobar que $e \in A$**.
4. **Existencia de elemento simétrico ($x' \in A$):** suponiendo que existe neutro $e$, un elemento $x \in A$ tiene simétrico $x' \in A$ si

   $$
   x * x' = x' * x = e
   $$

   * De nuevo, el candidato $x'$ debe pertenecer a $A$.

:::note[Cómo refutar una propiedad]
Si una propiedad falla, basta dar un **contraejemplo numérico concreto** (como piden explícitamente en PECs y exámenes).
:::

### Ejemplo real de Examen (Febrero 2022, Modelo A — Ej. 1.i)

**Enunciado:** Sea $M = \{[a, b] : a \le b, \, a, b \in \mathbb{R}\}$ el conjunto de intervalos compactos en $\mathbb{R}$, con la operación:

$$
[a, b] \oplus [c, d] = [a + c, \, b + d]
$$

Estudie si $\oplus$ es conmutativa, asociativa y si tiene elemento neutro.

**Resolución:**

* **Paso previo (cerradura):** Si $a \le b$ y $c \le d$, entonces $a + c \le b + d$, luego $[a+c, b+d] \in M$.
* **Conmutativa:** $[a,b] \oplus [c,d] = [a+c, b+d] = [c+a, d+b] = [c,d] \oplus [a,b]$ por conmutatividad de la suma en $\mathbb{R}$. **Sí.**
* **Asociativa:** $([a,b] \oplus [c,d]) \oplus [e,f] = [(a+c)+e, (b+d)+f] = [a+(c+e), b+(d+f)] = [a,b] \oplus ([c,d] \oplus [e,f])$. **Sí.**
* **Elemento neutro:** Buscamos $[e_1, e_2] \in M$ tal que $[a,b] \oplus [e_1, e_2] = [a,b]$:

  $$
  [a+e_1, b+e_2] = [a, b] \implies e_1 = 0,\ e_2 = 0
  $$

  Como $0 \le 0$, el intervalo $[0,0] \in M$ (y por conmutatividad vale por ambos lados). **Sí existe neutro y es $[0,0]$.**
* *(Nota adicional sobre simétrico)*: Aunque $[a,b] \oplus [-a,-b] = [0,0]$, si $a < b$ se tiene $-a > -b$, por lo que $[-a,-b] \notin M$. No existe simétrico en general en $M$.

### Otro ejemplo clásico (PEC 2021-22 — Ej. 1.i)

En $\mathbb{R}$ se define $a \star b = \frac{1}{2}(|a|b + a|b|)$.
Observando signos: $a \star b = ab$ si $a,b > 0$; $-ab$ si $a,b < 0$; y $0$ en caso contrario.

* Es **conmutativa** (simétrica en $a,b$) y **asociativa** (ambos lados dan $abc$ si los tres tienen el mismo signo ($>0$ o $<0$), y $0$ en caso contrario).
* **No tiene elemento neutro:** para $a = 1$ debería cumplir $1 \star e = 1 \implies e = 1$; pero con $a = -1$, $(-1) \star 1 = 0 \neq -1$ (contraejemplo).

***

## 1.3 Estructuras Algebraicas

Según las propiedades que verifiquen un conjunto $A$ y sus operaciones:

| Estructura            | Operaciones     | Requisitos                                                                                                                    |
| :-------------------- | :-------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| **Semigrupo**         | $(A, *)$        | Interna + Asociativa                                                                                                          |
| **Monoide**           | $(A, *)$        | Semigrupo + Elemento neutro                                                                                                   |
| **Grupo**             | $(A, *)$        | Monoide + Todo elemento tiene simétrico                                                                                       |
| **Grupo Abeliano**    | $(A, *)$        | Grupo + Conmutativa                                                                                                           |
| **Anillo**            | $(A, +, \cdot)$ | $(A,+)$ grupo abeliano; $(A,\cdot)$ semigrupo; $\cdot$ distributiva respecto a $+$                                            |
| **Cuerpo**            | $(A, +, \cdot)$ | Anillo conmutativo con unidad donde $(A \setminus \{0\}, \cdot)$ es grupo abeliano (ej. $\mathbb{R}, \mathbb{Q}$)             |
| **Espacio Vectorial** | $(V, +, \cdot)$ | $(V,+)$ grupo abeliano + producto por escalares de un cuerpo $\mathbb{K}$ con 4 axiomas (Def. 1.12; detallado en UD 2 y UD 3) |

***

## 1.4 Eliminación de Gauss-Jordan, Matrices Elementales y Sistemas Lineales

### 1. Matriz escalonada y escalonada reducida ($\text{red}(A)$)

* **Matriz escalonada (Def. 1.17):**
  1. Todas las filas nulas están en la parte inferior.
  2. El primer elemento no nulo de cada fila no nula (**pivote**) está estrictamente a la derecha del pivote de la fila superior.
* **Matriz escalonada reducida $\text{red}(A)$ (Def. 1.20):** además de ser escalonada:
  3\. Todos los pivotes valen **$1$**.
  4\. En la columna de cada pivote, todos los demás elementos (por debajo **y por encima**) son **$0$**.
  *(Propiedad fundamental: $\text{red}(A)$ es **única** para cada matriz $A$).*
* **Rango de una matriz (Def. 1.19):** $\text{rango}(A) =$ número de pivotes (o filas no nulas) de cualquier matriz escalonada equivalente a $A$ (en particular, de $\text{red}(A)$).

### 2. Las 3 Operaciones Elementales y sus Matrices Elementales

En la notación oficial de las Unidades Didácticas de la UNED, una **matriz elemental** se obtiene aplicando una única operación elemental por filas a la matriz identidad $I_m$:

| Operación elemental por filas                          |              Notación              |                   Matriz elemental (UNED)                   | Inversa de la matriz elemental                          |
| :----------------------------------------------------- | :--------------------------------: | :---------------------------------------------------------: | :------------------------------------------------------ |
| Intercambiar filas $i$ y $j$                           |      $F_i \leftrightarrow F_j$     |                           $F_{ij}$                          | $F_{ij}^{-1} = F_{ij}$                                  |
| Multiplicar fila $i$ por $\lambda \neq 0$              |    $F_i \leftarrow \lambda F_i$    |                        $F_i(\lambda)$                       | $F_i(\lambda)^{-1} = F_i\left(\frac{1}{\lambda}\right)$ |
| Sumar a fila $i$ el múltiplo $\lambda F_j$ ($i\neq j$) | $F_i \leftarrow F_i + \lambda F_j$ | $F_{ij}(\lambda)$ *(pone $\lambda$ en la posición $(i,j)$)* | $F_{ij}(\lambda)^{-1} = F_{ij}(-\lambda)$               |

:::note[Regla de oro: producto por la izquierda ( $PA = \text{red}(A)$)]
Aplicar una operación elemental $E$ sobre las filas de $A$ equivale a multiplicar $A$ **por la izquierda** por $E$: $E \cdot A$.
Si aplicamos sucesivamente $E_1$, luego $E_2$, ..., hasta $E_k$, entonces:

$$
\text{red}(A) = (E_k \cdots E_2 E_1) A = P A
$$

Por tanto, la **matriz de paso** $P = E_k \cdots E_2 E_1$ se escribe **de derecha a izquierda** (primera operación pegada a $A$).

:::

**Truco práctico para hallar $\text{red}(A)$ y $P$ a la vez (Teorema 1.1):**
Construye la matriz ampliada $(A \mid I_m)$ y aplica operaciones por filas hasta obtener $\text{red}(A)$ en el bloque izquierdo:

$$
(A \mid I_m) \xrightarrow{\text{op. filas}} (\text{red}(A) \mid P)
$$

* **¿Es única $P$?** No necesariamente (depende del orden de operaciones), aunque $\text{red}(A)$ sí es única.
* **¿Es invertible $P$?** **Siempre**, porque es producto de matrices elementales (todas invertibles):

  $$
  P^{-1} = (E_k \cdots E_1)^{-1} = E_1^{-1} E_2^{-1} \cdots E_k^{-1} \implies A = P^{-1}\,\text{red}(A)
  $$

### 3. Ejemplo real de Examen (Febrero 2022, Modelo A — Ej. 1.ii)

**Enunciado:** Dada $A = \begin{pmatrix} 1 & 1 & 2 \\ 4 & 3 & -3 \\ 7 & 5 & -8 \end{pmatrix}$, calcule $\text{red}(A)$ y la matriz de paso $P$ como producto de matrices elementales.

1. $F_2 \leftarrow F_2 - 4F_1$ ($F_{21}(-4)$) y $F_3 \leftarrow F_3 - 7F_1$ ($F_{31}(-7)$):

   $$
   \begin{pmatrix} 1 & 1 & 2 \\ 0 & -1 & -11 \\ 0 & -2 & -22 \end{pmatrix}
   $$

2. $F_2 \leftarrow -F_2$ ($F_2(-1)$):

   $$
   \begin{pmatrix} 1 & 1 & 2 \\ 0 & 1 & 11 \\ 0 & -2 & -22 \end{pmatrix}
   $$

3. $F_3 \leftarrow F_3 + 2F_2$ ($F_{32}(2)$) y $F_1 \leftarrow F_1 - F_2$ ($F_{12}(-1)$):

   $$
   \text{red}(A) = \begin{pmatrix} 1 & 0 & -9 \\ 0 & 1 & 11 \\ 0 & 0 & 0 \end{pmatrix}
   $$

La matriz de paso $P$ tal que $PA = \text{red}(A)$ es:

$$
P = F_{12}(-1) F_{32}(2) F_2(-1) F_{31}(-7) F_{21}(-4) = \begin{pmatrix} -3 & 1 & 0 \\ 4 & -1 & 0 \\ 1 & -2 & 1 \end{pmatrix}
$$

*(Nota de examen: como $\text{rango}(A) = 2 < 3$, $A$ no es regular y $\text{red}(A)$ no se puede escribir como producto de elementales; es $P$ la que se expresa como producto de elementales).*

### 4. Resolución de sistemas lineales $A\mathbf{x} = \mathbf{b}$ por Gauss-Jordan

Equivalencia fundamental: $A\mathbf{x} = \mathbf{b} \iff PA\mathbf{x} = P\mathbf{b} \iff \text{red}(A)\mathbf{x} = P\mathbf{b}$.
Trabajando con $(A \mid \mathbf{b}) \to (\text{red}(A) \mid \mathbf{b}')$:

1. **Sistema Incompatible (SI):** si alguna fila de $\text{red}(A)$ es $(0,\dots,0 \mid c)$ con $c \neq 0$.
2. **Sistema Compatible Determinado (SCD):** no hay filas inconsistentes y $\text{rango}(A) = n$ (todas las columnas tienen pivote). Solución única.
3. **Sistema Compatible Indeterminado (SCI):** no hay filas inconsistentes y $r = \text{rango}(A) < n$. Las $r$ variables con pivote se despejan en función de las $n - r$ variables libres (parámetros $\lambda_1, \dots, \lambda_{n-r}$).

***

## 1.5 Determinantes

Para una matriz cuadrada $A \in \mathcal{M}_n$, el determinante $\det(A) = |A| \in \mathbb{R}$ se calcula:

* **Orden 2:** $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$.
* **Orden 3 (Regla de Sarrus):** $a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{21}a_{32}a_{13} - (a_{13}a_{22}a_{31} + a_{12}a_{21}a_{33} + a_{23}a_{32}a_{11})$.
* **Orden $n$ (Desarrollo por la fila $i$ o columna $j$, Subsección 1.5.1):**

  $$
  \det(A) = \sum_{j=1}^n a_{ij} A_{ij} \qquad \text{donde } A_{ij} = (-1)^{i+j} \det(M_{ij})
  $$

  siendo $M_{ij}$ la submatriz obtenida al suprimir la fila $i$ y la columna $j$ (**menor complementario**), y $A_{ij}$ el **adjunto** (o cofactor) de $a_{ij}$.
  *Consejo:* Desarrolla siempre por la fila o columna que tenga **más ceros**.

### Propiedades operativas de los determinantes (Subsección 1.5.2)

1. $\det(A^T) = \det(A)$.
2. $\det(AB) = \det(A)\det(B)$ (y si $A$ es invertible, $\det(A^{-1}) = \frac{1}{\det(A)}$).
3. Determinante de una matriz triangular (o diagonal) $=$ **producto de su diagonal principal**.
4. $\det(A) = 0$ si tiene una fila/columna de ceros, dos filas/columnas iguales o proporcionales, o una fila/columna es combinación lineal de las demás.
5. **Efecto de las operaciones elementales:**
   * $F_{ij}$ (intercambio de dos filas): **cambia el signo** $\det(F_{ij}A) = -\det(A)$.
   * $F_i(\lambda)$ (multiplicar una fila por $\lambda$): **multiplica el determinante** $\det(F_i(\lambda)A) = \lambda \det(A)$. *(Cuidado: $\det(\lambda A) = \lambda^n \det(A)$).*
   * $F_{ij}(\lambda)$ (sumar múltiplo de otra fila): **no altera el determinante**, $\det(F_{ij}(\lambda)A) = \det(A)$.

### Cálculo del rango mediante determinantes (Subsección 1.5.3)

El $\text{rango}(A)$ coincide con el **mayor orden de una submatriz cuadrada de $A$ con determinante distinto de cero**.
*(Técnica práctica: buscar un menor de orden 2 no nulo y "orlarlo" añadiendo filas y columnas para comprobar si hay alguno de orden 3 no nulo, etc.).*

***

## 1.6 Matriz Inversa

### Método 1: Teorema de Caracterización y Matriz Adjunta (Teorema 1.3)

> **Teorema 1.3:** Una matriz cuadrada $A \in \mathcal{M}_n$ es invertible **si y solo si** $\det(A) \neq 0$. En tal caso:
>
> $$
> A^{-1} = \frac{1}{\det(A)} (\text{Adj}(A))^T
> $$
>
> donde $(\text{Adj}(A))_{ij} = A_{ij} = (-1)^{i+j}\det(M_{ij})$.

:::note[Error típico en examen]
¡No olvides **transponer** la matriz de adjuntos! Y vigila el signo $(-1)^{i+j}$ de tablero de ajedrez:

$$
\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}
$$

**Atajo para $2\times 2$:** Si $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ con $ad-bc \neq 0$, entonces $A^{-1} = \dfrac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.

:::

### Método 2: Mediante Operaciones Elementales / Gauss-Jordan (Subsección 1.6.2)

Colocamos $(A \mid I_n)$ y reducimos hasta obtener $I_n$ a la izquierda:

$$
(A \mid I_n) \xrightarrow{\text{op. filas}} (I_n \mid A^{-1})
$$

* Si en la parte izquierda aparece alguna fila de ceros, $\det(A) = 0$ y **$A$ no tiene inversa**.
* **Ventaja extra en examen (PEC 2021-22 Ej. 1.ii):** este método te da directamente la descomposición de $A^{-1}$ en matrices elementales:

  $$
  A^{-1} = E_k \cdots E_2 E_1 \implies A = (A^{-1})^{-1} = E_1^{-1} E_2^{-1} \cdots E_k^{-1}
  $$
