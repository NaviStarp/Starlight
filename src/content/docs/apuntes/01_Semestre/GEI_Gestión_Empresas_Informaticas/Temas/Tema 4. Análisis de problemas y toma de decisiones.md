---
title: Tema 4. Análisis de problemas y toma de decisiones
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
  - decisiones
  - incertidumbre
  - probabilidad
  - bayes
  - informacion
---

# Tema 4. Análisis de problemas y toma de decisiones

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen Tema 04.pdf`.
:::

***

## 1. Modelización y ambientes de decisión

### 1.1 Modelización

La **modelización** es una representación simplificada de la realidad que facilita la comprensión y descripción del objeto representado. Clasificación de los modelos:

| Criterio                      | Tipos                                                                                                                                                                     |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Naturaleza de los sucesos** | **Objetivos** (sucesos experimentables objetivamente) vs. **Subjetivos** (informales, basados en la intuición).                                                           |
| **Finalidad / método**        | **Analíticos** (obtienen soluciones; ej. modelos de optimización) vs. **De simulación** (representaciones simplificadas sobre las que se opera para estudiar el sistema). |
| **Variable tiempo**           | **Estáticos** (no usan la variable tiempo) vs. **Dinámicos** (el tiempo es variable o parámetro).                                                                         |
| **Conocimiento de los datos** | **Deterministas** (datos conocidos con certeza) vs. **Probabilísticos** (uno o varios datos se conocen en términos de probabilidad).                                      |

### 1.2 Ambientes de decisión

Los **estados de la naturaleza** son los sucesos de los que depende el resultado de la decisión y sobre los que el decisor apenas puede influir. Según la **información disponible**, se distinguen cuatro ambientes (de mayor a menor información):

1. **Certeza**: se conocen con absoluta seguridad los estados de la naturaleza que se presentarán.
2. **Riesgo**: no se sabe qué estado se presentará, pero sí cuáles pueden presentarse y la **probabilidad** de cada uno.
3. **Incertidumbre estructurada**: se conocen los posibles estados de la naturaleza, pero **no sus probabilidades**.
4. **Incertidumbre no estructurada**: ni siquiera se conocen los posibles estados de la naturaleza (la decisión se basa en la mera intuición si no se puede obtener información).

:::note[Proceso de aprendizaje]
El paso de un ambiente con menor información a otro con mayor información mediante la obtención de datos se denomina **proceso de aprendizaje**.
:::

***

## 2. Criterios de decisión en incertidumbre estructurada

:::note[Estrategia dominada]
Independientemente del criterio empleado, una estrategia se dice **dominada** si es peor que otra en **cualquier** estado de la naturaleza (puede descartarse de inmediato).
:::

Sea una matriz de decisión con alternativas $E_i$ y estados de la naturaleza $S_j$:

| Criterio                                            | Supuesto / Regla                                                                                                                           | Si son **beneficios** (favorables)                                                             | Si son **costes** (desfavorables)                                                              |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Laplace** (racionalista o de igual verosimilitud) | Todos los estados son equiprobables ($1/n$).                                                                                               | Elegir la alternativa con **mayor media**.                                                     | Elegir la alternativa con **menor media**.                                                     |
| **Optimista**                                       | Se presentará el estado más favorable para el decisor.                                                                                     | **Maxi-max**: máximo de los máximos de cada fila.                                              | **Mini-min**: mínimo de los mínimos de cada fila.                                              |
| **Wald (Pesimista)**                                | Se presentará el estado más desfavorable para el decisor.                                                                                  | **Maxi-min**: máximo de los mínimos de cada fila.                                              | **Mini-max**: mínimo de los máximos de cada fila.                                              |
| **Hurwicz** (optimismo parcial)                     | Compromiso ponderado mediante un coeficiente de optimismo $\alpha \in [0, 1]$ ($\alpha=1$ es optimista; $\alpha=0$ es pesimista).          | $\max_i \big[\alpha \cdot \max_j(r_{ij}) + (1-\alpha)\cdot \min_j(r_{ij})\big]$                | $\min_i \big[\alpha \cdot \min_j(c_{ij}) + (1-\alpha)\cdot \max_j(c_{ij})\big]$                |
| **Savage** (mínimo pesar)                           | Se construye la **matriz de pesares** (diferencia respecto al mejor resultado de cada estado/columna) y se evita el mayor arrepentimiento. | Pesar: $P_{ij} = \max_k(r_{kj}) - r_{ij}$.<br/>Elegir **mini-max** sobre la matriz de pesares. | Pesar: $P_{ij} = c_{ij} - \min_k(c_{kj})$.<br/>Elegir **mini-max** sobre la matriz de pesares. |

***

## 3. Teoría de los juegos de estrategia

Estudia situaciones en las que el resultado no solo depende de la decisión propia, sino también de las decisiones de otros agentes.

### 3.1 Clasificación de los juegos

* **Número de participantes**.
* **Ganancia total conjunta**: de **suma cero** (lo que gana uno lo pierde el otro) o de **suma no nula** (de suma constante o variable).
* **Número de jugadas**.
* **Información disponible** por los participantes.
* **Elementos que intervienen**: **estrategia pura** (solo interviene la actuación del jugador) o **estrategia mixta** (interviene algún elemento aleatorio / probabilidades).

### 3.2 Juego rectangular

Es un juego de **dos personas y suma nula**, representado por una matriz rectangular de pagos. Su solución consiste en hallar las mejores estrategias de ambos jugadores y el **valor del juego** (lo que gana un jugador y pierde el otro).

* Si el **maxi-min** del ganador coincide con el **mini-max** del perdedor, existe un **punto de silla** (solución en estrategias puras).

***

## 4. Probabilidad, riesgo y análisis bayesiano

### 4.1 Probabilidad básica

* **Definición clásica (Laplace)**: entre $n$ casos igualmente factibles, si $S$ aparece en $h$ casos:

  $$
  P(S) = \frac{h}{n}
  $$

* **Concepción frecuencial u objetivista**: límite de la frecuencia relativa cuando el número de observaciones tiende a infinito.

* **Suceso compuesto ($S \cap T$)**:

  $$
  P(S \cap T) = P(T)\,P(S \mid T) = P(S)\,P(T \mid S)
  $$

  Si $S$ y $T$ son **independientes**: $P(S \mid T) = P(S)$ y $P(T \mid S) = P(T)$, luego $P(S \cap T) = P(S)P(T)$.

* **Sucesos mutuamente excluyentes**: no pueden darse juntos, $P(S \cap T) = 0$.

* **Unión de sucesos**:

  $$
  P(S \cup T) = P(S) + P(T) - P(S \cap T)
  $$

### 4.2 Variables aleatorias y medidas características

Una **variable aleatoria** $x$ toma valores $x_i$ con probabilidades $p_i$ ($i = 1, \dots, n$). Al conjunto de sus valores y probabilidades se le llama **distribución de probabilidad** (representable mediante histogramas).

* **Esperanza matemática**:

  $$
  E(x) = \sum_{i=1}^{n} x_i p_i = \bar{x}
  $$

* **Varianza**:

  $$
  \sigma^2(x) = \sum_{i=1}^{n} (x_i - \bar{x})^2 p_i
  $$

* **Desviación típica**:

  $$
  \sigma(x) = \sqrt{\sigma^2(x)}
  $$

* **Coeficiente de variación** (riesgo relativo por unidad de rendimiento esperado):

  $$
  CV(x) = \frac{\sigma(x)}{E(x)}
  $$

### 4.3 Análisis bayesiano (Teorema de Bayes)

Sean $S_1, \dots, S_n$ sucesos disjuntos (partición) y $T$ un suceso que puede producirse si ocurre algún $S_i$:

$$
P(S_i \mid T) = \frac{P(T \mid S_i)\,P(S_i)}{P(T)} = \frac{P(T \mid S_i)\,P(S_i)}{\sum_{k=1}^{n} P(T \mid S_k)\,P(S_k)}
$$

***

## 5. Determinación del grado de confianza (Distribución Normal)

Se distinguen variables **discretas** (toman ciertos valores aislados) y **continuas** (pueden tomar infinitos valores en un intervalo).

### 5.1 Distribución Normal $x \sim N\big(E(x), \sigma(x)\big)$

* Simétrica con forma de **campana de Gauss**; su esperanza $E(x)$ está en el centro.
* En una variable continua, el área (probabilidad) de un punto individual es nula ($P(X = x_0) = 0$; en los apuntes del temario se expresa coloquialmente como «infinitesimal»); la probabilidad de un intervalo es el **área bajo la curva** en ese intervalo.
* Queda completamente definida por su esperanza y su varianza/desviación típica.

### 5.2 Teorema Central del Límite (TCL) y tipificación

Si una variable $x = x_1 + x_2 + \dots + x_n$ es suma de un gran número de variables independientes con media y varianza finitas, $x$ sigue una distribución normal con:

$$
E(x) = \sum_{i=1}^{n} E(x_i) \qquad \text{y (por independencia)} \qquad \sigma^2(x) = \sum_{i=1}^{n} \sigma^2(x_i)
$$

Para usar las tablas de la **distribución normal estandarizada o tipificada** $\xi \sim N(0, 1)$, se tipifica la variable:

$$
\xi = \frac{x - E(x)}{\sigma(x)}
$$

***

## 6. Teoría de la información

### 6.1 Medida de la información de un suceso

La información $h(P)$ que aporta la ocurrencia de un suceso de probabilidad $P$ es mayor cuanto mayor es la sorpresa, y cumple cinco propiedades: decreciente con $P$, tiende a $\infty$ cuando $P \to 0$, nula para un suceso seguro ($h(1) = 0$), continua y aditiva para sucesos independientes.

$$
h(P) = \log\left(\frac{1}{P}\right) = -\log P
$$

| Base del logaritmo        | Unidad de información |
| ------------------------- | --------------------- |
| **Neperiano** ($\ln$)     | **Nit**               |
| **Decimal** ($\log_{10}$) | **Hartley**           |
| **Binario** ($\log_2$)    | **Bit**               |

### 6.2 Entropía, contenido informativo e información de canal

* **Entropía o desorden del sistema ($H$)**: para $n$ sucesos complementarios y mutuamente excluyentes:

  $$
  H = \sum_{i=1}^{n} P_i \, h(P_i) = -\sum_{i=1}^{n} P_i \log P_i \ge 0
  $$

  * **Mínima ($H = 0$)**: cuando solo uno de los sucesos es posible ($P_k = 1$, resto $0$).
  * **Máxima ($H = \log n$)**: cuando todos los sucesos son equiprobables ($P_i = 1/n$).

* **Contenido informativo de un mensaje**: variación de la información cuando un mensaje cambia la probabilidad de $S_j$ de $P_j$ a $Q_j$:

  $$
  h(P_j) - h(Q_j) = \log\left(\frac{Q_j}{P_j}\right)
  $$

* **Información de canal** (para un conjunto de mensajes):

  $$
  I(Q : P) = \sum_{j=1}^{n} Q_j \log\left(\frac{Q_j}{P_j}\right)
  $$
