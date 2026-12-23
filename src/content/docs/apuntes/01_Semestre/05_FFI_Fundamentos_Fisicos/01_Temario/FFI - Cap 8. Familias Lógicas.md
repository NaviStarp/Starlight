---
title: FFI - Cap 8. Familias Lógicas
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap8
  - familias-logicas
  - dtl
  - ttl
  - ecl
  - cmos
  - nmos
---

# ⚡ Cap 8. Familias Lógicas

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 10 h. **NO entra en la PEC 2** (se estudia tras Navidad), pero **es fija en el examen final** (Pregunta 6 de 1 punto en *2026 Feb-2*, *2025 Feb*, *2024 Sep*, *2024 Feb*, *2024 Feb-2*, *2023 Sep*, *2023 Feb*, *2023 Feb-2*, *2022 Feb*, *2022 Feb-2* — ¡10 de 15 exámenes!; en *2026 Sep* P6 cayó un BJT con interruptor).
**Las 3 topologías favoritas de la UNED:**

1. **Puerta TTL NAND** con multiemisor, transistor expansor/separador de fase $T_B$ y salida *totem-pole* ($T_C, D_0, T_D$) (*5 exámenes*).
2. **Puerta DTL NAND** con diodos de entrada, desplazadores de nivel $D_3, D_4$ y BJT inversor (*3 exámenes, incl. variante 2026 Feb-2*).
3. **Puerta lógica NMOS y CMOS** (*2025 Feb*, *2024 Feb-2*).

:::

***

## 8.1–8.3 Características de las puertas lógicas

En **lógica positiva**, el nivel alto ($V_H$) es `"1"` lógico y el nivel bajo ($V_L$) es `"0"` lógico (típico TTL/DTL: `"1" = 5 V`, `"0" = 0.2 V`).

### Parámetros fundamentales (muy preguntables en miniproblemas teóricos/numéricos)

* **Niveles lógicos:**
  * $V_{OH}$: tensión mínima garantizada a la salida para un `"1"`.
  * $V_{OL}$: tensión máxima garantizada a la salida para un `"0"`.
  * $V_{IH}$: tensión mínima a la entrada interpretada como `"1"`.
  * $V_{IL}$: tensión máxima a la entrada interpretada como `"0"`.
* **Márgenes de ruido:**

  $$
  NM_H = V_{OH} - V_{IH}, \qquad NM_L = V_{IL} - V_{OL}
  $$

  *(Indican cuánto ruido eléctrico aguanta una señal entre la salida de una puerta y la entrada de la siguiente sin cambiar de valor lógico).*
* **Flexibilidad lógica:**
  * **Fan-in:** número máximo de entradas de la puerta.
  * **Fan-out:** número máximo de entradas idénticas que puede alimentar una salida sin salirse de $V_{OH}$/$V_{OL}$: $\min\!\left(\left\lfloor \left|\dfrac{I_{OL\max}}{I_{IL}}\right| \right\rfloor,\ \left\lfloor \left|\dfrac{I_{OH\max}}{I_{IH}}\right| \right\rfloor\right)$.
* **Disipación de potencia ($P_D$):** media entre nivel alto y bajo, $P_D = V_{CC}\dfrac{I_{CCH} + I_{CCL}}{2}$.
* **Velocidad de actuación:** Retardo de propagación $t_P = \dfrac{t_{PHL} + t_{PLH}}{2}$.
* **Producto potencia–retardo ($P_D \cdot t_P$):** Energía por conmutación \[pJ o fJ]; mide la eficiencia global de una familia.

***

## 8.4 Familia Lógica Bipolar Saturada (RTL, DTL, TTL)

En todas ellas, los BJT conmutan entre **corte** y **saturación**, lo que limita la velocidad por la carga almacenada en saturación.

### Parámetros estándar UNED para análisis paso a paso

Cuando el enunciado no indique otros (*2022 Feb-2*, *2023 Feb*, *2024 Sep*, etc.):

* Lógica positiva: `"1" = 5 V`, `"0" = 0.2 V`, $V_{CC} = 5\ \text{V}$.
* Diodos de silicio: $V_\gamma = 0.7\ \text{V}$ (o $0.6\text{--}0.7\ \text{V}$).
* BJT: $V_{BE,\text{activa}} \approx 0.7\ \text{V}$, $V_{BE,\text{sat}} = 0.8\ \text{V}$, $V_{CE,\text{sat}} = 0.2\ \text{V}$.

### 1. Lógica RTL (Resistencia–Transistor)

Transistores en paralelo con resistencias de base: si alguna entrada está en `"1"`, ese BJT satura y lleva la salida $V_O$ a $V_{CE,\text{sat}} = 0.2\ \text{V}$ (`"0"`). Es una **NOR**. Hoy obsoleta por bajo *fan-out* y pobre margen de ruido.

### 2. Lógica DTL (Diodo–Transistor) — Puerta NAND (*2023 Feb*, *2022 Feb-2*)

Esquema clásico: entradas $A, B$ conectadas a los **cátodos** de diodos $D_1, D_2$ con ánodos al nudo $P$; resistencia $R$ de $V_{CC}$ a $P$; dos diodos en serie $D_3, D_4$ de $P$ a la base de $T$ (con $R_B$ a tierra) y $R_C$ en colector.

* **Para que $T$ sature** haría falta $V_P \ge V_{\gamma D_3} + V_{\gamma D_4} + V_{BE,\text{sat}} = 0.7 + 0.7 + 0.8 = \mathbf{2.2\ \text{V}}$.
* **Caso 1 — Alguna entrada en `"0"` ($0.2\ \text{V}$)** (*2023 Feb*: $A=0, B=1$):
  1. El diodo de esa entrada ($D_1$) entra en **conducción directa**, fijando $V_P = V_A + V_\gamma = 0.2 + 0.7 = \mathbf{0.9\ \text{V}}$.
  2. El otro diodo ($D_2$, con cátodo a $5\ \text{V}$) queda **en inversa (corte)** porque $V_P - V_B = 0.9 - 5 < 0$.
  3. Como $V_P = 0.9\ \text{V} < 2.2\ \text{V}$ (ni siquiera supera $0.7+0.7=1.4\ \text{V}$), **$D_3$ y $D_4$ están en corte**, no llega corriente a la base de $T$, **$T$ está en corte** $\implies$ **$V_O \approx V_{CC} = 5\ \text{V}$ (`"1"`)**.
* **Caso 2 — Todas las entradas en `"1"` ($5\ \text{V}$)** (*2022 Feb-2*: $A=1, B=1$):
  1. Si conducen $D_3, D_4$ y satura $T$, entonces $V_P = 0.7 + 0.7 + 0.8 = 2.2\ \text{V}$.
  2. Como los cátodos de $D_1, D_2$ están a $5\ \text{V} > 2.2\ \text{V}$, **$D_1$ y $D_2$ están en corte** (inversa).
  3. Toda la corriente de $R$ va hacia $D_3, D_4$, entra en la base de $T$ (descontando $V_{BE,\text{sat}}/R_B$), **$T$ entra en saturación** $\implies$ **$V_O = V_{CE,\text{sat}} = 0.2\ \text{V}$ (`"0"`)**.

### 3. Lógica TTL (Transistor–Transistor) — Puerta NAND / Triestado UNED (*2024 Sep*, *2024 Feb*, *2023 Sep*, *2023 Feb-2*, *2022 Feb*)

El circuito estrella de los exámenes UNED combina:

* **Entrada multiemisor $T_A$** (actúa como puerta AND en entradas $A, B$); incluye un transistor de inhibición **$T$** con entrada $I$ cuyo colector (llevado a $V_{CC}$ mediante $R_5$) se conecta a un **3.er emisor de $T_A$** y al **cátodo de $D_1$** (cuyo ánodo va al colector de $T_B$ / base de $T_C$). Si $I = 0$, $T$ está en corte, $D_1$ queda en inversa (corte) y la puerta opera como NAND estándar $\overline{A\cdot B}$; si $I = 1$, $T$ satura a $0.2\ \text{V}$, fuerza la saturación de $T_A$ (cortando $T_B, T_D$) y polariza $D_1$ en directa dejando $V_{B(T_C)} \approx 0.9\ \text{V}$ (cortando también $T_C, D_0$: **alta impedancia Z**).
* **Separador de fase $T_B$** con $R_2 = 1.4\ \text{k}\Omega$ y $R_3 = 1\ \text{k}\Omega$.
* **Etapa de salida (*totem-pole*):** $T_C$ arriba + diodo $D_0$ (asegura el corte de $T_C$ cuando $T_B$ satura) + $T_D$ abajo.

:::note[Análisis mecánico del TTL estándar UNED (Paso a Paso)]
Calcula los umbrales de tensión en la base de $T_B$: para que conduzcan **$T_B$ y $T_D$ en saturación**, la base de $T_B$ necesita:

$$
V_{B(T_B)} = V_{BE,\text{sat}}(T_B) + V_{BE,\text{sat}}(T_D) = 0.8 + 0.8 = \mathbf{1.6\ \text{V}}
$$

*(y en $T_A$, el diodo base–colector necesita $0.7\ \text{V}$, luego la base de $T_A$ estaría a $1.6 + 0.7 = \mathbf{2.3\ \text{V}}$).*

* **Escenario A — Alguna entrada $A$ o $B$ vale `"0"` ($0.2\ \text{V}$) (y $I=0$):**
  1. Si $I=0$ ($0.2\ \text{V} < 0.7\ \text{V}$), $T$ está en **corte** y su colector queda a $5\ \text{V}$ por $R_5$, dejando el 3.er emisor de $T_A$ y **$D_1$ en corte**.
  2. En el multiemisor $T_A$, el emisor a $0.2\ \text{V}$ polariza en **directa** su unión base–emisor: $V_{B(T_A)} = 0.2 + 0.8 = \mathbf{1.0\ \text{V}}$ (con $V_{BE,\text{sat}} = 0.8\ \text{V}$; o $0.9\ \text{V}$ tomando $0.7\ \text{V}$). Si otra entrada está a $5\ \text{V}$, ese emisor queda en inversa.
  3. Como $V_{B(T_A)} \approx 1.0\ \text{V} < 2.3\ \text{V}$, **$T_A$ trabaja en saturación** (llevando el colector de $T_A$ = base de $T_B$ a $0.2 + 0.2 = \mathbf{0.4\ \text{V}}$, o descargando la base de $T_B$).
  4. Con $V_{B(T_B)} \approx 0.4\ \text{V} < 1.6\ \text{V}$, **$T_B$ está en corte** y **$T_D$ está en corte** ($V_{E(T_B)} = 0\ \text{V}$).
  5. Al estar $T_B$ y $D_1$ en corte, toda la corriente de $R_2$ entra a la base de **$T_C$**, que entra en **conducción/activa** (junto con $D_0$ en directa), llevando la salida a nivel alto (`"1"` lógico):

     $$
     V_O = V_{CC} - I_B R_2 - V_{BE}(T_C) - V_\gamma(D_0) \approx 5 - 0.7 - 0.7 \approx \mathbf{3.4\text{--}3.6\ \text{V}}
     $$
* **Escenario B — Todas las entradas $A=1, B=1$ ($5\ \text{V}$) (y $I=0$, $T$ en corte):**
  1. Los emisores de $T_A$ están a $5\ \text{V}$ $\implies$ las uniones BE de $T_A$ quedan en **inversa**, pero la unión **base–colector (BC) de $T_A$ queda en directa** ($T_A$ trabaja en **región activa inversa** / modo diodo BC): la corriente fluye de $V_{CC}$ por $R_1$ hacia la unión BC de $T_A$ y entra en la base de $T_B$.
  2. Esto eleva $V_{B(T_B)}$ hasta $\mathbf{1.6\ \text{V}}$, llevando a **$T_B$ a saturación** y a **$T_D$ a saturación**.
  3. En el colector de $T_B$: $V_{C(T_B)} = V_{E(T_B)} + V_{CE,\text{sat}}(T_B) = 0.8 + 0.2 = \mathbf{1.0\ \text{V}}$.
  4. Para que $T_C$ y $D_0$ condujeran haría falta $V_{C(T_B)} \ge V_{BE}(T_C) + V_\gamma(D_0) + V_{CE,\text{sat}}(T_D) = 0.7 + 0.7 + 0.2 = \mathbf{1.6\ \text{V}}$. Como $1.0\ \text{V} < 1.6\ \text{V}$, **$T_C$ y $D_0$ están en corte**.
  5. La salida queda fijada por $T_D$ saturado: **$V_O = V_{CE,\text{sat}}(T_D) = \mathbf{0.2\ \text{V}}$ (`"0"` lógico)**.
     *(Nota sobre TTL Schottky, LS/AS: añade un diodo Schottky entre base y colector para impedir que el BJT entre en saturación profunda, eliminando el tiempo de almacenamiento).*

:::

***

## 8.5 Familia Lógica ECL (Emisores Acoplados)

* **Principio:** Basada en el **amplificador diferencial** con fuente de corriente constante en el emisor común. Los BJT trabajan siempre entre **corte y región activa** (¡**nunca saturan**!), lo que la convierte en la familia bipolar **más rápida**.
* **Inconvenientes:** Alto consumo estático constante y pequeño margen de ruido ($\approx 0.2\ \text{V}$, con una excursión lógica reducida $\Delta V \approx 0.8\ \text{V}$; trabaja con alimentación negativa $V_{EE} = -5.2\ \text{V}$).
* **Puerta OR/NOR ECL:** Los transistores de entrada en paralelo comparten el colector para dar la salida **NOR**, y el transistor de referencia ($V_{BB}$) da simultáneamente la salida complementaria **OR** a través de seguidores de emisor.

***

## 8.6 Familia Lógica MOS y CMOS (*2025 Feb*, *2024 Feb-2*)

| Característica                       | **NMOS** (*2025 Feb*)                                                                        | **CMOS (NMOS + PMOS)** (*2024 Feb-2*)                                                   |
| :----------------------------------- | :------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- |
| **Red Pull-Up (arriba, a $V_{DD}$)** | Transistor carga $N_R$ (puerta a $V_{DD}$ o deplexión; siempre conduce como resistencia)     | **Red PMOS** (dual/complementaria a la de abajo): conduce cuando entrada = `"0"`        |
| **Red Pull-Down (abajo, a GND)**     | **Red NMOS** de lógica: conduce cuando entrada = `"1"`                                       | **Red NMOS**: conduce cuando entrada = `"1"`                                            |
| **Consumo estático**                 | **Alto cuando $V_O = 0$** (corriente directa de $V_{DD}$ a GND a través de $N_R$ y red NMOS) | **Prácticamente CERO** en ambos estados estáticos (nunca conducen ambas redes a la vez) |
| **Salida $V_{OH}$ / $V_{OL}$**       | $V_{OH} = V_{DD} - V_T$ (si carga de enriquecimiento), $V_{OL} \approx 0\ \text{V}$          | Excursión rail-to-rail: $V_{OH} = V_{DD}$, $V_{OL} = 0\ \text{V}$                       |

### Reglas rápidas para deducir la función lógica en NMOS / CMOS

* En **NMOS** (*Pull-down*):
  * **Transistores en SERIE** $\implies$ condición **AND** ($\cdot$) para conectar a masa.
  * **Transistores en PARALELO** $\implies$ condición **OR** ($+$) para conectar a masa.
  * Como la red NMOS tira la salida hacia **`0`**, la función final es la **negada** de la red NMOS:
    * Ej. *2025 Feb*: $N_A, N_B$ en serie, y ese conjunto en paralelo con $N_C \implies F(A,B,C) = \overline{A\cdot B + C}$.
      * Para $(0,0,0)$: $N_A, N_B, N_C$ en **corte**, y sin corriente DC de salida el transistor de carga $N_R$ carga la salida en **saturación** hasta el umbral del corte ($V_O = V_{DD} - V_{TN}$, nivel `"1"`).
      * Para $(1,1,1)$: $N_A, N_B, N_C$ conducen (zona **óhmica**), $N_R$ en **saturación** $\implies F = 0$ ($\approx 0\ \text{V}$).
* En **CMOS** (*2024 Feb-2*):
  * **PMOS** conduce con entrada **`0`** (corte con `1`). **NMOS** conduce con entrada **`1`** (corte con `0`).
  * Las redes arriba (PMOS) y abajo (NMOS) son siempre **duales**: si abajo están en serie (como $N_1, N_2$ en *2024 Feb-2*), arriba los PMOS ($P_1, P_2$) están en paralelo $\implies$ **NAND** ($V_O = \overline{A\cdot B}$). Si abajo están en paralelo y arriba en serie $\implies$ **NOR** ($V_O = \overline{A + B}$).

### Resumen comparativo de Familias Lógicas

| Familia               | Velocidad              | Consumo estático          | Margen de ruido                   | Integración |
| :-------------------- | :--------------------- | :------------------------ | :-------------------------------- | :---------- |
| **TTL estándar / LS** | Media–Alta             | Medio                     | Bueno (\~0.4 V)                   | Media       |
| **ECL**               | **Máxima** (no satura) | **Muy alto**              | Bajo                              | Baja        |
| **NMOS**              | Media                  | Medio (cuando salida=0)   | Moderado                          | Alta        |
| **CMOS**              | Media–Alta             | **Mínimo (\~0 estático)** | **Excelente** (\~30–45% $V_{DD}$) | **Máxima**  |
