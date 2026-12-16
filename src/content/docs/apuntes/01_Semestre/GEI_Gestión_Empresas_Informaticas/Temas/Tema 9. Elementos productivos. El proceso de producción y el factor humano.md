---
title: Tema 9. Elementos productivos. El proceso de producción y el factor humano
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
  - produccion
  - productividad
  - calidad
  - amortizacion
  - incentivos
---

# Tema 9. Elementos productivos. El proceso de producción y el factor humano

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_09.pdf`.
:::

***

## 1. La función productiva: producir vs. comprar

La **función productiva** emplea factores humanos y materiales para elaborar bienes y prestar servicios, incrementando su **utilidad de forma** ($\Delta\text{utilidad} \to \Delta\text{valor} \to \Delta\text{precio} \to \text{Beneficio} \to \text{Supervivencia}$). La empresa es la unidad económica de producción frente a la familia (unidad de consumo).

### 1.1 Decisión: producir o comprar

Además de criterios estratégicos (independencia, prestigio de componentes), bajo el objetivo de minimizar costes —si $p$ es el precio de compra unitario externo, $c_v$ el coste variable unitario interno, $C_F$ los costes fijos anuales y $P$ las unidades anuales necesarias— interesa **producir internamente** cuando:

$$
C_F + c_v \cdot P < p \cdot P
$$

### 1.2 Dirección de la producción y bienes vs. servicios

* **Objetivo**: minimizar costes y/o maximizar la productividad cumpliendo calidad, fiabilidad y capacidad de adaptación.
* **Decisiones funcionales**: proceso, capacidad, inventarios, recursos humanos y calidad (pueden ser estratégicas o tácticas).
* **Bienes vs. Servicios**: los bienes son **tangibles**, almacenables, transportables y transformables físicamente; los servicios son **intangibles** y no se pueden almacenar ni transportar, lo que afecta a inventarios/capacidad, medidas de calidad, dispersión de centros e integración con marketing.

***

## 2. Costes de producción y su control

* **Sistemas simples** (un solo producto homogéneo) vs. **sistemas múltiples** (varios productos o proceso común).
* **Imputación de costes en producción múltiple**:
  * **_Full-costing_**: prorratea los costes fijos entre los productos en proporción a sus costes variables totales o al coste de los materiales incorporados.
  * **_Direct costing_**: imputa a cada producto $j$ solo su coste variable $c_{vj}$:
    * Margen bruto unitario: $m_j = p_j - c_{vj}$
    * Margen bruto total del producto: $MB_j = m_j \cdot P_j$
    * Margen bruto de la empresa: $MB = \sum MB_j$
    * Margen neto de la empresa: $MN = MB - C_F$
* **Control mediante costes estándares** (producción simple, donde $x = F/P$ es el consumo unitario del factor, $f$ el precio del factor, subíndice $s$ previsión y $r$ real):
  * **Desviación total**: $DT = x_r P_r f_r - x_s P_r f_s$
  * **Desviación en precios (económica)** *(en las diapositivas, `DP`)*: $DE = (f_r - f_s)\cdot F_r$
  * **Desviación en cantidades (técnica)** *(en las diapositivas, `DC`)*: $DQ = (x_r - x_s)\cdot P_r \cdot f_s$

***

## 3. La medida de la productividad

La **productividad** relaciona la producción de un período con la cantidad de recursos consumidos. Para poder agregar productos y factores heterogéneos entre períodos ($0$ y $1$) sin que influya la variación de precios, se valora a **precios constantes** del período base ($p_j, f_i$):

$$
\bar{P}_0 = \frac{\sum_{j=1}^{n} p_j P_j}{\sum_{i=1}^{m} f_i F_i} \qquad\qquad \bar{P}_1 = \frac{\sum_{j=1}^{n} p_j (P_j + \Delta P_j)}{\sum_{i=1}^{m} f_i (F_i + \Delta F_i)}
$$

* **Índice de productividad global**: $IPG = \dfrac{\bar{P}_1}{\bar{P}_0}$
* **Tasa de productividad global**: $TPG = \dfrac{\bar{P}_1 - \bar{P}_0}{\bar{P}_0} = IPG - 1$
* **Índices de cantidades de Laspeyres** *(relacionados mediante $IPG = IL_P / IL_F$)*:

  $$
  IL_P = \frac{\sum_{j=1}^n p_j(P_j + \Delta P_j)}{\sum_{j=1}^n p_j P_j} \qquad\qquad IL_F = \frac{\sum_{i=1}^m f_i(F_i + \Delta F_i)}{\sum_{i=1}^m f_i F_i}
  $$

***

## 4. Calidad, procesos productivos y tecnología

### 4.1 La calidad

Grado de adecuación del producto al uso al que se destina. Fases de planificación y control:

1. Determinar los factores de los que depende la calidad.
2. Establecer cómo medir cada factor.
3. Fijar estándares de calidad (**normalización**).
4. Establecer un programa de inspección (**inspección por muestreo**).
5. Determinar y corregir las causas de la baja calidad.

* **Calidad total**: énfasis en prevenir defectos como responsabilidad de todos los departamentos.
* **Política de cero defectos (acertar a la primera)**: esfuerzo motivacional para producir bien desde el principio.

### 4.2 Clasificación de procesos y tecnología

| Destino del producto | Razón de producir | Tipificación    | Dimensión temporal |
| -------------------- | ----------------- | --------------- | ------------------ |
| Por encargo          | Por órdenes       | Individualizada | Intermitente       |
| Para el mercado      | Para almacén      | En serie        | Continua           |

* **Enfoque sociotécnico**: diseño del puesto de trabajo y elección de tecnología considerados simultáneamente.
* **Opciones de producción**: **manual** (fuerza y manejo humanos), **mecanizada** (fuerza de máquina, manejo humano) y **automática** (fuerza y control por máquinas).
* **Sistemas CAD-CAM**: **CAD** (*Computer-Aided Design*, diseño por ordenador) y **CAM** (*Computer-Aided Manufacturing*, análisis de fases de fabricación por ordenador).

***

## 5. Los bienes de equipo: selección, duración, amortización y mantenimiento

### 5.1 Selección de equipos (cadenas de renovación)

1. **Duraciones iguales**: comparar directamente por $VAN$.

2. **Duraciones distintas — VANC (cadena de infinitas renovaciones)** de un equipo que dura $n$ años:

   $$
   VANC_i = VAN_i \cdot \frac{(1+k)^n}{(1+k)^n - 1}
   $$

3. **Mínimo común múltiplo**: homogeneizar horizontes temporales al m.c.m. de las duraciones.

4. **Renta anual equivalente ($Q'_i$)**: flujo anual constante durante $n$ años que genera el mismo $VAN_i$:

   $$
   VAN_i = Q'_i \cdot a_{n\rceil k}
   $$

### 5.2 Vida óptima de un equipo

* **Enfoque $VAN$** (con valor de retiro $V_t$ en el momento $t$):

  $$
  \max_{t} \left(-A + \sum_{j=1}^{t} \frac{Q_j}{(1+k)^j} + \frac{V_t}{(1+k)^t}\right) \equiv \max_{t} \frac{1}{(1+k)^t}(V_t - VAR_t)
  $$

  donde $VAR_t$ son los flujos futuros tras $t$ actualizados al instante $t$.
* **Enfoque de costes**: se equilibran los costes que **crecen** con la edad (mantenimiento, reparación, inferioridad de servicio) frente a los que **decrecen** (amortización). La duración óptima minimiza el coste total (**mínimo adverso**).

### 5.3 Amortización de equipos

Imputación al coste de producción de la depreciación por razones **físicas**, **técnicas** y **económicas**. Base amortizable: $M = V_0 - V_r$ (valor de compra menos valor residual al cabo de $n$ años).

| Método de amortización                                                   | Fórmula de la cuota ($A_t$)                                                                    |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| **Lineal o de cuotas fijas**                                             | $A = \dfrac{M}{n}$                                                                             |
| **Números dígitos crecientes**                                           | $\displaystyle A_t = \frac{2t}{n(n+1)}\,M$                                                     |
| **Números dígitos decrecientes**                                         | $\displaystyle A_t = \frac{2(n - t + 1)}{n(n+1)}\,M$                                           |
| **Tanto fijo sobre base decreciente** *(requiere $V_r > 0$; $t$ = tasa)* | $\displaystyle t = 1 - \left(\frac{V_r}{V_0}\right)^{1/n}, \qquad A_k = t\,V_0\,(1 - t)^{k-1}$ |

### 5.4 Mantenimiento

Objetivo: minimizar el tiempo de interrupción o pérdida de calidad con el menor coste posible.

* **Correctivo**: al surgir una avería (imprevisible, difícil de planificar).
* **Preventivo**: reduce la probabilidad de averías; planificable en horas valle (costoso, habitual en equipos críticos).
* **Predictivo**: actúa al detectar desviaciones respecto al comportamiento normal del equipo.
* **Decisiones estratégicas**: externalizar vs. hacer internamente; centralizar vs. repartir por plantas.

***

## 6. Flujo del proceso y distribución en planta

* **Análisis del flujo de materiales** (preguntas: qué, quién, dónde, cuándo, cómo):
  * **Operación** ($\bigcirc$), **Inspección** ($\square$), **Transporte** ($\rightarrow$), **Almacenamiento** ($\nabla$), **Demora** ($D$).
  * Prioridad: eliminar **demoras** y **almacenamientos**.
* **Tipos de distribución en planta**: por procesos, por productos, disposición de punto fijo y disposiciones combinadas.

***

## 7. El factor humano (fuerza de trabajo)

* **Principios de dirección**: coordinación hombre-puesto, estándares de rendimiento, reconocimiento de resultados, supervisión/control adecuados y asignación clara de tareas.
* **Organización del trabajo**:
  * **Enfoque sociotécnico (E. Trist)**: no optimizar por separado lo técnico y lo social, sino conjuntamente.
  * **Escuela de Dirección Científica (F. W. Taylor)**: división y especialización extremas (4 principios); errores: rigidez, exceso de especialización y separación radical dirección-trabajo.
  * **Enriquecimiento del puesto de trabajo — Índice de motivación potencial de Hackman y Oldham**:

    $$
    IMP = \frac{V + I + M}{3} \cdot A \cdot R
    $$

    ($V$: Variedad, $I$: Identidad, $M$: Importancia, $A$: Autonomía, $R$: Retroalimentación). Solo tiene éxito en el 50% de los casos.
* **Estudio de métodos** (6 fases) y **medición del trabajo**:
  * **Estudio de tiempos**: tiempo normal $TN = TO \cdot GE$ (tiempo observado $\times$ grado de eficiencia); tiempo suplementario $TS = s \cdot TN$; **tiempo estándar** $T = TN + TS = TN(1 + s)$.
  * **Tiempos predeterminados**: suma de tiempos de movimientos básicos.
  * **Muestreo del trabajo**: observaciones directas para hallar el porcentaje de tiempo en cada estado.

### Sistemas de remuneración por incentivos

Sea $t$ el tiempo efectivo, $T$ el tiempo estándar, $s_0$ el salario por unidad de tiempo e $I$ el incentivo por unidad de tiempo ahorrada $(T - t)$:

$$
S = s_0 \cdot t + I \cdot (T - t)
$$

| Sistema                          | Condición de incentivo ($I$)        | Salario total ($S$)                                            |
| -------------------------------- | ----------------------------------- | -------------------------------------------------------------- |
| **Destajo**                      | $I = s_0$                           | $S = s_0 \cdot T$                                              |
| **Sistema Halsey**               | $I = \dfrac{s_0}{m}$                | $\displaystyle S = s_0 \cdot t + \frac{s_0}{m}(T - t)$         |
| **Sistema Rowan**                | $\dfrac{I}{s_0} = \dfrac{t}{T}$     | $\displaystyle S = s_0 \cdot t + s_0 \cdot \frac{t}{T}(T - t)$ |
| **Sistema York** *(con $t < T$)* | $\dfrac{I}{s_0} = \dfrac{T}{T - t}$ | $S = s_0 \cdot t + s_0 \cdot T$                                |
