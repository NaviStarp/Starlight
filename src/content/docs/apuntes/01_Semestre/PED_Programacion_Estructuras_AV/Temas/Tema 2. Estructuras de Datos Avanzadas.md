---
title: Tema 2. Estructuras de Datos Avanzadas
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
  - tema2
  - grafos
  - monticulos
  - hash
---

# Tema 2. Estructuras de Datos Avanzadas

## Bloque 1: Grafos (Fundamentos y Representación)

### 1. Definición formal y elementos básicos

Un grafo es un par $G = \langle N, A \rangle$, donde:

* $N$: conjunto finito de **vértices** o **nodos**.

* $A$: conjunto finito de pares de elementos de $N$, denominados **aristas** (en grafos no dirigidos) o **arcos** (en grafos dirigidos).

**Conceptos clave:**

* **Bucle o lazo:** Arista que conecta un nodo consigo mismo, de la forma $(n_i, n_i)$ o $\langle n_i, n_i \rangle$.

* **Grafo simple:** No contiene bucles y tiene a lo sumo una arista entre cada par de vértices. Si puede haber múltiples aristas entre los mismos nodos, se denomina **multigrafo**.

* **Adyacencia:** Dos nodos $n_i$ y $n_j$ son adyacentes si existe una arista o arco directo entre ellos.

* **Grados:**

  * En grafo no dirigido: **Grado** de un vértice es el número de aristas que inciden en él.

  * En grafo dirigido: Se distingue entre **grado de entrada** (arcos entrantes) y **grado de salida** (arcos salientes).

* **Caminos y ciclos:**

  * **Camino:** Secuencia consecutiva de aristas/arcos entre dos nodos. Su longitud es el número de aristas que contiene.

  * **Camino simple:** Camino que no repite ninguna arista.

  * **Ciclo:** Camino simple que empieza y termina en el mismo vértice.

  * **Grafo acíclico:** Aquel que carece de ciclos.

### 2. Conectividad en grafos

* **Grafo conexo (no dirigido):** Existe al menos un camino entre cualquier par de vértices.

* **Componente conexa:** Subgrafo conexo *maximal* (no contenido en un subgrafo conexo mayor).

* **Conectividad en grafos dirigidos:**

  * **Débilmente conexo:** Al quitar la dirección a los arcos, el grafo no dirigido resultante es conexo.

  * **Unilateralmente conexo:** Para cualquier par $(u, v)$, existe un camino de $u$ a $v$ **o** de $v$ a $u$.

  * **Fuertemente conexo:** Para cualquier par $(u, v)$, existe un camino de $u$ a $v$ **y** otro de $v$ a $u$.

### 3. Representación en memoria y coste temporal

Para un grafo con $n$ vértices ($|N| = n$) y $a$ aristas ($|A| = a$):

| **Operación / Característica** | **Matriz de Adyacencia** | **Listas de Adyacencia**         |
| ------------------------------ | ------------------------ | -------------------------------- |
| **Espacio en memoria**         | $\Theta(n^2)$            | $\Theta(n + a)$                  |
| **Crear Grafo**                | $O(1)$                   | $O(1)$                           |
| **Añadir Vértice**             | $O(n)$                   | $O(1)$                           |
| **Borrar Vértice**             | $O(n)$                   | $O(n + a)$                       |
| **Añadir Arista**              | $O(1)$                   | $O(1)$                           |
| **Borrar Arista**              | $O(1)$                   | $O(n)$                           |
| **¿Son adyacentes $u$ y $v$?** | $O(1)$                   | $O(n)$                           |
| **Obtener adyacentes de $u$**  | $O(n)$                   | $O(1)$ (o proporcional al grado) |

> **Criterio de elección:** La **matriz de adyacencia** es idónea para grafos densos ($a \approx n^2$) o cuando se requiere consultar adyacencias en tiempo constante $O(1)$. Las **listas de adyacencia** son idóneas para grafos dispersos ($a \ll n^2$), ahorrando gran cantidad de memoria.

* Ver detalle y ejemplo visual en [Matriz y lista de adyacencia](/apuntes/01_semestre/ped_programacion_estructuras_av/notas/matriz-y-lista-de-adyacencia).

### 4. Recorridos de grafos

#### A. Recorrido en Profundidad (DFS - *Depth-First Search*)

* **Estructura soporte:** Pila (LIFO) en iterativo o la propia pila del sistema en recursivo.

* **Comportamiento:** Visita un nodo inicial, lo marca como visitado y profundiza recursivamente por el primer adyacente no visitado antes de retroceder. Equivale a un recorrido en **preorden** de un árbol.

* **Coste temporal:**

  * Con matriz de adyacencia: $O(n^2)$.

  * Con listas de adyacencia: $O(n + a)$.

#### B. Recorrido en Anchura (BFS - *Breadth-First Search*)

* **Estructura soporte:** Cola (FIFO).

* **Comportamiento:** Visita primero todos los vecinos inmediatos (a distancia 1), luego los vecinos de los vecinos (distancia 2), por niveles concéntricos.

* **Propiedad fundamental:** En grafos no ponderados, la longitud del camino desde la raíz hasta cualquier nodo en el árbol de recubrimiento en anchura coincide con el **camino más corto** (mínimo número de aristas).

* **Coste temporal:** Igual que DFS: $O(n^2)$ con matriz, $O(n + a)$ con listas.

### 5. Algoritmos avanzados sobre grafos

* **Árboles y bosques de recubrimiento:** Al recorrer un grafo conexo se obtiene un árbol que pasa por todos los vértices sin contener ciclos. Las aristas no utilizadas en el recorrido se denominan aristas de retroceso, avance o cruce (en grafos no dirigidos, solo de retroceso). Si el grafo no es conexo, se genera un **bosque** (un árbol por cada componente conexa).

* **Puntos de articulación y biconexión:**

  * Un **punto de articulación** es un nodo cuya eliminación desconecta el grafo (aumenta el número de componentes conexas).

  * Un grafo es **biconexo** si es conexo y no tiene puntos de articulación (la eliminación de cualquier vértice mantiene la red conectada, conectividad $k \ge 2$).

  * Se calculan mediante un recorrido en profundidad obteniendo el orden de visita `numOrden[]` y el valor `bajo[]` en postorden.

* **Ordenación topológica (DAGs):**

  * Se aplica a grafos dirigidos acíclicos (GDA / DAG).

  * Modela dependencias o precedencia de tareas (ej. prerrequisitos de asignaturas). Todo GDA posee al menos una ordenación lineal válida.

  * Ver explicación ampliada en [Dudas](/apuntes/01_semestre/ped_programacion_estructuras_av/notas/dudas).

### 6. Detalles clave y algoritmos de Grafos (del libro + Fe de Erratas)

:::note[Aclaraciones importantes de teoría (Fe de Erratas)]


* **Número máximo de aristas (sin bucles):**
  * Grafo **simple no dirigido** de $n$ vértices: $\dfrac{n(n-1)}{2}$ (si tiene todas, es un grafo **completo**).
  * Grafo **simple dirigido** de $n$ vértices: $n(n-1)$.
* **Componentes fuertemente conexas:** Forman una **partición** del conjunto de vértices del grafo; un vértice aislado o sin ciclos dirigidos con otros puede conformar por sí mismo una componente fuertemente conexa.
* **Grafo valorado:** Tripleta $G = \langle N, A, P \rangle$, donde $P$ asigna un peso/etiqueta a cada arista.
* **Árbol libre:** Grafo acíclico, conexo y no dirigido (sin raíz ni orden entre hijos).

:::

* **Aristas fuera del árbol de recubrimiento DFS:**
  * En **grafos no dirigidos**: toda arista fuera del árbol une un nodo con un antecesor o descendiente suyo.
  * En **grafos dirigidos**: pueden ser de 3 tipos: (1) hacia un antecesor (retroceso), (2) hacia un descendiente, o (3) hacia un nodo que no es ni antecesor ni descendiente (arista de cruce).
* **Cálculo de puntos de articulación (`numOrden[]` y `bajo[]`):**
  1. DFS numerando cada nodo en preorden (`numOrden[v]`).
  2. En **postorden** sobre el árbol de recubrimiento $AR$, `bajo[v]` es el mínimo entre:
     * `numOrden[v]`
     * `numOrden[w]` para toda arista de retroceso $(v, w) \notin AR$
     * `bajo[x]` para todo hijo $x$ de $v$ en $AR$
  3. **Regla:** La raíz de $AR$ es punto de articulación si tiene **$> 1$ hijos** en $AR$. Cualquier otro nodo $v$ lo es si tiene algún hijo $w$ con `bajo[w] >= numOrden[v]`.
  * **Conectividad $k$:** Un grafo tiene conectividad $\ge k$ ($k$-conexo) si al eliminar $k-1$ nodos cualesquiera no se desconecta (y conectividad exactamente $k$ si, además, existe algún conjunto de $k$ vértices cuya eliminación lo desconecta o es $K_{k+1}$). Un grafo biconexo tiene $k \ge 2$.
* **Ordenación topológica (Algoritmo de Kahn) — Coste $O(n + a)$:**
  * Mete en una cola $Q$ los nodos con `GradoEntrante(A, u) = 0` (si es un GDA, siempre existe al menos uno).
  * Desencola $u$, le asigna el siguiente orden $i$, elimina sus arcos salientes $(u, v)$ y si `GradoEntrante(A, v)` pasa a $0$, encola $v$.
* **Camino más corto en grafos no ponderados / grafos infinitos (BFS):**
  * El árbol de recubrimiento en anchura $ARA$ garantiza que el camino desde la raíz hasta cualquier nodo $w$ es el de **mínimo número de aristas**.
  * En **grafos dirigidos infinitos** o de espacio de estados (p. ej., pasar de $2$ a $4$ aplicando $\times 3$ o $\div 2$ entera: $2 \div 2 \times 3 \times 3 \div 2 = 4$), **BFS encuentra la solución mínima**, mientras que DFS podría perderse por una rama infinita.

***

## Bloque 2: Montículos (Heaps)

### 1. Definición y propiedades

Un **montículo (binario)** es un tipo especial de árbol binario implementado sobre un **vector** `T[1..n]` que cumple dos propiedades:

1. **Propiedad estructural:** Es un árbol binario **balanceado y completo** (todos los niveles llenos salvo quizá el último, que se llena de izquierda a derecha; los nodos internos tienen 2 hijos con la posible excepción de un único nodo si $n$ es par).
2. **Propiedad de montículo:**
   * **Montículo de máximos:** cada nodo es $\ge$ que sus hijos ($T[i] \ge T[2i]$ y $T[i] \ge T[2i+1]$).
   * **Montículo de mínimos:** cada nodo es $\le$ que sus hijos ($T[i] \le T[2i]$ y $T[i] \le T[2i+1]$).

:::note[Idea clave]
Un montículo **NO es un vector ordenado**. Su objetivo es mantener siempre en la **cima** (`T[1]`) el elemento mayor (o menor) y restaurar esa propiedad eficientemente al insertar o extraer. Es la implementación estándar de las **Colas de Prioridad** (usadas en Prim, Dijkstra, Heapsort y Ramificación y Poda).
:::

**Indexación en vector `T[1..n]`:**

* **Raíz (cima):** `T[1]`
* **Hijo izquierdo de `i`:** `T[2*i]`
* **Hijo derecho de `i`:** `T[2*i + 1]`
* **Padre de `i`:** `T[i div 2]`
* **Nodos de profundidad $k$:** ocupan las posiciones desde $2^k$ hasta $2^{k+1}-1$.

### 2. Estructura y operaciones básicas (Montículo de máximos)

```pascal
registro monticulo
    T: vector [1..n] de entero
    c: natural      { número actual de elementos }
    MAX: natural    { capacidad máxima }
fregistro
```

1. **`CreaMonticuloVacio` / `MonticuloVacio?` / `Primero`:** Todas en **$O(1)$**. `Primero` devuelve `m.T[1]` sin modificar el montículo.
2. **`Flotar(T, i)` — Coste $O(\log n)$:** Reubica hacia arriba el elemento en posición `i` mientras sea mayor que su padre (`i > 1` y `T[i div 2] < T[i]`). Se usa al **insertar**.
3. **`Hundir(m, i)` — Coste $O(\log n)$:** Reubica hacia abajo el elemento `i` intercambiándolo con el **mayor de sus hijos** mientras alguno de sus hijos (`hi = 2*i`, `hd = 2*i+1`, siempre que existan, es decir, $\le m.c$) sea mayor que él.
   > *(Nota Fe de Erratas)*: `Hundir` recibe el montículo `m` (porque necesita consultar `m.c`), no solo el vector `T`.
4. **`Insertar(e, m)` — Coste $O(\log n)$:**
   * Incrementa `m.c`, coloca `m.T[m.c] <- e` y llama a `Flotar(m.T, m.c)`.
5. **`ObtenerCima(m)` — Coste $O(\log n)$:**
   * Guarda `e <- m.T[1]`, mueve el último elemento a la raíz (`m.T[1] <- m.T[m.c]`), decrementa `m.c` y llama a `Hundir(m, 1)`.

### 3. Creación de un montículo a partir de un vector

| Método                       | Estrategia                                                                                          | Coste temporal                                           |
| :--------------------------- | :-------------------------------------------------------------------------------------------------- | :------------------------------------------------------- |
| **`CreaMonticulo(T)`**       | Bucle `para i <- 2 hasta n` aplicando `Flotar(T, i)`                                                | **$O(n \log n)$** ($\sum_{i=1}^n c\lceil \log i \rceil$) |
| **`CreaMonticuloLineal(T)`** | Asigna `m.T <- T; m.c <- n;` y recorre `para i <- n div 2 hasta 1 paso -1` aplicando `Hundir(m, i)` | **$O(n)$** (lineal)                                      |

:::note[¿Por qué `CreaMonticuloLineal` es $O(n)$? (Muy preguntado en test)

* Los $n/2$ elementos del último nivel son **hojas** y ya forman montículos triviales (no hay que hundirlos; por eso el bucle empieza en `n div 2`).
* Si $n = 2^k$ (o en un árbol perfecto de $2^k - 1$ nodos), hay a lo sumo $2^{k-i-1}$ nodos que descienden hasta $i$ niveles:

$$
\sum_{i=1}^{k-1} i \cdot 2^{k-i-1} = 2^k - k - 1 \in O(n)
$$

*(En el libro se acota como $n - \log n - 1 \in O(n)$).*

* *(Fe de Erratas pág. 39)*: Hay que formar el montículo `m` (`m.T <- T; m.c <- n`) **antes** del bucle que llama a `Hundir(m, i)`.

:::

### 4. Ordenación por montículos: `Heapsort`

Desarrollado por Williams / Floyd.

1. Convierte `T` en un montículo de máximos con `CreaMonticuloLineal(T)` $\rightarrow O(n)$.
2. Repite $n$ veces: extrae la cima con `ObtenerCima(M)` ($O(\log n)$) y la coloca en `S[i]`.

* **Coste total (incluso en el caso peor):** **$O(n \log n)$**.

### 5. Otros tipos de montículos (Comparativa)

* **Montículo binomial:** Colección de árboles binomiales $M_k$ que cumplen la propiedad de montículo. Un árbol $M_k$ tiene raíz de grado $k$, altura $k$ y exactamente $2^k$ nodos (hijos de órdenes $k-1, \dots, 0$). Para $n$ elementos hay como mucho $\lfloor \log_2 n \rfloor + 1$ árboles (uno por cada bit a $1$ en la representación binaria de $n$; p. ej., $13 = 1101_2 \Rightarrow M_3, M_2, M_0$).
* **Montículo de Fibonacci:** Colección flexible de árboles implementados con **listas circulares por niveles**. El grado máximo de cada nodo es $O(\log n)$ (exactamente $\le \lfloor \log_\phi n \rfloor$; el libro lo acota por $< \log n$) y el subárbol de un nodo de grado $k$ tiene al menos $F_{k+2}$ nodos. Permite mezclar montículos concatenando listas y mejora la complejidad asintótica amortizada de Prim y Dijkstra.

| Operación           | Lista enlazada | Montículo binario | Montículo binomial | Montículo Fibonacci *(amortizado)* |
| :------------------ | :------------: | :---------------: | :----------------: | :--------------------------------: |
| **Insertar**        |     $O(1)$     |    $O(\log n)$    |     $O(\log n)$    |             **$O(1)$**             |
| **Mínimo / Máximo** |     $O(n)$     |     **$O(1)$**    |     $O(\log n)$    |             **$O(1)$**             |
| **Borrar**          |     $O(n)$     |    $O(\log n)$    |     $O(\log n)$    |  $O(\log n)$ *(peor caso $O(n)$)*  |

***

## Bloque 3: Tablas de Dispersión (Hash)

### 1. Concepto y Fundamentos

Una **tabla hash** permite almacenar un subconjunto reducido de registros pertenecientes a un dominio de claves potencialmente enorme (p. ej., DNIs en $[0 \dots 10^8-1]$ guardados en una tabla de tamaño $10^3$), ahorrando memoria y manteniendo acceso rápido en tiempo medio $O(1)$.

* **Función hash $H: X \to D$:** Aplicación **no inyectiva** que transforma una clave $k$ del dominio $X$ en una dirección/índice $h(k)$ de la tabla $D$.
* **Colisión:** Ocurre cuando dos claves distintas producen el mismo índice: $k_1 \neq k_2$ pero $h(k_1) = h(k_2)$. Al ser $|D| \ll |X|$, las colisiones son **inevitables**.

**Propiedades deseables de una función hash:**

1. **Reparto uniforme (equiprobable):** No debe reproducir patrones de entrada.
2. **Eficiencia de cálculo:** $O(1)$ o a lo sumo $O(\log n)$.
3. **Efecto avalancha:** Pequeños cambios en la clave producen grandes cambios en la salida.
4. *(En criptografía además)* **Sentido único:** No se puede reconstruir la entrada desde la huella y la probabilidad de colisión es prácticamente nula.

**Paradoja del cumpleaños:** Con solo $m = 23$ personas, la probabilidad de que dos cumplan años el mismo día (de $365$) ya es $P(23) = 0.507 > 50\%$. Esto ilustra que las colisiones aparecen mucho antes de llenar la tabla.

**Factor de carga ($\delta$):**

$$
\delta = \frac{n}{m} \quad (n = \text{elementos insertados}, \; m = \text{tamaño de la tabla})
$$

* En **hashing cerrado** está entre $0$ y $1$ y coincide con la **probabilidad de colisión** al insertar un nuevo elemento (bajo hipótesis de uniformidad). En **hashing abierto** puede superar $1$ y representa la **longitud media** de las listas.
* Recomendación práctica: mantener $\delta < 0.5$ ($50\%$).

### 2. Tipos de funciones Hash más usuales

| Método                   | Fórmula / Mecanismo                                                                                      | Claves y Precauciones                                                                                                          |
| :----------------------- | :------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| **Módulo**               | $h(k) = k \bmod (M+1)$ (o $k \bmod m$)                                                                   | Conviene elegir tamaño **$m$ primo**; evitar potencias de 10 o de 2 si las claves tienen patrones en sus últimos dígitos/bits. |
| **Cuadrado**             | Elevar $k^2$ y tomar los $c$ bits centrales $\in [0, 2^c-1]$ (o $c$ dígitos decimales $\in [0, 10^c-1]$) | Todos los dígitos de $k$ influyen en el resultado. Ej: $5678^2 = 322\mathbf{39}684 \Rightarrow 39$.                            |
| **Plegado (compresión)** | Dividir la clave en partes y operar (p. ej., XOR $\oplus$)                                               | Rápido y válido para alfanuméricos, pero **permutaciones** de los mismos caracteres colisionan.                                |
| **Multiplicación**       | $h(k) = \lfloor M \cdot (k\varphi \bmod 1) \rfloor$                                                      | Se usa típicamente la **razón áurea** $\varphi_a = \frac{\sqrt{5}-1}{2} \approx 0.618$.                                        |

### 3. Estrategias de resolución de colisiones

#### A. Hashing Abierto (estructuras externas a la tabla)

Utiliza memoria auxiliar externa para guardar los elementos que colisionan en una misma posición:

1. **Niveles (buckets):** Cada celda tiene varias ranuras (una dimensión extra de tamaño fijo).
2. **Encadenamiento directo:** Cada posición de la tabla apunta a una estructura dinámica lineal (lista/pila/cola) con los elementos que colisionan en ella.
   * *(Fe de Erratas págs. 53-54)*: Si se usa una **cola**, los colisionados se añaden al final; si se usa una **pila**, se insertan por la cabeza.
3. **Combinado:** Niveles + encadenamiento directo cuando los niveles de una cubeta se llenan.

#### B. Hashing Cerrado o Direccionamiento Abierto (todo en la propia tabla)

Si la posición inicial está ocupada, se buscan posiciones alternativas dentro de la propia tabla usando una secuencia de prueba $i = 0, 1, 2, \dots$:

1. **Recorrido lineal:**

   $$
   h(k, i) = (h'(k) + i) \bmod m
   $$

   * Simple, pero genera **agrupaciones primarias (*clusters*)** que degradan el rendimiento.
2. **Recorrido cuadrático:**

   $$
   h(k, i) = (h'(k) + c_1 i + c_2 i^2) \bmod m \quad (c_1, c_2 \text{ constantes}, \; c_2 \neq 0)
   $$

   * Dispersa mejor las colisiones y reduce agrupaciones (ojo: con ciertos $m$ no primos puede no explorar toda la tabla).
3. **Doble hashing:**

   $$
   h(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod m
   $$

   * Es el más efectivo frente a agrupaciones. Requisitos para la función de paso $h_2(k)$:
     * $h_2(k) \neq 0$ (si fuera $0$, no avanzaría).
     * $h_2 \neq h_1$.
     * $h_2(k)$ debe ser **primo relativo con $m$** (si $m$ es primo, vale cualquier $1 \le h_2(k) < m$).

***

### Claves de repaso para el examen (Tema 2)

* **Grafos:** ¿Matriz o listas? Matriz si es denso ($a \approx n^2$) o necesitas `Adyacente?`/`Etiqueta` en $O(1)$; listas si es disperso ($a \ll n^2$), espacio $\Theta(n+a)$ y recorridos DFS/BFS en $O(n+a)$.
* **BFS vs DFS:** BFS usa **Cola (FIFO)** y halla el camino más corto en grafos no ponderados; DFS usa **Pila (LIFO) / recursión** y sirve para puntos de articulación (`bajo[w] >= numOrden[v]`), ciclos y bosques de recubrimiento.
* **Montículos:** `CreaMonticuloLineal` (de `n/2` a `1` con `Hundir`) cuesta **$O(n)$**, mientras que insertar $n$ veces con `Flotar` cuesta $O(n \log n)$. `Heapsort` cuesta $O(n \log n)$.
* **Hash:** En **hashing abierto** se usan estructuras externas (buckets / listas); en **hashing cerrado** (direccionamiento abierto) se busca hueco dentro de la propia tabla (lineal, cuadrático, doble hashing). Factor de carga $\delta = n/m < 0.5$.
