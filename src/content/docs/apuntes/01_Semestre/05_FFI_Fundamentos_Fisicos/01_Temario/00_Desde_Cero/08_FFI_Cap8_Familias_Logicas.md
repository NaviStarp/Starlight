---
title: 08 — Familias Lógicas desde Cero
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - desde-cero
  - cap8
  - familias-logicas
  - dtl
  - ttl
  - cmos
  - nmos
---

# ⚡ 08. Familias Lógicas desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Entender cómo se fabrican las puertas lógicas (`NOT`, `NAND`, `NOR`) usando diodos y transistores reales.
* Calcular **márgenes de ruido ($NM_H, NM_L$)** y parámetros de hojas de características (candidatos a miniproblema exacto).
* Seguir el **efecto dominó** en las 4 puertas que caen en el examen de la UNED (**CMOS, NMOS, DTL y TTL**) para saber justificar qué hace cada componente sin memorizar de carrerilla.

:::

***

## 📖 Diccionario de símbolos del Capítulo 8

|      Símbolo     | Nombre              |                Valor típico (TTL/DTL)                | Qué significa                                                            |
| :--------------: | :------------------ | :--------------------------------------------------: | :----------------------------------------------------------------------- |
|   `"1"` ($V_H$)  | Nivel lógico alto   |                     $5\ \text{V}$                    | Voltaje que representa un `1` digital.                                   |
|   `"0"` ($V_L$)  | Nivel lógico bajo   |                    $0.2\ \text{V}$                   | Voltaje que representa un `0` digital.                                   |
| $V_{OH}, V_{OL}$ | Salida alta / baja  | $V_{OH}\ge 2.4\ \text{V}$, $V_{OL}\le 0.4\ \text{V}$ | Voltajes garantizados a la **salida** de una puerta.                     |
| $V_{IH}, V_{IL}$ | Entrada alta / baja | $V_{IH}\ge 2.0\ \text{V}$, $V_{IL}\le 0.8\ \text{V}$ | Voltajes aceptados a la **entrada** de la puerta siguiente.              |
|   $NM_H, NM_L$   | Márgenes de ruido   |           $V_{OH}-V_{IH}$, $V_{IL}-V_{OL}$           | Cuánto ruido eléctrico aguanta el cable sin confundir un `1` con un `0`. |
|     *Fan-out*    | Factor de carga     |                    entero (ej. 10)                   | Cuántas puertas iguales puedo enchufar a la salida sin sobrecargarla.    |

***

## 1. Características de las puertas lógicas (Miniproblemas numéricos)

Imagina que una puerta envía una señal a otra por un cable ruidoso:

* Para que un **`1`** no se estropee, la emisora lo saca como mínimo a $V_{OH}$ y la receptora lo acepta desde $V_{IH}$:

  $$
  NM_H = V_{OH} - V_{IH}
  $$

* Para que un **`0`** no se estropee, la emisora lo saca como máximo a $V_{OL}$ y la receptora lo acepta hasta $V_{IL}$:

  $$
  NM_L = V_{IL} - V_{OL}
  $$

* **Potencia disipada media ($P_D$)** y **retardo de propagación ($t_P$):**

  $$
  P_D = V_{CC}\cdot \frac{I_{CCH} + I_{CCL}}{2}, \qquad t_P = \frac{t_{PHL} + t_{PLH}}{2}
  $$

* **Fan-out:** es el mínimo entre $\left\lfloor \left|\dfrac{I_{OH\max}}{I_{IH}}\right| \right\rfloor$ y $\left\lfloor \left|\dfrac{I_{OL\max}}{I_{IL}}\right| \right\rfloor$ (usando valor absoluto por convenio de signos de corrientes y redondeando siempre **hacia abajo**, porque no puedes conectar media puerta).

***

## 2. Las 4 familias lógicas del examen (de la más fácil a la más compleja)

Vamos a entenderlas como un **efecto dominó** de izquierda (entradas) a derecha (salida $V_O$).

### Familia 1 — CMOS (*Febrero 2024-2, P6*) — ¡La más fácil!

En **CMOS** siempre hay dos equipos trabajando por turnos, y **NUNCA conducen los dos equipos a la vez** (por eso casi no gastan batería en reposo!):

* **Arriba (conectado a $V_D$, Pull-Up):** transistores **PMOS** (tienen una bolita o flecha hacia fuera; **CONDUCEN con `"0"`** y se cortan con `"1"`). Son los que tiran la salida hacia **`1` ($V_D$)**.
* **Abajo (conectado a Tierra, Pull-Down):** transistores **NMOS** (**CONDUCEN con `"1"`** y se cortan con `"0"`). Son los que tiran la salida hacia **`0` ($0\ \text{V}$)**.

**Ejemplo típico: CMOS NAND ($A, B$):**

* Abajo: $N_1$ (entrada $A$) y $N_2$ (entrada $B$) están en **serie**. Solo conectan la salida a Tierra si **$A=1$ Y $B=1$**.
* Arriba: $P_1$ (entrada $A$) y $P_2$ (entrada $B$) están en **paralelo**. Basta que **$A=0$ O $B=0$** para conectar la salida a $V_D$ (`1`).
* Resultado: $V_O = 0$ solo cuando $A=B=1$, es decir, **$V_O = \overline{A\cdot B}$ (NAND)**!

***

### Familia 2 — NMOS (*Febrero 2025, P6*)

En **NMOS** solo usamos transistores canal N:

* Arriba hay un transistor de carga $N_R$ con puerta unida a $V_{CC}$ (actúa como resistencia de carga, siempre en **saturación** si pasa corriente, o tirando hacia $V_{CC}-V_T$ si abajo está todo cortado).
* Abajo está la red lógica de transistores NMOS (conducen en **zona óhmica** con `"1"`, en **corte** con `"0"`):
  * **En serie = Y ($\cdot$)** para tirar la salida a `0`.
  * **En paralelo = O ($+$)** para tirar la salida a `0`.
* Como la red de abajo tira hacia **`0`**, la función lógica de salida es siempre la **negada** de la red inferior. Por ejemplo, en *Febrero 2025*: $(N_A \text{ serie } N_B) \parallel N_C \implies F(A,B,C) = \overline{A\cdot B + C}$.

***

### Familia 3 — DTL NAND (*Febrero 2023, Febrero 2022-2*)

Aquí aparecen los diodos y el BJT con valores fijos de examen UNED: **`1` = $5\ \text{V}$, `0` = $0.2\ \text{V}$, $V_\gamma = 0.7\ \text{V}$, $V_{BE,\text{sat}} = 0.8\ \text{V}$, $V_{CE,\text{sat}} = 0.2\ \text{V}$**.

Mira la cadena de izquierda a derecha:

* Entradas $A, B$ conectadas a los **cátodos** de los diodos $D_1, D_2$. Sus ánodos se juntan en el punto central **$P$** (conectado a $V_{CC}=5\ \text{V}$ mediante $R$).
* Desde $P$ hacia la derecha hay **dos diodos en serie ($D_3, D_4$)** entrando a la base del transistor $T$ (con $R_B$ a tierra), y la salida $V_O$ está en el colector de $T$.

**La pregunta clave que lo decide TODO:** *¿Qué voltaje hace falta en $P$ para encender $D_3 + D_4 + T$ en saturación?*

$$
V_{P,\text{necesaria}} = V_\gamma(D_3) + V_\gamma(D_4) + V_{BE,\text{sat}}(T) = 0.7 + 0.7 + 0.8 = \mathbf{2.2\ \text{V}}
$$

Ahora solo hay dos casos posibles:

1. **Si ALGUNA entrada vale `"0"` ($0.2\ \text{V}$):** el diodo de esa entrada ($D_1$) ve $0.2\ \text{V}$ en su cátodo y $5\ \text{V}$ arriba por $R$, así que **conduce en directa** y **clava el punto $P$ a $V_P = 0.2 + 0.7 = \mathbf{0.9\ \text{V}}$**.
   Como $0.9\ \text{V}$ está muy por debajo de $2.2\ \text{V}$, **$D_3$ y $D_4$ quedan en CORTE**, no entra corriente a $T$, **$T$ queda en CORTE**, y la salida sube hasta **$V_O = V_{CC} = \mathbf{5\ \text{V}}$ (`"1"`)**! *(Y si otra entrada estaba a $5\ \text{V}$, su diodo queda en inversa/corte porque $0.9 < 5$)*.
2. **Si TODAS las entradas valen `"1"` ($5\ \text{V}$):** ninguna tira de $P$ hacia abajo, así que $P$ sube hasta **$2.2\ \text{V}$**, encendiendo **$D_3$ y $D_4$** y llevando a **$T$ a SATURACIÓN**.
   Ahora $D_1$ y $D_2$ tienen $2.2\ \text{V}$ en el ánodo y $5\ \text{V}$ en el cátodo $\implies$ **corte (inversa)**. Y $T$ saturado lleva la salida a **$V_O = V_{CE,\text{sat}} = \mathbf{0.2\ \text{V}}$ (`"0"`)**.

***

### Familia 4 — TTL estándar UNED (*5 exámenes de 2022 a 2024*)

Es la versión rápida de la DTL: cambia los diodos de entrada por un **transistor multiemisor $T_A$**, usa un separador de fase $T_B$ y pone arriba y abajo dos transistores de salida en columna (*totem-pole*: $T_C$, diodo $D_0$, y $T_D$ abajo). En la variante **TTL triestado** se añade un **transistor de inhibición $T$** (entrada $I$) y un **diodo $D_1$** unido al colector de $T$ y a la base de $T_C$: si $I=0=0.2\ \text{V}$, $T$ y $D_1$ están en **corte** y funciona como NAND normal; si $I=5\ \text{V}$, $T$ satura, fuerza la saturación de $T_A$ (cortando $T_B, T_D$) y polariza $D_1$ en directa (cortando también $T_C$ y $D_0$), dejando la salida en **alta impedancia (Z)**.

**Guion exacto del efecto dominó en TTL (memoriza los umbrales $0.9\ \text{V}$ vs $1.6\ \text{V}$):**
Para encender la pareja de abajo (**$T_B$ y $T_D$ en saturación**), la base de $T_B$ necesita:

$$
V_{B(T_B)} = V_{BE,\text{sat}}(T_B) + V_{BE,\text{sat}}(T_D) = 0.8 + 0.8 = \mathbf{1.6\ \text{V}}
$$

* **Si ALGUNA entrada ($A$ o $B$) es `"0"` ($0.2\ \text{V}$) (y $I=0 \implies T$ en corte):**
  1. Ese emisor de $T_A$ entra en **directa**, bajando la base de $T_A$ a $0.2 + 0.8 = 1.0\ \text{V}$ (con $V_{BE,\text{sat}} = 0.8\ \text{V}$; o $0.9\ \text{V}$ si se toma $0.7\ \text{V}$). Como harían falta $0.7 + 1.6 = 2.3\ \text{V}$ para alimentar a $T_B$ y $T_D$, **$T_A$ satura** y vacía la base de $T_B$ (queda en $\approx 0.4\ \text{V} < 1.6\ \text{V}$).
  2. Resultado: **$T_B$ en CORTE** y **$T_D$ en CORTE**.
  3. Al estar $T_B$ cortado, toda la corriente de $R_2$ entra a la base de **$T_C$ (conducción/activa)** y pasa por **$D_0$ (directa)**, dando salida alta: **$V_O \approx 5 - 0.7 - 0.7 \approx 3.4\text{–}3.6\ \text{V}$ (`"1"`)**.
* **Si TODAS las entradas ($A=1, B=1$) son `"1"` ($5\ \text{V}$) (y $I=0 \implies T$ en corte):**
  1. Los emisores de $T_A$ están a $5\ \text{V}$ $\implies$ uniones BE de $T_A$ en **inversa**. Pero la corriente de $V_{CC}$ por $R_1$ cruza su unión Base–Colector hacia la base de $T_B$ ($T_A$ trabaja en **región activa inversa**).
  2. Esa corriente sube la base de $T_B$ a **$1.6\ \text{V}$**, llevando a **$T_B$ y $T_D$ a SATURACIÓN**.
  3. El colector de $T_B$ cae a $V_{C(T_B)} = V_{BE,\text{sat}}(T_D) + V_{CE,\text{sat}}(T_B) = 0.8 + 0.2 = \mathbf{1.0\ \text{V}}$.
  4. Para encender $T_C + D_0$ encima de $V_O = 0.2\ \text{V}$ harían falta $0.7 + 0.7 + 0.2 = 1.6\ \text{V}$. Como $1.0\ \text{V} < 1.6\ \text{V}$, **$T_C$ y $D_0$ están en CORTE**!
  5. La salida la fija $T_D$ saturado: **$V_O = V_{CE,\text{sat}}(T_D) = \mathbf{0.2\ \text{V}}$ (`"0"`)**.

### Mención rápida a ECL (Emisores Acoplados)

* Usa un **amplificador diferencial**. Sus transistores trabajan entre corte y activa (**NUNCA saturan**), así que no pierden tiempo vaciando carga de saturación: es la familia bipolar **más rápida**, pero tiene el **mayor consumo estático** y un margen de ruido pequeño.

***

## 📝 Ejercicios resueltos paso a paso

### Nivel 1 — Básico: Márgenes de ruido y Fan-out (estilo Miniproblema)

> **Enunciado:** Una puerta lógica tiene $V_{OH} = 3.5\ \text{V}$, $V_{OL} = 0.3\ \text{V}$, $V_{IH} = 2.0\ \text{V}$, $V_{IL} = 0.8\ \text{V}$, $I_{OH\max} = 400\ \mu\text{A}$, $I_{OL\max} = 8\ \text{mA}$, $I_{IH} = 20\ \mu\text{A}$, $I_{IL} = 0.4\ \text{mA}$. Calcula $NM_H$, $NM_L$ y el *fan-out*.

1. **Márgenes de ruido:**
   * $NM_H = V_{OH} - V_{IH} = 3.5 - 2.0 = \mathbf{1.5\ \text{V}}$
   * $NM_L = V_{IL} - V_{OL} = 0.8 - 0.3 = \mathbf{0.5\ \text{V}}$
2. **Fan-out en estado alto y en estado bajo:**
   * En alto (`1`): $\dfrac{I_{OH\max}}{I_{IH}} = \dfrac{400\ \mu\text{A}}{20\ \mu\text{A}} = 20$.
   * En bajo (`0`): $\dfrac{I_{OL\max}}{I_{IL}} = \dfrac{8\ \text{mA}}{0.4\ \text{mA}} = 20$.
   * El *fan-out* es el mínimo de ambos: **20 puertas**.

***

### Nivel 2 — Puerta DTL NAND (*Febrero 2023, P6*)

> **Enunciado:** En el circuito DTL NAND estándar ($V_{CC} = 5\ \text{V}$, `"1"=5 V`, `"0"=0.2 V`, $V_\gamma = 0.7\ \text{V}$, $V_{BE,\text{sat}}=0.8\ \text{V}$, $V_{CE,\text{sat}}=0.2\ \text{V}$), explica cómo trabaja cada componente y cuánto vale $V_O$ cuando $A = "0"$ y $B = "1"$.

1. **Estado de $D_1$ (entrada $A = 0.2\ \text{V}$):** su cátodo está bajo ($0.2\ \text{V}$) y su ánodo (punto $P$) conectado a $5\ \text{V}$ por $R$, por lo que **$D_1$ conduce en polarización directa**, fijando:

   $$
   V_P = V_A + V_\gamma = 0.2 + 0.7 = \mathbf{0.9\ \text{V}}
   $$

2. **Estado de $D_2$ (entrada $B = 5\ \text{V}$):** tiene $0.9\ \text{V}$ en ánodo y $5\ \text{V}$ en cátodo ($V_P - V_B = -4.1\ \text{V} < 0$) $\implies$ **$D_2$ en corte (polarización inversa)**.

3. **Estado de $D_3, D_4$ y $T$:** para que $D_3, D_4$ conduzcan y $T$ sature haría falta $V_P \ge 0.7 + 0.7 + 0.8 = 2.2\ \text{V}$ (ni siquiera alcanza $1.4\ \text{V}$ para los dos diodos). Por tanto **$D_3$ y $D_4$ están en corte**, $I_B = 0$ y **$T$ está en corte**.

4. **Salida:** sin corriente por $R_C$, la salida queda a **$V_O = V_{CC} = \mathbf{5\ \text{V}}$ (`"1"` lógico)**.

***

### Nivel 3 — Puerta NMOS lógica (*Febrero 2025, P6*)

> **Enunciado:** Circuito NMOS alimentado a $V_{CC} = 10\ \text{V}$ con transistor de carga $N_R$ (puerta unida a $V_{CC}$) arriba, y abajo una red pull-down donde $N_A$ y $N_B$ están en serie entre sí, y esa rama está en paralelo con $N_C$. Analiza el funcionamiento de los transistores y el valor lógico de $F(A,B,C)$ para $(0,0,0)$ y $(1,1,1)$.

1. **Función lógica:** La red inferior conecta la salida a masa (`0`) cuando ($A$ y $B$ valen `1`) o ($C$ vale `1`). Por tanto:

   $$
   F(A,B,C) = \overline{A\cdot B + C}
   $$

2. **Caso $(A=0, B=0, C=0)$:**
   * Todos los NMOS de abajo ($N_A, N_B, N_C$) reciben $0\ \text{V} < V_T$ en su puerta $\implies$ están todos en **CORTE** (la salida queda desconectada de tierra).
   * El transistor de carga $N_R$ (con $V_D = V_G = V_{CC}$) intenta llevar la salida a nivel alto ($V_O = V_{CC} - V_T$ cuando se corta por completo al alcanzar $V_{GS} = V_T$, habiendo conducido en **saturación** durante la carga). Salida lógica: **`"1"`**.

3. **Caso $(A=1, B=1, C=1)$:**
   * $N_A, N_B$ y $N_C$ tienen $V_{GS} \gg V_T$ y ofrecen un camino de muy baja resistencia a tierra: los tres trabajan en **ZONA ÓHMICA** (con $V_{DS}$ pequeño).
   * $N_R$ tiene $V_{DS} = V_{GS} > V_{GS} - V_T$, luego trabaja en **SATURACIÓN** circulando una corriente continua de $V_{CC}$ a tierra (consumo estático!). Salida lógica: **`"0"`** (tensión próxima a $0\ \text{V}$).

***

## 🎯 Autoevaluación rápida

1. En una puerta **CMOS NAND** (*2024 Feb-2, P6*) donde $P_1, P_2$ están en paralelo arriba y $N_1, N_2$ en serie abajo, indica exactamente qué transistores conducen (ON) y cuáles están en corte (OFF), y cuál es la salida $V_O$, cuando $A = "1"$ y $B = "0"$.
2. En la puerta **TTL estándar** (triestado), explica brevemente en qué estado están $T, T_A, T_B, T_C, D_0, T_D$ y cuánto vale $V_O$ cuando $A = "0"$, $B = "1"$ e $I = "0"$ (*2023 Feb-2, P6*).
3. ¿Qué familia lógica tiene el **menor consumo estático** (casi cero cuando no conmuta) y cuál es la **más rápida** de las bipolares por evitar la saturación?

:::note[Ver solución paso a paso]


1. **CMOS NAND con $A=1, B=0$:**
   * Entrada $A = 1$: **$N_1$ conduce (ON)**, **$P_1$ está en corte (OFF)**.
   * Entrada $B = 0$: **$N_2$ está en corte (OFF)**, **$P_2$ conduce (ON)**.
   * Como $N_1$ y $N_2$ están en serie y $N_2$ está abierto, el camino hacia Tierra queda cortado. En cambio, como $P_1$ y $P_2$ están en paralelo arriba y $P_2$ conduce, la salida se conecta a $V_D$: **$V_O = V_D$ (`"1"`)**.
2. **TTL con $A=0, B=1, I=0$:**
   * $I = 0 \implies$ **$T$ en corte** (y $D_1$ en corte).
   * En $T_A$: el emisor $A=0.2\ \text{V}$ queda en **directa** y el emisor $B=5\ \text{V}$ queda en inversa, fijando $V_{B(T_A)} = 0.2 + 0.8 = 1.0\ \text{V}$ (con $V_{BE,\text{sat}} = 0.8\ \text{V}$). Como ocurre siempre que *al menos una entrada* sea `"0"`, **$T_A$ entra en saturación** (baja $V_{B(T_B)} \approx 0.4\ \text{V} < 1.6\ \text{V}$).
   * Resultado: **$T_B$ y $T_D$ en corte**; **$T_C$ (activa/conducción) y $D_0$ (directa)** conducen $\implies$ **$V_O \approx 3.4\text{–}3.6\ \text{V}$ (`"1"`)**.
3. **Comparativa:** menor consumo estático $\implies$ **CMOS** (prácticamente cero); bipolar más rápida por trabajar fuera de saturación $\implies$ **ECL**.

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Sigue al tema 9 (el tema corto que regala puntos en miniproblemas): [09_FFI_Cap9_Dispositivos_Fotonicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/09_ffi_cap9_dispositivos_fotonicos)
* 📄 Resumen compacto de repaso: [FFI - Cap 8. Familias Lógicas](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-8-familias-lógicas)
* 🎧 Escúchalo en audio: [EP08 - Familias Lógicas](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep08---familias-lógicas)
