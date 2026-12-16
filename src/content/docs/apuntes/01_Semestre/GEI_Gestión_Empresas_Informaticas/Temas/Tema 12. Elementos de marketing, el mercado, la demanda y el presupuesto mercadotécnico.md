---
title: Tema 12. Elementos de marketing, el mercado, la demanda y el presupuesto
  mercadotécnico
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
  - marketing
  - mercados
  - demanda
  - elasticidad
  - presupuesto
  - markov
---

# Tema 12. Elementos de marketing, el mercado, la demanda y el presupuesto mercadotécnico

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen Tema 12.pdf`.
:::

***

## 1. Concepto de marketing y orientaciones de la empresa

El **marketing** comprende el conjunto de actividades que dirigen el flujo de bienes y servicios del productor al consumidor. La empresa crea cuatro tipos de utilidad:

* **Utilidad de forma**: creada por **producción** al transformar materias primas en productos terminados.
* **Utilidad de tiempo**: poner el producto a disposición del consumidor **cuando** desea adquirirlo.
* **Utilidad de lugar**: poner el producto a disposición del consumidor **donde** desea adquirirlo.
* **Utilidad de propiedad**: transferir el dominio del vendedor al comprador.

### Orientaciones empresariales

1. **Orientación a la producción**: fabricar productos de calidad a bajo coste (vender es secundario).
2. **Orientación a las ventas**: además de producir bien y barato, realizar el esfuerzo comercial para vender.
3. **Orientación a los consumidores**: averiguar qué desean para producirlo y ofrecerlo con beneficio.
4. **Orientación a la competencia**: lograr ventajas sobre los competidores.
5. **Orientación al cliente**: el cliente se convierte en el centro de toda la organización.
6. **Orientación social**: procurar la satisfacción y bienestar a largo plazo de clientes y sociedad.

***

## 2. El marketing como función empresarial y el *marketing-mix*

El marketing interactúa con **producción** y **finanzas** (las perspectivas de mercado y el plan de marketing fijan el objetivo de ventas y gastos de marketing $\rightarrow$ plan de producción $\rightarrow$ necesidades financieras y plan financiero). Las decisiones actuales requieren un **método científico** (Objetivos $\leftrightarrow$ Información y previsiones $\rightarrow$ Alternativas $\rightarrow$ Pruebas $\rightarrow$ Toma de decisión $\rightarrow$ Ejecución $\rightarrow$ Análisis de desviaciones).

### Principios del *marketing-mix*

La mezcla comercial óptima combina **producto**, **distribución**, **promoción/comunicación** y **precio** (partiendo de las necesidades insatisfechas del mercado y de las limitaciones financieras, técnicas y comerciales de la empresa):

* **Principio de restricción en la toma de decisiones**.
* **Principio de interdependencia**.
* **Principio de secuencia**.
* **Principio de retroacción**.
* **Principio de control**.

***

## 3. Clases de mercados

### 3.1 Según el número de oferentes y demandantes

| Demandantes / Oferentes | Muchos                              | Pocos                  | Uno                 |
| ----------------------- | ----------------------------------- | ---------------------- | ------------------- |
| **Muchos**              | Competencia perfecta                | Oligopolio             | Monopolio           |
| **Pocos**               | Oligopsonio (oligopolio de demanda) | Oligopolio (bilateral) | Monopolio           |
| **Uno**                 | Monopsonio (monopolio de demanda)   | Monopsonio limitado    | Monopolio bilateral |

### 3.2 Según otros criterios

| Criterio                                | Tipos de mercado                                                       |
| --------------------------------------- | ---------------------------------------------------------------------- |
| **Grado de elaboración del producto**   | Productos primarios, semielaborados, bienes manufacturados, servicios. |
| **Perspectiva temporal**                | Pasado, presente, futuro.                                              |
| **Posibilidad de expansión**            | Actual, potencial, tendencial.                                         |
| **Adquirentes**                         | Mayoristas, minoristas, consumidores.                                  |
| **Características y motivos de compra** | De consumo, industriales.                                              |

***

## 4. Funciones de demanda, elasticidades y optimización a corto plazo

A **corto plazo**, el producto y la distribución son fijos; la demanda ($q$) depende del **precio ($p$)**, la **venta personal ($F$)** y las **variables promocionales ($A$)**.

### 4.1 Elasticidades

$$
l_F = \frac{\partial q}{\partial F}\cdot \frac{F}{q} \approx \frac{\Delta q}{\Delta F}\cdot \frac{F}{q} \qquad l_A = \frac{\partial q}{\partial A}\cdot \frac{A}{q} \approx \frac{\Delta q}{\Delta A}\cdot \frac{A}{q} \qquad l_p = -\frac{\partial q}{\partial p}\cdot \frac{p}{q} \approx -\frac{\Delta q}{\Delta p}\cdot \frac{p}{q}
$$

### 4.2 Optimización en competencia monopolística

Para maximizar el beneficio $B = p\cdot q - c_v\cdot q - C_F - A - F$:

* **Precio óptimo** ($l_p > 1$):

  $$
  p_{\text{opt}} = \frac{l_p}{l_p - 1}\,c_v
  $$

* **Gasto óptimo en fuerza de ventas**:

  $$
  F_{\text{opt}} = (p - c_v)\cdot q \cdot l_F
  $$

* **Gasto óptimo en promoción**:

  $$
  A_{\text{opt}} = (p - c_v)\cdot q \cdot l_A
  $$

* **Con restricción presupuestaria** ($M = A + F$): lagrangiano $Z = B + \lambda(M - A - F)$.

* **Reparto territorial del presupuesto ($E$)** entre dos territorios $A$ y $B$: $Z = q_A(E_A) + q_B(E_B) + \lambda(E - E_A - E_B)$.

***

## 5. Control del presupuesto mercadotécnico (desviaciones)

Denotando con $r$ los valores reales y con $s$ los estimados, la desviación total en beneficio neto ($BN$) con $C_F$ constantes coincide con la del beneficio bruto ($BB = q \cdot m$, siendo $m = p - c_v$):

$$
DT = BN_r - BN_s = BB_r - BB_s = q_r m_r - q_s m_s = \underbrace{q_r(m_r - m_s)}_{DM\text{ (en m\'argenes)}} + \underbrace{m_s(q_r - q_s)}_{DQ\text{ (en cantidades)}}
$$

* **Descomposición de la desviación en márgenes ($DM$)**:

  $$
  DM = \underbrace{q_r(p_r - p_s)}_{DP\text{ (en precios)}} + \underbrace{q_r(c_{vs} - c_{vr})}_{DC\text{ (en costes variables)}}
  $$

* **Descomposición de la desviación en cantidades ($DQ$)**: si $Q$ son las ventas totales del mercado y $t$ la cuota ($q = t\cdot Q$):

  $$
  DQ = \underbrace{m_s Q_r (t_r - t_s)}_{DK\text{ (en cuotas)}} + \underbrace{m_s t_s (Q_r - Q_s)}_{DG\text{ (en tama\~no global del mercado)}}
  $$

***

## 6. Estimación y previsión de la demanda y cuotas de mercado

### 6.1 Modelos de previsión de demanda

* Según horizonte: corto, medio y largo plazo. Según datos: basados en **opiniones**, de **extrapolación histórica** y **explicativos**.
* **Extrapolación**: regresión lineal ($V_t = \alpha + \beta t + \epsilon_t$), **medias móviles** (suavizan variaciones accidentales), exponencial, etc. En las ventas se distinguen cuatro componentes: **tendencia**, **variaciones estacionales/periódicas**, **variaciones cíclicas** y **variaciones accidentales**.
* **Modelos explicativos** (variables explicativas: **exógenas** —no controlables— y **de acción** —controlables—):

  $$
  V_t = \alpha + \beta_1 X_{1t} + \dots + \beta_n X_{nt} + \epsilon_t
  $$

  En **regresión simple** ($V_t = \alpha + \beta X_t + \epsilon_t$) por mínimos cuadrados ($\min \sum \epsilon_t^2$):

  $$
  \beta = \frac{\sum_{t=1}^m V_t X_t - m\bar{V}\bar{X}}{\sum_{t=1}^m X_t^2 - m\bar{X}^2} = \frac{\operatorname{cov}(V_t, X_t)}{\sigma^2(X_t)} \qquad\qquad \alpha = \bar{V} - \beta \bar{X}
  $$

  * **Coeficiente de determinación simple** ($R^2$, denotado $r$ en las diapositivas):

    $$
    R^2 = \frac{\sigma^2(V_t) - \sigma^2(\epsilon_t)}{\sigma^2(V_t)}
    $$

  * **Coeficiente de correlación simple** *(con el signo de $\beta$)*:

    $$
    \rho = \pm\sqrt{R^2} = \frac{\beta\,\sigma(X_t)}{\sigma(V_t)} = \frac{\operatorname{cov}(V_t, X_t)}{\sigma(X_t)\,\sigma(V_t)}
    $$

### 6.2 Previsión de cuotas de mercado (Cadenas de Markov)

La **cuota de mercado** es la proporción del mercado total obtenida por una marca/producto. El **vector de estado** inicial es $P(0) = \big(p_1(0), p_2(0), \dots, p_N(0)\big)$.

Si $p_{ij}$ es la probabilidad/proporción de consumidores que pasan de la marca $i$ a la $j$ en el período siguiente (matriz de transición $M = (p_{ij})$):

$$
Q(1) = P(0)\cdot M \qquad\qquad q_j(1) = \sum_{i=1}^{N} p_i(0)\,p_{ij}
$$

Si la matriz $M$ es estacionaria: $Q(n) = Q(n-1)\cdot M = P(0)\cdot M^n$. Si existe $\lim_{n\to\infty} M^n$, la cadena es **asintóticamente ergódica** y converge a un estado estacionario $L = (\lambda_1, \dots, \lambda_N)$ que satisface:

$$
L = L \cdot M \qquad \text{(junto con } \sum_{i=1}^N \lambda_i = 1\text{)}
$$
