---
title: Tema 13. Investigación de mercados, segmentación y experimentación comercial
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
  - investigacion_mercados
  - muestreo
  - segmentacion
  - anova
---

# Tema 13. Investigación de mercados, segmentación y experimentación comercial

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_13.pdf`.
:::

***

## 1. La investigación comercial o de mercados

Es la función de consecución y análisis de la información precisa para la toma de decisiones y control, cuyo objetivo principal es **reducir el riesgo de error** (aunque incurriendo en costes de recogida y análisis).

* **Fuentes de información**:
  * **Internas**: datos localizados en la propia empresa.
  * **Externas**:
    * Estadísticas e informes de organismos públicos y privados (escasa fiabilidad y retraso en su elaboración).
    * **El mercado**: principal fuente de datos primarios externos en marketing.
* **Objetivos inmediatos posibles**: descripción, contrastación de hipótesis, explicación de relaciones entre variables, predicción y control.
* **Fases del proceso**: (1) Objetivo de la investigación $\rightarrow$ (2) Balance de la situación e investigación informal (puede retroalimentar al objetivo) $\rightarrow$ (3) Planificación de la investigación (revisión y selección de fuentes, método de obtención de impresos, preparación/prueba de impresos, selección de la muestra, recogida de datos) $\rightarrow$ (4) Ordenación, análisis e interpretación $\rightarrow$ (5) Elaboración de informes $\rightarrow$ (6) Prestaciones ulteriores.

***

## 2. Selección de la muestra

### 2.1 Métodos de muestreo

* **Probabilísticos**:
  * **Aleatorio simple**: asignación de números y selección mediante tabla o generador de números aleatorios.
  * **Aleatorio sistemático**: población numerada, primer elemento al azar y los demás cada intervalo $N/n$.
  * **Aleatorio por itinerarios**: muestreo sistemático con base territorial.
  * **Aleatorio estratificado**: división de la población en estratos homogéneos según criterio de segmentación y extracción aleatoria en cada estrato (si los estratos se subdividen sucesivamente: **muestreo polietápico**).
  * **Por conglomerados o áreas**: tiene base territorial y, a diferencia del estratificado, divide la población en conglomerados heterogéneos internamente (p. ej. barrios o manzanas) y selecciona aleatoriamente algunos conglomerados completos.
* **No probabilísticos**:
  * **Muestreo por cuotas**: se asigna a cada entrevistador un número de encuestas y este selecciona subjetivamente a los entrevistados.

### 2.2 Afijación en el muestreo estratificado

Para una muestra total de tamaño $n$ repartida en $m$ estratos con tamaños poblacionales $N_1, \dots, N_m$ ($N = \sum N_i$) y desviaciones típicas $S_i$:

| Tipo de afijación                     | Criterio                                                                                                | Fórmula de $n_i$                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Proporcional**                      | Proporcional al tamaño del estrato $N_i$.                                                               | $\displaystyle n_i = \frac{n}{N}\,N_i$                                                  |
| **Por igual**                         | Mismo tamaño en todos los estratos.                                                                     | $\displaystyle n_i = \frac{n}{m}$                                                       |
| **Óptima**                            | Proporcional a $N_i$ y a la desviación típica $S_i$.                                                    | $\displaystyle n_i = n\,\frac{N_i S_i}{\sum_{j=1}^m N_j S_j}$                           |
| **Óptima con costes variables**       | Proporcional a $N_i S_i$ e inversamente proporcional a $\sqrt{C_i}$ (coste por elemento en el estrato). | $\displaystyle n_i = n\,\frac{N_i S_i / \sqrt{C_i}}{\sum_{j=1}^m N_j S_j / \sqrt{C_j}}$ |
| **Proporcional a una variable $x_i$** | Proporcional al valor $x_i$ que toma cierta variable en el estrato.                                     | $\displaystyle n_i = n\,\frac{x_i}{\sum_{j=1}^m x_j}$                                   |

***

## 3. Segmentación de mercados

Proceso de división del mercado en grupos de características similares para dirigirse al segmento óptimo o a varios con estrategias diferenciadas.

* **Criterios / tipos de segmentación**: demográfica, geográfica, sociológica, psicográfica y basada en la posesión de otros productos.

### Métodos de segmentación dicotómica

Buscan dividir la población en dos categorías (consumidores vs. no consumidores) en dos fases: (1) hallar la mejor agrupación bajo cada criterio, y (2) comparar criterios para elegir el de mayor poder discriminante.

1. **Método de Belson**: agrupa por un lado los grupos con porcentaje de consumidores superior a la media y por otro los inferiores. Mide el poder discriminante por la suma de las diferencias absolutas entre consumidores efectivos ($E_i$) y esperados bajo la media ($T_i$): $\sum |E_i - T_i|$ (con dos categorías basta $|E_1 - T_1| = |E_2 - T_2|$).

2. **Método de la $\chi^2$**: elige la agrupación con mayor suma total $S$:

   $$
   S = \sum \frac{(E_i - T_i)^2}{T_i}
   $$

3. **Método del análisis de la varianza**: maximiza:

   $$
   D_{1-2} = \frac{N_1 N_2}{N}(\bar{y}_1 - \bar{y}_2)^2
   $$

   donde $N_i$ es el tamaño muestral de la categoría $i$ ($N = N_1 + N_2$) e $\bar{y}_i$ la proporción media de consumidores de esa categoría.

***

## 4. La experimentación comercial

Analiza empíricamente el efecto de una variable controlada por la empresa sobre otra variable no controlada (explicada). La técnica principal es el **análisis de la varianza (ANOVA)**:

* **Dispersión total ($D_T$)**: suma de cuadrados de cada dato respecto a la media general.
* **Dispersión factorial ($D_f$)**: variabilidad entre las medias de los $m$ grupos respecto a la media general.
* **Dispersión residual ($D_r$)**: variabilidad interna dentro de cada grupo respecto a su media de grupo.

Para contrastar si el factor tiene un efecto significativo ($D_f$ significativamente mayor que $D_r$), se calcula el **estadístico $F$**:

$$
F = \frac{S_f^2}{S_r^2}, \qquad \text{donde } S_f^2 = \frac{D_f}{m - 1} \quad\text{y}\quad S_r^2 = \frac{D_r}{N - m}
$$

(siendo $S_f^2$ y $S_r^2$ las **cuasivarianzas factorial y residual**).
