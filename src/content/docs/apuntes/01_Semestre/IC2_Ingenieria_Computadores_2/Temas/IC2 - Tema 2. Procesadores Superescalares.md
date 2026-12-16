---
title: IC2 - Tema 2. Procesadores Superescalares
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
  - tema2
  - superescalar
  - prediccion-saltos
  - smith
  - rob
  - memoria-virtual
---

# Tema 2. Procesadores Superescalares (y Apéndice A: Memoria Virtual)

:::note[Peso en el Examen (Guía de Estudio y Análisis 2022–2026)]
La Guía de Estudio destaca este tema como el **más denso y complejo** del temario (40 horas, Cap. 2 + Apéndice A). En el examen presencial, cuando cae en el **Problema 2 (4 puntos)** (convocatorias de Febrero: `2022_Junio`, `2022_Junio-2`, `2023_Junio`, `2023_Junio-2`, `2024_Junio`), pregunta **siempre** por **predicción dinámica de saltos** (máquinas de estados de **Smith de 1 y 2 bits**, diseño de predictores, tablas de trazas con **historial exclusivo vs. historial único/global**, bucles simples o anidados, cálculo de **porcentajes de acierto** y selección de estado inicial).
:::

***

## 1. Características de los Procesadores Superescalares

Un procesador **superescalar** explota el paralelismo implícito a nivel de instrucción (**ILP**) procesando **varias instrucciones simultáneamente en cada etapa** y permitiendo su **ejecución desordenada (*Out-of-Order*, OoO)** sobre múltiples unidades funcionales diversificadas.

* **¿Por qué no solo profundizar un cauce escalar (*supersegmentado*)?** Acortar el periodo de reloj añadiendo muchas etapas multiplica los buffers inter-etapa, agrava dependencias y penalizaciones por fallo de salto, dispara transistores/calor y alcanza un punto de inflexión donde el sobrecoste supera la ganancia de frecuencia.
* **Paralelismo de máquina vs. ILP:**
  * **Paralelismo temporal:** propio de la segmentación ($k$ instrucciones en $k$ etapas distintas).
  * **Paralelismo espacial:** replicación hardware para tener varias instrucciones en la **misma etapa** simultáneamente. Lo mide el **ancho o grado de la segmentación** (ej. profundidad $5 \times \text{ancho } 4 \Rightarrow$ hasta 20 instrucciones en vuelo).
  * **ILP (paralelismo intrínseco):** paralelismo real del código, acotado por dependencias verdaderas (RAW) y saltos.
* **Tres atributos esenciales del superescalar:**
  1. **Paralelismo** (temporal + espacial: bancos multipuerto, cachés de gran ancho de banda, buses de bypass).
  2. **Diversificación:** múltiples Unidades Funcionales (UFs) heterogéneas, independientes y segmentadas.
  3. **Dinamismo:** cauce **dinámico** (vs. rígido). Captación, decodificación, distribución y terminación/retirada son **en orden**; la **emisión y finalización** son **fuera de orden**, eliminando riesgos falsos (WAR/WAW).

***

## 2. Arquitectura de un Procesador Superescalar Genérico

Se divide en tres grandes bloques:

1. **Front-end (en orden):** Lectura (`IF`), Decodificación (`ID`), Distribución (`II` entrada).
2. **Núcleo de ejecución dinámica (OoO):** Estaciones de Reserva (`RS`) + Unidades Funcionales (`EX`).
3. **Back-end (en orden):** Buffer de Reordenamiento (`ROB` / Terminación `WB`) + Buffer de Almacenamiento (Retirada `RE`).

### Estados exactos de una instrucción (terminología del libro)

| Estado                         | Significado en el modelo del texto base                                                                                                                            |
| :----------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Distribuida** (*dispatched*) | Enviada en orden desde el buffer de decodificación a una estación de reserva (`RS`) y al `ROB`.                                                                    |
| **Emitida** (*issued*)         | Sale de la `RS` hacia una UF cuando sus operandos y la UF están listos *(en RS centralizada coincide con distribución)*.                                           |
| **Finalizada** (*finished*)    | Sale de la UF, escribe su resultado temporal en el `RRF` (o en el buffer de almacenamiento) y espera en el `ROB`.                                                  |
| **Terminada** (*completed*)    | En orden de programa (desde la cola del `ROB`), vuelca su resultado del `RRF` al `ARF` (estado arquitectónico visible). Garantiza **consistencia del procesador**. |
| **Retirada** (*retired*)       | Solo distinto en **almacenamientos (`SD`)**: pasa del buffer de almacenamiento (ya terminado) a la D-caché en orden. Garantiza **consistencia de memoria**.        |

*(Nota: Las etapas lógicas se descomponen en múltiples etapas físicas de 1 ciclo; por ejemplo, PowerPC 970 alcanza 16 ciclos en enteros, 18 en carga/almacenamiento, 21 en coma flotante y hasta 215 instrucciones en vuelo).*

***

## 3. Lectura de Instrucciones (IF) y Predicción Dinámica de Saltos

El ancho de lectura suele ser $\ge$ ancho de decodificación, usando un **buffer de instrucciones** como amortiguador.

### 3.1 Falta de alineamiento y Rotura de la secuencialidad

* **Falta de alineamiento:** Si un grupo de lectura cruza el límite de línea/bloque de la I-caché se necesitan **2 accesos** (mitad de ancho de banda). Soluciones: restricciones de alineamiento del compilador, **red de alineamiento** (multiplexores) o **red de desplazamiento** (registros de desplazamiento), más una **cola de _prefetch_** para ocultar fallos de I-caché.
* **Rotura de la secuencialidad:** Un salto efectivo anula las instrucciones posteriores del grupo de lectura y vacía las que hayan entrado especulativamente.
  * **Coste mínimo de oportunidad perdida:** $\text{ancho } s \times \text{ciclos de penalización}$.
  * **El salto retardado NO sirve en superescalares:** el motor OoO podría ejecutar las instrucciones de los huecos *antes* del salto o mezclarlas con otras iteraciones.
  * **Solución:** detección temprana (bits de predecodificación) y **predicción de saltos en `IF`** en paralelo con la lectura de la I-caché.

### 3.2 Predicción Dinámica de Saltos (¡Tema clave de examen!)

La predicción estática alcanza \~70–80 % de aciertos; la dinámica alcanza **80–95 %**. Requiere predecir dos cosas: **dirección de destino** y **sentido del salto** (*Efectivo / Taken* `E`/`T` vs. *No Efectivo / Not Taken* `NE`/`NT`).

#### A. BTAC (*Branch Target Address Cache*)

Caché asociativa indexada con el `PC` que almacena `(BIA, BTA)` (*Branch Instruction Address*, *Branch Target Address*) **solo de saltos efectivos**:

* **Acierto en BTAC:** predice **Efectivo (E)** y lee la `BTA`.
* **Fallo en BTAC:** predice por defecto **No Efectivo (NE)** (no tendría sentido predecir E sin conocer `BTA`).
* **Penalización por fallo:** $\text{ciclos}_{ID} + \text{ciclos}_{II} + \text{ciclos}_{EX\_salto}$ + vaciado de instrucciones especulativas + inserción/borrado/actualización en BTAC.
* **Saltos fantasma (falsos positivos):** Si `BIA` se almacena de forma parcial (para ahorrar área), una instrucción no-salto puede coincidir y provocar un salto falso, detectado en `ID` (penalización menor: $\text{ciclos}_{ID}$).
* **Variante BTIB (*Branch Target Instruction Buffer*):** guarda directamente las primeras instrucciones destino (`BTI, BTI+1...`) en vez de solo `BTA`, alimentando de inmediato al buffer de instrucciones.

#### B. BTB (*Branch Target Buffer*) con historial de salto

Añade a cada entrada `(BIA, BTA)` un campo de **historial `BH`** (*Branch History*). Si acierta en BTB, **`BH` decide** si usar `BTA` (E) o seguir secuencialmente (NE). Si falla en BTB, predice por defecto **NE** (y si resulta ser E, inserta la entrada). En conflictos de capacidad se reemplaza por **LRU** o expulsando entradas con mayor probabilidad de ser NE según `BH`.

#### C. Predictor de Smith o Bimodal (1 nivel, contador de saturación)

Asocia a cada salto un **contador de saturación de $k$ bits**. El **bit más significativo (MSB)** da la predicción (`1` = Efectivo `T`/`E`; `0` = No Efectivo `NT`/`NE`).

* **Smith de 1 bit (`Smith1`):** 2 estados (`0 = NT`, `1 = T`). Cambia de predicción tras **1 solo fallo** (penaliza doblemente al salir de un bucle: falla al salir y vuelve a fallar al entrar en la siguiente ejecución del bucle).
* **Smith de 2 bits (`Smith2`, Figura 2.16b):** 4 estados con **contador de saturación estándar**:
  * `11` (**ST**, *Strongly Taken*) $\rightarrow$ Predice **T / E**
  * `10` (**WT**, *Weakly Taken*) $\rightarrow$ Predice **T / E**
  * `01` (**WN**, *Weakly Not Taken*) $\rightarrow$ Predice **NT / NE**
  * `00` (**SN**, *Strongly Not Taken*) $\rightarrow$ Predice **NT / NE**

```text
   +---> ( 11: ST ) --------> ( 10: WT ) --------> ( 01: WN ) --------> ( 00: SN ) ---+
   |     [Pred: E]   NE (NT)  [Pred: E]   NE (NT)  [Pred: NE]  NE (NT)  [Pred: NE]    |
   +--- (si E)   <--------    <--------            <--------            (si NE) <----+
                   E (T)        E (T)                E (T)
```

*(En el contador de saturación estándar del libro: si es **E/T** se suma 1 saturando en `11`; si es **NE/NT** se resta 1 saturando en `00`. Desde los extremos `11` o `00` hacen falta **2 fallos consecutivos** para cambiar de predicción).*

:::note[Atención a variantes de Smith en los exámenes UNED]
Aunque el libro solo explica el **contador de saturación** (`ST <-> WT <-> WN <-> SN`), algunos exámenes dibujan **máquinas de estados personalizadas** (con **histéresis**, por ejemplo `D --NT--> B` en `2023_Junio-2`, o historial de los 2 últimos saltos `EE/NE/EN/NN` en `2022_Junio`, o piden *diseñar* un predictor que solo cambie de predicción tras 2 fallos seguidos en `2022_Junio-2`). **Lee SIEMPRE las flechas del diagrama del examen antes de empezar la tabla.**
:::

#### D. Predictores de 2 Niveles (Correlación de saltos)

Usan un 1.er nivel de historial (registro de desplazamiento donde el resultado más reciente entra por la **derecha** y sale el más antiguo por la izquierda) y un 2.º nivel con una **PHT** (*Pattern History Table*) de contadores de saturación de 2 bits:

| Tipo                                     | 1.er Nivel                                                                       | Indexación de la PHT                                                                                                                          | Tamaño PHT         |
| :--------------------------------------- | :------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- | :----------------- |
| **Historial Global** (2.5.4.4)           | 1 único **BHR** global de $h$ bits                                               | Concatenar $h$ bits del `BHR` + $m$ bits de `hash(PC)`                                                                                        | $2^{h+m}$ entradas |
| **Historial Local** (2.5.4.5)            | **BHT** de $2^k$ BHRs locales de $h$ bits (indexada con $k$ bits de `hash1(PC)`) | Concatenar $h$ bits del historial local + $m$ bits de `hash2(PC)`                                                                             | $2^{h+m}$ entradas |
| **Índice compartido `gshare`** (2.5.4.6) | 1 único **BHR** global de $h$ bits                                               | **XOR** entre los $h$ bits superiores de `hash(PC)` ($m$ bits) y el `BHR` ($h$ bits), concatenado con los $m-h$ bits restantes del `hash(PC)` | $2^m$ entradas     |

* **Predictores híbridos (2.5.4.7):** Combinan dos predictores (`P0`, `P1`) más una tabla **selector `M`** de contadores de saturación que elige cuál usar en cada salto y se actualiza según qué predictor acertó (ej. *PowerPC 970*: bimodal + `gshare` + selector).

### 3.3 Pila de Dirección de Retorno (RAS / RSB) y Recuperación de Fallos

* **RAS (*Return Address Stack*):** Las instrucciones `return` saltan a llamadores distintos cada vez y hacen fallar a la BTB. En una llamada (`call`) se apila `PC+4` en la RAS; en un `return` se desapila y su dirección **anula a la BTB**. Su límite es el desbordamiento en recursión/anidamiento profundo.
* **Recuperación de fallos con máscara de especulación (`Es`) y bit de validez (`V`) (2.5.6):**
  * Cada entrada del ROB lleva `V` (válido, inicialmente `1`) y una máscara `Es` de $N$ bits (profundidad máxima de especulación $N$; `00...0` = no especulativa).
  * Un salto especulativo hereda `Es` de su padre y pone a **`1` el bit `0` más significativo** (ej. `000` $\rightarrow$ salto A `100` $\rightarrow$ salto B anidado `110`).
  * **Validación (acierto):** Se pone a `0` el bit de ese salto en todas las instrucciones de su ruta y descendientes. Solo se puede **terminar** una instrucción si `Es = 000` y `V = 1`.
  * **Invalidación (fallo):** Se pone `V = 0` en ROB y se purgan de buffers y RS todas las instrucciones con ese bit a `1`, redirigiendo el `PC` al destino real o a la ruta secuencial guardada (*fall-through*).

***

## 4. Decodificación (ID), Distribución (II) y Renombramiento

### 4.1 Decodificación (2.6)

* **Predecodificación (2.6.1):** Añade bits de metadatos al rellenar la I-caché desde L2 (en RISC 4–7 bits/instr, p. ej. 5 bits en PowerPC 970; en CISC como AMD Opteron 3 bits/byte + 4 bits/16B para delimitar longitud variable; Intel Core predecodifica tras I-caché). **Acorta la etapa de decodificación**, reduciendo la penalización por fallo de salto.
* **Traducción CISC $\rightarrow$ micro-ops ($\mu\text{ops}$ / `IOPs` / `ROPs`):** El núcleo OoO interno es RISC. Destacan en Intel Core la **macro-fusión** (une comparación + salto en predecodificación en 1 $\mu\text{op}$) y la **micro-fusión** (mantiene operaciones de almacenamiento como 1 entrada en ROB aunque se emitan como 2 $\mu\text{ops}$: dirección + dato).

### 4.2 Ventana de Instrucciones y Estaciones de Reserva (RS) (2.7.1–2.7.3)

* **Tres organizaciones:** **Centralizada** (1 RS para todas las UFs; compleja en puertos), **Individual/Distribuida** (1 RS por UF; simple, exige red de encaminamiento), **Agrupada/Compartida** (1 RS alimenta varias UFs, ej. PowerPC 970).
* **Campos típicos de una RS:** `O` (Ocupado), `CO` (Cód. Op.), `Op1, V1`, `Op2, V2`, `D` (etiqueta destino en RRF), `L` (Lista: `L = V1 & V2`).
* **Tres fases dentro de la RS:**
  1. **Distribución:** *lógica de asignación* coloca la instrucción en orden y fija `V1, V2`.
  2. **Supervisión:** *lógica de activación (wakeup)* espía el **CDB** buscando coincidencia con `D` para activar `Vi=1` y `L=1`.
  3. **Emisión:** *lógica de selección* (típicamente la más antigua lista) envía a la UF sin bloqueo, OoO y sin alineamiento.
* **Lectura de operandos:** *Sin lectura en distribución* (RS guarda IDs, lee en emisión; RS más estrecha pero mayor latencia) vs. *Con lectura en distribución* (valores válidos se copian en RS al distribuir; los pendientes se capturan del CDB).

### 4.3 Renombramiento de Registros (ARF y RRF) (2.7.4)

Elimina los riesgos falsos **WAR** y **WAW** debidos al reciclaje de registros arquitectónicos (`ARF`) con rangos de vida solapados:

1. Cada instrucción con registro destino recibe un registro físico libre del **RRF** (*Rename Register File*).
2. Los operandos fuente se renombran al último registro `RRF` asignado al mismo registro arquitectónico (conservando **RAW**).

* **Tres condiciones para distribuir una instrucción:** (1) entrada libre en **RRF**, (2) entrada libre en **RS** y (3) entrada libre en **ROB**.
* **Tres organizaciones hardware del RRF:**
  1. **RRF independiente con acceso indexado:** `ARF` tiene `(Datos, Índice, Ocupado)`; `RRF` tiene `(Datos, Válido, Ocupado)`. Si `ARF.Ocupado=1`, se sigue `ARF.Índice` al `RRF` (si `RRF.Válido=1`, ya tiene dato; si `0`, pasa su ID a la RS). En doble renombramiento se actualiza `ARF.Índice` al nuevo `RRF` (el antiguo queda guardado en el `ROB`).
  2. **RRF independiente con acceso asociativo:** `ARF` solo guarda `(Datos, Ocupado)`; `RRF` añade `Destino` (n.º reg ARF) y bit `Último` (`1` solo en el renombre más reciente).
  3. **RRF integrado dentro del ROB:** El propio `ROB` añade `(Datos, Válido)` y sirve de `RRF`. Ahorra hardware/buses, pero desperdicia campo de datos en saltos y `SD`.

***

## 5. Terminación (ROB), Retirada, Optimizaciones L/S y Excepciones Precisas

### 5.1 Terminación (`WB`) con ROB (2.8)

El **ROB (*Reorder Buffer*)** es un buffer circular con puntero de **cabecera** (entrada en distribución) y **cola** (salida en orden en terminación).

* Campos: `O` (Ocupado), `E` (Emitida), `F` (Finalizada), `Dir` (PC), `Rd` (reg. ARF), `Rr` (reg. RRF), `Es` (máscara especulativa), `V` (validez), `Int` (interrupción).
* La instrucción en la **cola del ROB** termina cuando `F=1`, `Es=0..0`, `V=1` e `Int=0`: copia `RRF[Rr]` a `ARF[Rd]`, libera `Rr` en el RRF, pone `ARF[Rd].Ocupado = 0` **solo si `ARF[Rd].Índice == ROB.Rr`** (no hay renombre más joven pendiente), y avanza la cola.

### 5.2 Retirada (`RE`) y Buffer de Almacenamiento (2.9–2.10)

* **Cargas (`LD`):** 3 pasos en `EX`: (1) calcular dirección efectiva (`EA`), (2) traducir dirección virtual $\rightarrow$ física en **TLB**, (3) leer en D-caché y difundir por CDB.
* **Almacenamientos (`SD`):** hacen pasos 1–2 en `EX` y guardan `(dir física, dato)` en el **Buffer de Almacenamiento** (zona *finalizada* invisible a memoria $\rightarrow$ al terminar en ROB pasa a zona *terminada* $\rightarrow$ en **Retirada** se escribe en orden en D-caché dando prioridad a las cargas). Evita WAW/WAR en memoria y escrituras especulativas erróneas.
* **Ambigüedad en dependencias RAW de memoria:**
  * **Reenvío *Store-to-Load* (2.10.1):** Con emisión en orden de L/S, una `LD` tras el paso 2 busca su dirección física en el buffer de almacenamiento; si coincide con un `SD` más viejo (se usa codificador de prioridad si hay varios), toma el dato directamente sin leer D-caché (el buffer necesita 2 puertos de lectura para no chocar con Retirada).
  * **Terminación adelantada de cargas (2.10.2):** Con emisión **OoO** de L/S, las cargas finalizadas sin coincidencia en el buffer de almacenamiento anotan `(dir, id)` en un **Buffer de Cargas Finalizadas**. Cuando un `SD` más viejo termina en el ROB, comprueba ese buffer: si una `LD` más joven leyó su dirección, hubo riesgo RAW $\Rightarrow$ **vacía la `LD` y todas las posteriores** desde el ROB. *(Incompatible con el esquema simple de reenvío de 2.10.1).*

### 5.3 Excepciones Precisas (2.11)

Una excepción es **precisa** si al atenderla en la instrucción $i_n$, el estado visible (ARF, PC, memoria) coincide con el de ejecución secuencial hasta $i_{n-1}$.

* **Esquemas previos al ROB:** *History Buffer* (escribe en ARF al finalizar y guarda el valor previo `Vp` para restaurar si hay fallo) y *Future File* (mantiene archivo especulativo `FRF` para lecturas rápidas y `ARF` en orden; si hay fallo copia `ARF` $\rightarrow$ `FRF`).
* **Con ROB (2.11.1):** Cuando llega a la cola una entrada con `Int = 1`, se **vacían $i_n$ y todas las posteriores** de buffers, RS, ROB y buffer de almacenamiento finalizado, se salva `ARF + PC` y se lanza el manejador para reanudar en $i_n$.
  * *Detalle vital:* Incluso si un registro (`R4`) fue renombrado de nuevo por una instrucción posterior, el ROB **debe actualizar `ARF[R4]`** al terminar la instrucción antigua, o una excepción posterior dejaría `ARF[R4]` desactualizado.

### 5.4 Limitaciones de los Superescalares (2.12)

1. **Complejidad lógica y retardo de emisión:** para una ventana de $n$ instrucciones y ancho $k$, la lógica de detección/selección crece como **$O(n^k)$** en área y **$O(\log n)$** en retardo, agravado por retardos de interconexión (cables).
2. **ILP intrínseco limitado:** dependencias RAW y saltos acotan el rendimiento de un único hilo. Soluciones futuras: VLIW/EPIC y paralelismo a nivel de hilos (**SMT** y multinúcleo **CMT**).

***

## 6. Apéndice A: Memoria Virtual (Resumen Esencial)

* **Paginación bajo demanda:** El espacio virtual se divide en **páginas** fijas de $2^g$ bytes ($g$ = bits de desplazamiento); la memoria física en marcos (*frames*). La **MMU** realiza la traducción y protección.
* **Tabla de Páginas (PTE en RAM):** Contiene `N.º página física` + bits: **P** (*Presencia*: `0` provoca **excepción de fallo de página** $\rightarrow$ el SO trae la página de disco en cientos de miles de ciclos y cambia de proceso), **M** (*Modificada/dirty*), **R** (*Referenciada*), **L/E** (lectura/escritura), **I** (*Inhibición* de caché).
* **TLB (*Translation Lookaside Buffer*):** Caché asociativa en la MMU con las últimas PTEs. Un **fallo de TLB** solo cuesta unos ciclos hardware leyendo la tabla en RAM; un **fallo de página** implica disco y SO.
* **Cálculo de campos de dirección (Ejemplo Fig. A.5):**
  * Dirección virtual $(v + g)$ bits $\xrightarrow{\text{TLB}}$ Dirección física $(f + g)$ bits $\rightarrow$ Caché `(Etiqueta c, Índice i, Despl. bloque b)`.
  * En TLB asociativa por conjuntos de $W$ vías: $\text{n.}^{\text{o}}\text{ conjuntos} = \frac{\text{tamaño TLB}}{W \cdot \text{tamaño entrada}}$, $\text{índice TLB } k = \log_2(\text{conjuntos})$, $\text{etiqueta TLB} = v - k$.
  * En Caché de tamaño $C$, bloques de $2^b$ B y $W$ vías: $\text{conjuntos} = \frac{C}{W \cdot 2^b} = 2^i$, $\text{etiqueta } c = (f + g) - i - b$.
* **Caché física vs. virtual (PowerPC 970):** La L1 suele estar **indexada virtualmente (efectivamente) y etiquetada físicamente** (se indexa mientras la TLB/ERAT traduce en paralelo, acelerando el acceso sin alias); la L2 está **indexada y etiquetada físicamente**.

***

## 7. 🎯 Enfoque de Examen: Predicción Dinámica de Saltos (Problema 2)

### 7.1 Reglas de Oro para no equivocarse en el examen

1. **Traducir el pseudocódigo a saltos reales (`if ... goto`):**
   * **Bucle `for` o `do-while` con comprobación al final** (como `2022_Junio-2`, `2023_Junio`, `2023_Junio-2`): Si itera $K$ veces ($y=1 \dots K$, `if (y<=K) goto S2`), el salto se evalúa **$K$ veces**: las **$K-1$ primeras es Efectivo (T)** y la **última es No Efectivo (NT)**.
   * **Condicional `if (cond) then Op` dentro de un bucle** (como `2022_Junio`, `2024_Junio`): En ensamblador se traduce invirtiendo la condición para saltar el bloque `then`:
     ```text
     if !(cond) goto fin_if    // Salto S2: T si cond es FALSA; NT si cond es VERDADERA
         Op;
     fin_if:
     ```
     *(Aclararlo explícitamente por escrito en el examen demuestra dominio y evita cualquier ambigüedad sobre qué sentido es `T` y cuál `NT`).*
2. **Historial exclusivo vs. Historial único (global):**
   * **Historial exclusivo:** Cada salto (`S1`, `S2`, `S3`...) tiene su **propio** predictor independiente (misma máquina de estados, estados separados).
   * **Historial único (un solo predictor compartido):** Hay **UN ÚNICO registro/estado** que se actualiza en orden cronológico de ejecución con **todos** los saltos (`S2 -> S3 -> S1 -> S2 -> ...`). ¡Mucho cuidado con el **orden de ejecución dentro de cada iteración**! En un bucle `for x=1..10` con `S2`, `S3` dentro y `S1` al final, el orden cronológico por iteración es **`S2` $\rightarrow$ `S3` $\rightarrow$ `S1`**. ¡En bucles anidados (`2022_Junio-2`, `2023_Junio`), el salto interno `S2` se ejecuta $K$ veces seguidas y luego `S1` 1 vez!
3. **Leer SIEMPRE las flechas del diagrama de estados del examen:**
   * **Smith estándar (2 bits):** `11(ST) <-> 10(WT) <-> 01(WN) <-> 00(SN)` (usado en `2023_Junio` y `2024_Junio`).
   * **Variante de `2023_Junio-2` (`A, B, C, D` con histéresis):** `A(NT)->B(NT)->C(T)->D(T)` en `T`, pero `D --NT--> B` y `C --NT--> A`.
   * **Variante de `2022_Junio` (`EE/E, NE/E, EN/E, NN/N`):** Comprueba cada transición en la figura del enunciado antes de rellenar la tabla.
4. **Cálculo de porcentajes de acierto:**

   $$
   \%\text{Acierto}_{S_i} = \frac{\text{Aciertos en } S_i}{\text{Total ejecuciones de } S_i} \times 100 \qquad \%\text{Global} = \frac{\sum \text{Aciertos}}{\sum \text{Ejecuciones}} \times 100
   $$

   *(Ojo: en historial exclusivo, el porcentaje global NO es la media aritmética de porcentajes si los saltos se ejecutan distinto número de veces; ¡se suman aciertos totales entre ejecuciones totales!)*

***

### 7.2 Ejemplo Resuelto 1: `2024_Junio` (Smith 2 bits, Historial Exclusivo vs. Único)

**Enunciado (`2024_Junio`, Problema 2):**

```text
for x=1 to 10                    // Salto S1
    if (x es par) then           // Salto S2
        Operación A;
    end if;
    if (x es múltiplo de 3) then // Salto S3
        Operación B;
    end if;
end for;
```

Máquina de estados: Smith 2 bits estándar (`11: T`, `10: T`, `01: NT`, `00: NT`). **Estado inicial = `11`**.

**Traducción explícita a saltos condicionales (compilación estándar con comprobación de bucle al final):**

* **`S1`** (`if (x <= 10) goto S1` tras `x++`): Para $x=1\dots 9$ es **`T`**, para $x=10$ es **`NT`** (10 ejecuciones: 9 `T`, 1 `NT`).
* **`S2`** (`if (x es impar) goto fin_A`): Para $x$ impar (`1,3,5,7,9`) salta `Op A` $\Rightarrow$ **`T`**; para $x$ par (`2,4,6,8,10`) ejecuta `Op A` $\Rightarrow$ **`NT`**.
* **`S3`** (`if (x % 3 != 0) goto fin_B`): Para $x \in \{1,2,4,5,7,8,10\}$ salta `Op B` $\Rightarrow$ **`T`**; para $x \in \{3,6,9\}$ $\Rightarrow$ **`NT`**.

#### a) Historial exclusivo (cada salto con su propio predictor, inicio `11`)

| Iteración `x`       |    1   |    2   |    3   |    4   |    5   |    6   |    7   |    8   |    9   |   10   | Estado final |      Aciertos     |
| :------------------ | :----: | :----: | :----: | :----: | :----: | :----: | :----: | :----: | :----: | :----: | :----------: | :---------------: |
| **`S1` Est / Pred** | `11`/T | `11`/T | `11`/T | `11`/T | `11`/T | `11`/T | `11`/T | `11`/T | `11`/T | `11`/T |   **`10`**   | **9 / 10 (90 %)** |
| **`S1` Real / Ac?** |  T / ✓ |  T / ✓ |  T / ✓ |  T / ✓ |  T / ✓ |  T / ✓ |  T / ✓ |  T / ✓ |  T / ✓ | NT / ✗ |              |                   |
| **`S2` Est / Pred** | `11`/T | `11`/T | `10`/T | `11`/T | `10`/T | `11`/T | `10`/T | `11`/T | `10`/T | `11`/T |   **`10`**   | **5 / 10 (50 %)** |
| **`S2` Real / Ac?** |  T / ✓ | NT / ✗ |  T / ✓ | NT / ✗ |  T / ✓ | NT / ✗ |  T / ✓ | NT / ✗ |  T / ✓ | NT / ✗ |              |                   |
| **`S3` Est / Pred** | `11`/T | `11`/T | `11`/T | `10`/T | `11`/T | `11`/T | `10`/T | `11`/T | `11`/T | `10`/T |   **`11`**   | **7 / 10 (70 %)** |
| **`S3` Real / Ac?** |  T / ✓ |  T / ✓ | NT / ✗ |  T / ✓ |  T / ✓ | NT / ✗ |  T / ✓ |  T / ✓ | NT / ✗ |  T / ✓ |              |                   |

* **Porcentaje global apartado (a):** $\frac{9 + 5 + 7}{30} = \frac{21}{30} = \mathbf{70\ \%}$ *(Nota: si se interpretase `S2`/`S3` tomando el salto cuando la condición del `if` es verdadera, cambiaría a `S2` = 5/10 = 50 % y `S3` = 4/10 = 40 %, acertando solo en `x = 5, 7, 8, 10`, ya que tras `x=1,2` baja a `01` NT, en `x=3` sube a `10` T y falla en `x=4`)* .

#### b) Historial único (1 único predictor compartido en orden `S2 -> S3 -> S1`, inicio `11`)

| `x` | Salto |  Estado  |  Pred  |  Real | Acierto | Nuevo Est. |
| :-: | :---: | :------: | :----: | :---: | :-----: | :--------: |
|  1  |  `S2` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  1  |  `S3` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  1  |  `S1` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  2  |  `S2` |   `11`   |    T   |   NT  |    ✗    |    `10`    |
|  2  |  `S3` |   `10`   |    T   |   T   |    ✓    |    `11`    |
|  2  |  `S1` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  3  |  `S2` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  3  |  `S3` |   `11`   |    T   |   NT  |    ✗    |    `10`    |
|  3  |  `S1` |   `10`   |    T   |   T   |    ✓    |    `11`    |
|  4  |  `S2` |   `11`   |    T   |   NT  |    ✗    |    `10`    |
|  4  |  `S3` |   `10`   |    T   |   T   |    ✓    |    `11`    |
|  4  |  `S1` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  5  |  `S2` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  5  |  `S3` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  5  |  `S1` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  6  |  `S2` |   `11`   |    T   |   NT  |    ✗    |    `10`    |
|  6  |  `S3` |   `10`   |    T   |   NT  |    ✗    |  **`01`**  |
|  6  |  `S1` | **`01`** | **NT** | **T** |  **✗**  |    `10`    |
|  7  |  `S2` |   `10`   |    T   |   T   |    ✓    |    `11`    |
|  7  |  `S3` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  7  |  `S1` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  8  |  `S2` |   `11`   |    T   |   NT  |    ✗    |    `10`    |
|  8  |  `S3` |   `10`   |    T   |   T   |    ✓    |    `11`    |
|  8  |  `S1` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  9  |  `S2` |   `11`   |    T   |   T   |    ✓    |    `11`    |
|  9  |  `S3` |   `11`   |    T   |   NT  |    ✗    |    `10`    |
|  9  |  `S1` |   `10`   |    T   |   T   |    ✓    |    `11`    |
|  10 |  `S2` |   `11`   |    T   |   NT  |    ✗    |    `10`    |
|  10 |  `S3` |   `10`   |    T   |   T   |    ✓    |    `11`    |
|  10 |  `S1` |   `11`   |    T   |   NT  |    ✗    |  **`10`**  |

* **Estado final:** **`10`**.
* **Porcentajes apartado (b):** `S1`: $8/10 = \mathbf{80\ \%}$ (¡peor que en (a) por culpa del aliasing en $x=6$, donde los dos `NT` seguidos de `S2` y `S3` bajaron el contador a `01`!); `S2`: $5/10 = \mathbf{50\ \%}$; `S3`: $7/10 = \mathbf{70\ \%}$; **Global**: $20/30 = \mathbf{66{,}67\ \%}$.
* **Apartado (e) — Cómo mejorar `S1` en (a):** Con un predictor dinámico de 1 o 2 bits es imposible predecir la salida del bucle (`x=10`, `NT`), logrando 90 %. Para alcanzar el **100 %** en `S1` basta emplear un **predictor de bucles (contador de iteraciones)** o **predictor de 2 niveles con historial suficientemente largo** ($h \ge 9$) / **desenrollamiento completo del bucle**, o (si se cuenta el bucle desde `x=10` decreciendo) detectar la iteración final.

***

### 7.3 Ejemplo Resuelto 2: `2022_Junio-2` (Bucles Anidados, Smith 1 bit y Diseño con 2 Fallos)

**Enunciado:**

```text
     x:=1;
S1:  y:=1;
S2:  Operación;
     y:=y+1;
     if (y<=100) goto S2    // Salto S2
     x:=x+1;
     if (x<=1000) goto S1   // Salto S1
```

* **Conteo de saltos:** El bucle interno (`S2`) itera 100 veces por cada valor de `x`: **`99 T` + `1 NT`**. El bucle externo (`S1`) se ejecuta 1000 veces: **`999 T` + `1 NT`**. Total saltos ejecutados = $1000 \times 100 + 1000 = \mathbf{101\,000}$ saltos.

#### a) Smith de 1 bit, historial global único, estado inicial = `NT` (`0`)

* **Iteración `x = 1`:**
  * `y=1` (`S2` real `T`): pred `NT` $\rightarrow$ **Fallo** (cambia a `T`).
  * `y=2..99` (`S2` real `T`, 98 veces): pred `T` $\rightarrow$ **98 Aciertos** (sigue `T`).
  * `y=100` (`S2` real `NT`): pred `T` $\rightarrow$ **Fallo** (cambia a `NT`).
  * Fin `x=1` (`S1` real `T`): pred `NT` $\rightarrow$ **Fallo** (cambia a `T`).
  * Total en `x=1`: 98 aciertos y **3 fallos**.
* **Iteraciones `x = 2..999` (998 iteraciones idénticas, entrando en `T`):**
  * `y=1..99` (`S2` real `T`): pred `T` $\rightarrow$ **99 Aciertos**.
  * `y=100` (`S2` real `NT`): pred `T` $\rightarrow$ **Fallo** (cambia a `NT`).
  * Fin `x` (`S1` real `T`): ¿pred `T`? **¡NO!** Como `S2` en `y=100` puso el predictor global en `NT`, `S1` predice `NT` y **¡Falla!** (cambia a `T`)
  * Total por cada `x=2..999`: 99 aciertos y **2 fallos**.
* **Iteración `x = 1000` (última):**
  * `y=1..99` (`S2` real `T`): **99 Aciertos**.
  * `y=100` (`S2` real `NT`): **Fallo** (cambia a `NT`).
  * Fin `x=1000` (`S1` real `NT`): pred `NT` $\rightarrow$ **¡Acierto!**
  * Total en `x=1000`: 100 aciertos y **1 fallo**.
* **Resumen:** Fallos totales = $3 + 998 \times 2 + 1 = \mathbf{2\,000}$ fallos. Aciertos = $101\,000 - 2\,000 = \mathbf{99\,000}$.

  $$
  \%\text{\'Exito} = \frac{99\,000}{101\,000} \times 100 = \mathbf{98{,}02\ \%}
  $$

#### b) y c) Diseñar Smith de 2 bits que solo cambie ante 2 fallos seguidos (histéresis/saturación) y evaluar

* **Diseño:** Predictor de Smith de 2 bits (4 estados: `11 ST`, `10 WT`, `01 WN`, `00 SN`). Con el **contador de saturación** (Fig. 2.16b) o de **histéresis**, desde `11` (`ST`) o `00` (`SN`) hacen falta **2 fallos consecutivos** para cambiar de predicción (`11 -> 10 -> 01`), y el enunciado fija el estado inicial *"que tras el segundo fallo consecutivo cambie a NT"*, es decir, estado inicial **`ST` (`11`)** (si fuese histéresis con `WT` volviendo a `ST` tras acierto, funciona idéntico aquí porque tras `10` siempre viene `T`).
* **Traza con `11` (`ST`) inicial:**
  * **`x = 1..999` (999 iteraciones):**
    * `y=1..99` (`S2` = `T`): en `ST`, **99 Aciertos**.
    * `y=100` (`S2` = `NT`): pred `T` $\rightarrow$ **Fallo**, pasa a `WT` (`10`, ¡sigue prediciendo `T`!).
    * `S1` (`T`): en `WT` predice **`T`** $\rightarrow$ **¡Acierto** y vuelve a `ST` (`11`)! *(¡El único fallo de `S2` NO contamina a `S1`!)*.
    * Total en `x=1..999`: **100 aciertos y 1 fallo** por iteración.
  * **`x = 1000`:**
    * `y=1..99`: **99 Aciertos**.
    * `y=100` (`S2` = `NT`): **Fallo**, pasa a `WT` (`10`).
    * `S1` (`NT`): en `WT` predice `T` $\rightarrow$ **Fallo**, pasa a `WN` (`01`).
    * Total en `x=1000`: 99 aciertos y **2 fallos**.
* **Resumen:** Fallos totales = $999 \times 1 + 2 = \mathbf{1\,001}$ fallos (¡casi la mitad que en `a`!). Aciertos = $101\,000 - 1\,001 = \mathbf{99\,999}$.

  $$
  \%\text{\'Exito} = \frac{99\,999}{101\,000} \times 100 = \mathbf{99{,}01\ \%}
  $$
