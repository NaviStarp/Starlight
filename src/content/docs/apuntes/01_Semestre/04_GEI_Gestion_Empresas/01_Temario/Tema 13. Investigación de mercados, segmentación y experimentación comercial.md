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

:::note[¿De qué va este tema?]
Antes de lanzar una campaña o fijar un precio hay que **escuchar al mercado con rigor estadístico**. En este tema vemos las fases de una investigación comercial, cómo elegir muestras representativas (muestreos y fórmulas de afijación por estratos), cómo dividir el mercado en grupos homogéneos (Belson, $\chi^2$ y varianza) y cómo medir si una acción comercial funciona de verdad mediante **ANOVA**.

🎧 [Podcast EP13](/apuntes/01_semestre/04_gei_gestion_empresas/05_podcast/ep13---investigación-de-mercados-segmentación-y-experimentación-comercial) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/04_gei_gestion_empresas/02_repaso_y_chuletas/gei_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/04_gei_gestion_empresas/00_moc_gei)

:::

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_13.pdf`.
:::

***

## 1. La investigación comercial o de mercados

Es la función encargada de conseguir y analizar la información necesaria para la toma de decisiones y el control comercial. Su objetivo principal es **reducir el riesgo de error**, asumiendo a cambio los costes de recogida y análisis de datos.

### Fuentes de información y objetivos

* **Fuentes internas**: datos ya disponibles dentro de la propia empresa (facturación, CRM, histórico de ventas).
* **Fuentes externas**:
  * Estadísticas e informes de organismos públicos y privados (suelen presentar escasa fiabilidad específica y retraso en su elaboración).
  * **El mercado**: principal fuente de datos primarios externos en marketing (encuestas, paneles, experimentos).
* **Objetivos inmediatos posibles**: descripción, contrastación de hipótesis, explicación de relaciones entre variables, predicción y control.

### Las 6 fases del proceso de investigación

1. **Objetivo de la investigación**: definir con claridad qué problema comercial se quiere resolver.
2. **Balance de la situación e investigación informal**: revisión exploratoria inicial (puede retroalimentar y redefinir el objetivo de la fase 1).
3. **Planificación de la investigación**:
   * Revisión y selección de fuentes.
   * Elección del método de obtención de datos/impresos.
   * Preparación y prueba previa (*pre-test*) de impresos o cuestionarios.
   * Selección de la muestra.
   * Recogida de datos (trabajo de campo).
4. **Ordenación, análisis e interpretación** de los datos recogidos.
5. **Elaboración de informes** con conclusiones y recomendaciones para la dirección.
6. **Prestaciones ulteriores**: seguimiento posterior tras aplicar las decisiones.

***

## 2. Selección de la muestra

### 2.1 Métodos de muestreo

* **Probabilísticos** (todos los individuos tienen una probabilidad conocida y no nula de ser elegidos):
  * **Aleatorio simple**: asignación de números a cada individuo y selección mediante tabla o generador de números aleatorios.
  * **Aleatorio sistemático**: población numerada; se elige el primer elemento al azar y los siguientes cada intervalo constante $N/n$.
  * **Aleatorio por itinerarios**: variante del muestreo sistemático con base territorial (rutas de calles).
  * **Aleatorio estratificado**: se divide la población en **estratos homogéneos** internamente según un criterio de segmentación y se extrae una muestra aleatoria dentro de cada estrato *(en el temario UNED se señala que si los estratos se subdividen sucesivamente se denomina muestreo polietápico; ver nota aclaratoria abajo)*.
  * **Por conglomerados o áreas**: tiene base territorial y, a diferencia del estratificado, divide la población en **conglomerados heterogéneos internamente** (p. ej., barrios o manzanas que reflejan en pequeño la diversidad total) y selecciona aleatoriamente algunos conglomerados completos para encuestar.

    :::note[Aviso literal UNED (riesgo en test)]
    En `Resumen_Tema_13.pdf` (p. 7) figura literalmente: *"Cuando el muestreo estratificado tiene una base territorial, se denomina muestreo por conglomerados o áreas."* Conoce la definición estadística rigurosa **y** esta redacción literal del manual.
    :::
* **No probabilísticos** (interviene el criterio subjetivo):
  * **Muestreo por cuotas**: se asigna a cada entrevistador un cupo de encuestas según ciertas características y este selecciona subjetivamente a los entrevistados.

:::note[Precisión técnica: estratificación múltiple vs. muestreo polietápico]
En estadística formal conviene distinguir dos conceptos que en el material UNED aparecen mezclados:

* **Estratificación múltiple**: subdividir sucesivamente los **estratos** según varios criterios (p. ej., región y luego tramo de edad) y muestrear en todos los subestratos.
* **Muestreo polietápico**: seleccionar en **etapas sucesivas** unidades cada vez más pequeñas (p. ej., sortear municipios $\to$ dentro de ellos sortear barrios $\to$ dentro de ellos manzanas $\to$ hogares), normalmente basado en conglomerados.

Ten presente ambos matices por si una pregunta de test sigue la redacción literal del manual.

:::

### 2.2 Afijación en el muestreo estratificado

Una vez fijado el tamaño muestral total $n$, debemos decidir cuántas encuestas asignar ($n_i$) a cada uno de los $m$ estratos, conocidos sus tamaños poblacionales $N_1, \dots, N_m$ ($N = \sum N_i$) y sus desviaciones típicas $S_i$:

| Tipo de afijación                     | Criterio intuitivo                                                                | Fórmula de $n_i$                                                                        |
| ------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Proporcional**                      | Reparte según el peso poblacional $N_i$ de cada estrato.                          | $\displaystyle n_i = \frac{n}{N}\,N_i$                                                  |
| **Por igual**                         | Asigna exactamente el mismo tamaño a todos los estratos.                          | $\displaystyle n_i = \frac{n}{m}$                                                       |
| **Óptima**                            | Da más muestra a estratos grandes ($N_i$) y muy variables ($S_i$).                | $\displaystyle n_i = n\,\frac{N_i S_i}{\sum_{j=1}^m N_j S_j}$                           |
| **Óptima con costes variables**       | Aumenta muestra con $N_i S_i$ y la reduce donde encuestar es caro ($\sqrt{C_i}$). | $\displaystyle n_i = n\,\frac{N_i S_i / \sqrt{C_i}}{\sum_{j=1}^m N_j S_j / \sqrt{C_j}}$ |
| **Proporcional a una variable $x_i$** | Reparte en proporción al valor $x_i$ de cierta variable (p. ej., renta o ventas). | $\displaystyle n_i = n\,\frac{x_i}{\sum_{j=1}^m x_j}$                                   |

***

## 3. Segmentación de mercados

La **segmentación** divide un mercado heterogéneo en subgrupos de características similares para concentrarse en el segmento más atractivo o dirigirse a varios con estrategias diferenciadas.

* **Criterios / tipos de segmentación**: demográfica, geográfica, sociológica, psicográfica y basada en la posesión de otros productos.

### Métodos de segmentación dicotómica

Buscan dividir la población en dos grandes categorías con el máximo contraste posible (por ejemplo, consumidores vs. no consumidores) en dos fases: (1) hallar la mejor agrupación binaria bajo cada criterio candidato, y (2) comparar los criterios entre sí para elegir el de **mayor poder discriminante**.

1. **Método de Belson**: agrupa por un lado las modalidades con porcentaje de consumidores **superior** a la media global y por otro las **inferiores**. Mide el poder discriminante sumando las diferencias absolutas entre consumidores reales ($E_i$) y consumidores esperados si la media fuera uniforme ($T_i$):

   $$
   \sum_{i=1}^{2} |E_i - T_i| \qquad \text{(con dos categorías basta } |E_1 - T_1| = |E_2 - T_2|\text{)}
   $$

2. **Método de la $\chi^2$**: elige la agrupación que maximiza el estadístico de discrepancia cuadrática ponderada $S$:

   $$
   S = \sum_{i=1}^{2} \frac{(E_i - T_i)^2}{T_i}
   $$

   *(Nota estadística: $S$ suma únicamente las 2 celdas de **consumidores**. Si se construye la tabla completa de contingencia $2 \times 2$ con consumidores y no consumidores —4 celdas—, el estadístico completo vale $\chi^2_{4\text{ celdas}} = \dfrac{S}{1 - \bar{y}}$, donde $\bar{y}$ es la proporción global de consumidores en la muestra. Como $1 - \bar{y}$ es constante para toda la muestra, maximizar $S$ equivale exactamente a maximizar $\chi^2_{4\text{ celdas}}$).*

3. **Método del análisis de la varianza**: elige la partición que maximiza la variabilidad explicada entre ambos grupos:

   $$
   D_{1-2} = \frac{N_1 N_2}{N}(\bar{y}_1 - \bar{y}_2)^2
   $$

   donde $N_i$ es el tamaño muestral de la categoría $i$ ($N = N_1 + N_2$) e $\bar{y}_i$ es la proporción media de consumidores en dicha categoría.

### Comparativa rápida de los 3 métodos dicotómicos

| Método       | Qué maximiza                                | Fórmula clave                                                        | Intuición                                                                                                 |
| ------------ | ------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Belson**   | Suma de desviaciones absolutas              | $\sum_{i=1}^{2} \lvert E_i - T_i \rvert$                             | Cuenta «cuántos consumidores sobran/faltan» frente a un reparto neutro *(menor capacidad discriminante)*. |
| **$\chi^2$** | Suma de discrepancias cuadráticas relativas | $\displaystyle S = \sum_{i=1}^{2} \frac{(E_i - T_i)^2}{T_i}$         | Penaliza más las desviaciones grandes y las relativiza al tamaño esperado $T_i$.                          |
| **Varianza** | Dispersión explicada entre las dos medias   | $\displaystyle D_{1-2} = \frac{N_1 N_2}{N}(\bar{y}_1 - \bar{y}_2)^2$ | Busca dos grupos grandes ($N_1 N_2$) con tasas de consumo lo más distintas posible.                       |

:::note[Capacidad discriminante (pregunta frecuente de examen)]
El **método de Belson** es el más sencillo de calcular, pero posee **menor capacidad discriminante** que el método de la $\chi^2$ y que el del análisis de la varianza (al no ponderar el tamaño relativo de los grupos ni elevar al cuadrado las desviaciones).
:::

***

## 4. La experimentación comercial

Mientras que la encuesta observa lo que ya existe, la **experimentación comercial** analiza empíricamente el efecto de una variable controlada por la empresa (p. ej., un nuevo envase o un cambio de precio en tiendas piloto) sobre otra variable no controlada (las ventas). La técnica principal es el **análisis de la varianza (ANOVA)**:

La variabilidad total observada se descompone en dos partes ($D_T = D_f + D_r$):

* **Dispersión total ($D_T$):** $D_T = \displaystyle\sum_{i=1}^{m}\sum_{j=1}^{n_i} (y_{ij} - \bar{y})^2$ (cada observación frente a la media general $\bar{y}$).
* **Dispersión factorial ($D_f$):** $D_f = \displaystyle\sum_{i=1}^{m} n_i(\bar{y}_i - \bar{y})^2$ (medias de grupo $\bar{y}_i$ frente a la media general).
* **Dispersión residual ($D_r$):** $D_r = \displaystyle\sum_{i=1}^{m}\sum_{j=1}^{n_i} (y_{ij} - \bar{y}_i)^2$ (variabilidad interna de cada grupo).

Para contrastar si el factor tiene un efecto estadísticamente significativo ($D_f$ claramente mayor que el ruido $D_r$ por grado de libertad), se calcula el **estadístico $F$**:

$$
F = \frac{S_f^2}{S_r^2}, \qquad \text{donde } S_f^2 = \frac{D_f}{m - 1} \quad\text{y}\quad S_r^2 = \frac{D_r}{N - m}
$$

siendo $S_f^2$ y $S_r^2$ las **cuasivarianzas factorial y residual** respectivamente (con $N$ observaciones totales repartidas en $m$ grupos).
