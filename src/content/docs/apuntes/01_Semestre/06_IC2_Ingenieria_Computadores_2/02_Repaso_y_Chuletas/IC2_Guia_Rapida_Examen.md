---
title: Guía Rápida de Examen — Ingeniería de Computadores II (IC2)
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
  - examen
---

# ⚡ Guía Rápida de Examen — Ingeniería de Computadores II (IC2)

:::note[Reglas Oficiales del Examen (Guía de Estudio 2026/27)]


* **Formato:** 3 problemas de desarrollo práctico/razonamiento (**120 minutos**, \~40 min/problema).
* **Material permitido:** Un **texto sobre la temática de la asignatura** (óptimamente el libro base oficial) con **anotaciones manuscritas de aclaraciones y correcciones de erratas** + **Calculadora no programable** *(prohibidas fotocopias, miniordenadores y hojas sueltas)*. Descarga la **lista oficial de erratas del libro** en Ágora.
* **Calificación:** $\text{Nota Final} = 0{,}9 \cdot \text{PEP} + 0{,}1 \cdot \text{PED}$. **Nota mínima en PEP para sumar la PED: `0`**. Sin PED hace falta un **5,5** en el examen para aprobar (umbral exacto sin redondeo: $5 / 0{,}9 \approx 5{,}56$). La **PED es voluntaria**, se puede entregar hasta el lunes tras la última semana de exámenes (febrero o septiembre) y, si se aprueba en febrero, **se guarda para septiembre** (no para cursos posteriores).
* **Advertencia del equipo docente:** El libro en el examen es solo para consultas puntuales; si no llevas los algoritmos dominados, 2 horas no alcanzan.

:::

***

## 1. Radiografía de los 15 Exámenes Analizados (2022–2026)

| Convocatoria    | Problema 1 (3 pts)                          | Problema 2 (4 pts)                                                                 | Problema 3 (3 pts)                                                    |
| :-------------- | :------------------------------------------ | :--------------------------------------------------------------------------------- | :-------------------------------------------------------------------- |
| **2022 Feb S1** | ASG 5 etapas + `JUMP` (`EX=1c` / `MULT 2c`) | **T2:** Smith 2b (`EE/NE/EN/NN`), `for x=1..10` + 2 `if`                           | **T4:** Baseline $8\times 8$ + `011 -> 111`                           |
| **2022 Feb S2** | ASG 5 etapas (`EX=1c` / `MULT 2c`)          | **T2:** Bucles anidados (`100x1000`), Smith 1b + diseñar 2b                        | **T4:** Omega 64 proc (n.º conm., `17 -> 55`)                         |
| **2022 Sep**    | ASG 5 etapas (`EX=1c` / `MULT 3c`)          | **T3 Vectorial:** Filtrado $64\times 64$, $T_n$, 2 L/S + encad.                    | **T4:** Estática ($C=28, C_a=7, B=16 \Rightarrow K_8$)                |
| **2023 Feb S1** | ASG 5 etapas + `JUMP` (`EX=1c` / `MULT 3c`) | **T2:** Bucles anidados (`10x4`), Smith 2b **con histéresis**                      | **T4:** Butterfly $8\times 8$ + enrutamiento                          |
| **2023 Feb S2** | ASG 5 etapas (`EX=1c` / `MULT 3c`)          | **T2:** Elegir estado inicial (`A,B,C,D` sin flecha `C↔D`) bucle `for` 2,3,4       | **T4:** Omega $8\times 8$ + `100 -> 111` + *Shuffle*                  |
| **2023 Sep**    | ASG 5 etapas (`EX=1c` / `MULT 2c`)          | **T3 VLIW:** `if-then-else`, DFC, VLIW + retardo + trazas                          | **T4:** Estática ($C=13, C_a=1, D=2 \Rightarrow$ Estrella 14)         |
| **2024 Feb S1** | ASG 5 etapas (`EX=1c` / `MULT 2c`)          | **T2:** `for x=1..10` + par/múlt.3, Smith 2b **con histéresis** (`11`)             | **T4:** Baseline $8\times 8$ + `011 -> 111`                           |
| **2024 Feb S2** | ASG 5 etapas + `JUMP` (`EX=1c` / `MULT 2c`) | **T3 Vectorial:** Dependencias, renombrado y vectorización                         | **T4:** Omega $8\times 8$ + `100 -> 111` + *Shuffle*                  |
| **2024 Sep**    | ASG 5 etapas + `JUMP` (`EX=1c` / `MULT 2c`) | **T3 VLIW:** Desenrollar, segm. software, OPC, ciclos, % desp.                     | **T4:** Hipercubo 4D (`0101 -> 1100` por LSB) + $C_a, B$              |
| **2025 Feb S1** | ASG 5 etapas + `JUMP` (`ADD` y `MULT` `2c`) | **T3 Vectorial:** VICTOR-1 bancos mín., `stride=20`, % BW                          | **T4:** Estática ($p=16, D=4, C=32 \Rightarrow$ Hiperc. 4D)           |
| **2025 Feb S2** | ASG 5 etapas (`ADD` y `MULT` `2c`)          | **T3 Vectorial:** 8 bancos asíncrono ($8\tau$), `stride=1,2`, matriz $4\times 4$   | **T4:** Estática ($C=8, C_a=1, D=2 \Rightarrow$ Estrella 9)           |
| **2025 Sep**    | ASG 5 etapas (`EX=1c` / `MULT 3c`)          | **T3 Vectorial:** VICTOR-2 (idéntico a `2025 Feb S1`)                              | **T4:** Teoría Maestro/Esclavo + Redes Est. + Omega vs Crossbar       |
| **2026 Feb S1** | ASG 5 etapas (`EX=1c` / `MULT 2c`)          | **T3 Vectorial:** Código + `VLR=48`, $T_{\text{arr}}$, $T_{\text{elem}}$ (3 casos) | **T4:** Test 3 preguntas (anillo 1D, hipercubo 5D=32, árbol $D=6$)    |
| **2026 Feb S2** | ASG 5 etapas (`EX=1c` / `MULT 3c`)          | **T2:** Predictor de **Torneo híbrido** (`P0 gshare` + `P1` global + selector `M`) | **T4:** Test justificado (escalabilidad/eficiencia, $K_n$, hipercubo) |
| **2026 Sep**    | ASG 5 etapas (`EX=1c` / `MULT 3c`)          | **T3 VLIW:** `if (b[i]==0)` sin pred., con predicados y especulativo               | **T4:** Hipercubo 3D (dibujo, est/din, parámetros, `001->110`)        |

:::note[Patrón clarísimo]


* **Problema 1:** **100 % Tema 1 (Cronograma ASG)** — ¡Hay que llevarlo perfecto para asegurar 3 puntos en 25–30 min!
* **Problema 2:** En **Febrero** (`*_Febrero.pdf` / `*_Febrero-2.pdf`) alterna entre **Tema 2 (Smith y Torneo híbrido)** y **Tema 3 (Vectoriales)**; en **Septiembre** es **100 % Tema 3 (VLIW o Vectoriales)**.
* **Problema 3:** **100 % Tema 4** — Estáticas (Tabla 4.1 + Hipercubo), Dinámicas ($8\times 8$ Omega/Baseline/Butterfly + $p=64$) o test teórico justificado (escalabilidad/redes).

:::

***

## 2. Problema 1: Recetario Cronograma ASG de 5 Etapas (Tema 1)

### Reglas de oro que SIEMPRE aplican en el examen

1. **Registros leídos (`ID`) vs. escritos (`WB`):**
   * `ADD/MULT Rd, R1, R2` $\rightarrow$ Lee `R1, R2` | Escribe `Rd` (**UF Aritmética**)
   * `LD Rd, desp(Rb)` $\rightarrow$ Lee `Rb` | Escribe `Rd` (**UF Direccionamiento**)
   * `SD desp(Rb), Rf` $\rightarrow$ **Lee `Rb` Y `Rf`** | **No escribe registro** (**UF Direccionamiento**)
   * `JUMP Rk` $\rightarrow$ Lee `Rk` | Actualiza `CP` en `MEM` (**UF Dir./Salto**)
2. **Lectura y escritura simultánea en banco de registros:**
   * Si `i_prod` escribe `Rk` en `WB` en el ciclo $t$, `i_cons` puede ejecutar **`ID` en ese mismo ciclo $t$**. Mientras espera, `i_cons` se queda **detenida en `IF`** (y frena el `IF` de las siguientes).
3. **`JUMP Rk` y actualización del CP:**
   * Primero comprueba si `JUMP Rk` tiene riesgo RAW sobre `Rk` (¡en 5 exámenes hay un `LD Rk` justo antes!).
   * La instrucción secuencial siguiente entra en `IF` en el ciclo de `ID` del `JUMP` y se **anula** (`xx`).
   * Como el examen dice *"se puede leer una instrucción en el mismo ciclo que se actualiza el CP"* y el `CP` se actualiza en **`MEM`** (Fig. 1.13, p. 27), la instrucción destino empieza su **`IF` en el mismo ciclo que `MEM` del `JUMP`**.
4. **Apartado b) (`MULT` —y a veces `ADD`— de 2 o 3 ciclos en `EX`):**
   * **Lee si afecta solo a `MULT` o también a `ADD`** (¡`2025_Febrero` y `2025_Febrero-2` incluyen `ADD`!).
   * **Cuenta las UFs aritméticas:** con **1** UF aritmética no se solapan dos `EX` aritméticas (la 2.ª espera en `ID`); con **2** UFs aritméticas sí se solapan 2 `EX` aritméticas. La **UF de direccionamiento** (`LD`/`SD`) siempre puede solapar su `EX` con una `EX` aritmética.
   * **¡Exclusividad de `MEM` y `WB`!** Aunque `EX` de `LD`/`SD` termine a la vez o alcance a una `MULT` más lenta, **dos instrucciones nunca pueden coincidir en `MEM` (ni en `WB`, `ID`, `IF`) en el mismo ciclo** (Fig. 1.19, p. 33).

***

## 3. Problema 2A: Predicción Dinámica de Saltos (Tema 2)

1. **Dibuja/verifica la máquina de estados del enunciado antes de nada:**
   * Smith estándar (p. 103): `11(ST) <-> 10(WT) <-> 01(WN) <-> 00(SN)` (MSB = predicción).
   * Ojo si el enunciado cambia las flechas (histéresis o máquina propia como `2022_Febrero` / `2023_Febrero-2`, o predictor de **Torneo híbrido** en `2026_Febrero-2` con `dir >> 2`).
2. **Cuenta bien las ejecuciones reales del bucle:**
   * Bucle `for` o `do...while` de $K$ iteraciones (comprobación al final): **$K-1$ veces Efectivo (`T`) y $1$ vez No Efectivo (`NT`)**.
   * Sentencia `if (cond) then Op` dentro de bucle: aclara explícitamente que en ensamblador `if !(cond) goto fin_if` es **`T` cuando NO se cumple la condición** (salta el `then`) y **`NT` cuando SÍ se cumple**.
3. **Historial exclusivo vs. único:**
   * **Exclusivo:** una tabla por cada salto (`S1`, `S2`, `S3` independientes).
   * **Único:** una sola tabla en estricto orden cronológico de ejecución (en `for x=1..10 { S2; S3; } // S1`: el orden es `S2 -> S3 -> S1`; en bucles anidados: todo el bucle interno `S2` y luego `S1`).
4. **Porcentajes:**

   $$
   \%\text{Acierto}_{S_i} = \frac{\text{Aciertos}_{S_i}}{\text{Total}_{S_i}}\times 100 \qquad \%\text{Global} = \frac{\sum \text{Aciertos}}{\sum \text{Total}}\times 100
   $$

***

## 4. Problema 2B: VLIW y Vectoriales (Tema 3)

### 4.1 VLIW

* **Distancia entre productor y consumidor:** si la operación en fila $k$ tiene latencia $L$, la dependiente RAW va en fila **$\ge k + L$**.
* **Hueco de retardo de salto:** si el enunciado indica *hueco de retardo de 1 ciclo*, la instrucción inmediatamente siguiente al salto **se ejecuta siempre** (aprovéchala para meter `SUBI` o una operación independiente, o pon fila vacía si no cabe nada). Si indica *"sin hueco de retardo"*, el siguiente ciclo tras el salto puede usarse ya como nueva iteración/bloque.
* **Desenrollamiento + `SUBI` adelantado:** si mueves `SUBI R1, R1, #8*k` antes de los `SD`, suma `+8*k` a los desplazamientos de esos `SD`.
* **Segmentación software:** busca la primera fila donde convivan operaciones de iteraciones distintas sin dependencias dentro de esa fila (**núcleo/patrón**); lo anterior es **prólogo** y lo posterior **epílogo**. ¡Ojo al n.º de unidades L/S! Con **1** unidad L/S no pueden ir `LD` y `SD` en la misma fila VLIW.
* **Predicados (`if-conversion`):** elimina saltos internos del `if-then-else` con `PRED_EQ P1, P2, reg, val` y ejecuta ambas ramas etiquetadas con `(P1)` y `(P2)`.
* **Métricas VLIW:**

  $$
  \text{OPC} = \frac{\text{Ops útiles}}{\text{Ciclos}} \qquad \text{Tamaño} = \text{N.}^{\text{o}}\text{ instr}\times \text{slots}\times \text{bytes/slot} \qquad \%\text{Desp.} = \left(1 - \frac{\text{Ops útiles}}{\text{N.}^{\text{o}}\text{ instr}\times \text{slots}}\right)\times 100
  $$

### 4.2 Procesadores Vectoriales

* **Fórmula general de bucle vectorizado:**

  $$
  T_n = T_{\text{base}} + \left\lceil\frac{n}{\text{MVL}}\right\rceil(T_{\text{bucle}} + T_{\text{arranque}}) + n \cdot T_{\text{elemento}} \qquad R_n = \frac{\text{FLOP/elem}\cdot n}{T_n}
  $$

* **Reglas de $T_{\text{arranque}}$ y $T_{\text{elemento}}$ (sin solapamiento entre convoyes):**
  * **Sin encadenamiento:** ni RAW ni riesgo estructural en el mismo convoy. $T_{\text{elemento}} = \text{n.}^{\text{o}}\text{ convoyes}$; arranque de cada convoy = $\max(\text{arranques del convoy})$.
  * **Con encadenamiento:** permite RAW en el mismo convoy (prohibido riesgo estructural). Reduce $T_{\text{elemento}}$, pero en cada cadena `A -> B` los arranques **se suman** ($T_{\text{arr},A} + T_{\text{arr},B}$).
  * **Con solapamiento entre convoyes:** oculta los arranques de los convoyes posteriores al primero ($T_{\text{arranque}}$ visible mínimo) permitiendo reutilizar UFs antes de que acabe el convoy anterior (Fig. 3.29b y Fig. 3.37, pp. 259 y 272).

* **Bancos de memoria y *stride*:**
  * Mínimo de bancos (potencia de 2): **$m \ge T_a$, $m = 2^k$**.
  * Bancos efectivos con *stride* $s$ palabras: **$m_{\text{ef}} = \dfrac{m}{\gcd(m, s)}$**.
  * En acceso asíncrono (Fig. 3.31b, p. 262): petición al banco $b$ en ciclo $t \implies$ entrega en $[t+T_a,\, t+T_a+1]$; el mismo banco vuelve a estar libre en **$t + T_a$**. Con *stride* = 1 (sin conflictos): $T_n = T_a + n$. Con matriz $N\times N$ por filas, recorrer una columna equivale a `stride = N` palabras.

***

## 5. Problema 3: Redes Estáticas y Dinámicas (Tema 4)

### 5.1 Identificación Rápida de Redes Estáticas (Tabla 4.1, p. 319)

* **Estrella ($p$):** $D = 2$, $C_a = 1$, $B = 1$, $C = p - 1$. *(Desventaja: cuello de botella y punto único de fallo en nodo central).*
* **Completamente conectada ($p$):** $D = 1$, $C_a = p - 1$, $B = p^2/4$, $C = p(p-1)/2$. *(Desventaja: coste cuadrático $O(p^2)$, no escalable).*
* **Árbol binario ($p$):** $D = 2\log_2\frac{p+1}{2}$, $C_a = 1$, $B = 1$, $C = p - 1$. *(Desventaja: cuello de botella en la raíz; solución: Fat Tree).*
* **Anillo ($p$):** *Red unidimensional* (¡$\neq$ bidimensional!). $D = \lfloor p/2\rfloor$, $C_a = 2$, $B = 2$, $C = p$.
* **Malla 2D abierta ($p$):** $D = 2(\sqrt{p}-1)$, $C_a = 2$, $B = \sqrt{p}$, $C = 2(p-\sqrt{p})$.
* **Toro / Malla 2D cerrada ($p$):** $D = 2\lfloor\sqrt{p}/2\rfloor$, $C_a = 4$, $B = 2\sqrt{p}$, $C = 2p$.
* **Hipercubo ($p = 2^d$):** $D = d$, $C_a = d$, $B = p/2$, $C = \frac{p\cdot d}{2}$.
  * **Encaminamiento:** $R = A \oplus B$. Invierte un bit a la vez (empezando por **LSB** si lo indica el enunciado).

### 5.2 Redes Multietapa $8\times 8$ y $p$ Entradas

* **N.º etapas y conmutadores ($2\times 2$):** $\log_2 p$ etapas, $p/2$ conm./etapa $\Rightarrow$ **$\frac{p}{2}\log_2 p$** conmutadores totales.
* **Omega:** conexiones = **barajamiento perfecto** (rotación 1 bit a la **izquierda**). Ruta por **destino $B$ (MSB $\to$ LSB)**: `0` = salida superior, `1` = salida inferior. N.º de cruces en el camino = n.º de unos en $A \oplus B$.
* **Baseline:** $C_0$ directa; $C_1$ = **barajamiento perfecto inverso** (rotación a la **derecha** de 3 bits en $8\times 8$); $C_2$ = rotación a la **derecha** de los 2 bits bajos dentro de cada mitad de 4 puertos (`001 <-> 010` y `101 <-> 110`). Ruta por **destino $B$ (MSB $\to$ LSB)**: `0` = sup., `1` = inf.
* **Butterfly:** $C_0$ directa; etapa $i$: `[i, j]` conecta a `[i+1, j]` y $[i+1,\; j \oplus 2^i]$ ($G_0 \to G_1$ cruza `0-1, 2-3`; $G_1 \to G_2$ cruza `0-2, 1-3`). Ruta por **XOR de conmutadores** $R = A_{\text{conm}} \oplus B_{\text{conm}}$ empezando por **LSB**: $R_i = 0$ selecciona el **enlace recto** hacia $[i+1, j]$ y $R_i = 1$ selecciona el **enlace cruzado** hacia $[i+1, j \oplus 2^i]$ (y en la última etapa, el LSB de $B$ elige salida sup./inf.).
* **Principal desventaja común a todas las redes multietapa:** Son **redes bloqueantes** (ciertas conexiones simultáneas compiten por un enlace interno y se bloquean).

***

## 6. ✍️ Qué Anotar a Mano en tu Libro para el Examen

Como la UNED te permite llevar el libro oficial **anotado a mano**, prepara estos *post-its mentales* manuscritos directamente en sus páginas:

1. **Pág. 27 (Fig. 1.13):** Anota al margen las 4 reglas del examen: *(1) `ID` y `WB` mismo ciclo $\Rightarrow$ `ID_cons >= WB_prod`; (2) `IF_dest = MEM_jump`; (3) `SD` lee **ambos** registros en `ID`; (4) `MEM` y `WB` nunca se solapan.*
2. **Pág. 103 (Fig. 2.16):** Anota: *En `if (cond) then Op`, el salto compilado es `if !(cond) goto fin` (`T` cuando NO se cumple).*
3. **Pág. 223 / 227 / 237:** Marca con separadores visuales los ejemplos de desenrollamiento, segmentación software y `PRED_EQ` + las 3 fórmulas VLIW (`OPC`, `Tamaño`, `% Desaprovechado`).
4. **Pág. 259 / 262 / 267–272:** Anota al margen de Fig. 3.31: *$m \ge T_a$ ($m=2^k$), $m_{\text{ef}} = m/\gcd(m,s)$, periodo de banco = $T_a$.*
5. **Pág. 319 (Tabla 4.1) y pp. 324–326:** Anota en p. 324 el ejemplo $8\times 8$ de **Omega** (rot. izq.), en p. 325 la tabla de **Baseline $8\times 8$** (`C1` rot. der. 3b, `C2` `001<->010` y `101<->110`), y en p. 326 la **Butterfly $8\times 8$** (`C1` `0-1, 2-3`; `C2` `0-2, 1-3`).
