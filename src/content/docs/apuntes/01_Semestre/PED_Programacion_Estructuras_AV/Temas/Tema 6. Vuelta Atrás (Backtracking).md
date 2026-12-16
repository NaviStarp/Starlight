---
title: Tema 6. Vuelta Atrás (Backtracking)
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
  - tema6
  - backtracking
---

# Tema 6. Vuelta Atrás (*Backtracking*)

## 1. Planteamiento general y elementos del esquema

El esquema de **Vuelta Atrás** (descrito por Golomb y Baumert en 1965 para las 8 reinas) se aplica cuando **no existe un algoritmo específico eficiente** (voraz, DyV o PD) y debemos realizar una **búsqueda exhaustiva** sobre un **grafo implícito** (generalmente un árbol de decisiones cuyas ramas se generan bajo demanda, sin construir el grafo entero en memoria).

* **Recorrido:** Realiza un **recorrido en profundidad (DFS)** sobre el árbol implícito de soluciones.
* **Solución / secuencia $k$-prometedora:** Solución parcial construida tras $k$ etapas $[x_1, \dots, x_k]$ que aún puede extenderse.
* **Nodo de fallo y poda por factibilidad:** Si una extensión no cumple las restricciones del problema (`Completable(v) = falso`), se **poda** esa rama de inmediato y se **retrocede** al nivel anterior deshaciendo los cambios realizados para probar la siguiente alternativa.
* **Modalidades:**
  1. **Buscar todas las soluciones:** Explora todo el espacio de búsqueda podado.
  2. **Buscar una sola solución:** Incorpora una variable booleana `encontrado` (inicialmente `falso`) que pasa a `cierto` al hallar la primera solución y corta los bucles pendientes.

### Esquema genérico (todas las soluciones / una solución)

* **`IniciarExploraciónNivel(k)`:** Prepara las opciones disponibles en el nivel $k$.
* **`OpcionesPendientes(k)`:** Comprueba si quedan alternativas sin explorar en el nivel $k$.
* **`SoluciónCompleta(v)`:** Comprueba si $v$ ya es una solución completa.
* **`ProcesarSolución(v)`:** Imprime, guarda o devuelve la solución hallada.
* **`Completable(v)`:** Comprueba si $v$ respeta las restricciones del problema (función de poda).

```pascal
{ Esquema para una única solución (sin 'encontrado' busca todas) }
fun VueltaAtras(v: Secuencia, k: entero, ent/sal encontrado: booleano)
    { v es una secuencia (k-1)-prometedora }
    IniciarExploraciónNivel(k)
    mientras OpcionesPendientes(k) y no encontrado hacer
        extender v con siguiente opción
        si Completable(v) entonces
            si SoluciónCompleta(v) entonces
                ProcesarSolución(v)
                encontrado <- cierto
            sino
                VueltaAtras(v, k + 1, encontrado)
            fsi
        fsi
    fmientras
ffun
```

:::note[Coste computacional en Backtracking]
La poda reduce drásticamente el tiempo práctico según los datos concretos, pero en el **caso peor** no es posible cuantificar la poda de forma general. Por ello, siempre damos una **cota superior** igual al tamaño del **árbol completo de soluciones** (multiplicado por el coste de `Completable` en cada nodo si no es constante).
:::

***

## 2. Problemas resueltos del tema

### 2.1. Problema de las $n$ reinas

Colocar $n$ reinas en un tablero $n \times n$ sin que ninguna ataque a otra (misma fila, columna o diagonal).

* **Representación:** Como debe haber exactamente una reina por columna, la solución es un vector `s[1..n]` donde `s[k]` indica la **fila** de la reina en la columna $k$.
* **Condición `Completable(s, k)`:** Para toda reina previa `i` de `1` a `k - 1`:
  * No está en la misma fila: `s[i] <> s[k]`
  * No está en la misma diagonal: `abs(s[i] - s[k]) <> abs(i - k)`
* **Solución completa:** `k = n` (tras superar `Completable`).
* **Cota superior de coste:** **$O(n!)$** hojas/nodos según el libro (o $O(n \cdot n!)$ contando el coste $O(n)$ de `Completable`, y $O(n^n)$ si se cuenta el árbol sin restricción de filas distintas).

### 2.2. Coloreado de grafos

Asignar a cada vértice de un grafo conexo de $n$ nodos (matriz de adyacencia `g[1..n, 1..n]`) uno de entre $m$ colores $\{1..m\}$ de modo que **ningún par de vértices adyacentes tenga el mismo color** (el teorema de los 4 colores garantiza $m \le 4$ para grafos planos, pero aquí $m$ es parámetro).

* **Representación:** Vector `v[1..n]` donde `v[k]` es el color del vértice $k$.
* **Árbol de búsqueda:** $n$ niveles, cada nodo tiene $m$ hijos (los $m$ colores).
* **`Completable(g, v, k)`:** Recorre `i = 1..k-1`; si `g[k, i] = 1` y `v[k] = v[i]` devuelve `falso`. Coste $O(n)$.
* **Cota superior de coste:** **$O(n \cdot m^n)$** (nodos del árbol $m^n$ por el coste $O(n)$ de `Completable`).

### 2.3. Ciclos Hamiltonianos

Encontrar **todos** los ciclos que pasan por cada vértice del grafo **una sola vez** y regresan al vértice inicial.

* **Representación:** Vector `v[1..n]` con el orden de visita y vector booleano `incluidos[1..n]` para saber qué vértices ya están en el camino en $O(1)$.
* **Evitar duplicados por rotación:** Se fija `v[1] <- 1` e `incluidos[1] <- cierto`, y la búsqueda empieza en `k = 2`.
* **Extensión en nivel `k`:** Para `i = 2..n`, el vértice `i` es válido si existe arista desde el anterior (`g[v[k-1], i]`) y `no incluidos[i]`.
* **Solución completa (`k = n`):** Comprobar además que se **cierra el ciclo** con el origen: `g[v[n], 1]`.
* **Desmarcado obligatorio al retroceder:** `incluidos[i] <- falso` después de la llamada recursiva.
* **Cota superior de coste:** **$O(n!)$** (en el nivel $k$ quedan $n - k + 1$ vértices candidatos; total de hojas $(n-1)! \in O(n!)$).

### 2.4. Subconjuntos de suma dada

Dado un conjunto $A$ de $n$ enteros positivos sin repeticiones y dos enteros $m < n$ y $C$, hallar todos los subconjuntos de **exactamente $m$ elementos** cuya **suma sea $C$**.

* **Elección crítica de representación (¡muy importante!):**
  * *Enfoque malo (vector de $m$ enteros):* Genera permutaciones repetidas del mismo subconjunto $\Rightarrow$ árbol de tamaño $\frac{n!}{(n-m)!} \in O(n!)$.
  * *Enfoque bueno (vector booleano `v[1..n]`):* En el nivel $k$ solo hay **2 ramas**: no coger `datos[k]` (`v[k] <- falso`) o cogerlo (`v[k] <- cierto`), **evitando permutaciones**.
* **Podas:**
  * `sumandos = m`: comprueba si `suma = C` (si no, no sigue profundizando).
  * Al coger `datos[k]`: solo ramifica si `suma + datos[k] <= C` (como son enteros positivos, pasarse de $C$ hace imposible alcanzar $C$).
* **Cota superior de coste:** **$O(2^n)$** (árbol binario de profundidad $n$).

### 2.5. Reparto equitativo de activos

Dados $n$ activos con valores enteros positivos `x[1..n]`, encontrar todas las formas de dividirlos en **2 subconjuntos disjuntos con la misma suma**.

* **¿Por qué falla el voraz?** Contraejemplo del libro: activos `{10, 9, 5, 3, 3, 2, 2, 2, 2, 2}` (suma = 40, objetivo = 20 cada socio). Asignando vorazmente al Socio 1 los mayores (`10 + 9 = 19`), ya no puede llegar a `20` porque el menor restante es `2`, aunque sí existe reparto óptimo (`10+2+2+2+2+2 = 20` y `9+5+3+3 = 20`).
* **Precondición rápida:** Si `sumaTotal mod 2 <> 0`, es imposible (no se llama al backtracking).
* **Representación:** Vector `v[1..n]` con valores `1` o `2` (a qué socio va el activo $i$).
* **Poda (`Completable`):** `sumaParcial + x[k] <= sumaTotal div 2`.
* **Solución completa (`k = n`):** `suma1 = suma2`.
* **Cota superior de coste:** **$O(2^n)$** (árbol binario de profundidad $n$).

### 2.6. El robot en busca del tornillo

Tablero finito `edificio[1..LARGO, 1..ANCHO]` con casillas `L` (libre), `E` (estrecho/obstáculo) y `T` (tornillo). Empezando en `(1, 1)`, hallar **un camino** (no necesariamente el más corto) hasta `T` moviéndose en 4 direcciones (N, S, E, O) y devolver el camino **desde `T` hasta `(1, 1)`**.

* **Control de ciclos:** Matriz booleana `exploradas[1..LARGO, 1..ANCHO]` inicializada a `falso` (se marca `cierto` al entrar en una casilla).
* **Por qué devuelve el camino inverso:** Al encontrar `T`, pone `exito <- cierto` y crea la lista añadiendo `T`; al **deshacer las llamadas recursivas** (si `exito`), cada nivel añade su `casilla` al final de `solución`, quedando `T` primero y `(1, 1)` último.
* **Cota superior de coste:** El libro acota el árbol teórico por **$O(4^{n^2})$** (para tablero $n \times n$, hasta 4 direcciones por paso hasta longitud $n^2$); en la práctica, como `exploradas` no se desmarca al retroceder al buscar un solo camino, cada casilla se visita a lo sumo una vez ($\Rightarrow O(n^2)$).

### 2.7. Asignación de cursos en una escuela

Asignar $n$ cursos a $n$ aulas y $n$ profesores (1 aula y 1 profesor distinto por curso), respetando `válida(aula, curso)` y `especialidad(prof, curso)`. Hallar **una asignación válida** (`exito`).

* **Representación:** `escuela[1..n]` de registros `(aula, profesor)` + vectores booleanos `asigAula[1..n]` y `asigProf[1..n]` (que se marcan y **se desmarcan** al retroceder).
* **Árbol de búsqueda:** En cada uno de los $n$ niveles (cursos) hay hasta $n \times n = n^2$ parejas `(aula, profesor)` posibles.
* **Cota superior de coste:** **$O((n^2)^n) = O(n^{2n})$**.

***

## 3. Resumen de representaciones y cotas (Tema 6)

| Problema                  | Solución (`v[]`)                      | Podas clave                                             |          Cota superior         |
| :------------------------ | :------------------------------------ | :------------------------------------------------------ | :----------------------------: |
| **$N$ reinas**            | `s[1..n]` (fila de reina en col. $k$) | Fila distinta y diagonal distinta                       |             $O(n!)$            |
| **Coloreado de grafos**   | `v[1..n]` (color $\in \{1..m\}$)      | Adyacentes con distinto color                           |        $O(n \cdot m^n)$        |
| **Ciclos Hamiltonianos**  | `v[1..n]` (orden vértices, `v[1]=1`)  | Arista existente, `no incluidos[i]`, cierre `g[v[n],1]` |             $O(n!)$            |
| **Subconjuntos suma $C$** | `v[1..n]` booleano (0/1)              | `sumandos <= m` y `suma + datos[k] <= C`                |            $O(2^n)$            |
| **Reparto de activos**    | `v[1..n]` $\in \{1, 2\}$              | `sumaTotal` par; `sumaParcial + x[k] <= sumaTotal/2`    |            $O(2^n)$            |
| **Robot y tornillo**      | Lista de casillas                     | No `E`, dentro tablero, `no exploradas`                 | $O(4^{n^2})$ *(real $O(n^2)$)* |
| **Cursos en escuela**     | `escuela[1..n]` `(aula, prof)`        | `válida`, `especialidad`, `no asigAula`, `no asigProf`  |           $O(n^{2n})$          |

:::note[Claves de examen para el Tema 6]


* **Regla de oro para elegir el vector solución:** Siempre que busques un **subconjunto** (como Subconjuntos de suma dada) donde el orden no importa, usa un **vector binario `booleano` de tamaño $n$** ($2^n$ nodos) en lugar de seleccionar índices ($n!$ nodos), evitando generar permutaciones repetidas.
* **¡No olvides desmarcar!** Todo vector de estado global (`incluidos[]`, `asigAula[]`, `asigProf[]`) que se modifica antes de la llamada recursiva debe restaurarse al volver si se siguen explorando ramas.
* **Vuelta Atrás vs. BFS:** Vuelta Atrás usa **DFS** (no garantiza camino más corto a la primera, pero consume poca memoria y sirve cuando basta *una* solución o *todas*); **BFS** sí halla el camino más corto en grafos no ponderados.

:::
