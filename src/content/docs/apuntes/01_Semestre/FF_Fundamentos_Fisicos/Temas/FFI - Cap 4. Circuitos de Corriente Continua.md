---
title: FFI - Cap 4. Circuitos de Corriente Continua
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap4
  - circuitos
  - kirchhoff
  - thevenin
  - millman
---

# ⚡ Cap 4. Circuitos de Corriente Continua

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 10 h. Entra en **PEC 2**. Aunque solo aparece como cuestión aislada ocasional en CC pura (*2022 Sep* P4 en régimen permanente), es **el cimiento indispensable** para resolver las preguntas 4, 5 y 6 de TODOS los exámenes (equivalente Thévenin en transitorios, análisis de mallas/nudos en alterna, y redes de polarización en BJT/diodos).
:::

***

## 4.1–4.3 Corriente eléctrica, resistencia y Ley de Ohm

* **Intensidad de corriente:** $I = \dfrac{dQ}{dt}\ [\text{A} = \text{C/s}]$. Por convenio, el sentido de $I$ es el del movimiento de cargas positivas (opuesto al de los electrones).

* **Densidad de corriente:** $\vec{J} = n q \vec{v}_d = \sigma \vec{E}\ [\text{A/m}^2]$, donde $I = \iint_S \vec{J}\cdot d\vec{S}$.

* **Resistencia eléctrica y resistividad ($\rho = 1/\sigma$):**

  $$
  R = \rho \frac{L}{S}\ [\Omega], \qquad \rho(T) = \rho_0[1 + \alpha(T - T_0)]
  $$

* **Ley de Ohm:** $V = I R$.

* **Potencia eléctrica y efecto Joule:**

  $$
  P = V I = I^2 R = \frac{V^2}{R}\ [\text{W}]
  $$

  * En una **fuente real** (f.e.m. $\mathcal{E}$ y resistencia interna $r$): $V_{\text{bornes}} = \mathcal{E} - I r$ si suministra corriente; $V_{\text{bornes}} = \mathcal{E} + I r$ si se carga.

***

## 4.4 Asociación de resistencias y divisores

| Asociación   | Propiedad            | Equivalente $R_{\text{eq}}$                                                                                  |
| :----------- | :------------------- | :----------------------------------------------------------------------------------------------------------- |
| **Serie**    | Misma intensidad $I$ | $R_{\text{eq}} = R_1 + R_2 + \dots + R_n$                                                                    |
| **Paralelo** | Misma tensión $V$    | $\dfrac{1}{R_{\text{eq}}} = \sum \dfrac{1}{R_i}$; para dos: $R_1 \parallel R_2 = \dfrac{R_1 R_2}{R_1 + R_2}$ |

* **Divisor de tensión** ($R_1, R_2$ en serie alimentadas a $V_{\text{tot}}$):

  $$
  V_{R_1} = V_{\text{tot}} \frac{R_1}{R_1 + R_2}
  $$

* **Divisor de corriente** ($R_1, R_2$ en paralelo alimentadas por $I_{\text{tot}}$) *(¡ojo: en el numerador va la resistencia opuesta!)*:

  $$
  I_{R_1} = I_{\text{tot}} \frac{R_2}{R_1 + R_2}
  $$

***

## 4.5–4.6 Leyes de Kirchhoff y métodos de análisis

* **Terminología topológica:** **Nudo** (unión de $\ge 3$ conductores), **Rama** (tramo entre dos nudos consecutivos), **Malla** (camino cerrado).
* **1ª Ley de Kirchhoff (Nudos, LKC):** Conservación de la carga: $\sum I_{\text{entran}} = \sum I_{\text{salen}}$ (o $\sum I_k = 0$).
* **2ª Ley de Kirchhoff (Mallas, LKV):** Conservación de la energía: la suma algebraica de subidas y caídas de tensión en una malla cerrada es cero ($\sum V_k = 0$).

### Criterio rápido de signos al recorrer una malla

* Al atravesar una **fuente** de $-$ a $+$: suma $+V$. De $+$ a $-$: resta $-V$.
* Al atravesar una **resistencia** en el sentido supuesto de $I$: resta $-I R$. En sentido contrario: suma $+I R$.
* *(Si una intensidad sale negativa al resolver, simplemente circula en sentido opuesto al dibujado).*

### Análisis por corrientes de malla / tensiones de nudo

* **Nudos:** Elige un nudo de referencia (tierra, $V_{\text{ref}} = 0$) y aplica LKC en cada nudo restante. Es el método más rápido en circuitos con muchas ramas en paralelo (como el puente de base de *2025 Jun-2* o los circuitos lógicos de la Pregunta 6).
* **Superposición (solo circuitos lineales):** Calcula el aporte de cada fuente independiente anulando las demás:
  * **Fuente de tensión ideal anulada $\longrightarrow$ Cortocircuito** ($V=0$, cable continuo).
  * **Fuente de corriente ideal anulada $\longrightarrow$ Circuito abierto** ($I=0$, rama cortada).

***

## 4.7 Teorema de Thévenin (el más usado en examen)

Cualquier red lineal de dos terminales $A$ y $B$ puede sustituirse por una **fuente de tensión ideal $V_{Th}$ en serie con una resistencia $R_{Th}$**:

1. **$V_{Th} = V_{AB,\text{abierto}}$:** Desconecta la carga (o el condensador/bobina en Cap. 5, o la base del BJT en *2025 Jun-2*) y calcula la tensión entre $A$ y $B$ en circuito abierto.
2. **$R_{Th}$:** Con la carga desconectada, **anula todas las fuentes independientes** (tensión $\to$ corto; corriente $\to$ abierto) y calcula la resistencia equivalente vista entre $A$ y $B$.
   *(Si hubiera fuentes dependientes, aplica fuente de prueba $V_p/I_p$ o calcula $R_{Th} = V_{Th}/I_{cc}$).*

***

## 4.8 Teorema de Norton

Dual del anterior: una **fuente de corriente $I_N$ en paralelo con una resistencia $R_N$**:

$$
R_N = R_{Th}, \qquad I_N = I_{cc} = \frac{V_{Th}}{R_{Th}}
$$

* **Transformación de fuentes:** Una fuente $(V_s, R_s \text{ en serie})$ equivale exactamente a $(I_s = V_s/R_s,\ R_s \text{ en paralelo})$. Muy útil para simplificar redes antes de aplicar mallas o Millman.

***

## 4.9 Teorema de Millman (atajo oro para ramas en paralelo)

Si tienes $n$ ramas conectadas en paralelo entre dos nudos $A$ y $B$ (tierra), donde la rama $k$ consta de una fuente $V_k$ en serie con una resistencia $R_k$ (si no hay fuente en una rama, $V_k = 0$):

$$
\boxed{V_{AB} = \frac{\displaystyle\sum_{k=1}^n \frac{V_k}{R_k}}{\displaystyle\sum_{k=1}^n \frac{1}{R_k}}}
$$

*(Cuidado con el signo de $V_k$: pon $+V_k$ si el polo positivo apunta hacia el nudo $A$, y $-V_k$ si apunta hacia $B$).*

:::note[Dónde ahorras minutos en examen con Millman y Thévenin]


1. **En el clásico circuito con 2 baterías y 3 resistencias de Cap. 5** (*2026 Jun*, *2026 Jun-2*, *2025 Jun*, *2024 Sep*, *2024 Jun-2*):
   Cuando quitas la bobina $L$ o el condensador $C$ para hallar el equilibrio $t\to\infty$, la red restante son **dos ramas con fuentes en paralelo** $\implies$ ¡$V_{Th}$ sale en una sola línea con Millman!

   $$
   V_{Th} = \frac{V_1/R_1 + V_2/R_2}{1/R_1 + 1/R_2}, \qquad R_{Th} = R_1 \parallel R_2 \ (+ R_3 \text{ si } R_3 \text{ está en serie con } L/C)
   $$

2. **En la red de polarización del BJT de 2025 Jun-2** (P6): reducir las 3 fuentes (`20V`, `5V`, `12V`) + resistencias a su Thévenin convierte un circuito intimidante en una única malla de base $V_{Th} - I_B R_{Th} - V_{BE} - (1+\beta)I_B R_E = 0$.

:::
