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

### A. Algoritmo Voraz (*Greedy*)

1. **Elementos del esquema:** `C` (conjunto de candidatos), `S` (solución parcial), `seleccionar(C)` (función de selección con criterio explícito y preordenación si aplica), `factible(S, x)`, `añadir(S, x)`, `solución(S)` y `objetivo(S)`.
2. **Pseudocódigo limpio** en notación del Apéndice A *(recuerda la Fe de erratas: `C <- C \ {x}`)*.
3. **Demostración de optimalidad (¡casi siempre obligatoria!):**
   * *Técnica de intercambio / conjunto prometedor:* Sea $S_k$ el conjunto construido tras $k$ pasos. Demuestra por inducción que $S_k$ es **prometedor** ($S_k \subseteq S^*$ para alguna solución óptima $S^*$). Al elegir $x$ con la función de selección:
     * Si $x \in S^*$, entonces $S_k \cup \{x\} \subseteq S^*$.
     * Si $x \notin S^*$, identifica un elemento $y \in S^* \setminus S_k$, construye $S' = (S^* \setminus \{y\}) \cup \{x\}$ y demuestra que $S'$ sigue siendo factible y **no es peor** que $S^*$.
4. **Análisis de complejidad:** tiempo y espacio (distinguiendo matriz vs. listas + montículo).

### B. Divide y Vencerás (DyV)

1. **Planteamiento:** `trivial(x)`, `solucionDirecta(x)`, `descomponer(x)` (número de subproblemas $a$ y tamaño $n/b$ o $n-b$), `combinar(...)`.
2. **Pseudocódigo recursivo.**
3. **Ecuación de recurrencia $T(n)$** + caso base + resolución por la **tabla geométrica** ($aT(n/b)+cn^k$) o **aritmética** ($aT(n-b)+cn^k$).

### C. Programación Dinámica (PD)

1. **Principio de optimalidad de Bellman** (por qué se cumple en el problema).
2. **Definición formal del subproblema** y **ecuación de recurrencia** (casos base incluidos).
3. **Estructura de la tabla** (dimensiones, índices) y **orden exacto de llenado** (filas, columnas o diagonales).
4. **Pseudocódigo de llenado + algoritmo de reconstrucción** de la solución óptima.
5. **Complejidad** temporal y espacial.

### D. Vuelta Atrás (*Backtracking*)

1. **Árbol implícito y representación:** vector solución $s[1..n]$ ($2^n$ binario vs. $n!$ permutaciones vs. $m^n$ asignaciones) + estructuras auxiliares para `Completable` en $O(1)$.
2. **Función `Completable(s, k)`** y **condición de solución** (`k == n` + comprobación de cierre si procede).
3. **Esquema recursivo** (todas las soluciones vs. primera con booleano `encontrado`) con **desmarcado explícito** tras la llamada recursiva.
4. **Cota superior** (n.º de nodos del árbol sin podas $\times$ coste de `Completable`).

### E. Ramificación y Poda (*Branch and Bound*)

1. **Estructura del nodo** (`sol`, `k`, `coste/beneficio`, `estOpt`, `estPes`, auxiliares) y **tipo de montículo** (mínimos al minimizar / máximos al maximizar).
2. **Preprocesamiento** (p. ej. ordenar por $v_i/p_i$ en Mochila o por fecha tope en Cursos).
3. **Cotas `EstimacionOpt` y `EstimacionPes`** (justificando que `estOpt` nunca es peor que el óptimo real; **¡en TSP, `cota <- infinito`!**).
4. **Regla de poda y desempate:** mantener `<=` / `>=` si la cota viene de `estPes` sin solución guardada; comprobar **`hijo.estOpt <= cota` (o `>= cota`) antes de insertar** en el montículo.
5. **Cota superior** (peor caso del espacio de estados).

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
    para cada w adyacente a v hacer
        si numOrden[w] == 0 entonces            // arista de árbol
            Articulacion(G, w, v)
            si bajo[w] >= numOrden[v] y v != raiz entonces marcar(v)
            bajo[v] <- min(bajo[v], bajo[w])
        sino si w != padre entonces             // arista de retroceso
            bajo[v] <- min(bajo[v], numOrden[w])
```

```text
// Montículo de MÁXIMOS (Fe de erratas: Hundir recibe el registro m completo!)
procedimiento Flotar(m, i)
    mientras i > 1 y m.T[i div 2] < m.T[i] hacer
        intercambiar(m.T[i div 2], m.T[i]); i <- i div 2

procedimiento Hundir(m, i)
    repetir
        hizq <- 2*i; hder <- 2*i + 1; mayor <- i
        si hizq <= m.c y m.T[hizq] > m.T[mayor] entonces mayor <- hizq
        si hder <= m.c y m.T[hder] > m.T[mayor] entonces mayor <- hder
        si mayor != i entonces intercambiar(m.T[i], m.T[mayor]); i <- mayor
        sino salir
    hasta cierto

procedimiento CreaMonticuloLineal(T[1..n], salida m)   // O(n)
    m.T <- T; m.c <- n
    para i <- n div 2 hasta 1 paso -1 hacer
        Hundir(m, i)
```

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
para i <- 0 hasta d_max hacer padre[i] <- i; libre[i] <- i
para i <- 1 hasta n hacer
    r <- Buscar(min(n, d[i]))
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
// Tabla M[0..n, 0..V]: M[0,j]=0, M[i,0]=0
para i <- 1 hasta n hacer
    para j <- 1 hasta V hacer
        si p[i] > j entonces M[i,j] <- M[i-1, j]
        sino M[i,j] <- max(M[i-1, j], v[i] + M[i-1, j - p[i]])
// Reconstrucción: j <- V; para i <- n hasta 1 paso -1:
//   si M[i,j] != M[i-1,j] entonces incluir[i] <- cierto; j <- j - p[i]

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
