---
title: 01_Algebra_Matrices_Operaciones_y_Sistemas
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

# 📘 Ficha 01: Operaciones Internas, Gauss-Jordan, Inversa y Sistemas

***

## Tipo 1.1 — Operaciones internas y propiedades

### 🧭 Guía paso a paso

1. **Cerradura (Paso 0):** Comprueba que $\forall x, y \in A$, el resultado $x * y \in A$.
2. **Conmutativa:** Comprueba si $x * y = y * x$ para cualesquiera $x, y \in A$. Si falla, da un **contraejemplo concreto**.
3. **Asociativa:** Calcula por separado $(x * y) * z$ y $x * (y * z)$ y comprueba si son idénticos. Si falla, da un contraejemplo.
4. **Elemento neutro ($e \in A$):** Plantea $x * e = x$ (y también $e * x = x$ si no es conmutativa). Despeja $e$:
   * Debe ser **único e independiente de $x$**.
   * **Comprueba que $e \in A$** (ej. si $A = \mathbb{Z}$, $e = 1/4 \notin \mathbb{Z}$; si $A = \{[a,b] : a \le b\}$, exige $e_1 \le e_2$).
5. **Elemento simétrico ($x' \in A$):** Solo si existe neutro $e$. Plantea $x * x' = e$ y $x' * x = e$, despeja $x'$ y comprueba para qué elementos $x$ pertenece $x'$ a $A$ (ej. cuidado con dividir por cero o con $a \le b$ en intervalos).
6. **Tabla de Cayley ($M = \{a,b,c\}$):**
   * **Conmutativa $\iff$** la tabla es simétrica respecto a la diagonal principal.
   * **Neutro $e$:** la fila de $e$ y la columna de $e$ deben copiar exactamente la cabecera $(a,b,c)$ en el mismo orden.

***

### ✅ Ejercicios resueltos (Tipo 1.1)

#### Resuelto A — Intervalos compactos (Febrero 2022, Modelo A — Ej. 1.i)

> **Enunciado:** Sea $M = \{[a, b] : a \le b,\ a,b \in \mathbb{R}\}$ y $[a, b] \oplus [c, d] = [a+c, b+d]$. Estudie si es conmutativa, asociativa y si existe neutro.

* **Cerradura:** Si $a \le b$ y $c \le d \implies a + c \le b + d \implies [a+c, b+d] \in M$.
* **Conmutativa:** $[a,b] \oplus [c,d] = [a+c, b+d] = [c+a, d+b] = [c,d] \oplus [a,b]$ (por conmutatividad en $\mathbb{R}$). **Sí.**
* **Asociativa:** $([a,b]\oplus[c,d])\oplus[e,f] = [(a+c)+e, (b+d)+f] = [a+(c+e), b+(d+f)] = [a,b]\oplus([c,d]\oplus[e,f])$. **Sí.**
* **Neutro:** $[a,b] \oplus [e_1, e_2] = [a,b] \iff a+e_1=a,\ b+e_2=b \iff e_1=0,\ e_2=0$. Como $0 \le 0$, $[0,0] \in M$ (y por conmutatividad vale a ambos lados). **Sí, es $[0,0]$.**
* *(Nota simétrico: $[-a,-b]$ solo está en $M$ si $-a \le -b \iff a \ge b$, luego solo tienen simétrico los intervalos $[a,a]$).*

#### Resuelto B — Operación con valor absoluto que NO tiene neutro (PEC 2021-22 — Ej. 1.i)

> **Enunciado:** En $\mathbb{R}$, $a \star b = \frac{1}{2}(|a|b + a|b|)$. Estudie conmutatividad, asociatividad y neutro (contraejemplo si falla).

Analizando los signos de $a, b$:
$a \star b = \begin{cases} ab & \text{si } a, b > 0, \\ -ab & \text{si } a, b < 0, \\ 0 & \text{en caso contrario.} \end{cases}$

* **Conmutativa:** $a \star b = \frac{1}{2}(|a|b + a|b|) = \frac{1}{2}(|b|a + b|a|) = b \star a$. **Sí.**
* **Asociativa:** Tanto $(a \star b) \star c$ como $a \star (b \star c)$ valen $abc$ si $a,b,c > 0$, valen $-abc$ si $a,b,c < 0$, y $0$ en cualquier otro caso (ya que $a\star b > 0 \iff a,b > 0$ y $a\star b < 0 \iff a,b < 0$). **Sí es asociativa.**
* **Neutro:** Si existiera $e \in \mathbb{R}$, para $a = 1$ debería ser $1 \star e = 1 \implies e > 0$ y $1\cdot e = 1 \implies e = 1$. Comprobamos para $a = -1$:
  $(-1) \star 1 = \frac{1}{2}\big(|-1|\cdot 1 + (-1)\cdot |1|\big) = 0 \neq -1$
  **No existe elemento neutro.**

#### Resuelto C — Operaciones en $\mathbb{Z}$ y en $\mathbb{R}$ con cálculo de neutro e inverso (Feb 2020 A + Feb 2019 1ª sem)

1. **En $\mathbb{Z}$, $n \circ m = nm + n + m$ (Feb 2020 A):**
   * **Conmutativa:** $nm+n+m = mn+m+n = m \circ n$. **Sí.**
   * **Asociativa:** $n \circ (m \circ r) = n(mr+m+r) + n + mr + m + r = m + n + r + mn + mr + nr + mnr$, simétrico en $(n,m,r)$, igual a $(n\circ m)\circ r$. **Sí.**
   * **Neutro:** $n \circ e = n \iff ne + n + e = n \iff e(n+1) = 0\ \forall n \in \mathbb{Z} \implies e = 0 \in \mathbb{Z}$. **Sí ($e=0$).**
2. **En $\mathbb{R}$, $a \diamond b = (a+b)^2 - (a-b)^2$ (Feb 2019 1ª sem):**
   * Simplificar primero: $a \diamond b = (a^2+2ab+b^2)-(a^2-2ab+b^2) = 4ab$.
   * **Neutro:** $4ae = a\ \forall a \implies e = \frac{1}{4} \in \mathbb{R}$.
   * **Inverso de $a = \frac{1}{2}$:** $\frac{1}{2} \diamond a' = \frac{1}{4} \iff 4\cdot\frac{1}{2}\cdot a' = \frac{1}{4} \iff 2a' = \frac{1}{4} \implies a' = \frac{1}{8}$. *(En general $a' = \frac{1}{16a}$ para $a \neq 0$).*

#### Resuelto D — Tabla de Cayley (PED 2010)

> **Enunciado:** En $M = \{a, b, c\}$, $a \circ a = b,\ a\circ b = a,\ a\circ c = a$; $\ b\circ a = c,\ b\circ b = a,\ b\circ c = b$; $\ c\circ a = c,\ c\circ b = b,\ c\circ c = b$.

* **Conmutativa:** $a \circ b = a \neq c = b \circ a \implies$ **No es conmutativa.**
* **Neutro:** De la fila de $b$ ($b\circ a=c, b\circ b=a, b\circ c=b$), el único candidato que deja fijo a $b$ es $c$, pero $c \circ c = b \neq c$. **No hay neutro** (luego tampoco es grupo).

***

## Tipo 1.2 — Gauss-Jordan, matriz de paso P y matrices elementales

### 🧭 Guía paso a paso (Notación oficial UNED)

| Operación elemental                             |                       Matriz elemental                      |                  Inversa                  |
| :---------------------------------------------- | :---------------------------------------------------------: | :---------------------------------------: |
| $F_i \leftrightarrow F_j$                       |       $F_{ij}$ *(identidad con filas $i,j$ cambiadas)*      |           $F_{ij}^{-1} = F_{ij}$          |
| $F_i \leftarrow \lambda F_i$ ($\lambda \neq 0$) |  $F_i(\lambda)$ *(cambia el $1$ de fila $i$ por $\lambda$)* |    $F_i(\lambda)^{-1} = F_i(1/\lambda)$   |
| $F_i \leftarrow F_i + \lambda F_j$              | $F_{ij}(\lambda)$ *(pone $\lambda$ en la posición $(i,j)$)* | $F_{ij}(\lambda)^{-1} = F_{ij}(-\lambda)$ |

1. Forma $(A \mid I_m)$ y aplica operaciones por filas hasta llevar $A$ a su escalonada reducida $\text{red}(A)$:
   $(A \mid I_m) \xrightarrow{\text{op. } E_1, \dots, E_k} (\text{red}(A) \mid P)$
2. **Orden del producto:** La **primera** operación va **pegada a $A$** (a la derecha):
   $P = E_k \cdots E_2 E_1 \qquad \text{cumpliendo } PA = \text{red}(A)$
3. **Inversa de $P$:** $P^{-1} = E_1^{-1} E_2^{-1} \cdots E_k^{-1}$, y cumple $A = P^{-1}\text{red}(A)$.
4. **Rango:** $\text{rango}(A) =$ número de pivotes (filas no nulas) de $\text{red}(A)$.

***

### ✅ Ejercicios resueltos (Tipo 1.2)

#### Resuelto A — $\text{red}(A)$, $P$ como producto de elementales y $P^{-1}$ (Febrero 2023, Modelo A — Ej. 1)

> **Enunciado:** Dada $A = \begin{pmatrix} 0 & 1 \\ 0 & 1 \\ 1 & 1 \\ 1 & 1 \end{pmatrix}$, calcule $\text{red}(A)$, exprese $P$ ($PA = \text{red}(A)$) como producto de elementales y halle $P^{-1}$.

1. Reducción sobre $(A \mid I_4)$:
   $\begin{pmatrix} 0 & 1 & 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{F_1 \leftrightarrow F_3} \begin{pmatrix} 1 & 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{F_4 \leftarrow F_4 - F_1} \begin{pmatrix} 1 & 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & -1 & 1 \end{pmatrix}$
   $\xrightarrow[F_3 \leftarrow F_3 - F_2]{F_1 \leftarrow F_1 - F_2} \begin{pmatrix} 1 & 0 & 0 & -1 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & -1 & 0 & 0 \\ 0 & 0 & 0 & 0 & -1 & 1 \end{pmatrix}$
   *(Para llegar a $\text{red}(A)$, aún falta poner ceros en la col. 2? No, la col. 2 ya tiene pivote 1 y ceros arriba y abajo! Y en la fila 3 la col. 3 es de $I_4$, no de $A$!)*
   Luego:
   $\text{red}(A) = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \\ 0 & 0 \end{pmatrix}, \qquad P = \begin{pmatrix} 0 & -1 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & -1 & 0 & 0 \\ 0 & 0 & -1 & 1 \end{pmatrix}$
2. **Como producto de elementales (de derecha a izquierda):**
   $P = F_{32}(-1) F_{12}(-1) F_{41}(-1) F_{13}$
3. **Existencia y cálculo de $P^{-1}$:** Toda matriz de paso es invertible por ser producto de matrices elementales regulares:
   $P^{-1} = F_{13}^{-1} F_{41}(-1)^{-1} F_{12}(-1)^{-1} F_{32}(-1)^{-1} = F_{13}\, F_{41}(1)\, F_{12}(1)\, F_{32}(1) = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 1 \end{pmatrix}$
   *(Comprobación: $P \cdot P^{-1} = I_4$).*

#### Resuelto B — Reconstruir $A$, resolver $A\mathbf{x} = \mathbf{b}$ y $\ker A$ dados $\text{red}(A)$ y $P$ (PEC 2023-24 — Ej. 1)

> **Enunciado:** Con $\text{red}(A) = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{pmatrix}$, $P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ ($PA = \text{red}(A)$) y $\mathbf{b} = \begin{pmatrix} 1 \\ 0 \\ -3 \end{pmatrix}$, halle $A$, $\text{Sol}(A,\mathbf{b})$ y una base de $\ker A$.

1. **Matriz $A$:** $A = P^{-1}\text{red}(A)$. Calculamos $P^{-1} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}$, luego:
   $A = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{pmatrix} = \begin{pmatrix} 1 & -1 & 0 & -3 \\ 0 & 1 & -1 & 1 \\ 0 & 0 & 1 & 2 \end{pmatrix}$
2. **Solución de $A\mathbf{x}=\mathbf{b}$:** $PA\mathbf{x} = P\mathbf{b} \iff \text{red}(A)\mathbf{x} = P\mathbf{b}$, donde $P\mathbf{b} = \begin{pmatrix} -2 \\ -3 \\ -3 \end{pmatrix}$:
   $x_1 = -2,\quad x_2 + 3x_4 = -3,\quad x_3 + 2x_4 = -3 \xrightarrow{x_4 = \lambda} \text{Sol}(A,\mathbf{b}) = \{(-2, -3-3\lambda, -3-2\lambda, \lambda) : \lambda \in \mathbb{R}\}$
3. **Base de $\ker A$:** Es la parte homogénea (los coeficientes de $\lambda$):
   $\text{Sol}(A,\mathbf{b}) = (-2,-3,-3,0) + G[\{(0,-3,-2,1)\}] \implies \text{Base}(\ker A) = \{(0,-3,-2,1)\}$

***

## Tipo 1.3 — Determinantes y Matriz Inversa

### 🧭 Guía paso a paso

1. **Determinante $n \times n$:** Elige la fila o columna con **más ceros** y desarrolla: $\det A = \sum_j a_{ij}(-1)^{i+j}\det(M_{ij})$. También puedes hacer ceros antes sumando múltiplos de filas ($F_{ij}(\lambda)$ **no cambia** el determinante; $F_{ij}$ **cambia el signo**; $F_i(\lambda)$ **multiplica por $\lambda$**).
2. **Inversa por Adjunta (Teorema 1.3):** Existe $A^{-1} \iff \det A \neq 0$. En tal caso:
   $A^{-1} = \frac{1}{\det A}\,(\text{Adj}(A))^T, \qquad (\text{Adj}(A))_{ij} = (-1)^{i+j}\det(M_{ij})$
   * **Atajo $2\times 2$:** $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.
3. **Inversa por Gauss-Jordan y producto de elementales (Subsección 1.6.2):**
   $(A \mid I_n) \xrightarrow{E_1, \dots, E_k} (I_n \mid A^{-1})$
   Entonces $A^{-1} = E_k \cdots E_1$ y $A = (A^{-1})^{-1} = E_1^{-1} \cdots E_k^{-1}$.

***

### ✅ Ejercicios resueltos (Tipo 1.3)

#### Resuelto A — Determinante $4\times 4$ con parámetros (PED 2010 / Feb 2011)

> **Enunciado:** Calcule $\det M$ siendo $M = \begin{pmatrix} a & b & c & d \\ e & 0 & e & 0 \\ 0 & f & 0 & 0 \\ 0 & 0 & g & 0 \end{pmatrix}$.

Desarrollamos por la **4ª columna** (3 ceros):
$\det M = (-1)^{1+4} \cdot d \cdot \det\begin{pmatrix} e & 0 & e \\ 0 & f & 0 \\ 0 & 0 & g \end{pmatrix} = -d \cdot (e f g) = -defg$
*(La submatriz $3\times 3$ es triangular superior, luego su determinante es el producto de su diagonal).*

#### Resuelto B — Inversa por Adjunta (Febrero 2026, Modelo A — cálculo de $B^{-1}$)

> **Enunciado:** Calcule $B^{-1}$ para $B = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ mediante la matriz adjunta.

1. $\det B = 1 \cdot 1 \cdot 1 = 1 \neq 0$ (triangular superior).
2. Calculamos la matriz de adjuntos $\text{Adj}(B)$ con signos $(-1)^{i+j}$:
   $\text{Adj}(B) = \begin{pmatrix} +1 & -0 & +0 \\ -1 & +1 & -0 \\ +0 & -1 & +1 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & -1 & 1 \end{pmatrix}$
3. **Transponemos** y dividimos por $\det B = 1$:
   $B^{-1} = (\text{Adj}(B))^T = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}$

#### Resuelto C — Inversa por Gauss-Jordan + $A^{-1}$ y $A$ en elementales (PEC 2021-22 — Ej. 1.ii)

> **Enunciado:** Dada $A = \begin{pmatrix} 0 & -1 & 1 \\ 1 & -2 & 1 \\ 0 & 2 & -1 \end{pmatrix}$, halle $A^{-1}$ y exprese $A^{-1}$ y $A$ como producto de elementales.

1. $(A \mid I_3) \to (I_3 \mid A^{-1})$:
   $\begin{pmatrix} 0 & -1 & 1 & 1 & 0 & 0 \\ 1 & -2 & 1 & 0 & 1 & 0 \\ 0 & 2 & -1 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{F_1 \leftrightarrow F_2} \begin{pmatrix} 1 & -2 & 1 & 0 & 1 & 0 \\ 0 & -1 & 1 & 1 & 0 & 0 \\ 0 & 2 & -1 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{F_2 \leftarrow -F_2} \begin{pmatrix} 1 & -2 & 1 & 0 & 1 & 0 \\ 0 & 1 & -1 & -1 & 0 & 0 \\ 0 & 2 & -1 & 0 & 0 & 1 \end{pmatrix}$
   $\xrightarrow{F_3 \leftarrow F_3 - 2F_2} \begin{pmatrix} 1 & -2 & 1 & 0 & 1 & 0 \\ 0 & 1 & -1 & -1 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 1 \end{pmatrix} \xrightarrow{F_1 \leftarrow F_1 + 2F_2} \begin{pmatrix} 1 & 0 & -1 & -2 & 1 & 0 \\ 0 & 1 & -1 & -1 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 1 \end{pmatrix}$
   $\xrightarrow[F_1 \leftarrow F_1 + F_3]{F_2 \leftarrow F_2 + F_3} \begin{pmatrix} 1 & 0 & 0 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 2 & 0 & 1 \end{pmatrix} \implies A^{-1} = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 2 & 0 & 1 \end{pmatrix}$
2. **Descomposiciones en elementales:**
   $A^{-1} = F_{13}(1)\,F_{23}(1)\,F_{12}(2)\,F_{32}(-2)\,F_2(-1)\,F_{12}$
   $A = (A^{-1})^{-1} = F_{12}\,F_2(-1)\,F_{32}(2)\,F_{12}(-2)\,F_{23}(-1)\,F_{13}(-1)$

***

## Tipo 1.4 — Sistemas lineales (Rouché-Frobenius y núcleo)

### 🧭 Guía paso a paso

1. Escribe $A\mathbf{x} = \mathbf{b}$ y reduce la ampliada $(A \mid \mathbf{b}) \to (\text{red}(A) \mid \mathbf{b}')$.
2. **Clasifica (Teorema de Rouché-Frobenius, Teorema 2.1):**
   * Si aparece $(0,\dots,0 \mid c)$ con $c \neq 0$: $\text{rango}(A) < \text{rango}(A\mid\mathbf{b}) \implies$ **Incompatible (SI)**.
   * Si $\text{rango}(A) = \text{rango}(A\mid\mathbf{b}) = n$ (nº incógnitas): **Compatible Determinado (SCD)** (solución única).
   * Si $\text{rango}(A) = \text{rango}(A\mid\mathbf{b}) = r < n$: **Compatible Indeterminado (SCI)** con **$n - r$ parámetros libres**.
3. Asigna parámetros $\lambda_1, \dots, \lambda_{n-r}$ a las variables de columnas **sin pivote** y despeja las variables con pivote.
4. Escribe $\text{Sol}(A,\mathbf{b}) = \mathbf{x}_p + G[\{\mathbf{v}_1, \dots, \mathbf{v}_{n-r}\}]$; los vectores $\{\mathbf{v}_1, \dots, \mathbf{v}_{n-r}\}$ forman automáticamente una **base de $\ker A$**.

***

### ✅ Ejercicios resueltos (Tipo 1.4)

#### Resuelto A — Sistema $3\times 4$ no homogéneo SCI y base de $\ker A$ (Febrero 2024, Modelo B — Ej. 1)

> **Enunciado:** Clasifique y resuelva $\begin{cases} x + y + z + t = 1 \\ y + 2z - t = 2 \\ x + 3z + 5t = 3 \end{cases}$ y halle una base de $\ker A$.

1. Matriz ampliada y escalonamiento:
   $\begin{pmatrix} 1 & 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & -1 & 2 \\ 1 & 0 & 3 & 5 & 3 \end{pmatrix} \xrightarrow{F_3 \leftarrow F_3 - F_1} \begin{pmatrix} 1 & 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & -1 & 2 \\ 0 & -1 & 2 & 4 & 2 \end{pmatrix} \xrightarrow{F_3 \leftarrow F_3 + F_2} \begin{pmatrix} 1 & 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & -1 & 2 \\ 0 & 0 & 4 & 3 & 4 \end{pmatrix}$
   Como $\text{rango}(A) = \text{rango}(A\mid \mathbf{b}) = 3 < 4 = n$, es **SCI con $4 - 3 = 1$ parámetro**.
2. Seguimos reduciendo hacia arriba (Gauss-Jordan) o despejamos desde abajo tomando $t = \lambda$:
   * De fila 3: $4z + 3\lambda = 4 \implies z = 1 - \frac{3}{4}\lambda$.
   * De fila 2: $y = 2 - 2z + \lambda = 2 - 2\left(1 - \frac{3}{4}\lambda\right) + \lambda = \frac{5}{2}\lambda$.
   * De fila 1: $x = 1 - y - z - \lambda = 1 - \frac{5}{2}\lambda - \left(1 - \frac{3}{4}\lambda\right) - \lambda = -\frac{11}{4}\lambda$.
     *(Comprobación en $F_3$: $-\frac{11}{4}\lambda + 3(1-\frac{3}{4}\lambda) + 5\lambda = 3 + (-\frac{11}{4}-\frac{9}{4}+5)\lambda = 3$. ¡Exacto!)*
3. **Solución y $\ker A$:**
   $\text{Sol} = \left\{(0, 0, 1, 0) + \lambda\left(-\frac{11}{4},\, \frac{5}{2},\, -\frac{3}{4},\, 1\right) : \lambda \in \mathbb{R}\right\}$
   Luego $\ker A = G[\{(-11, 10, -3, 4)\}]$ (multiplicando por $4$ para evitar fracciones, o bien $\left(-\frac{11}{4}, \frac{5}{2}, -\frac{3}{4}, 1\right)$).

#### Resuelto B — Sistema homogéneo con 3 parámetros, $\text{red}(A)$ y $P$ (Septiembre 2026, Modelo A — Ej. 1)

> **Enunciado:** $\begin{cases} x + 2y + 3z + 4w = 0 \\ 2x + 4y + 6z + 8w = 0 \\ -x - 2y - 3z - 4w = 0 \end{cases}$. Clasifique, resuelva y halle $A$, $\text{red}(A)$ y $P$.

1. $A = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 2 & 4 & 6 & 8 \\ -1 & -2 & -3 & -4 \end{pmatrix}$. Aplicando $F_2 \leftarrow F_2 - 2F_1$ ($F_{21}(-2)$) y $F_3 \leftarrow F_3 + F_1$ ($F_{31}(1)$):
   $\text{red}(A) = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}, \qquad P = F_{31}(1) F_{21}(-2) = \begin{pmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$
2. $\text{rango}(A) = 1 < 4$: **SCI con $4 - 1 = 3$ parámetros**. Ecuación única: $x = -2y - 3z - 4w$.
   Tomando $y = \lambda_1,\ z = \lambda_2,\ w = \lambda_3$:
   $\text{Sol} = \ker A = \{(-2\lambda_1 - 3\lambda_2 - 4\lambda_3,\ \lambda_1,\ \lambda_2,\ \lambda_3) : \lambda_1,\lambda_2,\lambda_3 \in \mathbb{R}\}$
