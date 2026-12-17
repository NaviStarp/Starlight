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

:::note[¿De qué va este tema?]
Dejamos las finanzas para entrar en la **fábrica y el equipo humano**. Este tema recorre todo el corazón operativo de la empresa: decidir si fabricar o subcontratar, controlar los costes y la productividad, gestionar la calidad, saber cuándo renovar y amortizar las máquinas, organizar el taller y motivar o remunerar a las personas que trabajan en él.

🎧 [Podcast EP09](/apuntes/01_semestre/gei_gestión_empresas_informaticas/podcast/ep09---elementos-productivos-el-proceso-de-producción-y-el-factor-humano) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/gei_gestión_empresas_informaticas/notas/guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/gei_gestión_empresas_informaticas/moc)

:::

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_09.pdf`.
:::

***

### Guía rápida: ¿cuándo usar cada fórmula de este tema?

| Bloque                          | Pregunta típica de examen                                          | Fórmula / criterio clave                                               |
| ------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| **1. Producir vs. comprar**     | ¿Conviene fabricar internamente o comprar fuera?                   | Producir si $C_F + c_v \cdot P < p \cdot P$                            |
| **2. Costes y desviaciones**    | ¿Cuál fue el margen o el sobrecoste en precios/consumos?           | $MN = MB - C_F$; $DT = DE + DQ$ ($\text{Real} - \text{Estándar}$)      |
| **3. Productividad**            | ¿Cuánto creció la productividad sin efecto inflación?              | $IPG = \bar{P}_1 / \bar{P}_0 = IL_P / IL_F$; $TPG = IPG - 1$           |
| **5.1–5.2 Equipos y vida útil** | ¿Qué máquina de distinta duración elegir o cuándo renovarla?       | $VANC$, m.c.m., $Q_i'$ (RAE) y $\max_t \frac{1}{(1+k)^t}(V_t - VAR_t)$ |
| **5.3 Amortización**            | ¿Cuál es la cuota de amortización del año $t$?                     | Lineal, dígitos crecientes/decrecientes o tanto fijo ($\tau$)          |
| **7. Factor humano**            | ¿Cuánto motiva un puesto, cuál es el tiempo estándar o el salario? | $IMP$, $T = TN(1+s)$ e incentivos ($S = s_0 t + I(T-t)$)               |

***

## 1. La función productiva: producir vs. comprar

La **función productiva** combina factores humanos y materiales para elaborar bienes y prestar servicios, creando **utilidad de forma** según la cadena:

$\Delta\text{utilidad} \to \Delta\text{valor} \to \Delta\text{precio} \to \text{Beneficio} \to \text{Supervivencia}$

En economía, la empresa actúa como unidad económica de **producción**, frente a la familia (unidad de **consumo**).

### 1.1 Decisión: producir o comprar

Además de criterios estratégicos (mantener la independencia frente a proveedores o el prestigio de fabricar componentes propios), desde el punto de vista estrictamente económico —si $p$ es el precio de compra externo, $c_v$ el coste variable unitario interno, $C_F$ los costes fijos anuales y $P$ las unidades anuales necesarias— interesa **producir internamente** cuando su coste total es inferior al de compra:

$$
C_F + c_v \cdot P < p \cdot P
$$

### 1.2 Dirección de la producción y bienes vs. servicios

* **Objetivo**: minimizar costes y/o maximizar la productividad cumpliendo las exigencias de **calidad**, **fiabilidad** y **capacidad de adaptación**.
* **Decisiones funcionales**: abarcan cinco áreas —**proceso**, **capacidad**, **inventarios**, **recursos humanos** y **calidad**— y pueden ser estratégicas (largo plazo) o tácticas (corto plazo).
* **Bienes vs. Servicios**:
  * Los **bienes** son **tangibles**, almacenables, transportables y transformables físicamente.
  * Los **servicios** son **intangibles** y no se pueden almacenar ni transportar, lo que condiciona los inventarios y la capacidad, obliga a usar otras medidas de calidad, exige mayor dispersión geográfica de centros y requiere una estrecha integración con marketing.

***

## 2. Costes de producción y su control

Según la variedad de outputs, distinguimos **sistemas simples** (un solo producto homogéneo) y **sistemas múltiples** (varios productos o un proceso común).

### 2.1 Imputación de costes en producción múltiple

* **_Full-costing_** (coste completo): prorratea los costes fijos entre los productos en proporción a sus costes variables totales o al coste de los materiales incorporados.
* **_Direct costing_** (coste directo): imputa a cada producto $j$ únicamente su coste variable $c_{vj}$, evitando repartos arbitrarios de los costes fijos:
  * Margen bruto unitario: $m_j = p_j - c_{vj}$
  * Margen bruto total del producto: $MB_j = m_j \cdot P_j$
  * Margen bruto de la empresa: $MB = \sum MB_j$
  * Margen neto de la empresa: $MN = MB - C_F$

:::note[Equivalencia de beneficios entre temas]
El margen neto $MN$ calculado por *direct costing* aquí coincide exactamente con el **Beneficio de Explotación ($BE$)** del [Tema 6](/apuntes/01_semestre/gei_gestión_empresas_informaticas/temas/tema-6-elementos-financieros) y con el **Beneficio Neto comercial ($BN$)** del [Tema 12](/apuntes/01_semestre/gei_gestión_empresas_informaticas/temas/tema-12-elementos-de-marketing-el-mercado-la-demanda-y-el-presupuesto-mercadotécnico):
$MN_{\text{T9}} = BE_{\text{T6}} = BN_{\text{T12}}$
(en todos los casos, resultado antes de intereses e impuestos).
:::

### 2.2 Control mediante costes estándares

En producción simple, comparamos el coste real con el coste previsto (estándar) para la producción real $P_r$. Sea $x = F/P$ el consumo unitario del factor, $f$ el precio del factor, subíndice $s$ el valor estándar (previsión) y $r$ el valor real:

* **Desviación total**: $DT = x_r P_r f_r - x_s P_r f_s = DE + DQ$

* **Desviación en precios (económica)** *(en las diapositivas UNED figura como `DP`)*:

  $$
  DE = (f_r - f_s)\cdot F_r
  $$

* **Desviación en cantidades (técnica)** *(en las diapositivas UNED figura como `DC`)*:

  $$
  DQ = (x_r - x_s)\cdot P_r \cdot f_s
  $$

:::note[Convenio de signos en desviaciones de costes]
En costes se aplica siempre **$\text{Real} - \text{Estándar}$**:

* **$> 0$ es desfavorable** (sobrecoste: se pagó más caro o se consumió más factor de lo previsto).
* **$< 0$ es favorable** (ahorro respecto al estándar).

¡Ojo! Es exactamente el **criterio opuesto** al de las desviaciones de beneficios del [Tema 12](/apuntes/01_semestre/gei_gestión_empresas_informaticas/temas/tema-12-elementos-de-marketing-el-mercado-la-demanda-y-el-presupuesto-mercadotécnico), donde $>0$ es favorable. Además, fíjate en las siglas de las diapositivas: allí `DP` es precios de factores y `DC` es cantidades técnicas (consumo), mientras que en el Tema 12 `DC` pasa a ser desviación en costes variables y `DQ` desviación en cantidades vendidas.

:::

***

## 3. La medida de la productividad

La **productividad** mide la relación entre la producción obtenida en un período y los recursos consumidos para lograrla. Si queremos comparar dos períodos ($0$ y $1$) con productos y factores heterogéneos sin que la inflación distorsione el resultado, valoramos ambos períodos a **precios constantes del período base** ($p_j, f_i$):

$$
\bar{P}_0 = \frac{\sum_{j=1}^{n} p_j P_j}{\sum_{i=1}^{m} f_i F_i} \qquad\qquad \bar{P}_1 = \frac{\sum_{j=1}^{n} p_j (P_j + \Delta P_j)}{\sum_{i=1}^{m} f_i (F_i + \Delta F_i)}
$$

* **Índice de productividad global ($IPG$)**: $IPG = \dfrac{\bar{P}_1}{\bar{P}_0}$ (si $> 1$, la productividad ha mejorado).
* **Tasa de productividad global ($TPG$)**: $TPG = \dfrac{\bar{P}_1 - \bar{P}_0}{\bar{P}_0} = IPG - 1$ (variación porcentual).
* **Índices de cantidades de Laspeyres** *(relacionados mediante $IPG = IL_P / IL_F$)*:

  $$
  IL_P = \frac{\sum_{j=1}^n p_j(P_j + \Delta P_j)}{\sum_{j=1}^n p_j P_j} \qquad\qquad IL_F = \frac{\sum_{i=1}^m f_i(F_i + \Delta F_i)}{\sum_{i=1}^m f_i F_i}
  $$

***

## 4. Calidad, procesos productivos y tecnología

### 4.1 La calidad

Es el grado de adecuación del producto al uso al que se destina. Su planificación y control sigue cinco fases:

1. Determinar los factores de los que depende la calidad.
2. Establecer cómo medir cada factor.
3. Fijar estándares de calidad (**normalización**).
4. Establecer un programa de inspección (**inspección por muestreo**).
5. Determinar y corregir las causas de la baja calidad.

Dos filosofías clave refuerzan este control:

* **Calidad total**: énfasis en **prevenir** defectos implicando a todos los departamentos de la empresa.
* **Política de cero defectos (acertar a la primera)**: esfuerzo motivacional para fabricar bien desde el principio sin asumir un porcentaje inevitable de fallos.

### 4.2 Clasificación de procesos y tecnología

| Destino del producto | Razón de producir | Tipificación    | Dimensión temporal |
| -------------------- | ----------------- | --------------- | ------------------ |
| Por encargo          | Por órdenes       | Individualizada | Intermitente       |
| Para el mercado      | Para almacén      | En serie        | Continua           |

* **Enfoque sociotécnico**: diseño del puesto de trabajo y elección tecnológica deben realizarse simultáneamente.
* **Opciones de producción**: **manual** (fuerza y manejo humanos), **mecanizada** (fuerza de máquina, manejo humano) y **automática** (fuerza y control por máquinas).
* **Sistemas CAD-CAM**: **CAD** (*Computer-Aided Design*, diseño por ordenador) y **CAM** (*Computer-Aided Manufacturing*, análisis de fases de fabricación por ordenador).

***

## 5. Los bienes de equipo: selección, duración, amortización y mantenimiento

### 5.1 Selección de equipos (cadenas de renovación)

Cuando comparamos máquinas alternativas que prestan el mismo servicio, debemos homogeneizar su horizonte temporal:

1. **Duraciones iguales**: comparar directamente por $VAN$ (ver [Tema 7](/apuntes/01_semestre/gei_gestión_empresas_informaticas/temas/tema-7-las-inversiones-y-su-selección-la-rentabilidad-de-las-inversiones)).

2. **Duraciones distintas — $VANC$ (cadena de infinitas renovaciones)** de un equipo que dura $n$ años:

   $$
   VANC_i = VAN_i \cdot \frac{(1+k)^n}{(1+k)^n - 1}
   $$

3. **Mínimo común múltiplo**: repetir cada equipo hasta igualar el horizonte en el m.c.m. de sus duraciones.

4. **Renta anual equivalente ($Q'_i$)**: flujo anual constante durante $n$ años que genera exactamente el mismo $VAN_i$ (permite comparar rentas anuales directamente):

   $$
   VAN_i = Q'_i \cdot a_{n\rceil k}
   $$

### 5.2 Vida óptima de un equipo

¿En qué año $t$ conviene retirar y vender una máquina?

* **Enfoque $VAN$** (con valor de retiro o reventa $V_t$ en el momento $t$):

  $$
  \max_{t} \left(-A + \sum_{j=1}^{t} \frac{Q_j}{(1+k)^j} + \frac{V_t}{(1+k)^t}\right) \equiv \max_{t} \frac{1}{(1+k)^t}(V_t - VAR_t)
  $$

  donde $VAR_t$ representa los flujos futuros tras $t$ actualizados al instante $t$. Conviene mantener la máquina mientras su valor de uso futuro ($VAR_t$) supere al valor de venta inmediato ($V_t$).
* **Enfoque de costes**: con la edad del equipo, hay **costes medios anuales** que **crecen** (mantenimiento, reparación, inferioridad de servicio) y **costes medios anuales** que **decrecen** (amortización de la inversión inicial repartida entre más años). La duración óptima minimiza el **coste medio anual total** (**mínimo adverso**).

### 5.3 Amortización de equipos

Consiste en imputar al coste de producción la depreciación sufrida por el equipo por razones **físicas** (desgaste), **técnicas** (obsolescencia) y **económicas** (cambios de demanda o costes). La base amortizable es $M = V_0 - V_r$ (valor de adquisición menos valor residual al cabo de $n$ años).

| Método de amortización                                                                | Fórmula de la cuota anual en el año $t$ ($A_t$)                                                         |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Lineal o de cuotas fijas**                                                          | $\displaystyle A_t = \frac{M}{n}$                                                                       |
| **Números dígitos crecientes**                                                        | $\displaystyle A_t = \frac{2t}{n(n+1)}\,M$                                                              |
| **Números dígitos decrecientes**                                                      | $\displaystyle A_t = \frac{2(n - t + 1)}{n(n+1)}\,M$                                                    |
| **Tanto fijo sobre base decreciente** *(requiere $V_r > 0$; $\tau$ = tasa constante)* | $\displaystyle \tau = 1 - \left(\frac{V_r}{V_0}\right)^{1/n}, \qquad A_t = \tau\,V_0\,(1 - \tau)^{t-1}$ |

*(Nota de notación: en las diapositivas oficiales la tasa constante del cuarto método suele escribirse también con la letra $t$; aquí usamos $\tau$ para no confundir la tasa con el número de año $t$.)*

### 5.4 Mantenimiento

Su objetivo es minimizar el tiempo de interrupción del proceso o la pérdida de calidad con el menor coste posible:

* **Correctivo**: actúa al surgir la avería (imprevisible, difícil de planificar).
* **Preventivo**: reduce la probabilidad de averías mediante revisiones periódicas planificables en horas valle (costoso, habitual en equipos críticos).
* **Predictivo**: interviene al detectar desviaciones o síntomas respecto al comportamiento normal del equipo.
* **Decisiones estratégicas**: externalizar vs. realizar internamente; centralizar el equipo de mantenimiento vs. repartirlo por plantas.

***

## 6. Flujo del proceso y distribución en planta

* **Análisis del flujo de materiales** (respondiendo a *qué, quién, dónde, cuándo y cómo*): utiliza cinco símbolos estándar para mapear cada actividad:
  * **Operación** ($\bigcirc$)
  * **Inspección** ($\square$)
  * **Transporte** ($\rightarrow$)
  * **Almacenamiento** ($\nabla$)
  * **Demora** ($D$)
  * **Prioridad de mejora**: eliminar **demoras** y **almacenamientos**, que no añaden valor y consumen tiempo y espacio.
* **Tipos de distribución en planta (*layout*)**: por procesos (funcional), por productos (en línea/cadena), disposición de punto fijo (el producto no se mueve, p. ej. un buque) y disposiciones combinadas.

***

## 7. El factor humano (fuerza de trabajo)

* **Principios de dirección**: coordinación hombre-puesto, estándares de rendimiento, reconocimiento de resultados, supervisión y control adecuados y asignación clara de tareas.
* **Organización del trabajo**:
  * **Enfoque sociotécnico (E. Trist)**: no optimizar por separado lo técnico y lo social, sino de forma conjunta.
  * **Escuela de Dirección Científica (F. W. Taylor)**: división y especialización extremas apoyadas en 4 principios; errores principales: rigidez, exceso de especialización y separación radical entre dirección (pensar) y trabajo (ejecutar).
  * **Enriquecimiento del puesto de trabajo — Índice de motivación potencial de Hackman y Oldham**:

    $$
    IMP = \frac{V + I + M}{3} \cdot A \cdot R
    $$

    donde $V$: Variedad, $I$: Identidad, $M$: Importancia, $A$: Autonomía y $R$: Retroalimentación. *(En la práctica, solo logra éxito en torno al 50% de los casos).*
* **Estudio de métodos** (6 fases) y **medición del trabajo**:
  * **Estudio de tiempos**: tiempo normal $TN = TO \cdot GE$ (tiempo observado $\times$ grado de eficiencia); tiempo suplementario $TS = s \cdot TN$; **tiempo estándar** $T = TN + TS = TN(1 + s)$.
  * **Tiempos predeterminados**: suma de tiempos tabulados de movimientos básicos.
  * **Muestreo del trabajo**: observaciones directas aleatorias para estimar el porcentaje de tiempo dedicado a cada estado.

### Sistemas de remuneración por incentivos

Sea $t$ el tiempo efectivo trabajado, $T$ el tiempo estándar asignado, $s_0$ el salario base por unidad de tiempo e $I$ el incentivo por unidad de tiempo ahorrada $(T - t)$:

$$
S = s_0 \cdot t + I \cdot (T - t)
$$

| Sistema                          | Condición de incentivo ($I$)        | Salario total ($S$)                                            |
| -------------------------------- | ----------------------------------- | -------------------------------------------------------------- |
| **Destajo**                      | $I = s_0$                           | $S = s_0 \cdot T$                                              |
| **Sistema Halsey**               | $I = \dfrac{s_0}{m}$                | $\displaystyle S = s_0 \cdot t + \frac{s_0}{m}(T - t)$         |
| **Sistema Rowan**                | $\dfrac{I}{s_0} = \dfrac{t}{T}$     | $\displaystyle S = s_0 \cdot t + s_0 \cdot \frac{t}{T}(T - t)$ |
| **Sistema York** *(con $t < T$)* | $\dfrac{I}{s_0} = \dfrac{T}{T - t}$ | $S = s_0 \cdot t + s_0 \cdot T$                                |

:::note[Nota sobre el Sistema York (diapositivas UNED)]
Conserva la expresión oficial $\dfrac{I}{s_0} = \dfrac{T}{T - t}$, que conduce a $S = s_0 \cdot t + s_0 \cdot T$. Matemáticamente presenta un **comportamiento anómalo**: la prima ($s_0 T$) resulta independiente del tiempo realmente ahorrado $(T - t)$, la tasa de incentivo $I$ diverge si $t \to T^-$ y si $t = 0$ seguiría pagando $s_0 T$; aun así, es la fórmula literal evaluable en el temario UNED.
:::
