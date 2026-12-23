---
title: FFI - Cap 2. Potencial Eléctrico
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap2
  - potencial
  - condensadores
  - dielectricos
---

# ⚡ Cap 2. Potencial Eléctrico

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 20 h. Entra en **PEC 1** y cae sistemáticamente en el examen (antigua Pregunta 2, o Pregunta 1–3).
**Temas estrella en UNED:** Cálculo de $V(r)$ en todo el espacio integrando $-\int \vec{E}\cdot d\vec{l}$ (hilos con referencia finita, esferas con cortezas —como *2026 Feb-2* P2—, planos con placa metálica cuyo espesor metálico $E=0$ se descuenta de $\Delta V$ —como *2022 Feb* P2—), esferas conductoras conectadas a baterías o puestas en contacto, superficies equipotenciales ($V=0$), y **condensadores con varios dieléctricos** en serie/paralelo.
:::

***

## 2.1 Potencial eléctrico ($V$) y relación con $\vec{E}$

El campo electrostático es conservativo ($\oint \vec{E}\cdot d\vec{l} = 0$). La diferencia de potencial entre $A$ y $B$ es el trabajo por unidad de carga para ir de $A$ a $B$ en contra del campo:

$$
\Delta V = V_B - V_A = -\int_A^B \vec{E} \cdot d\vec{l} \qquad [1\ \text{V} = 1\ \text{J/C}]
$$

* **Campo a partir del potencial:** $\vec{E} = -\vec{\nabla} V = -\left(\dfrac{\partial V}{\partial x}\hat{u}_x + \dfrac{\partial V}{\partial y}\hat{u}_y + \dfrac{\partial V}{\partial z}\hat{u}_z\right)$.
* **En dirección del campo $\vec{E}$, el potencial siempre disminuye.**

### Potencial de distribuciones habituales

1. **Sistema de cargas puntuales** (con $V(\infty) = 0$):

   $$
   V(\vec{r}) = \sum_{i} \frac{K q_i}{|\vec{r} - \vec{r}_i|}
   $$

2. **Distribución continua (finita):** $V(\vec{r}) = \int \dfrac{K\,dq}{|\vec{r} - \vec{r}'|}$.
   * Ejemplo real (*2022 Feb-2*): arco de circunferencia de radio $R=4\ \text{m}$ entre $\theta=0$ y $3\pi/2$ en el plano $XY$, evaluado en $P=(0,0,z)$: todos los puntos del arco están a la misma distancia $d = \sqrt{R^2 + z^2}$ de $P$, luego:

     $$
     V(0,0,z) = \frac{K Q_{\text{arco}}}{\sqrt{R^2 + z^2}}, \qquad Q_{\text{arco}} = \lambda \cdot \left(\frac{3\pi}{2} R\right)
     $$

3. **Distribuciones infinitas (hilo o plano):** No se puede tomar $V(\infty) = 0$; siempre se fija un punto de referencia $r_0$ donde $V(r_0) = V_0$:
   * **Hilo infinito ($\lambda$)** (*2024 Sep*, *2026 Feb*): como $E(r) = \dfrac{\lambda}{2\pi\varepsilon_0 r}$,

     $$
     V(r) - V(r_0) = -\int_{r_0}^r \frac{\lambda}{2\pi\varepsilon_0 r'}\,dr' = \frac{\lambda}{2\pi\varepsilon_0}\ln\!\left(\frac{r_0}{r}\right)
     $$

     *(Ojo: $r$ es la distancia perpendicular al hilo. Si el hilo está en el eje $X$, $r = \sqrt{y^2 + z^2}$).*
   * **Plano infinito ($\sigma$):** $\Delta V = -\dfrac{\sigma}{2\varepsilon_0}\,\Delta |z|$ (para $z > 0$, $\Delta V = -\frac{\sigma}{2\varepsilon_0}\,\Delta z$; función lineal de la distancia al plano). *(Si se interpone una placa metálica paralela de espesor $e$, como en *2022 Feb* P2, dentro del metal $E=0$ y $\Delta V_{\text{metal}}=0$, por lo que ese espesor $e$ se **descuenta** del recorrido total al calcular $\Delta V$).*

### Cálculo de $V(r)$ por regiones (esferas y cilindros concéntricos)

En problemas como *2026 Feb-2*, *2026 Feb* o *2025 Sep*:

1. Halla primero $\vec{E}(r)$ en todas las regiones usando Gauss.
2. Empieza **desde la región exterior** (si la carga es finita, $V(\infty)=0$; si hay tierra, $V_{\text{tierra}}=0$) e integra hacia adentro garantizando la **continuidad de $V(r)$ en cada frontera**:

   $$
   V(r) = V(R_{\text{frontera}}) - \int_{R_{\text{frontera}}}^r E(r')\,dr'
   $$

   * Recuerda: dentro de un **conductor en equilibrio**, $E=0 \implies V(r) = \text{cte}$ igual al valor en su superficie.
   * Dentro de una esfera **maciza aislante** de carga uniforme $Q$ y radio $a$ *(si está aislada en el vacío)*:

     $$
     E(r<a) = \frac{K Q}{a^3}r \implies V(r<a) = \frac{K Q}{2a}\left(3 - \frac{r^2}{a^2}\right)
     $$

     * **Esfera aislante de radio $a$ recubierta de corteza conductora de espesor $a$** ($R_i = a$, $R_e = 2a$, *2026 Feb-2* P2): en la corteza $V(a\le r\le 2a) = V(2a) = \dfrac{KQ}{2a}$, y al integrar hacia el interior se obtiene:

       $$
       V(r < a) = \frac{K Q}{2a}\left(2 - \frac{r^2}{a^2}\right) \qquad \text{(¡ojo: }2 - r^2/a^2\text{, frente a }3 - r^2/a^2\text{ en la esfera aislada!)}
       $$

***

## 2.2 Superficies equipotenciales

* Son superficies donde $V(x,y,z) = \text{cte}$.
* **Propiedades:**
  1. El trabajo para mover una carga sobre una equipotencial es $W = q\Delta V = 0$.
  2. Las líneas de campo $\vec{E}$ son **siempre perpendiculares** a las superficies equipotenciales.
* **Superficie equipotencial $V = 0$ de dos cargas opuestas** (*2024 Feb*, *2023 Feb*):

  $$
  \frac{K q_1}{r_1} + \frac{K q_2}{r_2} = 0 \implies \frac{r_1}{r_2} = \left|\frac{q_1}{q_2}\right| \implies r_1^2 = k^2 r_2^2
  $$

  Al desarrollar $(x-x_1)^2 + y^2 + z^2 = k^2[(x-x_2)^2 + y^2 + z^2]$ y completar cuadrados se obtiene la ecuación de una **esfera** cuando $|q_1| \neq |q_2|$ (o circunferencia en 2D: $(x - x_c)^2 + y^2 + z^2 = R_c^2$; si $|q_1| = |q_2|$, es el plano mediatriz).

***

## 2.3 Energía potencial electrostática y trabajo

* **Energía de un sistema de cargas:** $U = \dfrac{1}{2}\sum_{i \neq j} \dfrac{K q_i q_j}{r_{ij}} = \dfrac{1}{2}\sum_i q_i V_i$.
* **Trabajo eléctrico vs. agente externo:**
  * Trabajo que realiza el **campo** al llevar $q$ de $A$ a $B$: $W_{\text{campo}} = q(V_A - V_B) = -\Delta U$.
  * Trabajo realizado por un **agente externo** (cuasiestático): $W_{\text{ext}} = q(V_B - V_A) = \Delta U$.
* **Esferas conductoras conectadas (entre sí o a baterías):**
  * **En contacto / unidas por un hilo** (*2023 Sep*): alcanzan el **mismo potencial** ($V_1 = V_2$) y conservan la carga total ($Q_1 + Q_2 = Q_{\text{tot}}$). Si están lejos:

    $$
    \frac{K Q_1}{R_1} = \frac{K Q_2}{R_2} \implies Q_1 = Q_{\text{tot}}\frac{R_1}{R_1+R_2}, \quad Q_2 = Q_{\text{tot}}\frac{R_2}{R_1+R_2}, \quad \sigma_i = \frac{Q_i}{4\pi R_i^2} \propto \frac{1}{R_i}
    $$

    *(¡La esfera más pequeña tiene mayor densidad superficial $\sigma$!)*
  * **Esferas concéntricas conectadas a baterías $V_1, V_2$** (*2024 Feb-2*):
    El potencial de cada esfera conductora concéntrica es la **superposición** de los potenciales que crean $Q_1$ y $Q_2$:

    $$
    V(R_1) = \frac{K Q_1}{R_1} + \frac{K Q_2}{R_2} = V_1, \qquad V(R_2) = \frac{K Q_1}{R_2} + \frac{K Q_2}{R_2} = V_2
    $$

    Sistema lineal $2\times 2$ inmediato: restando ambas ecuaciones, $Q_1\left(\frac{1}{R_1}-\frac{1}{R_2}\right) = \frac{V_1 - V_2}{K}$.

***

## 2.4–2.6 Capacidad y condensadores

La **capacidad** de un conductor o condensador es $C = \dfrac{Q}{\Delta V}\ [\text{F} = \text{C/V}]$ (depende solo de la geometría y del medio dieléctrico).

| Geometría (en vacío $\varepsilon_0$)                       | Fórmula de capacidad $C_0$                           | Campo interior                                     |
| :--------------------------------------------------------- | :--------------------------------------------------- | :------------------------------------------------- |
| **Esfera conductora aislada** ($R$)                        | $C_0 = 4\pi\varepsilon_0 R = \dfrac{R}{K}$           | $E = KQ/r^2$ ($r>R$)                               |
| **Placas plano-paralelas** (área $A$, dist. $d$)           | $C_0 = \dfrac{\varepsilon_0 A}{d}$                   | $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{V}{d}$ |
| **Condensador cilíndrico** (long. $L$, radios $R_1 < R_2$) | $C_0 = \dfrac{2\pi\varepsilon_0 L}{\ln(R_2/R_1)}$    | $E(r) = \dfrac{\lambda}{2\pi\varepsilon_0 r}$      |
| **Condensador esférico** (radios $R_1 < R_2$)              | $C_0 = \dfrac{4\pi\varepsilon_0 R_1 R_2}{R_2 - R_1}$ | $E(r) = \dfrac{K Q}{r^2}$                          |

### Energía almacenada y densidad de energía

$$
U = \frac{1}{2} Q V = \frac{1}{2} C V^2 = \frac{Q^2}{2C}, \qquad u_e = \frac{dU}{dV_{\text{vol}}} = \frac{1}{2}\varepsilon E^2 \quad [\text{J/m}^3]
$$

***

## 2.7 Asociación de condensadores

| Conexión        | Regla física                                                                     | Capacidad equivalente $C_{\text{eq}}$                                                 |
| :-------------- | :------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| **En paralelo** | Misma tensión ($V_1 = V_2 = V$), cargas se suman ($Q_{\text{tot}} = Q_1 + Q_2$)  | $C_{\text{eq}} = C_1 + C_2 + \dots + C_n$                                             |
| **En serie**    | Misma carga ($Q_1 = Q_2 = Q$), tensiones se suman ($V_{\text{tot}} = V_1 + V_2$) | $\dfrac{1}{C_{\text{eq}}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \dots + \dfrac{1}{C_n}$ |

:::note[Puente de condensadores ( *2025 Sep* — Pregunta 3)]
En una red con dos ramas en paralelo $(C_1\text{--}C_2)$ y $(C_3\text{--}C_4)$ alimentadas por $V_0$:

* Calcula primero la capacidad de cada rama en serie y la carga en cada rama ($Q_{12} = C_{12} V_0$, $Q_{34} = C_{34} V_0$).
* Como $C_1$ y $C_2$ están en serie, $Q_1 = Q_2 = Q_{12}$, y $V_A - V_{\text{tierra}} = \dfrac{Q_{12}}{C_2}$. Análogamente $V_B - V_{\text{tierra}} = \dfrac{Q_{34}}{C_4}$.
* La diferencia de potencial entre $A$ y $B$ es $V_{AB} = V_A - V_B$.

:::

***

## 2.8 Dieléctricos

Un dieléctrico de permitividad $\varepsilon = \kappa \varepsilon_0$ (donde $\kappa = \varepsilon_r > 1$ es la constante dieléctrica relativa) se polariza frente a un campo externo, reduciendo el campo interno un factor $\kappa$:

* **Vector desplazamiento eléctrico** $\vec{D}$ y relación constitutiva:

  $$
  \vec{D} = \varepsilon \vec{E} = \varepsilon_0 \vec{E} + \vec{P}
  $$

* **Ley de Gauss en medios dieléctricos:** El flujo de $\vec{D}$ depende únicamente de las **cargas libres** (las de las placas o conductores):

  $$
  \oint_S \vec{D} \cdot d\vec{S} = Q_{\text{libre, enc}}
  $$

  *(En simetrías altas, calculas primero $D$ como si fuera el vacío sin $\varepsilon_0$, y luego $E = D/\varepsilon$).*

* **Carga de polarización ligada:** $\lvert\sigma_p\rvert = \lvert\sigma_{\text{libre}}\rvert\left(1 - \dfrac{1}{\kappa}\right)$ (de signo opuesto a la carga libre contigua).

* **Efecto en un condensador relleno totalmente:** $C = \kappa C_0$.
  * **Con batería conectada ($V = \text{cte}$):** $Q = \kappa Q_0$, $E = E_0$, $U = \kappa U_0$ (aumenta la energía).
  * **Desconectado ($Q = \text{cte}$):** $V = V_0/\kappa$, $E = E_0/\kappa$, $U = U_0/\kappa$ (disminuye la energía).

### Condensadores con varios dieléctricos (*2023 Feb-2* — Pregunta 2)

Para saber si se asocian en **serie** o en **paralelo**:

1. **Corte perpendicular a las placas (paralelo al campo)** (el dieléctrico llena parte de la altura $e$ y el otro $L-e$ entre las mismas placas metálicas, como en *2023 Feb-2*):
   * Ambos comparten la **misma diferencia de potencial $V$** $\implies$ **Paralelo:** $C = C_1 + C_2$.
   * Si el lado total es $L$ y el espesor de $\varepsilon_1$ es $e$:

     $$
     C_1 = \frac{\varepsilon_1 (e \cdot L)}{d}, \qquad C_2 = \frac{\varepsilon_2 ((L-e)\cdot L)}{d} \implies \frac{C}{C_0} = \kappa_1 \frac{e}{L} + \kappa_2 \frac{L-e}{L}
     $$

2. **Corte paralelo a las placas** (capas apiladas de espesores $d_1$ y $d_2$ con $d_1 + d_2 = d$):
   * Las líneas de campo atraviesan ambas capas sucesivamente (misma densidad $\sigma$ / carga $Q$) $\implies$ **Serie:** $\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$.

3. **Configuración mixta:** Si el corte combina trozos horizontales y verticales, aplica la regla de que las placas metálicas son equipotenciales para decidir si dividir en columnas en paralelo o capas en serie.
