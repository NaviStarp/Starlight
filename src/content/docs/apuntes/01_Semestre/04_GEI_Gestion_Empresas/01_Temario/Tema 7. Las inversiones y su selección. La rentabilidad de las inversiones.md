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

:::note[¿De qué va este tema?]
Este tema responde a una pregunta clave de cualquier empresa: **¿merece la pena este proyecto de inversión?** Aprenderemos por qué un euro hoy vale más que un euro mañana, por qué fallan los métodos estáticos, cómo calcular y acotar el **VAN** y la **TIR**, y cómo resolver los conflictos entre ambos (Intersección de Fisher e inversiones mixtas).

🎧 [Podcast EP07](/apuntes/01_semestre/04_gei_gestion_empresas/05_podcast/ep07---las-inversiones-y-su-selección-la-rentabilidad-de-las-inversiones) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/04_gei_gestion_empresas/02_repaso_y_chuletas/gei_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/04_gei_gestion_empresas/00_moc_gei)

:::

**Fuente base:** Apuntes elaborados a partir de `Resumen_Tema_07.pdf`.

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
* **Motivos por los que el dinero tiene distinto valor en el tiempo** (un euro hoy vale más que un euro dentro de un año):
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
Los métodos estáticos **no tienen en cuenta el distinto valor del dinero en el tiempo** (tratan igual cobrar $100\text{ €}$ hoy que dentro de $10$ años), por lo que pueden conducir a decisiones erróneas y no deben utilizarse como criterio definitivo.
:::

1. **Plazo de recuperación o _pay-back_**: tiempo que tarda en recuperarse $A$ con los flujos de caja. Prefiere menor plazo.
   * *Inconvenientes*: ignora los momentos exactos anteriores al plazo, ignora totalmente los flujos posteriores al plazo, y suma u.m. heterogéneas de distintos años.

2. **Flujo de caja total por u.m. comprometida ($r'$)**:

   $$
   r' = \frac{Q_1 + Q_2 + \dots + Q_n}{A}
   $$

   *(Nota de notación: aquí $r'$ denota este ratio estático; más adelante en el apartado 5.2 se reutiliza $r'$ para la rentabilidad de una inversión alternativa).*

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

Incorporan el **factor tiempo** trayendo todos los flujos futuros al instante presente mediante el descuento al tipo $k$ (coste de capital o rentabilidad requerida).

### 3.1 Valor Actual Neto ($VAN$)

$$
VA = \sum_{t=1}^{n} \frac{Q_t}{(1 + k)^t} \qquad\qquad VAN = -A + \sum_{t=1}^{n} \frac{Q_t}{(1 + k)^t}
$$

* **Regla de decisión**: efectuable si $VAN > 0$ ($VA > A$, crea riqueza por encima de lo exigido), indiferente si $VAN = 0$, no efectuable si $VAN < 0$. Entre alternativas, mayor $VAN$.

### 3.2 Tasa Interna de Rentabilidad ($TIR$, $r$)

Es el tipo de descuento $r$ que anula el $VAN$ (la rentabilidad intrínseca máxima que soporta el proyecto):

$$
-A + \sum_{t=1}^{n} \frac{Q_t}{(1 + r)^t} = 0
$$

* **Regla de decisión**: efectuable si $r > k$.

* **Rentabilidad real ($r_R$)** frente a inflación anual $g$ (siendo $r_A$ la TIR aparente):

  $$
  r_R = \frac{r_A - g}{1 + g}
  $$

* **Acotación numérica de $r$ (inversiones simples)** siendo $S = \sum_{t=1}^n Q_t > A$ ($r > 0$) y válida para tasas de rentabilidad moderadas:

  $$
  M = \sum_{t=1}^{n} t\,Q_t \qquad\qquad D = \sum_{t=1}^{n} \frac{Q_t}{t}
  $$

  $$
  r^* < r < r^{**}, \qquad \text{donde } r^* = \left(\frac{S}{A}\right)^{S/M} - 1 \quad\text{y}\quad r^{**} = \left(\frac{S}{A}\right)^{D/S} - 1
  $$

:::note[Errata en `Resumen_Tema_07.pdf` (pág. 12)]
El resumen oficial de la asignatura imprime por error el exponente invertido $\left(\frac{S}{A}\right)^{S/D} - 1$ para $r^{**}$. La fórmula matemáticamente correcta (válida para tasas moderadas) lleva exponente **$D/S$**:
$r^{**} = \left(\frac{S}{A}\right)^{D/S} - 1$
*(Fíjate en la coherencia: como $D < S < M$, resulta $\frac{S}{M} < 1$ y $\frac{D}{S} < 1$, acotando ajustadamente a $r$; en cambio $S/D > 1$ dispararía la cota superior).*
:::

#### Mini-ejemplo numérico rápido de $VAN$, $TIR$ y cotas

Inversión con desembolso $A = 1000\text{ €}$, flujos $Q_1 = 600\text{ €}$ y $Q_2 = 600\text{ €}$, y tasa exigida $k = 10\%$:

* **$VAN$**:
  $VAN = -1000 + \frac{600}{1{,}1} + \frac{600}{1{,}1^2} = -1000 + 545{,}45 + 495{,}87 = +41{,}32\text{ €} > 0 \implies \text{Efectuable.}$
* **$TIR$ exacta**: $-1000 + \frac{600}{1+r} + \frac{600}{(1+r)^2} = 0 \implies r \approx 13{,}07\% > 10\%$ (coincide con el VAN).
* **Cotas de la $TIR$**: $S = 1200$, $M = 1\cdot 600 + 2\cdot 600 = 1800$, $D = \frac{600}{1} + \frac{600}{2} = 900$:
  * $r^* = (1200/1000)^{1200/1800} - 1 = 1{,}2^{2/3} - 1 \approx 12{,}92\%$
  * $r^{**} = (1200/1000)^{900/1200} - 1 = 1{,}2^{3/4} - 1 \approx 14{,}65\%$
  * Comprobación: $12{,}92\% < 13{,}07\% < 14{,}65\%$.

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

Para entender por qué a veces discrepan al elegir entre dos proyectos, visualiza el **perfil $VAN(k)$**: es una curva decreciente que muestra cuánto vale el proyecto al variar la tasa de descuento $k$.

* En el eje vertical ($k = 0$), el dinero no pierde valor con el tiempo, así que $VAN(0) = -A + S$.

* Al subir $k$, los flujos futuros valen menos y la curva baja hasta cortar el eje horizontal exactamente en $k = TIR$ (donde $VAN = 0$).

* Cuando $k \to \infty$, el valor actual de todos los flujos futuros tiende a cero y la curva tiende a la **asíntota horizontal** $\lim_{k\to\infty} VAN(k) = -A$.

* **Inversión simple** ($A > 0$ y todos $Q_t \ge 0$): para decidir aceptación o rechazo individual, el $VAN$ y la $TIR$ **siempre conducen a la misma decisión**.

* **Proyectos mutuamente excluyentes (mismo riesgo)**:
  * Las curvas $VAN_A(k)$ y $VAN_B(k)$ pueden cortarse en un tipo de descuento llamado **Intersección de Fisher** (el punto donde ambos proyectos dan el mismo $VAN$):
    * Si la intersección ocurre para $VAN < 0$, no hay conflicto en la zona de efectuabilidad ($VAN > 0$): ambos criterios ordenan igual.
    * Si la intersección ocurre para $VAN > 0$, para tasas $k$ inferiores a la intersección de Fisher, **$VAN$ y $TIR$ dan ordenaciones contrarias** (el proyecto con flujos más grandes o tardíos sufre más al subir $k$, pero con $k$ bajo tiene mayor $VAN$ aunque su $TIR$ sea menor).
  * La rentabilidad requerida de cada proyecto alternativo con el mismo riesgo es la **rentabilidad de la inversión alternativa**.

### 5.2 Rentabilidad requerida y diferencia de riesgo

Entre inversiones con distinto riesgo, se prefiere la de mayor **rentabilidad neta de riesgo**. Una inversión es efectuable si $r > k$, donde:

$$
k = \max\big\{R_f + p,\;\; r' - p' + p,\;\; k_i\big\}
$$

siendo $R_f + p$ (con prima de inflación incorporada en $R_f$ o añadida), $r' - p' + p$ la rentabilidad de otra alternativa ($r'$) ajustada por su diferencial de riesgo ($p - p'$), y $k_i$ el coste de financiación.

### 5.3 Relación entre Pay-back ($P$), $VAN$ y $TIR$ (flujos constantes e ilimitados)

Si $P = \dfrac{A}{Q}$, entonces:

$$
VAN \to Q\left(\frac{1}{k} - P\right) \qquad\qquad r \to \frac{1}{P}
$$

### 5.4 Inversiones no simples: puras vs. mixtas

Cuando aparecen flujos intermedios negativos ($Q_t < 0$, por ejemplo un desmantelamiento final o una fuerte reinversión), la ecuación de la TIR puede tener varias soluciones o ninguna:

* **Regla de los signos de Descartes**: aplicada al polinomio en $(1+r)^{-1}$ (o en $x = 1+r > 0$), acota el número máximo de **raíces reales con $1 + r > 0$ (es decir, $r > -1$)** según el número de cambios de signo en la secuencia $-A, Q_1, \dots, Q_n$.
  * **Inversión simple**: $1$ cambio de signo $\Rightarrow$ **única raíz real con $r > -1$**, que además es **positiva ($r > 0$) si y solo si $\sum Q_t > A$** (y nula si $\sum Q_t = A$).
  * **Inversión no simple** (más de $1$ cambio de signo):
    * **Pura** (en rigor económico, según el **criterio del saldo del proyecto**: su saldo acumulado a la tasa $r$ nunca es positivo durante la vida intermedia de la inversión, por lo que el proyecto no financia a la empresa sino que siempre tiene capital comprometido): garantiza una única TIR con sentido económico. *(Nota UNED: las diapositivas de la asignatura simplifican esta distinción definiendo directamente inversión pura como aquella con una única solución real positiva)*.
    * **Mixta**: su saldo cambia de signo (hay períodos en los que la empresa debe dinero al proyecto y otros en los que el proyecto financia a la empresa) y puede tener **ninguna o varias soluciones reales** (inconsistencia de la TIR).
* **Solución práctica**: para decidir efectuabilidad, aplicar directamente el **$VAN$**; para proyectos mutuamente excluyentes, el método más extendido consiste en **actualizar los flujos negativos al momento $0$** e incorporarlos al desembolso inicial.
