---
title: FFI - Cap 1. Campos Electrostáticos
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap1
  - electrostatica
  - gauss
---

# ⚡ Cap 1. Campos Electrostáticos

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 20 h de estudio. Entra en la **PEC 1** y **siempre cae** en el examen (tradicionalmente como Pregunta 1, y ahora es candidato fijo tanto a **miniproblemas exactos** de flujo/campo como a **problema práctico extenso** de Ley de Gauss con simetrías y conductores).
**Constantes en examen:** $K = \dfrac{1}{4\pi\varepsilon_0} = 9\times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $\varepsilon_0 = 8.85\times 10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2)$, $q_e = -e = -1.602\times 10^{-19}\ \text{C}$, $m_e = 9.11\times 10^{-31}\ \text{kg}$.
:::

***

## 1.1 Carga eléctrica y distribuciones continuas

* **Cuantización y conservación:** Toda carga libre es múltiplo entero de $e = 1.602\times 10^{-19}\ \text{C}$. En un sistema aislado, $\sum q_i = \text{cte}$.
* **Densidades de carga** (para pasar de cargas puntuales a integrales):

| Tipo de distribución                      |  Símbolo  | Elemento diferencial $dq$ | Carga total $Q$          | Unidades SI    |
| :---------------------------------------- | :-------: | :------------------------ | :----------------------- | :------------- |
| **Lineal** (hilo, arco)                   | $\lambda$ | $dq = \lambda\,dl$        | $Q = \int_L \lambda\,dl$ | $\text{C/m}$   |
| **Superficial** (plano, corteza)          |  $\sigma$ | $dq = \sigma\,dS$         | $Q = \iint_S \sigma\,dS$ | $\text{C/m}^2$ |
| **Volumétrica** (esfera, cilindro macizo) |   $\rho$  | $dq = \rho\,dV$           | $Q = \iiint_V \rho\,dV$  | $\text{C/m}^3$ |

:::note[Elementos diferenciales clave para densidades no uniformes (muy típico en UNED)]


* **Simetría esférica** (si $\rho = \rho(r)$): capas esféricas de espesor $dr \implies dV = 4\pi r^2\,dr$.
  * Ejemplo real (*2025 Feb*): $\rho(r) = 4/r^2 \implies Q(r) = \int_{R_1}^r \frac{4}{r'^2}\,4\pi r'^2\,dr' = 16\pi(r - R_1)$.
* **Simetría cilíndrica** (si $\rho = \rho(r)$ en longitud $L$): cortezas cilíndricas $\implies dV = 2\pi r L\,dr$.
  * Ejemplo real (*2022 Feb*): $\rho(r) = 6r \implies Q_{\text{enc}} = \int_{R_1}^r 6r'\,(2\pi r' L)\,dr' = 4\pi L (r^3 - R_1^3)$ *(en 2023 Feb es $\rho(r) = 5r^2$)*.

:::

***

## 1.2 Fuerza eléctrica: Ley de Coulomb

La fuerza que una carga $q_1$ en $\vec{r}_1$ ejerce sobre $q_2$ en $\vec{r}_2$ es:

$$
\vec{F}_{12} = K \frac{q_1 q_2}{|\vec{r}_2 - \vec{r}_1|^2}\,\hat{u}_{12} = K \frac{q_1 q_2}{|\vec{r}_2 - \vec{r}_1|^3}\,(\vec{r}_2 - \vec{r}_1)
$$

* **Principio de superposición:** $\vec{F}_{\text{total}} = \sum_i \vec{F}_{i}$ (para distribución continua: $\vec{F} = q \int d\vec{E}$).
* **Equilibrio estático** (*2022 Feb-2*, *2022 Sep*):
  * Péndulo frente a plano infinito: $\tan\theta = \dfrac{F_e}{m g} = \dfrac{q E}{m g}$.
  * Carga levitando bajo/sobre plano cargado: $m g = |q| E$.

***

## 1.3 Campo Eléctrico ($\vec{E}$)

Se define como la fuerza por unidad de carga de prueba positiva: $\vec{E}(\vec{r}) = \dfrac{\vec{F}}{q_0}\ [\text{N/C} = \text{V/m}]$.

### Fórmulas directas por geometría (memorizar y verificar en examen)

| Geometría                                     | Módulo del campo $E$                                                                                      | Dirección y sentido                               |
| :-------------------------------------------- | :-------------------------------------------------------------------------------------------------------- | :------------------------------------------------ |
| **Carga puntual $q$**                         | $E = \dfrac{K \lvert q\rvert}{r^2} = \dfrac{\lvert q\rvert}{4\pi\varepsilon_0 r^2}$                       | Radial ($\hat{u}_r$), saliente si $q>0$           |
| **Hilo infinito ($\lambda$)**                 | $E = \dfrac{\lvert\lambda\rvert}{2\pi\varepsilon_0 r} = \dfrac{2 K \lvert\lambda\rvert}{r}$               | Radial perpendicular al hilo ($\hat{u}_\rho$)     |
| **Anillo de radio $R$ en su eje ($z$)**       | $E_z = \dfrac{K Q z}{(R^2 + z^2)^{3/2}}$                                                                  | Eje del anillo ($\hat{u}_z$)                      |
| **Disco de radio $R$ en su eje ($z$)**        | $E = \dfrac{\lvert\sigma\rvert}{2\varepsilon_0}\left(1 - \dfrac{\lvert z\rvert}{\sqrt{R^2 + z^2}}\right)$ | Perpendicular al disco (saliente si $\sigma > 0$) |
| **Plano infinito aislante ($\sigma$)**        | $E = \dfrac{\lvert\sigma\rvert}{2\varepsilon_0}$ *(¡no depende de la distancia!)*                         | Perpendicular al plano, saliente si $\sigma>0$    |
| **Conductor en equilibrio en su superficie**  | $E_{\text{sup}} = \dfrac{\lvert\sigma\rvert}{\varepsilon_0}$ *(el doble que el aislante)*                 | Normal hacia fuera                                |
| **Dos placas paralelas ($+\sigma, -\sigma$)** | $E_{\text{int}} = \dfrac{\lvert\sigma\rvert}{\varepsilon_0}$, $E_{\text{ext}} = 0$                        | De placa $+$ a placa $-$                          |

:::note[Trampa clásica de examen: Plano infinito + Hilo infinito]
En *2023 Feb-2*, *2025 Feb-2* y *2022 Sep* piden $\vec{E}$ en un punto debido a **varios planos inclinados** o **un plano + un hilo**.

* No apliques Gauss al sistema entero si no hay simetría global: usa **superposición vectorial** $\vec{E} = \vec{E}_1 + \vec{E}_2$.
* Para un hilo paralelo al eje $X$ que pasa por $(y_0, z_0)$, el vector distancia perpendicular hasta $P=(x,y,z)$ es $\vec{r}_\perp = (0,\, y - y_0,\, z - z_0)$ y:

  $$
  \vec{E}_{\text{hilo}}(P) = \frac{\lambda}{2\pi\varepsilon_0 |\vec{r}_\perp|^2}\,(0,\, y-y_0,\, z-z_0)
  $$

:::

### Movimiento de cargas puntuales en campos eléctricos uniformes

Si una partícula de carga $q$ y masa $m$ entra en $\vec{E}$ uniforme (*2025 Feb-2*):

* Aceleración constante: $\vec{a} = \dfrac{q\vec{E}}{m}$ (**¡ojo al signo de $q$!** Para el electrón, $q = -1.602\times 10^{-19}\ \text{C}$, va en sentido opuesto a $\vec{E}$).
* Si entra con $\vec{v}_0 \perp \vec{E}$ (por ejemplo $\vec{v}_0 = v_0\hat{u}_y$ y $\vec{E} = E\hat{u}_z$):

  $$
  y(t) = v_0 t, \qquad z(t) = \frac{1}{2}a_z t^2 = \frac{q E}{2 m} t^2 \implies \boxed{z(y) = \frac{q E}{2 m v_0^2} y^2}
  $$

  *(Trayectoria parabólica; para eliminar $t$, despeja $t = y/v_0$ y sustituye en $z$).*

***

## 1.4 Los dipolos eléctricos

Un dipolo consiste en dos cargas $+q$ y $-q$ separadas una distancia $\vec{d}$ (vector dirigido de $-q$ a $+q$):

* **Momento dipolar eléctrico:** $\vec{p} = q\vec{d}\ [\text{C}\cdot\text{m}]$.
* **Campo creado por un dipolo** a distancia $r \gg d$:
  * En el eje del dipolo: $\vec{E}_{\text{eje}} \approx \dfrac{2 K \vec{p}}{r^3}$.
  * En la mediatriz (plano ecuatorial): $\vec{E}_{\text{med}} \approx -\dfrac{K \vec{p}}{r^3}$.
* **Comportamiento dentro de un campo externo uniforme $\vec{E}$:**
  * Fuerza neta nula ($\vec{F}_{\text{neta}} = \mathbf{0}$).
  * Par de torsión: $\vec{\tau} = \vec{p} \times \vec{E} \implies \tau = p E \sin\theta$.
  * Energía potencial del dipolo: $U = -\vec{p} \cdot \vec{E} = -p E \cos\theta$ (mínima cuando $\vec{p} \parallel \vec{E}$).

***

## 1.5 Líneas de campo y flujo eléctrico ($\Phi_E$)

* **Flujo eléctrico** a través de una superficie $S$:

  $$
  \Phi_E = \iint_S \vec{E} \cdot d\vec{S} = \iint_S \vec{E} \cdot \hat{n}\,dS \quad [\text{N}\cdot\text{m}^2/\text{C}]
  $$

  * Si $\vec{E}$ es uniforme y $S$ es plana: $\Phi_E = \vec{E} \cdot \vec{S} = E S \cos\theta$.
  * En **superficies cerradas**, $\hat{n}$ siempre apunta **hacia el exterior**.
* **Cálculo directo cuando $\vec{E}$ depende de las coordenadas** (*2026 Feb-2*):
  Si $\vec{E}(x,y,z) = (2+y)\hat{u}_y + z^3\hat{u}_z$:
  * En una cara paralela al plano $XZ$ en $y=c$, $d\vec{S} = \pm dx\,dz\,\hat{u}_y$, luego $y=c$ es constante en toda esa cara y $\Phi = \pm(2+c)\,A_{\text{cara}}$.
* **Truco de superficie cerrada sin carga interior** (*2026 Feb*):
  Si $\Phi_{\text{total}} = \Phi_{\text{base}} + \Phi_{\text{caras laterales}} = 0$ (porque $Q_{\text{int}} = 0$):

  $$
  \Phi_{\text{laterales}} = -\Phi_{\text{base}}
  $$

  *(En la pirámide hexagonal de 2026 Feb con $\vec{E}$ entrante perpendicular a la base, $\Phi_{\text{base}} = -E A_{\text{hex}}$ y por tanto $\Phi_{\text{laterales}} = +E A_{\text{hex}}$ sin tener que integrar las 6 caras inclinadas).*

***

## 1.6 Ley de Gauss

El flujo neto a través de cualquier superficie cerrada $S$ es proporcional a la carga encerrada en su interior:

$$
\Phi_E = \oint_S \vec{E} \cdot d\vec{S} = \frac{Q_{\text{enc}}}{\varepsilon_0}
$$

### Receta paso a paso para problemas de Gauss (la pregunta estrella de 1.5 puntos)

1. **Identifica la simetría:**
   * **Esférica** $\implies$ superficie gaussiana esférica de radio $r$: $\oint \vec{E}\cdot d\vec{S} = E(r)\cdot 4\pi r^2$.
   * **Cilíndrica infinita** $\implies$ cilindro coaxial de radio $r$ y longitud $L$: las tapas tienen $\vec{E}\perp d\vec{S}$ ($\Phi_{\text{tapas}}=0$), queda $\Phi = E(r)\cdot 2\pi r L$.
   * **Plana infinita** $\implies$ cilindro/prisma perpendicular con dos tapas de área $A$: $\Phi = 2 E A$ (si el campo sale simétricamente por ambas).
2. **Divide el espacio en regiones** separadas por cada radio/frontera ($r < R_1$, $R_1 < r < R_i$, $R_i < r < R_e$, $r > R_e$).
3. **Calcula $Q_{\text{enc}}(r)$ sumando todo lo que hay dentro de $r$** (cargas puntuales + conductores interiores + integral de $\rho(r')$ solo en el intervalo donde haya densidad).
4. **Iguala** $E(r)\cdot S_{\text{gauss}} = \dfrac{Q_{\text{enc}}(r)}{\varepsilon_0}$ y despeja $E(r)$.

***

## 1.7 Conductores en equilibrio electrostático y apantallamiento

Propiedades fundamentales que **siempre evalúan** (en *2023 Sep*, *2025 Feb*, *2026 Feb*):

1. **Campo en el interior del material conductor:** $\vec{E}_{\text{int}} = \mathbf{0}$ siempre.
2. **Potencial constante:** Todo un mismo conductor es una **región equipotencial** ($V = \text{cte}$ en su interior y superficie).
3. **Toda carga neta reside en las superficies** (exterior o interior de cavidades), nunca en el volumen metálico.
4. **Cargas inducidas en cortezas conductoras concéntricas:**
   * Si trazamos una superficie gaussiana **por dentro del metal** de la corteza conductora ($R_i < r < R_e$), como $\vec{E}=\mathbf{0}$, obligatoriamente $Q_{\text{enc}} = 0$:

     $$
     Q_{\text{interior a } R_i} + q_{\text{sup. int. } (R_i)} = 0 \implies \boxed{q_{R_i} = -Q_{\text{interior}}}
     $$

   * Por **conservación de la carga** en una corteza aislada de carga neta $Q_{\text{corteza}}$:

     $$
     q_{R_i} + q_{R_e} = Q_{\text{corteza}} \implies \boxed{q_{R_e} = Q_{\text{corteza}} - q_{R_i} = Q_{\text{corteza}} + Q_{\text{interior}}}
     $$

   * **Si la corteza está conectada a tierra** (*2026 Feb*): su potencial es $V = 0$, la carga de la superficie exterior escapa a tierra ($q_{R_e} = 0$ si no hay nada por fuera), el campo fuera de la corteza conectada a tierra es $E(r > R_e) = 0$, pero **en la cara interior $R_i$ sí sigue existiendo carga inducida** $q_{R_i} = -Q_{\text{interior}}$.
5. **Cavidad no concéntrica dentro de esfera conductora** (*2025 Feb*):
   * La carga $q$ en la cavidad induce $-q$ en la pared de la cavidad (de forma no uniforme).
   * En la superficie **exterior** de la esfera aparece una carga $Q_{\text{ext}} = Q_{\text{conductor}} + q$ que, por estar apantallada por el metal ($E=0$ en el medio), se distribuye **uniformemente** sobre la esfera exterior. Para $r \ge R_{\text{ext}}$, actúa como carga puntual $Q_{\text{conductor}} + q$ en el centro $O_1$.

***

:::note[Checklist rápida para Miniproblemas del Cap. 1]


* ¿Te piden flujo a través de un prisma/esfera atravesado por un plano o hilo? **Usa Gauss:** $Q_{\text{enc}}/\varepsilon_0$ ($\sigma\cdot A_{\text{corte}}/\varepsilon_0$ o $\lambda\cdot L_{\text{corte}}/\varepsilon_0$), sin hacer integrales. (*2024 Sep*, *2024 Feb-2*).
* ¿Piden la carga total de un cilindro/esfera con $\rho(r)$? Integra $\int \rho(r)\,dV$ con el $dV$ adecuado ($2\pi r L\,dr$ o $4\pi r^2\,dr$) y no olvides pasar los cm a metros. (*2022 Sep*).
* ¿Piden densidad superficial $\sigma$ en la cara interna de un cilindro/esfera conductora? $\sigma_{R_i} = q_{R_i}/S_{R_i}$, y recuerda el **signo negativo** de la carga inducida. (*2026 Feb*, *2023 Feb*).

:::
