---
title: FFI - Cap 9. Dispositivos Fotónicos
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap9
  - fotonica
  - optoelectronica
  - fibra-optica
---

# ⚡ Cap 9. Dispositivos Fotónicos

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 4 h (el tema más breve). En los exámenes de 2022–2026 **no ha aparecido** entre las 6 preguntas de desarrollo, **PERO** en la Guía 26/27 forma parte del temario oficial (incluyendo el plan de trabajo: *"realización de los test de exámenes anteriores"*). Con el **nuevo formato de 6 miniproblemas exactos**, es candidato perfecto para un miniproblema rápido de efecto fotoeléctrico / energía de fotones o de apertura numérica en fibra óptica.
:::

***

## 9.1 Propiedades de la luz y física cuántica básica

La luz presenta **dualidad onda–corpúsculo**:

* **Como onda electromagnética:** se propaga en el vacío a $c = \lambda_0 f = \lambda_0 \nu \approx 3\times 10^8\ \text{m/s}$, y en un medio de índice de refracción $n = \dfrac{c}{v}$ a velocidad $v = \lambda_{\text{medio}}\nu$:

  $$
  c = \lambda_0 f = \lambda_0 \nu, \qquad n_{\text{medio}} = \sqrt{\varepsilon_r \mu_r}
  $$

* **Como partícula (fotón):** paquete discreto de energía proporcional a la frecuencia ($\nu = f$) e inversamente proporcional a la longitud de onda ($\lambda$):

  $$
  \boxed{E = h \nu = \frac{h c}{\lambda}}
  $$

  donde $h = 6.626\times 10^{-34}\ \text{J}\cdot\text{s}$ es la constante de Planck, y $1\ \text{eV} = 1.602\times 10^{-19}\ \text{J}$.

  * **Regla práctica rápida en electronvoltios:** $E(\text{eV}) \approx \dfrac{1240}{\lambda(\text{nm})}$.

* **Efecto fotoeléctrico / absorción en semiconductores:**
  * Un fotón solo puede excitar un electrón desde la banda de valencia a la banda de conducción (creando un par electrón–hueco) si su energía supera la banda prohibida (*gap*):

    $$
    E_{\text{fot\'on}} \ge E_g \implies \lambda \le \lambda_{\text{corte}} = \frac{h c}{E_g}
    $$

  * **Emisión espontánea vs. estimulada:**
    * **LED:** recombinación radiativa espontánea en unión PN en **directa** de semiconductores de *gap* directo (GaAs, AlGaAs, GaN; o GaP dopado con trampas isoelectrónicas); luz incoherente.
    * **Diodo Láser (LD):** emisión **estimulada** en cavidad resonante con inversión de población; luz coherente, monocromática y direccional.

***

## 9.2 Elementos optoelectrónicos

| Dispositivo                             | Principio físico                                                                                          | Polarización / Operación                   | Aplicación típica                                    |
| :-------------------------------------- | :-------------------------------------------------------------------------------------------------------- | :----------------------------------------- | :--------------------------------------------------- |
| **Fotorresistor (LDR)**                 | Fotoconductividad: al incidir luz aumentan los portadores libres y **disminuye la resistencia $R$**       | Pasivo (sin unión PN)                      | Sensores crepusculares, luxómetros simples           |
| **Célula fotovoltaica (Solar)**         | Unión PN sin polarización externa iluminada; genera $V_{oc}$ e $I_{sc}$ (4º cuadrante)                    | **Sin polarización** (genera potencia)     | Conversión de energía solar a eléctrica              |
| **Fotodiodo**                           | Fotocorriente inversa proporcional al flujo luminoso incidente                                            | **Polarización inversa** (rápido y lineal) | Receptores de fibra óptica, optoacopladores          |
| **Fototransistor**                      | Fotodiodo en la unión BC cuya fotocorriente actúa como corriente de base amplificada $\times (\beta + 1)$ | BJT con base al aire / ventana óptica      | Mayor sensibilidad que fotodiodo, más lento          |
| **CCD (Dispositivo de carga acoplada)** | Matriz de condensadores MOS que acumulan carga proporcional a la luz incidente y la desplazan en serie    | Relojes de transferencia de carga          | Cámaras digitales, sensores de imagen                |
| **Fotomultiplicador (PMT)**             | Efecto fotoeléctrico en fotocátodo + cascada de emisión secundaria en dinodos a alta tensión              | Alto voltaje (kV), ganancia $\sim 10^6$    | Detección de fotones individuales (física, medicina) |

* **Responsividad ($R_\lambda$):** relación entre fotocorriente generada y potencia óptica incidente: $R_\lambda = \dfrac{I_{ph}}{P_{\text{opt}}}\ [\text{A/W}]$.
* **Eficiencia cuántica ($\eta$):** fracción de fotones incidentes que generan un par electrón–hueco recogido: $R_\lambda = \eta \dfrac{q}{h\nu}$.

***

## 9.3 Comunicaciones ópticas y fibra óptica

La transmisión guiada por fibra óptica aprovecha la **reflexión interna total** en la interfaz entre un **núcleo** de índice $n_1$ y un **revestimiento (*cladding*)** de índice ligeramente menor ($n_1 > n_2$).

### Leyes geométricas clave (candidatas a miniproblema exacto)

1. **Ley de Snell:** $n_1 \sin\theta_1 = n_2 \sin\theta_2$.

2. **Ángulo límite o crítico ($\theta_c$)** en la frontera núcleo–revestimiento *(para que haya reflexión total, $\theta_{\text{inc}} \ge \theta_c$)*:

   $$
   \sin\theta_c = \frac{n_2}{n_1}
   $$

3. **Ángulo máximo de aceptación ($\theta_a$)** en el aire ($n_0 \approx 1$) y **Apertura Numérica ($\text{NA}$):**

   $$
   \boxed{\text{NA} = n_0 \sin\theta_a = \sqrt{n_1^2 - n_2^2}}
   $$

   *(Todo rayo que entre dentro del cono $2\theta_a$ queda guiado por reflexión interna total dentro del núcleo).*

### Tipos de fibra y degradación de la señal

* **Fibra multimodo de índice escalonado:** núcleo ancho ($\sim 50\text{--}62.5\ \mu\text{m}$); sufre **dispersión modal** (los distintos modos recorren caminos de diferente longitud y ensanchan el pulso).
* **Fibra multimodo de índice gradual:** $n(r)$ disminuye suavemente del centro al borde para igualar velocidades ópticas y reducir la dispersión modal.
* **Fibra monomodo:** núcleo muy estrecho ($\sim 8\text{--}10\ \mu\text{m}$); propaga un único modo $\implies$ **elimina la dispersión modal**, permite enlaces de decenas de km y altísimo ancho de banda.
* **Atenuación ($\alpha$):** pérdidas por absorción, dispersión Rayleigh y curvaturas:

  $$
  \alpha\ [\text{dB/km}] = \frac{10}{L(\text{km})}\log_{10}\!\left(\frac{P_{\text{ent}}}{P_{\text{sal}}}\right)
  $$

  *(Ventanas ópticas estándar de mínima atenuación en sílice: $850\ \text{nm}$, $1310\ \text{nm}$ y $1550\ \text{nm}$).*
