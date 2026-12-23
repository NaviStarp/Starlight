---
title: Tema 3. Algoritmos Voraces (Greedy)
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
  - tema3
  - greedy
---

# Tema 3. Algoritmos Voraces (*Greedy*)

:::note[¿De qué va este tema?]
Imagina que estás en la caja del supermercado y quieres devolver el cambio con el mínimo número de monedas: siempre coges primero la moneda más grande que quepa. Eso es un **algoritmo voraz**: resolver problemas de optimización tomando en cada paso la decisión local más atractiva, sin arrepentirse ni mirar atrás.

🎧 [Podcast EP03](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep03---algoritmos-voraces-greedy) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/00_moc_preda)

:::

***

## 1. Planteamiento general y elementos del esquema

El esquema **voraz** se aplica a **problemas de optimización** (maximizar o minimizar una función objetivo) donde la solución se construye pieza a pieza eligiendo en cada etapa la **decisión local más prometedora e irrevocable**.

:::note[Característica definitoria]
**Nunca se deshace una decisión ya tomada.** Cuando un candidato entra en la solución permanece hasta el final; cuando se rechaza, no vuelve a considerarse. Por eso son algoritmos muy rápidos, pero **no siempre funcionan**: exigen una **demostración formal de optimalidad** (normalmente por inducción o reducción al absurdo / técnica de intercambio).
:::

### Elementos del esquema voraz

* **Conjunto de candidatos (`c`):** Elementos disponibles al inicio (aristas, vértices, tareas, objetos, monedas...).
* **Candidatos seleccionados (`sol`):** Subconjunto o secuencia elegida hasta el momento (inicialmente $\emptyset$).
* **Candidatos rechazados:** Ya evaluados y descartados definitivamente.
* **`solucion(sol)`:** Comprueba si `sol` ya es una solución completa al problema.
* **`factible(sol union {x})`:** Comprueba si el conjunto parcial sigue siendo *completable* (respeta las restricciones).
* **`seleccionar(c)`:** Escoge el candidato más prometedor entre los restantes (ligado a la función objetivo).
* **Función objetivo:** Valor o coste a maximizar o minimizar (a veces implícita en `seleccionar`).

```pascal
fun Voraz(c: conjuntoCandidatos): conjuntoCandidatos
    sol <- vacio
    mientras c <> vacio y no solucion(sol) hacer
        x <- seleccionar(c)
        c <- c \ {x}          { Nota Fe de Erratas pág. 60 }
        si factible(sol union {x}) entonces
            sol <- sol union {x}
        fsi
    fmientras
    si solucion(sol) entonces
        dev sol
    sino
        dev vacio             { O bien lanzar error / usar procedimiento si imprime 'no hay solución' }
    fsi
ffun
```

*(Nota técnica: si la función declara tipo de retorno `conjuntoCandidatos`, todas sus ramas deben devolver un valor como `vacio`; en el libro aparece `imprimir('no hay solución')` en la rama `sino`).*

### Ejemplo introductorio: Devolución de cambio (y cuándo falla el voraz)

* **Caso en que SÍ es óptimo ($O(n)$):** Monedas con valores en **potencias consecutivas** de $m > 1$: $T = \{m^0, m^1, \dots, m^{n-1}\}$ (p. ej. $\{1, 2, 4, 8\}$) y disponibilidad ilimitada.
  * **Por qué cuesta $O(n)$:** Asume las $n$ monedas **ordenadas de mayor a menor** y recorre una sola vez los $n$ tipos calculando cuántas monedas de cada tipo caben mediante división entera (`div`) y resto (`mod`) en $O(1)$ por tipo (por unicidad de la representación en base $m$).
* **Cuándo FALLA el voraz:**
  * Con monedas $\{1, 15, 25\}$ y cambio $C = 35$: el voraz toma $25 + 10 \times 1$ (**11** monedas), mientras que el óptimo es $15 + 15 + 5 \times 1$ (**7** monedas).
  * Si falta la moneda unidad (p. ej. $\{4, 10, 25\}$ y $C = 41$), el voraz puede incluso **fracasar** y no encontrar solución aunque exista.
  * Para sistemas monetarios arbitrarios hay que acudir a **Programación Dinámica** ([Tema 5. Programación Dinámica](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-5-programación-dinámica)).
* **Voraces heurísticos:** A veces se usan estrategias voraces en problemas difíciles para obtener soluciones **subóptimas** buenas en poco tiempo (en esta asignatura nos centramos en los voraces que sí garantizan el óptimo).

***

## 2. Algoritmos voraces sobre grafos

### 2.1. Árbol de Recubrimiento Mínimo (ARM / MST): Algoritmo de Prim

Imagina que tienes que tender cable de fibra óptica para conectar todas las sedes de una empresa gastando lo mínimo posible. Necesitas un árbol (sin ciclos redundantes) que toque todos los nodos con suma mínima de longitudes.

Dado un grafo **conexo, no dirigido** y valorado $G = \langle N, A \rangle$, busca un subconjunto $AR \subseteq A$ de $n - 1$ aristas que conecte todos los vértices con suma de pesos mínima.

* **Idea (Jarník 1930 / Prim 1957):** Empieza en un nodo cualquiera ($NA = \{1\}$, $AR = \emptyset$). En cada paso añade la arista $\{u, v\}$ de **menor peso** que conecte la «mancha» ya conectada ($u \in NA$) con un nodo exterior ($v \in N \setminus NA$).

```pascal
{ Versión de alto nivel }
fun Prim(G = <N, A>: grafo): conjunto de aristas
    AR <- vacio
    NA <- {un nodo cualquiera de N}
    mientras NA <> N hacer
        Buscar {u, v} de coste mínimo tal que u en NA y v en N \ NA
        AR <- AR union {{u, v}}
        NA <- NA union {v}
    fmientras
    dev AR
ffun
```

* **Implementación detallada ($O(n^2)$):** Usa dos vectores para $i \in \{2..n\}$:
  * `nodoMinimo[i]`: nodo de $NA$ más cercano a $i$.
  * `costeMinimo[i]`: peso de esa arista (el libro usa `-1` como marca cuando $i$ ya ha entrado en $NA$).
  * En cada una de las $n - 1$ iteraciones: busca el `j` con mínimo `costeMinimo[j] >= 0`, añade `(nodoMinimo[nodo], nodo)` a `AR`, marca `costeMinimo[nodo] <- -1`, y actualiza `costeMinimo[j]` / `nodoMinimo[j]` si `Distancia(j, nodo) < costeMinimo[j]`.

:::note[Prim y Kruskal con pesos negativos (¡Muy importante para test!)]
Desde el punto de vista teórico, **tanto Prim como Kruskal funcionan perfectamente con pesos negativos**, porque el Lema 3.2.1 solo compara pesos entre sí. **Únicamente** la implementación concreta de Prim del libro que utiliza `-1` como centinela en `costeMinimo[]` asume pesos $\ge 0$ (basta sustituir ese `-1` por un vector booleano `enNA[]` para admitir pesos negativos).
:::

* **Demostración de optimalidad (Lema 3.2.1 — Conjunto prometedor):**
  * Un conjunto de aristas $AR$ es *prometedor* si puede extenderse a un ARM.
  * **Lema:** Si **$\emptyset \subsetneq NA \subsetneq N$** ($NA$ es un subconjunto propio **no vacío** de $N$), $AR$ es prometedor sin aristas salientes de $NA$, y $(u, v)$ es la arista de menor peso que sale de $NA$, entonces $AR \cup \{(u, v)\}$ también es prometedor.
  * *Prueba:* Si $(u, v) \notin ARM$, añadirla forma un ciclo que obligatoriamente contiene otra arista $(x, y)$ que sale de $NA$, con peso $\ge$ al de $(u, v)$; al sustituir $(x, y)$ por $(u, v)$ se obtiene otro $ARM'$ de coste $\le$ que aún contiene a $AR$.
  * Por inducción desde $\emptyset$, al terminar $AR$ es óptimo.
* **Coste temporal:**
  * Con matriz de adyacencia (o vectores): **$O(n^2)$** (ideal para **grafos densos**).
  * Con listas de adyacencia + montículo de mínimos: **$O(a \log n)$** (peor si el grafo es denso porque sube a $O(n^2 \log n)$).

***

### 2.2. Árbol de Recubrimiento Mínimo: Algoritmo de Kruskal

Mientras Prim hace crecer un único árbol desde una semilla, **Kruskal** ordena todos los cables del país del más barato al más caro y los va conectando sin formar bucles hasta unir todo el mapa.

* **Idea (Kruskal 1956):** Ordena todas las aristas de $A$ por peso creciente. Parte de $n$ componentes conexas individuales $\{1\}, \{2\}, \dots, \{n\}$. En cada paso toma la arista más barata $\{u, v\}$ restante: si $u$ y $v$ están en **componentes conexas distintas**, añade $\{u, v\}$ a $AR$ y **fusiona** sus componentes; si están en la misma, la **rechaza** (formaría un ciclo). Termina cuando $|AR| = n - 1$ (o se agota $A$).

```pascal
fun Kruskal(G = <N, A>: grafo): conjunto de aristas
    Ordenar(A)   { pesos crecientes }
    AR <- vacio
    Iniciar n conjuntos disjuntos (uno por nodo)
    mientras |AR| < n - 1 y A <> vacio hacer
        seleccionar {u, v} mínima de A
        A <- A \ {{u, v}}
        comU <- buscarComponenteConexa(u)
        comV <- buscarComponenteConexa(v)
        si comU <> comV entonces
            fusionar(comU, comV)
            AR <- AR union {{u, v}}
        fsi
    fmientras
    dev AR
ffun
```

* **Optimalidad:** Por inducción usando el mismo **Lema 3.2.1** (la arista elegida es la más barata que sale de la componente conexa $C_i$ de $u$, pues todas las estrictamente menores ya fueron evaluadas).
* **Coste temporal:** Dominado por la ordenación de las $a$ aristas: **$O(a \log a) \equiv O(a \log n)$**, asumiendo un **grafo conexo** (de modo que $n - 1 \le a \le n(n-1)/2$ y la inicialización $O(n)$ no domina) y una estructura **Union-Find eficiente** (con unión por rango y compresión de caminos).
  * *(Observación del libro, pág. 73)*: Utilizar un **montículo** para almacenar las aristas pendientes **no mejora el análisis del caso peor** ($O(a \log n)$), pero resulta ventajoso en la práctica si el ARM se completa pronto quedando muchas aristas sin examinar (ahorra el trabajo de ordenarlas todas).
* **Comparativa Prim vs. Kruskal:**
  * **Grafo denso ($a \approx n^2$):** Preferible **Prim** con matriz ($O(n^2)$).
  * **Grafo disperso ($a \approx n$):** Preferible **Kruskal** ($O(a \log n)$) o Prim con montículo.

:::note[El ARM NO conserva caminos mínimos desde un origen]
Un Árbol de Recubrimiento Mínimo minimiza la **suma total de aristas** del árbol, pero el camino entre un origen y un vértice $v$ dentro del ARM puede ser estrictamente más largo que el camino mínimo en el grafo original: siempre se cumple $\text{CAM\_MIN}(\text{ARM}, v) \ge \text{CAM\_MIN}(G, v)$ *(para caminos mínimos desde un origen se usa **Dijkstra**)*.
:::

***

### 2.3. Camino de coste mínimo desde un origen: Algoritmo de Dijkstra

Dado un grafo **dirigido** $G = \langle N, A \rangle$ con pesos **no negativos** ($\ge 0$) y un origen (p. ej., nodo $1$), calcula la distancia mínima desde el origen hasta todos los demás nodos (o hasta un destino concreto si se detiene al extraerlo).

:::note[Requisito imprescindible de Dijkstra]
Todos los pesos de las aristas deben ser **$\ge 0$**. Si existen aristas de peso negativo, Dijkstra **no garantiza el óptimo** (porque da por cerrada la distancia de un nodo asumiendo que ningún rodeo posterior puede reducirla).
:::

* **Conceptos clave:**
  * $S$: nodos cuya distancia mínima desde el origen ya es definitiva (inicialmente $\{1\}$).
  * $C = N \setminus S$: nodos pendientes (inicialmente $\{2..n\}$).
  * **Camino especial:** Camino desde el origen cuyos nodos intermedios pertenecen todos a $S$.
  * `especial[i]`: longitud del camino especial más corto conocido hasta $i$.
  * `predecesor[i]` (opcional): nodo anterior a $i$ para reconstruir la ruta.

```pascal
fun Dijkstra(G = <N, A>: grafo): VectorNat, VectorNat
    especial[1] <- 0
    predecesor[1] <- 1      { o 0 como marca de origen }
    C <- {2, 3, ..., n}
    para i <- 2 hasta n hacer
        especial[i] <- Distancia(1, i)
        predecesor[i] <- 1
    fpara
    mientras |C| > 1 hacer
        v <- nodo en C que minimiza especial[v]
        C <- C \ {v}        { Nota Fe de Erratas pág. 74 }
        para cada w en C hacer
            si especial[w] > especial[v] + Distancia(v, w) entonces
                especial[w] <- especial[v] + Distancia(v, w)
                predecesor[w] <- v
            fsi
        fpara
    fmientras
    dev especial[], predecesor[]
ffun
```

:::note[Validez de `predecesor[i]`]
Aunque el bucle inicial asigna `predecesor[i] <- 1`, **`predecesor[i]` solo es válido si el nodo $i$ es alcanzable** desde el origen (es decir, si al terminar se cumple `especial[i] < infinito`). Antes de reconstruir cualquier ruta hay que comprobar esa condición.
:::

* **Demostración de optimalidad:** Por inducción manteniendo dos invariantes antes de añadir $v$ a $S$: (1) para todo $i \in S$, `especial[i]` es la distancia mínima real; (2) para todo $i \notin S$, `especial[i]` es el camino especial más corto. Al elegir el mínimo $v \in C$, cualquier desvío por otro $x \in C$ tendría coste $\ge \text{especial}[x] \ge \text{especial}[v]$ (al no existir pesos negativos).
* **Coste temporal:**
  * Con matriz/vectores: **$O(n^2)$**.
  * Con listas de adyacencia + **montículo de mínimos** (extrayendo $n - 2$ veces la cima y haciendo hasta $a$ operaciones `flotar`): **$O((n + a) \log n)$** (en conexos dispersos $O(a \log n)$; en densos $O(n^2 \log n)$, peor que $O(n^2)$).

***

## 3. Algoritmos voraces para planificación

### 3.1. Minimización del tiempo en el sistema (1 servidor y $a$ servidores)

Piensa en la cola del banco: si la persona de delante tarda 30 minutos y detrás hay cuatro personas de 1 minuto, esas cuatro personas acumularán 30 minutos de espera cada una. Atender primero a los más rápidos reduce drásticamente el tiempo medio de estancia.

* **Problema (1 servidor):** Atender $n$ clientes con tiempos de servicio $t_1, \dots, t_n$ minimizando el tiempo total de estancia en el sistema $T(S) = \sum_{k=1}^n (n - k + 1) e_k$.
* **Estrategia voraz:** Atender en **orden no decreciente de tiempos de servicio** ($t_1 \le t_2 \le \dots \le t_n$).
* **Demostración (técnica de intercambio):** Si existen $a < b$ con $e_a > e_b$, intercambiarlos produce $T(S) - T(S') = (b - a)(e_a - e_b) > 0$, reduciendo el tiempo total.
* **Coste:** **$O(n \log n)$** (dominado por la ordenación).
* **Generalización a $a$ servidores iguales:** Se ordenan los clientes de menor a mayor $t_i$ y se reparten cíclicamente (siempre al servidor menos cargado): el servidor $j$ ($1 \le j \le a$) atiende los clientes $j, j+a, j+2a, \dots$ (equilibrando la carga entre $\lfloor n/a \rfloor$ y $\lfloor n/a \rfloor + 1$ tareas).
* *(Aplicación directa del libro — Sección 3.9)*: **Asistencia a incidencias** con 1 o $E$ expertos.

### 3.2. Planificación con plazos (1 máquina, duración unitaria)

* **Problema:** $n$ trabajos de **1 unidad de tiempo** cada uno, con plazo límite $f_i > 0$ y beneficio $b_i > 0$. Se cobra $b_i$ si se ejecuta en o antes de $f_i$. Objetivo: maximizar $\sum_{i \in S} b_i$.
* **Estrategia voraz:** Ordenar las tareas en **orden decreciente de beneficios** ($b_1 \ge b_2 \ge \dots \ge b_n$) e incorporar la tarea $i$ si $S \cup \{i\}$ sigue siendo factible.
* **Lema 3.3.1 (Factibilidad):** Un conjunto $S$ es factible **si y solo si** la secuencia obtenida ordenando sus tareas en **orden no decreciente de plazos ($f_i$)** es factible.
* **Implementaciones:**
  1. **Versión detallada (`PlanificacionPlazosDetallado`):** Inserta ordenadamente por $f_i$ en `S[1..k]` desplazando elementos si hay hueco. Coste: **$O(n^2)$** en el caso peor.
  2. **Versión mejorada (`PlanificacionPlazosMejorado`):** Coloca cada tarea aceptada en el **mayor (último) instante libre $\le \min(n, f_i)$** usando conjuntos disjuntos (`libre[k]` = **mayor (último) hueco libre $\le k$**; el valor `0` indica que no hay hueco y la tarea se rechaza) con operaciones `buscar` y `fusionar`. Coste: **$O(n \log n)$** (dominado por ordenar por beneficios).

***

## 4. Otros problemas clásicos voraces del temario

### 4.1. Almacenamiento óptimo en soporte secuencial (1 cinta y $m$ cintas)

* **1 cinta:** $n$ programas con longitudes $l_i$ e igual frecuencia de acceso. El tiempo total de acceso acumulado es $D(I) = \sum_{k=1}^n (n - k + 1) l_{i_k}$.
  * **Estrategia óptima:** Almacenar en **orden no decreciente de longitudes** ($l_1 \le l_2 \le \dots \le l_n$). Coste: **$O(n \log n)$**.
* **$m$ cintas ($S_0, S_1, \dots, S_{m-1}$):** Ordenar por $l_i$ creciente y asignar el programa $i$-ésimo a la cinta $S_{i \bmod m}$ (reparto cíclico en la cinta con menor longitud acumulada).

### 4.2. Mochila con objetos fraccionables

* **Problema:** Capacidad máxima $M$, $n$ objetos con peso $p_i > 0$ y valor $v_i > 0$, pudiendo tomar una fracción $0 \le x_i \le 1$. Maximizar $\sum x_i v_i$ sujeto a $\sum x_i p_i \le M$.
* **Comparación de criterios:**
  * Maximizar solo $v_i$ o minimizar solo $p_i$ **NO** garantizan el óptimo.
  * **Criterio óptimo (Teorema 3.5.1):** Seleccionar en **orden no creciente del valor específico $v_i / p_i$**. Se coge entero si cabe, o la fracción $(M - \text{peso})/p_i$ del último objeto hasta agotar $M$.
* **Coste:** **$O(n \log n)$** (por ordenar según $v_i / p_i$; el bucle de llenado es $O(n)$).
* *(Ojo examen)*: Si los objetos son **indivisibles (mochila 0-1)**, el voraz **NO es válido** (requiere Programación Dinámica o Ramificación y Poda).

### 4.3. Mantenimiento de la conectividad (Sección 3.6)

* Red de 8 nodos todos conectados entre sí con coste $c(i, j) = (i \times j) \bmod 6$. Al ser un **grafo denso**, se representa con **matriz de adyacencia** y se aplica **Prim** para hallar el ARM.

### 4.4. Mensajería urgente / Camionero con prisa (Sección 3.7)

* Un vehículo con autonomía $n$ km recorre una única ruta con gasolineras $0..G-1$ separadas por `DG[1..G-1]`. Hay que **minimizar el número de paradas** para repostar.
* **Estrategia voraz:** Avanzar en cada etapa hasta la **gasolinera más lejana alcanzable** sin agotar los $n$ km (recorrer el máximo posible antes de parar).
* **Optimalidad:** Por intercambio/inducción ($x_k \ge y_k$ para toda parada $k$-ésima frente a cualquier otra planificación $Y$).
* **Coste:** **$O(G)$** (lineal en el número de gasolineras).

### 4.5. Robot desplazándose en un circuito (Sección 3.8)

* Matriz con casillas de coste energético, obstáculos `O`, origen `R` y salida `S`.
* **Modelado:** Grafo **dirigido** ponderado donde cada arista entrante a la casilla $(i, j)$ cuesta el valor energético de esa casilla ($0$ para `R` y `S`; $\infty$ para obstáculos `O`).
* **Solución:** **Dijkstra** desde `R` deteniéndose cuando se extrae `S` de $C$ (con listas de adyacencia + montículo de mínimos por ser grafo disperso, o matriz si es pequeño).

***

## 5. Resumen de complejidades y claves de examen (Tema 3)

| Problema / Algoritmo                              | Criterio Voraz (Selección)                             | Coste Temporal                                      |
| :------------------------------------------------ | :----------------------------------------------------- | :-------------------------------------------------- |
| **Cambio de monedas** ($T=\{m^0,\dots,m^{n-1}\}$) | Moneda de mayor valor posible (ordenadas, `div`/`mod`) | $O(n)$                                              |
| **Prim** (ARM)                                    | Arista mínima que une $NA$ con $N \setminus NA$        | $O(n^2)$ matriz / $O(a \log n)$ listas+montículo    |
| **Kruskal** (ARM)                                 | Arista mínima que no forme ciclo                       | $O(a \log n)$ *(conexo + Union-Find)*               |
| **Dijkstra** (Camino mínimo, pesos $\ge 0$)       | Nodo $v \in C$ con menor `especial[v]`                 | $O(n^2)$ matriz / $O((n+a)\log n)$ listas+montículo |
| **Tiempo en sistema / Soporte secuencial**        | Menor tiempo $t_i$ o longitud $l_i$                    | $O(n \log n)$                                       |
| **Planificación con plazos**                      | Mayor beneficio $b_i$ manteniendo factibilidad         | $O(n^2)$ básico / $O(n \log n)$ conjuntos disjuntos |
| **Mochila fraccionable**                          | Mayor cociente $v_i / p_i$                             | $O(n \log n)$                                       |
| **Mensajería urgente**                            | Gasolinera más lejana dentro de $n$ km                 | $O(G)$                                              |

:::note[Trampas típicas de test en el Tema 3]


1. **¿Sirve el voraz para la mochila 0-1 (objetos enteros)?** **NO**, solo para la mochila fraccionable.
2. **¿Funcionan Prim, Kruskal y Dijkstra con aristas de peso negativo?** **Prim y Kruskal SÍ** funcionan con pesos negativos (solo la implementación con centinela `-1` del libro asume pesos $\ge 0$); **Dijkstra NO** garantiza el óptimo si hay pesos negativos.
3. **¿Es único el ARM de un grafo? ¿Conserva caminos mínimos?** **NO** es único si hay pesos iguales (o $0$), y **NO conserva caminos mínimos** desde un origen ($\text{CAM\_MIN}(\text{ARM}, v) \ge \text{CAM\_MIN}(G, v)$).
4. **¿Cuándo usar Prim y cuándo Kruskal?** Prim ($O(n^2)$) en grafos **densos**; Kruskal ($O(a \log n)$) en grafos **dispersos**.
5. **En Planificación con plazos:** Ordenar por beneficio **decreciente**, comprobar factibilidad ordenando por fecha tope **creciente** (Lema 3.3.1), o ubicando cada tarea en el **mayor (último) hueco libre $\le \min(n, f_i)$**.

:::
