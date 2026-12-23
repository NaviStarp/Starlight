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

:::note[¿De qué va este tema?]
Antes de diseñar algoritmos rápidos necesitas los cimientos adecuados. En este tema dominamos tres estructuras imprescindibles para toda la asignatura: **grafos** (para modelar redes y dependencias), **montículos** (el motor de las colas de prioridad) y **tablas hash** (búsqueda en tiempo medio constante $O(1)$).

🎧 [Podcast EP02](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep02---estructuras-de-datos-avanzadas) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/00_moc_preda)
🔗 Apoyos del tema: [Matriz y lista de adyacencia](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/matriz-y-lista-de-adyacencia) · [PREDA_Dudas_Grafos](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/preda_dudas_grafos)

:::

***

## Bloque 1: Grafos (Fundamentos, Representación y Algoritmos)

Un grafo sirve para representar **relaciones entre objetos**: mapas de carreteras, dependencias entre asignaturas, redes de ordenadores o estados de un puzle.

### 1. Definición formal, propiedades y elementos básicos

Formalmente, un grafo es un par $G = \langle N, A \rangle$, donde:

* **$N$:** conjunto finito de **vértices** o **nodos** ($n = |N|$).
* **$A$:** conjunto finito de pares de elementos de $N$, denominados **aristas** (si no tienen dirección, $\{u, v\}$) o **arcos** (si tienen dirección, $\langle u, v \rangle$), con $a = |A|$.
* **Grafo valorado (ponderado):** Tripleta $G = \langle N, A, P \rangle$, donde $P$ asigna un peso o etiqueta a cada arista o arco.

**Conceptos esenciales:**

* **Bucle o lazo:** Arista que conecta un nodo consigo mismo, $(n_i, n_i)$ o $\langle n_i, n_i \rangle$.
* **Grafo simple vs. multigrafo:** Un **grafo simple** no contiene bucles y tiene a lo sumo una arista entre cada par de vértices. Si permite múltiples aristas entre el mismo par, se llama **multigrafo**.
* **Adyacencia:** Dos nodos $n_i$ y $n_j$ son adyacentes si existe una arista o arco directo entre ellos.
* **Grados:**
  * En grafo **no dirigido**: el **grado** de un vértice es el número de aristas que inciden en él.
  * En grafo **dirigido**: se distingue entre **grado de entrada** (arcos que llegan al nodo) y **grado de salida** (arcos que parten de él).
* **Caminos, ciclos y árboles:**
  * **Camino:** Secuencia consecutiva de aristas/arcos entre dos nodos. Su longitud es el número de aristas que contiene.
  * **Camino simple:** El texto oficial de la UNED lo define como un camino que **no repite ninguna arista** *(matiz técnico: en literatura estándar como CLRS, a esto se le llama «recorrido simple», reservando «camino simple» para el que no repite vértices; en preguntas de test de PREDA manda la convención del libro)*.
  * **Ciclo:** Camino simple de **longitud $\ge 1$** que empieza y termina en el mismo vértice.
  * **Grafo acíclico:** Grafo que carece de ciclos.
  * **Árbol libre:** Grafo acíclico, conexo y no dirigido (sin raíz fija ni orden entre hijos).

:::note[Límites de aristas en grafos simples (sin bucles)]


* **Grafo simple no dirigido** de $n$ vértices: como máximo $\dfrac{n(n-1)}{2}$ aristas (si las tiene todas, es un **grafo completo** $K_n$).
* **Grafo simple dirigido** de $n$ vértices: como máximo $n(n-1)$ arcos.

:::

***

### 2. Conectividad en grafos

La conectividad mide si el grafo «está de una pieza» o partido en islas aisladas:

* **Grafo conexo (no dirigido):** Existe al menos un camino entre cualquier par de vértices.
* **Componente conexa:** Subgrafo conexo *maximal* (no está contenido dentro de ningún subgrafo conexo mayor).
* **Conectividad en grafos dirigidos:**
  * **Débilmente conexo:** Si ignoramos la dirección de los arcos, el grafo no dirigido resultante es conexo.
  * **Unilateralmente conexo:** Para todo par $(u, v)$, existe un camino de $u$ a $v$ **o** de $v$ a $u$.
  * **Fuertemente conexo:** Para todo par $(u, v)$, existe un camino de $u$ a $v$ **y** otro de $v$ a $u$.
  * *(Nota)*: Las **componentes fuertemente conexas (CFC)** forman una **partición** del conjunto de vértices $N$; un vértice aislado o sin ciclos dirigidos que lo conecten con otros conforma por sí mismo una CFC de tamaño 1.
* **Conectividad $k$ ($k$-conexo):** Un grafo no dirigido tiene **conectividad $\ge k$** si **$|N| \ge k + 1$** y al eliminar $k - 1$ vértices cualesquiera (junto con sus aristas) el grafo sigue siendo conexo. Tiene conectividad exactamente $k$ si, además, existe un conjunto de $k$ vértices cuya eliminación lo desconecta (o es el grafo completo $K_{k+1}$). Un grafo **biconexo** con $|N| \ge 3$ cumple $k \ge 2$ *(el grafo trivial $K_2$ carece de puntos de articulación pero tiene conectividad $k = 1$)*.

***

### 3. Representación en memoria y coste temporal

Hay dos formas clásicas de guardar un grafo con $n = |N|$ vértices y $a = |A|$ aristas. La elección correcta decide el rendimiento de Prim, Dijkstra o cualquier recorrido (ver ejemplo visual en [Matriz y lista de adyacencia](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/matriz-y-lista-de-adyacencia)):

| Operación / Característica     | Matriz de Adyacencia                                                                  | Listas de Adyacencia                                                                  |
| :----------------------------- | :------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------ |
| **Espacio en memoria**         | $\Theta(n^2)$                                                                         | $\Theta(n + a)$                                                                       |
| **`CrearGrafo()`**             | $O(1)$ *(matriz vacía $0 \times 0$; o $O(n^2)$ si reserva matriz fija de tamaño $n$)* | $O(1)$ *(vector de listas vacío; o $O(n)$ si inicializa $n$ cabeceras)*               |
| **`AñadirArista(u, v, p, g)`** | $O(1)$                                                                                | $O(1)$                                                                                |
| **`AñadirVertice(v, g)`**      | $O(n)$ *(redimensionando / rellenando fila y col.)*                                   | $O(1)$                                                                                |
| **`BorrarArista(v1, v2, g)`**  | $O(1)$                                                                                | $O(\text{grado}(v_1)) \subseteq O(n)$                                                 |
| **`BorrarVertice(v, g)`**      | $O(n)$ *(limpiando fila y col.; $O(n^2)$ si se compacta la matriz)*                   | $O(n + a)$ *(hay que recorrer todas las listas para eliminar sus aristas incidentes)* |
| **`Adyacente?(v1, v2, g)`**    | $O(1)$                                                                                | $O(\text{grado}(v_1)) \subseteq O(n)$                                                 |
| **`Adyacentes(v, g)`**         | $O(n)$                                                                                | $O(1)$ devolver puntero a lista; $O(\text{grado}(v)) \subseteq O(n)$ recorrerlos      |
| **`Etiqueta(v1, v2, g)`**      | $O(1)$                                                                                | $O(\text{grado}(v_1)) \subseteq O(n)$                                                 |

:::note[Criterio de elección]


* Usa **matriz de adyacencia** en grafos **densos** ($a \approx n^2$) o cuando necesites consultar/modificar aristas concretas en **$O(1)$**.
* Usa **listas de adyacencia** en grafos **dispersos** ($a \ll n^2$) para ahorrar memoria y recorrer vecinos proporcionalmente al grado real del nodo.

:::

***

### 4. Recorridos de grafos: DFS y BFS

Recorrer un grafo consiste en visitar todos sus vértices alcanzables de forma sistemática sin caer en bucles infinitos. Al recorrer un grafo conexo se obtiene un **árbol de recubrimiento** (sin ciclos); si el grafo no es conexo, se obtiene un **bosque de recubrimiento** (un árbol por componente conexa).

#### A. Recorrido en Profundidad (DFS — *Depth-First Search*)

* **Intuición:** Como explorar un laberinto avanzando siempre por el primer pasillo nuevo que ves hasta llegar a un callejón sin salida y entonces retroceder.
* **Estructura soporte:** **Pila (LIFO)** en versión iterativa, o la pila de llamadas en recursión. Equivale a un recorrido en **preorden**.
* **Coste temporal:** **$O(n^2)$** con matriz de adyacencia; **$O(n + a)$** con listas de adyacencia.
* **Aristas fuera del árbol de recubrimiento DFS:**
  * En **grafos no dirigidos:** Toda arista que no entra en el árbol une un nodo con un antecesor o descendiente suyo (**arista de retroceso**).
  * En **grafos dirigidos:** Pueden ser de 3 tipos:
    1. **De retroceso:** Hacia un antecesor en el árbol (indica la existencia de un ciclo).
    2. **De avance:** Hacia un descendiente en el árbol.
    3. **De cruce:** Hacia un nodo que no es ni antecesor ni descendiente (otra rama ya visitada).

#### B. Recorrido en Anchura (BFS — *Breadth-First Search*)

* **Intuición:** Como lanzar una piedra en un estanque: primero visitas todos los vecinos a distancia 1, luego los de distancia 2, avanzando por ondas o niveles concéntricos.
* **Estructura soporte:** **Cola (FIFO)**.
* **Coste temporal:** Igual que DFS: **$O(n^2)$** con matriz; **$O(n + a)$** con listas de adyacencia.
* **Propiedad fundamental (caminos mínimos):** En grafos **no ponderados**, el árbol de recubrimiento en anchura garantiza que el camino desde la raíz hasta cualquier vértice $w$ es el de **mínimo número de aristas**.
* **Ventaja en grafos dirigidos infinitos (espacios de estados):** Si modelamos transiciones sobre un espacio infinito (por ejemplo, pasar de $2$ a $4$ aplicando $\times 3$ o $\div 2$ entera: $2 \div 2 \times 3 \times 3 \div 2 = 4$), **BFS encuentra la solución mínima**, mientras que DFS podría perderse indefinidamente por una rama infinita.

***

### 5. Algoritmos estructurales sobre grafos

#### A. Puntos de articulación y biconexión (mediante DFS)

Un **punto de articulación** es un vértice cuya eliminación desconecta el grafo (aumenta el número de componentes conexas). Un grafo es **biconexo** si es conexo y **carece de puntos de articulación** *(para $|N| \ge 3$ equivale a conectividad $k \ge 2$, mientras que $K_2$ es biconexo sin puntos de articulación pero tiene conectividad $k = 1$; coherente con [PREDA_Dudas_Grafos](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/preda_dudas_grafos))*.

Para localizarlos en **$O(n + a)$** (con listas) usando DFS:

1. Se numera cada nodo en **preorden** al visitarlo por primera vez: `numOrden[v]`.
2. Se calcula en **postorden** sobre el árbol de recubrimiento $AR$ el valor `bajo[v]` (el menor `numOrden` alcanzable desde $v$ bajando por el subárbol y usando a lo sumo una arista de retroceso), definido como el mínimo entre:
   * `numOrden[v]`
   * `numOrden[w]` para toda arista de retroceso $(v, w) \notin AR$
   * `bajo[x]` para todo hijo $x$ de $v$ en $AR$
3. **Regla de decisión:**
   * La **raíz** de $AR$ es punto de articulación si tiene **$> 1$ hijos** en $AR$.
   * Cualquier otro nodo $v$ es punto de articulación si tiene algún hijo $w$ en $AR$ tal que **`bajo[w] >= numOrden[v]`** (significa que el subárbol de $w$ no tiene ninguna «vía de escape» hacia antecesores por encima de $v$).

#### B. Ordenación topológica en DAGs (Algoritmo de Kahn)

Se aplica exclusivamente a **Grafos Dirigidos Acíclicos (GDA / DAG)** para ordenar sus tareas linealmente respetando todas las precedencias (si hay arco $u \to v$, $u$ aparece antes que $v$). Todo GDA posee al menos una ordenación válida (ver explicación ampliada en [PREDA_Dudas_Grafos](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/04_material_oficial/apoyo/preda_dudas_grafos)).

**Algoritmo de Kahn — Coste $O(n + a)$:**

1. Mete en una cola $Q$ todos los vértices con `GradoEntrante(A, u) = 0` (todo GDA no vacío tiene al menos uno).
2. Mientras $Q$ no esté vacía: desencola $u$, asígnale la siguiente posición del orden, elimina virtualmente sus arcos salientes $(u, v)$ decrementando `GradoEntrante(A, v)`, y si este pasa a `0`, encola $v$.

***

## Bloque 2: Montículos (*Heaps*)

### 1. Definición y propiedades

Piensa en un **montículo binario** como una pirámide organizativa donde el «jefe» siempre está en la cima, pero sin necesitar que toda la plantilla esté ordenada alfabéticamente de arriba abajo.

Un montículo es un árbol binario implementado de forma compacta sobre un **vector** que cumple dos reglas:

1. **Propiedad estructural:** Es un árbol binario **casi completo (balanceado)**: todos los niveles están llenos salvo quizá el último, que se rellena estrictamente de **izquierda a derecha**.
2. **Propiedad de orden de montículo:**
   * **Montículo de máximos:** cada padre es $\ge$ que sus hijos ($T[i] \ge T[2i]$ y $T[i] \ge T[2i+1]$).
   * **Montículo de mínimos:** cada padre es $\le$ que sus hijos ($T[i] \le T[2i]$ y $T[i] \le T[2i+1]$).

:::note[Idea clave]
Un montículo **NO es un vector ordenado**. Su misión es mantener siempre en la **cima** (`T[1]`) el elemento extremo (máximo o mínimo) y restaurar esa propiedad en tiempo logarítmico al insertar o extraer. Por eso es la implementación estándar de las **Colas de Prioridad** (en Prim, Dijkstra, Heapsort y Ramificación y Poda).
:::

**Aritmética de índices sobre vector `T[1..MAX]`:**

* **Raíz (cima):** `T[1]`
* **Hijo izquierdo de `i`:** `T[2*i]` · **Hijo derecho de `i`:** `T[2*i + 1]`
* **Padre de `i`:** `T[i div 2]`
* **Nodos a profundidad $k$:** ocupan las posiciones desde $2^k$ hasta $2^{k+1} - 1$.

***

### 2. Estructura y operaciones básicas (Montículo de máximos)

```pascal
registro monticulo
    T: vector [1..MAX] de entero
    c: natural      { número actual de elementos }
    MAX: natural    { capacidad máxima }
fregistro
```

1. **`CreaMonticuloVacio` / `MonticuloVacio?` / `Primero`:** Todas en **$O(1)$**. `Primero` devuelve `m.T[1]` sin modificar el montículo.
2. **`Flotar(T, i)` — Coste $O(\log n)$:** Sube el elemento en `i` intercambiándolo con su padre mientras sea mayor que él (`i > 1` y `T[i div 2] < T[i]`). Se usa al **insertar**.
3. **`Hundir(m, i)` — Coste $O(\log n)$:** Baja el elemento en `i` intercambiándolo con el **mayor de sus hijos** mientras alguno de los hijos que existan (`hi = 2*i <= m.c`, `hd = 2*i+1 <= m.c`) sea mayor que él.
   > *(Nota Fe de Erratas)*: `Hundir` recibe el registro `m` completo (necesita consultar `m.c`), no solo el vector `T`.
4. **`Insertar(e, m)` — Coste $O(\log n)$:** Incrementa `m.c`, pone `m.T[m.c] <- e` y llama a `Flotar(m.T, m.c)`.
5. **`ObtenerCima(m)` — Coste $O(\log n)$:** Guarda `e <- m.T[1]`, coloca el último elemento en la cima (`m.T[1] <- m.T[m.c]`), decrementa `m.c` y llama a `Hundir(m, 1)`.

***

### 3. Creación de un montículo a partir de un vector

Si ya tienes un vector `T[1..MAX]` con $n$ elementos desordenados y quieres convertirlo en montículo, existen dos estrategias:

| Método                       | Estrategia                                                                                          |                      Coste temporal                      |
| :--------------------------- | :-------------------------------------------------------------------------------------------------- | :------------------------------------------------------: |
| **`CreaMonticulo(T)`**       | Bucle `para i <- 2 hasta n` aplicando `Flotar(T, i)`                                                | **$O(n \log n)$** ($\sum_{i=1}^n c\lceil \log i \rceil$) |
| **`CreaMonticuloLineal(T)`** | Asigna `m.T <- T; m.c <- n;` y recorre `para i <- n div 2 hasta 1 paso -1` aplicando `Hundir(m, i)` |                    **$O(n)$** (lineal)                   |

:::note[¿Por qué `CreaMonticuloLineal` es $O(n)$? (Muy preguntado en test)

* Los $\lceil n/2 \rceil$ elementos del último nivel son **hojas** y ya son montículos triviales (no necesitan hundirse; por eso el bucle empieza en `n div 2`).
* La mayoría de nodos están cerca de la base y descienden muy pocos niveles; solo la raíz puede bajar toda la altura.
* **Matiz matemático exacto:** En un **árbol binario perfecto** de altura $k-1$ y exactamente **$n = 2^k - 1$** nodos, hay $2^{k-i-1}$ nodos internos a altura $i$ sobre las hojas, por lo que el máximo número de descensos es:

$$
\sum_{i=1}^{k-1} i \cdot 2^{k-i-1} = 2^k - k - 1 \in O(n)
$$

*(Ojo técnico: esa fórmula exacta corresponde a un árbol perfecto de $n = 2^k - 1$ nodos, **no** a $n = 2^k$; por ejemplo, para $n = 4$ el árbol tiene altura $2$ y el coste máximo real de hundimientos es $2 + 1 = 3 > 1$. Para un $n$ cualquiera basta acotarlo por el siguiente árbol binario perfecto de tamaño $2^{\lceil \log_2(n+1) \rceil} - 1 < 2n$, obteniendo igualmente coste $< 2n \in O(n)$. En el libro aparece acotado como $n - \log n - 1 \in O(n)$).*

* *(Fe de Erratas pág. 39)*: Hay que inicializar el registro `m` (`m.T <- T; m.c <- n`) **antes** del bucle que llama a `Hundir(m, i)`.

:::

***

### 4. Ordenación por montículos: `Heapsort`

Desarrollado por Williams / Floyd. Es un algoritmo de ordenación garantizado en el caso peor:

1. Convierte `T` en un montículo de máximos con `CreaMonticuloLineal(T)` $\rightarrow O(n)$.
2. Repite $i = 1 \dots n$: extrae la cima con `ObtenerCima(M)` ($O(\log n)$) y la coloca en el vector de salida `S`.
   * **¡Atención al orden!** Con un montículo de **máximos**, si se rellena `S[i]` de izquierda a derecha (`i = 1..n`) se obtiene **orden decreciente**; para obtener **orden creciente**, hay que rellenar **`S[n - i + 1]`** de atrás hacia delante (o hacerlo *in-situ* intercambiando la cima con el final) o bien usar un montículo de mínimos.

* **Coste total (incluso en el caso peor):** **$O(n \log n)$**.

***

### 5. Otros tipos de montículos (Comparativa)

* **Montículo binomial:** Colección de árboles binomiales $M_k$ que cumplen la propiedad de montículo. Un árbol $M_k$ tiene raíz de grado $k$, altura $k$ y exactamente $2^k$ nodos (hijos de órdenes $k-1, \dots, 0$). Para $n$ elementos hay como mucho $\lfloor \log_2 n \rfloor + 1$ árboles (uno por cada bit a $1$ en la representación binaria de $n$; p. ej., $13 = 1101_2 \Rightarrow M_3, M_2, M_0$).
* **Montículo de Fibonacci:** Colección flexible de árboles implementados con **listas circulares por niveles**. El grado máximo de cada nodo es $O(\log n)$ (exactamente $\le \lfloor \log_\phi n \rfloor$; el libro lo acota por $< \log n$) y el subárbol de un nodo de grado $k$ tiene al menos **$F_{k+2}$ nodos** *(con $F_0 = 0, F_1 = 1$, de modo que $F_2 = 1, F_3 = 2, \dots$; ten presente que en el Tema 5 el libro indexa Fibonacci desde $F(0)=F(1)=1$)*. Permite mezclar montículos concatenando listas y mejora la complejidad asintótica amortizada de Prim y Dijkstra.

| Operación                               |                        Lista enlazada                        | Montículo binario | Montículo binomial | Montículo Fibonacci *(amortizado)* |
| :-------------------------------------- | :----------------------------------------------------------: | :---------------: | :----------------: | :--------------------------------: |
| **Insertar**                            |                            $O(1)$                            |    $O(\log n)$    |     $O(\log n)$    |             **$O(1)$**             |
| **Mínimo / Máximo**                     |                            $O(n)$                            |     **$O(1)$**    |     $O(\log n)$    |             **$O(1)$**             |
| **Extraer cima / Borrar (con puntero)** | $O(n)$ *(o $O(1)$ en lista doblemente enlazada con puntero)* |    $O(\log n)$    |     $O(\log n)$    |  $O(\log n)$ *(peor caso $O(n)$)*  |

> *(Nota)*: Borrar un elemento arbitrario de un montículo **sin conocer su posición/puntero** requiere buscarlo primero en el vector, lo que cuesta **$O(n)$**.

***

## Bloque 3: Tablas de Dispersión (*Hash*)

### 1. Concepto y fundamentos

Imagina un archivo de DNIs posibles en $[0 \dots 10^8 - 1]$ del que solo necesitas almacenar unos cientos de clientes en una tabla de tamaño $10^3$. Reservar cien millones de huecos sería un desperdicio absurdo; una **tabla hash** transforma cada clave mediante una fórmula matemática en un índice directo de la tabla, logrando búsquedas en **tiempo medio $O(1)$**.

* **Función hash $H: X \to D$:** Aplicación **no inyectiva** que transforma una clave $k$ del dominio $X$ en una dirección/índice $h(k)$ de la tabla $D$.
* **Colisión:** Ocurre cuando dos claves distintas caen en la misma celda: $k_1 \neq k_2$ pero $h(k_1) = h(k_2)$. Al ser $|D| \ll |X|$, las colisiones son **inevitables**.

**Propiedades deseables de una función hash:**

1. **Reparto uniforme (equiprobable):** No debe reproducir patrones de los datos de entrada.
2. **Eficiencia de cálculo:** $O(1)$ o a lo sumo $O(\log n)$.
3. **Efecto avalancha:** Pequeños cambios en la clave producen grandes cambios en la salida.
4. *(En criptografía además)* **Sentido único:** Imposibilidad práctica de reconstruir la clave original a partir de su huella y resistencia a colisiones.

**Paradoja del cumpleaños:** Con solo **$n = 23$ personas** frente a **$m = 365$ días** posibles, la probabilidad de que dos cumplan años el mismo día ya es $P(23) = 0.507 > 50\%$. Esto demuestra que las colisiones aparecen mucho antes de llenar la tabla.

**Factor de carga ($\delta$):**

$$
\delta = \frac{n}{m} \quad (n = \text{elementos insertados}, \; m = \text{tamaño de la tabla})
$$

* En **hashing cerrado** cumple $0 \le \delta \le 1$ y coincide con la **probabilidad de colisión** al insertar un nuevo elemento (bajo hipótesis de reparto uniforme).
* En **hashing abierto** puede superar $1$ y representa la **longitud media** de las listas.
* Recomendación práctica: mantener **$\delta < 0.5$** ($50\%$).

***

### 2. Tipos de funciones Hash más usuales

| Método                   | Fórmula / Mecanismo                                                                                | Claves y Precauciones                                                                                                                                                         |
| :----------------------- | :------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Módulo**               | $h(k) = k \bmod (M+1)$ (o $k \bmod m$)                                                             | Conviene elegir **$M$ primo cuando no se conoce la distribución de las claves**; evitar potencias de 10 o de 2 si las claves comparten patrones en sus últimos dígitos/bits.  |
| **Cuadrado**             | Elevar $k^2$ y extraer los $c$ bits centrales $\in [0, 2^c-1]$ (o $c$ dígitos decimales centrales) | Todos los dígitos de $k$ influyen en el resultado. Ej.: $5678^2 = 322\mathbf{39}684 \Rightarrow 39$.                                                                          |
| **Plegado (compresión)** | Dividir la clave en bloques de tamaño fijo y combinarlos (p. ej., suma o XOR $\oplus$)             | Rápido y válido para alfanuméricos, pero **permutaciones de los mismos bloques** (o de caracteres si el bloque mide 1 carácter) colisionan.                                   |
| **Multiplicación**       | $h(k) = \lfloor m \cdot (k A \bmod 1) \rfloor$                                                     | Se usa típicamente $A = \varphi^{-1} = \dfrac{\sqrt{5}-1}{2} \approx 0.618$, la **inversa de la razón áurea** *(el libro la denomina simplemente «razón áurea» $\varphi_a$)*. |

***

### 3. Estrategias de resolución de colisiones

<picture><source height="215" id="mermaid-dark-0" media="(prefers-color-scheme: dark)" srcset="data:image/svg+xml,%3csvg%20id=&#x27;mermaid-dark-0&#x27;%20width=&#x27;100%25&#x27;%20xmlns=&#x27;http://www.w3.org/2000/svg&#x27;%20style=&#x27;max-width:%201224.890625px%3b&#x27;%20viewBox=&#x27;-8%20-8%201224.890625%20215&#x27;%20role=&#x27;graphics-document%20document&#x27;%20aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-dark-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20.error-icon%7bfill:%23a44141%3b%7d%23mermaid-dark-0%20.error-text%7bfill:%23ddd%3bstroke:%23ddd%3b%7d%23mermaid-dark-0%20.edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-dark-0%20.edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-dark-0%20.edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-dark-0%20.edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-dark-0%20.edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-dark-0%20.marker%7bfill:lightgrey%3bstroke:lightgrey%3b%7d%23mermaid-dark-0%20.marker.cross%7bstroke:lightgrey%3b%7d%23mermaid-dark-0%20svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-dark-0%20.label%7bfont-family:arial%2csans-serif%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.cluster-label%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster-label%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20.label%20text%2c%23mermaid-dark-0%20span%2c%23mermaid-dark-0%20p%7bfill:%23ccc%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.node%20rect%2c%23mermaid-dark-0%20.node%20circle%2c%23mermaid-dark-0%20.node%20ellipse%2c%23mermaid-dark-0%20.node%20polygon%2c%23mermaid-dark-0%20.node%20path%7bfill:%231f2020%3bstroke:%2381B1DB%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.flowchart-label%20text%7btext-anchor:middle%3b%7d%23mermaid-dark-0%20.node%20.katex%20path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.node%20.label%7btext-align:center%3b%7d%23mermaid-dark-0%20.node.clickable%7bcursor:pointer%3b%7d%23mermaid-dark-0%20.arrowheadPath%7bfill:lightgrey%3b%7d%23mermaid-dark-0%20.edgePath%20.path%7bstroke:lightgrey%3bstroke-width:2.0px%3b%7d%23mermaid-dark-0%20.flowchart-link%7bstroke:lightgrey%3bfill:none%3b%7d%23mermaid-dark-0%20.edgeLabel%7bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3btext-align:center%3b%7d%23mermaid-dark-0%20.edgeLabel%20rect%7bopacity:0.5%3bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3bfill:hsl(0%2c%200%25%2c%2034.4117647059%25)%3b%7d%23mermaid-dark-0%20.labelBkg%7bbackground-color:rgba(87.75%2c%2087.75%2c%2087.75%2c%200.5)%3b%7d%23mermaid-dark-0%20.cluster%20rect%7bfill:hsl(180%2c%201.5873015873%25%2c%2028.3529411765%25)%3bstroke:rgba(255%2c%20255%2c%20255%2c%200.25)%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.cluster%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(20%2c%201.5873015873%25%2c%2012.3529411765%25)%3bborder:1px%20solid%20rgba(255%2c%20255%2c%20255%2c%200.25)%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-dark-0%20.flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20:root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;6&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%200%20L%2010%205%20L%200%2010%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;4.5&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%205%20L%2010%2010%20L%2010%200%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;11&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossEnd&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;12&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossStart&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cg%20class=&#x27;root&#x27;%3e%3cg%20class=&#x27;clusters&#x27;/%3e%3cg%20class=&#x27;edgePaths&#x27;%3e%3cpath%20d=&#x27;M567.582%2c28.133L530.791%2c33.111C494%2c38.088%2c420.418%2c48.044%2c383.627%2c56.305C346.836%2c64.567%2c346.836%2c71.133%2c346.836%2c74.417L346.836%2c77.7&#x27;%20id=&#x27;L-C-A-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-C%20LE-A&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M739.535%2c28.133L776.326%2c33.111C813.117%2c38.088%2c886.699%2c48.044%2c923.49%2c56.305C960.281%2c64.567%2c960.281%2c71.133%2c960.281%2c74.417L960.281%2c77.7&#x27;%20id=&#x27;L-C-B-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-C%20LE-B&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M236.312%2c116L208.402%2c120.167C180.492%2c124.333%2c124.672%2c132.667%2c96.762%2c140.117C68.852%2c147.567%2c68.852%2c154.133%2c68.852%2c157.417L68.852%2c160.7&#x27;%20id=&#x27;L-A-A1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-A%20LE-A1&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M346.836%2c116L346.836%2c120.167C346.836%2c124.333%2c346.836%2c132.667%2c346.836%2c140.117C346.836%2c147.567%2c346.836%2c154.133%2c346.836%2c157.417L346.836%2c160.7&#x27;%20id=&#x27;L-A-A2-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-A%20LE-A2&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M449.234%2c116L475.092%2c120.167C500.95%2c124.333%2c552.667%2c132.667%2c578.525%2c140.117C604.383%2c147.567%2c604.383%2c154.133%2c604.383%2c157.417L604.383%2c160.7&#x27;%20id=&#x27;L-A-A3-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-A%20LE-A3&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M882.99%2c116L863.472%2c120.167C843.954%2c124.333%2c804.919%2c132.667%2c785.401%2c140.117C765.883%2c147.567%2c765.883%2c154.133%2c765.883%2c157.417L765.883%2c160.7&#x27;%20id=&#x27;L-B-B1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-B%20LE-B1&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M960.281%2c116L960.281%2c120.167C960.281%2c124.333%2c960.281%2c132.667%2c960.281%2c140.117C960.281%2c147.567%2c960.281%2c154.133%2c960.281%2c157.417L960.281%2c160.7&#x27;%20id=&#x27;L-B-B2-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-B%20LE-B2&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M1035.808%2c116L1054.88%2c120.167C1073.953%2c124.333%2c1112.097%2c132.667%2c1131.17%2c140.117C1150.242%2c147.567%2c1150.242%2c154.133%2c1150.242%2c157.417L1150.242%2c160.7&#x27;%20id=&#x27;L-B-B3-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-B%20LE-B3&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg%20class=&#x27;edgeLabels&#x27;%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;nodes&#x27;%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-C-0&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;C&#x27;%20transform=&#x27;translate(653.55859375%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-85.9765625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;171.953125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-78.4765625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;156.953125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eColisi%c3%b3n:%20h(k1)%20=%20h(k2)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-A-1&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;A&#x27;%20transform=&#x27;translate(346.8359375%2c%2099.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-144.8984375&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;289.796875&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-137.3984375%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;274.796875&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eHashing%20Abierto%20(Estructuras%20externas)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-B-3&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;B&#x27;%20transform=&#x27;translate(960.28125%2c%2099.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-233.3984375&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;466.796875&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-225.8984375%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;451.796875&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eHashing%20Cerrado%20/%20Direccionamiento%20Abierto%20(En%20la%20propia%20tabla)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-A1-5&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;A1&#x27;%20transform=&#x27;translate(68.8515625%2c%20182.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-68.8515625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;137.703125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-61.3515625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;122.703125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eNiveles%20(buckets)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-A2-7&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;A2&#x27;%20transform=&#x27;translate(346.8359375%2c%20182.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-159.1328125&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;318.265625&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-151.6328125%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;303.265625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eEncadenamiento%20directo%20(listas/pilas/colas)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-A3-9&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;A3&#x27;%20transform=&#x27;translate(604.3828125%2c%20182.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-48.4140625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;96.828125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-40.9140625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;81.828125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eCombinado%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-B1-11&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;B1&#x27;%20transform=&#x27;translate(765.8828125%2c%20182.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-63.0859375&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;126.171875&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-55.5859375%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;111.171875&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eRecorrido%20lineal%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-B2-13&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;B2&#x27;%20transform=&#x27;translate(960.28125%2c%20182.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-81.3125&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;162.625&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-73.8125%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;147.625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eRecorrido%20cuadr%c3%a1tico%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-B3-15&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;B3&#x27;%20transform=&#x27;translate(1150.2421875%2c%20182.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-58.6484375&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;117.296875&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-51.1484375%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;102.296875&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eDoble%20hashing%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="1224.890625" /><img alt="" height="215" id="mermaid-0" src="data:image/svg+xml,%3csvg id=&#x27;mermaid-0&#x27; width=&#x27;100%25&#x27; xmlns=&#x27;http://www.w3.org/2000/svg&#x27; style=&#x27;max-width: 1224.890625px%3b&#x27; viewBox=&#x27;-8 -8 1224.890625 215&#x27; role=&#x27;graphics-document document&#x27; aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23333%3b%7d%23mermaid-0 .error-icon%7bfill:%23552222%3b%7d%23mermaid-0 .error-text%7bfill:%23552222%3bstroke:%23552222%3b%7d%23mermaid-0 .edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-0 .edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-0 .edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-0 .edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-0 .edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-0 .marker%7bfill:%23333333%3bstroke:%23333333%3b%7d%23mermaid-0 .marker.cross%7bstroke:%23333333%3b%7d%23mermaid-0 svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-0 .label%7bfont-family:arial%2csans-serif%3bcolor:%23333%3b%7d%23mermaid-0 .cluster-label text%7bfill:%23333%3b%7d%23mermaid-0 .cluster-label span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 .label text%2c%23mermaid-0 span%2c%23mermaid-0 p%7bfill:%23333%3bcolor:%23333%3b%7d%23mermaid-0 .node rect%2c%23mermaid-0 .node circle%2c%23mermaid-0 .node ellipse%2c%23mermaid-0 .node polygon%2c%23mermaid-0 .node path%7bfill:%23ECECFF%3bstroke:%239370DB%3bstroke-width:1px%3b%7d%23mermaid-0 .flowchart-label text%7btext-anchor:middle%3b%7d%23mermaid-0 .node .katex path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-0 .node .label%7btext-align:center%3b%7d%23mermaid-0 .node.clickable%7bcursor:pointer%3b%7d%23mermaid-0 .arrowheadPath%7bfill:%23333333%3b%7d%23mermaid-0 .edgePath .path%7bstroke:%23333333%3bstroke-width:2.0px%3b%7d%23mermaid-0 .flowchart-link%7bstroke:%23333333%3bfill:none%3b%7d%23mermaid-0 .edgeLabel%7bbackground-color:%23e8e8e8%3btext-align:center%3b%7d%23mermaid-0 .edgeLabel rect%7bopacity:0.5%3bbackground-color:%23e8e8e8%3bfill:%23e8e8e8%3b%7d%23mermaid-0 .labelBkg%7bbackground-color:rgba(232%2c 232%2c 232%2c 0.5)%3b%7d%23mermaid-0 .cluster rect%7bfill:%23ffffde%3bstroke:%23aaaa33%3bstroke-width:1px%3b%7d%23mermaid-0 .cluster text%7bfill:%23333%3b%7d%23mermaid-0 .cluster span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(80%2c 100%25%2c 96.2745098039%25)%3bborder:1px solid %23aaaa33%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-0 .flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23333%3b%7d%23mermaid-0 :root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;6&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 0 L 10 5 L 0 10 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;4.5&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 5 L 10 10 L 10 0 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;11&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;-1&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossEnd&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;12&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossStart&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;-1&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cg class=&#x27;root&#x27;%3e%3cg class=&#x27;clusters&#x27;/%3e%3cg class=&#x27;edgePaths&#x27;%3e%3cpath d=&#x27;M567.582%2c28.133L530.791%2c33.111C494%2c38.088%2c420.418%2c48.044%2c383.627%2c56.305C346.836%2c64.567%2c346.836%2c71.133%2c346.836%2c74.417L346.836%2c77.7&#x27; id=&#x27;L-C-A-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-C LE-A&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M739.535%2c28.133L776.326%2c33.111C813.117%2c38.088%2c886.699%2c48.044%2c923.49%2c56.305C960.281%2c64.567%2c960.281%2c71.133%2c960.281%2c74.417L960.281%2c77.7&#x27; id=&#x27;L-C-B-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-C LE-B&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M236.312%2c116L208.402%2c120.167C180.492%2c124.333%2c124.672%2c132.667%2c96.762%2c140.117C68.852%2c147.567%2c68.852%2c154.133%2c68.852%2c157.417L68.852%2c160.7&#x27; id=&#x27;L-A-A1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-A LE-A1&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M346.836%2c116L346.836%2c120.167C346.836%2c124.333%2c346.836%2c132.667%2c346.836%2c140.117C346.836%2c147.567%2c346.836%2c154.133%2c346.836%2c157.417L346.836%2c160.7&#x27; id=&#x27;L-A-A2-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-A LE-A2&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M449.234%2c116L475.092%2c120.167C500.95%2c124.333%2c552.667%2c132.667%2c578.525%2c140.117C604.383%2c147.567%2c604.383%2c154.133%2c604.383%2c157.417L604.383%2c160.7&#x27; id=&#x27;L-A-A3-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-A LE-A3&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M882.99%2c116L863.472%2c120.167C843.954%2c124.333%2c804.919%2c132.667%2c785.401%2c140.117C765.883%2c147.567%2c765.883%2c154.133%2c765.883%2c157.417L765.883%2c160.7&#x27; id=&#x27;L-B-B1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-B LE-B1&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M960.281%2c116L960.281%2c120.167C960.281%2c124.333%2c960.281%2c132.667%2c960.281%2c140.117C960.281%2c147.567%2c960.281%2c154.133%2c960.281%2c157.417L960.281%2c160.7&#x27; id=&#x27;L-B-B2-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-B LE-B2&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M1035.808%2c116L1054.88%2c120.167C1073.953%2c124.333%2c1112.097%2c132.667%2c1131.17%2c140.117C1150.242%2c147.567%2c1150.242%2c154.133%2c1150.242%2c157.417L1150.242%2c160.7&#x27; id=&#x27;L-B-B3-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-B LE-B3&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg class=&#x27;edgeLabels&#x27;%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;nodes&#x27;%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-C-0&#x27; data-node=&#x27;true&#x27; data-id=&#x27;C&#x27; transform=&#x27;translate(653.55859375%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-85.9765625&#x27; y=&#x27;-16.5&#x27; width=&#x27;171.953125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-78.4765625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;156.953125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eColisi%c3%b3n: h(k1) = h(k2)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-A-1&#x27; data-node=&#x27;true&#x27; data-id=&#x27;A&#x27; transform=&#x27;translate(346.8359375%2c 99.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-144.8984375&#x27; y=&#x27;-16.5&#x27; width=&#x27;289.796875&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-137.3984375%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;274.796875&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eHashing Abierto (Estructuras externas)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-B-3&#x27; data-node=&#x27;true&#x27; data-id=&#x27;B&#x27; transform=&#x27;translate(960.28125%2c 99.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-233.3984375&#x27; y=&#x27;-16.5&#x27; width=&#x27;466.796875&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-225.8984375%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;451.796875&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eHashing Cerrado / Direccionamiento Abierto (En la propia tabla)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-A1-5&#x27; data-node=&#x27;true&#x27; data-id=&#x27;A1&#x27; transform=&#x27;translate(68.8515625%2c 182.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-68.8515625&#x27; y=&#x27;-16.5&#x27; width=&#x27;137.703125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-61.3515625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;122.703125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eNiveles (buckets)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-A2-7&#x27; data-node=&#x27;true&#x27; data-id=&#x27;A2&#x27; transform=&#x27;translate(346.8359375%2c 182.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-159.1328125&#x27; y=&#x27;-16.5&#x27; width=&#x27;318.265625&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-151.6328125%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;303.265625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eEncadenamiento directo (listas/pilas/colas)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-A3-9&#x27; data-node=&#x27;true&#x27; data-id=&#x27;A3&#x27; transform=&#x27;translate(604.3828125%2c 182.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-48.4140625&#x27; y=&#x27;-16.5&#x27; width=&#x27;96.828125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-40.9140625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;81.828125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eCombinado%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-B1-11&#x27; data-node=&#x27;true&#x27; data-id=&#x27;B1&#x27; transform=&#x27;translate(765.8828125%2c 182.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-63.0859375&#x27; y=&#x27;-16.5&#x27; width=&#x27;126.171875&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-55.5859375%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;111.171875&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eRecorrido lineal%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-B2-13&#x27; data-node=&#x27;true&#x27; data-id=&#x27;B2&#x27; transform=&#x27;translate(960.28125%2c 182.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-81.3125&#x27; y=&#x27;-16.5&#x27; width=&#x27;162.625&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-73.8125%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;147.625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eRecorrido cuadr%c3%a1tico%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-B3-15&#x27; data-node=&#x27;true&#x27; data-id=&#x27;B3&#x27; transform=&#x27;translate(1150.2421875%2c 182.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-58.6484375&#x27; y=&#x27;-16.5&#x27; width=&#x27;117.296875&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-51.1484375%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;102.296875&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eDoble hashing%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="1224.890625" /></picture>

#### A. Hashing Abierto (estructuras externas a la tabla)

Utiliza memoria auxiliar externa para alojar las claves que colisionan en la misma celda:

1. **Niveles (*buckets*):** Cada celda tiene varias ranuras (una dimensión extra de tamaño fijo).
2. **Encadenamiento directo:** Cada posición apunta a una estructura dinámica lineal (lista/pila/cola).
   * *(Fe de Erratas págs. 53-54)*: Si se usa una **cola**, los colisionados se añaden al final; si se usa una **pila**, se insertan por la cabeza.
3. **Combinado:** Niveles fijos + encadenamiento directo cuando se llena una cubeta.

#### B. Hashing Cerrado o Direccionamiento Abierto (todo en la propia tabla)

Si la celda inicial está ocupada, se buscan huecos alternativos **dentro de la propia tabla** siguiendo una secuencia de prueba $i = 0, 1, 2, \dots$:

1. **Recorrido lineal:**

   $$
   h(k, i) = (h'(k) + i) \bmod m
   $$

   * Muy simple, pero genera **agrupaciones primarias (*clusters*)** que degradan el acceso.
2. **Recorrido cuadrático:**

   $$
   h(k, i) = (h'(k) + c_1 i + c_2 i^2) \bmod m \quad (c_1, c_2 \text{ constantes}, \; c_2 \neq 0)
   $$

   * Elimina la agrupación primaria respecto al lineal, pero cuidado con sus límites matemáticos:

   :::note[Límites del recorrido cuadrático (¡Atención!)]
   Con la forma clásica $h(k, i) = (h'(k) + i^2) \bmod m$, **incluso eligiendo $m$ primo impar**, la secuencia solo visita a lo sumo **$(m + 1)/2$ posiciones distintas** (los residuos cuadráticos módulo $m$). Por tanto, **solo garantiza encontrar hueco si $\delta < 0.5$** (tabla al menos medio vacía). Además, conserva **agrupación secundaria**: dos claves distintas con el mismo $h'(k)$ siguen exactamente la misma secuencia de saltos.
   :::
3. **Doble hashing:**

   $$
   h(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod m
   $$

   * Es el método más eficaz frente a agrupaciones primarias y secundarias. Requisitos para la función de paso $h_2(k)$:
     * $h_2(k) \neq 0$ (si fuera $0$, no avanzaría de celda).
     * $h_2 \neq h_1$.
     * $h_2(k)$ debe ser **primo relativo con $m$** (si $m$ es primo, vale cualquier $1 \le h_2(k) < m$).

***

## Claves de repaso para el examen (Tema 2)

:::note[Resumen exprés de test]


* **Grafos:** ¿Matriz o listas? Matriz si es denso ($a \approx n^2$) o necesitas adyacencia en $O(1)$; listas si es disperso ($a \ll n^2$), espacio $\Theta(n+a)$ y DFS/BFS en $O(n+a)$.
* **BFS vs. DFS:** BFS usa **Cola (FIFO)** y halla el camino más corto en grafos no ponderados (y en grafos infinitos); DFS usa **Pila (LIFO) / recursión** y sirve para puntos de articulación (`bajo[w] >= numOrden[v]`), ciclos y bosques de recubrimiento. Ordenación topológica (Kahn) en GDA cuesta $O(n+a)$.
* **Montículos:** `CreaMonticuloLineal` (de `n div 2` a `1` con `Hundir`) cuesta **$O(n)$**, mientras que insertar $n$ veces con `Flotar` cuesta $O(n \log n)$. `Heapsort` cuesta $O(n \log n)$ (con montículo de máximos, rellenar `S[n-i+1]` para orden creciente).
* **Hash:** En **hashing abierto** se usan estructuras externas (buckets / listas); en **hashing cerrado** (direccionamiento abierto) se busca hueco en la propia tabla (lineal, cuadrático, doble hashing). Factor de carga recomendado $\delta = n/m < 0.5$.

:::
