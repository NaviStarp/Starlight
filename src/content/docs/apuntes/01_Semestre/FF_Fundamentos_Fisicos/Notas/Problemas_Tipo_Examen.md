---
title: Problemas Tipo de Examen Resueltos — FFI (2022–2026)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - examenes
  - problemas-resueltos
---

# 📝 Problemas Tipo de Examen Resueltos (2022–2026)

Recopilación de **los arquetipos reales que se repiten en los 14 exámenes de la UNED (2022–2026)**, resueltos paso a paso y adaptados tanto para **miniproblemas numéricos exactos** como para **problemas prácticos de desarrollo** de la Guía 2026/27.

***

## Bloque I: Electromagnetismo (Cap. 1 – Cap. 3)

### Problema 1 — Ley de Gauss cilíndrica + Conductor a tierra (*Junio 2026, P1*)

> **Enunciado:** Un alambre infinito con densidad lineal uniforme $\lambda = 20\ \mu\text{C/m}$ está en el eje de una superficie cilíndrica infinita conductora muy delgada de radio $R = 10\ \text{cm}$ conectada a tierra. Calcular: (a) $\sigma$ inducida en la superficie interior; (b) $\vec{E}$ en todo el espacio; (c) $V$ en todo el espacio.

**Resolución:**

1. **Densidad superficial inducida ($\sigma_{\text{int}}$):**
   Tomamos un cilindro gaussiano coaxial de longitud $L$ y radio $r$ justo dentro de la pared conductora (o inmediatamente por fuera de su cara interna antes de salir al exterior). En el interior del metal en equilibrio $\vec{E}=\mathbf{0} \implies Q_{\text{enc}} = 0$:

   $$
   \lambda L + q_{\text{int}} = 0 \implies q_{\text{int}} = -\lambda L
   $$

   $$
   \sigma_{\text{int}} = \frac{q_{\text{int}}}{2\pi R L} = -\frac{\lambda}{2\pi R} = -\frac{20\times 10^{-6}}{2\pi (0.10)} = \mathbf{-3.183\times 10^{-5}\ \text{C/m}^2} \approx -31.83\ \mu\text{C/m}^2
   $$

2. **Campo eléctrico $\vec{E}(r)$:**
   * **Para $r < R$:** solo encierra al hilo ($Q_{\text{enc}} = \lambda L$). Por Gauss:

     $$
     E(r)\cdot 2\pi r L = \frac{\lambda L}{\varepsilon_0} \implies \vec{E}(r) = \frac{\lambda}{2\pi\varepsilon_0 r}\,\hat{u}_r = \frac{3.597\times 10^5}{r}\,\hat{u}_r\ \text{N/C}
     $$

   * **Para $r > R$:** al estar la corteza conductora conectada a **tierra**, su cara exterior queda descargada ($q_{\text{ext}} = 0$), luego $Q_{\text{enc}} = \lambda L - \lambda L = 0 \implies \mathbf{\vec{E}(r > R) = 0}$.

3. **Potencial eléctrico $V(r)$:**
   * La conexión a tierra fija el potencial de referencia en la corteza: **$V(R) = 0$**.
   * **Para $r \ge R$:** como $E(r>R)=0$, el potencial permanece constante: **$V(r \ge R) = 0\ \text{V}$**.
   * **Para $0 < r < R$:** integramos desde la referencia $R$ hasta $r$:

     $$
     V(r) - V(R) = -\int_R^r \frac{\lambda}{2\pi\varepsilon_0 r'}\,dr' \implies \boxed{V(r) = \frac{\lambda}{2\pi\varepsilon_0}\ln\!\left(\frac{R}{r}\right) = 3.597\times 10^5 \ln\!\left(\frac{0.10}{r}\right)\ \text{V}}
     $$

***

### Problema 2 — Flujo eléctrico en caras laterales (*Junio 2026, P2 — Estilo Miniproblema*)

> **Enunciado:** Calcular el flujo eléctrico que atraviesa todas las caras laterales (excepto la base) de una pirámide de base hexagonal de lado $s = 5\ \text{cm}$, siendo $\vec{E} = 10\ \text{N/C}$ uniforme y perpendicular entrando por la base hacia el vértice.

**Resolución:**

* Dentro de la pirámide cerrada **no hay carga** ($Q_{\text{enc}} = 0$). Por la Ley de Gauss:

  $$
  \Phi_{\text{total}} = \Phi_{\text{base}} + \Phi_{\text{laterales}} = 0 \implies \Phi_{\text{laterales}} = -\Phi_{\text{base}}
  $$

* En la base, el vector normal exterior $\hat{n}$ apunta hacia abajo, opuesto a $\vec{E}$ ($\theta = 180^\circ$):

  $$
  A_{\text{hex}} = \frac{3\sqrt{3}}{2}s^2 = \frac{3\sqrt{3}}{2}(0.05)^2 = 6.495\times 10^{-3}\ \text{m}^2
  $$

  $$
  \Phi_{\text{base}} = -E A_{\text{hex}} = -10\cdot 6.495\times 10^{-3} = -6.495\times 10^{-2}\ \text{N}\cdot\text{m}^2/\text{C}
  $$

* Por tanto:

  $$
  \boxed{\Phi_{\text{laterales}} = +6.495\times 10^{-2}\ \text{N}\cdot\text{m}^2/\text{C}}
  $$

***

### Problema 3 — Gauss esférico con densidad no uniforme $\rho(r)$ (*Junio 2025, P1*)

> **Enunciado:** Esfera metálica maciza de radio $R_1 = 10\ \text{cm}$ rodeada por corteza esférica conductora de radios $R_i = 25\ \text{cm}$ y $R_e = 30\ \text{cm}$ (sin carga neta inicial). Entre ambas existe $\rho(r) = 4/r^2\ [\text{C/m}^3]$. Hallar la carga en $R_1$, $R_i$ y $R_e$.

**Resolución:**

* La esfera metálica interior ($R_1$) no tiene carga neta especificada inicialmente $\implies \mathbf{Q_{R_1} = 0\ \text{C}}$.

* Carga volumétrica total entre $R_1$ y $R_i$:

  $$
  Q_{\text{vol}} = \int_{R_1}^{R_i} \rho(r)\,(4\pi r^2\,dr) = \int_{0.10}^{0.25} \frac{4}{r^2}\,4\pi r^2\,dr = 16\pi(0.25 - 0.10) = 2.4\pi = \mathbf{7.540\ \text{C}}
  $$

* En el interior del metal de la corteza ($R_i < r < R_e$), $\vec{E}=\mathbf{0} \implies Q_{\text{enc}} = Q_{R_1} + Q_{\text{vol}} + Q_{R_i} = 0$:

  $$
  \mathbf{Q_{R_i} = -7.540\ \text{C}}
  $$

* Como la corteza conductora es neutra ($Q_{R_i} + Q_{R_e} = 0$):

  $$
  \mathbf{Q_{R_e} = +7.540\ \text{C}}
  $$

***

### Problema 4 — Biot-Savart en espira con segmentos radiales y arcos (*Junio 2026, P3*)

> **Enunciado:** Alambre $ABCDA$ por el que circula $I = 5\ \text{A}$ (sentido $A \to B \to C \to D \to A$). $BC$ es un arco de radio $2R$ y $DA$ un arco de radio $R$, con ángulo central $\theta = 60^\circ$ y $R = 10\ \text{cm}$. Calcular $\vec{B}$ en el centro $O$.

**Resolución:**

1. **Tramos rectos $AB$ y $CD$:** sus prolongaciones pasan por $O$, luego $d\vec{l} \parallel \vec{r} \implies \mathbf{\vec{B}_{AB} = \vec{B}_{CD} = 0}$.

2. **Ángulo en radianes:** $\theta = 60^\circ = \dfrac{\pi}{3}\ \text{rad}$.

3. **Arco exterior $BC$** (radio $2R = 0.20\ \text{m}$, sentido antihorario en el plano $YZ$ $\implies$ por regla de la mano derecha apunta en **$+\hat{u}_x$**, saliente):

   $$
   B_{BC} = \frac{\mu_0 I \theta}{4\pi (2R)} = \frac{4\pi\times 10^{-7}\cdot 5 \cdot (\pi/3)}{4\pi (0.20)} = \frac{5\pi\times 10^{-7}}{0.60} = 2.618\times 10^{-6}\ \text{T}\ (+\hat{u}_x)
   $$

4. **Arco interior $DA$** (radio $R = 0.10\ \text{m}$, sentido horario $\implies$ apunta en **$-\hat{u}_x$**, entrante):

   $$
   B_{DA} = \frac{\mu_0 I \theta}{4\pi R} = \frac{4\pi\times 10^{-7}\cdot 5 \cdot (\pi/3)}{4\pi (0.10)} = 5.236\times 10^{-6}\ \text{T}\ (-\hat{u}_x)
   $$

5. **Campo total en $O$:**

   $$
   \vec{B}_O = \vec{B}_{BC} + \vec{B}_{DA} = \mathbf{-2.618\times 10^{-6}\,\hat{u}_x\ \text{T}} \quad (|\vec{B}_O| = 2.62\ \mu\text{T}\text{ entrante})
   $$

***

### Problema 5 — Inducción de Faraday por movimiento (*Junio 2024-2, P3* y *Junio 2025, P3*)

**Caso A (Barra acelerada junto a hilo infinito — *Junio 2024-2, P3*):**

> Hilo recto infinito con $I = 3\ \text{A}$. Dos raíles paralelos entre $r_1 = 2\ \text{cm}$ y $r_2 = 8\ \text{cm}$ cerrados por $R = 3\ \mu\Omega$. Barra móvil parte del reposo con aceleración $a = 6\ \text{m/s}^2$. Hallar $I_{\text{ind}}(t)$.

* Velocidad instantánea: $v(t) = a\,t = 6t\ \text{m/s}$.

* Fem inducida en la barra ($\vec{v}\perp\vec{B}$):

  $$
  |\mathcal{E}(t)| = \int_{r_1}^{r_2} v(t)\frac{\mu_0 I}{2\pi r}\,dr = \frac{\mu_0 I a t}{2\pi}\ln\!\left(\frac{r_2}{r_1}\right) = (2\times 10^{-7})(3)(6t)\ln(4) = 4.991\times 10^{-6}\,t\ \text{V}
  $$

* Intensidad inducida:

  $$
  I_{\text{ind}}(t) = \frac{|\mathcal{E}(t)|}{R} = \frac{4.991\times 10^{-6}\,t}{3\times 10^{-6}} = \mathbf{1.664\,t\ \text{A}}
  $$

**Caso B (Alambre giratorio en $\vec{B}$ uniforme — *Junio 2025, P3* — Estilo Miniproblema):**

> Alambre de longitud $L = 15\ \text{cm}$ gira a $\omega = 12\ \text{rad/s}$ en $\vec{B} = 2\ \text{T}$ paralelo al eje de giro. Calcular la fem inducida.

$$
\mathcal{E} = \int_0^L \omega r B\,dr = \frac{1}{2}B \omega L^2 = \frac{1}{2}(2)(12)(0.15)^2 = \mathbf{0.27\ \text{V}}
$$

***

## Bloque II: Circuitos (Cap. 4 – Cap. 6)

### Problema 6 — Transitorio RL con doble interruptor (*Junio 2026, P4*)

> **Enunciado:** Régimen permanente con $S_2$ cerrado y $S_1$ abierto. En $t=0$ se cierra $S_1$ y se abre $S_2$. Calcular $i_L$ a los $t = 2\ \text{ms}$. Datos: $R_1 = 9\,\Omega$, $R_2 = 2\,\Omega$, $L = 10\ \text{mH}$, $V_1 = 30\ \text{V}$, $V_2 = 20\ \text{V}$.

**Resolución:**

1. **Estado inicial ($t = 0^-$):** con $S_2$ cerrado, $S_1$ abierto y la bobina en permanente (cortocircuito), la malla derecha ($V_2, R_2, L$) da una corriente hacia abajo por $L$:

   $$
   i_L(0^-) = \frac{V_2}{R_2} = \frac{20}{2} = 10\ \text{A} \implies i_L(0^+) = \mathbf{10\ \text{A}}
   $$

2. **Para $t \ge 0$:** al abrirse $S_2$ y cerrarse $S_1$, queda una única malla izquierda ($V_1, R_1, L$):

   $$
   i_L(\infty) = \frac{V_1}{R_1} = \frac{30}{9} = 3.333\ \text{A}, \qquad \tau = \frac{L}{R_1} = \frac{10\times 10^{-3}}{9} = 1.111\ \text{ms}
   $$

3. **Evaluación en $t = 2\ \text{ms}$:**

   $$
   i_L(t) = 3.333 + (10 - 3.333)e^{-t/\tau} \implies i_L(2\ \text{ms}) = 3.333 + 6.667\,e^{-1.8} = \mathbf{4.435\ \text{A}}
   $$

***

### Problema 7 — Transitorio RL con tiempo hasta el 90% del equilibrio (*Junio 2026-2, P4*)

> **Enunciado:** $S_1$ estuvo abierto mucho tiempo; en $t=0$ se cierra $S_1$. ¿Cuánto tarda $i_L$ en llegar al $90\%$ de su valor de equilibrio? Datos: $V_1 = 25\ \text{V}$, $V_2 = 20\ \text{V}$, $R_1 = 2\,\Omega$, $R_2 = 3\,\Omega$, $R_3 = 2\,\Omega$, $L = 6\ \text{mH}$.

**Resolución:**

1. **Inicial ($t=0^-$):** $S_1$ abierto $\implies$ solo actúa la malla derecha ($V_2, R_2, L, R_3$):

   $$
   i_L(0^+) = i_L(0^-) = \frac{V_2}{R_2 + R_3} = \frac{20}{3 + 2} = \mathbf{4\ \text{A}}
   $$

2. **Thévenin visto desde $L$ para $t \ge 0$ ($S_1$ cerrado):**
   * Por Millman en el nudo superior sobre la rama de $L$:

     $$
     V_{Th} = \frac{25/2 + 20/3}{1/2 + 1/3} = \frac{12.5 + 6.667}{0.8333} = 23\ \text{V}
     $$

   * Resistencia equivalente vista por $L$:

     $$
     R_{Th} = (R_1 \parallel R_2) + R_3 = \frac{2\cdot 3}{2+3} + 2 = 1.2 + 2 = 3.2\,\Omega
     $$

   * Régimen permanente y $\tau$:

     $$
     i_L(\infty) = \frac{V_{Th}}{R_{Th}} = \frac{23}{3.2} = \mathbf{7.1875\ \text{A}}, \qquad \tau = \frac{L}{R_{Th}} = \frac{6\times 10^{-3}}{3.2} = 1.875\ \text{ms}
     $$

3. **Tiempo hasta $i_L(t) = 0.90\,i_L(\infty)$** *(con $t$ en $\text{ms}$)*:

   $$
   7.1875 + (4 - 7.1875)e^{-t/1.875} = 0.90\cdot 7.1875 \implies -3.1875\,e^{-t/1.875} = -0.71875
   $$

   $$
   t = -1.875\ln\!\left(\frac{0.71875}{3.1875}\right) = \mathbf{2.793\ \text{ms}}
   $$

   *(Nota: observa que NO vale $\tau\ln 10$ porque $i_L(0) = 4\ \text{A} \neq 0$).*

***

### Problema 8 — Alterna: Potencia activa y factor de potencia (*Junio 2024, P5*)

> **Enunciado:** Hallar el factor de potencia del circuito con 4 ramas en paralelo: rama 1 ($L_1 = 0.1\ \text{H}$), rama 2 ($R_1 = 5\,\Omega$ en serie con $L_2 = \sqrt{3}/10\ \text{H}$), rama 3 ($R_2 = 15\,\Omega$), rama 4 ($C = 2\ \text{mF}$). Generador $\xi_1 = 150\sin(50t)\ \text{V}$. *(Añadimos también el cálculo de $P$ como práctica completa).*

**Resolución:**

1. **Pulsación e impedancias** ($\omega = 50\ \text{rad/s}$):
   * $Z_1 = j\omega L_1 = j(50)(0.1) = 5j\,\Omega$
   * $Z_2 = R_1 + j\omega L_2 = 5 + j(50)\dfrac{\sqrt{3}}{10} = 5 + 5\sqrt{3}j\,\Omega \quad (|Z_2|^2 = 25 + 75 = 100)$
   * $Z_3 = 15\,\Omega$
   * $Z_4 = \dfrac{1}{j\omega C} = \dfrac{-j}{50\cdot 2\times 10^{-3}} = -10j\,\Omega$

2. **Admitancia total (en paralelo se suman directamente):**

   $$
   Y_{\text{tot}} = \frac{1}{5j} + \frac{5 - 5\sqrt{3}j}{100} + \frac{1}{15} + \frac{1}{-10j} = -0.2j + 0.05 - 0.0866j + 0.0667 + 0.1j
   $$

   $$
   Y_{\text{tot}} = 0.1167 - 0.1866j\ \text{S} \implies |Y_{\text{tot}}| = \sqrt{0.1167^2 + 0.1866^2} = 0.2201\ \text{S}
   $$

3. **Factor de potencia:**

   $$
   \cos\varphi = \frac{G_{\text{tot}}}{|Y_{\text{tot}}|} = \frac{0.1167}{0.2201} = \mathbf{0.530} \quad (\text{inductivo, porque } B < 0)
   $$

4. **Potencia activa (¡cuidado, $\xi_1$ da valor PICO $V_m = 150\ \text{V}$!):**

   $$
   V_{\text{ef}} = \frac{150}{\sqrt{2}}\ \text{V} \implies P = V_{\text{ef}}^2\,G_{\text{tot}} = \frac{150^2}{2}(0.11667) = \mathbf{1312.5\ \text{W}}
   $$

***

## Bloque III: Electrónica y Familias Lógicas (Cap. 7 – Cap. 8)

### Problema 9 — Análisis de BJT comprobando saturación (*Junio 2026, P6*)

> **Enunciado:** Calcular $V_{CE}$ y la potencia disipada en $R_e$. Datos: $R_b = 2000\,\Omega$, $R_e = 100\,\Omega$, $R_c = 200\,\Omega$, $V_b = 10\ \text{V}$, $V_c = 25\ \text{V}$, $V_{CE,\text{sat}} = 0\ \text{V}$, $V_{BE} = 0.7\ \text{V}$, $\beta = 100$.

**Resolución:**

1. **Suponemos región activa directa:** $I_C = \beta I_B$, $I_E = (\beta+1)I_B = 101 I_B$:

   $$
   V_b - I_B R_b - V_{BE} - I_E R_e = 0 \implies I_B = \frac{10 - 0.7}{2000 + 101\cdot 100} = \frac{9.3}{12100} = 7.686\times 10^{-4}\ \text{A}\ (0.769\ \text{mA})
   $$

   $$
   I_C = 100\,I_B = 76.86\ \text{mA}, \qquad I_E = 101\,I_B = 77.63\ \text{mA}
   $$

2. **Comprobación de $V_{CE}$:**

   $$
   V_{CE} = V_c - I_C R_c - I_E R_e = 25 - (0.07686)(200) - (0.07763)(100) = 25 - 15.372 - 7.763 = \mathbf{1.865\ \text{V}}
   $$

   Como $V_{CE} = 1.865\ \text{V} > V_{CE,\text{sat}} = 0\ \text{V}$, se **confirma que está en región activa**.

3. **Potencia disipada en $R_e$:**

   $$
   P_{R_e} = I_E^2 R_e = (0.07763)^2 \cdot 100 = \mathbf{0.603\ \text{W}}
   $$

***

### Problema 10 — Red de diodos con modelo lineal por tramos (*Septiembre 2022, P6*)

> **Enunciado:** Calcular la tensión $V_P$ respecto a tierra. Datos: $R_1 = R_2 = 300\,\Omega$, $V_1 = V_2 = 5\ \text{V}$, $V = 10\ \text{V}$, $R = 3000\,\Omega$, diodos idénticos con $V_\gamma = 0.6\ \text{V}$ y $r_d = 30\,\Omega$ (cátodos hacia $R_1/R_2$, ánodos unidos en $P$).

**Resolución:**

1. **Hipótesis:** Dado que $V = 10\ \text{V} > V_1 + V_\gamma = 5.6\ \text{V}$, suponemos **$D_1$ y $D_2$ en conducción (ON)**.

2. Sustituimos cada diodo por su modelo $(V_\gamma = 0.6\ \text{V}$ en serie con $r_d = 30\,\Omega)$. Así, cada una de las dos ramas izquierdas tiene resistencia total $R_i + r_d = 300 + 30 = 330\,\Omega$ y tensión equivalente hacia $P$ de $V_i + V_\gamma = 5.6\ \text{V}$.

3. **Aplicamos Millman en el nudo $P$:**

   $$
   V_P = \frac{\dfrac{10}{3000} + \dfrac{5.6}{330} + \dfrac{5.6}{330}}{\dfrac{1}{3000} + \dfrac{1}{330} + \dfrac{1}{330}} = \frac{0.003333 + 0.033939}{0.006394} = \mathbf{5.829\ \text{V}}
   $$

4. **Comprobación de hipótesis:** $I_{D_1} = I_{D_2} = \dfrac{5.829 - 5.6}{330} = +0.695\ \text{mA} > 0 \implies$ hipótesis confirmada.

***

### Problema 11 — Puerta lógica NAND TTL triestado UNED (*Junio 2022 / Septiembre 2023 / Junio 2024 / Septiembre 2024*)

> **Enunciado típico:** Analizar cómo funciona cada dispositivo y la salida $V_O$ en el circuito TTL triestado con $A = 0$, $B = 0$, $I = 0$ (*Sep 2024*) y con $A = 1$, $B = 1$, $I = 0$ (*Sep 2023*). (`"1" = 5 V`, `"0" = 0.2 V`, $V_{CC}=5\ \text{V}$, $V_\gamma = 0.7\ \text{V}$, $V_{BE,\text{sat}}=0.8\ \text{V}$, $V_{CE,\text{sat}}=0.2\ \text{V}$).

**Resolución:**

* En ambos casos $I = 0.2\ \text{V} < 0.7\ \text{V} \implies$ el transistor de inhibición **$T$ está en corte**. Al estar cortado, la resistencia $R_5$ conectada a $V_{CC}$ lleva el colector de $T$ (unido al 3.er emisor de $T_A$ y al **cátodo de $D_1$**) a $+5\ \text{V}$, por lo que ese emisor queda en inversa y **$D_1$ permanece en corte** en ambos casos (la puerta funciona como una NAND estándar $\overline{A\cdot B}$). *(Nota: si $I = 5\ \text{V}$, $T$ satura a $0.2\ \text{V}$, fuerza la saturación de $T_A$ cortando $T_B, T_D$, y polariza $D_1$ en directa dejando $V_{B(T_C)} \approx 0.9\ \text{V}$, cortando también $T_C$ y $D_0$: salida en **alta impedancia Z**).*
* **Caso 1: $A = 0$ ($0.2\ \text{V}$), $B = 0$ ($0.2\ \text{V}$):**
  1. Los emisores $A$ y $B$ de $T_A$ están a $0.2\ \text{V}$ $\implies$ sus uniones base–emisor conducen en directa: $V_{B(T_A)} = 0.2 + 0.8 = 1.0\ \text{V}$ (con $V_{BE,\text{sat}} = 0.8\ \text{V}$; o $0.9\ \text{V}$ si se toma $0.7\ \text{V}$).
  2. Como $1.0\ \text{V}$ es insuficiente para polarizar en directa la unión BC de $T_A$ + las dos uniones $BE$ de $T_B$ y $T_D$ (se necesitarían $0.7 + 0.8 + 0.8 = 2.3\ \text{V}$), **$T_A$ satura** tirando de la base de $T_B$ a $0.2 + 0.2 = 0.4\ \text{V}$.
  3. Por tanto, **$T_B$ y $T_D$ están en corte** (no circula corriente por $R_3$).
  4. Con $T_B$ y $D_1$ cortados, $R_2$ inyecta corriente a la base de **$T_C$** (activa/conducción) y polariza en directa a **$D_0$**, llevando la salida a nivel alto: **$V_O \approx 5 - I_B R_2 - 0.7 - 0.7 \approx 3.4\text{--}3.6\ \text{V}$ (`"1"`)**.
* **Caso 2: $A = 1$ ($5\ \text{V}$), $B = 1$ ($5\ \text{V}$):**
  1. Todos los emisores de $T_A$ están a $5\ \text{V}$, por lo que las uniones BE de $T_A$ quedan **en inversa**, mientras que su unión BC queda **en directa** ($T_A$ en **región activa inversa**).
  2. Fluye corriente desde $V_{CC}$ a través de $R_1$ y la unión BC de $T_A$ hacia la base de $T_B$, elevando $V_{B(T_B)} = 1.6\ \text{V}$ y llevando a **$T_B$ y $T_D$ a saturación**.
  3. El colector de $T_B$ queda a $V_{C(T_B)} = V_{BE,\text{sat}}(T_D) + V_{CE,\text{sat}}(T_B) = 0.8 + 0.2 = 1.0\ \text{V}$ ($D_1$ sigue en corte con cátodo a $5\ \text{V}$). Como hace falta $0.7 + 0.7 + 0.2 = 1.6\ \text{V}$ para que conduzcan $T_C$ y $D_0$, **$T_C$ y $D_0$ quedan en corte**.
  4. La salida la fija $T_D$ saturado: **$V_O = V_{CE,\text{sat}}(T_D) = 0.2\ \text{V}$ (`"0"`)**.
