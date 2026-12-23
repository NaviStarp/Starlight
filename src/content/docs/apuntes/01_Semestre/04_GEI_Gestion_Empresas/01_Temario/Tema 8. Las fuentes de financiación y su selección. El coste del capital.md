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

:::note[¿De qué va este tema?]
En el tema anterior aprendimos a elegir inversiones rentables; aquí damos la vuelta a la moneda para ver **de dónde sacar el dinero** para pagarlas y **cuánto nos cuesta** cada fuente (préstamos, crédito de proveedores, acciones o beneficios retenidos). La idea central es sencilla: ninguna inversión merece la pena si rinde menos de lo que cuesta financiarla.

🎧 [Podcast EP08](/apuntes/01_semestre/04_gei_gestion_empresas/05_podcast/ep08---las-fuentes-de-financiación-y-su-selección-el-coste-del-capital) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/04_gei_gestion_empresas/02_repaso_y_chuletas/gei_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/04_gei_gestion_empresas/00_moc_gei)

:::

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen Tema 08.pdf`.
:::

***

## 1. Concepto y clasificación de las fuentes de financiación

La **financiación** consiste en conseguir los medios financieros necesarios para llevar a cabo las inversiones de la empresa. Financiación e inversión son dos caras de la misma moneda: se condicionan mutuamente y juntas determinan la rentabilidad, el riesgo y el valor de las acciones.

Para ordenar las fuentes financieras se utilizan tres criterios clásicos: **duración** ($C_P$ o $P_C$), **titularidad** ($K$ propios o $D$ ajenos) y **procedencia** ($E$ externos o $I$ internos):

| Fuente financiera                      | Duración                      | Titularidad   | Procedencia    |
| -------------------------------------- | ----------------------------- | ------------- | -------------- |
| **Aportaciones de los socios**         | Capitales permanentes ($C_P$) | Propios ($K$) | Externos ($E$) |
| **Autofinanciación**                   | Capitales permanentes ($C_P$) | Propios ($K$) | Internos ($I$) |
| **Emisión de obligaciones**            | Capitales permanentes ($C_P$) | Ajenos ($D$)  | Externos ($E$) |
| **Otras deudas a medio y largo plazo** | Capitales permanentes ($C_P$) | Ajenos ($D$)  | Externos ($E$) |
| **Deudas a corto plazo**               | Pasivo a corto plazo ($P_C$)  | Ajenos ($D$)  | Externos ($E$) |

:::note[Cuidado con la letra $D$ en este tema]
En esta tabla clasificatoria, **$D$** significa **recursos ajenos (Deudas)**, frente a $K$ (capitales propios). En la Sección 3 (crédito comercial), en cambio, **$D$** se reutiliza para indicar los **días de aplazamiento** del pago al proveedor; y en la Sección 5 ($WACC$), el valor de mercado de la deuda se denota con **$B$**.
:::

### ¿Por qué es vital calcular el coste del capital?

1. **Selección de inversiones**: la rentabilidad exigida a un proyecto nunca puede ser inferior al coste de financiarlo.
2. **Nivel de endeudamiento**: pedir deuda solo eleva la rentabilidad financiera ($RF$) y el valor de la acción **cuando la rentabilidad económica ($RE$) supera al coste de las deudas** (apalancamiento positivo).
3. **Selección de fuentes**: a igualdad de condiciones, siempre preferiremos las fuentes financieras más baratas.

***

## 2. Cálculo general del coste de una fuente de financiación

Piensa en una financiación como una inversión vista al revés: hoy **entra** dinero en caja ($A$ u.m.) y en el futuro **salen** pagos ($Q_1, Q_2, \dots, Q_n$):

$$
A \; / \; -Q_1 \; / \; -Q_2 \; / \; \dots \; / \; -Q_n
$$

El **coste de financiación ($k_f$)** es exactamente la tasa de descuento que iguala a cero el $VAN$ de esa operación (es decir, la $TIR$ desde el punto de vista de quien devuelve el dinero):

$$
0 = A - \frac{Q_1}{1 + k_f} - \frac{Q_2}{(1 + k_f)^2} - \dots - \frac{Q_n}{(1 + k_f)^n}
$$

### 2.1 Préstamos y empréstitos

Aquí $A$ es el principal recibido **neto de gastos** (descontando comisiones iniciales) y $Q_i$ son las cuotas de devolución más intereses. Si no hay gastos de intermediación ni impuestos, la emisión y reembolso se hacen por el nominal y los intereses son anuales, el coste $k_i$ coincide directamente con el tipo de interés nominal $i$.

* **Sistema americano**: cada año se pagan solo los intereses ($iA$) y en el último año se devuelve todo el principal junto con el último interés:

  $$
  A \; / \; -iA \; / \; -iA \; / \; \dots \; / \; -(iA + A) \implies 0 = A - iA\,a_{n\rceil k_i} - \frac{A}{(1+k_i)^n}
  $$

* **Sistema de cuotas constantes (francés)**: todos los períodos se paga una misma cuota fija $Q$ (al principio la mayor parte de $Q$ son intereses y poco capital; al final casi todo es devolución de principal):

  $$
  A \; / \; -Q \; / \; -Q \; / \; \dots \; / \; -Q \implies 0 = A - Q\,a_{n\rceil k_i}
  $$

*(Recuerda que $a_{n\rceil k_i} = \dfrac{1 - (1+k_i)^{-n}}{k_i}$ es el factor de actualización de una renta constante de $n$ términos al tipo $k_i$.)*

* **Préstamo francés con cuotas subanuales desde la TAE** ($m$ cuotas al año, p. ej., $m = 4$ trimestral o $m = 12$ mensual, durante $n$ años $\Rightarrow N = m\cdot n$ cuotas):
  1. Tipo efectivo del subperíodo equivalente a la TAE: $i_m = (1 + \text{TAE})^{1/m} - 1$.
  2. Cuota constante subanual: $Q = A\cdot \dfrac{i_m}{1 - (1 + i_m)^{-N}}$.
  3. **Desglose de cada cuota $t$** (partiendo de capital vivo inicial $C_0 = A$):
     $I_t = C_{t-1}\cdot i_m \text{ (intereses)}, \qquad A_t = Q - I_t \text{ (devolución de principal)}, \qquad C_t = C_{t-1} - A_t \text{ (capital vivo)}$

### 2.2 Efecto de los impuestos y de la inflación

* **Impuestos (ahorro fiscal de la deuda)**: en el Impuesto sobre Sociedades (tipo impositivo $t$), los intereses y gastos financieros son **fiscalmente deducibles**. Por cada euro pagado de intereses, Hacienda nos cobra $t$ euros menos de impuestos, así que el coste efectivo neto se reduce a:

  $$
  k_i' = k_i(1 - t)
  $$

* **Inflación ($g$)**: cuando los precios suben, el dinero que devolvemos en el futuro vale menos que el que recibimos hoy; por tanto, la inflación favorece al deudor y perjudica al acreedor. La relación entre el **coste aparente ($k_A$)** y el **coste real ($k_R$)** es:

  $$
  k_R = \frac{k_A - g}{1 + g}
  $$

* **Cálculo según valores de mercado**: si una obligación cotiza en bolsa al precio $P_i$ y promete unos pagos futuros $Q_1, \dots, Q_n$, su coste implícito $k_i$ se obtiene resolviendo:

  $$
  P_i = \sum_{t=1}^{n} \frac{Q_t}{(1 + k_i)^t}
  $$

***

## 3. El coste del crédito comercial

Muchas veces un proveedor nos ofrece pagar en $D$ días el importe nominal $C$, o pagar hoy con un **descuento por pronto pago $s$**. Aunque parezca financiación «gratis», renunciar a ese descuento tiene un coste financiero oculto muy alto:

* **Precio al contado** (el verdadero valor del producto): $C(1 - s)$.
* **Coste financiero por aplazar $D$ días**: el descuento que dejamos de aprovechar, $sC$.
* **Tipo de interés en el período de $D$ días** ($h$):

  $$
  h = \frac{sC}{C(1 - s)} = \frac{s}{1 - s}
  $$

Para compararlo con otras fuentes anuales, hay que anualizar $h$ usando capitalización compuesta sobre el **año comercial de 360 días**:

:::note[Procedimiento correcto vs. incorrecto (y ojo al año de 360 días)]


* **Incorrecto** (interés simple): $\dfrac{360}{D} h = \dfrac{360}{D}\cdot \dfrac{s}{1-s}$.
* **Correcto** (tasa anual equivalente compuesta $k_c$): $k_c = (1 + h)^{360/D} - 1$.

**Nota de examen**: en el crédito comercial (Tema 8) se emplea el **año comercial de 360 días**, a diferencia de los períodos medios de maduración del [Tema 6](/apuntes/01_semestre/04_gei_gestion_empresas/01_temario/tema-6-elementos-financieros), donde se utilizan **365 días**.

:::

* **Efecto fiscal con impuestos**: al aplazar el pago, pagamos el importe completo $C$ en lugar de $C(1-s)$; es decir, el descuento perdido $s \cdot C$ aumenta el gasto deducible, reduce la base imponible en $s \cdot C$ y genera un ahorro de impuestos de $s \cdot C \cdot t$. Por tanto, el coste neto tras impuestos es $sC(1-t)$, el tipo neto del período es:

  $$
  h' = \frac{sC(1 - t)}{C(1 - s)} = \frac{s(1 - t)}{1 - s} = h(1 - t)
  $$

  y la **tasa anual equivalente neta** es $k_c' = (1 + h')^{360/D} - 1$.

:::note[Mini-ejemplo numérico: crédito comercial]
Un proveedor factura $C = 1\,000\,€$ a $D = 60$ días, pero ofrece un descuento por pronto pago del $s = 2\%$ ($0{,}02$). El Impuesto de Sociedades es $t = 25\%$ ($0{,}25$).

1. **Sin impuestos**: si pagas hoy abonas $1\,000(1 - 0{,}02) = 980\,€$. Aplazar 60 días cuesta $20\,€$ sobre $980\,€$:
   $h = \frac{0{,}02}{1 - 0{,}02} \approx 0{,}020408 \;(2{,}04\% \text{ en 60 días})$
   $k_c = (1 + 0{,}020408)^{360/60} - 1 = (1{,}020408)^6 - 1 \approx 0{,}1289 \;(12{,}89\% \text{ anual})$
2. **Con impuestos ($t = 25\%$)**: el descuento perdido de $20\,€$ ahorra $20 \cdot 0{,}25 = 5\,€$ de impuestos, así que el coste neto es $15\,€$:
   $h' = h(1 - 0{,}25) = 0{,}020408 \cdot 0{,}75 \approx 0{,}015306$
   $k_c' = (1 + 0{,}015306)^6 - 1 \approx 0{,}0954 \;(9{,}54\% \text{ anual neto})$
   Fíjate en la lección práctica: ¡renunciar a un pequeño 2% a 60 días equivale a pedir un préstamo al 12,89% bruto!

:::

***

## 4. Coste de las acciones y de la autofinanciación

### 4.1 Emisión de acciones

A diferencia de un préstamo, las acciones no vencen nunca (tienen duración ilimitada) y remuneran al socio mediante dividendos $d_t$. Si los accionistas exigen una rentabilidad $k_e$, el precio actual de la acción $P_e$ es el valor actualizado de todos sus dividendos futuros:

$$
P_e = \sum_{t=1}^{\infty} \frac{d_t}{(1 + k_e)^t}
$$

Si el dividendo anual es constante ($d_t = d$), la serie geométrica infinita se simplifica a:

$$
P_e = \frac{d}{k_e} \implies k_e = \frac{d}{P_e}
$$

Si los dividendos crecen indefinidamente a una tasa anual constante $g$ ($d_t = d_1(1 + g)^{t-1}$, con $g < k_e$), se aplica el **modelo de Gordon-Shapiro**:

$$
P_0 = \frac{d_1}{k_e - g} \implies k_e = \frac{d_1}{P_0} + g \qquad\qquad \text{y en el año } 1:\; P_1 = P_0(1 + g)
$$

*(Si el enunciado da el dividendo recién repartido $d_0$, el del próximo año es $d_1 = d_0(1 + g)$.)*

:::note[¿Por qué la emisión de acciones es más cara que la deuda?]


1. Las acciones **no garantizan** pago de dividendos ni devolución del capital (mayor riesgo para el inversor, que exige mayor rentabilidad).
2. En caso de **quiebra**, primero cobran los acreedores y solo el remanente va a los accionistas.
3. La cotización de las acciones **oscila mucho más** que la de las obligaciones.
4. Los intereses de las deudas son **gastos deducibles**, mientras que los dividendos son reparto de beneficios (no reducen impuestos).

:::

### 4.2 Autofinanciación y política de dividendos

La **autofinanciación** (beneficios retenidos en reservas) no es dinero «gratuito», porque tiene un coste de oportunidad para el accionista. Supongamos que la empresa obtiene $m$ u.m. de beneficio por acción:

* **Si los reparte**: la riqueza del accionista es $R = P_e + m = \dfrac{d}{k_e} + m$.
* **Si los retiene** para invertirlos internamente a una rentabilidad $r$: el dividendo futuro crece en $r \cdot m$, por lo que la nueva riqueza del accionista es $R' = \dfrac{d + r\cdot m}{k_e}$.

Comparando ambas opciones:

$$
R' \ge R \iff \frac{d + rm}{k_e} \ge \frac{d}{k_e} + m \iff r \ge k_e
$$

* **Conclusión clave**: el **coste de los recursos propios es independiente de su procedencia** ($k_e$, tanto si vienen de nuevas acciones como de beneficios retenidos).
* **Política óptima de dividendos**: repartir beneficios siempre que la rentabilidad esperada de las inversiones de la empresa ($r$) sea inferior a la requerida por los accionistas ($k_e$). Si $r > k_e$, conviene retenerlos e invertirlos en la empresa.
* **Políticas prácticas de dividendos**: dividendo nominal constante; dividendo real constante; coeficiente de reparto estable $b$; combinaciones flexibles; y dividendos variables según necesidades de inversión.

***

## 5. El Coste Medio Ponderado del Capital ($WACC$ / $k_0$)

Cuando la empresa combina deuda y recursos propios, el coste global de su financiación es la media aritmética ponderada de ambos costes, usando como pesos sus **valores de mercado** (no los valores contables):

$$
k_0 = \frac{k_e S + k_i' B}{S + B}
$$

donde:

* $S$: valor de mercado de los recursos propios.
* $k_e$: coste de los recursos propios (sin ajuste fiscal).
* $B$: valor de mercado de los recursos ajenos.
* $k_i'$: coste anual de los recursos ajenos **neto de impuestos**.

### Cuadro resumen: ¿qué fuente ajusta por $(1 - t)$ y cuál no?

| Fuente de financiación      | ¿Ajusta por $(1 - t)$? | Motivo fiscal                                                | Fórmula de coste neto                          |
| --------------------------- | ---------------------- | ------------------------------------------------------------ | ---------------------------------------------- |
| **Préstamos y empréstitos** | **Sí**                 | Los intereses y gastos financieros son gasto deducible.      | $k_i' = k_i(1 - t)$                            |
| **Crédito comercial**       | **Sí**                 | El descuento perdido aumenta el gasto deducible en $sC$.     | $h' = h(1 - t)$, $k_c' = (1 + h')^{360/D} - 1$ |
| **Emisión de acciones**     | **No**                 | Los dividendos son reparto de beneficio, no gasto deducible. | $k_e = d / P_e$ (div. constante)               |
| **Autofinanciación**        | **No**                 | Mismo coste de oportunidad que las acciones ($k_e$).         | $k_e$                                          |

:::note[Mini-ejemplo numérico: cálculo del WACC ( $k_0$)]
Una empresa informática se financia con acciones cuyo valor de mercado es $S = 600\,000\,€$ (exigen $k_e = 12\%$) y con deuda bancaria por valor de $B = 400\,000\,€$ al $8\%$ de interés anual ($k_i = 0{,}08$). Si el Impuesto de Sociedades es $t = 25\%$:

1. Coste neto de la deuda: $k_i' = 0{,}08 \cdot (1 - 0{,}25) = 0{,}06$ ($6\%$).
2. Coste medio ponderado ($k_0$):
   $k_0 = \frac{0{,}12 \cdot 600\,000 + 0{,}06 \cdot 400\,000}{600\,000 + 400\,000} = \frac{72\,000 + 24\,000}{1\,000\,000} = 0{,}096 \;(9{,}6\%)$
   Cualquier nuevo proyecto de inversión de la empresa deberá ofrecer una $TIR > 9{,}6\%$ (y un $VAN > 0$ descontando al $9{,}6\%$) para crear valor.

:::

***

## 6. El coste del capital y la selección de inversiones *(Epígrafe oficial 8.12)*

El **coste del capital ($k_0$ o WACC)** representa el **coste de oportunidad del capital**: la rentabilidad mínima que los inversores (accionistas y acreedores) podrían obtener en alternativas de riesgo equivalente. Por tanto:

* **Siempre se mide a coste actual / de oportunidad de mercado, nunca a coste histórico**: para evaluar decisiones presentes importa lo que costaría obtener financiación **hoy** en el mercado (tipos de interés y cotizaciones actuales), no el interés pactado en préstamos antiguos ni el valor contable histórico.
* Actúa como **tasa de descuento ($k$)** en el criterio del **$VAN$** y como **umbral mínimo** en el criterio de la **$TIR$**.
* Solo se aceptan proyectos con $TIR > k_0$ ($\iff VAN(k_0) > 0$): aceptar proyectos con rentabilidad inferior a $k_0$ destruye valor para la empresa aunque tengan beneficio contable positivo.
* Al evaluar proyectos de **riesgo distinto** al promedio de la empresa, debe ajustarse la tasa de corte sumando o restando la prima de riesgo correspondiente en lugar de aplicar mecánicamente $k_0$.
