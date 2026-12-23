---
title: 05 — Fenómenos Transitorios desde Cero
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
  - cap5
  - transitorios
  - rc
  - rl
---

# ⚡ 05. Fenómenos Transitorios desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Entender por qué un condensador y una bobina **tardan un tiempo en adaptarse** cuando abres o cierras un interruptor.
* Memorizar **UNA sola fórmula universal** que resuelve el 100% de los problemas de transitorios de FFI (¡este tema ha caído en **14 de los 15 exámenes oficiales** analizados 2022–2026; solo *2022 Sep* P4 fue CC permanente!).
* Esquivar las 3 trampas típicas donde cae la gente: polaridad inicial negativa, ramas desconectadas y calcular tiempos al 90% cuando el valor inicial no es cero.

:::

***

## 📖 Diccionario de símbolos del Capítulo 5

|   Símbolo   | Nombre                          |        Unidad SI        | Qué es en palabras llanas                                                                                    |
| :---------: | :------------------------------ | :---------------------: | :----------------------------------------------------------------------------------------------------------- |
|     $C$     | Capacidad del condensador       |   $\text{F}$ (faradio)  | Tamaño del depósito eléctrico (en ejercicios suele venir en $\text{mF}$ o $\mu\text{F}$).                    |
|     $L$     | Inductancia de la bobina        |   $\text{H}$ (henrio)   | Inercia magnética del carrete (suele venir en $\text{mH}$ o $\text{H}$).                                     |
|    $\tau$   | Constante de tiempo             |   $\text{s}$ (segundo)  | Mide lo lento que es el cambio ($\tau = R_{Th} C$ en RC; $\tau = L/R_{Th}$ en RL). En $5\tau$ ya casi acabó. |
|  $v_C(0^+)$ | Tensión inicial del condensador |        $\text{V}$       | Voltaje que tenía $C$ **justo antes** del chispazo ($t=0^-$).                                                |
|  $i_L(0^+)$ | Corriente inicial de la bobina  |        $\text{A}$       | Corriente que pasaba por $L$ **justo antes** del cambio ($t=0^-$).                                           |
| $x(\infty)$ | Valor en régimen permanente     | $\text{V}$ ó $\text{A}$ | Valor al que llega el circuito tras esperar "mucho tiempo" después del cambio.                               |

***

## 1. Qué hacen un condensador y una bobina cuando hay un interruptor

:::note[Analogías cotidianas para no olvidarlo jamás]


1. **El Condensador ($C$) es como un globo elástico / depósito de presión:**
   * Su **presión (tensión $v_C$)** **NO puede dar saltos instantáneos**: si estaba a $5\ \text{V}$ justo antes de cerrar el interruptor ($t=0^-$), un microsegundo después ($t=0^+$) **sigue a $5\ \text{V}$**.
   * Cuando lleva **mucho tiempo** enchufado a una pila constante (**régimen permanente**), el globo ya está lleno a tope y no entra ni una gota más ($i_C = 0$): **se comporta como un CABLE CORTADO (circuito abierto)**.
2. **La Bobina ($L$) es como un molino de agua pesado (volante de inercia):**
   * Su **caudal (corriente $i_L$)** **NO puede cambiar de golpe**: si pasaban $4\ \text{A}$ justo antes de abrir/cerrar el interruptor ($t=0^-$), justo después ($t=0^+$) **siguen pasando $4\ \text{A}$**.
   * Cuando lleva **mucho tiempo** estable (**régimen permanente**), el molino ya gira sin frenar nada ($v_L = 0$): **se comporta como un CABLE NORMAL (cortocircuito)**.

:::

Resumen en una mini-tabla de bolsillo:

| Componente            | En régimen permanente ($t \to \infty$) | Qué magnitud NO cambia en el instante $t = 0$ | Constante de tiempo $\tau$ |
| :-------------------- | :------------------------------------- | :-------------------------------------------- | :------------------------- |
| **Condensador ($C$)** | **Circuito abierto** (cable cortado)   | La tensión: $v_C(0^+) = v_C(0^-)$             | $\tau = R_{Th}\cdot C$     |
| **Bobina ($L$)**      | **Cortocircuito** (cable limpio)       | La corriente: $i_L(0^+) = i_L(0^-)$           | $\tau = \dfrac{L}{R_{Th}}$ |

***

## 2. La ÚNICA fórmula que necesitas en todo el tema

Olvídate de memorizar 6 fórmulas diferentes para carga, descarga, subida y bajada. Tanto $v_C(t)$ como $i_L(t)$ obedecen exactamente la misma ecuación maestra después de mover un interruptor en el instante $t_0$:

$$
x(t) = x(\infty) + \big[x(t_0^+) - x(\infty)\big]\,e^{-(t - t_0)/\tau}
$$

*(Cuando el interruptor cambia en $t_0 = 0$, es simplemente $x(t) = x(\infty) + [x(0^+) - x(\infty)]\,e^{-t/\tau}$).*

### Método mecánico de los 4 dibujos (infalible)

No intentes hacer el problema de cabeza en el mismo esquema del examen. Dibuja esto en tu hoja en sucio:

1. **Dibujo 1 — "Antes de $t=0$" ($t = 0^-$):**
   * Pinta los interruptores como estaban **antes** del cambio.
   * Si el enunciado dice *"estaba en régimen permanente"*, sustituye $C$ por hueco abierto o $L$ por cable limpio.
   * Calcula **$v_C(0^-)$** (o **$i_L(0^-)$**). Ese mismo número será tu **$x(0^+)$**.
   * *(Si el enunciado te da directamente una carga inicial $Q_0$ en el condensador: $v_C(0^+) = \pm Q_0/C$, ¡ojo al signo de la polaridad!).*
2. **Dibujo 2 — "Después de $t=0$" (Thévenin visto por $C$ o $L$):**
   * Pinta los interruptores en su **nueva posición** y **borra** aquellas ramas que hayan quedado desconectadas al aire por abrir un interruptor.
   * Saca $V_{Th}$ y $R_{Th}$ entre los dos extremos donde estaban enchufados $C$ o $L$ (usando Millman / serie / paralelo del Cap. 4).
3. **Paso 3 — Calcula $x(\infty)$ y $\tau$:**
   * Si es **condensador**: $v_C(\infty) = V_{Th}$, y $\tau = R_{Th}\cdot C$.
   * Si es **bobina**: $i_L(\infty) = \dfrac{V_{Th}}{R_{Th}}$, y $\tau = \dfrac{L}{R_{Th}}$.
4. **Paso 4 — Mete los 3 números ($x(0^+)$, $x(\infty)$, $\tau$) en la fórmula maestra y despeja** lo que te pidan.

***

## 3. Las 3 trampas mortales de los exámenes de UNED

:::note[Lee estas 3 trampas antes de hacer cualquier ejercicio]


1. **Trampa 1 — Polaridad invertida de carga inicial (*2024 Feb, 2023 Sep, 2023 Feb*):**
   Fíjate siempre tanto en los signos $+$ y $-$ del condensador como en qué lado está la **barra larga (`+`) de la pila**. Si sus polaridades están enfrentadas (por ejemplo, en *2024 Feb* y *2023 Feb* la pila tiene el $+$ arriba y $C$ el $-$ arriba; en *2023 Sep* la pila tiene la barra larga ($+$) **abajo** y $C$ tiene el $+$ **arriba**), entonces al tomar como referencia el sentido de la pila el voltaje inicial es **NEGATIVO**: $v_C(0^+) = -\dfrac{Q_0}{C}$.
2. **Trampa 2 — Resistencia que se queda colgando al abrir un interruptor:**
   Cuando un interruptor se abre, cualquier resistencia que quede desconectada por un extremo ya **NO participa en $R_{Th}$**. Dibuja siempre el circuito nuevo sin los cables cortados (pero cuidado si el interruptor estaba **en paralelo** con una resistencia, como en *Sep 2025 P4*: entonces al abrirse la resistencia **entra** en la malla).
3. **Trampa 3 — Pedir el tiempo hasta el 80% o 90% cuando $x(0^+) \neq 0$ (*2026 Feb-2, 2024 Sep*):**
   No uses fórmulas cortas tipo $\tau\ln(10)$ si la bobina o el condensador **ya tenían corriente/voltaje antes de cerrar el interruptor**. Plantea directamente $x(t) = 0.90\cdot x(\infty)$ en la fórmula maestra y despeja $t$ con $\ln$ (como practicaste en el módulo `00`).

:::

***

## 📝 Ejercicios resueltos paso a paso

### Nivel 1 — Básico (Trampa de signo): RC con carga inicial invertida (*Septiembre 2023, P4*)

> **Enunciado:** Una pila $V = 100\ \text{V}$ (con la barra larga **$+$ abajo** y $-$ arriba en el dibujo oficial), un interruptor que se cierra en $t=0$, una resistencia $R = 20\,\Omega$ y un condensador $C = 5\ \text{mF}$ están en serie. Inicialmente el condensador tiene una carga $Q_0 = 250\ \text{mC}$ con el signo **$+$ arriba y $-$ abajo** (¡polaridad opuesta a la pila!). Calcula la tensión en el condensador pasados $t = 100\ \text{ms}$.

1. **Convertir a SI:** $C = 5\times 10^{-3}\ \text{F}$, $Q_0 = 250\times 10^{-3}\ \text{C} = 0.25\ \text{C}$, $t = 100\times 10^{-3} = 0.1\ \text{s}$.

2. **Estado inicial $v_C(0^+)$:**
   El módulo es $Q_0/C = 0.25 / (5\times 10^{-3}) = 50\ \text{V}$. Tomando como referencia positiva el sentido de la pila ($+$ abajo, $-$ arriba), como inicialmente $C$ tiene el $+$ arriba (al revés que la pila):

   $$
   v_C(0^+) = \mathbf{-50\ \text{V}}
   $$

3. **Para $t > 0$ (interruptor cerrado):** circuito RC serie simple con $V = 100\ \text{V}$ y $R = 20\,\Omega$:

   $$
   v_C(\infty) = 100\ \text{V}, \qquad \tau = R\cdot C = 20\cdot (5\times 10^{-3}) = 0.1\ \text{s}
   $$

4. **Fórmula maestra en $t = 0.1\ \text{s}$:**

   $$
   v_C(0.1) = 100 + (-50 - 100)\,e^{-0.1/0.1} = 100 - 150\,e^{-1} = 100 - 150\cdot 0.36788 = \mathbf{44.82\ \text{V}}
   $$

   *(Con el $+$ ya en la placa inferior, igual que la pila; si se toma como referencia el $+$ inicial arriba, $v_C(0^+)=+50\ \text{V}$ y $v_C(\infty)=-100\ \text{V} \implies v_C(0.1) = -44.82\ \text{V}$).*
   *(Contraste: si la pila y el condensador tuvieran la **misma polaridad**, sería $v_C(0^+)=+50\ \text{V}$ y $v_C(\infty)=+100\ \text{V} \implies v_C(0.1)=100 + (50-100)e^{-1} = \mathbf{81.61\ \text{V}}$.)*

***

### Nivel 2 — Miniproblema real UNED: RL con doble interruptor (*Febrero 2026, P4*)

> **Enunciado:** Circuito con pila izquierda $V_1 = 30\ \text{V}$ (+ arriba), interruptor $S_1$ y $R_1 = 9\,\Omega$; bobina central $L = 10\ \text{mH}$ hacia tierra; y rama derecha con interruptor $S_2$, $R_2 = 2\,\Omega$ y pila $V_2 = 20\ \text{V}$ (+ arriba). Inicialmente $S_2$ está cerrado y $S_1$ abierto en régimen permanente. En $t=0$ **se cierra $S_1$ y se abre $S_2$**. Calcula $i_L$ a los $t = 2\ \text{ms}$.

1. **Pasar a SI:** $L = 10\times 10^{-3}\ \text{H} = 0.01\ \text{H}$, $t = 2\times 10^{-3}\ \text{s}$.

2. **Dibujo 1 ($t = 0^-$, antes de $t=0$):** $S_1$ abierto (izquierda desconectada), $S_2$ cerrado y $L$ como cable limpio:

   $$
   i_L(0^+) = i_L(0^-) = \frac{V_2}{R_2} = \frac{20}{2} = \mathbf{10\ \text{A}} \quad (\text{bajando por } L)
   $$

3. **Dibujo 2 ($t \ge 0$):** $S_2$ abierto (¡la parte derecha desaparece!), $S_1$ cerrado. Solo queda el lazo izquierdo ($V_1, R_1, L$):

   $$
   i_L(\infty) = \frac{V_1}{R_1} = \frac{30}{9} = 3.333\ \text{A}, \qquad \tau = \frac{L}{R_1} = \frac{0.01}{9} = 1.111\times 10^{-3}\ \text{s}
   $$

4. **Fórmula maestra en $t = 2\times 10^{-3}\ \text{s}$** (nota: $t/\tau = \frac{0.002}{0.01/9} = 1.8$):

   $$
   i_L(2\ \text{ms}) = 3.333 + (10 - 3.333)\,e^{-1.8} = 3.333 + 6.667\cdot 0.16530 = \mathbf{4.435\ \text{A}}
   $$

***

### Nivel 3 — Problema de examen: Tiempo hasta el 90% con Thévenin (*Febrero 2026-2, P4*)

> **Enunciado:** En una red con dos pilas: izquierda $V_1 = 25\ \text{V}$ (+ arriba) con $R_1 = 2\,\Omega$ e interruptor $S_1$ (abierto antes de $t=0$); centro con bobina $L = 6\ \text{mH}$ en serie con $R_3 = 2\,\Omega$; derecha con $R_2 = 3\,\Omega$ y pila $V_2 = 20\ \text{V}$ (+ arriba). En $t=0$ se cierra $S_1$. ¿Cuánto tiempo tarda $i_L$ en alcanzar el $90\%$ de su valor en el equilibrio?

1. **Pasar a SI:** $L = 6\times 10^{-3}\ \text{H}$.

2. **Antes de $t=0$ ($S_1$ abierto, régimen permanente):** la rama izquierda está cortada; solo alimenta $V_2$ a la malla derecha ($R_2, L, R_3$):

   $$
   i_L(0^+) = i_L(0^-) = \frac{V_2}{R_2 + R_3} = \frac{20}{3 + 2} = \mathbf{4\ \text{A}}
   $$

3. **Después de $t=0$ ($S_1$ cerrado):** sacamos Thévenin visto desde la bobina $L$ (o mejor: visto desde toda la rama central $L + R_3$, y luego sumamos $R_3$):
   * Tensión del nudo superior encima de la bobina por Millman (sin la rama central):

     $$
     V_{Th} = \frac{\frac{25}{2} + \frac{20}{3}}{\frac{1}{2} + \frac{1}{3}} = \frac{12.5 + 6.6667}{0.83333} = 23\ \text{V}
     $$

   * Resistencia equivalente vista por $L$ (apagando $V_1$ y $V_2$): $R_1$ y $R_2$ quedan en paralelo, y en serie con $R_3$:

     $$
     R_{Th} = (R_1 \parallel R_2) + R_3 = \frac{2\cdot 3}{2 + 3} + 2 = 1.2 + 2 = 3.2\,\Omega
     $$

   * Valor final y constante de tiempo:

     $$
     i_L(\infty) = \frac{V_{Th}}{R_{Th}} = \frac{23}{3.2} = \mathbf{7.1875\ \text{A}}, \qquad \tau = \frac{L}{R_{Th}} = \frac{6\times 10^{-3}}{3.2} = 1.875\times 10^{-3}\ \text{s}
     $$

4. **Despejar $t$ cuando $i_L(t) = 0.90\cdot i_L(\infty)$:**
   * $0.90\cdot 7.1875 = 6.46875\ \text{A}$. Sustituimos en la fórmula maestra:

     $$
     6.46875 = 7.1875 + (4 - 7.1875)\,e^{-t/\tau}
     $$

     $$
     -0.71875 = -3.1875\,e^{-t/\tau} \implies e^{-t/\tau} = \frac{0.71875}{3.1875} = 0.22549
     $$

   * Tomamos $\ln$ a ambos lados:

     $$
     -\frac{t}{1.875\times 10^{-3}} = \ln(0.22549) = -1.4895 \implies t = 1.875\times 10^{-3}\cdot 1.4895 = \mathbf{2.793\ \text{ms}}
     $$

***

## 🎯 Autoevaluación rápida

1. Un circuito $RL$ serie ($L = 6\ \text{H}$, $R = 2\,\Omega$) con bobina inicialmente descargada ($i_L(0) = 0$) se conecta en $t=0$ a una batería. ¿Cuánto tarda la corriente en llegar al $90\%$ de su valor final? (*2022 Feb-2, P4*).
2. En el circuito de *Septiembre 2025, P4*: una pila $V = 20\ \text{V}$, una resistencia $R_1 = 10\,\Omega$, una resistencia $R_2 = 10\,\Omega$ **con un interruptor en paralelo con ella** (que estuvo cerrado mucho tiempo y se **abre** en $t=0$), y una bobina $L = 10\ \text{H}$, todos en serie en la malla. Calcula la intensidad por la bobina a los $t = 0.5\ \text{s}$ de abrir el interruptor.
3. En un circuito RC (*Febrero 2025, P4*), vimos en el tema 4 que el Thévenin de la red visto por $C = 8\ \text{mF}$ era $V_{Th} = 18\ \text{V}$ y $R_{Th} = 3\,\Omega$. Antes de cerrar $S_1$, $C$ estaba conectado únicamente a la rama derecha ($V_2 = 16\ \text{V}, R_2 = 2\,\Omega$) en permanente. Calcula el tiempo hasta alcanzar el $90\%$ de $v_C(\infty)$.

:::note[Ver solución paso a paso]


1. **RL desde cero:** $\tau = \dfrac{L}{R} = \dfrac{6}{2} = 3\ \text{s}$. Como parte de cero, $1 - e^{-t/3} = 0.90 \implies e^{-t/3} = 0.10 \implies t = -3\ln(0.10) = 3\cdot 2.3026 = \mathbf{6.908\ \text{s}}$.
2. **Apertura de interruptor en paralelo con $R_2$ (*2025 Sep, P4*):**
   * **Antes de $t=0$ (interruptor cerrado, régimen permanente):** el interruptor cortocircuita $R_2$ y la bobina $L$ es un corto, así que solo limita $R_1$: $i_L(0^+) = i_L(0^-) = \dfrac{V}{R_1} = \dfrac{20}{10} = \mathbf{2\ \text{A}}$.
   * **Después de $t=0$ (interruptor abierto):** $R_2$ entra en serie en la malla $V\text{--}R_1\text{--}R_2\text{--}L$, de modo que $R_{Th} = R_1 + R_2 = 20\,\Omega$, $i_L(\infty) = \dfrac{20}{20} = \mathbf{1\ \text{A}}$ y $\tau = \dfrac{L}{R_1 + R_2} = \dfrac{10}{20} = \mathbf{0.5\ \text{s}}$.
   * **Fórmula maestra en $t = 0.5\ \text{s}$:** $i_L(0.5) = 1 + (2 - 1)\,e^{-0.5/0.5} = 1 + e^{-1} = \mathbf{1.368\ \text{A}}$.
3. **Tiempo al 90% en RC (*2025 Feb, P4*):**
   * Antes de cerrar $S_1$, $C$ cargado por $V_2 = 16\ \text{V}$ (abierto en permanente $\implies$ no cae nada en $R_2$ ni $R_3$): $v_C(0^+) = 16\ \text{V}$.
   * Tras cerrar $S_1$: $v_C(\infty) = V_{Th} = 18\ \text{V}$, $\tau = R_{Th} C = 3\cdot (8\times 10^{-3}) = 0.024\ \text{s} = 24\ \text{ms}$.
   * Buscamos $0.90\cdot 18 = 16.2\ \text{V}$:
     $16.2 = 18 + (16 - 18)e^{-t/24} \implies -1.8 = -2\,e^{-t/24} \implies e^{-t/24} = 0.9 \implies t = -24\ln(0.9) = \mathbf{2.529\ \text{ms}}$

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Sigue al tema 6: [06_FFI_Cap6_Circuitos_CA](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/06_ffi_cap6_circuitos_ca)
* 📄 Resumen compacto de repaso: [FFI - Cap 5. Fenómenos Transitorios](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-5-fenómenos-transitorios)
* 🎧 Escúchalo en audio: [EP05 - Fenómenos Transitorios](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep05---fenómenos-transitorios)
