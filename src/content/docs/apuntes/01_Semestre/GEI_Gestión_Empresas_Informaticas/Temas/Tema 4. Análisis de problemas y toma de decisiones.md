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

:::note[¿De qué va este tema?]
Este tema nos da la caja de herramientas matemática para decidir cuando el futuro no está claro: desde criterios sin probabilidades (incertidumbre) y teoría de juegos frente a rivales, hasta decisiones bajo riesgo con Bayes, la campana de Gauss y cuánto vale la información en bits o nits.

🎧 [Podcast EP04](/apuntes/01_semestre/gei_gestión_empresas_informaticas/podcast/ep04---análisis-de-problemas-y-toma-de-decisiones) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/gei_gestión_empresas_informaticas/notas/guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/gei_gestión_empresas_informaticas/moc)

:::

**Fuente base:** Apuntes elaborados a partir de `Resumen Tema 04.pdf`.

***

## 1. Modelización y ambientes de decisión

### 1.1 Modelización

La **modelización** es una representación simplificada de la realidad que facilita la comprensión y descripción del objeto representado (como un mapa de metro: elimina calles y edificios para que veas rápido qué línea coger). Clasificación de los modelos:

| Criterio                      | Tipos                                                                                                                                                                     |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Naturaleza de los sucesos** | **Objetivos** (sucesos experimentables objetivamente) vs. **Subjetivos** (informales, basados en la intuición).                                                           |
| **Finalidad / método**        | **Analíticos** (obtienen soluciones; ej. modelos de optimización) vs. **De simulación** (representaciones simplificadas sobre las que se opera para estudiar el sistema). |
| **Variable tiempo**           | **Estáticos** (no usan la variable tiempo) vs. **Dinámicos** (el tiempo es variable o parámetro).                                                                         |
| **Conocimiento de los datos** | **Deterministas** (datos conocidos con certeza) vs. **Probabilísticos** (uno o varios datos se conocen en términos de probabilidad).                                      |

### 1.2 Ambientes de decisión

Los **estados de la naturaleza** son los sucesos de los que depende el resultado de la decisión y sobre los que el decisor apenas puede influir (por ejemplo, que mañana llueva o haga sol, o que el mercado suba o baje). Según la **información disponible**, se distinguen cuatro ambientes (de mayor a menor información):

1. **Certeza**: se conocen con absoluta seguridad los estados de la naturaleza que se presentarán.
2. **Riesgo**: no se sabe qué estado se presentará, pero sí cuáles pueden presentarse y la **probabilidad** de cada uno.
3. **Incertidumbre estructurada**: se conocen los posibles estados de la naturaleza, pero **no sus probabilidades**.
4. **Incertidumbre no estructurada**: ni siquiera se conocen los posibles estados de la naturaleza (la decisión se basa en la mera intuición si no se puede obtener información).

:::note[Proceso de aprendizaje]
El paso de un ambiente con menor información a otro con mayor información mediante la obtención de datos se denomina **proceso de aprendizaje**.
:::

***

## 2. Criterios de decisión en incertidumbre estructurada

Cuando conoces los posibles escenarios pero no tienes ni idea de sus probabilidades, cada criterio refleja una «personalidad» distinta del decisor (prudente, lanzado, equilibrado o con miedo a arrepentirse).

:::note[Estrategia dominada]
Independientemente del criterio empleado, una estrategia se dice **dominada** si es peor que otra en **cualquier** estado de la naturaleza (puede descartarse de inmediato).
:::

Sea una matriz de decisión con alternativas $E_i$ y estados de la naturaleza $S_j$:

| Criterio                                            | Supuesto / Regla                                                                                                                    | Si son **beneficios** (favorables)                                                             | Si son **costes** (desfavorables)                                                              |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Laplace** (racionalista o de igual verosimilitud) | Todos los estados son equiprobables ($1/n$).                                                                                        | Elegir la alternativa con **mayor media**.                                                     | Elegir la alternativa con **menor media**.                                                     |
| **Optimista**                                       | Se presentará el estado más favorable para el decisor.                                                                              | **Maxi-max**: máximo de los máximos de cada fila.                                              | **Mini-min**: mínimo de los mínimos de cada fila.                                              |
| **Wald (Pesimista)**                                | Se presentará el estado más desfavorable para el decisor.                                                                           | **Maxi-min**: máximo de los mínimos de cada fila.                                              | **Mini-max**: mínimo de los máximos de cada fila.                                              |
| **Hurwicz** (optimismo parcial)                     | Compromiso ponderado mediante un coeficiente de optimismo $\alpha \in [0, 1]$ ($\alpha=1$ es optimista; $\alpha=0$ es pesimista).   | $\max_i \big[\alpha \cdot \max_j(r_{ij}) + (1-\alpha)\cdot \min_j(r_{ij})\big]$                | $\min_i \big[\alpha \cdot \min_j(c_{ij}) + (1-\alpha)\cdot \max_j(c_{ij})\big]$                |
| **Savage** (mínimo pesar)                           | Se construye la **matriz de pesares** (diferencia respecto al mejor resultado de cada columna) y se evita el mayor arrepentimiento. | Pesar: $P_{ij} = \max_k(r_{kj}) - r_{ij}$.<br/>Elegir **mini-max** sobre la matriz de pesares. | Pesar: $P_{ij} = c_{ij} - \min_k(c_{kj})$.<br/>Elegir **mini-max** sobre la matriz de pesares. |

### Mini-ejemplo numérico resuelto ($2 \times 3$, beneficios)

Supón que debes elegir entre dos estrategias ($E_1$ y $E_2$) frente a tres estados de la naturaleza ($S_1, S_2, S_3$) con esta matriz de **beneficios** (en miles de €):

| Alternativa | $S_1$ | $S_2$ | $S_3$ |
| ----------- | ----- | ----- | ----- |
| **$E_1$**   | $100$ | $40$  | $10$  |
| **$E_2$**   | $60$  | $50$  | $30$  |

*(Comprobación previa: ninguna está dominada, pues $E_1$ gana en $S_1$ y $E_2$ gana en $S_2$ y $S_3$).*

1. **Laplace** (media con peso $1/3$ por estado):
   * $E_1$: $(100 + 40 + 10)/3 = 50$
   * $E_2$: $(60 + 50 + 30)/3 \approx 46{,}67$
     $\Rightarrow$ Elige **$E_1$** ($50$).
2. **Optimista (Maxi-max)**:
   * Máximo de $E_1 = 100$; máximo de $E_2 = 60$.
     $\Rightarrow$ Elige **$E_1$** ($100$).
3. **Wald / Pesimista (Maxi-min)**:
   * Mínimo de $E_1 = 10$; mínimo de $E_2 = 30$.
     $\Rightarrow$ Elige **$E_2$** ($30$, protege mejor el peor caso).
4. **Hurwicz** (con $\alpha = 0{,}6$, luego $1 - \alpha = 0{,}4$):
   * $E_1$: $0{,}6 \cdot 100 + 0{,}4 \cdot 10 = 60 + 4 = 64$
   * $E_2$: $0{,}6 \cdot 60 + 0{,}4 \cdot 30 = 36 + 12 = 48$
     $\Rightarrow$ Elige **$E_1$** ($64$).
5. **Savage (mínimo pesar)**:
   * Mejor resultado de cada columna: $S_1 \to 100$, $S_2 \to 50$, $S_3 \to 30$.
   * Matriz de pesares $P_{ij} = \max_k(r_{kj}) - r_{ij}$:
     * $E_1$: $(100-100,\; 50-40,\; 30-10) = (0,\; 10,\; 20) \Rightarrow$ peor pesar $= 20$.
     * $E_2$: $(100-60,\; 50-50,\; 30-30) = (40,\; 0,\; 0) \Rightarrow$ peor pesar $= 40$.
   * Mini-max de los pesares: $\min(20, 40) = 20 \Rightarrow$ Elige **$E_1$**.

***

## 3. Teoría de los juegos de estrategia

Estudia situaciones en las que el resultado no solo depende de la decisión propia, sino también de las decisiones de otros agentes (un rival que piensa en su propio beneficio, no la naturaleza neutral).

### 3.1 Clasificación de los juegos

* **Número de participantes**.
* **Ganancia total conjunta**: de **suma cero** (lo que gana uno lo pierde el otro) o de **suma no nula** (de suma constante o variable).
* **Número de jugadas**.
* **Información disponible** por los participantes.
* **Elementos que intervienen**: **estrategia pura** (solo interviene la actuación del jugador) o **estrategia mixta** (interviene algún elemento aleatorio / probabilidades).

### 3.2 Juego rectangular

Es un juego de **dos personas y suma nula**, representado por una matriz rectangular de pagos. Su solución consiste en hallar las mejores estrategias de ambos jugadores y el **valor del juego** (lo que gana un jugador y pierde el otro).

* Si el **maxi-min** del jugador maximizador (filas) coincide con el **mini-max** del jugador minimizador (columnas), existe un **punto de silla** (solución estable en estrategias puras: ninguno tiene incentivos para cambiar unilateralmente su decisión).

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

* **Esperanza matemática** (el centro de gravedad o valor promedio esperado a largo plazo):

  $$
  E(x) = \sum_{i=1}^{n} x_i p_i = \bar{x}
  $$

* **Varianza** (dispersión cuadrática media respecto a la esperanza):

  $$
  \sigma^2(x) = \sum_{i=1}^{n} (x_i - \bar{x})^2 p_i
  $$

* **Desviación típica** (mide el riesgo absoluto en las mismas unidades que $x$):

  $$
  \sigma(x) = \sqrt{\sigma^2(x)}
  $$

* **Coeficiente de variación** (riesgo relativo por unidad de rendimiento esperado; útil para comparar inversiones de distinto tamaño):

  $$
  CV(x) = \frac{\sigma(x)}{E(x)}
  $$

### 4.3 Análisis bayesiano (Teorema de Bayes)

Sirve para **actualizar probabilidades** cuando aparece una pista o prueba nueva (por ejemplo, un estudio de mercado o un test diagnóstico). Sean $S_1, \dots, S_n$ sucesos disjuntos (partición) y $T$ un suceso que puede producirse si ocurre algún $S_i$:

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

Si una variable $x = x_1 + x_2 + \dots + x_n$ es suma de un gran número de variables independientes con media y varianza finitas, $x$ **tiende a seguir aproximadamente** una distribución normal con:

$$
E(x) = \sum_{i=1}^{n} E(x_i) \qquad \text{y (por independencia)} \qquad \sigma^2(x) = \sum_{i=1}^{n} \sigma^2(x_i)
$$

Para usar una única tabla universal —la **distribución normal estandarizada o tipificada** $\xi \sim N(0, 1)$— convertimos cualquier normal en «unidades de desviación típica desde la media» mediante la tipificación:

$$
\xi = \frac{x - E(x)}{\sigma(x)}
$$

***

## 6. Teoría de la información

### 6.1 Medida de la información de un suceso

La intuición es directa: **cuanto más improbable es un suceso, más sorpresa e información aporta cuando ocurre** (que salga el sol en julio sorprende poco; que nieve en agosto aporta muchísima información). La información $h(P)$ cumple cinco propiedades: decreciente con $P$, tiende a $\infty$ cuando $P \to 0$, nula para un suceso seguro ($h(1) = 0$), continua y aditiva para sucesos independientes.

$$
h(P) = \log\left(\frac{1}{P}\right) = -\log P
$$

| Base del logaritmo        | Unidad de información |
| ------------------------- | --------------------- |
| **Neperiano** ($\ln$)     | **Nit**               |
| **Decimal** ($\log_{10}$) | **Hartley**           |
| **Binario** ($\log_2$)    | **Bit**               |

### 6.2 Entropía, contenido informativo e información de canal

* **Entropía o desorden del sistema ($H$)**: información media esperada (o incertidumbre promedio) para $n$ sucesos complementarios y mutuamente excluyentes:

  $$
  H = \sum_{i=1}^{n} P_i \, h(P_i) = -\sum_{i=1}^{n} P_i \log P_i \ge 0
  $$

  * **Mínima ($H = 0$)**: cuando solo uno de los sucesos es posible ($P_k = 1$, resto $0$; certeza total, cero desorden).
  * **Máxima ($H = \log n$)**: cuando todos los sucesos son equiprobables ($P_i = 1/n$; máxima incertidumbre).

* **Contenido informativo de un mensaje**: variación de la información cuando un mensaje cambia la probabilidad de $S_j$ de $P_j$ (antes) a $Q_j$ (después):

  $$
  h(P_j) - h(Q_j) = \log\left(\frac{Q_j}{P_j}\right)
  $$

* **Información de canal** (media ponderada por las probabilidades finales $Q_j$ para un conjunto de mensajes):

  $$
  I(Q : P) = \sum_{j=1}^{n} Q_j \log\left(\frac{Q_j}{P_j}\right)
  $$
