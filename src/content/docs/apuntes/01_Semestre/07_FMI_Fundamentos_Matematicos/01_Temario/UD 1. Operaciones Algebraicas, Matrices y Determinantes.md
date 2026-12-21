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

:::note[¿De qué va esta unidad?]
Aquí asientas la base de todo el Álgebra del curso. Aprenderás a trabajar con **matrices** y ver qué reglas cambian respecto a los números normales, a analizar **operaciones inventadas** sobre conjuntos, a dominar **Gauss-Jordan** con **matrices elementales** y a calcular **determinantes** e **inversas**.

* **Recursos:** 🎧 [Podcast EP01](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep01---operaciones-algebraicas-matrices-y-determinantes) · 🖨️ [Chuleta Ficha 01 (Ejercicios resueltos)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/01_algebra_matrices_operaciones_y_sistemas)

:::

***

## 1.1 Matrices: Operaciones y Tipos

Una **matriz** $A \in \mathcal{M}_{m \times n}(\mathbb{R})$ es simplemente una tabla de números organizada en **$m$ filas** y **$n$ columnas**. Cada casilla se nombra $a_{ij}$ (primero la fila $i$, luego la columna $j$).

Cuando tiene las mismas filas que columnas ($m = n$), decimos que es una **matriz cuadrada** de orden $n$ ($A \in \mathcal{M}_n$).

### Los tipos de matrices que más verás

| Tipo                     | Qué significa en palabras llanas                                         |                                   Ejemplo rápido ($2\times 2$)                                  |
| :----------------------- | :----------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------: |
| **Diagonal**             | Todo son ceros salvo (quizá) la diagonal principal                       |                         $\begin{pmatrix} 3 & 0 \\ 0 & -5 \end{pmatrix}$                         |
| **Identidad ($I_n$)**    | Diagonal llena de unos. Es el "$1$" de las matrices: $A I_n = I_m A = A$ |                          $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$                         |
| **Triangular superior**  | Todo ceros por **debajo** de la diagonal                                 |                          $\begin{pmatrix} 2 & 7 \\ 0 & 4 \end{pmatrix}$                         |
| **Triangular inferior**  | Todo ceros por **encima** de la diagonal                                 |                          $\begin{pmatrix} 2 & 0 \\ 5 & 4 \end{pmatrix}$                         |
| **Traspuesta ($A^T$)**   | Volcar la matriz: la fila $i$ pasa a ser la columna $i$                  | $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}^T = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$ |
| **Simétrica**            | No cambia al trasponerla ($A^T = A$)                                     |                          $\begin{pmatrix} 1 & 5 \\ 5 & 2 \end{pmatrix}$                         |
| **Antisimétrica**        | Al trasponerla cambia de signo ($A^T = -A$). Diagonal siempre $0$        |                         $\begin{pmatrix} 0 & -3 \\ 3 & 0 \end{pmatrix}$                         |
| **Regular (invertible)** | Tiene inversa $A^{-1}$ tal que $A A^{-1} = A^{-1} A = I_n$               |                                         $\det(A) \neq 0$                                        |

### Operaciones básicas y 3 trampas frente a los números reales

La **suma** $A + B$ y el **producto por un número** $\lambda A$ se hacen casilla a casilla (para sumar, $A$ y $B$ deben tener el mismo tamaño).

El **producto de matrices** $A \cdot B$ exige que las columnas de $A$ coincidan con las filas de $B$: si $A$ es $m \times p$ y $B$ es $p \times n$, el resultado $AB$ es $m \times n$, y la casilla $(i,j)$ es el producto escalar de la **fila $i$ de $A$** por la **columna $j$ de $B$**.

:::note[Tres cosas que funcionaban en $\mathbb{R}$ y aquí FALLAN

1. **El orden importa ($AB \neq BA$):** Multiplicar matrices **no es conmutativo**.
2. **Dos matrices no nulas pueden dar $0$:** Por ejemplo, $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$.
3. **No puedes tachar alegremente:** Si ves $AB = AC$ (con $A \neq 0$), **no** puedes concluir $B = C$, salvo que sepas que $A$ tiene inversa.

:::

### Regla de los calcetines y los zapatos (para trasponer e invertir productos)

Si te pones primero los calcetines y luego los zapatos, para deshacerlo te quitas primero los zapatos y luego los calcetines. Con las matrices pasa exactamente igual cuando traspones o inviertes un producto: **se da la vuelta al orden**.

* **Propiedades de la traspuesta:**
  * $(A^T)^T = A$
  * $(A + B)^T = A^T + B^T$
  * $(\lambda A)^T = \lambda A^T$
  * $(AB)^T = B^T A^T$

* **Propiedad de la inversa:**
  * $(AB)^{-1} = B^{-1} A^{-1}$ *(si $A$ y $B$ son invertibles)*

***

## 1.2 Operaciones Internas y Propiedades

En muchos exámenes te dan un conjunto $A$ y una operación "inventada" (como $\oplus$, $\star$ o $\diamond$) para comprobar si cumple ciertas reglas.

Una **operación interna** $*$ en un conjunto $A$ es simplemente una regla que coge dos elementos de $A$ y devuelve otro elemento que **sigue perteneciendo a $A$**:

$$
*: A \times A \longrightarrow A, \qquad (x, y) \longmapsto x * y
$$

:::note[Paso 0 obligatorio antes de empezar]
Comprueba siempre la **cerradura**: si operas dos elementos de $A$, ¿el resultado sigue cumpliendo la condición para estar dentro de $A$? Si se sale del conjunto, ni siquiera es operación interna.
:::

### Las 4 propiedades paso a paso

1. **Conmutativa** *(¿da igual el orden?)*:
   Para cualesquiera $x, y \in A$, se cumple $x * y = y * x$.

2. **Asociativa** *(¿da igual cómo agrupes los paréntesis?)*:
   Para cualesquiera $x, y, z \in A$, se cumple $(x * y) * z = x * (y * z)$.

3. **Elemento neutro $e \in A$** *(¿hay un elemento que "no hace nada"?)*:
   Existe un elemento $e$ que deja igual a cualquier otro:

   $$
   x * e = x \quad \text{y} \quad e * x = x \qquad \text{para todo } x \in A
   $$

   * *Ojo 1:* Si no has probado que es conmutativa, debes comprobarlo **por los dos lados**.
   * *Ojo 2:* Cuando despejes el candidato $e$, comprueba siempre que **$e$ pertenece al conjunto $A$**.

4. **Elemento simétrico $x' \in A$** *(¿cada elemento tiene su "opuesto" o "inverso"?)*:
   Solo tiene sentido si existe neutro $e$. Para cada $x \in A$, buscamos $x'$ tal que:

   $$
   x * x' = x' * x = e
   $$

   * De nuevo, comprueba que el candidato $x'$ **pertenece a $A$** para todos los elementos (o señala qué elementos no tienen simétrico).

:::note[Cómo demostrar que una propiedad NO se cumple]
No hace falta hacer una demostración general: basta dar **un único contraejemplo numérico** concreto donde los dos lados den distinto.
:::

### Ejemplo guiado de Examen (Febrero 2022, Modelo A — Ej. 1.i)

:::note[Enunciado y resolución paso a paso]
Sea $M = \{[a, b] : a \le b,\ a,b \in \mathbb{R}\}$ el conjunto de intervalos cerrados y acotados, con la suma:

$$
[a, b] \oplus [c, d] = [a + c,\ b + d]
$$

Estudie si $\oplus$ es conmutativa, asociativa y si tiene elemento neutro.

* **Paso 0 (Cerradura):** Si $a \le b$ y $c \le d$, al sumar desigualdades se mantiene $a + c \le b + d$. Por tanto $[a+c, b+d]$ está dentro de $M$.

* **1. Conmutativa:** $[a, b] \oplus [c, d] = [a+c, b+d] = [c+a, d+b] = [c, d] \oplus [a, b]$, porque la suma de números reales es conmutativa. **Sí.**

* **2. Asociativa:** Agrupando por la izquierda y por la derecha obtenemos en ambos casos $[a+c+e, b+d+f]$, gracias a la asociatividad en $\mathbb{R}$. **Sí.**

* **3. Neutro:** Buscamos $[e_1, e_2] \in M$ que deje igual a cualquier $[a, b]$:

  $$
  [a + e_1,\ b + e_2] = [a, b] \implies e_1 = 0,\ e_2 = 0
  $$

  Comprobamos pertenencia: como $0 \le 0$, el intervalo $[0, 0]$ **sí pertenece a $M$** (y al ser conmutativa vale por ambos lados). **Sí existe neutro y es $[0, 0]$.**

* *¿Y el simétrico?* Para obtener $[0, 0]$ haría falta $[-a, -b]$. Pero si $a < b$ (por ejemplo $[1, 3]$), entonces $-1 > -3$, así que $[-1, -3] \notin M$. No hay simétrico en general.

:::

*(Otro caso clásico en PEC 2021-22: con $a \star b = \frac{1}{2}(|a|b + a|b|)$, para $a=1$ sale candidato $e=1$, pero al probar $a=-1$ da $(-1) \star 1 = 0 \neq -1$: ese contraejemplo demuestra que no hay neutro).*

***

## 1.3 Estructuras Algebraicas

Según cuántas propiedades acumule un conjunto con sus operaciones, recibe un nombre estándar (como subir peldaños de una escalera):

| Estructura                            | Qué necesita                                                           | Ejemplo conocido                                   |
| :------------------------------------ | :--------------------------------------------------------------------- | :------------------------------------------------- |
| **Semigrupo** $(A, *)$                | Operación interna + **Asociativa**                                     | $(\mathbb{N}, +)$                                  |
| **Monoide** $(A, *)$                  | Semigrupo + **Neutro**                                                 | $(\mathbb{N} \cup \{0\}, +)$                       |
| **Grupo** $(A, *)$                    | Monoide + **Simétrico** para todo elemento                             | $(\mathcal{M}_n \text{ invertibles}, \cdot)$       |
| **Grupo Abeliano** $(A, *)$           | Grupo + **Conmutativa**                                                | $(\mathbb{Z}, +)$                                  |
| **Anillo** $(A, +, \cdot)$            | $(A,+)$ grupo abeliano; $(A,\cdot)$ semigrupo; distributiva            | $(\mathbb{Z}, +, \cdot)$                           |
| **Cuerpo** $(A, +, \cdot)$            | Anillo conmutativo con $1 \neq 0$ donde todo $x \neq 0$ tiene inverso  | $(\mathbb{R}, +, \cdot)$, $(\mathbb{Q}, +, \cdot)$ |
| **Espacio Vectorial** $(V, +, \cdot)$ | $(V,+)$ grupo abeliano + producto por escalar de un cuerpo (Def. 1.12) | $\mathbb{R}^n$, polinomios $\mathcal{P}_n$         |

***

## 1.4 Eliminación de Gauss-Jordan, Matrices Elementales y Sistemas Lineales

El objetivo de Gauss-Jordan es simplificar al máximo una matriz haciendo solo movimientos legales por filas hasta dejarla tan limpia que los rangos y los sistemas se lean a simple vista.

### 1. Matriz escalonada vs. escalonada reducida ($\text{red}(A)$)

En cada fila que no sea todo ceros, al primer número distinto de cero lo llamamos **pivote**.

* **Matriz escalonada (Gauss, Def. 1.17):**
  1. Todas las filas de ceros están abajo del todo.
  2. Cada pivote está estrictamente a la derecha del pivote de la fila de arriba (forman una escalera).

* **Matriz escalonada reducida $\text{red}(A)$ (Gauss-Jordan, Def. 1.20):** además de ser escalonada:
  3\. Todos los pivotes valen **$1$**.
  4\. En la columna de cada pivote, todos los demás números (por debajo **y por encima**) son **$0$**.

:::note[Dos datos clave sobre $\text{red}(A)$ y el rango

* La matriz $\text{red}(A)$ es **única** para cada matriz $A$: da igual en qué orden hagas las operaciones, siempre llegas a la misma $\text{red}(A)$.
* El **rango** ($\text{rango}(A)$, Def. 1.19) es simplemente el **número de pivotes** (filas no nulas) de $\text{red}(A)$.

:::

### 2. Las 3 operaciones elementales y las Matrices Elementales

Solo tienes permiso para hacer tres movimientos entre las filas de $A$. En el libro de la UNED, cada movimiento corresponde a multiplicar **por la izquierda** por una **matriz elemental** (que se fabrica haciéndole ese mismo movimiento a la identidad $I_m$):

| Movimiento en $A$                                      |            Notación fila           | Matriz elemental (UNED) | Qué le hace a $I_m$                            | Su inversa (para deshacerlo)                            |
| :----------------------------------------------------- | :--------------------------------: | :---------------------: | :--------------------------------------------- | :------------------------------------------------------ |
| Intercambiar filas $i, j$                              |      $F_i \leftrightarrow F_j$     |         $F_{ij}$        | Intercambia filas $i$ y $j$ de $I_m$           | $F_{ij}^{-1} = F_{ij}$                                  |
| Multiplicar fila $i$ por $\lambda \neq 0$              |    $F_i \leftarrow \lambda F_i$    |      $F_i(\lambda)$     | Cambia el $1$ de fila $i$ por $\lambda$        | $F_i(\lambda)^{-1} = F_i\left(\frac{1}{\lambda}\right)$ |
| Sumar $\lambda$ veces fila $j$ a fila $i$ ($i \neq j$) | $F_i \leftarrow F_i + \lambda F_j$ |    $F_{ij}(\lambda)$    | Pone $\lambda$ en la casilla $(i, j)$ de $I_m$ | $F_{ij}(\lambda)^{-1} = F_{ij}(-\lambda)$               |

:::note[Regla de oro del orden: de derecha a izquierda]
Si primero aplicas $E_1$, luego $E_2$ y por último $E_k$, la primera matriz queda **pegada a $A$** y las siguientes se añaden por la izquierda:

$$
\text{red}(A) = (E_k \cdots E_2 E_1) \cdot A = P \cdot A
$$

A esa matriz $P = E_k \cdots E_2 E_1$ se la llama **matriz de paso** (Teorema 1.1).

:::

**Truco práctico para sacar $\text{red}(A)$ y $P$ a la vez:**
Pega la matriz identidad $I_m$ a la derecha de $A$ y haz exactamente las mismas operaciones por filas en todo el bloque:

$$
(A \mid I_m) \xrightarrow{\text{op. filas}} (\text{red}(A) \mid P)
$$

* **¿$P$ siempre tiene inversa?** **Sí**, porque es producto de matrices elementales (todas invertibles). Su inversa es:

  $$
  P^{-1} = (E_k \cdots E_1)^{-1} = E_1^{-1} E_2^{-1} \cdots E_k^{-1} \qquad \text{y cumple } A = P^{-1}\,\text{red}(A)
  $$

### 3. Ejemplo guiado de Examen (Febrero 2022, Modelo A — Ej. 1.ii)

:::note[Calcular $\text{red}(A)$ y la matriz de paso $P$]
Dada $A = \begin{pmatrix} 1 & 1 & 2 \\ 4 & 3 & -3 \\ 7 & 5 & -8 \end{pmatrix}$, vamos limpiando columna por columna:

1. **Ceros debajo del primer pivote (col. 1):** $F_2 \leftarrow F_2 - 4F_1$ ($F_{21}(-4)$) y $F_3 \leftarrow F_3 - 7F_1$ ($F_{31}(-7)$):

   $$
   \begin{pmatrix} 1 & 1 & 2 \\ 0 & -1 & -11 \\ 0 & -2 & -22 \end{pmatrix}
   $$

2. **Convertir el segundo pivote en $1$:** $F_2 \leftarrow -F_2$ ($F_2(-1)$):

   $$
   \begin{pmatrix} 1 & 1 & 2 \\ 0 & 1 & 11 \\ 0 & -2 & -22 \end{pmatrix}
   $$

3. **Ceros abajo y arriba del segundo pivote:** $F_3 \leftarrow F_3 + 2F_2$ ($F_{32}(2)$) y $F_1 \leftarrow F_1 - F_2$ ($F_{12}(-1)$):

   $$
   \text{red}(A) = \begin{pmatrix} 1 & 0 & -9 \\ 0 & 1 & 11 \\ 0 & 0 & 0 \end{pmatrix}
   $$

4. **Matriz de paso $P$ (de derecha a izquierda):**

   $$
   P = F_{12}(-1)\, F_{32}(2)\, F_2(-1)\, F_{31}(-7)\, F_{21}(-4) = \begin{pmatrix} -3 & 1 & 0 \\ 4 & -1 & 0 \\ 1 & -2 & 1 \end{pmatrix}
   $$

   *(Nota: Como $A$ tiene una fila de ceros al reducirla, no es regular y $\text{red}(A)$ no se puede expresar como producto de elementales; la que sí se expresa es $P$).*

:::

### 4. Resolución de sistemas lineales $A\mathbf{x} = \mathbf{b}$

Si aplicas Gauss-Jordan a la matriz ampliada $(A \mid \mathbf{b}) \to (\text{red}(A) \mid P\mathbf{b})$, el sistema nuevo tiene exactamente las **mismas soluciones** que el original:

1. **Sistema Incompatible (SI — sin solución):** si alguna fila de $(\text{red}(A) \mid P\mathbf{b})$ tiene todo ceros a la izquierda y un número $c \neq 0$ a la derecha (dice $0 = c$, imposible).
2. **Sistema Compatible Determinado (SCD — solución única):** no hay contradicciones y cada columna de $\text{red}(A)$ tiene su pivote ($\text{rango}(A) = n$).
3. **Sistema Compatible Indeterminado (SCI — infinitas soluciones):** no hay contradicciones y quedan columnas sin pivote ($r = \text{rango}(A) < n$). Esas $n - r$ variables sin pivote son libres (se llaman $\lambda_1, \dots, \lambda_{n-r}$) y despejas las demás en función de ellas.

***

## 1.5 Determinantes

El determinante $\det(A) = |A|$ es un número asociado a toda **matriz cuadrada** $A \in \mathcal{M}_n$ que nos dice, sobre todo, si la matriz es invertible ($\det A \neq 0$) o si sus filas/columnas son redundantes ($\det A = 0$).

* **Orden $2 \times 2$:** $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$.
* **Orden $3 \times 3$:** Regla de Sarrus (diagonales principales menos diagonales secundarias).
* **Orden $n \times n$ (Desarrollo por cofactores o adjuntos, Subsección 1.5.1):**
  Elige la fila $i$ (o columna $j$) que tenga **más ceros** y suma:

  $$
  \det(A) = \sum_{j=1}^n a_{ij}\, A_{ij} \qquad \text{donde } A_{ij} = (-1)^{i+j} \det(M_{ij})
  $$

  Aquí $M_{ij}$ es la submatriz que queda al tachar la fila $i$ y la columna $j$, y $(-1)^{i+j}$ sigue un tablero de ajedrez de signos $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$.

### Propiedades muy útiles para simplificar cuentas (Subsección 1.5.2)

* $\det(A^T) = \det(A)$.
* $\det(AB) = \det(A)\det(B)$, y si es invertible, $\det(A^{-1}) = \frac{1}{\det(A)}$.
* **Matriz triangular o diagonal:** su determinante es el **producto de su diagonal principal**.
* **¿Qué le hacen las operaciones por filas al determinante?**
  * **Cambiar dos filas** ($F_{ij}$): cambia el signo ($\times -1$).
  * **Multiplicar una fila por $\lambda$** ($F_i(\lambda)$): multiplica el determinante por $\lambda$. *(Ojo: si multiplicas TODA la matriz $n\times n$ por $\lambda$, sale $\det(\lambda A) = \lambda^n \det(A)$).*
  * **Sumar un múltiplo de otra fila** ($F_{ij}(\lambda)$): **no cambia el determinante** (¡el mejor truco para fabricar ceros antes de desarrollar!).

### Calcular el rango con determinantes (Subsección 1.5.3)

El $\text{rango}(A)$ es también el **tamaño de la mayor submatriz cuadrada dentro de $A$ cuyo determinante sea distinto de cero**. En la práctica: busca un menor $2\times 2$ no nulo y ve añadiendo una fila y una columna ("orlar") para ver si llegas a un $3\times 3$ no nulo.

***

## 1.6 Matriz Inversa

Si una matriz cuadrada $A$ tiene $\det(A) \neq 0$, existe una única matriz $A^{-1}$ tal que $A A^{-1} = A^{-1} A = I_n$. Tienes **dos métodos** para calcularla:

### Método 1: Por la Matriz Adjunta (Teorema 1.3)

$$
A^{-1} = \frac{1}{\det(A)} \, (\text{Adj}(A))^T
$$

**Pasos:**

1. Calcula $\det(A)$. Si da $0$, termina: **no tiene inversa**.
2. Calcula cada adjunto $A_{ij} = (-1)^{i+j}\det(M_{ij})$ y colócalos en $\text{Adj}(A)$.
3. **Transpón** $\text{Adj}(A)$ *(¡el olvido más típico del examen!)*.
4. Divide todo entre $\det(A)$.

* **Atajo para $2 \times 2$:** $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.

### Método 2: Por Gauss-Jordan (Subsección 1.6.2)

Muy cómodo para matrices $3\times 3$ o $4\times 4$, y obligatorio si además te piden expresar $A^{-1}$ como producto de matrices elementales:

$$
(A \mid I_n) \xrightarrow{\text{op. filas}} (I_n \mid A^{-1})
$$

Si en la izquierda aparece una fila completa de ceros, es que $\det(A) = 0$ y **$A$ no tiene inversa**. Si llegas a $I_n$, las operaciones aplicadas te dan directamente $A^{-1} = E_k \cdots E_1$ (y su inversa $A = E_1^{-1} \cdots E_k^{-1}$).

***

## 📌 Resumen rápido de la UD 1

* En matrices, $AB \neq BA$, y al trasponer o invertir un producto **se invierte el orden**.
* En operaciones internas: primero comprueba **cerradura**; al hallar neutro o simétrico, verifica que **pertenece al conjunto**.
* En Gauss-Jordan: $(A \mid I) \to (\text{red}(A) \mid P)$ da $PA = \text{red}(A)$, con las matrices elementales escritas **de derecha a izquierda**.
* $A$ es invertible $\iff \det(A) \neq 0 \iff \text{rango}(A) = n \iff \text{red}(A) = I_n$.
* 👉 **Para practicar con ejercicios reales resueltos:** [Chuleta Ficha 01](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/01_algebra_matrices_operaciones_y_sistemas).
