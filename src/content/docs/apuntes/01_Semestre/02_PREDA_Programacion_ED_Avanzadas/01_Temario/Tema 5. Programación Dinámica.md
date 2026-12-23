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

:::note[¿De qué va este tema?]
Si Divide y Vencerás es como resolver un puzle partiéndolo en piezas independientes, la **Programación Dinámica** es lo que necesitas cuando esas piezas se repiten una y otra vez. En lugar de recalcular lo mismo mil veces, guardas cada resultado en una tabla y construyes la solución de abajo arriba.

🎧 [Podcast EP05](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep05---programación-dinámica) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/00_moc_preda)

:::

***

## 1. Planteamiento general y Principio de Optimalidad de Bellman

La **Programación Dinámica (PD)** (desarrollada por Richard Bellman entre **1953 y 1954**, y recogida en su obra clásica de **1957**) evita recalcular subproblemas repetidos **memorizando sus soluciones parciales en una tabla** (*bottom-up*), cambiando un aumento moderado de memoria por una reducción drástica del tiempo (de exponencial a polinomial o pseudopolinomial).

:::note[Diferencia clave con Divide y Vencerás]


* **Divide y Vencerás:** Subproblemas **disjuntos / independientes** (enfoque *top-down* recursivo).
* **Programación Dinámica:** Subproblemas que **se solapan** (las llamadas recursivas se repiten exponencialmente). Se rellena una tabla iterativamente desde los casos base (*bottom-up*).

:::

:::note[Principio de Optimalidad de Bellman]
**«Dada una secuencia óptima de decisiones, toda subsecuencia de ella es, a su vez, óptima.»**
Es condición indispensable para poder aplicar Programación Dinámica a problemas de optimización.
:::

### Pasos metodológicos para resolver un problema con PD

1. **Plantear la ecuación de recurrencia** (con casos base bien definidos y casos inválidos).
2. **Identificar los resultados parciales** y la estructura de tabla necesaria.
3. **Construir la tabla iterativamente:**
   * Inicializar con los casos base.
   * Elegir el **orden de llenado** (por filas, por columnas o por diagonales) para que, al calcular cada celda, sus dependencias ya estén resueltas.
   * Sustituir llamadas recursivas por lecturas en la tabla.
4. *(Si se pide la solución concreta y no solo su valor)*: **Reconstruir la solución** recorriendo la tabla hacia atrás o consultando una tabla auxiliar de decisiones.

***

## 2. Problemas clásicos de Programación Dinámica

### 2.1. Sucesión de Fibonacci

$$
F(n) = \begin{cases} 1 & \text{si } n = 0, 1 \\ F(n-1) + F(n-2) & \text{si } n > 1 \end{cases}
$$

:::note[Convención de índices respecto al Tema 2]
En este tema el libro indexa Fibonacci empezando en **$F(0) = F(1) = 1$** ($1, 1, 2, 3, 5, \dots$), mientras que en el [Tema 2. Estructuras de Datos Avanzadas](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-2-estructuras-de-datos-avanzadas) (cota $F_{k+2}$ de los montículos de Fibonacci) se emplea la indexación estándar **$F_0 = 0, F_1 = 1$** ($0, 1, 1, 2, 3, 5, \dots$). Es la misma sucesión desplazada en una posición.
:::

* Recursivo directo: **exponencial**.
* Con tabla `t[0..n]` (`FibDin`): tiempo **$O(n)$**, espacio **$O(n)$**.
* Guardando solo los 2 últimos valores (`FibDin2`): tiempo **$O(n)$**, espacio **$O(1)$**.

***

### 2.2. Coeficientes binomiales (Triángulo de Pascal)

$$
\binom{n}{k} = \begin{cases} 1 & \text{si } k = 0 \text{ o } k = n \\ \binom{n-1}{k-1} + \binom{n-1}{k} & \text{si } 0 < k < n \end{cases}
$$

* Tabla `t[0..n, 0..k]` rellenada **de arriba abajo y de izquierda a derecha** (`t[i, j] <- t[i-1, j-1] + t[i-1, j]`).
* **Coste:** **$O(nk)$** en tiempo y espacio.

***

### 2.3. Devolución de cambio (monedas arbitrarias)

Dado un conjunto de $N$ tipos de monedas $x_1, \dots, x_N$ (disponibilidad ilimitada) y una cantidad $C$, hallar el **mínimo número de monedas** para pagar $C$. *(Recuerda que el algoritmo voraz falla para sistemas como $\{1, 6, 10\}$ con $C = 24$: voraz = $6$ monedas, óptimo = $4 \times 6$).*

* **Ecuación de recurrencia** ($t[k, C']$ = mínimo n.º de monedas usando tipos $1..k$ para pagar $C'$):

$$
\text{cambio}(k, C') = \begin{cases}
0 & \text{si } C' = 0 \text{ y } 0 \le k \le N \\
\infty & \text{si } k = 0 \text{ y } C' > 0 \\
\text{cambio}(k-1, C') & \text{si } k > 0, \, C' > 0 \text{ y } x_k > C' \\
\min\{\text{cambio}(k-1, C'), \; \text{cambio}(k, C' - x_k) + 1\} & \text{si } k > 0, \, C' > 0 \text{ y } x_k \le C'
\end{cases}
$$

* **Tabla y orden de llenado (`t[1..N, 0..C]`):** Se inicializa la columna `0` a `0` y se rellena **por columnas de arriba abajo** (o por filas de izquierda a derecha).
  * **Caso borde en la primera fila (`i = 1`):**
    * Si `moneda[1] > j`, entonces `t[1, j] <- infinito`.
    * Si `moneda[1] <= j`, entonces **`t[1, j] <- 1 + t[1, j - moneda[1]]`** (se añade la moneda `1` a lo ya calculado para `j - moneda[1]`).
* **Coste de construcción:** **$\Theta(NC)$** en tiempo y espacio.
* **Reconstrucción de monedas (`seleccionar_monedas`):** Parte de `(i, j) = (N, C)` (asumiendo `t[N, C] < infinito`) y avanza **`mientras j > 0`** *(no hasta `(0, 0)`, porque en cuanto la cantidad pendiente `j` llega a `0` ya hemos terminado aunque `i > 1`)*: si `i > 1` y `t[i, j] = t[i-1, j]`, sube a `i <- i - 1` (no se usó la moneda $i$); si no, incrementa `seleccion[i]` y retrocede `j <- j - moneda[i]`. Coste de reconstrucción: **$\Theta(C)$** según el libro (matemáticamente **$O(N + C)$**).

**Ejemplo visual:** Monedas $\{1, 3, 4\}$ para devolver $C = 6$:

|  $i$ (moneda) \ $j$ |  `0`  | `1` | `2` | `3` | `4` | `5` |  `6`  |
| :-----------------: | :---: | :-: | :-: | :-: | :-: | :-: | :---: |
| **`1` ($x_1 = 1$)** |   0   |  1  |  2  |  3  |  4  |  5  |   6   |
| **`2` ($x_2 = 3$)** |   0   |  1  |  2  |  1  |  2  |  3  | **2** |
| **`3` ($x_3 = 4$)** | **0** |  1  |  2  |  1  |  1  |  2  | **2** |

* *Reconstrucción desde `(3, 6)` con `mientras j > 0`:* `t[3,6] = t[2,6] = 2` $\to$ sube a `(2,6)`; `t[2,6] = 2 <> t[1,6] = 6` $\to$ coge una de `3` y pasa a `(2,3)`; `t[2,3] = 1 <> t[1,3] = 3` $\to$ coge otra de `3` y pasa a `(2,0)`. Como `j = 0`, **se detiene**! Solución: dos monedas de `3`.

***

### 2.4. El viaje por el río

$N$ embarcaderos $1..N$ con corriente río abajo (solo se puede ir de $i$ a $j$ si $i < j$). Conocida la matriz de tarifas directas `T[i, j]`, hallar el coste mínimo entre cualquier par $(i, j)$.

* **Ecuación de recurrencia:**

$$
C(i, j) = \begin{cases} 0 & \text{si } i = j \\ \min_{i < k \le j}\{T[i, k] + C(k, j)\} & \text{si } i < j \end{cases}
$$

*(Incluye $k = j$, que representa el trayecto directo sin escalas).*

* **Tabla y orden de llenado:** Matriz `C[1..N, 1..N]` (triangular superior). Para calcular `C[i, j]` se necesitan celdas **debajo en la misma columna** (`C[k, j]` con $k > i$), por lo que se rellena **por diagonales** desde la diagonal $d = 1$ (encima de la principal) hasta $d = N - 1$:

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

***

### 2.5. La mochila entera (0-1)

$n$ objetos indivisibles con volúmenes **enteros** $v_1, \dots, v_n$ y beneficios $b_1, \dots, b_n$, y una mochila de capacidad entera $V$. Maximizar $\sum_{i=1}^n x_i b_i$ sujeto a $\sum_{i=1}^n x_i v_i \le V$ con $x_i \in \{0, 1\}$.

:::note[Diferencia con la Mochila Voraz (Tema 3)]
Al ser los objetos **indivisibles** ($0$ o $1$), la estrategia voraz por $b_i/v_i$ deja de ser óptima. La PD sí encuentra el óptimo exacto siempre que los volúmenes sean **enteros**.
:::

* **Ecuación de recurrencia:**

$$
\text{mochila}(i, W) = \begin{cases}
0 & \text{si } i = 0 \text{ y } W \ge 0 \\
-\infty & \text{si } W < 0 \\
\text{mochila}(i-1, W) & \text{si } i > 0, \, W \ge 0 \text{ y } v_i > W \\
\max\{\text{mochila}(i-1, W), \; b_i + \text{mochila}(i-1, W - v_i)\} & \text{si } i > 0, \, W \ge 0 \text{ y } v_i \le W
\end{cases}
$$

* **Tabla y orden de llenado:** `M[0..n, 0..V]`. Se inicializan fila `0` y columna `0` a `0`, y se rellena **por filas de arriba abajo y de izquierda a derecha**. El beneficio óptimo está en `M[n, V]`.
* **Reconstrucción (`ObjetosMochila`):** Desde `i = n` hasta `1` con `W = V`: si `M[i, W] = M[i-1, W]`, entonces `objetos[i] <- 0`; si no, `objetos[i] <- 1` y `W <- W - vol[i]`.
* **Coste:** **$O(nV)$** en tiempo y espacio *(coste pseudopolinomial)*.

**Ejemplo visual:** Capacidad $V = 5$ y 3 objetos: Obj 1 $(v=2, b=3)$, Obj 2 $(v=3, b=4)$, Obj 3 $(v=4, b=5)$:

|       $i$ \ $W$      | `0` | `1` | `2` | `3` | `4` |  `5`  |
| :------------------: | :-: | :-: | :-: | :-: | :-: | :---: |
|   **`0` (ninguno)**  |  0  |  0  |  0  |  0  |  0  |   0   |
| **`1` ($v=2, b=3$)** |  0  |  0  |  3  |  3  |  3  |   3   |
| **`2` ($v=3, b=4$)** |  0  |  0  |  3  |  4  |  4  | **7** |
| **`3` ($v=4, b=5$)** |  0  |  0  |  3  |  4  |  5  | **7** |

* *Reconstrucción desde `(3, 5)`:* `M[3,5] = M[2,5] = 7` $\to$ Obj 3 no entra; `M[2,5] = 7 <> M[1,5] = 3` $\to$ Obj 2 entra y `W = 5 - 3 = 2`; `M[1,2] = 3 <> M[0,2] = 0` $\to$ Obj 1 entra y `W = 0`. Beneficio máximo = `7`.

***

### 2.6. Multiplicación asociativa de matrices

Calcular el mínimo número de multiplicaciones escalares para multiplicar una cadena $M_1 M_2 \cdots M_N$, donde cada matriz $M_i$ tiene dimensiones $d_{i-1} \times d_i$ (multiplicar $m \times n$ por $n \times p$ cuesta $m \cdot n \cdot p$ productos escalares). Como el producto matricial es asociativo pero no conmutativo, solo podemos elegir el **parentizado**.

* **Ecuación de recurrencia** ($E(i, j)$ = coste mínimo de multiplicar $M_i \cdots M_j$):

$$
E(i, j) = \begin{cases} 0 & \text{si } i = j \\ \min_{i \le k < j}\{E(i, k) + E(k+1, j) + d_{i-1} d_k d_j\} & \text{si } i < j \end{cases}
$$

* **Tabla y orden de llenado:** `mult[1..N, 1..N]` (o `m[1..N, 1..N]`, triangular superior). Diagonal principal a `0`, y relleno **por diagonales** `diag = 1..N-1` (`j = i + diag`). La solución está en `mult[1, N]`.
* **Reconstrucción de la parentización óptima:**
  * **Con tabla auxiliar `pos[1..N, 1..N]` (`EscribeParentizado`):** Guarda el punto de corte `k` óptimo en `pos[i, j]`; luego imprime recursivamente `(`, subcadena `i..k`, subcadena `k+1..j`, `)` en tiempo **$O(N)$**.
  * **Sin tabla auxiliar (únicamente desde `m[i, j]` / `mult[i, j]`):** Dado un intervalo $[i, j]$ con $i < j$, basta buscar un corte $k \in [i, j - 1]$ que cumpla la igualdad de la recurrencia:
    $$
    m[i, j] = m[i, k] + m[k + 1, j] + d_{i-1} d_k d_j
    $$
    y reconstruir recursivamente sobre $[i, k]$ y $[k+1, j]$ *(coste de reconstrucción $O(N^2)$ en el peor caso, dominado igualmente por el $O(N^3)$ del llenado)*.
* **Coste:** **$O(N^3)$** temporal y **$O(N^2)$** espacial.

***

### 2.7. Camino mínimo entre todos los pares de nodos: Algoritmo de Floyd

Dado un grafo dirigido $G = \langle N, A \rangle$ con pesos $\ge 0$ según el libro (en general admite pesos negativos siempre que **no existan ciclos negativos**), con matriz de adyacencia `A[1..N, 1..N]` **(asumiendo `A[i, i] = 0` para todo $i$)**, calcular el camino más corto entre **todos los pares de nodos** $(i, j)$.

* **Ecuación de recurrencia** ($M(i, j, k)$ = coste mínimo de $i$ a $j$ usando solo nodos intermedios en $\{1..k\}$):

$$
M(i, j, k) = \begin{cases} 0 & \text{si } k = 0 \text{ y } i = j \\ A[i, j] & \text{si } k = 0 \text{ y } i \neq j \\ \min\{M(i, j, k-1), \; M(i, k, k-1) + M(k, j, k-1)\} & \text{si } k > 0 \end{cases}
$$

* **Optimización espacial:** Como la capa $k$ solo depende de la capa $k-1$, se sobrescribe **una única matriz `M[1..N, 1..N]`**, bajando el espacio de $O(N^3)$ a **$O(N^2)$**.

```pascal
{ Asume A[i, i] = 0 para todo i = 1..N }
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
  * **Grafos densos:** Preferible **Floyd** (mismo orden $O(N^3)$ que $N$ ejecuciones de Dijkstra, pero con bucle muy simple y menor constante oculta).
  * **Grafos dispersos** *(con pesos $\ge 0$)*: Preferible ejecutar **Dijkstra** desde cada nodo usando listas de adyacencia + montículo ($O(N(N + a)\log N)$, o $O(N \cdot a \log N)$ si $a \ge N$).

***

### 2.8. Distancia de edición

Dadas dos cadenas $X = x_1 \dots x_n$ e $Y = y_1 \dots y_m$, hallar el **número mínimo de operaciones** (borrar carácter de $X$, insertar carácter de $Y$ en $X$, sustituir carácter de $X$ por uno de $Y$) para transformar $X$ en $Y$.

* **Ecuación de recurrencia** ($C(i, j)$ = mínimo n.º de cambios de $x_1\dots x_i$ a $y_1\dots y_j$):

$$
C(i, j) = \begin{cases} i & \text{si } j = 0 \quad (\text{borrar } i \text{ caracteres}) \\ j & \text{si } i = 0 \quad (\text{insertar } j \text{ caracteres}) \\ \min\{C(i-1, j)+1, \; C(i, j-1)+1, \; C(i-1, j-1) + \delta(x_i, y_j)\} & \text{si } i > 0, j > 0 \end{cases}
$$

donde $\delta(x_i, y_j) = 0$ si $x_i = y_j$, y $\delta(x_i, y_j) = 1$ si $x_i \neq y_j$.

* **Tabla y orden de llenado:** `C[0..n, 0..m]`. Se inicializan fila `0` (`0..m`) y columna `0` (`0..n`), y se rellena **por filas de arriba abajo y de izquierda a derecha**. Resultado en `C[n, m]`.
* **Reconstrucción (`IdentificarTrans`):** Retrocede desde `(n, m)` comprobando los caracteres y la tabla:
  * Si **`x_i = y_j`** y `C[i, j] = C[i-1, j-1]` $\to$ **coincidencia** (sin coste, avanza a `(i-1, j-1)`).
  * Si **`x_i <> y_j`** y `C[i, j] = C[i-1, j-1] + 1` $\to$ **sustitución** de $x_i$ por $y_j$ (avanza a `(i-1, j-1)`).
  * Si `C[i, j] = C[i-1, j] + 1` $\to$ **borrado** de $x_i$ (avanza a `(i-1, j)`).
  * Si `C[i, j] = C[i, j-1] + 1` $\to$ **inserción** de $y_j$ (avanza a `(i, j-1)`).
  > *(Nota técnica)*: Es imprescindible comprobar explícitamente **`x_i = y_j`** para coincidencia y **`x_i <> y_j`** para sustitución; omitir esa comprobación introduce un bug si se evalúan las ramas en distinto orden o con costes generalizados.
* **Coste:** **$O(nm)$** en tiempo y espacio.

:::note[Otro clásico de examen de PD: Subsecuencia Común Más Larga (LCS)]
Muy preguntado en test de PREDA (*¿qué esquema es más eficiente para hallar la subsecuencia común más larga entre dos cadenas $X[1..n]$ e $Y[1..m]$?* $\to$ **Programación Dinámica**). Comparte estructura de tabla $(n+1) \times (m+1)$ y coste **$O(nm)$** con la Distancia de edición:

$$
L(i, j) = \begin{cases} 0 & \text{si } i = 0 \text{ o } j = 0 \\ 1 + L(i-1, j-1) & \text{si } i, j > 0 \text{ y } x_i = y_j \\ \max\{L(i-1, j), \; L(i, j-1)\} & \text{si } i, j > 0 \text{ y } x_i \neq y_j \end{cases}
$$

:::

***

## 3. Tabla resumen del Tema 5

| Problema                               | Dimensiones tabla           | Orden de llenado                              | Coste Tiempo |  Coste Espacio  |
| :------------------------------------- | :-------------------------- | :-------------------------------------------- | :----------: | :-------------: |
| **Fibonacci**                          | $0..n$ (o 2 vars.)          | Lineal $i = 2..n$                             |    $O(n)$    | $O(n)$ / $O(1)$ |
| **Coef. binomiales**                   | $(n+1) \times (k+1)$        | Filas $\downarrow$, izq. $\rightarrow$ der.   |    $O(nk)$   |     $O(nk)$     |
| **Devolución cambio**                  | $N \times (C+1)$            | Columnas $\downarrow$ (o filas $\rightarrow$) | $\Theta(NC)$ |   $\Theta(NC)$  |
| **Viaje por el río**                   | $N \times N$ (triang. sup.) | **Por diagonales** ($d=1..N-1$)               |   $O(N^3)$   |     $O(N^2)$    |
| **Mochila 0-1**                        | $(n+1) \times (V+1)$        | Filas $\downarrow$, izq. $\rightarrow$ der.   |    $O(nV)$   |     $O(nV)$     |
| **Mult. matrices**                     | $N \times N$ (triang. sup.) | **Por diagonales** ($d=1..N-1$)               |   $O(N^3)$   |     $O(N^2)$    |
| **Floyd** (caminos mínimos)            | $N \times N$                | Capas $k=1..N$ sobre misma matriz             |   $O(N^3)$   |     $O(N^2)$    |
| **Distancia de edición**               | $(n+1) \times (m+1)$        | Filas $\downarrow$, izq. $\rightarrow$ der.   |    $O(nm)$   |     $O(nm)$     |
| **Subsecuencia común más larga (LCS)** | $(n+1) \times (m+1)$        | Filas $\downarrow$, izq. $\rightarrow$ der.   |    $O(nm)$   |     $O(nm)$     |

:::note[Claves de examen para el Tema 5]


* **Orden de los bucles en Floyd:** El bucle externo **siempre debe ser `k`** (el nodo intermedio), y los internos `i`, `j` (asumiendo `A[i, i] = 0`).
* **Diagonales vs. Filas:** Viaje por el río y Multiplicación de matrices se rellenan **por diagonales** (`diag = 1..N-1`); Mochila, Cambio, Binomiales y Distancia de edición se rellenan **por filas/columnas**.
* Si en un problema de distancia de edición los costes de borrado, inserción y sustitución son distintos ($c_b, c_i, c_s$), puede resolverse de forma exacta en **$O(nm)$** con Programación Dinámica adaptando los pesos en la recurrencia (o con Ramificación y Poda en [Tema 7. Ramificación y Poda (Branch and Bound)](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-7-ramificación-y-poda-branch-and-bound), con las limitaciones que allí veremos).

:::
