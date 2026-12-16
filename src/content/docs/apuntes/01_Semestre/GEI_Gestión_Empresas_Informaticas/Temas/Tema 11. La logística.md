---
title: Tema 11. La logística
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
  - logistica
  - inventarios
  - wilson
  - abc
  - distribucion
---

# Tema 11. La logística

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_11.pdf`.
:::

***

## 1. Logística e inventarios: concepto y objetivos

La **logística** comprende las actividades y procesos para administrar estratégicamente el flujo y almacenamiento de materias primas, componentes, existencias en proceso y productos terminados, de modo que estén en la **cantidad adecuada**, en el **lugar correcto** y en el **momento apropiado**.

Un **inventario** es una provisión de materiales que facilita la continuidad productiva y la satisfacción de los pedidos, actuando como **regulador entre los ritmos de entrada y salida**.

* **Tipos de inventarios**: de **materias primas**, de **productos semiterminados** y de **productos terminados**.
* **Objetivos**:
  1. **Reducción del riesgo** (stock de seguridad de productos terminados y de materias primas).
  2. **Abaratar** las adquisiciones y la producción.
  3. **Anticipar** variaciones previstas de oferta y demanda.
  4. **Facilitar** el transporte y la distribución del producto.

***

## 2. Costes de los inventarios y nivel adecuado

| Tipo de coste                                                 | Qué incluye                                                                                                                                                                                        | Comportamiento con el nivel de stock                                     |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Almacenamiento / posesión / mantenimiento**                 | Coste de capital, coste de oportunidad, alquiler/amortización de locales, control, manipulación, obsolescencia, etc.                                                                               | **Aumenta** al crecer el inventario.                                     |
| **Reaprovisionamiento / renovación / realización de pedidos** | Costes comerciales, administrativos, de distribución por cada pedido.                                                                                                                              | **Disminuye** al crecer el tamaño del inventario (menos pedidos al año). |
| **Ruptura de stock**                                          | Quedarse sin existencias: en productos terminados $\rightarrow$ pérdida de imagen y ventas; en semiterminados/MP $\rightarrow$ parada total o parcial de producción y costes fijos de inactividad. | **Disminuye** con mayor stock de seguridad.                              |

* **Interesa mantener niveles ALTOS** cuando: costes de pedido elevados, costes de almacenamiento bajos, grandes descuentos por volumen, se espera crecimiento de la demanda o fuertes subidas de precios.
* **Interesa mantener niveles BAJOS** cuando: costes de almacenamiento altos, costes de pedido bajos, demanda estable, proveedores fiables sin problemas de suministro, imposibilidad de aplazar pagos / dificultad financiera, o bajadas de precios esperadas.

***

## 3. Tipos de demanda y sistemas de inventarios

* **Demanda independiente**: determinada directamente por el mercado (**bienes finales**).
* **Demanda dependiente**: vinculada a la demanda de otros productos (componentes, materias primas).

| Sistema                                                   | Funcionamiento                                                                                                              | Aplicación habitual                                                                    |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **Sistema $Q$** (volumen de pedido constante / económico) | Todos los pedidos tienen el mismo tamaño $Q$ y se lanzan cuando el inventario alcanza el punto de pedido.                   | **Artículos caros**, porque reduce la inmovilización de recursos financieros.          |
| **Sistema $P$** (período constante / revisión periódica)  | Se revisa y pide cada intervalo fijo de tiempo $P$; el tamaño del pedido varía según el stock actual y la demanda prevista. | **Productos de poco valor**, ya que requiere mayores inventarios para evitar rupturas. |

***

## 4. Modelo determinista de Wilson (EOQ)

### 4.1 Supuestos del modelo

1. Demanda del producto constante, uniforme y conocida.
2. Plazo de entrega constante.
3. Precio unitario constante e independiente del tamaño del pedido.
4. Coste de mantenimiento proporcional al inventario medio.
5. Precios y coste por pedido constantes.
6. No se permiten rupturas de stock.
7. Producto individual independiente de otros.

### 4.2 Variables y fórmulas

* $Q$: tamaño del pedido; $L$: plazo de entrega (días); $q$: demanda anual (u.f.); $S_s$: stock de seguridad.

* $R$: unidades necesarias para cubrir la demanda durante el plazo de entrega $L$ (además del stock de seguridad):

  $$
  R = L \cdot \frac{q}{360} \qquad \text{(Nivel de inventario en el momento de pedir} = S_s + R\text{)}
  $$

* **Stock medio**:

  $$
  \bar{S} = S_s + \frac{Q}{2}
  $$

* **Coste anual de mantenimiento ($C_P$)**: sea $g$ el coste anual de almacenar 1 unidad (si se incluye coste financiero $i$ sobre un producto de precio $P$ y otros gastos de almacén $a$, entonces $g = a + i\cdot P$):

  $$
  C_P = g \cdot \left(S_s + \frac{Q}{2}\right)
  $$

* **Coste anual de reaprovisionamiento ($C_R$)**: sea $k$ el coste de realizar un pedido:

  $$
  C_R = k \cdot \frac{q}{Q}
  $$

* **Coste total anual**: $C_T = C_P + C_R$.

* **Tamaño óptimo de pedido ($Q^*$, fórmula de Wilson)**: minimiza $C_T$:

  $$
  Q^* = \sqrt{\frac{2\,k\,q}{g}}
  $$

***

## 5. Modelo probabilístico, control de inventarios y Método ABC

### 5.1 Modelo probabilístico

La demanda solo se conoce en términos de probabilidad. Si es aplicable el **Teorema Central del Límite**, se estima mediante una **distribución normal** para fijar el tamaño de pedido y el stock de seguridad.

### 5.2 Control de inventarios

Funciones: mantener registro actualizado (**sistema de inventario continuo**, informatizado), informar cuándo y cuánto pedir, notificar anomalías y elaborar informes para la dirección.

### 5.3 Método ABC (Principio de Pareto)

En los inventarios, un pequeño porcentaje de artículos concentra la mayor parte del valor invertido:

| Grupo       | Proporción de unidades físicas  | Proporción del valor de inversión | Grado de control              |
| ----------- | ------------------------------- | --------------------------------- | ----------------------------- |
| **Grupo A** | Muy pequeña                     | Muy elevado porcentaje            | **Máximo control**.           |
| **Grupo B** | Proporción semejante a su valor | Importancia intermedia            | Control intermedio.           |
| **Grupo C** | Mayor proporción de unidades    | Valor muy pequeño                 | **Menor interés de control**. |

***

## 6. La distribución física

Conjunto de elementos destinados a conducir materialmente el producto del vendedor al comprador con el objetivo de ofrecer un **buen nivel de servicio a coste moderado**.

* **Decisiones clave**: medios de transporte, localización de almacenes/puntos de venta, rutas e itinerarios, nivel y organización de almacenes, disposición de materiales, embalaje, medios propios o ajenos y selección/relación con transportistas.
* **Optimización de envíos**: para minimizar los costes totales de distribución cubriendo las demandas desde los distintos almacenes hacia los puntos de compra se emplea el **modelo de transporte o modelo de Hitchcock** (programación lineal).
