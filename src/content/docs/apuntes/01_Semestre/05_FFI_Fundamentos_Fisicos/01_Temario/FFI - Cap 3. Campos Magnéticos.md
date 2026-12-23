---
title: FFI - Cap 3. Campos Magnéticos
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap3
  - magnetismo
  - biot-savart
  - ampere
  - faraday
---

# ⚡ Cap 3. Campos Magnéticos

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 20 h. Cierra la **PEC 1** y corresponde siempre a la **Pregunta 3** de los exámenes (1.5–2 puntos).
**Patrones estrella observados en 2022–2026:**

1. **Biot-Savart en segmentos + arcos circulares** (*2026 Feb*, *2023 Feb*, *2022 Feb-2*) o **lámina infinita de anchura $2a$** integrando hilos (*2025 Feb-2* P3: $B = \frac{\mu_0 I}{2\pi a}\arctan(a/y)$).
2. **Ley de Ampère** con cilindros concéntricos huecos/macizos (*2025 Sep*) o **fuerza sobre espira** próxima a hilo infinito (*2026 Feb-2*).
3. **Ley de Faraday-Lenz:** barra móvil cerca de un hilo infinito (*2024 Feb-2*, *2023 Sep*, *2022 Feb*), varilla/disco giratorio en $\vec{B}$ uniforme (*2025 Feb*, *2024 Sep*), espira fija con $B(t)$ o girando en $B$ cte (*2023 Feb-2*, *2022 Sep*), o par de hilos con $dI/dt$ (*2024 Feb*).

:::

***

## 3.2 Fuerza ejercida por un campo magnético ($\vec{B}$, en tesla $[\text{T}]$)

1. **Sobre una carga puntual móvil (Fuerza de Lorentz):**

   $$
   \vec{F}_m = q\,(\vec{v} \times \vec{B}), \qquad \vec{F}_{\text{Lorentz}} = q\,(\vec{E} + \vec{v} \times \vec{B})
   $$

   * $\vec{F}_m \perp \vec{v} \implies$ **el campo magnético nunca realiza trabajo** sobre una carga ni cambia su rapidez ($|\vec{v}|=\text{cte}$).
   * Si $\vec{v} \perp \vec{B}$ uniforme: movimiento circular uniforme de radio $R_c = \dfrac{m v}{|q| B}$ y frecuencia ciclotrónica $\omega = \dfrac{|q| B}{m}$.

2. **Sobre un conductor con corriente $I$:**

   $$
   d\vec{F} = I\,(d\vec{l} \times \vec{B}), \qquad \text{si }\vec{B}\text{ y hilo recto son uniformes: }\vec{F} = I\,(\vec{L} \times \vec{B})
   $$

   * **Fuerza por unidad de longitud entre dos hilos paralelos** separados $d$:

     $$
     \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} \qquad (\text{atractiva si } I_1, I_2 \text{ mismo sentido; repulsiva si opuestos})
     $$

   * **Espira junto a hilo infinito** (*2026 Feb-2*): las fuerzas sobre los lados perpendiculares al hilo se anulan por simetría ($F_{\text{sup}} = -F_{\text{inf}}$), y queda la resta de fuerzas sobre los dos lados paralelos situados a distancias $r$ y $r+L_2$:

     $$
     F_{\text{neta}} = \frac{\mu_0 I_{\text{hilo}} I_{\text{esp}} L_1}{2\pi}\left(\frac{1}{r} - \frac{1}{r + L_2}\right)
     $$

3. **Par sobre espira en $\vec{B}$ uniforme:** $\vec{m} = N I \vec{S}$ (momento magnético), $\vec{\tau} = \vec{m} \times \vec{B}$, energía $U = -\vec{m} \cdot \vec{B}$.

***

## 3.4 Efecto Hall (muy preguntable como miniproblema)

Cuando una lámina conductora (espesor $t$, anchura $w$) por la que circula $I$ se coloca en $\vec{B}$ perpendicular, aparece un campo transversal $E_H$ tal que $q E_H = q v_d B$ y una **tensión Hall**:

$$
V_H = E_H w = v_d B w = \frac{I B}{n |q| t}, \qquad R_H = \frac{1}{n q}
$$

El signo de $V_H$ determina el signo de los portadores mayoritarios (electrones vs. huecos).

***

## 3.5–3.6 Biot y Savart: Campo creado por corrientes

* **Carga puntual en movimiento:** $\vec{B} = \dfrac{\mu_0}{4\pi} \dfrac{q\,(\vec{v} \times \hat{u}_r)}{r^2}$.
* **Ley de Biot y Savart** ($\mu_0 = 4\pi \times 10^{-7}\ \text{N/A}^2 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$):

  $$
  d\vec{B} = \frac{\mu_0 I}{4\pi} \frac{d\vec{l} \times \hat{u}_r}{r^2} = \frac{\mu_0 I}{4\pi} \frac{d\vec{l} \times \vec{r}}{r^3}
  $$

### Resultados clave de Biot-Savart (imprescindibles para tramos rectos y arcos)

| Elemento de corriente                                              | Módulo de $B$                                                                                                       | Notas de examen                                                                                                                                                                                                                                                                                                                                                                                                                |
| :----------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Segmento recto finito** a dist. perp. $a$                        | $B = \dfrac{\mu_0 I}{4\pi a}(\cos\alpha_1 - \cos\alpha_2)$ o $\dfrac{\mu_0 I}{4\pi a}(\sin\theta_1 + \sin\theta_2)$ | $\alpha_1, \alpha_2$ son los ángulos desde el sentido de $I$ hacia los vectores $\vec{r}_1, \vec{r}_2$ (desde cada extremo hasta $P$); $\theta_1, \theta_2$ se miden desde la perpendicular a $P$ (**si la proyección de $P$ cae fuera del segmento, el ángulo exterior entra restando**: $\sin\theta_2 - \sin\theta_1$, mientras $\cos\alpha_1 - \cos\alpha_2$ absorbe el signo solo). Si $P$ está en la prolongación, $B=0$. |
| **Hilo infinito recto**                                            | $B = \dfrac{\mu_0 I}{2\pi r}$                                                                                       | $\alpha_1=0, \alpha_2=\pi$ (o $\theta_1=\theta_2=\pi/2$)                                                                                                                                                                                                                                                                                                                                                                       |
| **Hilo semi-infinito** desde el extremo ($P$ en perp.)             | $B = \dfrac{\mu_0 I}{4\pi a}$                                                                                       | La mitad del infinito                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Lámina infinita de anchura $2a$** en plano $XZ$ ($P$ en eje $Y$) | $B = \dfrac{\mu_0 I}{2\pi a}\arctan\!\left(\dfrac{a}{y}\right)$                                                     | Integrando hilos $dI = \frac{I}{2a}dx$ (*2025 Feb-2* P3); resultante paralela a la lámina                                                                                                                                                                                                                                                                                                                                      |
| **Arco circular** de radio $R$ y ángulo $\theta$ (rad) en centro   | $B = \dfrac{\mu_0 I \theta}{4\pi R}$                                                                                | Para espira completa ($\theta=2\pi$): $B = \dfrac{\mu_0 I}{2R}$                                                                                                                                                                                                                                                                                                                                                                |
| **Espira circular en su eje** a dist. $z$                          | $B_z = \dfrac{\mu_0 I R^2}{2(R^2 + z^2)^{3/2}}$                                                                     | Regla de la mano derecha para sentido                                                                                                                                                                                                                                                                                                                                                                                          |

:::note[Estrategia en problemas de segmentos + arcos ( *2026 Feb*, *2023 Feb*, *2022 Feb-2*)

* **Primero:** Mira si hay tramos alineados con el punto $O$ o $P$ (como los tramos radiales $AB$ y $CD$ de *2026 Feb*): **su aporte es exactamente 0**.
* **Segundo:** Para cada arco ($BC$ de radio $2R$ y $DA$ de radio $R$), aplica $\dfrac{\mu_0 I \theta}{4\pi R_i}$ con $\theta$ en **radianes** (ej. $\theta=60^\circ = \pi/3\ \text{rad}$) y determina si entra o sale por la regla de la mano derecha (**restas** si tienen sentidos horarios/antihorarios opuestos).
* **Tercero:** En configuraciones de varios tramos rectos en ángulo recto (*2023 Feb*, *2022 Feb-2*), parametriza ángulos $\theta_1, \theta_2$ desde la perpendicular al punto $P$ y suma vectorialmente.

:::

***

## 3.7–3.9 Flujo magnético, Gauss y Ley de Ampère

* **Flujo magnético:** $\Phi_B = \iint_S \vec{B} \cdot d\vec{S}\ [\text{Wb} = \text{T}\cdot\text{m}^2]$.
* **Ley de Gauss para el magnetismo:** $\oint_S \vec{B}\cdot d\vec{S} = 0$ (no existen monopolos magnéticos).
* **Ley de Ampère:** La circulación de $\vec{B}$ a lo largo de una curva cerrada $C$ es proporcional a la corriente neta enlazada (con signo según regla de la mano derecha):

  $$
  \oint_C \vec{B} \cdot d\vec{l} = \mu_0 I_{\text{enc}}
  $$

### Campos clásicos por Ampère

* **Cilindro macizo de radio $R$ con $I$ uniforme** ($J = I/(\pi R^2)$):
  * Interior ($r < R$): $I_{\text{enc}} = I \dfrac{r^2}{R^2} \implies B(r) = \dfrac{\mu_0 I r}{2\pi R^2}$.
  * Exterior ($r \ge R$): $B(r) = \dfrac{\mu_0 I}{2\pi r}$.
* **Cilindro hueco** ($R_i < r < R_e$) con $I$ uniforme (*2025 Sep*):

  $$
  I_{\text{enc}}(r) = I \frac{r^2 - R_i^2}{R_e^2 - R_i^2} \implies B(r) = \frac{\mu_0}{2\pi r} I_{\text{enc}}(r)
  $$

  *(Si hay varios cilindros concéntricos con corrientes opuestas, suma con su signo todas las $I_{\text{enc}}$ interiores a la circunferencia amperiana de radio $r$: $I_{\text{enc}} = I_C - I_{B,\text{parcial}}$, etc.)*
* **Solenoide ideal** ($n = N/L$ espiras/m): $B_{\text{int}} = \mu_0 n I$, $B_{\text{ext}} \approx 0$.
* **Toroide** ($N$ espiras, radio $r$): $B(r) = \dfrac{\mu_0 N I}{2\pi r}$ (dentro del núcleo).

***

## 3.10 Inducción: Ley de Faraday y Ley de Lenz

$$
\mathcal{E} = -\frac{d\Phi_B}{dt} = -\frac{d}{dt}\iint_S \vec{B}\cdot d\vec{S}
$$

* **Ley de Lenz:** El sentido de la corriente inducida se opone a la variación de flujo magnético que la produce. Si la espira tiene resistencia $R$, $I_{\text{ind}} = \dfrac{|\mathcal{E}|}{R}$.

### Los 4 casos estrella de Faraday en los exámenes UNED

1. **Espira fija en $\vec{B}(t)$ variable** (*2023 Feb-2*, *2024 Feb*):
   * Si $\vec{B}(t)$ uniforme ocupa un círculo de radio $R$ y la espira concéntrica tiene radio $r$: ¡el área efectiva con campo es $\min(\pi r^2, \pi R^2)$! *(Trampa de 2023 Feb-2: si $r=12\ \text{cm} > R=10\ \text{cm}$, solo integras sobre el área del campo $\pi R^2$, NO $\pi r^2$)*.
   * Si el campo lo crean hilos con $I(t)$ (*2024 Feb*): para una espira de anchura $L$ con lados a distancias $a$ y $b$ de los hilos, $\Phi_B = \int B_{\text{total}}(x) h\,dx \implies \mathcal{E} = -\dfrac{d\Phi_B}{dt} \propto \dfrac{dI}{dt}$, integrando $\frac{1}{x}$ entre $[a, a+L]$ y $[b, b+L]$ para dar logaritmos $\ln\left(\frac{a+L}{a}\right)$ y $\ln\left(\frac{b+L}{b}\right)$.
2. **Espira girando en $\vec{B}$ uniforme** (*2022 Sep*):
   $\Phi_B(t) = N B A \cos(\omega t) \implies \mathcal{E}(t) = N B A \omega \sin(\omega t) \implies \boxed{\mathcal{E}_{\max} = N B A \omega}$.
3. **Barra recta deslizándose sobre raíles en campo de un hilo infinito** (*2024 Feb-2*, *2023 Sep*, *2022 Feb*):
   * **Método 1 (Fuerza electromotriz de movimiento):** $\mathcal{E} = \int_{r_1}^{r_2} (\vec{v} \times \vec{B}) \cdot d\vec{l}$.
     Como $v(t)$ es uniforme en toda la barra y $B(r) = \dfrac{\mu_0 I}{2\pi r}$ perpendicular:

     $$
     |\mathcal{E}(t)| = \int_{r_1}^{r_2} v(t)\frac{\mu_0 I}{2\pi r}\,dr = \frac{\mu_0 I v(t)}{2\pi}\ln\!\left(\frac{r_2}{r_1}\right)
     $$

     *(Si parte del reposo con aceleración $a$, simplemente $v(t) = a\,t$; y $I_{\text{ind}}(t) = |\mathcal{E}(t)|/R$).*
   * **Método 2 (Flujo):** $\Phi(t) = x(t)\int_{r_1}^{r_2} B(r)\,dr \implies |\mathcal{E}| = \dfrac{dx}{dt}\int_{r_1}^{r_2} B(r)\,dr$. Idéntico resultado.
4. **Varilla o disco metálico girando con $\omega$ en $\vec{B}$ uniforme paralelo al eje** (*2025 Feb*, *2024 Sep*):
   * Un elemento $dr$ a distancia $r$ del eje tiene velocidad tangencial $v(r) = \omega r$ perpendicular a $\vec{B}$:

     $$
     d\mathcal{E} = v(r)\,B\,dr = \omega B r\,dr \implies \boxed{\Delta V = |\mathcal{E}| = \int_0^R \omega B r\,dr = \frac{1}{2} B \omega R^2}
     $$

     *(Si te dan rpm: $\omega = \dfrac{2\pi \cdot \text{rpm}}{60}\ [\text{rad/s}]$).*

***

## 3.11–3.12 Inductancia y Energía Magnética

* **Autoinducción ($L$):** $\Phi_B = L I$ (para $N$ espiras, $N\Phi = L I$), unidad el henrio ($1\ \text{H} = 1\ \text{Wb/A}$).

  $$
  \mathcal{E}_L = -L\frac{dI}{dt}
  $$

  * **Solenoide largo** ($n = N/\ell$, sección $A$, longitud $\ell$): $L = \mu_0 n^2 A \ell = \dfrac{\mu_0 N^2 A}{\ell}$.
  * **Cable coaxial** (radios $R_1 < R_2$, long. $\ell$): $L = \dfrac{\mu_0 \ell}{2\pi}\ln\!\left(\dfrac{R_2}{R_1}\right)$.
* **Inductancia mutua ($M$):** $\Phi_{21} = M I_1$ y $\mathcal{E}_2 = -M\dfrac{dI_1}{dt}$ (con $M_{12} = M_{21} = M$).
* **Energía magnética y densidad de energía:**

  $$
  U_B = \frac{1}{2} L I^2, \qquad u_B = \frac{B^2}{2\mu_0} \quad [\text{J/m}^3]
  $$
