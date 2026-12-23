---
title: Plantillas de Desarrollo, Pseudocódigos Modelo y Checklist Prácticas (PREDA)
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
  - problemas
  - examen
---

# 📝 Plantillas de Desarrollo, Pseudocódigos y Checklist de Prácticas (PREDA)

> 🗺️ [MOC](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/00_moc_preda) · ⚡ [Guía Rápida](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen) · 🛠️ [Fe de erratas oficial](/apuntes/Fe_de_erratas.pdf)

***

## 1. Las 5 Plantillas Oficiales de Examen de Desarrollo

:::note[Rúbrica excluyente del problema de desarrollo (4 puntos, orden estricto)]
El enunciado exige contestar **4 apartados obligatorios en este orden exacto**; **fallar el apartado 1 anula los 4 puntos enteros** (los apartados 2, 3 y 4 solo se evalúan si el 1 es correcto):

1. **Elección razonada del esquema + estructura general del esquema + aplicación al problema** (**0,5 pts**).
2. **Descripción de las estructuras de datos necesarias** (**0,5 pts, solo si 1 es correcto**).
3. **Algoritmo completo refinando el esquema** (**2,5 pts, solo si 1 es correcto**; demostración de optimalidad si Voraz; ecuaciones de recurrencia si PD).
4. **Estudio del coste** temporal y espacial (**0,5 pts, solo si 1 es correcto**).

:::

### A. Algoritmo Voraz (*Greedy*)

1. **Esquema y aplicación (0,5 pts):** Justificar la elección voraz, escribir la **estructura general del esquema `Voraz(c)`** *(recuerda la Fe de erratas: `c <- c \ {x}`)* y mapear al problema `C` (candidatos), `S` (solución parcial), `seleccionar(C)` (criterio explícito y preordenación si aplica), `factible(S, x)`, `solución(S)` y `objetivo(S)`.
2. **Estructuras de datos (0,5 pts):** Vectores ordenados, matriz/listas de adyacencia, montículo o conjuntos disjuntos (`padre[]`, `libre[]`) según el problema.
3. **Algoritmo completo + demostración de optimalidad (2,5 pts):**
   * **Pseudocódigo limpio** refinando el esquema general en notación del Apéndice A.
   * **Demostración de optimalidad (¡obligatoria en Voraz!):** *Técnica de intercambio / conjunto prometedor:* Sea $S_k$ el conjunto construido tras $k$ pasos. Demuestra por inducción que $S_k$ es **prometedor** ($S_k \subseteq S^*$ para alguna solución óptima $S^*$). Al elegir $x$ con la función de selección:
     * Si $x \in S^*$, entonces $S_k \cup \{x\} \subseteq S^*$.
     * Si $x \notin S^*$, identifica un elemento $y \in S^* \setminus S_k$, construye $S' = (S^* \setminus \{y\}) \cup \{x\}$ y demuestra que $S'$ sigue siendo factible y **no es peor** que $S^*$.
4. **Estudio del coste (0,5 pts):** Análisis temporal y espacial (distinguiendo matriz vs. listas + montículo y el coste de preordenar si aplica).

### B. Divide y Vencerás (DyV)

1. **Esquema y aplicación (0,5 pts):** Justificar por qué los subproblemas son independientes y no se solapan, escribir la **estructura general `DyV(problema)`** y concretar `trivial(x)`, `solucionDirecta(x)`, `descomponer(x)` (número de subproblemas $a$ y tamaño $n/b$ o $n-b$) y `combinar(...)`.
2. **Estructuras de datos (0,5 pts):** Vectores con índices `[i..j]` (paso por referencia para evitar copias innecesarias), vectores auxiliares de fusión o matrices de resultados.
3. **Algoritmo completo (2,5 pts):** Pseudocódigo recursivo refinando el esquema general junto con la función `Combinar` (o `Pivotar`) detallada.
4. **Estudio del coste (0,5 pts):** Ecuación de recurrencia $T(n)$ + caso base + resolución por la **tabla geométrica** ($aT(n/b)+cn^k$) o **aritmética** ($aT(n-b)+cn^k$) y espacio de pila/auxiliar.

### C. Programación Dinámica (PD)

1. **Esquema y aplicación (0,5 pts):** Justificar el solapamiento de subproblemas y el **Principio de Optimalidad de Bellman**, escribir la **estructura general de PD** (*bottom-up*: casos base, orden de llenado de tabla y reconstrucción) e indicar cómo se aplica al problema.
2. **Estructuras de datos (0,5 pts):** Dimensiones e índices exactos de la tabla principal (y tabla auxiliar de decisiones si se usa) + vector/estructura de salida para la reconstrucción.
3. **Algoritmo completo + ecuaciones de recurrencia (2,5 pts):**
   * **Definición formal del subproblema** y **ecuación de recurrencia** (con casos base e inválidos).
   * **Orden exacto de llenado** (filas, columnas o diagonales) + **pseudocódigo de llenado** + **algoritmo de reconstrucción** de la solución óptima.
4. **Estudio del coste (0,5 pts):** Complejidad temporal (llenado + reconstrucción) y espacial (indicando si es polinomial o pseudopolinomial).

### D. Vuelta Atrás (*Backtracking*)

1. **Esquema y aplicación (0,5 pts):** Justificar la búsqueda de una/todas las soluciones factibles sobre árbol implícito, escribir la **estructura general de `VueltaAtras`** y definir el espacio de estados ($2^n$ binario, $n!$ permutaciones o $m^n$ asignaciones), `Completable(s, k)` y condición de solución (`k == n` + cierre si procede).
2. **Estructuras de datos (0,5 pts):** Vector solución `s[1..n]` y estructuras auxiliares de marcado (ej. `incluidos[]`, contadores acumulados) para evaluar `Completable` en $O(1)$.
3. **Algoritmo completo (2,5 pts):** Esquema recursivo refinado (todas las soluciones vs. primera con booleano `encontrado`) con **desmarcado explícito** tras la llamada recursiva.
4. **Estudio del coste (0,5 pts):** Cota superior en el caso peor (n.º de nodos del árbol sin podas $\times$ coste de `Completable`) y coste espacial de la pila recursiva.

### E. Ramificación y Poda (*Branch and Bound*)

1. **Esquema y aplicación (0,5 pts):** Justificar la optimización combinatoria donde falla el voraz y no cabe PD polinomial, escribir la **estructura general `RamificacionYPoda`** y detallar el preprocesamiento (ej. ordenar por $v_i/p_i$ en Mochila o por fecha tope en Cursos), las cotas `EstimacionOpt`/`EstimacionPes` y la política de poda.
2. **Estructuras de datos (0,5 pts):** Registro del nodo (`sol`, `k`, `coste/beneficio`, `estOpt`, `estPes`, auxiliares) y **tipo de montículo** (mínimos al minimizar / máximos al maximizar).
3. **Algoritmo completo (2,5 pts):** Refinamiento completo incluyendo `EstimacionOpt` (justificando que nunca es peor que el óptimo real), `EstimacionPes` (**¡en TSP, `cota <- infinito`!**), desempate `<=` / `>=` si la cota viene de `estPes` sin solución guardada, y comprobación **`hijo.estOpt <= cota` (o `>= cota`) antes de insertar** en el montículo.
4. **Estudio del coste (0,5 pts):** Cota superior del espacio de estados (peor caso sin podas efectivas, p. ej. $O(2^n)$ u $O(n!)$) y coste espacial del montículo.

***

## 2. Pseudocódigos Modelo y Trazas Críticas

### A. Tema 2 — DFS, BFS, Puntos de Articulación y Montículos

```text
procedimiento RecProfundidadRecursivo(G, v, visitado)
    visitado[v] <- cierto
    procesar(v)
    para cada w adyacente a v hacer
        si ¬visitado[w] entonces RecProfundidadRecursivo(G, w, visitado)

procedimiento RecAnchura(G, origen, visitado)
    C <- ColaVacia()
    visitado[origen] <- cierto; Encolar(C, origen)
    mientras ¬ColaVacia(C) hacer
        v <- Desencolar(C); procesar(v)
        para cada w adyacente a v hacer
            si ¬visitado[w] entonces
                visitado[w] <- cierto; Encolar(C, w)
```

```text
// Puntos de articulación (DFS) — regla:
//   raíz: punto de articulación si tiene >= 2 hijos en el árbol DFS.
//   v != raíz: punto de articulación si existe hijo w con bajo[w] >= numOrden[v].
procedimiento Articulacion(G, v, padre)
    cont <- cont + 1
    numOrden[v] <- cont; bajo[v] <- cont
    hijos <- 0                                  // contador local de hijos de v en el árbol DFS
    para cada w adyacente a v hacer
        si numOrden[w] == 0 entonces            // arista de árbol
            hijos <- hijos + 1
            Articulacion(G, w, v)
            si bajo[w] >= numOrden[v] y v != raiz entonces marcar(v)
            bajo[v] <- min(bajo[v], bajo[w])
        sino si w != padre entonces             // arista de retroceso
            bajo[v] <- min(bajo[v], numOrden[w])
    si v == raiz y hijos >= 2 entonces marcar(v)
```

```text
// Montículo de MÁXIMOS (coherente con Tema 2 y Fe de erratas págs. 37 y 39:
//   Flotar recibe el vector T -> se invoca como Flotar(m.T, i);
//   Hundir recibe el registro m completo porque consulta m.c)
procedimiento Flotar(T, i)
    mientras i > 1 y T[i div 2] < T[i] hacer
        intercambiar(T[i div 2], T[i]); i <- i div 2

procedimiento Insertar(e, m)
    m.c <- m.c + 1; m.T[m.c] <- e
    Flotar(m.T, m.c)

procedimiento Hundir(m, i)
    fin <- falso
    repetir
        hizq <- 2*i; hder <- 2*i + 1; mayor <- i
        si hizq <= m.c y m.T[hizq] > m.T[mayor] entonces mayor <- hizq
        si hder <= m.c y m.T[hder] > m.T[mayor] entonces mayor <- hder
        si mayor != i entonces
            intercambiar(m.T[i], m.T[mayor]); i <- mayor
        sino
            fin <- cierto
    hasta fin

procedimiento CreaMonticuloLineal(T[1..n], salida m)   // O(n)
    m.T <- T; m.c <- n
    para i <- n div 2 hasta 1 paso -1 hacer
        Hundir(m, i)
```

* **Mini-traza de `Insertar`/`Flotar` y `ObtenerCima`/`Hundir` (montículo de máximos):**
  * Partiendo de `[15, 10, 9, 8, 7, 6]` (`m.c = 6`):
    * **`Insertar(12, m)`:** coloca `12` en pos `7` (`[15, 10, 9, 8, 7, 6, 12]`) y llama a `Flotar(m.T, 7)`: padre pos `3` (`9 < 12`) → intercambia → `[15, 10, 12, 8, 7, 6, 9]`; padre pos `1` (`15 >= 12`) → para.
    * **`ObtenerCima(m)`:** devuelve `15`, sube el último (`9`) a pos `1` y reduce `m.c = 6` (`[9, 10, 12, 8, 7, 6]`), y llama a `Hundir(m, 1)`: mayor hijo de pos `1` es `12` (pos `3`) → intercambia → `[12, 10, 9, 8, 7, 6]`; en pos `3`, su único hijo válido (pos `6`, valor `6`) es menor que `9` → para.
  * **Hundimiento multinivel hasta las hojas:** sobre `[1, 10, 9, 8, 7, 6, 5]`, `Hundir(m, 1)` intercambia `1` con `10` (pos `2`) → `[10, 1, 9, 8, 7, 6, 5]`, y luego `1` con `8` (pos `4`) → **`[10, 8, 9, 1, 7, 6, 5]`** (ya en hoja, `fin <- cierto`).
  * **Nota de examen (`extraer-k-minimos`):** extraer los $k$ mínimos de un montículo de mínimos con $n$ elementos llamando `k` veces a `ObtenerCima`/`Hundir(m, 1)` ($k \le n$) cuesta **$\Theta(k \log n)$** (no $O(n \log n)$).

### B. Tema 2 — Mini-traza de colisiones Hash ($m = 11$, $h'(k) = k \bmod 11$)

Insertar **`42, 57, 16, 52, 66`** ($42\bmod 11=9$, $57\bmod 11=2$, $16\bmod 11=5$, $52\bmod 11=8$, $66\bmod 11=0$): si llega **`27`** ($27\bmod 11=5$, colisiona con `16` en celda `5`):

* **Sondeo lineal** $(5+i)\bmod 11$: prueba `5` (ocup.) → **`6`** (libre).
* **Sondeo cuadrático** $(5+i^2)\bmod 11$: prueba `5` (ocup.) → `6` (libre). *(Ojo: si `6` también estuviera ocupada, probaría $5+4=9$, luego $5+9=3$; recuerda que **incluso con $m$ primo solo visita $(m+1)/2 = 6$ celdas**, exige $\delta < 0{,}5$).*
* **Doble hashing** con $h_2(k) = 7 - (k\bmod 7)$ ($h_2(27) = 7 - 6 = 1$): $(5 + i\cdot 1)\bmod 11$ *(verifica $h_2 \neq 0$, $h_2 \neq h_1$ y $\gcd(h_2, m) = 1$)*.

### C. Tema 3 — `PrimDetallado` y `PlanificacionPlazosMejorado` (Union-Find)

```text
// Prim O(n^2) con matriz G[1..n,1..n] (Fe de erratas: v in N \ NA)
funcion Prim(G): conjunto de aristas
    NA <- {1}; S <- vacio
    para v <- 2 hasta n hacer cercano[v] <- 1; distMin[v] <- G[1, v]
    mientras |NA| < n hacer
        elegir v in N \ NA con distMin[v] mínimo
        NA <- NA U {v}; S <- S U {(cercano[v], v)}
        para cada w in N \ NA hacer
            si G[v, w] < distMin[w] entonces
                distMin[w] <- G[v, w]; cercano[w] <- v
    devolver S

// Planificación con plazos mejorado con conjuntos disjuntos (libre[raiz])
// Ordenar tareas por beneficio decreciente b_1 >= b_2 >= ... >= b_n
p <- min(n, max_d)                       // ¡clave! preserva O(n log n) aunque max_d >> n
para i <- 0 hasta p hacer padre[i] <- i; libre[i] <- i
para i <- 1 hasta n hacer
    r <- Buscar(min(p, d[i]))
    hueco <- libre[r]
    si hueco > 0 entonces
        asignar tarea i al instante hueco
        r2 <- Buscar(hueco - 1)
        Fusionar(r, r2)                  // el nuevo libre[raiz] = min(libre[r], libre[r2])
```

### D. Temas 4–7 — Modelos clave listos para adaptar

```text
// Tema 4: Mergesort (Theta(n log n) siempre)
procedimiento Mergesort(T, i, j)
    si i < j entonces
        m <- (i + j) div 2
        Mergesort(T, i, m); Mergesort(T, m+1, j)
        Fusionar(T, i, m, j)             // copia a aux con centinela +infinito

// Tema 5: Mochila 0-1 (PD, O(nV)) + reconstrucción
// Notación: p[i] = peso/volumen (vol[i] en Tema 5), v[i] = valor/beneficio (b_i en Tema 5)
// Tabla M[0..n, 0..V]: M[0,j]=0, M[i,0]=0
para i <- 1 hasta n hacer
    para j <- 1 hasta V hacer
        si p[i] > j entonces M[i,j] <- M[i-1, j]
        sino M[i,j] <- max(M[i-1, j], v[i] + M[i-1, j - p[i]])
// Reconstrucción:
//   para i <- 1 hasta n hacer incluir[i] <- falso
//   j <- V
//   para i <- n hasta 1 paso -1 hacer
//       si M[i,j] != M[i-1,j] entonces incluir[i] <- cierto; j <- j - p[i]
//       sino incluir[i] <- falso

// Tema 6: Ciclos Hamiltonianos (Backtracking, fija v[1] = 1)
procedimiento Hamiltonianos(G, v, incluidos, k)
    para i <- 2 hasta n hacer
        si ¬incluidos[i] y G[v[k-1], i] entonces
            v[k] <- i; incluidos[i] <- cierto
            si k == n entonces
                si G[i, 1] entonces imprimir(v)
            sino Hamiltonianos(G, v, incluidos, k + 1)
            incluidos[i] <- falso        // ¡OBLIGATORIO desmarcar!

// Tema 7: Viajante de Comercio (B&B) — cota arranca en +infinito
// estOpt(u) = u.coste + (n - u.k + 1) * minArista
// Solo insertar hijo si hijo.estOpt < cota (o <= si interesa empate)
```

***

## 3. Checklist Operativo — 2 Prácticas Java (BlueJ / JDK)

* [ ] **Tutor y sesiones presenciales:** confirmar fechas y asistir al menos a 1 sesión de cada práctica (obligatorio incluso para septiembre).
* [ ] **Entorno y JDK:** compilar y ejecutar desde consola con `javac` / `java` (no depender de nada propio de BlueJ) y documentar la versión exacta de JDK en la memoria.
* [ ] **Casos límite:** probar entrada vacía, tamaño 1, empates, valores máximos y formato exacto de entrada/salida pedido por el enunciado.
* [ ] **Integridad:** código 100% propio (cualquier plagio suspende todo el curso).
* [ ] **Conservación:** comprobar ambas entregas en plataforma (se guardan 1 curso extra solo si **ambas** están aprobadas).
