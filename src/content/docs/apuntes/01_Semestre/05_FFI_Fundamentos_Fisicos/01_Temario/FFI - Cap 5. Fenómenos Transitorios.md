---
title: FFI - Cap 5. Fenómenos Transitorios
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap5
  - transitorios
  - rc
  - rl
---

# ⚡ Cap 5. Fenómenos Transitorios

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 10 h. Entra en **PEC 2** y **ha caído en 14 de los 15 exámenes analizados (2022–2026)** como **Pregunta 4** (1–1.5 puntos), con la única excepción de *2022 Sep* P4 (circuito en régimen permanente de CC).
**Formatos observados:**

* Conmutación simple (carga/descarga con carga inicial o dos baterías): *2026 Sep*, *2026 Feb-2*, *2025 Sep*, *2025 Feb*, *2024 Sep*, *2024 Feb*, *2024 Feb-2*, *2023 Sep*, *2023 Feb*, *2023 Feb-2*, *2022 Feb*, *2022 Feb-2*.
* **Doble conmutación** (cambia un interruptor en $t=0$ y otro en $t=t_1$): *2026 Feb* (abre $S_2$ y cierra $S_1$), *2025 Feb-2* (cierra $S_1, S_2$ en $t=0$ y abre $S_2$ en $t=8\ \text{ms}$).

:::

***

## 5.1–5.2 Comportamiento de $C$ y $L$ y ecuaciones de 1er orden

| Elemento              | Relación $V\text{--}I$    | En régimen permanente de CC ($t \to \infty$, $\frac{d}{dt}=0$) | Magnitud continua en $t=0$ (no cambia instantáneamente)      |
| :-------------------- | :------------------------ | :------------------------------------------------------------- | :----------------------------------------------------------- |
| **Condensador ($C$)** | $i_C = C\dfrac{dv_C}{dt}$ | **Circuito abierto** ($i_C = 0$)                               | **La tensión $v_C(0^+) = v_C(0^-)$** *(y la carga $q=Cv_C$)* |
| **Bobina ($L$)**      | $v_L = L\dfrac{di_L}{dt}$ | **Cortocircuito** ($v_L = 0$)                                  | **La intensidad $i_L(0^+) = i_L(0^-)$**                      |

:::note[Regla de oro de los transitorios]
En el instante de conmutación ($t = 0^+ \text{ o } t_1^+$):

* La tensión del condensador $v_C$ **NO puede saltar** bruscamente (la corriente $i_C$ sí puede saltar).
* La corriente por la bobina $i_L$ **NO puede saltar** bruscamente (la tensión $v_L$ sí puede saltar).

:::

### Solución universal de cualquier circuito de 1er orden ($RC$ o $RL$)

Cualquier magnitud $x(t)$ (sea $v_C(t)$, $i_L(t)$ o cualquier intensidad/tensión derivada tras $t_0$) en un circuito lineal con fuentes de CC constantes para $t \ge t_0$ obedece la **fórmula maestra**:

$$
\boxed{x(t) = x(\infty) + \big[x(t_0^+) - x(\infty)\big]\,e^{-(t - t_0)/\tau}}
$$

donde:

* $x(t_0^+)$ es el valor justo después del cambio (por continuidad de $v_C$ o $i_L$, según el circuito en $t_0^-$).
* $x(\infty)$ es el valor en el **nuevo régimen permanente** ($t \to \infty$ con la nueva posición de los interruptores).
* $\tau$ es la **constante de tiempo** vista desde los terminales del condensador o de la bobina **con la nueva configuración de interruptores** y anulando fuentes independientes:

  $$
  \tau_{RC} = R_{Th} C, \qquad \tau_{RL} = \frac{L}{R_{Th}}
  $$

***

## 5.3–5.4 Circuitos básicos RC y RL serie

### Circuito RC serie (fuente $V$, resistencia $R$, condensador $C$)

* **Carga** desde $v_C(0) = V_0$:

  $$
  v_C(t) = V + (V_0 - V)e^{-t/(RC)}, \qquad i(t) = \frac{V - V_0}{R}e^{-t/(RC)}
  $$

  *(Si parte descargado, $V_0=0 \implies v_C(t) = V(1 - e^{-t/(RC)})$).*

* **Descarga** ($V=0$, desde $v_C(0)=V_0$):

  $$
  v_C(t) = V_0 e^{-t/(RC)}, \qquad i(t) = -\frac{V_0}{R}e^{-t/(RC)}
  $$

* **Energía total disipada en la descarga:** $E_R = \int_0^\infty i^2 R\,dt = \dfrac{1}{2} C V_0^2$.

### Circuito RL serie (fuente $V$, resistencia $R$, bobina $L$)

* **Establecimiento de corriente** desde $i_L(0) = I_0$:

  $$
  i_L(t) = \frac{V}{R} + \left(I_0 - \frac{V}{R}\right)e^{-t R/L}, \qquad v_L(t) = (V - I_0 R)\,e^{-t R/L}
  $$

  *(Si parte sin corriente, $I_0=0 \implies i_L(t) = \frac{V}{R}(1 - e^{-t/\tau})$ con $\tau = L/R$).*

:::note[¡Ojo al signo de la carga inicial en el condensador! ( *2024 Feb*, *2023 Feb*)]
En varios exámenes dibujan el condensador con placa superior **negativa ($-$)** e inferior **positiva ($+$)** y dicen "carga inicial $Q_0 = 50\ \text{mC}$ con la polaridad señalada" conectada al polo $+$ de la batería arriba:

* Si definimos $v_C = V_{\text{sup}} - V_{\text{inf}}$ en el sentido positivo de la fuente $V$, entonces **$v_C(0) = -\dfrac{Q_0}{C}$** (¡negativo!).
* Al aplicar la fórmula maestra: $v_C(t) = V + (-Q_0/C - V)e^{-t/(RC)} = V - \left(V + \dfrac{Q_0}{C}\right)e^{-t/(RC)}$.
* Si ignoras el signo negativo de la polaridad inicial, el resultado numérico será totalmente erróneo (y en un **miniproblema** de solución exacta perderías los 0.5 puntos).

:::

***

## 5.5 Método general para analizar cualquier transitorio de examen

Sigue siempre estos **4 pasos mecánicos** (sirven tanto si hay 2 mallas como si cambian 2 interruptores):

1. **Paso 1 — Estado inicial ($t = 0^-$):**
   * Mira cómo estaban los interruptores *antes* de $t=0$ (en régimen permanente: $C$ = abierto, $L$ = corto).
   * Calcula **$v_C(0^-)$** (o **$i_L(0^-)$**). Por continuidad, ese es **$v_C(0^+)$** (o **$i_L(0^+)$**).
   * *(¡Si el interruptor estaba abierto aislando una parte, cuidado: puede haber una batería al otro lado cargando al condensador o alimentando la bobina, como en 2026 Feb, 2026 Feb-2 o 2024 Feb-2!).*

2. **Paso 2 — Nuevo circuito para $t > 0$ (Thévenin visto desde $C$ o $L$):**
   * Dibuja el circuito con la **nueva posición** de los interruptores.
   * Desconecta $C$ (o $L$) temporalmente y calcula **$V_{Th}$** (tensión en circuito abierto entre sus bornes) y **$R_{Th}$** (anulando fuentes).
   * *(Nota: si el interruptor **abre** una rama dejando $C$ o $L$ en un lazo cerrado sin fuentes — p. ej. un lazo $R_2\text{--}L$ aislado — entonces $V_{Th} = 0$ y $R_{Th}$ es la resistencia de ese lazo, descartando ramas que queden al aire. En cambio, en *2025 Sep* el interruptor cortocircuitaba $R_2$ para $t < 0$, y al abrirse en $t = 0$ deja $V, R_1, R_2, L$ en una única malla serie: $V_{Th} = V = 20\ \text{V}$ y $R_{Th} = R_1 + R_2$. Dibuja siempre el circuito tras la conmutación).*

3. **Paso 3 — Régimen permanente nuevo ($t \to \infty$) y $\tau$:**
   * Para $C$: $v_C(\infty) = V_{Th}$, y $\tau = R_{Th} C$.
   * Para $L$: $i_L(\infty) = \dfrac{V_{Th}}{R_{Th}}$ (respetando la polaridad/sentido elegido), y $\tau = \dfrac{L}{R_{Th}}$.

4. **Paso 4 — Escribe $v_C(t)$ o $i_L(t)$ y despeja lo que pidan:**
   * Si piden otra corriente (ej. $i_{R_3}(t)$ en *2023 Feb-2*, o $i_1, i_2$ en *2022 Feb*): **¡NO** apliques la fórmula directamente a $i_{R_3}$ sin comprobar si $i_{R_3}(0^+)$ saltó! Mejor: calcula primero $v_C(t)$ o $i_L(t)$, y con ella resuelve el circuito resistivo en el instante $t$ (por LKV/LKC).
   * Si piden el **tiempo hasta alcanzar un % del valor de equilibrio** (*2026 Feb-2*, *2024 Sep*, *2022 Feb-2*):
     * Si parte de cero: $1 - e^{-t/\tau} = 0.90 \implies t = -\tau \ln(0.10) = \tau \ln(10)$.
     * Si **NO parte de cero** ($I_0 \neq 0$, ¡como en *2026 Feb-2* y *2024 Sep*!):

       $$
       i_L(t) = 0.90\,i_L(\infty) \implies i_L(\infty) + [i_L(0) - i_L(\infty)]e^{-t/\tau} = 0.90\,i_L(\infty) \implies e^{-t/\tau} = \frac{-0.10\,i_L(\infty)}{i_L(0) - i_L(\infty)}
       $$

       *(¡Error típico: usar $\tau\ln(10)$ cuando $i_L(0) \neq 0$!)*
   * Si hay **una segunda conmutación en $t = t_1$** (*2025 Feb-2*): evalúa $v_C(t_1)$ en la fase 1 ($0 \le t \le t_1$), y úsalo como condición inicial $v_C(t_1^+)$ para la fase 2 ($t \ge t_1$) con la nueva $R_{Th2}, V_{Th2}, \tau_2$ y exponente $-(t - t_1)/\tau_2$.
