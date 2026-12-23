---
title: Tema 7. Ramificación y Poda (Branch and Bound)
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
  - tema7
  - ramificacion-y-poda
---

# Tema 7. Ramificación y Poda (*Branch and Bound*)

:::note[¿De qué va este tema?]
Si *Backtracking* recorría el laberinto a ciegas en profundidad, **Ramificación y Poda (RyP)** añade una brújula: en cada cruce estima qué camino promete el mejor resultado y usa una cola de prioridad para explorar siempre la rama más prometedora, descartando de golpe todo lo que no pueda superar la mejor cota conocida.

🎧 [Podcast EP07](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/05_podcast/ep07---ramificación-y-poda-branch-and-bound) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/02_repaso_y_chuletas/preda_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/00_moc_preda)

:::

***

## 1. Planteamiento general y elementos del esquema

El esquema de **Ramificación y Poda (RyP)** (Land y Doig, 1960) resuelve **problemas de optimización** (maximizar o minimizar) sobre **grafos dirigidos implícitos** cuando no existe un algoritmo voraz válido ni una solución eficiente mediante Programación Dinámica.

:::note[Diferencias clave con Vuelta Atrás (Tema 6)]


1. **Objetivo:** *Backtracking* busca *una* o *todas* las soluciones factibles; **RyP** busca la **solución óptima**.
2. **Orden de exploración:** *Backtracking* explora en **profundidad (DFS)** según el orden de generación; RyP es una búsqueda informada que expande siempre el **nodo vivo más prometedor**, usando una **cola de prioridad implementada con un montículo** ([Tema 2. Estructuras de Datos Avanzadas](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-2-estructuras-de-datos-avanzadas)):
   * **Montículo de mínimos** para problemas de **minimización**.
   * **Montículo de máximos** para problemas de **maximización**.
3. **Doble poda:** Además de podar por **factibilidad** (como *Backtracking*), poda por **cota** (descarta ramas cuyo mejor resultado posible no supera la mejor solución o cota ya garantizada).

:::

### Conceptos fundamentales de acotación

* **Estimación optimista (`EstimacionOpt`):** El mejor valor teórico alcanzable desde ese nodo (cota **inferior** en minimización; cota **superior** en maximización). Sirve tanto para ordenar los nodos en el **montículo** como para decidir cuándo **podar**:
  * En **minimización:** se poda si `estOpt > cota` *(solo puede podarse con `>= cota` si `cota` corresponde a una `mejorSolucion` ya almacenada; si `cota` proviene de `EstimacionPes` sin haber guardado aún esa solución en `mejorSolucion`, debe permitirse `<= cota` para no perder el óptimo en caso de empate)*.
  * En **maximización:** se poda si `estOpt < cota` *(análogo: mantener `>= cota` cuando `cota` viene de `EstimacionPes`)*.
* **Estimación pesimista (`EstimacionPes`):** Cota válida de una solución alcanzable garantizada desde el nodo (siempre que la existencia de solución esté asegurada). Permite inicializar y estrechar la `cota` de poda **antes** incluso de alcanzar las hojas.
* **Cota global (`cota`):** Almacena el valor de la mejor solución completa hallada hasta el momento (o la mejor estimación pesimista válida).

```pascal
{ Esquema general de Ramificación y Poda (para MINIMIZACIÓN) }
fun RamificacionYPoda(ent nodoRaiz: TNodo, ent/sal mejorSolucion: TNodo, ent/sal cota: real)
    monticulo <- CrearMonticuloVacio()   { montículo de mínimos por estOpt }
    cota <- EstimacionPes(nodoRaiz)
    Insertar(nodoRaiz, monticulo)
    mientras no MonticuloVacio?(monticulo) y EstimacionOpt(Primero(monticulo)) <= cota hacer
        nodo <- ObtenerCima(monticulo)
        para cada hijo extensión válida de nodo hacer
            si solución(hijo) entonces
                si coste(hijo) <= cota entonces
                    cota <- coste(hijo)
                    mejorSolucion <- hijo
                fsi
            sino
                si EstimacionOpt(hijo) <= cota entonces
                    Insertar(hijo, monticulo)
                    si EstimacionPes(hijo) < cota entonces
                        cota <- EstimacionPes(hijo)
                    fsi
                fsi
            fsi
        fpara
    fmientras
ffun
```

***

## 2. Problemas resueltos del tema

### 2.1. Mochila entera (0-1) con Ramificación y Poda (Maximización)

$n$ objetos indivisibles con pesos $p_i$ y valores $v_i$, y capacidad máxima $P$.

* **Preprocesamiento imprescindible:** Ordenar los objetos en orden **decreciente de valor específico** $e_i = v_i / p_i$.
* **Estructura:** **Montículo de máximos** ordenado por `estOpt`. Cada nodo guarda `(moch[1..n], k, pesoT, valorT, estOpt)`.
* **Ramificación en el nivel `k+1`:** Dos hijos (meter el objeto `k+1` si `pesoT + pesos[k+1] <= P`, o no meterlo).
* **Estimación optimista (`EstimacionOpt`):** Cota **superior** obtenida aplicando el **algoritmo voraz de la mochila fraccionable** desde `k+1` hasta `n` (llenando `P - pesoT` y fraccionando el primer objeto que no quepa entero).
  * *Optimización clave:* Al **incluir** el objeto `k+1`, su `estOpt` es **idéntica a la del padre** (la estimación del padre ya asumía que `k+1` entraba al ser el siguiente de mayor $v_i / p_i$), por lo que no se recalcula. Al **excluirlo**, sí se recalcula.
* **Estimación pesimista (`EstimacionPes`):** Cota **inferior** añadiendo desde `k+1` hasta `n` solo los objetos que quepan **enteros** (solución factible voraz).
* **Cota superior de coste:** **$O(2^n)$** (árbol binario de profundidad $n$).

#### Mini-traza visual (Mochila 0-1)

Capacidad $P = 10$ y 3 objetos ya ordenados por $v_i/p_i$: **Obj 1** $(p=4, v=24)$, **Obj 2** $(p=5, v=25)$, **Obj 3** $(p=5, v=25)$.

1. **Raíz $N_0$** (`k=0, pesoT=0, valorT=0`):
   * `estOpt` (fraccionable) $= 24 + 25 + \frac{1}{5}\cdot 25 = 54$.
   * `estPes` (entera) $= 24 + 25 = 49$ $\implies$ **`cota = 49`**. Montículo: `[N0(54)]`.
2. **Extrae $N_0(54)$** y ramifica Obj 1:
   * **$N_1$ (Mete Obj 1):** `k=1, pesoT=4, valorT=24`, `estOpt = 54` (heredada), `estPes = 49`. Entra.
   * **$N_2$ (No mete Obj 1):** `k=1, pesoT=0, valorT=0`, `estOpt = 25 + 25 = 50`, `estPes = 50`. Como `50 >= cota`, entra; y como `estPes = 50 > 49`, **`cota` sube a `50`**.
   * Montículo: `[N1(54), N2(50)]`.
3. **Extrae cima $N_1(54)$** y ramifica Obj 2:
   * **$N_3$ (Mete Obj 2):** `k=2, pesoT=9, valorT=49`, `estOpt = 49 + 5 = 54`, `estPes = 49`. Entra.
   * **$N_4$ (No mete Obj 2):** `k=2, pesoT=4, valorT=24`, `estOpt = 24 + 25 = 49`. Como **`49 < cota (50)`**, **$N_4$ se poda**.
   * Montículo: `[N3(54), N2(50)]`.
4. **Extrae $N_3(54)$** (Obj 3 no cabe entero; hoja sin Obj 3 da `49 < 50`, descartada). Luego **extrae $N_2(50)$**, que al completarse con Obj 2 y Obj 3 alcanza la hoja óptima `[0, 1, 1]` con valor **`50`**.

***

### 2.2. Asignación de tareas: Pastelería (Minimización)

$n$ pasteleros deben preparar $n$ pedidos (1 pedido cada pastelero), con matriz de costes `C[1..n, 1..m]` donde $c_{ij}$ es el coste de que el pastelero $i$ prepare el tipo de pastel $j$, dado el vector `pedido[1..n]`.

* **¿Por qué falla el voraz?** Contraejemplo del libro: 5 pasteleros, pedidos `[1,1,3,2,1]`. El voraz asigna `12435` (coste `26`), mientras que el óptimo `13245` cuesta `20`.
* **Estructura:** **Montículo de mínimos**. Cada nodo guarda `(pasteleros[1..n], asignados[1..n], k, costeT, estOpt)`.
* **Ramificación:** Para el pedido `k+1`, genera un hijo por cada pastelero `i` tal que `no asignados[i]`.
* **Estimación optimista:** `costeT` + suma, para cada pedido pendiente `i = k+1..n`, del **coste mínimo** de cualquier pastelero para hacer `pedido[i]` (sin importar si ese pastelero ya está asignado).
* **Estimación pesimista:** `costeT` + suma, para cada pedido pendiente `i = k+1..n`, del **coste máximo** para `pedido[i]`.
  > *(Matiz técnico)*: Esta `EstimacionPes` es una **cota superior holgada válida** (garantiza ser $\ge$ que cualquier asignación factible restante, aunque el resultado de esa suma no corresponda necesariamente a una asignación factible sin repetir pasteleros).
* **Cota superior de coste:** **$O(n!)$** (en el nivel $k$ hay $n - k$ hijos).

***

### 2.3. El viajante de comercio (TSP) (Minimización)

Dado un grafo ponderado (matriz `grafo[1..n, 1..n]` con $\infty$ si no hay arista), hallar el **ciclo Hamiltoniano de coste mínimo** partiendo y regresando al vértice `1`.

:::note[Detalle crítico del TSP en RyP]
A diferencia de la mochila o la pastelería, un grafo cualquiera **puede no tener ningún ciclo Hamiltoniano**. Por ello, **NO se puede inicializar `cota` con una estimación pesimista arbitraria** antes de hallar una solución real: se inicializa **`cota <- infinito`** y solo empieza a podar cuando se encuentra la primera ruta completa válida (cuando `hijo.k = n` y `grafo[i, 1] <> infinito`).
:::

* **Estructura:** **Montículo de mínimos**. Cada nodo guarda `(ruta[1..n], asignados[1..n], k, costeT, estOpt)`. Empieza en `ruta[1] = 1`, `k = 1`, `costeT = 0`.
* **Estimación optimista:**

$$
\text{estOpt} = \text{costeT} + (n - k + 1) \cdot \text{minArista}
$$

donde `minArista` es el peso de la arista de menor coste de todo el grafo (faltan $n - k$ aristas hasta visitar las $n$ ciudades más $1$ arista de vuelta al nodo `1`).

* **Cota superior de coste:** **$O(n!)$**.

***

### 2.4. Selección de tareas: cursos de formación (Maximización)

$n$ solicitudes de cursos, cada una con beneficio $b_i$, duración $t_i$ y fecha límite $d_i$. Hay que seleccionar qué cursos impartir para **maximizar el beneficio total**, terminando cada curso $i_k$ elegido antes de su plazo ($\sum_{j=1}^k t_{i_j} \le d_{i_k}$).

* **Preprocesamiento imprescindible:** Ordenar los cursos por **fecha tope $d_i$ creciente** (como en el Lema 3.3.1, si un conjunto es admisible, es ejecutable en orden creciente de fechas límite).
* **Estructura:** **Montículo de máximos**. Cada nodo guarda `(cursos[1..n], k, beneficioT, tiempoT, estOpt)`.
* **Ramificación:** En la etapa `k+1`, se consideran dos hijos:
  1. **Impartir curso `k+1`** (si `nodo.tiempoT + tiempos[k+1] <= limites[k+1]`):

     :::note[Corrección matemática sobre `estOpt` al impartir `k+1`]
     El libro afirma que al impartir `k+1` su `estOpt` «no cambia» respecto al padre. **Matemáticamente esto no es exacto**: al impartir `k+1`, `tiempoT` **aumenta** (`tiempoT + tiempos[k+1]`), lo que puede hacer que algún curso futuro $i > k+1$ deje de caber (`tiempoT + tiempos[i] > limites[i]`), por lo que **`estOpt` puede disminuir**. Lo que hace el algoritmo del libro es **reutilizar `nodo.estOpt`** como una **cota superior válida pero más holgada** (segura, porque nunca subestima el óptimo alcanzable) para ahorrar el recálculo.
     :::
  2. **No impartir curso `k+1`:** se recalcula `estOpt` y solo se inserta/considera si `hijo.estOpt >= cota`.
* **Estimación optimista:** `beneficioT` + suma de `beneficios[i]` de todos los cursos pendientes `i = k+1..n` que individualmente quepan tras `tiempoT` (`tiempoT + tiempos[i] <= limites[i]`), **sin acumular** las duraciones de unos con otros.
* **Estimación pesimista:** Igual pero **acumulando** `tiempo <- tiempo + tiempos[i]` cada vez que se incluye un curso (lo que produce una planificación factible voraz).
* **Cota superior de coste:** **$O(2^n)$**.

***

### 2.5. Distancia de edición con costes variables (Minimización)

Transformar $X$ (long. $n$) en $Y$ (long. $m$) minimizando la suma de costes donde borrar cuesta $c_b$, insertar cuesta $c_i$ y sustituir cuesta $c_s$.

* **Estructura:** **Montículo de mínimos**. Cada nodo guarda `(cadena, long, k, transf, costeT, estOpt)` donde `k` es la posición hasta la que `cadena` ya coincide con `Y`.
* **Ramificación (`Compleciones`):**
  1. Si `cadena[k+1] = Y[k+1]`: genera **1 único hijo** sin coste adicional (nunca conviene otra operación si ya coinciden).
  2. Si no coinciden, genera hasta **3 hijos**:
     * **Borrado:** si `cadena[k+2] = Y[k+1]` (el carácter siguiente al borrado coincide con el buscado), suma $c_b$ y reduce `long - 1`.
     * **Sustitución:** reemplaza `cadena[k+1]` por `Y[k+1]`, suma $c_s$, `long` no cambia.
     * **Inserción:** si `long < m`, inserta `Y[k+1]` en `k+1`, suma $c_i$, incrementa `long + 1`.
* **Estimación optimista:** Supone que todos los caracteres restantes coinciden y solo habrá que ajustar la diferencia de longitud:
  * Si `lonX < lonY`: `costeT + c_i * (lonY - lonX)`
  * Si `lonX >= lonY`: `costeT + c_b * (lonX - lonY)`
* **Estimación pesimista:** Supone borrar todo lo que queda de `X` e insertar todo lo que falta de `Y`:
  `costeT + c_b * (lonX - k) + c_i * (lonY - k)`.
* **Cota superior de coste:** Hasta 3 hijos por nivel hasta profundidad $m \Rightarrow$ **$O(3^m)$**.

:::note[Limitaciones del algoritmo del libro (Rigor técnico)]
Aunque en exámenes tipo test debes conocer el esquema propuesto en el libro, ten muy presentes **tres defectos algorítmicos** de esta implementación concreta de `Compleciones`:

1. **No encadena $\ge 2$ borrados seguidos:** Al exigir `cadena[k+2] = Y[k+1]`, si hay dos o más caracteres seguidos sobrantes en `X` antes de coincidir con `Y[k+1]`, no permite borrarlos consecutivamente.
2. **Falla si $c_b + c_i < c_s$:** Se produce una **incoherencia fatal** entre `EstimacionPes` (que asume poder borrar e insertar todo, con coste $c_b + c_i$ por carácter) y `Compleciones` (que al no permitir borrados libres puede verse forzada a sustituir con coste $c_s$, superando la cota pesimista).
3. **Deja caracteres sobrantes si $n > m$:** Como la profundidad `k` avanza solo hasta `m`, si al llegar a `k = m` aún quedan caracteres al final de `cadena`, no se eliminan.

**Solución exacta recomendada:** Este problema se resuelve de forma exacta, limpia y sin ninguna de estas restricciones en tiempo polinomial **$O(nm)$** mediante **Programación Dinámica** ([Tema 5. Programación Dinámica](/apuntes/01_semestre/02_preda_programacion_ed_avanzadas/01_temario/tema-5-programación-dinámica)).

:::

:::note[Otros arquetipos clásicos de examen en Ramificación y Poda]
Además de los cinco problemas del libro, en los exámenes oficiales de PREDA reaparecen con frecuencia estos dos arquetipos de minimización (montículo de mínimos):

* **Empaquetado en recipientes (*Bin Packing*):** Colocar $n$ objetos indivisibles de volúmenes $V_1, \dots, V_n$ en el **mínimo número de recipientes** de capacidad $R$ ($V_i \le R$). Falla el voraz; en RyP cada objeto se intenta meter en alguno de los recipientes ya abiertos donde quepa o abrir uno nuevo (cota optimista válida: $\max\bigl(\text{abiertos},\, \lceil \sum_{i=1}^n V_i / R \rceil\bigr)$, mejorable descontando huecos inutilizables donde no cabe ningún objeto pendiente), con cota superior en el peor caso **$O(n!)$**.
* **Franqueo / Sellos:** Dados $n$ valores distintos de sellos con stock limitado (p. ej., 3 de cada valor) y un tope máximo de sellos por carta (p. ej., 5), seleccionar el **mínimo número de sellos** cuya suma iguale exactamente un importe $C$. Al ser un problema de optimización con restricciones de disponibilidad y tope donde el voraz no garantiza el óptimo, el esquema adecuado en examen es **Ramificación y Poda**.

:::

***

## 3. Resumen de cotas y montículos (Tema 7)

| Problema              | Tipo / Montículo | `EstimacionOpt`                                                          | `EstimacionPes`                                   | Cota sup. |
| :-------------------- | :--------------- | :----------------------------------------------------------------------- | :------------------------------------------------ | :-------: |
| **Mochila 0-1**       | Max / Máximos    | Mochila fraccionable voraz                                               | Mochila entera voraz                              |  $O(2^n)$ |
| **Pastelería**        | Min / Mínimos    | Mínimo coste por pedido restante                                         | Máximo coste por pedido restante *(cota holgada)* |  $O(n!)$  |
| **Viajante (TSP)**    | Min / Mínimos    | `costeT + (n-k+1)*minArista`                                             | **$\infty$** (puede no existir ciclo)             |  $O(n!)$  |
| **Cursos formación**  | Max / Máximos    | Cursos factibles sin acumular tiempo *(reutiliza del padre al impartir)* | Cursos factibles acumulando tiempo                |  $O(2^n)$ |
| **Distancia edición** | Min / Mínimos    | Diferencia longitudes ($c_i$ o $c_b$)                                    | Borrar todo resto $X$ + insertar resto $Y$        |  $O(3^m)$ |

:::note[Claves de examen para el Tema 7]


* **Regla de validez de una estimación optimista:** Debe ser **siempre** una cota válida del óptimo alcanzable desde ese nodo (nunca peor que la mejor solución real descendiente; si lo fuera, podría podar la solución óptima).
* **¿Por qué en el TSP la cota inicial es $\infty$?** Porque a diferencia de la mochila o la pastelería, un grafo cualquiera puede no contener ningún ciclo Hamiltoniano; inicializar con una cota pesimista falsa podría descartar la única solución válida o asumir solución inexistente.
* **¿Cuándo usar RyP frente a Backtracking?** Cuando es un problema de **optimización** sobre un árbol implícito y queremos guiar la búsqueda hacia el óptimo podando ramas subóptimas con cotas y un montículo.

:::
