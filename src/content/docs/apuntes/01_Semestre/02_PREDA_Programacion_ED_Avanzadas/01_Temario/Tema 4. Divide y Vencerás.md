---
title: Tema 4. Divide y Vencerás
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
  - tema4
  - divide-y-venceras
---

# Tema 4. Divide y Vencerás

:::note[¿De qué va este tema?]
Si tienes que ordenar una montaña de exámenes o buscar una palabra en un diccionario gigante, dividir la tarea en mitades independientes lo vuelve todo mucho más rápido. Aquí dominamos **Divide y Vencerás**: cómo partir problemas grandes, resolverlos por inducción y calcular su coste con ecuaciones de recurrencia.

🎧 [Podcast EP04](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep04---divide-y-vencerás) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/00_moc_preda)

:::

***

## 1. Planteamiento, esquema general y ecuaciones de recurrencia

El esquema **Divide y Vencerás** (acuñado por J. Mauchly en 1946) rompe un problema grande en subproblemas independientes más pequeños **de la misma naturaleza**, los resuelve recursivamente (apoyándose en el **principio de inducción**) y combina sus resultados para obtener la respuesta global.

### Fases y elementos del esquema

1. **Caso trivial (`trivial` / `solución-trivial`):** Tamaño suficientemente pequeño cuya solución es inmediata sin más recursión (el caso base de la inducción).
2. **Descomponer (`descomponer`):** Divide el problema en $k$ subproblemas de menor tamaño. Si son **independientes y no se solapan**, el esquema brilla (y además es paralelizable).
3. **Combinar (`combinar`):** Une las soluciones $s_1, \dots, s_k$ en la solución global.
   * Si **no hace falta combinar** porque se descarta parte del problema y solo se resuelve un subproblema (como en la Búsqueda Binaria), el método se conoce como **reducción** ($a = 1$, sin fase de combinación).

```pascal
fun DyV(problema)
    si trivial(problema) entonces
        dev solución-trivial
    sino
        {p[1], p[2], ..., p[k]} <- descomponer(problema)
        para i <- 1 hasta k hacer
            s[i] <- DyV(p[i])
        fpara
        dev combinar(s[1], s[2], ..., s[k])
    fsi
ffun
```

### Resolución de ecuaciones de recurrencia (IMPRESCINDIBLE EXAMEN)

Sea $a > 0$ el número de llamadas recursivas (subproblemas resueltos), $b > 1$ (decrecimiento geométrico) o $b > 0$ (decrecimiento aritmético), y $c n^k$ ($k \ge 0$) el coste conjunto de descomponer + combinar:

#### A. Decrecimiento geométrico: $T(n) = a T(n/b) + c n^k$ (con $T(n) = c n^k$ si $1 \le n < b$)

$$
T(n) \in \begin{cases}
\Theta(n^k) & \text{si } a < b^k \\
\Theta(n^k \log n) & \text{si } a = b^k \\
\Theta(n^{\log_b a}) & \text{si } a > b^k
\end{cases}
$$

#### B. Decrecimiento aritmético: $T(n) = a T(n - b) + c n^k$ (con $T(n) = c n^k$ si $1 \le n \le b$, o $0 \le n < b$)

$$
T(n) \in \begin{cases}
\Theta(n^k) & \text{si } a < 1 \\
\Theta(n^{k+1}) & \text{si } a = 1 \\
\Theta(a^{n/b}) & \text{si } a > 1
\end{cases}
$$

***

## 2. Problemas y algoritmos del tema

### 2.1. Búsqueda binaria (`bbinaria`) — Reducción

Dado un vector ordenado `v[1..n]`, comprueba si `x` está en el vector.

* **Caso trivial:** `i = j` (comprueba `v[i] = x`).
* **Descomponer:** `m <- (i + j) div 2`. Si `x <= v[m]` busca en `i..m`; si no, en `m+1..j`.
* **Combinar:** Ninguno (es una **reducción**).
* **Recurrencia:** $T(n) = T(n/2) + c \Rightarrow a=1, b=2, k=0 \Rightarrow a = b^k \Rightarrow$ **$\Theta(\log n)$**.

***

### 2.2. Ordenación por fusión (`Mergesort`)

Divide el vector por la mitad, ordena recursivamente cada mitad y las mezcla como dos mazos de cartas ya ordenados.

* **Caso trivial:** Tamaño pequeño (p. ej., 1 elemento o umbral usando inserción directa).
* **Descomponer:** Copia en `U[1..n1]` (con $n_1 = \lfloor n/2 \rfloor$) y `V[1..n2]` (con $n_2 = \lceil n/2 \rceil$). Coste $\Theta(n)$.
* **Combinar (`Fusionar`):** Coloca centinelas `U[n1 + 1] <- infinito`, `V[n2 + 1] <- infinito` y recorre ambos subvectores tomando siempre el menor elemento. Coste $\Theta(n)$.
* **Recurrencia:** $T(n) = 2T(n/2) + cn \Rightarrow a=2, b=2, k=1 \Rightarrow a = b^k \Rightarrow$ **$\Theta(n \log n)$** (en todos los casos, incluido el peor).

***

### 2.3. El puzzle Tromino

Un **tromino** es una pieza en forma de `L` formada por $3$ cuadros $1 \times 1$ (con 4 rotaciones posibles). Hay que cubrir una retícula $n \times n$ con $n = 2^k$ que tiene **1 casilla marcada (negra)**, usando trominos sin solapamiento.

* **Justificación matemática (inducción):** $n^2 - 1 = 2^{2k} - 1$ siempre es múltiplo de $3$, luego siempre se puede cubrir exactamente.
* **Caso trivial ($n = 2$):** Tablero $2 \times 2$ con 1 casilla marcada; un único tromino cubre las otras 3 casillas.
* **Descomponer:** Divide el tablero $2^k \times 2^k$ en 4 cuadrantes de $2^{k-1} \times 2^{k-1}$. Coloca un tromino en el **centro** cubriendo 1 casilla de cada uno de los 3 cuadrantes que *no* tenían la casilla negra (haciendo que esas 3 casillas recién ocupadas actúen como «casillas marcadas» en sus respectivos cuadrantes). Llama recursivamente a los 4 cuadrantes.
* **Combinar:** Unir las soluciones de los 4 cuadrantes.
* **Recurrencia:** Si la descomposición/superposición se maneja mediante índices en tiempo constante ($k=0$):

  $$
  T(n) = 4T(n/2) + c \Rightarrow a=4, b=2, k=0 \Rightarrow a > b^k \Rightarrow \Theta(n^{\log_2 4}) = \mathbf{\Theta(n^2)}
  $$

***

### 2.4. Ordenación rápida (`Quicksort`)

Al contrario que `Mergesort` (descomposición trivial, combinación lineal), `Quicksort` hace **descomposición no trivial (`Pivotar`) y combinación trivial**.

* **Funcionamiento de `Pivotar(T, i, j)`:** Toma como pivote `p = T[i]` y usa dos índices que avanzan en sentidos opuestos hasta cruzarse:
  * **`k` (índice izquierdo):** avanza hacia la derecha buscando un elemento **$> p$** (`T[k] > p`).
  * **`l` (índice derecho):** retrocede desde `j` hacia la izquierda buscando un elemento **$\le p$** (`T[l] <= p`).
  * Mientras `k < l`, intercambia `T[k]` con `T[l]` y continúa desplazando ambos índices. Cuando se cruzan (`k >= l`), coloca el pivote en su posición definitiva intercambiando `T[i]` con `T[l]` y devuelve `l`.

```pascal
fun Pivotar(ent/sal T: Vector, ent i, j: entero): entero
    p <- T[i]
    k <- i + 1
    l <- j
    mientras k <= l hacer
        mientras k <= j y T[k] <= p hacer k <- k + 1 fmientras
        mientras l >= i + 1 y T[l] > p hacer l <- l - 1 fmientras
        si k < l entonces
            Intercambiar(T[k], T[l])
        fsi
    fmientras
    Intercambiar(T[i], T[l])
    dev l
ffun
```

> *(Nota Fe de Erratas pág. 115)*: El primer subvector resultante (`i..l-1`) contiene los elementos **menores o iguales** que el pivote y el segundo (`l+1..j`) los **mayores** que el pivote (al revés de lo que decía la primera reimpresión del libro).

* **Costes:**
  * **Caso promedio:** **$\Theta(n \log n)$** (el más rápido en la práctica).
  * **Caso peor:** Si el pivote elegido es siempre el mínimo o el máximo (por ejemplo, vector ya ordenado o inverso tomando `T[i]` como pivote), la partición deja un lado vacío y el otro con todo el resto: genera subproblemas de tamaño **$0$ y $n - 1$** (más el pivote ya colocado): $T(n) = T(n-1) + cn \Rightarrow$ **$\Theta(n^2)$**.
  * **Mejoras teóricas/prácticas:** Elegir la **mediana** como pivote (calculable en $O(n)$) garantiza $O(n \log n)$ en el caso peor, pero con una constante oculta tan alta que resulta más lento que `Heapsort`. Para subvectores pequeños ($n < 9$, según Knuth), conviene delegar en ordenación por inserción.

***

### 2.5. Cálculo del elemento mayoritario en un vector

Dado un vector `v[1..n]` de **números naturales ($\ge 0$)** *(requisito imprescindible para poder usar `-1` como centinela de «no encontrado» sin confundirlo con un dato real)*, determinar si existe algún valor que aparezca **al menos $\lfloor n/2 \rfloor + 1$ veces** (estrictamente más de la mitad), devolviéndolo o devolviendo `-1` si no existe.

* **Caso trivial (`i = j`):** Un único elemento es mayoritario de sí mismo (`dev v[i]`).
* **Descomponer:** Divide en dos mitades `s1 = Mayoritario(i, m)` y `s2 = Mayoritario(m+1, j)`.
* **Combinar:**
  * Si `s1 = -1` y `s2 = -1` $\Rightarrow$ devuelve `-1` (si un valor es mayoritario global, por el principio del palomar debe serlo al menos en una de las mitades).
  * Si uno es `-1` y el otro no $\Rightarrow$ cuenta cuántas veces aparece el candidato en todo `i..j` (`ComprobarMayoritario`).
  * Si ambos son $\ge 0$ $\Rightarrow$ comprueba si `s1` es mayoritario en `i..j`; si no lo es, comprueba `s2`; si tampoco, `-1`.
* **Recurrencia:** $T(n) = 2T(n/2) + cn \Rightarrow$ **$\Theta(n \log n)$**.
  > *(Nota ejercicio 8 del tema)*: Emparejando elementos de 2 en 2 y conservando uno solo si son iguales se puede resolver incluso en $\Theta(n)$.

***

### 2.6. Liga de equipos

Organizar un calendario para $n = 2^k$ equipos donde todos juegan contra todos en **$n - 1$ días** (1 partido por día y equipo). La salida es una matriz simétrica `T[1..n, 1..n]` donde `T[i, j] = d` indica el día del partido entre $i$ y $j$.

* **Caso trivial ($n = 2$):** `T[i, j] <- d` y `T[j, i] <- d`.
* **Descomponer:** Divide en dos subligas disjuntas `[i..m]` y `[m+1..j]` de $n/2$ equipos cada una (con $n = j - i + 1$ y $m = (i + j) \text{ div } 2$), que se resuelven en los primeros $n/2 - 1$ días (empezando el día $d$).
* **Combinar (`Combinar(i, j, d)`):** En los restantes $n/2$ días (desde $d + n/2 - 1$ hasta $d + n - 2$), enfrenta a los equipos de la primera mitad con los de la segunda mediante **rotaciones con aritmética modular** (rellenando la matriz de forma simétrica):

```pascal
n <- j - i + 1
m <- (i + j) div 2
para s <- 0 hasta n/2 - 1 hacer
    para t <- 0 hasta n/2 - 1 hacer
        a <- i + t
        b <- (m + 1) + ((t + s) mod (n/2))
        T[a, b] <- s + d + n/2 - 1
        T[b, a] <- T[a, b]
    fpara
fpara
```

* **Recurrencia:** Como `Combinar` rellena $(n/2) \times (n/2)$ enfrentamientos con dos bucles anidados, su coste es $c n^2$:

  $$
  T(n) = 2T(n/2) + c n^2 \Rightarrow a=2, b=2, k=2 \Rightarrow a < b^k \Rightarrow \mathbf{\Theta(n^2)}
  $$

***

### 2.7. Skyline de una ciudad

Dados $n$ edificios representados como ternas $(x_1, x_2, h)$ (inicio, fin, altura), queremos dibujar el **perfil exterior de los rascacielos al anochecer** (`TipoSkyline`), representado como una secuencia de puntos de transición $(x_1, h_1, x_2, h_2, \dots, x_k, h_k)$ donde cada $h_i$ es la altura vigente a partir de $x_i$ (el último punto cae siempre a altura $0$).

**Intuición visual de cómo funciona:**
Imagina dos siluetas transparentes de edificios (`sa` y `sb`) superpuestas sobre la misma calle:

```text
Altura
  5 |        +-------+            Edificio B: (3, 7, 5)  -> (3, 5, 7, 0)
  3 |  +-----+---+   |            Edificio A: (1, 5, 3)  -> (1, 3, 5, 0)
    +--+-----+---+---+-----> x
       1     3   5   7
  Skyline combinado: (1, 3) -> (3, 5) -> (7, 0)
  (En x=5 el edificio A cae a 0, pero B sigue en 5, así que la altura máxima NO cambia: no se emite punto).
```

* **Caso trivial ($n = 1$):** Un único edificio $(x_1, x_2, h)$ produce el skyline `(x1, h, x2, 0)`.
* **Descomponer:** Divide el vector de edificios en dos mitades de $n/2$.
* **Combinar (`Combinar(sa, sb)`):** Inicializa **`ha <- 0; hb <- 0; uh <- 0`** (última altura vista en cada horizonte y última altura emitida) y recorre simultáneamente ambas líneas de horizonte (como en el `merge` de `Mergesort`):
  * Avanza por la abscisa menor (o ambas si `a.abscisa = b.abscisa`).
  * La nueva altura candidata es el techo visible desde fuera: `nh = max(ha, hb)`.
  * **Filtro de redundancia:** Solo añade `(nx, nh)` si **`uh <> nh`** (y actualiza `uh <- nh`), evitando emitir puntos colineales de igual altura.
  * Cuando se agota una lista, copia el resto de la otra.
* **Recurrencia:** `Combinar` es lineal en el número de puntos: $T(n) = 2T(n/2) + cn \Rightarrow$ **$\Theta(n \log n)$**.

***

## 3. Resumen de recurrencias y complejidades (Tema 4)

| Problema / Algoritmo     | Recurrencia                   | $a, b, k$ |                Coste               | Tipo            |
| :----------------------- | :---------------------------- | :-------: | :--------------------------------: | :-------------- |
| **Búsqueda binaria**     | $T(n) = T(n/2) + c$           | $1, 2, 0$ |          $\Theta(\log n)$          | Reducción       |
| **Mergesort**            | $T(n) = 2T(n/2) + cn$         | $2, 2, 1$ |         $\Theta(n \log n)$         | DyV completo    |
| **Puzzle Tromino**       | $T(n) = 4T(n/2) + c$          | $4, 2, 0$ |            $\Theta(n^2)$           | DyV completo    |
| **Quicksort**            | Promedio / Peor ($T(n-1)+cn$) |     —     | $\Theta(n \log n)$ / $\Theta(n^2)$ | DyV (partición) |
| **Elemento mayoritario** | $T(n) = 2T(n/2) + cn$         | $2, 2, 1$ |         $\Theta(n \log n)$         | DyV completo    |
| **Liga de equipos**      | $T(n) = 2T(n/2) + c n^2$      | $2, 2, 2$ |            $\Theta(n^2)$           | DyV completo    |
| **Skyline**              | $T(n) = 2T(n/2) + cn$         | $2, 2, 1$ |         $\Theta(n \log n)$         | DyV completo    |

:::note[Claves de examen para el Tema 4]


* Si los subproblemas **se solapan** (repiten cálculos idénticos, como Fibonacci o coeficientes binomiales), **NO uses Divide y Vencerás puro**: usa **Programación Dinámica** ([Tema 5. Programación Dinámica](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-5-programación-dinámica)).
* En `Quicksort`, recuerda la diferencia entre caso promedio ($\Theta(n \log n)$) y caso peor ($\Theta(n^2)$ cuando el pivote deja subproblemas de tamaño **$0$ y $n - 1$**), y la errata corregida sobre menores o iguales / mayores respecto al pivote.
* Memorizar las dos tablas de recurrencias (geométrica y aritmética) asegura preguntas directas en el examen.

:::
