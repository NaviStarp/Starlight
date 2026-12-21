---
title: Clase 19.10.2026 — Rendimiento, Segmentación y Riesgos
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
  - segmentacion
---

# Clase 19.10.2026 — Rendimiento, Segmentación y Riesgos

:::note[Aclaración de contenido y nemónicos]
Estos apuntes tratan **Rendimiento, Segmentación y Riesgos** (no la comparativa RISC vs. CISC). Los nemónicos genéricos/MIPS de clase equivalen en la **ASG del libro oficial** a: `LW` → `LD`, `SW` → `SD`, `BEQ`/`BNE` → `BEQZ`/`BNEZ`, `SUM` → `ADD`, `SALTO` → `JUMP`.
:::

## 1. Métrica de Rendimiento: El Criterio del Tiempo

En el diseño de procesadores, la métrica reina no es únicamente la frecuencia de reloj en bruto, sino el **tiempo de ejecución** necesario para completar un programa:

$$
\text{Tiempo de CPU} = \text{N.}^{\text{o}}\text{ de Instrucciones} \times \text{CPI} \times \text{Periodo de reloj } (T_{\text{ciclo}})
$$

* **CPI (Ciclos Por Instrucción):** En procesadores monociclo el CPI es 1, pero el ciclo debe ser muy largo para acomodar la instrucción más lenta.

* **Objetivo de la segmentación (*pipelining*):** Mantener el CPI lo más cercano posible a 1 mientras se reduce drásticamente el tiempo de ciclo ($T_{\text{ciclo}}$), aumentando la frecuencia de reloj y el caudal de trabajo (*throughput*).

## 2. Concepto de Segmentación (*Pipelining*)

La segmentación funciona como una **cadena de montaje industrial**: no reduce el tiempo que tarda una sola instrucción en ejecutarse de principio a fin (latencia individual), sino que **aumenta el número de instrucciones completadas por unidad de tiempo** (rendimiento global o *throughput*).

Se descompone la ejecución de cualquier instrucción en un número fijo de etapas (típicamente 5 en el modelo clásico):

1. **IF (*Instruction Fetch*):** Búsqueda de la instrucción en la memoria de instrucciones apuntada por el contador de programa ($PC$).

2. **ID (*Instruction Decode / Register Fetch*):** Decodificación del código de operación y lectura de los operandos fuente desde el banco de registros.

3. **EX (*Execution / Address Calculation*):** Ejecución en la ALU (operaciones aritmético-lógicas, cálculo de direcciones efectivas o comprobación de condiciones de salto).

4. **MEM (*Memory Access*):** Acceso a la memoria de datos (`load`/`store`) y **actualización del `PC`** en instrucciones de salto (Fig. 1.13 del libro oficial).

5. **WB (*Write Back*):** Escritura del resultado final de vuelta en el registro destino del banco de registros.

:::note
Cada fase dura 1 ciclo, salvo en operaciones multiciclo (`MULT`, coma flotante), donde la fase `EX` puede tardar $N$ ciclos.
:::

## 3. Formato del repertorio de instrucciones (ISA) y operaciones básicas

* Formato general de instrucción de 3 operandos:
  `NEM A, B, C` $\equiv A \leftarrow \text{NEM}(B, C)$. El primer operando ($A$) actúa como registro de destino, mientras que $B$ y $C$ son los operandos fuente.
* Operaciones aritméticas e inmediatos:
  * Con registros: `SUM R1, R2, R3` realiza $R1 \leftarrow R2 + R3$.
  * Con valores constantes: `ADDI` permite sumar un valor numérico directo (inmediato) en vez de requerir dos registros.
* Direccionamiento a memoria y tipos de operandos:
  * `NEM A, B, (C)` indica direccionamiento indirecto/base a memoria a través de un registro puntero `(C)`, a menudo acompañado de desplazamientos inmediatos como `,#4`.
  * Distinción entre bancos de registros enteros ($R$) y registros de coma flotante ($F$), los cuales codifican números según el estándar IEEE 754 (Signo, Exponente y Mantisa).
* Instrucciones de comparación y bifurcación:
  * `COMP R1, R2, R3`: Evalúa la condición entre $R2$ y $R3$, guardando un valor booleano ($1$ o $0$) en el registro destino $R1$.
  * `SALTO`: Instrucciones de salto condicional utilizadas para implementar estructuras de control y bucles (por ejemplo, iteraciones con decremento $i - 1$ hasta comprobar la condición de parada en cero).

## 4. Arquitectura (ISA) frente a Organización

* **ISA (*Instruction Set Architecture*):** Es la interfaz visible para el programador y el compilador. Define el repertorio de instrucciones:

  * **Operaciones aritmético-lógicas:** `ADD`, `SUB`, `AND`, `OR`... (ej. `ADD R1, R2, R3`, equivalente a $R1 \leftarrow R2 + R3$).

  * **Manipulación y transferencia de datos:** Carga y almacenamiento en memoria (`LW`, `SW`).

  * **Control de flujo:** Saltos incondicionales (`JUMP`) y condicionales (`BEQ`, `BNE`).

* **Microarquitectura / Organización interna:** El hardware que implementa ese repertorio, dividido en dos grandes bloques:

  * **Camino de datos (*Datapath*):** Banco de registros de propósito general, Unidad Aritmético-Lógica (ALU), memorias y los **registros inter-etapa** (IF/ID, ID/EX, EX/MEM, MEM/WB) que almacenan los resultados intermedios de cada ciclo.

  * **Unidad de Control:** Genera las señales de control (multiplexores, escrituras en registro/memoria, operación de la ALU) que coordinan la transferencia de datos en cada etapa.

## 5. Transferencias entre Registros (RTL)

$$
R1 \leftarrow R2 + R3
$$

Describe la transferencia a nivel de registros (*Register Transfer Level*):

* En la etapa **ID**, el banco de registros lee el contenido de $R2$ y $R3$.

* En la etapa **EX**, la ALU realiza la suma $R2 + R3$.

* En la etapa **WB**, el resultado se escribe físicamente en el registro destino $R1$.

## 6. Riesgos Estructurales (*Structural Hazards*)

Surgen cuando dos o más instrucciones que se encuentran en diferentes etapas del cauce intentan utilizar el **mismo recurso físico de hardware de forma simultánea** en el mismo ciclo de reloj.

### Ejemplos clásicos

* **Conflicto en memoria (Arquitectura Princeton/Von Neumann con un único bus de memoria):**

  * La etapa **IF** (*Instruction Fetch*) necesita leer una instrucción de la memoria.

  * Al mismo tiempo, una instrucción previa en la etapa **MEM** (*Memory Access*) necesita leer o escribir un dato (`LW` o `SW`).

  * Si solo existe un puerto de acceso a la memoria física, ambas etapas compiten por el mismo recurso.

* **Conflicto en el banco de registros:**

  * Una instrucción en la etapa **WB** (*Write Back*) escribe su resultado en un registro.

  * Al mismo tiempo, otra instrucción en la etapa **ID** (*Instruction Decode*) lee operandos de dos registros.

### Soluciones

1. **Duplicación de recursos:**

   * **Estructura Harvard:** Separar las memorias (o cachés de nivel 1) en **Caché de Instrucciones (I-Cache)** y **Caché de Datos (D-Cache)**. De este modo, IF y MEM leen y escriben en memorias físicamente independientes.

   * **Banco de registros multipuerto:** Diseñar el banco con 2 puertos de lectura independientes y 1 puerto de escritura simultáneo.

2. **Escritura y lectura en medio ciclo:**

   * El banco de registros se configura para que las escrituras (**WB**) se hagan en la primera mitad del ciclo de reloj (flanco de subida) y las lecturas (**ID**) en la segunda mitad (flanco de bajada), evitando conflictos en el mismo ciclo.

3. **Parada (*Stall*):**

   * Si no hay hardware duplicado, la etapa de control detiene la instrucción más reciente (introduciendo una burbuja en el cauce) hasta que el recurso quede libre.

## 7. Riesgos de Datos (*Data Hazards*)

Ocurren cuando una instrucción depende del resultado de una instrucción anterior que todavía no ha finalizado su ejecución o no ha escrito el valor definitivo en el banco de registros.

### Clasificación teórica de dependencias de datos

Aunque en un procesador segmentado básico en orden el problema crítico es el primero, existen tres tipos formales:

1. **RAW (*Read After Write* / Dependencia verdadera):**

   * Una instrucción posterior intenta leer un registro antes de que una anterior escriba el nuevo valor.

   * *Ejemplo:*

     ```asm
     ADD R1, R2, R3    ; R1 se calcula en EX y se escribe en WB (ciclo 5)
     SUB R4, R1, R5    ; SUB necesita el valor de R1 en ID (ciclo 3) -> ¡DATO OBSOLETO!
     ```

2. **WAR (*Write After Read* / Antidependencia):**

   * Una instrucción posterior intenta sobrescribir un registro antes de que una anterior lo lea. (No ocurre en cauces simples en orden, pero sí en procesadores con ejecución desordenada/*Out-of-Order*).

3. **WAW (*Write After Write* / Dependencia de salida):**

   * Una instrucción posterior escribe en un registro antes de que una instrucción previa lo haga, alterando el orden final de escritura. (Típico en procesadores con etapas de ejecución de duración variable, como operaciones de punto flotante).

### Soluciones para dependencias RAW

* **Cortocircuitos (*Forwarding / Bypassing*):**

  * El dato calculado por la ALU ya existe físicamente al final de la etapa **EX** (guardado en el registro inter-etapa EX/MEM), mucho antes de llegar a **WB**.

  * Mediante multiplexores y un circuito de detección de dependencias, el procesador desvía (*forwarding*) ese resultado directamente a las entradas de la ALU de la siguiente instrucción en el ciclo siguiente, sin esperar a que pase por MEM ni WB.

* **El caso crítico `Load-Use` (Fallo de cortocircuito directo):**

  * Si la instrucción anterior es una carga de memoria:

    ```asm
    LW  R1, 0(R2)     ; El dato NO existe hasta el final de la etapa MEM (ciclo 4)
    ADD R3, R1, R4    ; La ALU necesita R1 al inicio de EX (ciclo 4)
    ```

  * El cortocircuito no puede viajar hacia atrás en el tiempo. Por tanto, es obligatorio introducir **1 ciclo de parada (*stall*) o burbuja**, seguido de un cortocircuito desde la salida de MEM hasta la entrada de EX.

* **Reordenación por software (Compilador):**

  * El compilador detecta la dependencia `Load-Use` y busca instrucciones independientes en el código para colocarlas en medio, aprovechando el ciclo que de otro modo se perdería en una burbuja.

## 8. Riesgos de Control o Bifurcación (*Control Hazards*)

Aparecen debido a las instrucciones de **salto condicional (`BEQ`, `BNE`) o incondicional (`JUMP`)**. La siguiente instrucción a ejecutar depende del resultado de una condición y del cálculo de la dirección de destino del salto (*Branch Target*).

### El problema en el cauce

En la etapa **IF** se debe traer obligatoriamente la siguiente instrucción en cada ciclo ($PC \leftarrow PC + 4$). Sin embargo:

1. La condición del salto no se evalúa hasta `EX` y el `PC` se actualiza en `MEM` (modelo ASG clásico), salvo que se añada hardware dedicado en `ID`.

2. La dirección destino del salto tampoco está disponible de inmediato.

3. Si el salto finalmente se toma, las instrucciones que el procesador trajo preventivamente en los ciclos intermedios son incorrectas y deben descartarse (**anulación / _flush_**), perdiendo ciclos útiles.

### Soluciones

* **Adelanto del cálculo de saltos a la etapa ID:**

  * Se colocan comparadores rápidos y un sumador adicional directamente en la etapa de decodificación (**ID**).

  * Reduce la penalización por salto de 3 ciclos (cuando el `PC` se actualiza en `MEM`) a solo **1 ciclo de penalización**.

* **Ranura de retardo de salto (*Branch Delay Slot*):**

  * Solución arquitectónica histórica (muy típica en MIPS): la instrucción situada inmediatamente después de un salto **siempre se ejecuta**, independientemente de si el salto se toma o no.

  * El compilador se encarga de rellenar esa "ranura de retardo" con una instrucción útil que debía ejecutarse antes del salto.

* **Predicción de saltos (*Branch Prediction*):**

  * **Estática:** Se asume siempre una regla fija (por ejemplo: los saltos hacia atrás en el código siempre se toman —típico en bucles— y los saltos hacia adelante no se toman).

  * **Dinámica:** La CPU incluye tablas de memoria internas (BHT - *Branch History Table*, BTB - *Branch Target Buffer*) que recuerdan el comportamiento pasado de cada instrucción de salto para predecir si en esta iteración se tomará o no. Si la predicción es correcta, no hay pérdida de ciclos; si falla, se descartan las instrucciones erróneas y se paga la penalización.
