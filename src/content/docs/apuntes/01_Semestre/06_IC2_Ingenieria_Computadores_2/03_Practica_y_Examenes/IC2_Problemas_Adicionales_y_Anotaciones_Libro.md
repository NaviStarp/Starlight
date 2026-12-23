---
title: Problemas Adicionales Resueltos y Anotaciones del Libro (IC2)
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
  - problemas
  - examen
---

# 📝 Problemas Adicionales Resueltos y Guía de Anotaciones del Libro (IC2)

> 🗺️ [MOC](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/00_moc_ic2) · ⚡ [Guía Rápida](/apuntes/01_semestre/06_ic2_ingenieria_computadores_2/02_repaso_y_chuletas/ic2_guia_rapida_examen) · 📘 [Libro base](</apuntes/Ingenieria de Computadores II.pdf>)

***

## 1. Problemas Resueltos Adicionales (Exámenes 2022–2026)

### P1 · Tema 1 — Cronograma ASG con conflicto en `MEM` por `MULT` 3c *(`2026_Septiembre` P1b)* y Tomasulo

* **Código clave (`2026_Septiembre` P1):**
  `i1: MULT R7,R11,R12` · `i2: LD R3,8(R11)` · `i3: ADD R4,R12,R6` · `i4: LD R8,4(R4)` · `i5: LD R4,4(R8)` · `i6: SD 8(R4),R10` · `i7: MULT R12,R11,R6` · `i8: ADD R5,R10,R6` · `i9: LD R4,8(R12)` · `i10: ADD R9,R4,R12` · `i11: ADD R12,R4,R11`.
* **Regla crítica en apartado (b) (`MULT EX = 3 ciclos`, 2 UFs ALU + 1 UF dir.):**
  * `i1` (`MULT`) entra en `EX` en ciclo `3..5` y ocupa **`MEM` en ciclo `6`**.
  * `i2` (`LD`) entra en `EX` en ciclo `4` y ocupa **`MEM` en ciclo `5`**.
  * `i3` (`ADD`) entra en `EX` en ciclo `5` → **¡no puede entrar en `MEM` en ciclo `6` porque `i1` la ocupa!** → espera al ciclo **`7`** (`WB` en ciclo `8`).
  * `i4` (`LD`) sufre dependencia RAW sobre `R4` de `i3` → espera su `ID` al ciclo **`8`** (`ID_cons = WB_prod` si se permite leer y escribir en el mismo ciclo).
  * **En `SD 8(R4), R10`:** lee **ambos** registros en `ID` y **no escribe** en `WB`.
* **Esquema rápido de Tomasulo (Fig. 1.39 del libro, pp. 53–56):**
  1. **Emisión (*Issue*):** lee operando si está disponible; si no, copia el nombre de la **estación de reserva (RS)** productora (`Qj`/`Qk`) y actualiza la tabla de estado de registros (`Qi`). Elimina WAR y WAW.
  2. **Ejecución (*Execute*):** arranca cuando `Qj = Qk = vacío`.
  3. **Escritura en CDB (*Write Result*):** difunde `(etiqueta RS, valor)` por el bus común a **todas** las RS y registros que esperen esa etiqueta, y libera la RS.

### P2 · Tema 2 — GShare y Memoria Virtual + TLB + Caché *(Apéndice A)*

* **GShare:** índice a la tabla PHT (de $2^m$ contadores de 2 bits) = **`PC[m-1:0] XOR GHR[h-1:0]`** (alineados por los bits altos si $h < m$). Con `m = 10` bits $\implies 2^{10} = \mathbf{1024}$ entradas $\times 2\text{ bits} = \mathbf{2048\text{ bits}}$.
* **Cálculo típico Memoria Virtual + TLB + Caché (Apéndice A):**
  Supón dirección virtual de `32 bits`, página de `4 KB` ($g = \log_2 4096 = \mathbf{12\text{ bits}}$ $\implies v = 32 - 12 = \mathbf{20\text{ bits}}$), RAM física de `1 GB` ($f + g = 30 \implies f = \mathbf{18\text{ bits}}$).
  * **TLB de 64 entradas, 4 vías:** conjuntos $= 64/4 = 16 \implies$ índice $= \log_2 16 = \mathbf{4\text{ bits}}$, etiqueta TLB $= 20 - 4 = \mathbf{16\text{ bits}}$.
  * **Caché de `32 KB`, bloque `64 B` ($b = 6$), 4 vías:** conjuntos $= \frac{32\,768}{4\cdot 64} = 128 \implies$ índice $= \log_2 128 = \mathbf{7\text{ bits}}$, etiqueta caché física $= 30 - 7 - 6 = \mathbf{17\text{ bits}}$.

### P3 · Tema 3 VLIW — Predicados y Especulativo *(`2026_Septiembre` P2)*

Máquina VLIW de **3 operaciones por instrucción (`Op1`, `Op2`, `Op3`)** y **4 unidades funcionales**:

* **ALU entera (1c):** `Op1, Op2, Op3` *(comparación, suma/resta entera, lógica y manipulación de predicados)*.
* **ALU FP (3c):** solo `Op3` *(coma flotante — no usada aquí porque `a[], b[], c[]` son `int`)*.
* **Memoria (2c):** solo `Op1` *(cargas `LD` y almacenamientos `SD` — máximo 1 acceso por ciclo)*.
* **Saltos (2c):** solo `Op3` *(saltos condicionales e incondicionales)*.

Código: `for (i=0; i<n; i++) if (b[i]==0) c[i]=a[i]+b[i]; else c[i]=a[i]-1;`
*(Registros por iteración: `R1=&a[i]`, `R2=&b[i]`, `R3=&c[i]`, `R4=n-i`, `R5=b[i]`, `R6=a[i]`, `R7=c[i]`).*

* **(a) Sin predicados ni especulación (4 bloques básicos: `inicio`, `then`, `else`, `fin`):**
  ```text
  ciclo | Op1 (Mem 2c / ALU 1c) | Op2 (ALU 1c)     | Op3 (ALU 1c / Salto 2c)
  inicio:
    c1  | LD   R5, 0(R2)        | ---              | ---                 ; b[i] listo en c3
    c2  | ---                   | ---              | ---
    c3  | ---                   | ---              | BNEZ R5, else       ; lat 2c -> c5
    c4  | ---                   | ---              | ---
  then: (b[i]==0 -> c5..c9)
    c5  | LD   R6, 0(R1)        | ---              | ---                 ; a[i] listo en c7
    c6  | ---                   | ---              | ---
    c7  | ADD  R7, R6, R5       | ---              | ---                 ; ALU 1c -> c8
    c8  | SD   0(R3), R7        | ---              | JMP  fin            ; Mem Op1 + Salto Op3
    c9  | ---                   | ---              | ---                 ; espera JMP 2c -> c10
  else: (b[i]!=0 -> c5..c8, cae directo a fin)
    c5  | LD   R6, 0(R1)        | ---              | ---                 ; a[i] listo en c7
    c6  | ---                   | ---              | ---
    c7  | SUBI R7, R6, #1       | ---              | ---                 ; ALU 1c -> c8
    c8  | SD   0(R3), R7        | ---              | ---                 ; Mem 2c (sin JMP)
  fin: (c10..c12 tras then | c9..c11 tras else)
    f1  | ADDI R1, R1, #4       | ADDI R2, R2, #4  | SUBI R4, R4, #1     ; 3 ALU enteras 1c
    f2  | ADDI R3, R3, #4       | ---              | BNEZ R4, inicio     ; ALU Op1 + Salto Op3
    f3  | ---                   | ---              | ---                 ; lat salto 2c
  ```
  * **Coste por iteración:** **`12 ciclos`** por la rama `then` y **`11 ciclos`** por la rama `else` *(fuerte penalización por los saltos internos de 2c y por no poder solapar `LD a[i]` con `LD b[i]`)*.

* **(b) Con predicados (`PRED_EQ p1, p2, R5, #0`):** las operaciones de predicado tienen latencia de **comparación (1c en ALU entera)**; se eliminan los saltos internos del `if-else`, se solapan `LD b[i]` y `LD a[i]` en ciclos consecutivos (único puerto `Op1`), y `(p1) ADD` y `(p2) SUBI` se ejecutan **en paralelo** en dos ALUs enteras (1c):
  ```text
  ciclo | Op1 (Mem 2c / ALU 1c)    | Op2 (ALU 1c)          | Op3 (ALU 1c / Salto 2c)
  inicio:
    c1  | LD   R5, 0(R2)           | ---                   | ---                 ; b[i] -> c3
    c2  | LD   R6, 0(R1)           | ADDI R2, R2, #4       | ---                 ; a[i] -> c4
    c3  | PRED_EQ p1, p2, R5, #0   | ADDI R1, R1, #4       | SUBI R4, R4, #1     ; p1,p2 -> c4
    c4  | (p1) ADD  R7, R6, R5     | (p2) SUBI R7, R6, #1  | ADDI R3, R3, #4     ; R7,R3 -> c5
    c5  | SD  -4(R3), R7           | ---                   | BNEZ R4, inicio     ; Mem + Salto
    c6  | ---                      | ---                   | ---                 ; lat 2c
  ```
  * **Coste por iteración:** **`6 ciclos` fijos** en ambas ramas *(nota: `p1` y `p2` son mutuamente excluyentes, por lo que solo una de las dos operaciones escribe en `R7`; si se usara `c5` como hueco de retardo del `BNEZ` emitido en `c4`, bajaría a 5c)*.

* **(c) Procesamiento especulativo (`then` más probable):** se adelantan especulativamente `LD* R6, 0(R1)` y `ADD* R7, R6, R5` (marcadas con centinela / buffer temporal), pero **NUNCA se ejecuta `SD` antes de confirmar `BNEZ R5, recup`** para preservar el estado preciso de memoria:
  ```text
  ciclo | Op1 (Mem 2c / ALU 1c) | Op2 (ALU 1c)     | Op3 (ALU 1c / Salto 2c)
  inicio:
    c1  | LD   R5, 0(R2)        | ---              | ---                 ; b[i] -> c3
    c2  | LD*  R6, 0(R1)        | ADDI R2, R2, #4  | ---                 ; a[i] espec. -> c4
    c3  | ADDI R1, R1, #4       | SUBI R4, R4, #1  | BNEZ R5, recup      ; resuelve en c5
    c4  | ADD* R7, R6, R5       | ADDI R3, R3, #4  | ---                 ; suma espec. -> c5
    c5  | SD  -4(R3), R7        | ---              | BNEZ R4, inicio     ; confirma then!
    c6  | ---                   | ---              | ---                 ; lat salto 2c
  recup: (fallo de especulación si b[i] != 0; entra en c5 con R6 ya cargado)
    c5  | SUBI R7, R6, #1       | ---              | ---                 ; anula ADD*, calc else
    c6  | SD  -4(R3), R7        | ---              | BNEZ R4, inicio     ; Mem + Salto
    c7  | ---                   | ---              | ---                 ; lat salto 2c
  ```
  * **Coste por iteración:** **`6 ciclos`** si acierta `then` (camino rápido, sin código de recuperación) y **`7 ciclos`** si falla (`else`, ejecuta `recup` sobrescribiendo `R7` antes del `SD`). *(Si no se ubica `ADD*` tras `BNEZ` en `c4`, el camino rápido sube 1c a 7c).*

### P4 · Tema 3 Vectorial — 8 Bancos Asíncronos y Matriz $4\times 4$ *(`2025_Febrero-2` P2)*

**Datos:** $m = 8$ bancos asíncronos, $T_a = 8\tau$, transferencia $= 1\tau$.

* **Regla clave:** $m_{\text{ef}} = \dfrac{m}{\gcd(m, s)}$. Periodo de un banco $= T_a = 8\tau$.
* **(a) `stride = 1`:** $\gcd(8,1) = 1 \implies m_{\text{ef}} = 8$ (acceso a bancos `0,1,2,3,4,5,6,7` sin conflictos). Al volver al banco `0` en $t=8\tau$, ya está libre $\implies$ promedio $= 8/8 = \mathbf{1\text{ elem/ciclo}}$.
* **(b) `stride = 2`:** $\gcd(8,2) = 2 \implies m_{\text{ef}} = 4$ (solo visita bancos **`0, 2, 4, 6`**). Elementos `4, 5, 6, 7` chocan en `0, 2, 4, 6` y deben esperar a $t = 8\tau$ $\implies$ 4 elementos cada 8 ciclos = **`0,5 elem/ciclo`** (50% del ancho de banda).
* **(c) 2.ª columna de matriz $4\times 4$ almacenada por filas:** elementos en direcciones `1, 5, 9, 13` (**`stride = 4`**).
  * Bancos visitados: `1 mod 8 = 1`, `5 mod 8 = 5`, `9 mod 8 = 1` (**¡conflicto!**), `13 mod 8 = 5` (**¡conflicto!**).
  * Como $m_{\text{ef}} = 8/\gcd(8,4) = 2$, **no** puede leer la columna en un único acceso sin conflictos: los dos últimos elementos deben esperar a que los bancos `1` y `5` queden libres tras $T_a = 8\tau$.
* **(d) Tiempo de lectura de la 2.ª columna a $f = 100\text{ MHz}$ ($\tau = 1/100\text{ MHz} = \mathbf{10\text{ ns}}$):**
  * Peticiones en bancos `1, 5, 1, 5`:
    * Elem. 0 (dir. `1`, banco `1`): petición $t = 0\tau$ $\rightarrow$ banco libre en $8\tau$, entrega $[8\tau, 9\tau]$.
    * Elem. 1 (dir. `5`, banco `5`): petición $t = 1\tau$ $\rightarrow$ banco libre en $9\tau$, entrega $[9\tau, 10\tau]$.
    * Elem. 2 (dir. `9`, banco `1`): espera a banco `1` libre en $t = 8\tau$ $\rightarrow$ entrega $[16\tau, 17\tau]$.
    * Elem. 3 (dir. `13`, banco `5`): espera a banco `5` libre en $t = 9\tau$ $\rightarrow$ entrega **$[17\tau, 18\tau]$**.
  * **Tiempo total:** $18\tau = 18 \times 10\text{ ns} = \mathbf{180\text{ ns}}$.

### P5 · Tema 4 — Red Omega $64\times 64$ *(`2022_Febrero-2` P3)* y Traza MSI

* **Omega $p = 64$ ($n = \log_2 64 = 6$ etapas):**
  * **(a) Total de conmutadores:** $p/2 = \mathbf{32}$ conmutadores/etapa $\times 6$ etapas $= \mathbf{192\text{ conmutadores}}$.
  * Encaminamiento **`17 -> 55`:** en 6 bits, `17 = 010001`₂ y `55 = 110111`₂.
  * **(b) Veces que usa la salida `1`:** en Omega, cada etapa $k$ conmuta según el bit correspondiente del **destino** (`0` = salida superior `0`, `1` = salida inferior `1`) $\implies \operatorname{popcount}(55) = \operatorname{popcount}(110111_2) = \mathbf{5\text{ veces}}$ *(etapas 0, 1, 3, 4 y 5)*.
  * **(c) Veces que cruza (entrada a salida contraria):** **`17 XOR 55`** $= 010001_2 \oplus 110111_2 = 100110_2 \implies \operatorname{popcount}(100110_2) = \mathbf{3\text{ veces}}$ *(etapas 0, 3 y 4; las etapas 1, 2 y 5 van rectas)*.
* **Mini-traza Coherencia de Caché MSI (3 estados: `I` Inválido, `S` Compartido, `M` Modificado/Sucio):**
  1. `P1` lee `x` (bus *Read Miss*) $\implies$ `P1: S`, `P2: I`, `P3: I`.
  2. `P2` lee `x` (bus *Read Miss*) $\implies$ `P1: S`, `P2: S`, `P3: I`.
  3. `P1` escribe `x` (bus *Invalidate* / *ReadEx*) $\implies$ `P1: M`, **`P2: I`**, `P3: I`.
  4. `P3` lee `x` $\implies$ `P1` escribe de vuelta a memoria (*write-back*) y pasa a `S` $\implies$ `P1: S`, `P2: I`, `P3: S`.

***

## 2. Guía Exacta de Anotaciones Manuscritas para el Libro Oficial

*(Permitidas únicamente aclaraciones y correcciones de erratas — descarga también la lista oficial de erratas en Ágora).*

|       Pág. libro      | Figura / Tabla         | Qué anotar brevemente a lápiz                                                                                                                                                                                                       |
| :-------------------: | :--------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|       **p. 27**       | Fig. 1.13              | `JUMP` actualiza `CP` en **`MEM`**; `SD` lee ambos registros y no tiene `WB`.                                                                                                                                                       |
|       **p. 33**       | Fig. 1.19              | Reglas ASG: `ID_cons = WB_prod`, `IF_dest = MEM_jump`, exclusividad `IF/ID/MEM/WB`.                                                                                                                                                 |
|       **p. 53**       | Fig. 1.39              | Orden Tomasulo: *Issue* (renombra en RS/`Qi`) → *Execute* (`Qj=Qk=∅`) → *CDB*.                                                                                                                                                      |
|       **p. 103**      | Fig. 2.16              | En `if (cond)` el salto compilado se **invierte**. **¡Ojo: `2023`/`2024` usaron histéresis (`10→00`, `01→11`)!**                                                                                                                    |
|    **pp. 223–227**    | Fig. 3.11              | Fórmulas `OPC`, `Tamaño`, `% Desaprovechado`; errata epílogo p. 226; salida `R1 != 24` en `2024_Sep`.                                                                                                                               |
|       **p. 237**      | VLIW predicados        | `PRED_EQ` tiene latencia de comparación (ALU entera, 1c en `2026_Sep`); comprobar restricciones de slots (`LD`/`SD` solo `Op1`); en especulativo **nunca** `SD` antes del salto.                                                    |
| **pp. 259, 262, 272** | Figs. 3.29b / 3.37     | $m \ge T_a$, $m_{\text{ef}} = m/\gcd(m,s)$, `stride = N` en columna $N\times N$, y ambos criterios de solapamiento.                                                                                                                 |
|       **p. 319**      | Tabla 4.1              | **Anillo = 1D**; Estrella/Sistólica = 2D; Hipercubo 4D $\cong$ Toro $4\times 4$ ($p=16, D=4, C=32$). **Errata oficial:** ancho de bisección $k$-aria $d$-cubo cerrada = **$2k^{d-1} = 2p/k$** (en el libro pone erróneamente `dp`). |
|    **pp. 324–326**    | Multietapa $8\times 8$ | Cableado Omega/Baseline/Butterfly; cruces Omega $= \operatorname{popcount}(A\oplus B)$; distinguir enlace vs. modo conmutador en Butterfly.                                                                                         |
