---
title: IC2 - Tema 3. Procesadores VLIW y Procesadores Vectoriales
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
  - tema3
  - vliw
  - epic
  - vectoriales
  - simd
---

# Tema 3. Procesadores VLIW y Procesadores Vectoriales

:::note[¿De qué va este tema?]
Los superescalares (Tema 2) pagan un coste altísimo en silicio por planificar en tiempo de ejecución. Este tema explora dos caminos alternativos: en **VLIW / EPIC (Parte I)** el **compilador** organiza de antemano un horario rígido con varias operaciones por ciclo (sin hardware OoO), mientras que en **Procesadores Vectoriales (Parte II)** una sola orden barre **vectores enteros** de datos como un pelotón sincronizado, disparando el rendimiento en cálculo científico y multimedia.

🎧 [Podcast EP03](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/05_podcast/ep03---procesadores-vliw-y-procesadores-vectoriales) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/02_repaso_y_chuletas/ic2_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/00_moc_ic2) · [← Tema 2](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-2-procesadores-superescalares) · [Tema 4 →](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/01_temario/ic2---tema-4-procesamiento-paralelo)

:::

:::note[Peso en el Examen (Guía de Estudio y Análisis 2022–2026)]
**Tema estrella de las convocatorias de Septiembre y muy frecuente en Febrero (Problema 2, 4 puntos):**

* **VLIW (`2023_Septiembre`, `2024_Septiembre`, `2026_Septiembre`):** Conversión a código VLIW, **desenrollamiento de bucles**, **segmentación software** (prólogo/núcleo/epílogo), **planificación de trazas** (bloques básicos + DFC + movimiento), **operaciones con predicado**, **procesamiento especulativo**, cálculo de **OPC, ciclos totales, tamaño en memoria y % de espacio desaprovechado**.
* **Vectoriales (`2022_Septiembre`, `2024_Febrero-2`, `2025_Febrero`, `2025_Febrero-2`, `2025_Septiembre`, `2026_Febrero`):** Análisis de dependencias y renombramiento, traducción de bucles a **código vectorial**, **bancos de memoria y _stride_** (n.º mínimo de bancos, conflictos de banco, gráficas síncrono/asíncrono, % ancho de banda, matrices por filas), y cálculo de **$T_{\text{arranque}}$, $T_{\text{elemento}}$, $T_n$, $R_n$** con **convoyes, encadenamiento y solapamiento entre convoyes**.

:::

***

## Parte I: Procesadores VLIW y EPIC

### 1. El Concepto Arquitectónico VLIW

Un procesador **VLIW (*Very Long Instruction Word*)** emite **una única instrucción larga por ciclo**, compuesta por varios campos (*slots*) que especifican operaciones RISC independientes ejecutadas en paralelo sobre múltiples Unidades Funcionales (UFs) segmentadas. Piensa en un **calendario cerrado por el compilador**: el hardware confía ciegamente en que todo lo que viene en la misma fila es independiente y ya respeta las latencias.

| Aspecto                     | Superescalar                                                           | VLIW                                                                                     |
| :-------------------------- | :--------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Planificación**           | **Dinámica (Hardware):** RS, ROB, renombramiento, detección de riesgos | **Estática (Compilador):** el hardware emite 1 instrucción/ciclo de forma síncrona       |
| **Complejidad HW**          | Muy alta (muchos transistores, consumo y calor)                        | Muy baja (sin lógica de detección ni interbloqueo dinámico)                              |
| **Fallo de caché / parada** | Solo detiene instrucciones dependientes                                | **Detiene TODAS las UFs** para mantener el sincronismo                                   |
| **Compatibilidad binaria**  | Total entre generaciones                                               | **Nula:** el código depende del n.º exacto de UFs y sus latencias (espaciado con `NOP`s) |
| **Densidad de código**      | Alta                                                                   | **Baja:** muchos `NOP`s en slots vacíos (infla I-caché y tráfico de bus)                 |

***

### 2. Arquitectura VLIW Genérica y Planificación Estática

* **Formato de instrucción:** Típicamente 256–512 bits (p. ej. *Multiflow Trace 7*: 7 ops $\times$ 32 bits + 32 bits utilidad = 256 bits). **Posiciones fijas por tipo de slot** simplifican el cableado entre decodificación y UFs.
* **Regla de oro de latencias en VLIW (¡clave en examen!):**
  Si una operación en la fila/instrucción $k$ tiene **latencia $L$ ciclos**, cualquier instrucción dependiente (**RAW**) de su resultado no podrá colocarse antes de la fila **$k + L$**.
  * En el texto base: Carga/Almacenamiento (`LD`/`SD`) $\rightarrow L=2$ ciclos; Coma flotante (`ADDD`/`MULTD`) $\rightarrow L=3$ ciclos; Entera (`ADD`/`SUBI`) $\rightarrow L=1$ ciclo; Salto (`BNEZ`/`JMP`) $\rightarrow L=1$ ciclo (con **1 hueco de retardo** si el enunciado indica que hay hueco de retardo; si indica latencia 2 para saltos como `2026_Septiembre`, el destino/decisión está a 2 ciclos).
* **Cachés bloqueantes:** Al no conocerse los fallos de D-caché en compilación, la caché debe bloquear todas las UFs en un fallo.
* **Planificación estática por el compilador (3.5):**
  1. Genera código intermedio con infinitos registros simbólicos (elimina WAR/WAW hasta la asignación física).
  2. Divide en **bloques básicos** (secuencia lineal sin saltos internos; media de **5–6 instrucciones**, lo que limita la planificación local) y construye el **Diagrama de Flujo de Control (DFC)**.
  3. Construye el **Grafo de Flujo de Datos (DFG)** con dependencias RAW y latencias como pesos de aristas.

***

### 3. Técnicas de Planificación Local y Global en VLIW

#### 3.1 Desenrollamiento de Bucles (*Loop Unrolling*, 3.6)

Replica el cuerpo del bucle $k$ veces usando registros distintos para cada réplica y actualizando el contador de bucle una sola vez cada $k$ iteraciones.

* **3 ventajas:** (1) reduce saltos y riesgos de control; (2) elimina instrucciones redundantes de índice/salto; (3) expone un bloque básico grande para rellenar más slots VLIW.
* **Ajuste de desplazamientos por WAR:** Si `SUBI R1, R1, #32` (en 4 réplicas de 8 bytes) se adelanta antes de los `SD` para rellenar huecos, los desplazamientos de `SD` (`0, -8, -16, -24`) deben incrementarse en `+32` (`32, 24, 16, 8`) para escribir en las direcciones correctas.

#### 3.2 Segmentación Software / Planificación Policíclica (*Software Pipelining*, 3.7)

En lugar de ejecutar una iteración completa tras otra, intercala instrucciones pertenecientes a **iteraciones distintas** del bucle original de forma que dentro del nuevo cuerpo estable no existan dependencias RAW entre sí. Se compone de tres partes:

1. **Prólogo:** instrucciones iniciales necesarias para ir arrancando las iteraciones solapadas hasta alcanzar el régimen estacionario.
2. **Núcleo o Patrón (*Kernel*):** el nuevo bucle compacto donde conviven en paralelo operaciones de varias iteraciones distintas (típicamente 1 instrucción VLIW por iteración en el patrón ideal, o 2 ciclos si una UF hace cuello de botella).
3. **Epílogo:** instrucciones finales para drenar/completar las últimas iteraciones tras salir del núcleo.

:::note[Método visual para construir la Segmentación Software (Fig. 3.10)]
Dibuja columnas para `Iteración 1, Iteración 2, ...` y filas para los ciclos de reloj respetando las latencias (`LD` en fila $t$, `MULTD/ADDD` en $t+2$, `SD` en $t+5$). Desplaza cada iteración $j$ una fila hacia abajo respecto a la $j-1$ hasta que aparezca la primera fila horizontal llena con **una operación de cada tipo del cuerpo** (en Fig. 3.10, tras 6 iteraciones: `[SD iter 1 | ADDD iter 4 | LD iter 6]`). ¡Todo lo de arriba es el **prólogo**, esa fila repetible (+ salto) es el **patrón** y todo lo de abajo es el **epílogo**!
:::

#### 3.3 Planificación de Trazas (*Trace Scheduling*, 3.8)

Planificación **global** sobre secuencias de bloques básicos con **múltiples entradas y múltiples salidas** (frente a *superbloque*/*hiperbloque*: una sola entrada y múltiples salidas).

1. **Selección de traza:** Escoge la ruta acíclica más probable usando un DFC ponderado.
2. **Compactación de traza:** Planifica la traza como un bloque único moviendo instrucciones por encima de saltos o uniones. Si mover un bloque $B_1$ de la rama probable hacia arriba altera la ruta menos probable, se inserta **código de compensación (`-B1`)** en la ruta secundaria (o se renombra un registro para evitar sobrescribir variables antes del salto, ¡eliminando así código de compensación!).

#### 3.4 Operaciones con Predicado (*if-conversion*, 3.9)

Convierte dependencias de control en **dependencias de datos RAW** sobre **registros predicado de 1 bit (`P1, P2`)**, fusionando ramas `if-then-else` en un único bloque básico.

* **Formato:** `Instr (P1)`. La instrucción atraviesa las UFs normalmente, pero **solo escribe su resultado en registro o memoria si `P1 == 1`** (si es `0`, se descarta como un `NOP`).
* **Instrucciones de predicado:** `PRED_CLEAR P1, P2`, `PRED_EQ P1, P2, reg, val` (pone `P1=1, P2=0` si `reg==val`, y `P1=0, P2=1` si no), `PRED_NE`, `PRED_LE`, `PRED_GE`.
* **¿Cuándo conviene?** Cuando los saltos son difíciles de predecir y las ramas tienen **tamaño y probabilidad equilibrados**. Si una rama es rara y grande, desperdicia muchos recursos ejecutando operaciones que se anularán.

#### 3.5 Excepciones Especulativas (Centinelas) y EPIC (3.10–3.11)

* **Tratamiento de excepciones con código especulativo:** Se usa un **buffer temporal** (similar al ROB) y **centinelas (*sentinels*)**. El compilador etiqueta las operaciones especulativas y coloca un centinela en su posición original; solo cuando el centinela se ejecuta sin excepción previa se consolidan los resultados. Si hay excepción, se vacía el buffer.
* **EPIC (*Explicitly Parallel Instruction Computing*, IA-64 / Itanium):** Evolución de VLIW donde el **compilador agrupa** las instrucciones independientes explícitamente (`[2] LD...`, `[1] LD...`), pero el **hardware asigna UFs y controla emisión/dependencias** dinámicas. Resuelve la incompatibilidad binaria y los `NOP`s de VLIW.

#### 3.6 Fórmulas de Rendimiento en VLIW (Pregunta fija en examen `2024_Septiembre`)

* **Operaciones por ciclo (OPC):**

  $$
  \text{OPC} = \frac{\text{N.}^{\text{o}}\text{ total de operaciones útiles ejecutadas}}{\text{N.}^{\text{o}}\text{ de ciclos (instrucciones VLIW) ejecutados}}
  $$

* **Tamaño en memoria:** $\text{N.}^{\text{o}}\text{ instrucciones VLIW} \times \text{slots/instr} \times \text{bytes/slot}$.

* **% de espacio desaprovechado:**

  $$
  \%\text{Desaprovechado} = \frac{\text{Slots vacíos (NOPs)}}{\text{Slots totales}} \times 100 = \left(1 - \frac{\text{Operaciones útiles}}{\text{N.}^{\text{o}}\text{ instr VLIW} \times \text{slots/instr}}\right) \times 100
  $$

***

## Parte II: Procesadores Vectoriales

### 4. Arquitectura Vectorial Básica y Repertorio

Los **procesadores vectoriales** (tipo *registro-registro*: Cray-1, NEC SX) explotan el **paralelismo de datos (SIMD)** mediante instrucciones que operan sobre vectores completos almacenados en un **Banco de Registros Vectoriales (`V0, V1...`)**.

* **Por qué rinden tan bien:**
  1. El elemento $i$ es independiente del $i-1$ (sin riesgos RAW intra-instrucción, admite cauces muy profundos).
  2. Una sola instrucción sustituye a todo un bucle escalar (reduce accesos a I-caché y saltos).
  3. Accesos regulares a memoria mediante **bancos entrelazados**.
* **Carriles (*Lanes*):** Replicar una UF $k$ veces reparte los elementos de forma cíclica (carril $0$: `0, k, 2k...`), dividiendo el tiempo de ejecución entre $k$ sin saturar puertos del banco vectorial.
* **Vectorial vs. Matricial (Array):** Ambos son SIMD. El **vectorial** procesa 1 (o $k$ carriles) elementos/ciclo de forma **segmentada en el tiempo**; el **matricial** (ej. Illiac IV, CM-2) tiene $n$ Elementos de Proceso (`EP` con memoria local `MEP`) que procesan $n$ elementos **simultáneamente en el mismo ciclo**.
* **Registros especiales:**
  * **`VLR` (*Vector Length Register*):** Indica la longitud actual $1 \le \text{VLR} \le \text{MVL}$ (*Maximum Vector Length*, p. ej. 64). Para vectores $n > \text{MVL}$ se aplica **seccionamiento (*strip mining*)**: bucle escalar externo en bloques de $\text{MVL}$ (y el resto $n \bmod \text{MVL}$).
  * **`VM` / `VMR` (*Vector Mask Register*):** Máscara de $\text{MVL}$ bits para ejecutar condicionales (`if`) dentro de bucles vectoriales (`S__VV`, `S__SV`, `RVM`). *Inconveniente:* los elementos enmascarados suelen seguir consumiendo ciclo (como `NOP`) o incluso provocar excepciones si la máscara solo inhibe escritura.
* **Repertorio genérico:** `ADDV`, `ADDSV`, `SUBV`, `SUBSV`, `MULTV`, `MULTSV`, `DIVV`, `DIVSV`, `LV Vi, Ri` (carga), `SV Ri, Vi` (almacenamiento), `LVWS Vi, (Ri, Rj)` / `SVWS (Ri, Rj), Vi` (acceso con separación/*stride* en `Rj`).

***

### 5. Medida del Rendimiento Vectorial: Convoyes, Encadenamiento y Solapamiento

#### 5.1 Tiempos Fundamentales y Convoyes

Para una única instrucción vectorial sobre $n \le \text{MVL}$ elementos:

$$
T_n = T_{\text{arranque}} + n \cdot T_{\text{elemento}} \qquad R_n = \frac{\text{FLOP/elemento} \cdot n}{T_n}\ [\text{FLOP/ciclo}]
$$

* **Convoy (o paquete):** Conjunto de instrucciones vectoriales que pueden emitirse y ejecutarse juntas sin **riesgos estructurales** ni **dependencias verdaderas (RAW)** (salvo si hay encadenamiento).
* **Sin solapamiento entre convoyes:** $T_{\text{elemento}} = \text{N.}^{\text{o}}\text{ de convoyes}$ y $T_{\text{arranque}} = \sum \text{arranques visibles}$.
  * Dentro de un convoy de instrucciones **independientes en paralelo**, el arranque visible del convoy es el **máximo** de sus arranques: $\max(T_{\text{arr}}(I_k))$.

#### 5.2 Encadenamiento (*Chaining*) y Solapamiento entre Convoyes

Piensa en el **encadenamiento** como pasar cubos en cadena dentro de un mismo convoy (en cuanto sale el elemento 0 de `LV`, `MULTV` empieza a multiplicarlo sin esperar a los otros 47), y en el **solapamiento entre convoyes** como lanzar el siguiente convoy en la misma UF justo cuando acaba de emitir el último elemento del convoy anterior, ocultando el tiempo de arranque tras el drenado.

| Técnica                         | Qué permite en el mismo convoy                                                                         | Efecto sobre $T_{\text{elemento}}$                                                                        | Efecto sobre $T_{\text{arranque}}$                                                                                                                             |
| :------------------------------ | :----------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sin encadenamiento**          | Solo instrucciones independientes y sin conflicto estructural                                          | **Alto** (más convoyes)                                                                                   | Arranque de cada convoy = $\max$ de sus UFs                                                                                                                    |
| **Encadenamiento (*chaining*)** | Permite instrucciones con **dependencia RAW** en el mismo convoy (mientras no haya riesgo estructural) | **Reduce $T_{\text{elemento}}$** (menos convoyes)                                                         | **NO oculta $T_{\text{arranque}}$**: en una cadena `A -> B` se **suman** sus arranques ($T_{\text{arr},A} + T_{\text{arr},B}$)                                 |
| **Solapamiento entre convoyes** | Permite a un convoy posterior reutilizar una UF antes de que el convoy anterior drene por completo     | Reduce $T_{\text{elemento}}$ efectivo si se mantiene $T_{\text{arranque}}$ acumulado (criterio Fig. 3.37) | O bien **oculta $T_{\text{arranque}}$** de convoyes posteriores manteniendo $T_{\text{elemento}} = \text{n.}^{\text{o}}\text{ convoyes}$ (criterio Fig. 3.29b) |

#### 5.3 Fórmula Completa de un Bucle Vectorizado (Seccionamiento)

Cuando un bucle procesa $n$ elementos dividido en $\lceil n / \text{MVL} \rceil$ secciones:

$$
T_n = T_{\text{base}} + \left\lceil \frac{n}{\text{MVL}} \right\rceil \cdot (T_{\text{bucle}} + T_{\text{arranque}}) + n \cdot T_{\text{elemento}} \qquad R_\infty = \lim_{n \to \infty} \frac{\text{FLOP/iter} \cdot n}{T_n}
$$

* $T_{\text{base}}$: sobrecarga escalar inicial ejecutada **1 vez** antes del bucle.
* $T_{\text{bucle}}$: sobrecarga escalar por iteración de seccionamiento (se vuelve $0$ si se solapa con la unidad vectorial).

***

### 6. Unidad Funcional de Carga/Almacenamiento Vectorial y Bancos de Memoria

* **Carga (`LV`) vs. Almacenamiento (`SV`):** Ambos tardan $T_a + n \cdot T_{\text{elemento}}$, pero en `LV` el tiempo de acceso $T_a$ ocurre al **principio** (hasta recibir el primer dato) y en `SV` ocurre al **final** (desde que se envía el último dato hasta que queda escrito en su banco).
* **Entrelazado cíclico en $m$ bancos (de ancho 8 bytes, direccionados por bytes):**
  * Los 3 bits menos significativos (LSB) indican el byte dentro de la palabra de 8B; los siguientes $\log_2 m$ bits seleccionan el banco (`dirección_palabra mod m`).
  * **Número mínimo de bancos** para ocultar $T_a$ (con `stride = 1`):

    $$
    m \ge T_a \quad \text{con } m = 2^k
    $$

    *(Ejemplo clásico de examen: si $T_a = 6$ ciclos y $T_{\text{elem}} = 1$, el mínimo potencia de 2 es **$m = 8$ bancos**).*
* **Temporización síncrona vs. asíncrona (Fig. 3.31):**
  * **Síncrona:** solicita 1 dato a los $m$ bancos a la vez cada $T_a$ ciclos y los transfiere en ráfaga de 1 ciclo/dato.
  * **Asíncrona:** las peticiones a bancos sucesivos se escalonan de 1 en 1 ciclo ($t=0, 1, 2, \dots$). Cada banco tarda $T_a$ ciclos en responder, entrega su dato en 1 ciclo (`[t+Ta, t+Ta+1]`) y queda ocupado un periodo de **$T_a$ ciclos** antes de poder aceptar otra petición al mismo banco.
* **Conflictos de banco por separación (*stride* $s$ palabras) en $m$ bancos:**
  * El número de bancos distintos realmente visitados es:

    $$
    m_{\text{efectivos}} = \frac{m}{\gcd(m, s)}
    $$

  * Si $m_{\text{efectivos}} \ge T_a$ $\Rightarrow$ **no hay conflictos** (1 elemento/ciclo en régimen, $T_{\text{total}} = T_a + n$).

  * Si $m_{\text{efectivos}} < T_a$ $\Rightarrow$ **¡hay conflictos de banco!** Cada banco recibe 1 petición cada $T_a$ ciclos y el sistema de memoria sirve ráfagas de $m_{\text{efectivos}}$ elementos cada $T_a$ ciclos (rendimiento en régimen = $m_{\text{efectivos}} / T_a$ elementos/ciclo).

***

## 7. 🎯 Enfoque de Examen: Problemas Resueltos de Tema 3

### 7.1 Ejemplo VLIW Completo (Parte I): `2024_Septiembre` (Problema 2)

**Código original:**

```text
Loop: LD    F0, 0(R1)
      MULTD F4, F0, F2
      SD    0(R1), F4
      SUBI  R1, R1, #8
      BNEZ  R1, Loop
```

**Procesador VLIW:** 4 slots $\times$ 4 bytes = **16 bytes/instrucción** (`1 L/S` \[2c], `2 FP` \[3c], `1 Int/Salto` \[1c]). **Sin hueco de retardo de salto.**

#### a) Código VLIW directo (sin desenrollar)

Respetando latencias (`LD`=2c $\Rightarrow$ `MULTD` en fila $1+2=3$; `MULTD`=3c $\Rightarrow$ `SD` en fila $3+3=6$; `SUBI`=1c $\Rightarrow$ `BNEZ` en fila $5+1=6$):

| Ciclo | L/S (2c)       | FP 1 (3c)          | FP 2 (3c) | Entera / Salto (1c) |
| :---: | :------------- | :----------------- | :-------- | :------------------ |
| **1** | `LD F0, 0(R1)` | `---`              | `---`     | `---`               |
| **2** | `---`          | `---`              | `---`     | `---`               |
| **3** | `---`          | `MULTD F4, F0, F2` | `---`     | `---`               |
| **4** | `---`          | `---`              | `---`     | `---`               |
| **5** | `---`          | `---`              | `---`     | `SUBI R1, R1, #8`   |
| **6** | `SD 8(R1), F4` | `---`              | `---`     | `BNEZ R1, Loop`     |

*(Nota sobre `SUBI`: Al ejecutar `SUBI R1, R1, #8` en el ciclo 5 antes de `SD` en el 6, ajustamos el desplazamiento de `SD` a `8(R1)`. Si `SUBI` fuese en el ciclo 1 junto a `LD`, `LD` mantendría `0(R1)` y solo `SD` usaría `8(R1)`; en cambio, para mantener `SD 0(R1), F4` sin cambiar desplazamientos, `SUBI` debe ir en el ciclo 6 junto a `SD` y `BNEZ` pasaría al ciclo 7, dando **7 ciclos**).*

#### b) Desenrollamiento del bucle para llenar slots

Si desenrollamos **4 veces** (clásico del libro, p. 223, adaptado a **2 unidades FP** y sin delay slot; $800 / 4 = 200$ exactos, 4 `LD`, 4 `MULTD`, 4 `SD`, `SUBI`, `BNEZ` = 14 ops en 9 ciclos):

| Ciclo | L/S (2c)          | FP 1 (3c)            | FP 2 (3c) | Entera / Salto (1c) |
| :---: | :---------------- | :------------------- | :-------- | :------------------ |
| **1** | `LD F0, 0(R1)`    | `---`                | `---`     | `---`               |
| **2** | `LD F6, -8(R1)`   | `---`                | `---`     | `---`               |
| **3** | `LD F10, -16(R1)` | `MULTD F4, F0, F2`   | `---`     | `---`               |
| **4** | `LD F14, -24(R1)` | `MULTD F8, F6, F2`   | `---`     | `---`               |
| **5** | `---`             | `MULTD F12, F10, F2` | `---`     | `---`               |
| **6** | `SD 0(R1), F4`    | `MULTD F16, F14, F2` | `---`     | `---`               |
| **7** | `SD -8(R1), F8`   | `---`                | `---`     | `---`               |
| **8** | `SD -16(R1), F12` | `---`                | `---`     | `SUBI R1, R1, #32`  |
| **9** | `SD 8(R1), F16`   | `---`                | `---`     | `BNEZ R1, Loop`     |

Con **4 réplicas** ($800 / 4 = 200$ exactos): **9 ciclos / 4 elems** $\implies 200 \times 9 = \mathbf{1\,800}$ ciclos (14 ops útiles, $9 \times 4 = 36$ slots, $\text{OPC} = 14/9 = 1{,}56$, tamaño $= 9 \times 16 = 144\text{ B}$, desaprovechado $= (1 - 14/36)\times 100 = 61{,}1\ \%$).

* Con **5 réplicas** ($800 / 5 = 160$ exactos, satura la L/S sin conflictos: `LD` en ciclos 1–5, `MULTD` en `FP 1` en ciclos 3–7, `SD` en ciclos 6–10 con `SUBI` en ciclo 9 y `BNEZ` en ciclo 10) $\implies$ **10 ciclos / 5 elems** $= 2\text{ ciclos/elem} \implies 160 \times 10 = \mathbf{1\,600}$ ciclos. *(Con **6 réplicas**: `LD` en ciclos 1–6, `MULTD` en `FP 1` en ciclos 3–8, `SD` en ciclos 7–12 = 12 ciclos / 6 elems; para 800 elems serían $133 \times 12 + 7 = 1\,603$ ciclos contando los 2 restantes).*

#### c) Segmentación Software (en `2024_Septiembre` con 1 única unidad L/S)

¡Atención a cuántas unidades L/S tiene la máquina!

* En el ejemplo ideal del libro (Fig. 3.11, **2 unidades L/S** para emitir `LD` y `SD` a la vez), el núcleo dura **1 ciclo** (`LD | MULTD | SD | control`), dando $5 + 795 + 5 = 805$ ciclos (5 ciclos de prólogo + 795 ciclos de núcleo + 5 ciclos de epílogo = 805 ciclos para completar los 800 elementos).
* En cambio, en **`2024_Septiembre`** solo hay **1 unidad L/S**, por lo que **no pueden coincidir `LD` y `SD` en la misma fila VLIW**. El intervalo de iniciación mínimo es **$\text{II} = 2$ ciclos por iteración** (nunca se sobrescribe el escalar constante `F2`!).

```text
Prólogo (5 ciclos, II = 2, sin tocar nunca F2):
  1: LD F0, 0(R1)    | ---              | ---             | ---
  2: ---             | ---              | ---             | ---
  3: LD F0, -8(R1)   | MULTD F4, F0, F2 | ---             | ---
  4: ---             | ---              | ---             | ---
  5: LD F0, -16(R1)  | MULTD F4, F0, F2 | ---             | ---

Núcleo (2 ciclos por iteración, 797 iteraciones = 1 594 ciclos; salida en R1 == 24):
  Loop: SD 0(R1), F4    | ---              | ---             | SUBI R1, R1, #8
        LD F0, -16(R1)  | MULTD F4, F0, F2 | ---             | if (R1 != 24) goto Loop

Epílogo (5 ciclos, drena las 3 últimas iteraciones):
  e1: SD 0(R1), F4   | ---              | ---             | ---
  e2: ---            | MULTD F4, F0, F2 | ---             | ---
  e3: SD -8(R1), F4  | ---              | ---             | ---
  e4: ---            | ---              | ---             | ---
  e5: SD -16(R1), F4 | ---              | ---             | ---
```

**Total exacto:** $5 + 797 \times 2 + 5 = \mathbf{1\,604\text{ ciclos}}$ *(3 `LD` en prólogo + 797 en núcleo = 800; 2 `MULTD` en prólogo + 797 en núcleo + 1 en epílogo = 800; 797 `SD` en núcleo + 3 en epílogo = 800)*.

**Métricas del apartado (d) para (c) (Segmentación Software):**

* **Sólo núcleo** (2 filas = 8 slots, 5 ops útiles: `SD`, `SUBI`, `LD`, `MULTD`, salto): $\text{OPC}_{\text{núcleo}} = 5/2 = \mathbf{2{,}50}$, tamaño $= 2\times 16 = \mathbf{32\text{ B}}$, desaprovechado $= (1 - 5/8)\times 100 = \mathbf{37{,}5\ \%}$.
* **Programa completo** (prólogo 5 + núcleo 2 + epílogo 5 = 12 filas = 48 slots, 14 ops estáticas): tamaño $= 12\times 16 = \mathbf{192\text{ B}}$, desaprovechado estático $= (1 - 14/48)\times 100 = \mathbf{70{,}83\ \%}$.
* **En ejecución para 800 elementos:** $3\,994$ ops útiles ($800\,\text{LD} + 800\,\text{MULTD} + 800\,\text{SD} + 797\,\text{SUBI} + 797\,\text{salto}$) en $1\,604$ ciclos $\implies \text{OPC}_{\text{din}} = 3\,994/1\,604 = \mathbf{2{,}49}$, desaprovechado dinámico $= \big(1 - \frac{3\,994}{1\,604\times 4}\big)\times 100 = \mathbf{37{,}75\ \%}$.

*(Nota: si se usa repertorio estricto `BNEZ` en vez de `if (R1 != 24) goto Loop`, se precisa comparar `R1` contra `24` —por ejemplo con `SUBI R2, R1, #24` y `BNEZ R2, Loop`— para no ejecutar 800 vueltas leyendo 3 elementos fuera de rango; con `SUBI R1, R1, #8` colocado en el slot 4 `Entera/Salto` de la fila 1 no se ocupa ningún slot de coma flotante `FP 2`).*

***

### 7.2 Ejemplo Vectorial Bancos de Memoria (Parte II): `2025_Febrero` y `2025_Septiembre` (VICTOR-1/2)

**Datos:** $T_a = 6$ ciclos, $T_{\text{elem}} = 1$ ciclo, ancho de banco = 8 bytes (1 palabra), direccionamiento por bytes.

* **a) Mínimo número de bancos para ocultar $T_a$ (salvo primer acceso):**
  Debe cumplirse $m \ge T_a = 6$, y $m$ debe ser potencia de 2 para decodificación directa de dirección $\Rightarrow$ **$m = 8$ bancos**.
* **b) Ciclos para cargar 64 elementos con `stride = 20` palabras:**
  * Bancos efectivos visitados: $\gcd(8, 20) = 4 \implies m_{\text{ef}} = 8 / 4 = \mathbf{2}$ bancos (el elemento $i$ cae en el banco $(20i)\bmod 8$, alternando únicamente entre **banco 0** y **banco 4**).
  * Cronograma asíncrono con periodo de ocupación por banco $T_a = 6$ ciclos:

| Pareja $k$ | Elem. (Banco)                           |      Petición     |        Banco ocupado        |             Entrega dato            |
| :--------: | :-------------------------------------- | :---------------: | :-------------------------: | :---------------------------------: |
|    $k=0$   | **Elem 0** (`B0`) / **Elem 1** (`B4`)   |   $t=0$ / $t=1$   |     $[0..6]$ / $[1..7]$     |     **$[6, 7]$** / **$[7, 8]$**     |
|    $k=1$   | **Elem 2** (`B0`) / **Elem 3** (`B4`)   |   $t=6$ / $t=7$   |    $[6..12]$ / $[7..13]$    |   **$[12, 13]$** / **$[13, 14]$**   |
|   $\dots$  | $\dots$                                 |  $+6$ por pareja  |           $\dots$           |               $\dots$               |
|   $k=31$   | **Elem 62** (`B0`) / **Elem 63** (`B4`) | $t=186$ / $t=187$ | $[186..192]$ / $[187..193]$ | **$[192, 193]$** / **$[193, 194]$** |

* **Tiempo total:** **$194$ ciclos** *(con $T_a=6$ ciclos de reutilización de banco).*
* **c) Porcentaje de ancho de banda con `stride = 1` vs `stride = 20`:**
  * Con `stride = 1` (sin conflictos en 8 bancos): $T_{64}^{(1)} = T_a + 64 = 6 + 64 = \mathbf{70\text{ ciclos}}$ (en régimen, 1 elem/ciclo = $8\text{ B/ciclo}$).
  * Con `stride = 20`: $T_{64}^{(20)} = \mathbf{194\text{ ciclos}}$.
  * **Relación:** El ancho de banda con `stride = 20` respecto a `stride = 1` es $\frac{70}{194} \times 100 \approx \mathbf{36{,}08\ \%}$ (o en régimen asintótico, $\frac{2}{6} = \mathbf{33{,}33\ \%}$). Inversamente, `stride = 1` alcanza un $\frac{194}{70} \times 100 \approx \mathbf{277{,}14\ \%}$ del ancho de banda de `stride = 20`. *(Expresa ambas cifras explícitamente en el examen para que no haya duda según la redacción).*

***

### 7.3 Ejemplo Vectorial Convoyes y Solapamiento (Parte II): `2026_Febrero` (Problema 2)

**Código original:**

```text
        LD    F4, 0(R4)      ; Escalar constante (fuera del bucle)
inicio: LD    F1, 0(R1)
        LD    F2, 0(R2)
        LD    F3, 0(R3)
        MULTD F1, F1, F2
        MULTD F1, F1, F3
        DIVD  F1, F1, F4
        SD    0(R1), F1
        SUBI  R1, R1, #8 ... BNEZ R1, inicio
```

**Hardware:** `VLR = 48`, 1 L/S (`12c`), 2 `MULTV` (`5c` cada una), 1 `DIVV` (`9c`).

* **a) Código vectorial equivalente (sin instrucciones escalares de control):**
  Usando registros vectoriales intermedios distintos (`V4`, `V5`, `V6`) evitamos conflictos en puerto único de escritura y riesgos WAW sobre `V1`:
  ```text
  LV    V1, R1
  LV    V2, R2
  LV    V3, R3
  MULTV V4, V1, V2
  MULTV V5, V4, V3
  DIVSV V6, V5, F4
  SV    R1, V6
  ```
* **b) Cálculo de $T_{\text{arranque}}$ y $T_{\text{elemento}}$ (`VLR = 48`):**
  1. **Sin encadenamiento:**
     * Convoy 1: `LV V1, R1` (12)
     * Convoy 2: `LV V2, R2` (12)
     * Convoy 3: `MULTV V4, V1, V2` (5) + `LV V3, R3` (12) *(sin conflicto estructural ni RAW entre sí)* $\rightarrow \max(5, 12) = 12$
     * Convoy 4: `MULTV V5, V4, V3` (5)
     * Convoy 5: `DIVSV V6, V5, F4` (9)
     * Convoy 6: `SV R1, V6` (12)
     * Resultado: **$T_{\text{elemento}} = 6\text{ ciclos}$**, **$T_{\text{arranque}} = 12+12+12+5+9+12 = 62\text{ ciclos}$**, $T_{48} = 62 + 6\times 48 = 350\text{ ciclos}$.
  2. **Con encadenamiento completo:**
     * Convoy 1: `LV V1, R1` (12) *(no cabe `LV V2` por 1 sola unidad L/S)*
     * Convoy 2: `LV V2, R2` (12) $\to$ `MULTV V4, V1, V2` (5) *(arranque $= 12 + 5 = 17$)*
     * Convoy 3: `LV V3, R3` (12) $\to$ `MULTV V5, V4, V3` (5) $\to$ `DIVSV V6, V5, F4` (9) *(arranque $= 12 + 5 + 9 = 26$)*
     * Convoy 4: `SV R1, V6` (12) *(espera a la única unidad L/S tras `LV V3`)*
     * Resultado: **$T_{\text{elemento}} = 4\text{ ciclos}$**, **$T_{\text{arranque}} = 12 + 17 + 26 + 12 = 67\text{ ciclos}$**, $T_{48} = 67 + 4\times 48 = 259\text{ ciclos}$.
  3. **Con encadenamiento completo y solapamiento entre convoyes (criterio Fig. 3.29b y Fig. 3.37):**
     Solo queda visible el arranque del primer convoy (y el arranque final de `SV` si se analiza el ciclo exacto de fin); la única unidad L/S emite las 48 peticiones durante 48 ciclos y solapa los 12 ciclos de arranque de la operación L/S siguiente tras el ciclo 48 (igual que en Fig. 3.37, donde `SV` empieza en `t=VLR=64` tras `LV`):

| Convoy | Instrucción                   | Inicio |  Arranque ($T_{\text{arr}}$)  | Procesamiento (48 elem.) |    Fin    |
| :----: | :---------------------------- | :----: | :---------------------------: | :----------------------: | :-------: |
| **C1** | `LV V1, R1`                   |   $0$  |        $[0..12]$ (12c)        |        $[12..60]$        |    $60$   |
| **C2** | `LV V2, R2`                   |  $48$  |        $[48..60]$ (12c)       |        $[60..108]$       |   $108$   |
| **C2** | `MULTV V4, V1, V2` *(encad.)* |  $60$  |        $[60..65]$ (5c)        |        $[65..113]$       |   $113$   |
| **C3** | `LV V3, R3`                   |  $96$  |       $[96..108]$ (12c)       |       $[108..156]$       |   $156$   |
| **C3** | `MULTV V5, V4, V3` *(encad.)* |  $108$ |       $[108..113]$ (5c)       |       $[113..161]$       |   $161$   |
| **C3** | `DIVSV V6, V5, F4` *(encad.)* |  $113$ |       $[113..122]$ (9c)       |       $[122..170]$       |   $170$   |
| **C4** | `SV R1, V6`                   |  $144$ | $[192..204]$ *(fin en banco)* |  $[144..192]$ *(envío)*  | **$204$** |

```
 - Total $T_{48} = \mathbf{204}$ ciclos, lo que admite dos formas equivalentes de expresarlo según el criterio del libro:
   - **Criterio Fig. 3.29b:** $T_{\text{arranque}} = \mathbf{12}$ ciclos (correspondientes a los 12 ciclos finales de escritura de `SV` en `[192..204]`; el arranque de `LV V1` en `[0..12]` queda absorbido dentro de los 48 ciclos de emisión `[0..48]`) y $T_{\text{elemento}} = (204 - 12)/48 = \mathbf{4\text{ ciclos}}$ (cuello de botella de los 4 accesos en la única unidad L/S).
   - **Criterio Fig. 3.37:** manteniendo $T_{\text{arranque}} = \mathbf{67}$ ciclos (caso 2), resulta un $T_{\text{elemento}} = (204 - 67)/48 \approx \mathbf{2{,}85\text{ ciclos}}$.
   *(En ambos casos ¡se ahorran **55 ciclos** respecto a los 259 del caso 2!)*.
```
