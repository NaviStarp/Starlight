---
title: FFI - Cap 6. Circuitos de Corriente Alterna
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap6
  - alterna
  - fasores
  - impedancia
  - potencia
  - resonancia
---

# ⚡ Cap 6. Circuitos de Corriente Alterna

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 12 h. Entra en **PEC 2** y corresponde invariablemente a la **Pregunta 5** de los exámenes (0.5–1.5 puntos).
**Tipos de preguntas observadas:**

* **Potencia activa y factor de potencia ($\cos\varphi$)** (*2025 Feb*, *2024 Feb*, *2023 Sep*, *2023 Feb-2*, *2022 Sep*).
* **Impedancia desconocida / módulo y fase de tensión o corriente** (*2026 Feb*, *2026 Feb-2*, *2025 Sep*, *2024 Sep*, *2023 Feb*).
* **Resonancia en paralelo** (hallar $C$ o frecuencia para que $\text{Im}(Y)=0$ o corriente mínima) (*2025 Feb-2*, *2024 Feb-2*, *2022 Feb*).
* **Equivalente Thévenin en alterna** (*2022 Feb-2*).

:::

***

## 6.1 Señales alternas y fasores

Una magnitud sinusoidal $x(t) = X_m \cos(\omega t + \phi)$ (o con $\sin(\omega t + \phi)$) tiene:

* **Pulsación:** $\omega = 2\pi f = \dfrac{2\pi}{T}\ [\text{rad/s}]$.
* **Valor eficaz (RMS):** $X_{\text{ef}} = \dfrac{X_m}{\sqrt{2}}$.
* **Representación fasorial** (en exámenes UNED suele trabajarse con **valores eficaces** como módulo del fasor, o con amplitud $X_m$ si el enunciado da $V(t) = 10\cos(1000t)$ sin decir "valor eficaz"):

  $$
  \mathbf{X} = X_{\text{ef}}\angle\phi = X_{\text{ef}}(\cos\phi + j\sin\phi) = X_{\text{ef}}\,e^{j\phi}
  $$

  *(Nota eléctrica: se usa $j = \sqrt{-1}$ para no confundir con la intensidad $i$. Cuidado al mezclar $\sin$ y $\cos$: $\sin(\omega t) = \cos(\omega t - 90^\circ)$).*

:::note[¡Cuidado en la fórmula de potencia con pico vs. eficaz!]


* Si el fasor $\mathbf{V}$ e $\mathbf{I}$ están en **valor eficaz** (lo habitual cuando el enunciado dice *"valor eficaz"* o solo da $\xi = 100\ \text{V}\angle 25^\circ$):

  $$
  P = V_{\text{ef}} I_{\text{ef}} \cos\varphi = I_{\text{ef}}^2 R
  $$

* Si te dan la onda temporal $\xi(t) = V_m \sin(\omega t)$ (*2024 Feb*: $\xi_1 = 150\sin(50t)$) y calculas la corriente en amplitud $I_m$:

  $$
  P = \frac{1}{2} V_m I_m \cos\varphi = V_{\text{ef}} I_{\text{ef}} \cos\varphi, \qquad V_{\text{ef}} = \frac{V_m}{\sqrt{2}}
  $$

*(¡Olvidar el factor $\frac{1}{2}$ o $\frac{1}{\sqrt{2}}$ cuando dan $V_m\sin(\omega t)$ es el error más frecuente en el Cap. 6!)*

:::

***

## 6.2–6.3 Impedancia ($Z$), Admitancia ($Y$) y componentes

La **Ley de Ohm fasorial** es $\mathbf{V} = \mathbf{Z}\,\mathbf{I}$, siendo la impedancia compleja $Z = R + j X\ [\Omega]$ ($R$: resistencia; $X$: reactancia) y su inversa la admitancia $Y = \dfrac{1}{Z} = G + j B\ [\text{S}]$ ($G$: conductancia; $B$: susceptancia).

| Elemento              | Impedancia $Z$                                                                            | Reactancia $X$                                                             | Admitancia $Y$          | Desfase $V$ vs. $I$               |
| :-------------------- | :---------------------------------------------------------------------------------------- | :------------------------------------------------------------------------- | :---------------------- | :-------------------------------- |
| **Resistencia ($R$)** | $Z_R = R$                                                                                 | $0$                                                                        | $1/R$                   | En fase ($\varphi = 0^\circ$)     |
| **Bobina ($L$)**      | $Z_L = j\omega L = \omega L \angle +90^\circ$                                             | $X_L = +\omega L > 0$                                                      | $-j\dfrac{1}{\omega L}$ | **$V$ adelanta $90^\circ$ a $I$** |
| **Condensador ($C$)** | $Z_C = \dfrac{1}{j\omega C} = -\dfrac{j}{\omega C} = \dfrac{1}{\omega C}\angle -90^\circ$ | $X_C = \dfrac{1}{\omega C} > 0$ *(o $-\frac{1}{\omega C}$ según convenio)* | $+j\omega C$            | **$I$ adelanta $90^\circ$ a $V$** |

*(Regla mnemotécnica en inglés: **ELI the ICE man** — en **L**, **E** (tensión) va antes que **I**; en **C**, **I** va antes que **E**).*

***

## 6.4–6.5 Asociaciones y análisis de circuitos en CA

Las mismas reglas de CC son válidas operando con números complejos:

* **Serie:** $Z_{\text{eq}} = Z_1 + Z_2 + \dots$
* **Paralelo:** $\dfrac{1}{Z_{\text{eq}}} = \dfrac{1}{Z_1} + \dfrac{1}{Z_2} + \dots \iff Y_{\text{eq}} = Y_1 + Y_2 + \dots$
* **Kirchhoff, divisores de tensión/corriente, Thévenin, Norton, Millman:** idénticos sustituyendo $R \to Z$ y $V, I \to \mathbf{V}, \mathbf{I}$.

### Resonancia en circuitos CA (*2025 Feb-2*, *2024 Feb-2*, *2022 Feb*)

Un circuito RLC entra en **resonancia** a la frecuencia $\omega_0$ cuando la tensión y la intensidad totales están **en fase**, es decir, cuando el equivalente total es puramente resistivo:

* **En impedancia serie** ($Z = R + j(\omega L - \frac{1}{\omega C})$): $\text{Im}(Z) = 0 \implies \omega_0 L = \dfrac{1}{\omega_0 C} \implies \omega_0 = \dfrac{1}{\sqrt{LC}}$. En resonancia serie, $|Z|$ es **mínima** ($= R$) y la corriente es máxima.
* **En circuitos paralelo (¡cuidado, es el que cae en UNED!)** (*2024 Feb-2*, *2022 Feb*):
  No uses $\omega_0 = 1/\sqrt{LC}$ a ciegas si hay resistencias en serie con $L$ o $C$: ¡iguala a cero la **parte imaginaria de la admitancia total** $\text{Im}(Y_{\text{total}}) = 0$!
  * Ejemplo *2024 Feb-2* (rama $(R+j\omega L)$ en paralelo con $C$):

    $$
    Y = \frac{1}{R + j\omega L} + j\omega C = \frac{R - j\omega L}{R^2 + \omega^2 L^2} + j\omega C \implies \text{Im}(Y)=0 \implies \boxed{C = \frac{L}{R^2 + \omega^2 L^2}}
    $$

  * Ejemplo *2022 Feb* (rama $(R_1 + j X_L)$ en paralelo con $(R_2 - j X_C)$):

    $$
    \text{Im}(Y)=0 \implies \frac{-X_L}{R_1^2 + X_L^2} + \frac{X_C}{R_2^2 + X_C^2} = 0, \quad X_C = \frac{1}{\omega C}
    $$

  * Ejemplo *2025 Feb-2* (resistencia $R$ en paralelo con rama serie $R_1\text{--}L\text{--}C$): con fuente de tensión ideal, la corriente por $R$ es constante ($V/R$), y cuando $X_L = X_C$ ($Z_{LC}=0$) la rama tanque $R_1\text{--}L\text{--}C$ entra en **resonancia serie**, dando corriente **máxima** en esa rama ($I_{\text{rama}} = V/R_1$) y factor de potencia unidad en el conjunto *(distinto de la resonancia paralelo pura, donde se busca minimizar la corriente total)*.

:::note[Truco geométrico de fasores cuando solo dan módulos ( *2026 Feb-2*, *2026 Feb*)]
En *2026 Feb-2* te dan los **valores eficaces** (módulos) $I_1 = 30\ \text{A}$, $I_2 = 20\ \text{A}$ (por $R_2\parallel Z_2$), $I_3 = 15\ \text{A}$ (por $R_3 = 8\,\Omega$, $\angle 0^\circ$):

* Por LKC, $\mathbf{I}_1 = \mathbf{I}_2 + \mathbf{I}_3$, pero **NO** se cumple $30 = 20 + 15$ porque tienen distinta fase.
* Por el **Teorema del Coseno** en el triángulo de corrientes:

  $$
  I_1^2 = I_2^2 + I_3^2 + 2 I_2 I_3 \cos\alpha
  $$

  Así hallas $|\alpha| = 62{,}72^\circ$. **¡Ojo al signo de $\alpha$!** Como la rama $R_2\parallel Z_2$ es **inductiva** (bobina $Z_2$), la corriente $\mathbf{I}_2$ va **retrasada** respecto a $\mathbf{V} = \mathbf{I}_3 R_3 = 120\angle 0^\circ\ \text{V}$, luego debes tomar **$\alpha = -62{,}72^\circ < 0$** (tomar $+\alpha$ daría erróneamente una impedancia capacitiva). Con $\mathbf{I}_2 = 20\angle{-62{,}72^\circ}\ \text{A}$ obtienes $Y_2 = \mathbf{I}_2/\mathbf{V} = 1/R_2 + 1/Z_2$. *(En 2026 Feb también usas módulos/triángulos o LKC fasorial con $\mathbf{I}_Z = \mathbf{I}_g - \mathbf{I}_{R \parallel (R_L+Z_L)}$).*

:::

***

## 6.6 Potencia en Corriente Alterna

Sea $\varphi = \theta_V - \theta_I$ el desfase de la tensión respecto a la corriente (coincide con el argumento de $Z_{\text{eq}} = |Z|\angle\varphi$).

* **Potencia Compleja:** $\mathbf{S} = \mathbf{V}_{\text{ef}}\,\mathbf{I}_{\text{ef}}^* = P + j Q\ [\text{VA}]$ (¡ojo: conjugado de la corriente $\mathbf{I}^*$!).

* **Potencia Aparente ($S$):**

  $$
  S = |\mathbf{S}| = V_{\text{ef}} I_{\text{ef}} = \sqrt{P^2 + Q^2} \quad [\text{VA}]
  $$

* **Potencia Activa ($P$)** (energía útil media disipada en resistencias):

  $$
  \boxed{P = V_{\text{ef}} I_{\text{ef}} \cos\varphi = I_{\text{ef}}^2 R_{\text{eq}} = \sum_{\text{todas } R_k} I_{k,\text{ef}}^2 R_k} \quad [\text{W}]
  $$

* **Potencia Reactiva ($Q$)** (energía intercambiada en $L$ y $C$, sin consumo medio neto):

  $$
  Q = V_{\text{ef}} I_{\text{ef}} \sin\varphi = I_{\text{ef}}^2 X_{\text{eq}} \quad [\text{VAr}]
  $$

  *(Inductiva: $Q > 0$; Capacitiva: $Q < 0$).*

* **Factor de potencia ($\text{fdp}$):**

  $$
  \text{fdp} = \cos\varphi = \frac{P}{S} = \frac{R_{\text{eq}}}{|Z_{\text{eq}}|}
  $$

  *(¡Dos caminos para hallar $P$: bien $\text{Re}(\mathbf{V}\mathbf{I}^*)$, o bien hallar la corriente eficaz en cada resistencia y sumar $\sum I_{R_k}^2 R_k$! Ambos deben darte exactamente el mismo número: utilízalo para autocorregirte en el examen).*
