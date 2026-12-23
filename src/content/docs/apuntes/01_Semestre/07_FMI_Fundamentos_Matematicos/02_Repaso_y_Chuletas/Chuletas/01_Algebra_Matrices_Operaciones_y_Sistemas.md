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
