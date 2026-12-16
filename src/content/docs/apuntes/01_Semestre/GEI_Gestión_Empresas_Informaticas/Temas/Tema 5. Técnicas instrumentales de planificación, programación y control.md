---
title: Tema 5. Técnicas instrumentales de planificación, programación y control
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
  - arboles
  - programacion_lineal
  - pert
  - gantt
---

# Tema 5. Técnicas instrumentales de planificación, programación y control

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_05.pdf`. Todas estas técnicas se encuadran en la **Investigación Operativa**.
:::

***

## 1. Árboles de decisión y valor de la información

### 1.1 Árboles de decisión

Las **decisiones secuenciales** forman un proceso dinámico y adaptativo en el tiempo en el que las decisiones se concatenan. Un **árbol de decisión** representa este proceso mediante:

* **Nudos decisionales ($\square$)**: situaciones en las que el decisor elige una alternativa. Su valor es el **mejor valor** de las ramas que parten de él ($\max$ si son beneficios, $\min$ si son costes).
* **Nudos aleatorios ($\bigcirc$)**: situaciones en las que el decisor se enfrenta a estados de la naturaleza con cierta probabilidad. Su valor es la **esperanza matemática** de los valores al final de sus ramas: $\sum p_i \cdot v_i$.
* **Ramas o aristas**: alternativas de decisión (si parten de $\square$) o estados de la naturaleza (si parten de $\bigcirc$).

### 1.2 Valor esperado de la información

* **VEI** (*Valor Esperado de la Información*): esperanza matemática del valor que aporta obtener información adicional (diferencia entre el valor esperado con la información y sin ella).

* **VENI** (*Valor Esperado Neto de la Información*):

  $$
  \text{VENI} = \text{VEI} - \text{Coste de la informaci\'on}
  $$

* **Información perfecta**: información cuya probabilidad de acierto es del 100%.

* **VEIP** (*Valor Esperado de la Información Perfecta*): es el **límite máximo** que podrá pagarse por cualquier información.

***

## 2. Programación lineal (PL)

Consiste en optimizar (maximizar o minimizar) una **función objetivo lineal** sujeta a **restricciones lineales** y condiciones de **no negatividad**:

$$
\text{Max (o Min) } Z = c_1 X_1 + c_2 X_2 + \dots + c_n X_n
$$

$$
\text{sujeto a: } \begin{cases} a_{11}X_1 + \dots + a_{1n}X_n \le b_1 \\ a_{21}X_1 + \dots + a_{2n}X_n \ge b_2 \\ \dots \\ a_{m1}X_1 + \dots + a_{mn}X_n = b_m \end{cases} \qquad X_1, X_2, \dots, X_n \ge 0
$$

### Resolución gráfica (2 variables)

1. Representar las rectas de las restricciones tratándolas como **igualdades** y determinar la **región de soluciones posibles** (región factible).
2. Representar la función objetivo tomando un valor arbitrario para $Z$.
3. Trazar rectas paralelas a esa función objetivo lo más alejadas (maximizar) o próximas (minimizar) posible al origen que sigan tocando la región factible *(regla válida cuando $c_1, c_2 > 0$; en general, avanzar en el sentido de $\nabla Z = (c_1, c_2)$ para maximizar o de $-\nabla Z$ para minimizar)*.
4. Determinar el punto (vértice) de la región factible donde toca la última paralela: sus coordenadas son la **solución óptima**.

***

## 3. Gráficas de Gantt

El **gráfico de Gantt** representa:

* En el **eje de abscisas**: el tiempo o fechas del proyecto.
* En el **eje de ordenadas**: las actividades que lo integran.

Con **barras horizontales** se reflejan los tiempos necesarios para realizar cada tarea.

***

## 4. Método PERT en ambiente de certeza

El método **PERT** (*Program Evaluation and Review Technique*) permite planificar, ejecutar y controlar proyectos complejos con relaciones de precedencia, tiempo y medios limitados (técnicas afines: **PEP**, **CPM** y **método de los potenciales o método Roy**).

* **Requisitos**: relacionar actividades, estimar su duración y determinar su orden de precedencia.
* **Objetivos**: anticipar la **duración mínima** del proyecto, determinar las **actividades críticas** y obtener información de holguras y recursos.

### 4.1 Construcción del grafo PERT

El grafo consta de **nudos** (estados o situaciones) y **flechas** (actividades, cada una con un nudo de origen y otro de destino).

* **Tipos de prelaciones**:
  1. **Lineales**: para iniciar una actividad debe finalizar una única actividad previa.
  2. **De convergencia**: para iniciar una actividad deben finalizar dos o más actividades previas.
  3. **De divergencia**: para iniciar dos o más actividades debe finalizar una única actividad previa.
  4. **De convergencia y divergencia**: para iniciar dos o más actividades debe finalizar más de una actividad previa.

:::note[Tres principios de construcción del grafo PERT]


1. **Principio de designación sucesiva**: no puede numerarse un nudo mientras quede sin numerar algún nudo del que parten flechas que finalizan en él.
2. **Principio de unicidad del estado inicial y final**: solo existe un único nudo de comienzo y un único nudo final.
3. **Principio de designación unívoca**: prohíbe dos flechas con el mismo nudo de origen y el mismo nudo de destino (**actividades paralelas**).

:::

* **Actividades ficticias** (duración $0$, representadas con flecha discontinua): son necesarias cuando:
  * Aparecen simultáneamente prelaciones lineales y de convergencia/divergencia.
  * Existen **actividades paralelas** (en tal caso, la flecha que va directamente de un nudo a otro sin conectarse a la actividad ficticia es la de **duración más prolongada**).

### 4.2 Tiempos *early*, *last*, camino crítico y holguras

* **Tiempo *early* ($E_i$)**: momento mínimo necesario para alcanzar el nudo $i$, es decir, la duración del **camino más largo** desde el nudo inicial hasta $i$ (cálculo hacia delante tomando $\max$).
* **Tiempo *last* ($L_i$)**: momento más tardío admisible para alcanzar el nudo $i$ sin retrasar la duración mínima del proyecto (cálculo hacia atrás desde el nudo final tomando $\min$).
* **Oscilación de un nudo**: $O_i = L_i - E_i$.
* **Camino crítico**: camino formado por las actividades en las que no puede producirse ninguna demora sin retrasar el proyecto. En todos los nudos del camino crítico **la oscilación vale cero** ($L_i - E_i = 0$).

Para una actividad $(i, j)$ de duración $d_{ij}$ que va del nudo origen $i$ al nudo destino $j$:

| Tipo de holgura                   | Interpretación                                                                                                                                          | Fórmula                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| **Holgura total ($H_T$)**         | Margen sobrante si al origen se llega lo más pronto posible ($E_i$) y al destino lo más tarde admisible ($L_j$).                                        | $H_T = L_j - E_i - d_{ij}$ |
| **Holgura libre ($H_L$)**         | Margen sobrante si tanto al origen ($E_i$) como al destino ($E_j$) se llega lo más pronto posible.                                                      | $H_L = E_j - E_i - d_{ij}$ |
| **Holgura independiente ($H_I$)** | Margen sobrante si al origen se llega lo más tarde admisible ($L_i$) y al destino lo más pronto posible ($E_j$) *(si da $< 0$, suele truncarse a $0$)*. | $H_I = E_j - L_i - d_{ij}$ |

:::note[Regla clave]
**Nunca hay holgura en las actividades críticas** ($H_T = 0$, $H_L = 0$, y $H_I = 0$ dado que los nudos críticos tienen $E_i=L_i$ y $E_j=L_j$).
:::

***

## 5. Método PERT en incertidumbre

Cuando las duraciones de las actividades son aleatorias con distribución conocida, cada actividad se caracteriza por tres duraciones —**optimista ($t_o$)**, **normal ($t_n$)** y **pesimista ($t_p$)**— ajustadas a una **distribución beta**:

$$
E = \frac{t_o + 4t_n + t_p}{6} \qquad\qquad \sigma^2 = \frac{(t_p - t_o)^2}{36}
$$

* Se calcula el camino crítico usando las esperanzas $E$ como duraciones deterministas: su duración total es la **duración esperada del proyecto**.
* Si las duraciones de las actividades del camino crítico son **independientes**, la **varianza del proyecto** es la suma de las varianzas de las actividades del camino crítico: $\sigma^2_{\text{proy}} = \sum \sigma^2_k$.
* Si es aplicable el **Teorema Central del Límite**, la duración del proyecto sigue una **distribución normal** $N(E_{\text{proy}}, \sigma_{\text{proy}})$.

***

## 6. PERT-coste

Extensión que incorpora explícitamente los costes del proyecto:

* **Costes directos**: imputables a las actividades concretas; **aumentan** al reducir la duración de la actividad.
* **Costes indirectos**: vinculados al tiempo total del proyecto; **aumentan** al incrementarse la duración del proyecto.

Sea $c_n$ el coste directo con duración normal $t_n$, y $c_e$ el coste directo con duración extrema (mínima) $t_e$:

$$
\text{Coeficiente de costes (pendiente de coste)} = \frac{c_e - c_n}{t_n - t_e}
$$

La **duración óptima del proyecto** es aquella que logra el **mínimo coste total** (directos + indirectos).
