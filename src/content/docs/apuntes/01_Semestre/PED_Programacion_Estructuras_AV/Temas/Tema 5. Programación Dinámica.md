---
title: Tema 5. Programación Dinámica
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - preda
  - tema5
  - programacion-dinamica
---

# Tema 5. Programación Dinámica

## 1. Planteamiento general y Principio de Optimalidad de Bellman

La **Programación Dinámica (PD)** (Richard Bellman, 1955) evita recalcular subproblemas repetidos **memorizando sus soluciones parciales en una tabla** (*bottom-up*), intercambiando un aumento de coste espacial por una reducción drástica del coste temporal (de exponencial a polinomial o pseudopolinomial).

:::note[Diferencia clave con Divide y Vencerás]


* **Divide y Vencerás:** Subproblemas **disjuntos / independientes** (enfoque *top-down* recursivo).
* **Programación Dinámica:** Subproblemas que **se solapan** (las llamadas recursivas se repiten muchas veces). Se construye una tabla de forma iterativa desde los casos base (*bottom-up*).

:::

:::note[Principio de Optimalidad de Bellman]
**«Dada una secuencia óptima de decisiones, toda subsecuencia de ella es, a su vez, óptima.»**
Es condición indispensable para aplicar Programación Dinámica a problemas de optimización.
:::

### Pasos metodológicos para resolver un problema con PD

1. **Plantear la ecuación de recurrencia** (incluyendo casos base y configuraciones inválidas).
2. **Identificar los resultados parciales** y la estructura de tabla necesaria.
3. **Construir la tabla iterativamente:**
   * Inicializar con los casos base.
   * Determinar el **orden de llenado** (por filas, por columnas o por diagonales) de modo que al calcular cada celda ya estén calculadas sus dependencias.
   * Sustituir las llamadas recursivas por consultas a la tabla.
4. *(Si se pide la solución y no solo su valor)*: **Reconstruir la solución** recorriendo hacia atrás la tabla o manteniendo una tabla auxiliar de decisiones.

***

## 2. Problemas clásicos de Programación Dinámica

### 2.1. Sucesión de Fibonacci

$$
F(n) = \begin{cases} 1 & \text{si } n = 0, 1 \\ F(n-1) + F(n-2) & \text{si } n > 1 \end{cases}
$$

* Recursivo directo: **exponencial**.
* Con tabla `t[0..n]` (`FibDin`): tiempo **$O(n)$**, espacio **$O(n)$**.
* Guardando solo los 2 últimos valores (`FibDin2`): tiempo **$O(n)$**, espacio **$O(1)$**.

### 2.2. Coeficientes binomiales (Triángulo de Pascal)

$$
\binom{n}{k} = \begin{cases} 1 & \text{si } k = 0 \text{ o } k = n \\ \binom{n-1}{k-1} + \binom{n-1}{k} & \text{si } 0 < k < n \end{cases}
$$

* Tabla `t[0..n, 0..k]` rellenada **de arriba abajo y de izquierda a derecha** (`t[i, j] <- t[i-1, j-1] + t[i-1, j]`).
* **Coste:** **$O(nk)$** en tiempo y espacio.

### 2.3. Devolución de cambio (monedas arbitrarias)

Dado un conjunto de $N$ tipos de monedas $x_1, \dots, x_N$ (disponibilidad ilimitada) y una cantidad $C$, hallar el **mínimo número de monedas** para pagar $C$. (Recordar que el algoritmo voraz falla para sistemas como $\{1, 6, 10\}$ con $C = 24$: voraz = $6$ monedas, óptimo = $4 \times 6$).

* **Ecuación de recurrencia** ($t[k, C']$ = mínimo n.º de monedas usando tipos $1..k$ para dar $C'$):

  $$
  \text{cambio}(k, C') = \begin{cases} 0 & \text{si } C' = 0 \quad (0 \le k \le N) \\ \infty & \text{si } k = 0, \, C' > 0 \\ \text{cambio}(k-1, C') & \text{si } x_k > C' \\ \min\{\text{cambio}(k-1, C'), \; \text{cambio}(k, C' - x_k) + 1\} & \text{si } x_k \le C' \end{cases}
  $$

* **Tabla y orden de llenado:** `t[1..N, 0..C]`. Se inicializa la columna `0` a `0` y se rellena **por columnas de arriba abajo** (o por filas de izquierda a derecha). Si `i = 1` y `moneda[1] > j`, se pone $\infty$.

* **Coste de construcción:** **$\Theta(NC)$** en tiempo y espacio.

* **Reconstrucción de monedas (`seleccionar_monedas`):** Parte de `(N, C)` hacia `(0, 0)` (asumiendo `t[N, C] < infinito`). Si `i > 1` y `t[i, j] = t[i-1, j]` sube a `i - 1` (no se usó la moneda $i$); si no, incrementa `seleccion[i]` y retrocede `j <- j - moneda[i]`. Coste de reconstrucción: **$\Theta(C)$** según el libro (matemáticamente **$O(N + C)$**).

### 2.4. El viaje por el río

$N$ embarcaderos $1..N$ con corriente río abajo (solo se puede ir de $i$ a $j$ si $i < j$). Conocida la matriz de tarifas directas `T[i, j]`, hallar el coste mínimo entre cualquier par $(i, j)$.

* **Ecuación de recurrencia:**

  $$
  C(i, j) = \begin{cases} 0 & \text{si } i = j \\ \min_{i < k \le j}\{T[i, k] + C(k, j)\} & \text{si } i < j \end{cases}
  $$

  *(Incluye $k = j$, que representa el trayecto directo sin escalas).*
* **Tabla y orden de llenado:** Matriz `C[1..N, 1..N]` (solo triangular superior). Para calcular `C[i, j]` se necesitan celdas **debajo en la misma columna** (`C[k, j]` con $k > i$; en otros problemas por diagonales, celdas a su izquierda en la fila y debajo en la columna), por lo que se rellena **por diagonales** desde la diagonal $d = 1$ (encima de la principal) hasta $d = N - 1$:
  ```pascal
  para i <- 1 hasta N hacer C[i, i] <- 0 fpara
  para diag <- 1 hasta N - 1 hacer
      para i <- 1 hasta N - diag hacer
          C[i, i + diag] <- MinMultiple(T, C, i, i + diag)
      fpara
  fpara
  ```
* **Reconstrucción (`ViajeRio2`):** Tabla auxiliar `E[1..N, 1..N]` que guarda el embarcadero escala $k$ óptimo.
* **Coste:** **$O(N^3)$** temporal (2 bucles + búsqueda de $k$ en $O(N)$), **$O(N^2)$** espacial.

### 2.5. La mochila entera (0-1)

$n$ objetos indivisibles con volúmenes **enteros** $v_1, \dots, v_n$ y beneficios $b_1, \dots, b_n$, y una mochila de capacidad entera $V$. Maximizar $\sum_{i=1}^n x_i b_i$ sujeto a $\sum_{i=1}^n x_i v_i \le V$ con $x_i \in \{0, 1\}$.

:::note[Diferencia con la Mochila Voraz (Tema 3)]
Al ser los objetos **indivisibles** ($0$ o $1$), la estrategia voraz por $b_i/v_i$ deja de ser óptima. La PD sí encuentra el óptimo exacto siempre que los volúmenes sean **enteros**.
:::

* **Ecuación de recurrencia:**

  $$
  \text{mochila}(i, W) = \begin{cases} 0 & \text{si } i = 0, \, W \ge 0 \\ -\infty & \text{si } W < 0 \\ \text{mochila}(i-1, W) & \text{si } i > 0 \text{ y } v_i > W \\ \max\{\text{mochila}(i-1, W), \; b_i + \text{mochila}(i-1, W - v_i)\} & \text{si } i > 0 \text{ y } v_i \le W \end{cases}
  $$

* **Tabla y orden de llenado:** `M[0..n, 0..V]`. Se inicializan fila `0` y columna `0` a `0`, y se rellena **por filas de arriba abajo y de izquierda a derecha**. La solución está en `M[n, V]`.

* **Reconstrucción (`ObjetosMochila`):** Desde `i = n` hasta `1` con `W = V`: si `M[i, W] = M[i-1, W]`, entonces `objetos[i] <- 0`; si no, `objetos[i] <- 1` y `W <- W - vol[i]`.

* **Coste:** **$O(nV)$** en tiempo y espacio *(coste pseudopolinomial)*.

### 2.6. Multiplicación asociativa de matrices

Calcular el mínimo número de multiplicaciones escalares para multiplicar una cadena $M_1 M_2 \cdots M_N$, donde cada matriz $M_i$ tiene dimensiones $d_{i-1} \times d_i$ (multiplicar $m\times n$ por $n\times p$ cuesta $m \cdot n \cdot p$ productos escalares). Como el producto de matrices es asociativo pero no conmutativo, solo podemos elegir el **parentizado**.

* **Ecuación de recurrencia** ($E(i, j)$ = coste mínimo de multiplicar $M_i \cdots M_j$):

  $$
  E(i, j) = \begin{cases} 0 & \text{si } i = j \\ \min_{i \le k < j}\{E(i, k) + E(k+1, j) + d_{i-1} d_k d_j\} & \text{si } i < j \end{cases}
  $$

* **Tabla y orden de llenado:** `mult[1..N, 1..N]` (triangular superior). Diagonal principal a `0`, y relleno **por diagonales** `diag = 1..N-1` (`j = i + diag`). La solución está en `mult[1, N]`.

* **Reconstrucción (`pos[1..N, 1..N]` + `EscribeParentizado`):** Guarda el punto de corte `k` óptimo en `pos[i, j]`; luego imprime recursivamente `(`, subcadena `i..k`, subcadena `k+1..j`, `)` en tiempo $O(N)$.

* **Coste:** **$O(N^3)$** temporal y **$O(N^2)$** espacial.

### 2.7. Camino mínimo entre todos los pares de nodos: Algoritmo de Floyd

Dado un grafo dirigido $G = \langle N, A \rangle$ con pesos $\ge 0$ según el libro (en general también admite pesos negativos siempre que **no existan ciclos negativos**), con matriz de adyacencia `A[1..N, 1..N]`, calcular el camino más corto entre **todos los pares de nodos** $(i, j)$.

* **Ecuación de recurrencia** ($M(i, j, k)$ = coste mínimo de $i$ a $j$ usando solo nodos intermedios en $\{1..k\}$):

  $$
  M(i, j, k) = \begin{cases} 0 & \text{si } k = 0 \text{ y } i = j \\ A[i, j] & \text{si } k = 0 \text{ y } i \neq j \\ \min\{M(i, j, k-1), \; M(i, k, k-1) + M(k, j, k-1)\} & \text{si } k > 0 \end{cases}
  $$

* **Optimización espacial:** Como la capa $k$ solo depende de la capa $k-1$, se sobrescribe **una única matriz `M[1..N, 1..N]`**, bajando el espacio de $O(N^3)$ a **$O(N^2)$**.

```pascal
fun Floyd2(A: Tabla, N: entero, M: Tabla, ruta: Tabla)
    para i <- 1 hasta N hacer
        para j <- 1 hasta N hacer
            M[i, j] <- A[i, j]
            ruta[i, j] <- 0
        fpara
    fpara
    para k <- 1 hasta N hacer
        para i <- 1 hasta N hacer
            para j <- 1 hasta N hacer
                tmp <- M[i, k] + M[k, j]
                si tmp < M[i, j] entonces
                    M[i, j] <- tmp
                    ruta[i, j] <- k
                fsi
            fpara
        fpara
    fpara
ffun
```

* **Reconstrucción (`ImprimeRutaRec(ruta, i, j)`):** Si `k = ruta[i, j] <> 0`, imprime recursivamente `(i, k)`, luego `k`, luego `(k, j)`.
* **Coste:** **$O(N^3)$** temporal, **$O(N^2)$** espacial.
* **Floyd vs. Dijkstra (para todos los pares):**
  * **Grafos densos:** Preferible **Floyd** (mismo orden $O(N^3)$ que $N$ ejecuciones de Dijkstra, pero con operaciones más simples y menor constante oculta).
  * **Grafos dispersos** *(con pesos $\ge 0$)*: Preferible ejecutar **Dijkstra** desde cada nodo usando listas de adyacencia + montículo ($O(N(N + a)\log N)$, o $O(N \cdot a \log N)$ si $a \ge N$).

### 2.8. Distancia de edición

Dadas dos cadenas $X = x_1 \dots x_n$ e $Y = y_1 \dots y_m$, hallar el **número mínimo de operaciones** (borrar carácter de $X$, insertar carácter de $Y$ en $X$, sustituir carácter de $X$ por uno de $Y$) para transformar $X$ en $Y$.

* **Ecuación de recurrencia** ($C(i, j)$ = mínimo n.º de cambios de $x_1\dots x_i$ a $y_1\dots y_j$):

  $$
  C(i, j) = \begin{cases} i & \text{si } j = 0 \quad (\text{borrar } i \text{ caracteres}) \\ j & \text{si } i = 0 \quad (\text{insertar } j \text{ caracteres}) \\ \min\{C(i-1, j)+1, \; C(i, j-1)+1, \; C(i-1, j-1) + \delta(x_i, y_j)\} & \text{si } i > 0, j > 0 \end{cases}
  $$

  donde $\delta(x_i, y_j) = 0$ si $x_i = y_j$, y $\delta(x_i, y_j) = 1$ si $x_i \neq y_j$.
* **Tabla y orden de llenado:** `C[0..n, 0..m]`. Se inicializan fila `0` (`0..m`) y columna `0` (`0..n`), y se rellena **por filas de arriba abajo y de izquierda a derecha**. Resultado en `C[n, m]`.
* **Reconstrucción (`IdentificarTrans`):** Retrocede desde `(n, m)` comparando `C[i, j]` con `C[i-1, j]+1` (borrado), `C[i, j-1]+1` (inserción), `C[i-1, j-1]+1` (sustitución) o `C[i-1, j-1]` (coincidencia).
* **Coste:** **$O(nm)$** en tiempo y espacio.

***

## 3. Tabla resumen del Tema 5

| Problema                    | Dimensiones tabla           | Orden de llenado                              | Coste Tiempo |  Coste Espacio  |
| :-------------------------- | :-------------------------- | :-------------------------------------------- | :----------: | :-------------: |
| **Fibonacci**               | $0..n$ (o 2 vars.)          | Lineal $i = 2..n$                             |    $O(n)$    | $O(n)$ / $O(1)$ |
| **Coef. binomiales**        | $(n+1) \times (k+1)$        | Filas $\downarrow$, izq. $\rightarrow$ der.   |    $O(nk)$   |     $O(nk)$     |
| **Devolución cambio**       | $N \times (C+1)$            | Columnas $\downarrow$ (o filas $\rightarrow$) | $\Theta(NC)$ |   $\Theta(NC)$  |
| **Viaje por el río**        | $N \times N$ (triang. sup.) | **Por diagonales** ($d=1..N-1$)               |   $O(N^3)$   |     $O(N^2)$    |
| **Mochila 0-1**             | $(n+1) \times (V+1)$        | Filas $\downarrow$, izq. $\rightarrow$ der.   |    $O(nV)$   |     $O(nV)$     |
| **Mult. matrices**          | $N \times N$ (triang. sup.) | **Por diagonales** ($d=1..N-1$)               |   $O(N^3)$   |     $O(N^2)$    |
| **Floyd** (caminos mínimos) | $N \times N$                | Capas $k=1..N$ sobre misma matriz             |   $O(N^3)$   |     $O(N^2)$    |
| **Distancia de edición**    | $(n+1) \times (m+1)$        | Filas $\downarrow$, izq. $\rightarrow$ der.   |    $O(nm)$   |     $O(nm)$     |

:::note[Claves de examen para el Tema 5]


* **Orden de los bucles en Floyd:** El bucle externo **siempre debe ser `k`** (el nodo intermedio), y los internos `i`, `j`.
* **Diagonales vs. Filas:** Viaje por el río y Multiplicación de matrices se rellenan **por diagonales** (`diag = 1..N-1`); Mochila, Cambio, Binomiales y Distancia de edición se rellenan **por filas/columnas**.
* Si en un problema de distancia de edición los costes de borrado, inserción y sustitución son distintos ($c_b, c_i, c_s$), puede resolverse con PD adaptando los pesos o con Ramificación y Poda (Tema 7).

:::
