---
title: 06 — Circuitos de Corriente Alterna desde Cero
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
  - cap6
  - alterna
  - fasores
  - impedancia
  - potencia
  - resonancia
---

# ⚡ 06. Circuitos de Corriente Alterna desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Pasar una onda sinusoidal del tiempo a un número complejo (**fasor**) sin líos, y no caer en la trampa de valor pico vs. valor eficaz.
* Convertir resistencias, bobinas y condensadores en **impedancias ($Z$)** para resolver circuitos de alterna exactamente igual que si fueran de continua.
* Calcular la **resonancia** en paralelo, la **potencia activa ($P$)** y el **factor de potencia ($\cos\varphi$)**.

:::

***

## 📖 Diccionario de símbolos del Capítulo 6

|             Símbolo            | Nombre                         |       Unidad SI       | Qué es en palabras llanas                                                                                         |
| :----------------------------: | :----------------------------- | :-------------------: | :---------------------------------------------------------------------------------------------------------------- |
|            $\omega$            | Pulsación (frecuencia angular) |     $\text{rad/s}$    | Lo rápido que oscila la onda ($\omega = 2\pi f$, donde $f$ es la frecuencia en Hz).                               |
|           $V_m, I_m$           | Amplitud (valor pico)          | $\text{V},\ \text{A}$ | Altura máxima de la onda en $\xi(t) = V_m\sin(\omega t)$ o $\cos(\omega t)$.                                      |
| $V_{\text{ef}}, I_{\text{ef}}$ | Valor eficaz (RMS)             | $\text{V},\ \text{A}$ | El valor equivalente en continua ($V_{\text{ef}} = V_m / \sqrt{2}$). En casa tenemos $230\ \text{V}_{\text{ef}}$. |
|               $Z$              | Impedancia ($R + jX$)          |        $\Omega$       | La "resistencia compleja" en alterna: combina freno real ($R$) y desfase ($X$).                                   |
|               $Y$              | Admitancia ($1/Z = G + jB$)    |  $\text{S}$ (siemens) | Lo contrario de la impedancia; genial cuando tienes ramas en **paralelo**.                                        |
|               $P$              | Potencia activa                |   $\text{W}$ (vatio)  | Potencia **útil** que de verdad gastan las resistencias (la única que calienta o mueve).                          |
|               $Q$              | Potencia reactiva              |      $\text{VAr}$     | Energía que rebota de ida y vuelta entre bobinas y condensadores sin gastarse.                                    |
|               $S$              | Potencia aparente              |      $\text{VA}$      | Tamaño total ($S = V_{\text{ef}} I_{\text{ef}} = \sqrt{P^2+Q^2}$).                                                |
|          $\cos\varphi$         | Factor de potencia             |     (entre 0 y 1)     | Fracción útil de la potencia ($P/S$). Si vale $1$, no desperdicias corriente reactiva.                            |

***

## 1. De ondas que suben y bajan a Fasores (la analogía de la noria)

En corriente continua (CC) el voltaje es fijo, como una línea plana. En **corriente alterna (CA)** el voltaje cambia todo el rato en forma de ola: $v(t) = V_m\cos(\omega t + \phi)$.

:::note[Analogía cotidiana: La noria]
Imagina una noria girando a velocidad constante $\omega$. La altura de una cabina sube y baja dibujando una ola sinusoidal. Pero para analizar el circuito nos estorba que todo dependa del tiempo $t$: es muchísimo más fácil **sacar una foto fija a la flecha del radio de la noria** (tamaño = valor eficaz $V_{\text{ef}}$, ángulo = fase $\phi$). Esa foto fija es el **fasor**:

$$
\mathbf{V} = V_{\text{ef}}\angle\phi
$$

:::

⚠️ **¡OJO! Pico vs. Eficaz (la trampa nº 1 del tema):**

* Si el enunciado te da un número con ángulo diciendo *"valor eficaz"* o solo $\xi = 100\ \text{V}$ y fase $25^\circ$, ya está en **valor eficaz**.
* Si el enunciado te da una fórmula en el tiempo como $\xi = 150\sin(50t)\ \text{V}$ (*2024 Feb*), el $150$ es el **valor PICO ($V_m$)**. Antes de calcular potencias, **divide entre $\sqrt{2}$**: $V_{\text{ef}} = \dfrac{150}{\sqrt{2}}$. (Además, aquí $\omega = 50\ \text{rad/s}$ es el número pegado a la $t$).

***

## 2. Cómo se disfrazan $R$, $L$ y $C$ en alterna: Impedancias ($Z$)

La magia de los fasores es que convierte ecuaciones diferenciales en simples divisiones de Ley de Ohm ($\mathbf{V} = Z\,\mathbf{I}$). Solo tienes que traducir cada componente a su impedancia $Z$:

| Componente            | Impedancia $Z$                                      | Truco / Regla de memoria                                             |
| :-------------------- | :-------------------------------------------------- | :------------------------------------------------------------------- |
| **Resistencia ($R$)** | $Z_R = R$                                           | Es un número real puro (no desfasa).                                 |
| **Bobina ($L$)**      | $Z_L = j\omega L$                                   | Parte imaginaria **positiva** ($+j$). A mayor frecuencia, frena más. |
| **Condensador ($C$)** | $Z_C = \dfrac{1}{j\omega C} = -\dfrac{j}{\omega C}$ | Parte imaginaria **negativa** ($-j$). Recuerda: $\frac{1}{j} = -j$.  |

*(A veces el examen ya te ahorra multiplicar por $\omega$ y te da directamente $Z_L = 5j\,\Omega$ y $Z_C = -2j\,\Omega$; entonces **NO** vuelvas a multiplicar por $\omega$!).*

***

## 3. Cómo resolver circuitos de CA: ¡igual que el Capítulo 4!

Una vez cambias $R, L, C$ por sus impedancias $Z_R, Z_L, Z_C$:

* **En serie:** $Z_{\text{eq}} = Z_1 + Z_2 + \dots$
* **En paralelo:** $\dfrac{1}{Z_{\text{eq}}} = \dfrac{1}{Z_1} + \dfrac{1}{Z_2} + \dots$, o lo que es más cómodo todavía, usa **admitancias** ($Y_k = 1/Z_k$) porque en paralelo **se suman directamente**: $Y_{\text{total}} = Y_1 + Y_2 + \dots$
* **Kirchhoff, divisores de tensión/corriente y Thévenin:** exactamente iguales, solo que usando números complejos.

### Resonancia (¡candidata fija a miniproblema exacto!)

Un circuito entra en **resonancia** cuando la bobina y el condensador se cancelan mutuamente para que el conjunto parezca una resistencia pura (la corriente y el voltaje del generador van en fase, sin parte imaginaria $j$).

* **Si es un circuito SERIE:** iguala la parte imaginaria de $Z_{\text{total}}$ a cero ($\omega L = \dfrac{1}{\omega C}$).
* **Si es un circuito PARALELO** (*2024 Feb-2, 2022 Feb*): **NO uses $\omega = 1/\sqrt{LC}$ a lo loco si hay resistencias por medio**. Calcula la **admitancia total $Y_{\text{total}}$** (en forma $G + jB$) e iguala a cero su **parte imaginaria** ($\text{Im}(Y_{\text{total}}) = 0$).

***

## 4. Potencias y Factor de Potencia (la analogía de la jarra de cerveza)

:::note[Analogía cotidiana: La jarra de cerveza]
Imagina que pides una jarra grande de cerveza:

* El **líquido real** que te quita la sed es la **Potencia Activa ($P$, en W)** $\longrightarrow$ la única que consume energía útil (solo la gastan las resistencias!).
* La **espuma** que ocupa sitio pero no alimenta es la **Potencia Reactiva ($Q$, en VAr)** $\longrightarrow$ energía que va y viene en bobinas y condensadores.
* El **tamaño total de la jarra** (líquido + espuma) es la **Potencia Aparente ($S$, en VA)**.
* El porcentaje de jarra que es cerveza de verdad es el **Factor de Potencia ($\cos\varphi = P/S$)**.

:::

### Tres maneras equivalentes de calcular la Potencia Activa $P$ (elige la más rápida)

1. **Con tensión y corriente totales:** $P = V_{\text{ef}}\cdot I_{\text{ef}}\cdot\cos\varphi$ (donde $\varphi$ es la diferencia de ángulo entre $\mathbf{V}$ e $\mathbf{I}$, o el ángulo de $Z_{\text{total}}$).
2. **Solo mirando las resistencias** (¡infalible para comprobar!):

   $$
   P = \sum_{\text{cada resistencia}} I_{R_k,\text{ef}}^2 \cdot R_k
   $$

   *(Las bobinas y condensadores ideales consumen **0 vatios** de potencia activa!).*
3. **Si tienes la admitancia total $Y_{\text{total}} = G + jB$ conectada al generador:**

   $$
   P = V_{\text{ef}}^2 \cdot G
   $$

***

## 📝 Ejercicios resueltos paso a paso

### Nivel 1 — Básico: Impedancia serie-paralelo y corriente (*Febrero 2023, P5*)

> **Enunciado:** Un generador de $\boldsymbol{\xi} = 100\angle 45^\circ\ \text{V}$ (valor eficaz) alimenta tres ramas en paralelo: rama 1 ($Z_{L1} = 5j\,\Omega$), rama 2 ($R_1 = 2\,\Omega$ en serie con $Z_{L2} = 2j\,\Omega$), y rama 3 ($R_2 = 5\,\Omega$ en paralelo con $Z_C = -5j\,\Omega$, es decir, $R_2$ y $C$ son dos ramas más en paralelo al generador). Calcula la impedancia equivalente total vista por el generador y la corriente total $\mathbf{I}$.

1. **Al estar las 4 ramas en paralelo con $\boldsymbol{\xi}$, usamos admitancias ($Y_k = 1/Z_k$):**
   * Rama 1 ($5j$): $Y_1 = \dfrac{1}{5j} = -0.2j\ \text{S}$ *(recuerda: $1/j = -j$)*.

   * Rama 2 ($2 + 2j$): multiplicamos por el conjugado $(2 - 2j)$:

     $$
     Y_2 = \frac{1}{2 + 2j} = \frac{2 - 2j}{2^2 + 2^2} = \frac{2 - 2j}{8} = 0.25 - 0.25j\ \text{S}
     $$

   * Rama 3 ($R_2 = 5\,\Omega$): $Y_3 = \dfrac{1}{5} = 0.2\ \text{S}$.

   * Rama 4 ($Z_C = -5j\,\Omega$): $Y_4 = \dfrac{1}{-5j} = +0.2j\ \text{S}$.

2. **Sumar todas las admitancias (parte real con real, $j$ con $j$):**

   $$
   Y_{\text{eq}} = (0.25 + 0.2) + j(-0.2 - 0.25 + 0.2) = 0.45 - 0.25j\ \text{S}
   $$

3. **Sacar $Z_{\text{eq}} = 1 / Y_{\text{eq}}$:**

   $$
   Z_{\text{eq}} = \frac{1}{0.45 - 0.25j} = \frac{0.45 + 0.25j}{0.45^2 + 0.25^2} = \frac{0.45 + 0.25j}{0.265} = \mathbf{1.698 + 0.943j\,\Omega} \quad (1.943\angle 29.05^\circ\,\Omega)
   $$

4. **Calcular la corriente total $\mathbf{I} = \boldsymbol{\xi}\cdot Y_{\text{eq}}$:**
   Pasamos $Y_{\text{eq}}$ a polar: $|Y_{\text{eq}}| = \sqrt{0.45^2 + (-0.25)^2} = 0.5148\ \text{S}$, $\theta_Y = \arctan(-0.25/0.45) = -29.05^\circ$.
   Multiplicamos módulos y sumamos ángulos:

   $$
   \mathbf{I} = (100\angle 45^\circ)\cdot(0.5148\angle -29.05^\circ) = \mathbf{51.48\angle 15.95^\circ\ \text{A}}
   $$

***

### Nivel 2 — Miniproblema real UNED: Resonancia en paralelo (*Febrero 2024-2, P5*)

> **Enunciado:** Un circuito tiene dos ramas en paralelo: la primera con $R = 10\,\Omega$ en serie con $L = 5\ \text{mH}$; la segunda con un condensador $C$. Si $\omega = 4000\ \text{rad/s}$, halla el valor de $C$ para que entre en resonancia.

1. **Calcular impedancia de la rama RL:**
   $X_L = \omega L = 4000\cdot (5\times 10^{-3}) = 20\,\Omega \implies Z_{RL} = 10 + 20j\,\Omega$.
2. **Calcular admitancia total ($Y = Y_{RL} + Y_C$):**
   * $Y_{RL} = \dfrac{1}{10 + 20j} = \dfrac{10 - 20j}{10^2 + 20^2} = \dfrac{10 - 20j}{500} = 0.02 - 0.04j\ \text{S}$.
   * $Y_C = \dfrac{1}{Z_C} = j\omega C = j\,4000\,C$.
   * Total: $Y = 0.02 + j(4000\,C - 0.04)$.
3. **Condición de resonancia ($\text{Im}(Y) = 0$):**

   $$
   4000\,C - 0.04 = 0 \implies C = \frac{0.04}{4000} = \mathbf{1\times 10^{-5}\ \text{F}} = \mathbf{10\ \mu\text{F}}
   $$

***

### Nivel 3 — Problema de examen: Potencia y fdp con onda temporal (*Febrero 2024, P5*)

> **Enunciado:** El generador suministra $\xi_1(t) = 150\sin(50t)\ \text{V}$ a cuatro ramas en paralelo: $L_1 = 0.1\ \text{H}$; ($R_1 = 5\,\Omega$ en serie con $L_2 = \frac{\sqrt{3}}{10}\ \text{H}$); $R_2 = 15\,\Omega$; y $C = 2\ \text{mF}$. Calcula el factor de potencia del circuito (y la potencia activa total suministrada).

1. **Sacar $\omega$ y $V_{\text{ef}}$ de $\xi_1(t) = 150\sin(50t)$:**
   * $\omega = 50\ \text{rad/s}$.
   * ¡$150$ es valor pico! Luego $V_{\text{ef}} = \dfrac{150}{\sqrt{2}} = 106.07\ \text{V}$.
2. **Calcular las 4 impedancias y pasarlas a admitancias:**
   * $Z_1 = j\omega L_1 = j(50)(0.1) = 5j\,\Omega \implies Y_1 = \dfrac{1}{5j} = -0.2j\ \text{S}$.
   * $Z_2 = 5 + j(50)\dfrac{\sqrt{3}}{10} = 5 + 5\sqrt{3}j\,\Omega$ (nota: $|Z_2|^2 = 5^2 + (5\sqrt{3})^2 = 25 + 75 = 100$).
     $Y_2 = \frac{5 - 5\sqrt{3}j}{100} = 0.05 - 0.08660j\ \text{S}$
   * $Z_3 = 15\,\Omega \implies Y_3 = \dfrac{1}{15} = 0.06667\ \text{S}$.
   * $Z_4 = \dfrac{-j}{\omega C} = \dfrac{-j}{50\cdot 2\times 10^{-3}} = -10j\,\Omega \implies Y_4 = \dfrac{1}{-10j} = +0.1j\ \text{S}$.
3. **Admitancia total:**

   $$
   Y_{\text{tot}} = (0.05 + 0.06667) + j(-0.2 - 0.08660 + 0.1) = 0.11667 - 0.18660j\ \text{S}
   $$

   Módulo: $|Y_{\text{tot}}| = \sqrt{0.11667^2 + (-0.18660)^2} = 0.22007\ \text{S}$.
4. **Factor de potencia ($\cos\varphi$) y Potencia Activa ($P$):**

   $$
   \cos\varphi = \frac{G}{|Y_{\text{tot}}|} = \frac{0.11667}{0.22007} = \mathbf{0.530}
   $$

   $$
   P = V_{\text{ef}}^2\cdot G = \left(\frac{150}{\sqrt{2}}\right)^2\cdot 0.11667 = \frac{22500}{2}\cdot 0.11667 = \mathbf{1312.5\ \text{W}}
   $$

***

## 🎯 Autoevaluación rápida

1. Calcula el valor del condensador $C$ necesario para que entre en resonancia un circuito formado por dos ramas en paralelo: rama 1 con $R_1 = 8\,\Omega$ y $Z_L = 6j\,\Omega$; rama 2 con $R_2 = 8.34\,\Omega$ y un condensador $C$, sabiendo que $\omega = 5000\ \text{rad/s}$ (*2022 Feb, P5*).
2. En el circuito de *Febrero 2026, P5*: un generador de $\boldsymbol{\xi} = 50\angle 60^\circ\ \text{V}$ suministra una corriente total $\mathbf{I}_g = 31.5\angle 24^\circ\ \text{A}$ a tres ramas en paralelo: una impedancia desconocida $Z$, una resistencia $R = 10\,\Omega$, y la rama serie $(R_L + Z_L) = 4 + 3j\,\Omega$. Calcula la impedancia $Z$.
3. Un generador $\xi = 50\angle 0^\circ\ \text{V}$ (eficaz) a $\omega = 0.01\ \text{rad/s}$ alimenta dos ramas en paralelo: rama 1 con $R_1 = 3\,\Omega$ en serie con $C = 25\ \text{F}$, y rama 2 con $R_2 = 10\,\Omega$. Calcula el factor de potencia total del circuito (*2022 Sep, P5*).

:::note[Ver solución paso a paso]


1. **Resonancia (*2022 Feb, P5*):**
   * Admitancia rama 1: $Y_1 = \dfrac{1}{8 + 6j} = \dfrac{8 - 6j}{64 + 36} = 0.08 - 0.06j\ \text{S}$.
   * Admitancia rama 2: sea $X_C = \frac{1}{\omega C} > 0$, entonces $Z_2 = R_2 - j X_C$, y $\text{Im}(Y_2) = \dfrac{+X_C}{R_2^2 + X_C^2}$.
   * Igualamos $\text{Im}(Y_1 + Y_2) = 0$: $\dfrac{X_C}{8.34^2 + X_C^2} = 0.06 \implies 0.06 X_C^2 - X_C + 0.06(69.5556) = 0 \implies 0.06 X_C^2 - X_C + 4.1733 = 0$.
   * Ecuación de 2º grado: $X_C = \dfrac{1 \pm \sqrt{1 - 4(0.06)(4.1733)}}{0.12} \approx \dfrac{1 \pm 0}{0.12} = 8.33\,\Omega$ *(ojo: con el redondeo del enunciado $R_2 = 8.34\,\Omega$, el discriminante da $1 - 1.0016 = -0.0016 < 0$ y la calculadora marcaría `Math ERROR`; procede del redondeo del valor exacto $R_2 = 25/3 \approx 8.333\,\Omega$, por lo que se toma discriminante nulo)*.
   * Despejamos $C$: $C = \dfrac{1}{\omega X_C} = \dfrac{1}{5000\cdot 8.333} = \mathbf{2.4\times 10^{-5}\ \text{F}} = \mathbf{24\ \mu\text{F}}$.
2. **Impedancia desconocida $Z$ (*2026 Feb, P5*):**
   * Convertimos a binómica (calculadora en `DEG`):
     $\boldsymbol{\xi} = 50(\cos 60^\circ + j\sin 60^\circ) = 25 + 43.301j\ \text{V}$.
     $\mathbf{I}_g = 31.5(\cos 24^\circ + j\sin 24^\circ) = 28.777 + 12.812j\ \text{A}$.
   * Corriente por $R$: $\mathbf{I}_R = \dfrac{25 + 43.301j}{10} = 2.5 + 4.330j\ \text{A}$.
   * Corriente por $(4+3j)$: $\mathbf{I}_{RL} = \dfrac{25 + 43.301j}{4+3j} = \dfrac{(25+43.301j)(4-3j)}{25} = 9.196 + 3.928j\ \text{A}$.
   * Corriente por $Z$ (LKC): $\mathbf{I}_Z = \mathbf{I}_g - \mathbf{I}_R - \mathbf{I}_{RL} = 17.081 + 4.554j\ \text{A}$.
   * Impedancia $Z$: $Z = \dfrac{\boldsymbol{\xi}}{\mathbf{I}_Z} = \dfrac{25 + 43.301j}{17.081 + 4.554j} \approx \mathbf{2.00 + 2.00j\,\Omega}$ (exactamente $2 + 2j\,\Omega$).
3. **Factor de potencia (*2022 Sep, P5*):**
   * $X_C = \dfrac{1}{\omega C} = \dfrac{1}{0.01\cdot 25} = 4\,\Omega \implies Z_1 = 3 - 4j\,\Omega$.
   * $Y_1 = \dfrac{3 + 4j}{3^2 + 4^2} = \dfrac{3 + 4j}{25} = 0.12 + 0.16j\ \text{S}$, y $Y_2 = \dfrac{1}{10} = 0.10\ \text{S}$.
   * $Y_{\text{tot}} = 0.22 + 0.16j\ \text{S} \implies |Y_{\text{tot}}| = \sqrt{0.22^2 + 0.16^2} = 0.27203\ \text{S}$.
   * $\cos\varphi = \dfrac{0.22}{0.27203} = \mathbf{0.8087}$ (capacitivo).

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Sigue al tema 7 (electrónica desde cero): [07_FFI_Cap7_Dispositivos_Electronicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/07_ffi_cap7_dispositivos_electronicos)
* 📄 Resumen compacto de repaso: [FFI - Cap 6. Circuitos de Corriente Alterna](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-6-circuitos-de-corriente-alterna)
* 🎧 Escúchalo en audio: [EP06 - Circuitos de Corriente Alterna](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep06---circuitos-de-corriente-alterna)
