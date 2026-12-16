---
title: Tema 7. Las inversiones y su selección. La rentabilidad de las inversiones
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - gei
  - inversiones
  - van
  - tir
  - payback
  - fisher
---

# Tema 7. Las inversiones y su selección. La rentabilidad de las inversiones

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_07.pdf`.
:::

***

## 1. Concepto, tipos y variables de una inversión

Toda **inversión** supone el sacrificio de algo inmediato a cambio de una esperanza futura soportada por el bien o derecho adquirido.

### 1.1 Clasificación de las inversiones

* De **activo fijo** o de **activo circulante**.
* **Financieras** o **productivas**.
* **Tipos de inversiones productivas**:
  1. De **reemplazamiento** para el mantenimiento.
  2. De **reemplazamiento** para reducir costes o mejorar tecnológicamente.
  3. De **ampliación** de los productos o mercados existentes.
  4. De **ampliación** a nuevos productos o mercados.
  5. Inversiones **impuestas** (normativa, seguridad, medio ambiente).

### 1.2 Variables fundamentales de un plan de inversión

Desde el punto de vista económico, una inversión queda definida por su **desembolso inicial ($A$)**, los **flujos de caja ($Q_t$)** esperados, los **momentos ($t$)** en los que se generan y su **riesgo**:

$$
-A \; / \; Q_1 \; / \; Q_2 \; / \; \dots \; / \; Q_n
$$

:::note[Flujos de caja vs. beneficios]
El **flujo neto de caja** ($Q_t$) es la diferencia entre **cobros y pagos** en el instante $t$ (incluyendo entre los pagos los impuestos sobre el beneficio de la inversión). Las decisiones de inversión deben basarse siempre en **flujos de caja**, nunca en beneficios contables (ingresos menos gastos).
:::

* **Rentabilidad esperada** vs. **rentabilidad requerida**: una inversión solo es realizable si su rentabilidad esperada supera a la requerida.
* **Motivos por los que el dinero tiene distinto valor en el tiempo**:
  1. **Disponibilidad / reinversión**: cuanto antes se cobra, antes se pueden utilizar los fondos.
  2. **Inflación**: un mismo capital tiene mayor poder adquisitivo hoy que en el futuro.
  3. **Riesgo**: a mayor probabilidad de impago, mayor rentabilidad exigida.

### 1.3 Riesgo e inflación en la rentabilidad exigida

* **Prima de riesgo ($p_h$)**: suplemento sobre el tipo libre de riesgo ($R_f$):

  $$
  p_h = k_h - R_f
  $$

  La **rentabilidad neta de riesgo** es la diferencia entre rentabilidad y prima de riesgo requerida.
* **Relación con la inflación ($g$)** siendo $i$ la rentabilidad real exigida (sin inflación) y $k$ la aparente (con inflación):

  $$
  k = i + g + i \cdot g
  $$

***

## 2. Métodos estáticos (criterios aproximados)

:::note[Limitación fundamental]
Los métodos estáticos **no tienen en cuenta el distinto valor del dinero en el tiempo**, por lo que pueden conducir a decisiones erróneas y no deben utilizarse como criterio definitivo.
:::

1. **Plazo de recuperación o _pay-back_**: tiempo que tarda en recuperarse $A$ con los flujos de caja. Prefiere menor plazo.
   * *Inconvenientes*: ignora los momentos exactos anteriores al plazo, ignora totalmente los flujos posteriores al plazo, y suma u.m. heterogéneas de distintos años.

2. **Flujo de caja total por u.m. comprometida ($r'$)**:

   $$
   r' = \frac{Q_1 + Q_2 + \dots + Q_n}{A}
   $$

   * Regla: efectuar si $r' > 1$, indiferente si $r' = 1$, rechazar si $r' < 1$ (mejor cuanto mayor).
   * *Inconvenientes*: suma magnitudes heterogéneas, impide comparar duraciones distintas y no es una verdadera rentabilidad.

3. **Flujo de caja medio anual por u.m. comprometida ($r''$)**:

   $$
   \bar{Q} = \frac{Q_1 + Q_2 + \dots + Q_n}{n} \qquad\qquad r'' = \frac{\bar{Q}}{A}
   $$

4. **Comparación de costes**: elige la alternativa con menor coste anual (no valora inversiones, no calcula rentabilidad, ignora flujos/riesgo).

5. **Tasa de rendimiento contable (rentabilidad media)**: cociente entre beneficio medio anual e inmovilización media en activo fijo y circulante (mismos inconvenientes).

***

## 3. Métodos dinámicos de selección de inversiones

Incorporan el **factor tiempo** mediante la actualización financiera al tipo $k$.

### 3.1 Valor Actual Neto ($VAN$)

$$
VA = \sum_{t=1}^{n} \frac{Q_t}{(1 + k)^t} \qquad\qquad VAN = -A + \sum_{t=1}^{n} \frac{Q_t}{(1 + k)^t}
$$

* **Regla de decisión**: efectuable si $VAN > 0$ ($VA > A$), indiferente si $VAN = 0$, no efectuable si $VAN < 0$. Entre alternativas, mayor $VAN$.

### 3.2 Tasa Interna de Rentabilidad ($TIR$, $r$)

Es el tipo de descuento $r$ que anula el $VAN$:

$$
-A + \sum_{t=1}^{n} \frac{Q_t}{(1 + r)^t} = 0
$$

* **Regla de decisión**: efectuable si $r > k$.

* **Rentabilidad real ($r_R$)** frente a inflación anual $g$ (siendo $r_A$ la TIR aparente):

  $$
  r_R = \frac{r_A - g}{1 + g}
  $$

* **Acotación numérica de $r$ (inversiones simples)** siendo $S = \sum_{t=1}^n Q_t > A$ ($r > 0$):

  $$
  M = \sum_{t=1}^{n} t\,Q_t \qquad\qquad D = \sum_{t=1}^{n} \frac{Q_t}{t}
  $$

  $$
  r^* < r < r^{**}, \qquad \text{donde } r^* = \left(\frac{S}{A}\right)^{S/M} - 1 \quad\text{y}\quad r^{**} = \left(\frac{S}{A}\right)^{S/D} - 1
  $$

### 3.3 Otros criterios dinámicos

* **Pay-back con descuento**: tiempo que tarda en recuperarse $A$ usando flujos actualizados. Prima la liquidez sobre la rentabilidad e ignora flujos posteriores, pero mejora al estático al actualizar.
* **Tasa de valor actual ($T$)**: $VAN$ por cada u.m. comprometida: $T = \dfrac{VAN}{A}$.
* **Índice de rentabilidad o coeficiente beneficio/coste**: cociente entre el valor actual de todos los cobros y el valor actual de todos los pagos requeridos.

***

## 4. Casos especiales de $VAN$ y $TIR$

| Caso                                                      | $VAN$                                                                                  | $TIR$ ($r$)                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **Flujos no anuales** (en instantes $t_1, \dots, t_n$)    | $\displaystyle VAN = -A + \sum_{i=1}^{n} \frac{Q_i}{(1+k)^{t_i}}$                      | $\displaystyle 0 = -A + \sum_{i=1}^{n} \frac{Q_i}{(1+r)^{t_i}}$     |
| **Flujos constantes** ($Q_t = Q$, $n$ años)               | $\displaystyle VAN = -A + Q\cdot \frac{1 - (1+k)^{-n}}{k} = -A + Q\cdot a_{n\rceil k}$ | $\displaystyle 0 = -A + Q\cdot \frac{1 - (1+r)^{-n}}{r}$            |
| **Flujos constantes perpetuos** ($n \to \infty$)          | $\displaystyle VAN \to -A + \frac{Q}{k}$                                               | $\displaystyle r \to \frac{Q}{A}$                                   |
| **Flujos crecientes a tasa $f$** ($Q_t = Q_1(1+f)^{t-1}$) | $\displaystyle VAN = -A + Q_1\cdot \frac{1 - (1+f)^n/(1+k)^n}{k - f}$                  | $\displaystyle 0 = -A + Q_1\cdot \frac{1 - (1+f)^n/(1+r)^n}{r - f}$ |
| **Flujos crecientes perpetuos** ($n \to \infty$, $k>f$)   | $\displaystyle VAN \to -A + \frac{Q_1}{k - f}$                                         | $\displaystyle r \to \frac{Q_1}{A} + f$                             |

***

## 5. Relaciones entre $VAN$, $TIR$, Pay-back e inversiones mixtas

### 5.1 Comparación entre $VAN$ y $TIR$

* **Inversión simple** ($A > 0$ y todos $Q_t \ge 0$): para decidir aceptación o rechazo, el $VAN$ y la $TIR$ **siempre conducen a la misma decisión**. En $k=0$, $VAN(0) = -A + S$.
* **Proyectos mutuamente excluyentes (mismo riesgo)**:
  * Las curvas $VAN_A(k)$ y $VAN_B(k)$ pueden cortarse en la **Intersección de Fisher**:
    * Si la intersección ocurre para $VAN < 0$, no hay conflicto en la zona de efectuabilidad ($VAN > 0$): ambos criterios ordenan igual.
    * Si la intersección ocurre para $VAN > 0$, para tasas $k$ inferiores a la intersección de Fisher, **$VAN$ y $TIR$ dan ordenaciones contrarias**.
  * La rentabilidad requerida de cada proyecto alternativo con el mismo riesgo es la **rentabilidad de la inversión alternativa**.

### 5.2 Rentabilidad requerida y diferencia de riesgo

Entre inversiones con distinto riesgo, se prefiere la de mayor **rentabilidad neta de riesgo**. Una inversión es efectuable si $r > k$, donde:

$$
k = \max\big\{R_f + p,\;\; r' - p' + p,\;\; k_i\big\}
$$

siendo $R_f + p$ (con prima de inflación incorporada en $R_f$ o añadida), $r' - p' + p$ la rentabilidad de otra alternativa ajustada por su diferencial de riesgo, y $k_i$ el coste de financiación.

### 5.3 Relación entre Pay-back ($P$), $VAN$ y $TIR$ (flujos constantes e ilimitados)

Si $P = \dfrac{A}{Q}$, entonces:

$$
VAN \to Q\left(\frac{1}{k} - P\right) \qquad\qquad r \to \frac{1}{P}
$$

### 5.4 Inversiones no simples: puras vs. mixtas

* **Regla de los signos de Descartes**: una ecuación polinómica de grado $n$ puede tener tantas soluciones positivas como cambios de signo existan en la secuencia $-A, Q_1, \dots, Q_n$.
  * **Inversión simple**: 1 cambio de signo $\Rightarrow$ única solución real.
  * **Inversión no simple**:
    * **Pura**: tiene una única solución real positiva.
    * **Mixta**: puede tener **ninguna o varias soluciones reales** (inconsistencia de la TIR).
* **Solución práctica**: para decidir efectuabilidad, aplicar directamente el **$VAN$**; para proyectos mutuamente excluyentes, el método más extendido consiste en **actualizar los flujos negativos al momento $0$** e incorporarlos al desembolso inicial.
