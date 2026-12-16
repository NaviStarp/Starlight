---
title: Tema 8. Las fuentes de financiación y su selección. El coste del capital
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
  - financiacion
  - wacc
  - prestamos
  - credito_comercial
  - dividendos
---

# Tema 8. Las fuentes de financiación y su selección. El coste del capital

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen Tema 08.pdf`.
:::

***

## 1. Concepto y clasificación de las fuentes de financiación

La **financiación** es la consecución de los medios financieros necesarios para realizar inversiones. Las decisiones de financiación e inversión se condicionan mutuamente y determinan la rentabilidad, el riesgo y el valor de las acciones.

Las fuentes financieras se clasifican según tres criterios: **duración** ($C_P$ o $P_C$), **titularidad** ($K$ propios o $D$ ajenos) y **procedencia** ($E$ externos o $I$ internos):

| Fuente financiera                      | Duración                      | Titularidad   | Procedencia    |
| -------------------------------------- | ----------------------------- | ------------- | -------------- |
| **Aportaciones de los socios**         | Capitales permanentes ($C_P$) | Propios ($K$) | Externos ($E$) |
| **Autofinanciación**                   | Capitales permanentes ($C_P$) | Propios ($K$) | Internos ($I$) |
| **Emisión de obligaciones**            | Capitales permanentes ($C_P$) | Ajenos ($D$)  | Externos ($E$) |
| **Otras deudas a medio y largo plazo** | Capitales permanentes ($C_P$) | Ajenos ($D$)  | Externos ($E$) |
| **Deudas a corto plazo**               | Pasivo a corto plazo ($P_C$)  | Ajenos ($D$)  | Externos ($E$) |

### Importancia del coste de capital

1. **Selección de inversiones**: la rentabilidad requerida nunca puede ser inferior al coste de su financiación.
2. **Nivel de endeudamiento**: el endeudamiento eleva la $RF$ (y el valor de la acción) **solo cuando la rentabilidad operativa ($RE$) es mayor que el coste de las deudas**.
3. **Selección de fuentes**: son preferibles las fuentes financieras menos costosas.

***

## 2. Cálculo general del coste de una fuente de financiación

Si la empresa recibe $A$ u.m. y debe pagar sucesivamente $Q_1, Q_2, \dots, Q_n$:

$$
A \; / \; -Q_1 \; / \; -Q_2 \; / \; \dots \; / \; -Q_n
$$

El **coste de financiación ($k_f$)** es la tasa de descuento que iguala a cero el $VAN$ de los flujos:

$$
0 = A - \frac{Q_1}{1 + k_f} - \frac{Q_2}{(1 + k_f)^2} - \dots - \frac{Q_n}{(1 + k_f)^n}
$$

### 2.1 Préstamos y empréstitos

$A$ es el principal neto de gastos y $Q_i$ los pagos de devolución e intereses. Sin gastos de intermediación ni impuestos, con emisión y reembolso por el nominal e intereses anuales, el coste coincide con el tipo de interés $i$.

* **Sistema americano**: cada año se pagan intereses $iA$ y al final se devuelve el principal $A$:

  $$
  A \; / \; -iA \; / \; -iA \; / \; \dots \; / \; -(iA + A) \implies 0 = A - iA\,a_{n\rceil k_i} - \frac{A}{(1+k_i)^n}
  $$

* **Sistema de cuotas constantes**: en todos los períodos se abona una cuota fija $Q$ (disminuye progresivamente la parte de intereses y aumenta la de devolución del principal):

  $$
  A \; / \; -Q \; / \; -Q \; / \; \dots \; / \; -Q \implies 0 = A - Q\,a_{n\rceil k_i}
  $$

### 2.2 Efecto de los impuestos y de la inflación

* **Impuestos**: los intereses y gastos financieros son **fiscalmente deducibles** en el Impuesto de Sociedades (tipo $t$). Por cada u.m. pagada en intereses se ahorran $t$ u.m. de impuestos:

  $$
  k_i' = k_i(1 - t)
  $$

* **Inflación ($g$)**: la inflación favorece a los deudores y perjudica a los acreedores. Relación entre coste aparente ($k_A$) y coste real ($k_R$):

  $$
  k_R = \frac{k_A - g}{1 + g}
  $$

* **Cálculo según valores de mercado**: conocida la cotización bursátil del título $P_i$ y sus pagos futuros $Q_1, \dots, Q_n$:

  $$
  P_i = \sum_{t=1}^{n} \frac{Q_t}{(1 + k_i)^t}
  $$

***

## 3. El coste del crédito comercial

Es la financiación concedida por proveedores al aplazar pagos $D$ días ofreciendo un descuento por pronto pago $s$ sobre el precio nominal $C$.

* Precio al contado (verdadero precio): $C(1 - s)$.
* Coste financiero por aplazar $D$ días: $sC$. Tipo de interés en el período de $D$ días:

  $$
  h = \frac{sC}{C(1 - s)} = \frac{s}{1 - s}
  $$

:::note[Procedimiento correcto vs. incorrecto]


* **Incorrecto** (interés simple): $\dfrac{360}{D} h = \dfrac{360}{D}\cdot \dfrac{s}{1-s}$.
* **Correcto** (tasa anual equivalente compuesta $k_c$): $k_c = (1 + h)^{360/D} - 1$.

:::

* **Con impuestos** (al aplazar, el descuento perdido reduce el beneficio fiscal en $s \cdot C \cdot t$, y la tasa anual neta es $k_c' = (1 + h')^{360/D} - 1$):

  $$
  h' = \frac{sC(1 - t)}{C(1 - s)} = \frac{s(1 - t)}{1 - s} = h(1 - t)
  $$

***

## 4. Coste de las acciones y de la autofinanciación

### 4.1 Emisión de acciones

Las acciones tienen duración ilimitada y se remuneran con dividendos $d_t$. Si $k_e$ es la rentabilidad exigida por los accionistas, la cotización es:

$$
P_e = \sum_{t=1}^{\infty} \frac{d_t}{(1 + k_e)^t}
$$

Si el dividendo anual es constante ($d_t = d$):

$$
P_e \to \frac{d}{k_e} \implies k_e = \frac{d}{P_e}
$$

:::note[¿Por qué la emisión de acciones es más cara que la deuda?]


1. Las acciones **no garantizan** pago de dividendos ni devolución de capital (mayor riesgo para el inversor).
2. En caso de **quiebra**, primero cobran los acreedores y solo el remanente va a los accionistas.
3. La cotización de las acciones **oscila mucho más** que la de las obligaciones.
4. Los intereses de las deudas son **gastos deducibles**, mientras que los dividendos son reparto de beneficios (no deducibles).

:::

### 4.2 Autofinanciación y política de dividendos

Si la empresa tiene $m$ u.m. de beneficio por acción y puede repartirlas ($R = P_e + m = \frac{d}{k_e} + m$) o retenerlas para invertir al rendimiento $r$ ($R' = \frac{d + r\cdot m}{k_e}$):

$$
R' \ge R \iff \frac{d + rm}{k_e} \ge \frac{d}{k_e} + m \iff r \ge k_e
$$

* **Conclusión clave**: el **coste de los recursos propios es independiente de su procedencia** ($k_e$, tanto si vienen de nuevas acciones como de beneficios retenidos).
* **Política óptima de dividendos**: repartir beneficios siempre que la rentabilidad esperada de las inversiones de la empresa ($r$) sea inferior a la requerida por los accionistas ($k_e$).
* **Políticas prácticas de dividendos**: dividendo nominal constante; dividendo real constante; coeficiente de reparto estable $b$; combinaciones flexibles; dividendos variables según necesidades de inversión.

***

## 5. El Coste Medio Ponderado del Capital ($WACC$ / $k_0$)

Es la media aritmética ponderada de los costes de las distintas fuentes financieras, ponderando según sus **valores de mercado**:

$$
k_0 = \frac{k_e S + k_i' B}{S + B}
$$

donde:

* $S$: valor de mercado de los recursos propios.
* $k_e$: coste de los recursos propios.
* $B$: valor de mercado de los recursos ajenos.
* $k_i'$: coste anual de los recursos ajenos **neto de impuestos**.
