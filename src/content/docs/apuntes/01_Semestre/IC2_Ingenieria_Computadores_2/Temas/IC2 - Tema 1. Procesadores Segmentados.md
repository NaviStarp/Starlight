---
title: IC2 - Tema 1. Procesadores Segmentados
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
  - tema1
  - segmentacion
  - tomasulo
---

# Tema 1. Procesadores Segmentados

:::note[Peso en el Examen (Guía de Estudio y Análisis 2022–2026)]
**Problema 1 de TODOS los exámenes (100 % de las convocatorias, 3–4 puntos):** Consiste siempre en dibujar los **cronogramas de ejecución** de un fragmento de código en la **ASG de 5 etapas** bajo dos supuestos (a: todas las `EX` de 1 ciclo; b: `MULT` —y a veces `ADD`— con `EX` de 2 o 3 ciclos), con interbloqueo entre etapas, sin adelantamiento ni reorganización, lectura/escritura simultánea en banco de registros y (frecuentemente) un `JUMP` con actualización del `CP`.
:::

***

## 1. Procesadores RISC frente a Procesadores CISC

La evolución arquitectónica desde los años 60–70 (CISC) hacia los años 80 (RISC: Patterson *RISC-1*, Hennessy *MIPS*) estuvo marcada por la **regla 80/20**: el 80 % del tiempo de proceso se consume en apenas el 20 % de las instrucciones (cargas, almacenamientos y saltos). Como la velocidad del procesador creció mucho más rápido que la de la memoria principal, el objetivo pasó a ser reducir accesos a memoria y facilitar la segmentación.

| Característica                   | CISC (*Complex Instruction Set Computer*)                                | RISC (*Reduced Instruction Set Computer*)                                   |
| :------------------------------- | :----------------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| **Repertorio de instrucciones**  | Grande, complejo, muchas instrucciones especializadas                    | Reducido, instrucciones simples y frecuentes                                |
| **Formato de instrucción**       | Longitud variable; muchos modos de direccionamiento                      | Longitud fija (ej. **32 bits** en ASG); pocos modos                         |
| **Acceso a memoria**             | Arquitectura memoria-memoria o registro-memoria                          | Arquitectura **registro-registro (*load/store*)**: solo `LD` y `SD`         |
| **Unidad de Control**            | **Microprogramada** (ROM de control; $\ge 1$ ciclo por microinstrucción) | **Cableada** (*hardwired*); ejecución en 1 ciclo base                       |
| **Banco de registros**           | Pocos registros                                                          | Muchos registros de propósito general (32+32 en ASG)                        |
| **Papel del compilador**         | Sencillo (el hardware hace el trabajo complejo)                          | **Crítico**: descompone operaciones, planifica y evita riesgos              |
| **N.º de instrucciones ($N_I$)** | Menor $N_I$ por programa                                                 | Mayor $N_I$, pero menor CPI y ciclo más corto $\Rightarrow$ mayor velocidad |

:::note[Ventajas clave de RISC (Pregunta clásica de autoevaluación)]


1. Mayor velocidad de ejecución.
2. Menor área de silicio para la unidad de control $\Rightarrow$ más espacio para **registros y memoria caché**.
3. Lógica de control más simple $\Rightarrow$ diseño más fácil y fiable.
4. Máquinas más compactas y con **menor consumo**.
5. Facilita la **segmentación** y la explotación del paralelismo a nivel de instrucción (ILP).
6. Reduce accesos a memoria manteniendo operandos en registros.

:::

***

## 2. Clasificación de las Arquitecturas Paralelas

Existen dos vías hardware para lograr paralelismo:

1. **Replicación de elementos:** multiprocesadores, canales de E/S, procesadores superescalares, VLIW, matriciales.
2. **Segmentación de cauce (*pipelining*):** dividir un elemento en etapas independientes que trabajan simultáneamente sobre instrucciones o datos distintos.

### 2.1 Taxonomía de Flynn (Flujos de Instrucciones FI y Flujos de Datos FD)

| Clase    |     Flujos     | Hardware         | Ejemplos / Paralelismo que explota                                                                  |
| :------- | :------------: | :--------------- | :-------------------------------------------------------------------------------------------------- |
| **SISD** |   1 FI, 1 FD   | 1 UC, 1 UP       | Uniprocesador secuencial clásico                                                                    |
| **SIMD** |  1 FI, $n$ FD  | 1 UC, $n$ UPs    | Procesadores **vectoriales**, **matriciales** (*array*) y **sistólicos** (**paralelismo de datos**) |
| **MIMD** | $n$ FI, $n$ FD | $n$ UCs, $n$ UPs | Multiprocesadores (SMP, NUMA, COMA) y multicomputadores (**paralelismo funcional** o **SPMD**)      |
| **MISD** |  $n$ FI, 1 FD  | $n$ UCs, 1 FD    | No existen máquinas comerciales específicas (emulable con MIMD sincronizado)                        |

### 2.2 Tipos y Niveles de Paralelismo (Granularidad)

* **Paralelismo de datos:** una misma operación/instrucción se ejecuta en paralelo sobre distintos datos (SIMD, o MIMD ejecutando **SPMD** — *Single Program Multiple Data*).
* **Paralelismo funcional:** distintas funciones, bloques o instrucciones se ejecutan en paralelo. Por granularidad (de más fina a más gruesa):
  1. **Nivel de instrucción / operación (ILP)** *(granularidad más fina)*: segmentados, superescalares, VLIW *(no cubierto por Flynn)*.
  2. **Nivel de bucle** *(granularidad fina-media)*.
  3. **Nivel de funciones** *(granularidad media)*.
  4. **Nivel de programas** *(granularidad más gruesa)*.

### 2.3 Alternativas Hardware para Explotar ILP

* **No segmentado:** cada instrucción tarda $nT$; productividad $1/(nT)$.
* **Segmentado:** cada instrucción pasa por $n$ etapas de duración $T$; productividad ideal **$1/T$** (ganancia teórica $n$).
* **Superescalar:** emite múltiples instrucciones por ciclo en paralelo (misma frecuencia $1/T$) $\Rightarrow$ **reduce el CPI** ($<1$).
* **Supersegmentado (*superpipelined*):** divide cada etapa en subetapas más cortas (ej. $T/2$) $\Rightarrow$ **aumenta la frecuencia de reloj**, manteniendo $\text{CPI} \approx 1$.

***

## 3. Evaluación y Mejora del Rendimiento

* **Tiempo de CPU:**

  $$
  T_{\text{CPU}} = N_I \cdot \text{CPI} \cdot T_{\text{ciclo}} = N_I \cdot \frac{\text{CPI}}{f}
  $$

  donde $N_I$ es el número de instrucciones máquina, $\text{CPI}$ los ciclos medios por instrucción y $T_{\text{ciclo}} = 1/f$.

* **CPI medio:**

  $$
  \text{CPI} = \frac{\text{Ciclos del programa}}{N_I} = \frac{\sum_{i=1}^{n} N_{I_i} \cdot \text{CPI}_i}{N_I}
  $$

* **Por emisiones / operaciones:**

  $$
  T_{\text{CPU}} = N_I \cdot \left(\frac{\text{CPE}}{\text{IPE}}\right) \cdot T_{\text{ciclo}} \qquad T_{\text{CPU}} = \left(\frac{N_{\text{operaciones}}}{\text{OP}_{\text{instrucción}}}\right) \cdot \text{CPI} \cdot T_{\text{ciclo}}
  $$

  *(Ej.: SIMD con 4 UPs tiene $\text{OP}_{\text{instrucción}} = 4$; VLIW con 2 ops/instr tiene $\text{OP}_{\text{instrucción}} = 2$).*

* **MIPS y MFLOPS:**

  $$
  \text{MIPS} = \frac{N_I}{T_{\text{CPU}} \cdot 10^6} = \frac{f}{\text{CPI} \cdot 10^6} \qquad \text{MFLOPS} = \frac{N_{\text{ops. coma flotante}}}{T_{\text{CPU}} \cdot 10^6}
  $$

  *(¡Cuidado! Los MIPS dependen del repertorio ISA y pueden ser inversamente proporcionales al rendimiento real entre RISC y CISC).*

* **Factor de aceleración (*Speedup*):**

  $$
  S_p = \frac{\text{Rendimiento}_{\text{mejorada}}}{\text{Rendimiento}_{\text{original}}} = \frac{T_{\text{CPU\_original}}}{T_{\text{CPU\_mejorada}}}
  $$

* **Ley de Amdahl:** Si un recurso se acelera por un factor $p$ y **$f$ es la fracción del tiempo de ejecución original en la que NO puede aplicarse la mejora**:

  $$
  T_p = f \cdot T_1 + (1 - f)\frac{T_1}{p} \implies S_p \le \frac{p}{1 + f(p - 1)} \qquad \lim_{p \to \infty} S_p = \frac{1}{f}
  $$

***

## 4. Características de los Procesadores Segmentados

* **Profundidad ($n$):** número de etapas del cauce.
* **Equilibrado:** todas las etapas deben durar lo mismo; la etapa más lenta fija el $T_{\text{ciclo}}$ mínimo, más el retardo de los **cerrojos o buffers inter-etapa** (ej. libro Fig. 1.16: etapas de $40\text{--}60\text{ ns}$ suman $250\text{ ns}$ sin segmentar; segmentado = $(60 + 5)\text{ ns} \times 5 = 325\text{ ns}$ por instrucción).
* **Cauce lineal:** la subetapa $T_j$ no empieza hasta que terminan todas las $T_i$ con $i < j$.
* **Latencia vs. Productividad (*throughput*):** la segmentación **NO reduce la latencia individual** de una instrucción (suele aumentarla ligeramente por equilibrado y cerrojos), sino que **multiplica la productividad** (idealmente 1 instrucción terminada por ciclo).

***

## 5. Arquitectura Segmentada Genérica (ASG)

### 5.1 Repertorio de Instrucciones y Registros

* **Arquitectura:** RISC didáctica de longitud fija (**32 bits**), tipo **registro-registro (*load/store*)**, formato de 3 operandos `CO OPd, OP1, OP2`.
* **Registros:**
  * **32 registros enteros** de 32 bits: `R0..R31`. **`R0` vale siempre `0`**.
  * **32 registros en coma flotante** de simple precisión (32 bits) o pares par-impar de doble precisión (64 bits): **`F0, F2, F4, ..., F30`**.
* **Tipos de instrucciones:**
  1. **Aritmético-lógicas y comparación** (inmediato solo en `OP2`):
     * Enteras: `ADD`, `ADDI`, `SUB`, `SUBI`, `MULT`, `MULTI`, `DIV`, `DIVI`, `AND`, `OR`, `XOR`.
     * Coma flotante: `ADDD`, `ADDDI`, `SUBD`, `SUBDI`, `MULTD`, `MULTDI`, `DIVD`, `DIVDI`.
     * Comparación (pone `1` en LSB de `OPd` y `0` en el resto si se cumple; todo `0` si no): `SGT(I)` (`>`), `SGE(I)` (`>=`), `SLT(I)` (`<`), `SLE(I)` (`<=`).
  2. **Transferencia de datos** (direccionamiento por desplazamiento $\text{DE} = \text{Base} + \text{desp}$; 4 bytes entero, 8 bytes doble):
     * `LD Rd, desp(Rb)` $\rightarrow$ `Rd <- M[Rb + desp]` *(¡Ojo en exámenes: el destino es el primer operando!)*
     * `SD desp(Rb), Rf` $\rightarrow$ `M[Rb + desp] <- Rf` *(¡Ojo: aquí los dos registros `Rb` y `Rf` son LECTURA en `ID`, ninguno escribe en el banco de registros!)*
  3. **Bifurcaciones incondicionales** (siempre efectivas):
     * `JUMP etiqueta` $\rightarrow$ `PC <- etiqueta`
     * `JUMP Rk` $\rightarrow$ `PC <- Rk` *(¡lee `Rk` en `ID`!)*
  4. **Saltos condicionales** (relativos al PC: `PC <- PC + etiqueta`):
     * `BEQZ R3, etiq`, `BNEZ R2, etiq`, `BGT R5, etiq`, `BLT R7, etiq`.

### 5.2 Las 5 Etapas de la ASG y Operaciones Exactas (Figura 1.13)

La ASG separa **I-caché** (etapa `IF`) y **D-caché** (etapa `MEM`) y dispone de un banco de registros multipuerto ($\ge 2$ puertos de lectura en `ID`, $1$ puerto de escritura en `WB`).

| Etapa   | ALU (`ADD`, `MULT`, ...)                              | Carga (`LD`)                                 | Almacenamiento (`SD`)                          | Salto / Bifurcación (`JUMP`, `BNEZ`...)         |
| :------ | :---------------------------------------------------- | :------------------------------------------- | :--------------------------------------------- | :---------------------------------------------- |
| **IF**  | Leer instrucción (I-caché)<br/>Actualizar PC (`PC+4`) | Leer instrucción (I-caché)<br/>Actualizar PC | Leer instrucción (I-caché)<br/>Actualizar PC   | Leer instrucción (I-caché)<br/>Actualizar PC    |
| **ID**  | Decodificar<br/>Leer registros (`OP1, OP2`)           | Decodificar<br/>Leer registro base (`Rb`)    | Decodificar<br/>Leer base (`Rb`) y dato (`Rf`) | Decodificar<br/>Leer registro condición/destino |
| **EX**  | Operación ALU                                         | Generar dirección (`Base+desp`)              | Generar dirección (`Base+desp`)                | Generar dirección y/o calcular condición        |
| **MEM** | *(libre / sin uso de D-caché)*                        | Leer en memoria (D-caché)                    | Escribir en memoria (D-caché)                  | **Actualizar PC** (con destino del salto)       |
| **WB**  | Escribir registro destino                             | Escribir registro destino                    | *(libre)*                                      | *(libre)*                                       |

:::note[Reglas clave de la ASG en examen (¡Imprescindible!)]


1. **Banco de registros en el mismo ciclo (`ID` y `WB`):** Cuando el enunciado indica *"se permite leer y escribir en el banco de registros durante el mismo ciclo"* (todos los exámenes), `WB` escribe en la **primera mitad del ciclo** (flanco de subida) y `ID` lee en la **segunda mitad** (flanco de bajada). Así, si `i_prod` ejecuta `WB` en el ciclo $t$, `i_cons` puede ejecutar `ID` en ese **mismo ciclo $t$** (2 ciclos de burbuja entre `IF` e `ID` —3 ciclos entre `IF`s consecutivos—, en vez de 3 burbujas / 4 ciclos).
2. **Lectura en el mismo ciclo que se actualiza el CP (`JUMP`):** En la Fig. 1.13, `JUMP` actualiza el `PC` en la etapa **`MEM`**. Cuando el enunciado dice *"se puede leer una instrucción en el mismo ciclo que se actualiza el CP"*, la instrucción destino del salto puede ejecutar su **`IF` en el MISMO ciclo en que `JUMP` ejecuta `MEM`** (coincidiendo `ID` del destino con `WB` del `JUMP`). *(Sin esa cláusula, en la Fig. 1.31 del libro el `IF` del destino coincidía con `WB` del salto).*
3. **Exclusividad de etapas `IF`, `ID`, `MEM`, `WB`:** Aunque las instrucciones ALU no accedan a la D-caché en `MEM` ni `SD` escriba en `WB`, **no se pueden solapar dos etapas `MEM`** (ni `IF`, `ID` o `WB`) en el mismo ciclo de reloj (ver Fig. 1.19, p. 33 del libro).

:::

***

## 6. Riesgos en la Segmentación

### 6.1 Riesgos Estructurales

Se producen cuando dos instrucciones necesitan **el mismo recurso físico** en el mismo ciclo:

* **Conflicto en memoria única (I+D):** `MEM` de `LD`/`SD` choca con `IF` de $i+3$. Solución: arquitectura Harvard con **I-caché y D-caché separadas** (como ASG).
* **Conflicto en Unidad Funcional multiciclo (p. ej. `MULT` de 2 o 3 ciclos en `EX`):**
  * Si solo hay **1 UF aritmética**, otra instrucción aritmética (`ADD`/`MULT`) debe esperar detenida en `ID` hasta que la UF quede libre.
  * Si hay **2 UFs aritméticas**, pueden solaparse hasta 2 operaciones aritméticas en `EX` simultáneamente (Fig. 1.19).
  * La **UF de cálculo de direcciones** (`LD`/`SD`) es independiente y puede ejecutarse en `EX` en paralelo con la(s) UF(s) aritmética(s).
* **Conflicto en puerto único de `MEM` (o `WB`):** Si una instrucción en `EX` de 1 ciclo (`SD`, `LD`, `ADD`) termina `EX` a la vez que (o antes que) una `MULT` previa que aún está en `MEM` o acaba de entrar en `MEM`, la posterior **se detiene 1 ciclo antes de `MEM`** porque solo puede haber una instrucción por etapa `MEM` (Fig. 1.19, p. 33).

### 6.2 Riesgos por Dependencias de Datos

Dadas $i$ antes que $j$ en el orden del programa:

* **RAW (*Read After Write*, dependencia verdadera):** $j$ intenta leer un registro antes de que $i$ lo escriba. **Único riesgo de datos en la ASG básica en orden** (porque `ID` siempre precede a `WB`).
* **WAR (*Write After Read*, antidependencia):** $j$ escribe antes de que $i$ lea. Imposible en ASG básica; aparece en ejecución desordenada.
* **WAW (*Write After Write*, dependencia de salida):** $j$ escribe antes de que $i$ escriba. Imposible en ASG básica; aparece en cauces desordenados o con múltiples puntos de escritura.
* *(RAR no es ningún riesgo).*
* También existen **dependencias de datos en memoria** (si `SD` y `LD` acceden a la misma dirección efectiva).

**Tres técnicas frente a riesgos RAW:**

1. **Reorganización de código / inserción de `NOP`s (compilador):** Sin doble acceso al banco de registros requiere 3 `NOP`s entre productor y consumidor dependiente (4 ciclos entre `IF`s); con doble acceso `WB`/`ID`, requiere **2 `NOP`s** (3 ciclos entre `IF`s).
2. **Interbloqueo entre etapas (*stalling* hardware, Fig. 1.27):**
   * El hardware detecta el riesgo RAW y **detiene la instrucción consumidora en `IF`** (no avanza a `ID`) hasta el ciclo en que la productora ejecuta `WB` (con doble acceso) o al ciclo siguiente (sin doble acceso).
   * Como la consumidora no abandona `IF`, **todas las instrucciones posteriores quedan detenidas antes de entrar en `IF`** hasta que la consumidora entre en `ID`.
3. **Adelantamiento (*Bypass / Forwarding*, Fig. 1.28–1.29):**
   * Añade multiplexores en las entradas de la ALU y una *lógica de bypass* que compara el registro destino (`Rd`) de la instrucción que sale de `EX` con los fuentes (`Rf1, Rf2`) de la que entra en `EX`.
   * Elimina los ciclos de espera entre operaciones ALU consecutivas (`EX -> EX`), pero **un `LD` seguido inmediatamente de una instrucción dependiente sigue requiriendo 1 ciclo de parada** (el dato leído de D-caché no existe hasta el final de `MEM`, luego `MEM -> EX` necesita 1 burbuja).

### 6.3 Riesgos de Control

Se deben a saltos condicionales (`BEQZ`, `BNEZ`...) y bifurcaciones (`JUMP`). En la ASG estándar:

* La condición y dirección destino se calculan en **`EX`**.
* El **`PC` se actualiza en `MEM`**:
  * Comportamiento clásico del libro (Fig. 1.31): `IF` siguiente se lee especulativamente y se descarta; la instrucción destino entra en `IF` en el ciclo de `WB` del salto (**3 ciclos de penalización**).
  * Con la regla explícita de examen (*"leer una instrucción en el mismo ciclo que se actualiza el CP"*): la instrucción destino entra en `IF` en el ciclo de **`MEM` del salto** (**2 ciclos de penalización**).

**Soluciones estáticas a los riesgos de control:**

1. **Insertar 3 `NOP`s** tras cada salto (Fig. 1.33).
2. **Salto retardado (*Delayed Branch*, Fig. 1.34):** El compilador rellena los **3 huecos de retardo** con instrucciones útiles independientes que se ejecutan siempre (se tome o no el salto).
3. **Predecir como no efectivo (*Predict Not Taken*, Fig. 1.35):** Se continúan captando/ejecutando secuencialmente $i+1, i+2, i+3$ sin alterar el *estado de la máquina* (`PC`, registros, memoria). Si el salto **no es efectivo**, penalización = **0 ciclos**; si **es efectivo**, se anulan y se paga la penalización (3 ciclos).
4. **Adelantar la resolución del salto a `ID` (Fig. 1.36):** Añadir comparador y sumador en `ID` reduce la penalización de salto efectivo de 3 ciclos a **1 ciclo**.

***

## 7. Planificación Dinámica: Algoritmo de Tomasulo

La planificación estática detiene todo el cauce tras un bloqueo RAW. La **planificación dinámica** divide `ID` en dos etapas:

* **`ID` (Decodificación):** decodifica y comprueba riesgos estructurales (si hay estación de reserva libre).
* **`II` (Emisión / *Instruction Issue*):** espera sin detener a las demás hasta resolver riesgos RAW y envía a ejecución **fuera de orden (*Out-of-Order*)** en cuanto los operandos están listos.

### 7.1 Estructura de la Unidad de Coma Flotante (IBM 360/91 modificada, Fig. 1.38)

* **FLOS (*Floating Point Operation Stack*):** cola de instrucciones FP; distribuye en orden a las **Estaciones de Reserva (RS)**.
* **Unidades Funcionales y Estaciones de Reserva:**
  * **SUMA:** 3 RS con identificadores **`01, 02, 03`**.
  * **MULT/DIV:** 2 RS con identificadores **`04, 05`**.
  * Cada RS almacena: `ID`, `etiqueta_1`, `operando_1`, `etiqueta_2`, `operando_2`. Si el operando ya está disponible, `etiqueta = 00` y `operando` guarda el valor; si no, `etiqueta` guarda el `ID` de la RS (o buffer `FB`) que lo producirá.
* **FR (*Floating Registers*, `F0, F2, F4, F6...`):** cada registro tiene `bitOc.` (ocupado: `SI`/`NO`), `etiqueta` (ID de la última RS que escribirá en él) y `dato`.
* **FB (*Floating Buffers*, 6)** y **SDB (*Store Data Buffers*, 3):** buffers para cargas y almacenamientos en memoria.
* **CDB (*Common Data Bus*):** bus común al que las UFs vuelcan `(dato, etiqueta)`. Todas las RS, FR y SDB escuchan el CDB (*snooping*) y capturan el dato si coincide su `etiqueta`.

:::note[Cómo elimina Tomasulo los riesgos WAR y WAW]
Mediante **renombramiento implícito con etiquetas de RS**. Si `i3` sobrescribe `F4` mientras `i2` aún espera el valor antiguo de `F4` producido por `i1` (`01`), `i2` ya guardó la etiqueta `01` en su RS y `FR[F4]` actualiza su etiqueta a `02`. Cuando `i1` difunde `(01, valor)` por el CDB, `i2` lo recoge, pero `FR[F4]` lo ignora porque ahora espera `02` (evita **WAW** y **WAR**).
:::

### 7.2 Reglas de Traza del Algoritmo de Tomasulo (Fig. 1.39 y A1.14–A1.15)

1. En cada ciclo, la FLOS distribuye hasta 2 instrucciones en orden a RS libres (aunque sus operandos no estén listos).
2. Una instrucción con operandos listos (`00`) puede **empezar a ejecutarse en el mismo ciclo** en que entra a la RS (si la UF está libre).
3. Latencias habituales en libro: `ADDD = 2 ciclos`, `MULTD = 3 ciclos` (o 4 en A1.15).
4. En el **último ciclo** de ejecución, la UF difunde `(etiqueta, dato)` por el **CDB**; las instrucciones dependientes que reciben ese dato pueden **empezar a ejecutarse en el ciclo siguiente**.

***

## 8. 🎯 Enfoque de Examen: Cómo Resolver el Problema 1 (Cronograma ASG)

### 8.1 Algoritmo infalible paso a paso

Para cada instrucción $i_k$ en orden de ejecución, anota sus **registros leídos (`ID`)** y su **registro escrito (`WB`)**:

| Tipo de instrucción                  | Lectura en `ID`        | Escritura en `WB`                  | UF usada en `EX`            |
| :----------------------------------- | :--------------------- | :--------------------------------- | :-------------------------- |
| `ADD Rd, R1, R2` / `MULT Rd, R1, R2` | `R1`, `R2`             | `Rd`                               | UF Aritmética (`+`/`*`)     |
| `LD Rd, desp(Rb)`                    | `Rb`                   | `Rd`                               | UF Direccionamiento         |
| `SD desp(Rb), Rf`                    | `Rb`, `Rf` *(¡ambos!)* | *(ninguno)*                        | UF Direccionamiento         |
| `JUMP Rk`                            | `Rk`                   | *(ninguno; actualiza CP en `MEM`)* | UF Direccionamiento / Salto |

**Reglas de avance ciclo a ciclo (para cada $i_k$):**

1. **`IF_k`:** Empieza en $\max(\text{ciclo}(IF_{k-1}) + 1,\ \text{ciclo}(ID_{k-1}))$. *(Si $i_{k-1}$ estuvo detenida en `IF`, $i_k$ no puede empezar `IF` hasta el ciclo en que $i_{k-1}$ entra en `ID`)*.
   * **Caso `JUMP` en $i_s$:** La instrucción secuencial $i_{s+1}$ entra en `IF` en $\text{ciclo}(ID_s)$ y queda **anulada** (no avanza a `ID`). La instrucción **destino** $i_{\text{dest}}$ entra en `IF` en **`ciclo(MEM_s)`** *(por la regla del examen: "se puede leer una instrucción en el mismo ciclo que se actualiza el CP")*.
2. **`ID_k`:** No puede empezar antes de $\text{ciclo}(IF_k) + 1$, ni antes de $\text{ciclo}(ID_{k-1}) + 1$.
   * **Comprobación RAW:** Busca la última instrucción anterior $i_p$ que **escriba** alguno de los registros que $i_k$ **lee** en `ID`.

   * Gracias a *"leer y escribir en el banco de registros en el mismo ciclo"*, **`ID_k` puede coincidir con `WB_p`**:

     $$
     \text{ciclo}(ID_k) \ge \text{ciclo}(WB_p)
     $$

   * Mientras $i_k$ espera a `WB_p`, $i_k$ permanece **detenida en `IF`** (se dibujan bloques rayados/guiones entre `IF_k` e `ID_k`).
3. **`EX_k`:** Empieza cuando $i_k$ sale de `ID_k` ($\text{ciclo}(ID_k) + 1$) **Y** la UF correspondiente está libre:
   * Si hay **1 UF aritmética**, dos instrucciones aritméticas no pueden ocupar `EX` en el mismo ciclo (la segunda se detiene en `ID` —guiones entre `ID` y `EX`— y además retrasa `ID` de la siguiente).
   * Si hay **2 UFs aritméticas**, pueden solaparse hasta 2 `EX` aritméticas simultáneas.
   * Una `LD`/`SD` usa la **UF de direccionamiento**, así que **sí puede solaparse** su `EX` con una `EX` aritmética (siempre que $i_k$ haya podido entrar en `ID` en el ciclo previo).
4. **`MEM_k`:** Empieza en $\max(\text{ciclo\_fin}(EX_k) + 1,\ \text{ciclo}(MEM_{\text{prev}}) + 1)$.
   * **¡Trampa clásica del apartado b)!** Si $i_{k-1}$ (`MULT` de 2 o 3 ciclos) tarda más en `EX` y $i_k$ (`LD`/`SD`/`ADD` de 1 ciclo) la alcanza o empata al salir de `EX`, **`MEM` es etapa única y NO puede solaparse**: $i_k$ debe esperar 1 ciclo antes de `MEM_k`.
5. **`WB_k`:** Empieza en $\max(\text{ciclo}(MEM_k) + 1,\ \text{ciclo}(WB_{\text{prev}}) + 1)$ *(por exclusividad de etapa `WB`)*.

:::note[Trampas que se repiten en los 14 exámenes]


* **Trampa 1 (`SD`):** En `SD 4(R8), R5` (2025_Junio), **AMBOS** `R8` y `R5` se leen en `ID` (si una instrucción anterior escribió `R8` o `R5`, `SD` sufre riesgo RAW). Y `SD` **NO** escribe en ningún registro en `WB`.
* **Trampa 2 (`LD` antes de `JUMP`):** En `2022_Junio`, `2023_Junio`, `2024_Junio-2`, `2024_Septiembre` y `2025_Junio`, justo antes de `JUMP Rk` hay un `LD Rk, ...`. El `JUMP` se detiene por RAW en `IF` hasta el `WB` del `LD`, y solo después ejecuta `ID -> EX -> MEM (actualiza CP)`.
* **Trampa 3 (`ADD` de 2 ciclos en 2025_Junio y 2025_Junio-2):** Lee bien el apartado b): en `2025_Junio` y `2025_Junio-2` dice *"la etapa EX de las instrucciones de **suma y de multiplicación** necesitan ahora de dos ciclos"*, ¡no solo `MULT`!

:::

***

### 8.2 Ejemplo Resuelto de Examen: `2025_Junio` (Problema 1)

**Código:**

```text
i1:  MULT R5, R4, R3   ; Lee R4, R3 | Escribe R5 (Arith)
i2:  SD   4(R8), R5    ; Lee R8, R5 | No escribe (Addr)  -> RAW(R5) con i1
i3:  ADD  R2, R5, R8   ; Lee R5, R8 | Escribe R2 (Arith) -> RAW(R5) con i1 (ya cumplido al avanzar i2)
i4:  LD   R5, 8(R2)    ; Lee R2     | Escribe R5 (Addr)  -> RAW(R2) con i3
i5:  LD   R7, 8(R5)    ; Lee R5     | Escribe R7 (Addr)  -> RAW(R5) con i4
i6:  JUMP R7           ; Lee R7     | Act. CP en MEM     -> RAW(R7) con i5; salta a i10
i7:  MULT R1, R8, R6   ; (Anulada tras IF por JUMP)
...
i10: MULT R4, R3, R2   ; Lee R3, R2 | Escribe R4 (Arith)
i11: ADD  R7, R1, R6   ; Lee R1, R6 | Escribe R7 (Arith)
```

#### Apartado a) `EX` = 1 ciclo para todas, 2 UFs (1 Arith + 1 Addr)

* `i1`: `c1:IF, c2:ID, c3:EX, c4:MEM, c5:WB` (escribe `R5` en **c5**).
* `i2` (`RAW` en `R5` con `i1`): `c2:IF`, detenida en `c3, c4`, entra en `ID` en **c5** (`= WB1`), `c6:EX, c7:MEM, c8:WB`.
* `i3` (detenida antes de `IF` mientras `i2` está en `IF`; lee `R5` que ya se escribió en c5): `c5:IF, c6:ID, c7:EX, c8:MEM, c9:WB` (escribe `R2` en **c9**).
* `i4` (`RAW` en `R2` con `i3`): `c6:IF`, detenida `c7, c8`, `c9:ID (= WB3)`, `c10:EX, c11:MEM, c12:WB` (escribe `R5` en **c12**).
* `i5` (`RAW` en `R5` con `i4`): `c9:IF`, detenida `c10, c11`, `c12:ID (= WB4)`, `c13:EX, c14:MEM, c15:WB` (escribe `R7` en **c15**).
* `i6` (`JUMP R7`, `RAW` en `R7` con `i5`): `c12:IF`, detenida `c13, c14`, `c15:ID (= WB5)`, `c16:EX, c17:MEM (actualiza CP), c18:WB`.
* `i7`: `c15:IF` (captada especulativamente, **anulada** al conocerse `JUMP`).
* `i10`: Lee instrucción en el mismo ciclo que `i6` actualiza `CP` (**c17**): `c17:IF, c18:ID, c19:EX, c20:MEM, c21:WB`.
* `i11`: `c18:IF, c19:ID, c20:EX, c21:MEM, c22:WB` $\implies$ **Total: 22 ciclos**.

```text
Ciclo: 1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22
i1:   IF ID EX ME WB
i2:      IF -- -- ID EX ME WB
i3:               IF ID EX ME WB
i4:                  IF -- -- ID EX ME WB
i5:                           IF -- -- ID EX ME WB
i6:                                    IF -- -- ID EX ME WB
i7:                                             IF xx
i10:                                                  IF ID EX ME WB
i11:                                                     IF ID EX ME WB
```

*(Leyenda: `ME = MEM`, `-- = detención/burbuja`, `xx = instrucción descartada por salto`)*

#### Apartado b) `ADD` y `MULT` con `EX` = 2 ciclos; 3 UFs (2 Arith + 1 Addr)

* `i1` (`MULT`, 2c en EX): `c1:IF, c2:ID, c3-c4:EX, c5:MEM, c6:WB` (escribe `R5` en **c6**).
* `i2` (`SD`, RAW `R5` con `i1`): `c2:IF`, detenida `c3, c4, c5`, `c6:ID (= WB1)`, `c7:EX, c8:MEM, c9:WB`.
* `i3` (`ADD`, 2c en EX): `c6:IF, c7:ID` (¡`EX` de `i2` en c7 es de direccionamiento y no bloquea `ID` de `i3`!), `c8-c9:EX, c10:MEM, c11:WB` (escribe `R2` en **c11**).
* `i4` (`LD`, RAW `R2` con `i3`): `c7:IF`, detenida `c8, c9, c10`, `c11:ID (= WB3)`, `c12:EX, c13:MEM, c14:WB` (escribe `R5` en **c14**).
* `i5` (`LD`, RAW `R5` con `i4`): `c11:IF`, detenida `c12, c13`, `c14:ID (= WB4)`, `c15:EX, c16:MEM, c17:WB` (escribe `R7` en **c17**).
* `i6` (`JUMP R7`, RAW `R7` con `i5`): `c14:IF`, detenida `c15, c16`, `c17:ID (= WB5)`, `c18:EX, c19:MEM (actualiza CP), c20:WB`.
* `i7`: `c17:IF` (anulada).
* `i10` (`MULT`, 2c en EX): `c19:IF (= MEM6), c20:ID, c21-c22:EX, c23:MEM, c24:WB`.
* `i11` (`ADD`, 2c en EX): `c20:IF, c21:ID`. Como hay **2 UFs aritméticas**, `EX` de `i11` puede empezar en **c22** solapándose con el 2.º ciclo `EX` de `i10` (`c22-c23:EX`), `c24:MEM, c25:WB` $\implies$ **Total: 25 ciclos**.

```text
Ciclo: 1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25
i1:   IF ID EX EX ME WB
i2:      IF -- -- -- ID EX ME WB
i3:                  IF ID EX EX ME WB
i4:                     IF -- -- -- ID EX ME WB
i5:                                 IF -- -- ID EX ME WB
i6:                                          IF -- -- ID EX ME WB
i7:                                                   IF xx
i10:                                                        IF ID EX EX ME WB
i11:                                                           IF ID EX EX ME WB
```

*(Nota: observa en `i10` e `i11` cómo `c22` tiene simultáneamente `EX` de `i10` y `EX` de `i11`, y luego `i10` pasa a `MEM` en `c23` y `i11` a `MEM` en `c24` sin colisión).*
