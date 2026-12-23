---
title: 07 — Dispositivos Electrónicos desde Cero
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
  - cap7
  - semiconductores
  - diodos
  - bjt
  - mosfet
---

# ⚡ 07. Dispositivos Electrónicos desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Entender cómo funcionan los semiconductores (tipo N y tipo P) sin física cuántica pesada.
* Resolver cualquier circuito con **diodos** (recortadores de onda y método de hipótesis).
* Resolver problemas de **transistor BJT** con la regla de oro para no caer en la trampa de la **saturación**.
* Saber en qué zona trabaja un **MOSFET** con una simple resta mental.

:::

***

## 📖 Diccionario de símbolos del Capítulo 7

|        Símbolo        | Nombre                                |          Unidad          | Qué es en palabras llanas                                                                              |
| :-------------------: | :------------------------------------ | :----------------------: | :----------------------------------------------------------------------------------------------------- |
|       $V_\gamma$      | Tensión umbral del diodo              |        $\text{V}$        | El "peaje" mínimo para abrir la compuerta del diodo (en silicio $\approx 0.6\text{–}0.7\ \text{V}$).   |
|         $r_d$         | Resistencia interna del diodo         |         $\Omega$         | Pequeño freno del diodo cuando ya está conduciendo (si no te la dan, vale $0$).                        |
|    $I_B, I_C, I_E$    | Corrientes de Base, Colector, Emisor  | $\text{A}$ o $\text{mA}$ | $I_B$: chorrito que abre el grifo; $I_C$: chorro gordo; $I_E = I_B + I_C$: total que sale.             |
|  $\beta$ (o $h_{FE}$) | Ganancia de corriente del BJT         |       (sin unidad)       | Multiplicador del grifo ($I_C = \beta I_B$ en zona activa; típico $\beta \approx 80\text{–}100$).      |
|        $V_{BE}$       | Tensión Base–Emisor                   |        $\text{V}$        | Peaje para encender el BJT ($\approx 0.7\ \text{V}$ en activa; $\approx 0.8\ \text{V}$ en saturación). |
|  $V_{CE,\text{sat}}$  | Tensión Colector–Emisor de saturación |        $\text{V}$        | Tensión mínima cuando el BJT está abierto al máximo ($\approx 0\text{–}0.2\ \text{V}$).                |
| $V_{GS}, V_{DS}, V_T$ | Tensiones y umbral del MOSFET         |        $\text{V}$        | $V_{GS}$: llave de mando en Puerta; $V_T$: peaje mínimo para que conduzca ($I_G = 0$).                 |

***

## 1. Semiconductores: por qué el silicio es el rey

* **Conductores** (cobre): electrones libres por todas partes, dejan pasar siempre la corriente.
* **Aislantes** (vidrio, plástico): electrones atrapados con un muro enorme (*gap*), no dejan pasar corriente.
* **Semiconductores** (Silicio, $\text{Si}$): a $0\ \text{K}$ serían aislantes, pero su muro es pequeño ($1.12\ \text{eV}$). Si les "añades impurezas" (**dopaje**) los controlas a voluntad:
  * **Tipo N (Negativo):** añades átomos con electrones de sobra (Fósforo, Arsénico). Sobran **electrones ($-$)**.
  * **Tipo P (Positivo):** añades átomos a los que les falta un electrón (Boro, Galio). Hay **huecos ($+$)** que se comportan como cargas positivas móviles.

***

## 2. El Diodo: la válvula antirretorno

:::note[Analogía cotidiana: Una válvula antirretorno (o puerta batiente de un solo sentido)]
El símbolo del diodo es una flecha chocando contra una pared: **$\triangleright|$**.

* El triángulo es el **Ánodo ($A$, lado P)** y la rayita vertical es el **Cátodo ($K$, lado N)**.
* **Polarización directa (ON):** la corriente quiere ir **a favor de la flecha** ($A \to K$). Si el empuje supera el pequeño muelle de la puerta ($V_A - V_K \ge V_\gamma \approx 0.7\ \text{V}$), **la puerta se abre y conduce**.
* **Polarización inversa (OFF):** la corriente intenta empujar **contra el muro** ($K \to A$). La puerta se cierra a cal y canto: **circuito abierto ($I_D = 0$)**.

:::

### Qué modelo usar en los problemas de examen

1. **Diodo ideal** ($V_\gamma = 0, r_d = 0$): si conduce, es un cable limpio; si no, cable cortado. *(Se usa en problemas de ondas recortadoras como 2025 Sep P6).*
2. **Diodo real con umbral $V_\gamma$** (el estándar): si conduce, lo cambias por una **mini-pila de $V_\gamma$ ($0.6\text{–}0.7\ \text{V}$)** con el **$+$ en el ánodo** (se opone un poco al paso).
3. **Diodo con $V_\gamma$ y $r_d$** (*2022 Sep P6*): si conduce, lo cambias por la pila **$V_\gamma$ en serie con $r_d$**.

### Receta para redes con varios diodos (Método de Hipótesis)

Si tienes $D_1$ y $D_2$ y no sabes a priori cuáles conducen:

1. **Adivina** (por ejemplo: *"supongo $D_1$ ON y $D_2$ ON"* mirando hacia dónde empujan las pilas grandes).
2. Cambia cada diodo ON por su pila $(V_\gamma + r_d)$ y cada OFF por cable cortado. Resuelve el circuito (con Millman o mallas).
3. **Comprueba que no mentiste:**
   * Para todo diodo que supusiste **ON**: la corriente $I_D$ **tiene que salir $\ge 0$** en el sentido de la flecha ($\triangleright|$). Si sale negativa, ese diodo en realidad está OFF.
   * Para todo diodo que supusiste **OFF**: la tensión $V_{\text{ánodo}} - V_{\text{cátodo}}$ tiene que ser **$< V_\gamma$**. Si supera $V_\gamma$, ese diodo en realidad conduce!

### Truco rápido para recortadores de onda (*Septiembre 2025, P6*)

Te dan una onda senoidal de entrada $v_i$ entre $+V_m$ y $-V_m$ y 5 circuitos con diodos para emparejar con sus salidas $v_o$:

1. **Prueba $v_i = +V_m$ (el pico máximo positivo):** mira si el diodo conduce o corta. ¿La salida $v_o$ copia $V_m$, vale $0$, o queda clavada en la pila $V$?
2. **Prueba $v_i = -V_m$ (el pico máximo negativo):** repite exactamente igual.
3. **Prueba $v_i = 0$:** mira si aparece algún desplazamiento $+V$ o $-V$ en el eje vertical. Con esos 3 puntos descartas al 100% qué gráfica corresponde a cada circuito.

* **Diodo Zener (mención clave):** es un diodo especial diseñado para dejar pasar corriente **al revés** cuando la tensión inversa alcanza exactamente su voltaje $V_Z$, manteniendo $V_Z$ constante (como estabilizador o desplazador de nivel en *2026 Feb-2*). En directa funciona como un diodo normal ($0.7\ \text{V}$).

***

## 3. El Transistor Bipolar (BJT): el grifo controlado por corriente

:::note[Analogía cotidiana: Un grifo hidráulico]
Un transistor NPN tiene 3 patas: **Base ($B$)**, **Colector ($C$)** y **Emisor ($E$, siempre la pata con la flecha)**.
Imagina una tubería gorda de $C$ hacia $E$ regulada por un grifo muy sensible en la Base ($B$):

* **1. CORTE (grifo cerrado):** Si no pagas el peaje mínimo en la Base ($V_{BE} < 0.7\ \text{V}$), no entra corriente por $B$ ($I_B = 0$) y el chorro gordo está cortado ($I_C = 0$).
* **2. ACTIVA (grifo a medio abrir):** Entra un hilito $I_B > 0$ (con $V_{BE} \approx 0.7\ \text{V}$) y el grifo amplifica proporcionalmente: **$I_C = \beta\cdot I_B$** (si $\beta = 100$, por cada $1\ \text{mA}$ en $B$, bajan $100\ \text{mA}$ por $C$!).
* **3. SATURACIÓN (grifo abierto a tope, haciendo tope):** Intentas abrir tanto la base que la tubería externa ($V_C$ y $R_C$) ya no puede dar más agua! La caída entre $C$ y $E$ baja al mínimo posible (**$V_{CE} = V_{CE,\text{sat}} \approx 0.2\ \text{V}$** o $0\ \text{V}$), y **YA NO SE CUMPLE $I_C = \beta I_B$** (ahora $I_C < \beta I_B$).

:::

### Receta INFALIBLE para problemas numéricos de BJT (*Febrero 2026, P6* y *Febrero 2025-2, P6*)

Sigue siempre este orden estricto y **no fallarás nunca**:

1. **Simplifica el lado de la Base** si hay varias pilas/resistencias (saca $V_{Th}$ y $R_{Th}$ hacia la Base).

2. **Test de corte:** si $V_{Th} < 0.7\ \text{V}$, está en **corte** ($I_B = I_C = 0$) y fin.

3. **Supón que está en ACTIVA:** fija $V_{BE} = 0.7\ \text{V}$, $I_C = \beta I_B$ e $I_E = (\beta + 1)I_B$.
   Haz la malla de la Base–Emisor:

   $$
   V_{Th} - I_B R_{Th} - V_{BE} - (\beta + 1)I_B R_E = 0 \implies I_B = \frac{V_{Th} - V_{BE}}{R_{Th} + (\beta + 1)R_E}
   $$

   Calcula $I_C = \beta I_B$ y calcula qué $V_{CE}$ sale en la malla de Colector–Emisor:

   $$
   V_{CE} = V_C - I_C R_C - I_E R_E
   $$

4. **LA PRUEBA DEL ALGODÓN (Activa vs. Saturación):**
   * Si ese $V_{CE}$ sale **mayor que $V_{CE,\text{sat}}$** (ej. $1.87\ \text{V} > 0.2\ \text{V}$): **¡Enhorabuena, estaba en ACTIVA!** Tus números ya son definitivos.
   * Si ese $V_{CE}$ sale **menor que $V_{CE,\text{sat}}$ (o negativo!)**: eso es físicamente imposible, significa que **ESTÁ EN SATURACIÓN**.

5. **Si salió saturación, recalcula obligatoriamente:**
   * **Tacha $I_C = \beta I_B$** (olvídala!).
   * Fija $V_{BE} = 0.7\ \text{V}$ (o $0.8\ \text{V}$ si lo dice el enunciado) y **$V_{CE} = V_{CE,\text{sat}}$**.
   * Resuelve el sistema $2\times 2$ de las dos mallas con incógnitas $I_B$ e $I_C$:

     $$
     \begin{cases}
     V_{Th} - I_B R_{Th} - V_{BE} - (I_B + I_C)R_E = 0 \\
     V_C - I_C R_C - V_{CE,\text{sat}} - (I_B + I_C)R_E = 0
     \end{cases}
     $$

***

## 4. El Transistor MOSFET: el interruptor controlado por voltaje

A diferencia del BJT (que gasta corriente por la base), la Puerta (**G**) del MOSFET está aislada por una lámina de óxido ($\text{SiO}_2$), así que **por la Puerta NO entra corriente ($I_G = 0$)**. Se controla solo con el voltaje $V_{GS}$ entre Puerta ($G$) y Fuente ($S$).

Para un **NMOS de enriquecimiento** (el más frecuente, umbral $V_T > 0$):

* **CORTE (apagado):** si $V_{GS} \le V_T \implies I_D = 0$ (interruptor abierto entre $D$ y $S$).
* **ZONA ÓHMICA / TRIODO (encendido como una resistencia pequeña):** si $V_{GS} > V_T$ y $V_{DS} < V_{GS} - V_T$. (Ideal para dar un `"0"` lógico muy cercano a $0\ \text{V}$!).
* **SATURACIÓN en MOSFET (¡ojo al nombre!):** aquí significa que **la corriente $I_D$ se estabiliza en su tope plano**, ocurriendo cuando $V_{GS} > V_T$ y $V_{DS} \ge V_{GS} - V_T$.
  *(Regla clave para Cap. 8: si un MOSFET tiene la Puerta conectada a su propio Drenador, entonces $V_{DS} = V_{GS}$, que siempre es mayor que $V_{GS} - V_T$, así que cuando conduce está en **saturación**).*

*(En un **PMOS**, todo funciona al revés: conduce cuando la puerta está **baja** respecto a la fuente, $V_{SG} > |V_{TP}|$).*

***

## 📝 Ejercicios resueltos paso a paso

### Nivel 1 — Básico: Diodos en CC con $V_\gamma$ y $r_d$ (*Septiembre 2022, P6*)

> **Enunciado:** En el nudo $P$ llegan tres cables: por arriba llega una pila $V = 10\ \text{V}$ en serie con $R = 3000\,\Omega$; y hacia la izquierda salen dos ramas en paralelo hacia dos pilas $V_1 = V_2 = 5\ \text{V}$ (+ arriba), pasando cada una por un diodo ($D_1, D_2$ con ánodos en $P$ y cátodos mirando hacia $R_1 = R_2 = 300\,\Omega$ hasta las pilas de $5\ \text{V}$). Si $V_\gamma = 0.6\ \text{V}$ y $r_d = 30\,\Omega$, calcula la tensión $V_P$ respecto a tierra.

1. **Hipótesis:** Arriba tenemos $10\ \text{V}$ y a la izquierda $5\ \text{V}$, así que la corriente quiere bajar de $10\ \text{V}$ hacia $5\ \text{V}$, entrando por los ánodos de $D_1$ y $D_2$: suponemos **$D_1$ ON y $D_2$ ON**.

2. **Sustituir cada diodo ON por $(V_\gamma = 0.6\ \text{V} + r_d = 30\,\Omega)$:**
   * En cada rama izquierda queda la pila $5\ \text{V} + 0.6\ \text{V} = 5.6\ \text{V}$ (+ hacia $P$) y resistencia $R_i + r_d = 300 + 30 = 330\,\Omega$.

3. **Aplicar Millman en el nudo $P$ (3 ramas en paralelo a tierra):**

   $$
   V_P = \frac{\dfrac{10}{3000} + \dfrac{5.6}{330} + \dfrac{5.6}{330}}{\dfrac{1}{3000} + \dfrac{1}{330} + \dfrac{1}{330}} = \frac{0.003333 + 0.033939}{0.006394} = \mathbf{5.829\ \text{V}}
   $$

4. **Comprobar la hipótesis:** $I_{D_1} = I_{D_2} = \dfrac{5.829 - 5.6}{330} = +0.695\ \text{mA} > 0 \implies$ positivo, ¡conducen de verdad!

***

### Nivel 2 — Miniproblema / Examen UNED: BJT en activa (*Febrero 2026, P6*)

> **Enunciado:** En un circuito BJT NPN con resistencias $R_b = 2000\,\Omega$, $R_e = 100\,\Omega$, $R_c = 200\,\Omega$, pila de base $V_b = 10\ \text{V}$, pila de colector $V_c = 25\ \text{V}$, $V_{CE,\text{sat}} = 0\ \text{V}$, $V_{BE} = 0.7\ \text{V}$ y $\beta = 100$, calcula $V_{CE}$ y la potencia disipada en $R_e$.

1. **Suponemos región ACTIVA:** $I_C = 100\,I_B$, $I_E = 101\,I_B$.

2. **Malla de la Base:**

   $$
   10 - I_B\cdot 2000 - 0.7 - (101 I_B)\cdot 100 = 0
   $$

   $$
   9.3 = I_B\cdot (2000 + 10100) = 12100\,I_B \implies I_B = \frac{9.3}{12100} = 7.686\times 10^{-4}\ \text{A}\ (0.7686\ \text{mA})
   $$

3. **Corrientes de Colector y Emisor:**
   * $I_C = 100\cdot 0.7686\ \text{mA} = 76.86\ \text{mA} = 0.07686\ \text{A}$.
   * $I_E = 101\cdot 0.7686\ \text{mA} = 77.63\ \text{mA} = 0.07763\ \text{A}$.

4. **Comprobar $V_{CE}$ en la malla de salida:**

   $$
   V_{CE} = 25 - (0.07686)\cdot 200 - (0.07763)\cdot 100 = 25 - 15.372 - 7.763 = \mathbf{1.865\ \text{V}}
   $$

   Como $1.865\ \text{V} > V_{CE,\text{sat}} = 0\ \text{V}$, **confirmado: está en ACTIVA**!

5. **Potencia disipada en $R_e$:**

   $$
   P_{R_e} = I_E^2\cdot R_e = (0.07763)^2\cdot 100 = \mathbf{0.6026\ \text{W}}
   $$

***

### Nivel 3 — El caso contrario: ¡cuando el BJT SÍ satura!

> **Enunciado:** Repite exactamente el ejercicio anterior, pero cambiando la pila del colector a $V_c = 12\ \text{V}$ y $V_{CE,\text{sat}} = 0.2\ \text{V}$. Calcula $I_B$, $I_C$ y $V_{CE}$.

1. **Test en ACTIVA (igual que antes):** en la malla de base sigue saliendo $I_B = 0.7686\ \text{mA}$, $I_C = 76.86\ \text{mA}$, $I_E = 77.63\ \text{mA}$. Pero al mirar la salida con $V_c = 12\ \text{V}$:

   $$
   V_{CE,\text{prueba}} = 12 - 15.372 - 7.763 = -11.135\ \text{V} < 0.2\ \text{V}
   $$

   ¡Sale negativo! Imposible $\implies$ **EL TRANSISTOR ESTÁ SATURADO**.
2. **Recalcular en SATURACIÓN** (fijamos **$V_{CE} = 0.2\ \text{V}$** y $V_{BE} = 0.7\ \text{V}$, olvidando $I_C = \beta I_B$):
   * **Malla base:** $10 - 2000 I_B - 0.7 - 100(I_B + I_C) = 0 \implies 2100 I_B + 100 I_C = 9.3$
   * **Malla colector:** $12 - 200 I_C - 0.2 - 100(I_B + I_C) = 0 \implies 100 I_B + 300 I_C = 11.8$
3. **Resolver el sistema $2\times 2$:**
   De la primera despejamos $100 I_C = 9.3 - 2100 I_B$, y lo metemos como $3\cdot (100 I_C)$ en la segunda:

   $$
   100 I_B + 3(9.3 - 2100 I_B) = 11.8 \implies -6200 I_B = 11.8 - 27.9 = -16.1
   $$

   $$
   I_B = \frac{16.1}{6200} = 2.597\times 10^{-3}\ \text{A} = \mathbf{2.597\ \text{mA}}
   $$

   $$
   I_C = \frac{9.3 - 2100(0.002597)}{100} = \frac{9.3 - 5.453}{100} = 0.03847\ \text{A} = \mathbf{38.47\ \text{mA}}
   $$

   *(Comprobación: $I_C = 38.47\ \text{mA} < \beta I_B = 259.7\ \text{mA}$, luego la saturación es 100% coherente, y $\mathbf{V_{CE} = 0.2\ \text{V}}$).*

***

## 🎯 Autoevaluación rápida

1. Un circuito serie tiene una fuente de entrada $v_i$ senoidal de pico $V_m = 10\ \text{V}$, una resistencia $R$ en serie con la salida $v_o$, y en paralelo con $v_o$ un diodo ideal apuntando hacia abajo en serie con una pila de $V = 3\ \text{V}$ (+ arriba, mirando hacia el cátodo del diodo). ¿Cuál es el valor máximo y mínimo de $v_o$? (*Estilo recortador 2025 Sep, P6*).
2. En el circuito de BJT anterior ($V_b = 10\ \text{V}, R_b = 2000\,\Omega, R_e = 100\,\Omega, R_c = 200\,\Omega, \beta=100, V_{BE}=0.7\ \text{V}, V_{CE,\text{sat}}=0.2\ \text{V}$), ¿qué pasa si bajamos la pila de base a $V_b = 0.4\ \text{V}$? Calcula $I_B, I_C$ y $V_{CE}$.
3. Un MOSFET NMOS tiene tensión umbral $V_T = 1.5\ \text{V}$. Indica si está en **corte**, **óhmica** o **saturación** cuando: (a) $V_{GS} = 1\ \text{V}, V_{DS} = 5\ \text{V}$; (b) $V_{GS} = 4\ \text{V}, V_{DS} = 1\ \text{V}$; (c) $V_{GS} = 4\ \text{V}, V_{DS} = 4\ \text{V}$.

:::note[Ver solución paso a paso]


1. **Recortador con pila $3\ \text{V}$:**
   * El diodo apunta hacia abajo hacia la pila de $+3\ \text{V}$, así que solo conduce cuando la salida intenta subir **por encima de $+3\ \text{V}$**.
   * Mientras $v_i \le 3\ \text{V}$ (incluyendo $v_i = 0$ y todo el semiciclo negativo hasta $-10\ \text{V}$): el diodo está cortado (abierto), no pasa corriente por $R$, así que $v_o = v_i$ (mínimo $= \mathbf{-10\ \text{V}}$).
   * Cuando $v_i > 3\ \text{V}$ (hasta $+10\ \text{V}$): el diodo ideal conduce como un cable y clava la salida exactamente al voltaje de la pila: $v_{o,\text{máx}} = \mathbf{+3\ \text{V}}$ (recorta la cresta superior a $3\ \text{V}$!).
2. **Test de corte:** como $V_b = 0.4\ \text{V} < V_{BE} = 0.7\ \text{V}$, la unión Base–Emisor no llega al peaje mínimo. El transistor está en **CORTE**: $I_B = 0$, $I_C = 0$, $I_E = 0$, y no cae nada en $R_c$ ni $R_e$, así que **$V_{CE} = V_c$** ($25\ \text{V}$ o $12\ \text{V}$ según la pila que pongas).
3. **Regiones MOSFET ($V_T = 1.5\ \text{V}$):**
   * (a) $V_{GS} = 1\ \text{V} \le 1.5\ \text{V} \implies$ **Corte**.
   * (b) $V_{GS} = 4 > 1.5$ (conduce); el límite es $V_{GS} - V_T = 4 - 1.5 = 2.5\ \text{V}$. Como $V_{DS} = 1 < 2.5 \implies$ **Zona óhmica (triodo)**.
   * (c) Conduce y $V_{DS} = 4 \ge 2.5 \implies$ **Saturación**.

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Sigue al tema 8 (el clásico de la Pregunta 6): [08_FFI_Cap8_Familias_Logicas](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/08_ffi_cap8_familias_logicas)
* 📄 Resumen compacto de repaso: [FFI - Cap 7. Dispositivos Electrónicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-7-dispositivos-electrónicos)
* 🎧 Escúchalo en audio: [EP07 - Dispositivos Electrónicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep07---dispositivos-electrónicos)
