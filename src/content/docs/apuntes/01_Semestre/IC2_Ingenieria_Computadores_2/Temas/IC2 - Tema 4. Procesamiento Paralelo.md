---
title: IC2 - Tema 4. Procesamiento Paralelo
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - ic2
  - tema4
  - redes-interconexion
  - omega
  - baseline
  - butterfly
  - hipercubo
  - coherencia-cache
---

# Tema 4. Procesamiento Paralelo

:::note[Peso en el Examen (Guía de Estudio y Análisis 2022–2026)]
**Problema 3 de TODOS los exámenes (100 % de las convocatorias, 3 puntos):**

* **Redes estáticas (`2022_Septiembre`, `2023_Septiembre`, `2024_Septiembre`, `2025_Junio`, `2025_Junio-2`, `2026_Junio`, `2026_Septiembre`):** Identificar y dibujar topologías a partir de parámetros (coste, diámetro, conectividad de arco, ancho de bisección), clasificación de topologías e **hipercubos** (numeración binaria, encaminamiento LSB $\to$ MSB, parámetros).
* **Redes dinámicas multietapa (`2022_Junio`, `2022_Junio-2`, `2023_Junio`, `2023_Junio-2`, `2024_Junio`, `2024_Junio-2`, `2025_Septiembre`):** Completar conexiones de **Omega**, **Baseline** y **Butterfly** ($8\times 8$), algoritmos de permutación (*barajamiento perfecto / inverso*), conmutación paso a paso de mensajes, cálculo de conmutadores ($p=64$) y tabla comparativa **Omega vs. Crossbar**.
* **Teoría (`2025_Septiembre`):** Paradigma **Maestro/Esclavo** (ventajas y desventajas) y tipos de redes estáticas.

:::

***

## 1. Clasificación de Plataformas de Computación Paralela

Las plataformas paralelas (multiprocesadores y multicomputadores; definición clásica de **Enslow, 1977**: $\ge 2$ procesadores, memoria común compartida, E/S y dispositivos compartidos bajo un único SO) se clasifican según dos criterios:

### 1.1 Organización Lógica (Visión del Programador)

#### A. Según la estructura de control

1. **Paradigma Maestro/Esclavo (4.3.1.1):**
   * Un procesador **maestro** divide el problema, reparte las tareas entre los **esclavos** y recoge/ordena los resultados parciales. La comunicación suele ser únicamente **maestro $\leftrightarrow$ esclavos**.
   * **Balanceo estático** (reparto inicial fijo) vs. **balanceo dinámico** (útil si n.º tareas $>$ n.º procesadores o tiempo desconocido; se adapta a cambios y tolera mejor fallos).
   * **Ventajas:** diseño conceptual sencillo, control centralizado de tareas y fácil gestión de balanceo dinámico y tolerancia a fallos de esclavos.
   * **Desventaja principal:** el maestro es un **cuello de botella** al escalar el número de procesadores $M$ (solución: jerarquía con múltiples maestros).
2. **Paradigma SPMD (*Single Program Multiple Data*, 4.3.1.2):**
   * Todos los procesadores ejecutan básicamente el **mismo programa** sobre distintas particiones de datos (*paralelismo geométrico / estructural / de datos*).
   * Las comunicaciones se producen **directamente entre esclavos** (patrón geométrico regular, sincronización global periódica).
   * **Inconveniente:** muy sensible al fallo de un único procesador (detiene a todos en la sincronización global).

#### B. Según el modelo de comunicación

* **Espacio de direcciones único y compartido:** todos ven la misma memoria global. Métricas de red: **latencia de red** y **ancho de banda**. Limitado por **contención** en el medio compartido (**saturación**: añadir componentes no mejora el rendimiento).
* **Paso de mensajes (4.3.2.2):** comunicación explícita mediante envío/recepción de mensajes (PVM, MPI). Elementos: *emisor*, *receptor*, *canal*, *mensaje*. Operaciones básicas: **Envío**, **Recepción**, **Identificación** y **Número de participantes**.
  * *Asimetría:* emular paso de mensajes sobre memoria compartida es sencillo; emular memoria compartida sobre paso de mensajes es muy costoso.

### 1.2 Organización Física (Arquitectura Hardware)

| Sistema                                      | Organización                                         | Características y Escalamiento                                                                                                                             |
| :------------------------------------------- | :--------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **UMA** (*Uniform Memory Access*)            | **Memoria compartida** (bus común + cachés locales)  | Tiempo de acceso idéntico a cualquier palabra desde cualquier CPU. Requiere coherencia caché. Escala mal: **16–32 procesadores** máx.                      |
| **NUMA / DSM** (*Non-Uniform Memory Access*) | Memoria distribuida físicamente en un espacio global | Cada nodo tiene memoria local (código/datos privados). Acceso local mucho más rápido que remoto. NUMA estándar no exige coherencia HW.                     |
| **ccNUMA** (*Cache-Coherent NUMA*)           | NUMA con **coherencia hardware**                     | Existe una **única copia maestra** de cada variable en memoria principal. Coherencia mediante *snoopy* o *directorios*.                                    |
| **COMA** (*Cache-Only Memory Access*)        | Nodos **sin memoria principal local, solo caché**    | La memoria local actúa como caché del resto del sistema; migra/replica datos automáticamente. Coherencia muy compleja al **no existir copia fija segura**. |
| **Multicomputadores** (Memoria distribuida)  | **MIMD + Paso de mensajes**                          | Memoria privada por nodo. Se dividen en **MPPs** (máquina única integrada) y **Clústeres** (nodos independientes conectados por LAN).                      |

***

## 2. Redes de Interconexión Estáticas (Redes Directas)

En las **redes estáticas** la topología de enlaces punto a punto queda **fija en la construcción** de la máquina.

### 2.1 Clasificación de Topologías Estáticas (Libro 4.4.1.1 — ¡Pregunta exacta de examen!)

:::note[Clasificación oficial del libro (¡Ojo con `2026_Junio`!)]
El libro clasifica las redes estáticas en **4 grupos** e incluye la **estrella**, el **árbol binario**, la **totalmente conectada**, la **malla**, la **red sistólica**, el **anillo cordal** y el **toro** dentro de **Bidimensionales**, ¡mientras que el **anillo simple** y el **array lineal** son **Unidimensionales**! (En `2026_Junio` P3.1: *"¿Cuál no pertenece a una red bidimensional? a) Malla, b) Anillo, c) Red sistólica, d) Estrella"* $\Rightarrow$ **b) Anillo**, porque es unidimensional).
:::

1. **Unidimensionales:**
   * **Array lineal:** nodos en fila conectados a sus 2 vecinos inmediatos (permite varias comunicaciones disjuntas a la vez, a diferencia del bus).
   * **Anillo:** array lineal cerrado conectando los extremos.
2. **Bidimensionales:**
   * **Anillo cordal:** anillo con enlaces extras (*cuerdas*) por nodo.
   * **Malla (*Mesh*) bidimensional (abierta):** rejilla $\sqrt{p}\times\sqrt{p}$ (nodos interiores conectados a 4 vecinos).
   * **Red sistólica / Array sistólico:** malla bidimensional a la que se añade **una conexión diagonal** en cada celda cuadrada.
   * **Malla bidimensional cerrada o Toro:** malla con conexiones envolventes entre bordes opuestos.
   * **Red completamente conectada:** todo nodo conecta con todos los demás (diámetro 1, sin bloqueo; equivalente estático del *crossbar*).
   * **Red en estrella:** nodo central conectado punto a punto con los demás (**desventaja:** cuello de botella en el nodo central y tolerancia a fallos nula si cae el centro).
   * **Árbol binario:** único camino entre cualquier par de nodos; sufre **cuello de botella en la raíz** (mitigado por el **Árbol grueso / _Fat Tree_**, que aumenta la capacidad de enlaces al acercarse a la raíz). Variantes: todos los nodos son procesadores, o solo las hojas son procesadores y los internos son conmutadores.
3. **Tridimensionales:** **Malla tridimensional** (abierta o cerrada).
4. **Hipercubos y $k$-aria $d$-cubo:**
   * **Hipercubo de dimensión $d$:** tiene **$p = 2^d$ procesadores** (2 por dimensión). Dos nodos están conectados **si y solo si sus etiquetas binarias de $d$ bits difieren en exactamente 1 bit**. Cada nodo tiene grado $d$. Fijar $k$ bits divide el hipercubo en $2^k$ subcubos de dimensión $d-k$ ($2^{d-k}$ nodos).
   * **$k$-aria $d$-cubo:** $d$ = dimensión, $k$ = radio (nodos por dimensión), $p = k^d$. *(El hipercubo es un $d$-cubo 2-ario; el anillo es un $1$-cubo $p$-ario).*

### 2.2 Parámetros de Caracterización y Tabla 4.1 (p. 319)

* **Diámetro ($D$):** máxima distancia (mínimo n.º de enlaces) entre cualquier par de procesadores.
* **Conectividad de arco ($C_a$):** mínimo número de enlaces que hay que eliminar para partir la red en dos redes disjuntas (mide multiplicidad de caminos y tolerancia a fallos/contención).
* **Ancho de bisección ($B$):** mínimo número de enlaces a eliminar para dividir la red en **dos mitades iguales** (mismo n.º de procesadores). *(Ancho de banda de bisección = $B \times \text{ancho de banda del canal}$).*
* **Coste ($C$):** número total de enlaces de comunicación de la red.

| Topología ($p$ nodos)                   |                      Diámetro                     | Conectividad de arco |               Ancho de bisección              |  Coste (N.º de enlaces) |
| :-------------------------------------- | :-----------------------------------------------: | :------------------: | :-------------------------------------------: | :---------------------: |
| **Completamente conectada**             |                        $1$                        |        $p - 1$       |                $\dfrac{p^2}{4}$               |  $\dfrac{p(p - 1)}{2}$  |
| **Estrella**                            |                        $2$                        |          $1$         |                      $1$                      |         $p - 1$         |
| **Árbol binario** *(completo)*          |            $2 \log_2 \dfrac{p + 1}{2}$            |          $1$         |                      $1$                      |         $p - 1$         |
| **Array lineal**                        |                      $p - 1$                      |          $1$         |                      $1$                      |         $p - 1$         |
| **Anillo**                              |     $\left\lfloor \dfrac{p}{2} \right\rfloor$     |          $2$         |                      $2$                      |           $p$           |
| **Mesh bidimensional**                  |                 $2(\sqrt{p} - 1)$                 |          $2$         |                   $\sqrt{p}$                  |    $2(p - \sqrt{p})$    |
| **Mesh bidimensional cerrado (Toro)**   | $2\left\lfloor \dfrac{\sqrt{p}}{2} \right\rfloor$ |          $4$         |                  $2\sqrt{p}$                  |           $2p$          |
| **Hipercubo** ($p = 2^d$)               |                   $\log_2 p = d$                  |    $\log_2 p = d$    |                 $\dfrac{p}{2}$                | $\dfrac{p \log_2 p}{2}$ |
| **$k$-aria $d$-cubo cerrada** ($p=k^d$) |     $d\left\lfloor \dfrac{k}{2} \right\rfloor$    |         $2d$         | $2k^{d-1} = \dfrac{2p}{k}$ *(para $k \ge 3$)* |           $dp$          |

:::note[Encaminamiento mínimo en Hipercubo (Método oficial del libro, p. 318)]
Para ir del nodo origen $A$ al destino $B$:

1. Calcula la **XOR bit a bit**: $R = A \oplus B$. La **distancia de Hamming** (n.º de `1`s en $R$) es la longitud del camino mínimo.
2. Comienza por el **bit menos significativo (LSB)** (o por el orden que indique el enunciado) y recorre los bits donde $R_i = 1$: en cada paso invierte ese bit de la dirección actual para obtener el siguiente nodo del camino.

* *Ejemplo (`2024_Septiembre`):* $A = 0101 \to B = 1100$. $R = 0101 \oplus 1100 = 1001$ (distancia 2). Empezando por LSB: $0101 \xrightarrow{\text{bit 0}} 0100 \xrightarrow{\text{bit 3}} 1100$.
* *Ejemplo (`2026_Septiembre`):* $A = 001 \to B = 110$. $R = 001 \oplus 110 = 111$ (distancia 3). Empezando por LSB: $001 \to 000 \to 010 \to 110$.

:::

***

## 3. Redes de Interconexión Dinámicas

Las redes dinámicas (indirectas) reconfiguran sus enlaces mediante **conmutadores** en tiempo de ejecución:

1. **Bus:** medio único compartido (arbitraje: prioridad fija, FIFO, Round Robin, LRU). Barato, pero **satura bruscamente** (no escala en rendimiento).
2. **Crossbar (Matricial):** matriz de $p \times q$ conmutadores ($q \ge p$). **No bloqueante** y latencia constante, pero **coste cuadrático $O(p^2)$** (ej. $16\times 16 \to 256$, $64\times 64 \to 4096$), luego no escala en coste.
3. **Redes Multietapa (MINs):** $g$ etapas de conmutadores ($G_i$) y $g+1$ etapas de conexiones estáticas ($C_i$). Usan conmutadores binarios $2\times 2$ con **4 modos**: *directo*, *cruzado*, *difusión superior* y *difusión inferior* (prohibido unir 2 entradas a 1 salida: colisión). Compromiso intermedio: coste $O(p \log_2 p)$, rendimiento casi lineal sin saturación brusca, pero **son redes bloqueantes** (un camino puede impedir otro simultáneo).

### 3.1 Las Tres Redes Multietapa del Examen ($p$ entradas = $2^m$ procesadores)

| Red                        | N.º Etapas / Conmutadores                                                                  | Patrón de conexión entre etapas ($C_i$)                                                                                                                                                                                                                                                                          | Regla de encaminamiento (de $A$ a $B$)                                                                                                                                                                                                                                                                                                                                                                                                              |
| :------------------------- | :----------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Omega**                  | $\log_2 p$ etapas, $p/2$ conm./etapa $\Rightarrow$ **$\dfrac{p}{2}\log_2 p$** conmutadores | **Barajamiento perfecto (*Perfect Shuffle*)** en todas las etapas ($C_0 \dots C_{m-1}$): rotación de bits a la **izquierda** $\sigma(x_{m-1}\dots x_0) = x_{m-2}\dots x_0 x_{m-1}$ *(la última $C_m$ es directa)*                                                                                                | **Por etiqueta destino (`B`, de MSB a LSB):** en cada etapa $k$, el bit correspondiente de $B$ decide salida: **`0` = superior**, **`1` = inferior**.                                                                                                                                                                                                                                                                                               |
| **Baseline**               | $\log_2 p$ etapas $\Rightarrow$ **$\dfrac{p}{2}\log_2 p$** conmutadores                    | **Construcción recursiva por bloques:** $C_0$ es directa. En $C_1$, el bloque $n\times n$ envía salidas superiores al sub-bloque sup. ($n/2$) e inferiores al inf. (**barajamiento perfecto inverso** = rotación a la **derecha**). En $C_2$, se aplica lo mismo dentro de cada sub-bloque de tamaño $n/2$, etc. | **Análogo a Omega (de MSB a LSB de `B`):** **`0` = salida superior**, **`1` = salida inferior**.                                                                                                                                                                                                                                                                                                                                                    |
| **Butterfly** *(Mariposa)* | $\log_2 p$ etapas $\Rightarrow$ **$\dfrac{p}{2}\log_2 p$** conmutadores                    | $C_0$ es directa. En la etapa $i$ ($i=0,1,\dots$), las dos salidas del conmutador $j$ (`[i, j]`) van a **`[i+1, j]`** y **$[i+1,\; j \oplus 2^i]$** (es decir, en $G_0 \to G_1$ cruzan parejas `0-1, 2-3`; en $G_1 \to G_2$ cruzan `0-2, 1-3`).                                                                  | **Por XOR entre conmutadores:** sea $A_{\text{conm}}$ el conmutador origen y $B_{\text{conm}}$ el destino (los $m-1$ MSB de los nodos). Calcula **$R = A_{\text{conm}} \oplus B_{\text{conm}}$**. En etapa $i$ (empezando por **LSB** $R_0$): $R_i = 0$ toma el **enlace recto** hacia $[i+1, j]$ y $R_i = 1$ toma el **enlace cruzado** hacia $[i+1, j \oplus 2^i]$ *(y en la última etapa de salida, el LSB de `B` selecciona salida sup./inf.)*. |

### 3.2 Tabla Comparativa Omega vs. Crossbar (`2025_Septiembre` P3c)

| Característica           | Red Omega                                                                            | Red Crossbar                                                                          |
| :----------------------- | :----------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| **Tipo de conmutadores** | Conmutadores binarios $2 \times 2$ (orden 2, 4 modos)                                | Puntos de cruce / conmutadores sencillos en matriz $p \times q$                       |
| **Encaminamiento**       | Distribuido por etapas mediante etiqueta destino (MSB $\to$ LSB: `0` sup., `1` inf.) | Directo en un único cruce $(i, j)$ según fila origen y columna destino                |
| **Bloqueante**           | **Sí** (ciertas permutaciones bloquean otras conexiones)                             | **No** (no bloqueante, siempre hay camino si destino libre)                           |
| **Escalabilidad**        | **Buena en coste**: $O(p \log_2 p)$ conmutadores; latencia $O(\log_2 p)$             | **Mala en coste**: $O(p^2)$ conmutadores; excelente en rendimiento/latencia constante |

***

## 4. Coherencia de Caché (4.4.2)

* **Definición:** Toda lectura a una dirección devuelve el valor escrito por la última escritura sobre esa dirección, independientemente del procesador.
* **3 causas de incoherencia:** (1) modificación de datos compartidos (tanto en *escritura directa/write-through* como *post-escritura/write-back*); (2) migración de procesos con datos sucios en caché antigua; (3) operaciones de **E/S por DMA** desincronizadas con las cachés.
* **Dos estrategias:** **Invalidar** (*write-invalidate*, mayoritaria: invalida copias remotas, produce fallo en la siguiente lectura remota) vs. **Actualizar** (*write-update*: difunde el nuevo valor a todas las copias, mayor tráfico en red).
* **Estados genéricos del protocolo por invalidación (Fig. 4.28):** **Inválido**, **Compartido** (solo lectura, copia válida) y **Sucio** (exclusivo modificado).
* **Dos mecanismos hardware:**
  1. **Vigilancia de bus (*Snoopy*):** en redes de difusión (bus/anillo), cada controlador espía las direcciones del bus mediante sus etiquetas de caché. Limitado por el ancho de banda del bus.
  2. **Basados en directorios:** tabla con **bits de presencia** indicando qué procesadores tienen copia del bloque; evita difusión global enviando mensajes punto a punto. Puede ser **centralizado** (cuello de botella en memoria principal, espacio $O(mp)$) o **distribuido** (repartido por las memorias locales, permite $p$ operaciones de coherencia simultáneas).

***

## 5. Sistemas de Memoria Distribuida (Clústeres) y Rendimiento Paralelo

### 5.1 Clústeres y Beowulf (4.5)

* **Beowulf:** nodos dedicados minimalistas (sin teclado/monitor), cableado directo económico y topología a medida de un problema concreto. **NOW / COW:** nodos de propósito general no dedicados con *switch* central.
* **Switch vs. Hub:** el *switch* aísla el tráfico al par emisor-receptor (100 % de ancho de banda por enlace); el *hub* difunde a todos (satura rápidamente).
* **Ventajas de clústeres:** bajo coste con HW comercial (*commodity*), software libre (Linux + MPI/PVM), alta escalabilidad, tolerancia a fallos y actualización incremental. **Desventajas:** mayor latencia / menor ancho de banda LAN frente a SMP y falta de herramientas de imagen única de sistema.
* **Programación:** paso de mensajes (**MPI**, **PVM**) domina por portabilidad y ausencia de condiciones de carrera frente a memoria compartida (semáforos/monitores, solo recomendable en acoplamiento muy alto).

### 5.2 Rendimiento y Costes en Sistemas Paralelos (4.6)

* **Granularidad:** relación entre cómputo y comunicación: $r_{\text{comp}} = \frac{t_{\text{comp}}}{t_{\text{com}}}$ (en 4.5 se menciona la inversa $t_{\text{com}}/t_{\text{comp}}$). Se busca **granularidad gruesa** (maximizar cómputo entre comunicaciones).

* **Aceleración (*Speedup*):** $S(M) = \frac{t_s}{t_p}$ ($t_s$ = algoritmo secuencial más rápido). Puede ser *superlineal* ($>M$) por efectos de caché/RAM al caber los datos en memorias agregadas.

* **Ley de Amdahl (con $f \in [0,1]$ fracción secuencial):**

  $$
  t_p(M) = f\,t_s + \frac{(1-f)\,t_s}{M} \implies S(M) = \frac{M}{1 + (M-1)f} \le \frac{1}{f}
  $$

* **Eficiencia y Coste:**

  $$
  E = \frac{S(M)}{M} = \frac{t_s}{t_p \cdot M} \qquad C = t_p \cdot M = \frac{t_s}{E}
  $$

* **Balance de carga:** estático vs. dinámico (**centralizado** en cola maestro/esclavo —ordenar tareas mayores primero si son desiguales— o **descentralizado** con mini-maestros).

* **Costes de comunicación en paso de mensajes ($l$ enlaces, $m$ palabras, $t_s$ arranque, $t_h$ latencia de salto/cabecera, $t_w = 1/r$ tiempo por palabra):**
  * **Almacenamiento y reenvío (*Store-and-Forward*):** $t_{\text{com}} = t_s + (m\,t_w + t_h)\,l \approx t_s + m\,t_w\,l$.
  * **Corte y continuación (*Cut-Through* / *Wormhole* con *flits*):** $t_{\text{com}} = t_s + l\,t_h + m\,t_w$ *(los términos $l$ y $m$ se suman en lugar de multiplicarse)*.

* **Costes en memoria compartida:** afectados por colocación automática de datos, *cache thrashing*, coherencia, localidad espacial, *prefetching*, **falsa compartición (*false sharing*)** (variables distintas en la misma línea de caché) y contención.

***

## 6. 🎯 Enfoque de Examen: Problemas Resueltos de Tema 4

### 6.1 Cómo Identificar Redes Estáticas por Parámetros (Tabla de Consulta Rápida)

| Si te dan en el examen...                                      | Cómo deducir $p$ y la topología al instante                                                                                                                                                                    | Ejemplo real de examen                                                                                                                                                         |
| :------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| $C_a = 1$, $D = 2$, Coste $C$                                  | **Estrella** con $p = C + 1$ nodos ($1$ central + $C$ periféricos) y $B = 1$. *(Ojo: un Array lineal de 3 nodos también cumple $C_a=1, D=2, C=2$, pero para $C > 2$ es **Estrella**)*.                         | `2023_Septiembre`: $C=13, C_a=1, D=2 \Rightarrow$ **Estrella de $p=14$ nodos** ($B=1$).<br/>`2025_Junio-2`: $C=8, C_a=1, D=2 \Rightarrow$ **Estrella de $p=9$ nodos** ($B=1$). |
| Coste $C = \frac{p(p-1)}{2}$, $C_a = p-1$, $B = \frac{p^2}{4}$ | **Completamente conectada** con $p$ nodos ($D = 1$).                                                                                                                                                           | `2022_Septiembre`: $C=28, C_a=7, B=16 \Rightarrow p=8$ (**Completamente conectada de 8 nodos**, $D=1$).                                                                        |
| $p = 16$, $D = 4$, Coste $C = 32$                              | Comprueba $\log_2 16 = 4$ y $\frac{16\cdot 4}{2}=32$ $\Rightarrow$ **Hipercubo 4D** (y también es isomorfo al **Toro $4\times 4$**, pues $2\lfloor\frac{4}{2}\rfloor=4$ y $2\cdot 16=32$): $C_a = 4$, $B = 8$. | `2025_Junio`: $p=16, D=4, C=32 \Rightarrow$ **Hipercubo 4D** (o Mesh cerrada 4x4), $C_a=4$, $B=8$.                                                                             |

***

### 6.2 Dibujo Exacto de Redes Multietapa $8\times 8$ (Para copiar en el examen)

#### A. Red Omega $8\times 8$ (`2023_Junio-2`, `2024_Junio-2`)

En `C0`, `C1`, `C2` se aplica **barajamiento perfecto** (rotación a la izquierda de los 3 bits de puerto `000..111`):

* `000 -> 000` (conm. 0, ent. sup)
* `001 -> 010` (conm. 1, ent. sup)
* `010 -> 100` (conm. 2, ent. sup)
* `011 -> 110` (conm. 3, ent. sup)
* `100 -> 001` (conm. 0, ent. inf)
* `101 -> 011` (conm. 1, ent. inf)
* `110 -> 101` (conm. 2, ent. inf)
* `111 -> 111` (conm. 3, ent. inf)
  Y tras `G2`, las salidas van **directamente** (`000->000, ..., 111->111`).
* **Traza `100 -> 111` (`2023_Junio-2`, `2024_Junio-2`):**
  1. `C0`: `100` $\xrightarrow{\text{rot izq}}$ `001` (conm. 0, entrada inf `1`). Bit 2 de `111` es **`1`** $\Rightarrow$ salida inf `001` (**modo directo**).
  2. `C1`: `001` $\xrightarrow{\text{rot izq}}$ `010` (conm. 1, entrada sup `0`). Bit 1 de `111` es **`1`** $\Rightarrow$ salida inf `011` (**modo cruzado**).
  3. `C2`: `011` $\xrightarrow{\text{rot izq}}$ `110` (conm. 3, entrada sup `0`). Bit 0 de `111` es **`1`** $\Rightarrow$ salida inf `111` (**modo cruzado**) $\rightarrow$ **memoria `111`**.

#### B. Red Baseline $8\times 8$ (`2022_Junio`, `2024_Junio`)

* **`C0`:** directo (`000->000 ... 111->111`).
* **`C1` (bloque $8\times 8$, rotación a la derecha de 3 bits):**
  `000->000, 001->100, 010->001, 011->101, 100->010, 101->110, 110->011, 111->111`.
  *(Todas las salidas superiores `0,2,4,6` van al sub-bloque superior `000..011`; las inferiores `1,3,5,7` van al sub-bloque inferior `100..111`).*
* **`C2` (dos sub-bloques $4\times 4$, rotación derecha de los 2 bits inferiores):**
  * Arriba: `000->000, 001->010, 010->001, 011->011` (solo cruzan `001 <-> 010`).
  * Abajo: `100->100, 101->110, 110->101, 111->111` (solo cruzan `101 <-> 110`).
* **Traza `011 -> 111` (`2022_Junio`, `2024_Junio`):**
  * `G0` (conm. 1, ent. `1`): bit 2 de `111` = `1` $\Rightarrow$ salida inf `011` (**directo**).
  * `C1`: `011 -> 101` (conm. 2, ent. `1`). `G1`: bit 1 de `111` = `1` $\Rightarrow$ salida inf `101` (**directo**).
  * `C2`: `101 -> 110` (conm. 3, ent. `0`). `G2`: bit 0 de `111` = `1` $\Rightarrow$ salida inf `111` (**cruzado**) $\rightarrow$ **`111`**.
* **Algoritmo de permutar elementos:** *Barajamiento perfecto inverso* (recursivo por bloques).

#### C. Red Butterfly (Mariposa) $8\times 8$ (`2023_Junio`)

Conmutadores en cada etapa: `0` (`000,001`), `1` (`010,011`), `2` (`100,101`), `3` (`110,111`).

* **`C0`:** directo.
* **`C1` (entre $G_0$ y $G_1$, bit $i=0$, $j \leftrightarrow j \oplus 1$):** Las salidas inferiores de `0` (`001`) cruzan con las superiores de `1` (`010`), y las inferiores de `2` (`101`) cruzan con las superiores de `3` (`110`). El resto es recto:
  `000->000, 001<->010, 011->011, 100->100, 101<->110, 111->111`.
* **`C2` (entre $G_1$ y $G_2$, bit $i=1$, $j \leftrightarrow j \oplus 2$):** Las salidas inferiores de `0` (`001`) cruzan con las superiores de `2` (`100`), y las inferiores de `1` (`011`) cruzan con las superiores de `3` (`110`):
  `000->000, 001->100, 010->010, 011->110, 100->001, 101->101, 110->011, 111->111`.
* **Traza ejemplo en Butterfly $8\times 8$ (`010` $\to$ `111`):** Conmutador origen $A=01$, conmutador destino $B=11$. $R = A \oplus B = 01 \oplus 11 = 10$. Empezando por LSB ($R_0=0, R_1=1$):
  * `G0` ($R_0=0$, enlace recto del conm. `01` hacia `C1` es `011 -> 011`): modo interno **cruzado** (`010 -> 011`). `C1`: `011 -> 011` (conm. `01`, entrada inf. `1`).
  * `G1` ($R_1=1$, enlace cruzado del conm. `01` al `11` en `C2` es `011 -> 110`): modo interno **directo** (`011 -> 011`). `C2`: `011 -> 110` (conm. `11`, entrada sup. `0`).
  * `G2` (destino `111` tiene LSB `1`, salida inferior): modo interno **cruzado** (`110 -> 111`)! *(¡Compruébalo siempre en los enlaces de $C_1$ y $C_2$!)*.
