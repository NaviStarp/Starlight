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

:::note[¿De qué va este tema?]
Tener la fábrica lista no sirve si faltan materiales para producir o si el producto terminado no llega a tiempo al cliente. Aquí estudiamos la **logística** y la **gestión de inventarios**: cuánto pedir y cuándo pedirlo con el famoso **modelo de Wilson**, qué artículos vigilar más con el **método ABC** y cómo optimizar el transporte físico.

🎧 [Podcast EP11](/apuntes/01_semestre/04_gei_gestion_empresas/05_podcast/ep11---la-logística) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/04_gei_gestion_empresas/02_repaso_y_chuletas/gei_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/04_gei_gestion_empresas/00_moc_gei)

:::

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_11.pdf`.
:::

***

## 1. Logística e inventarios: concepto y objetivos

La **logística** agrupa las actividades y procesos destinados a gestionar estratégicamente el flujo y almacenamiento de materias primas, componentes, existencias en curso y productos terminados, de modo que estén en la **cantidad adecuada**, en el **lugar correcto** y en el **momento apropiado**.

Un **inventario** es una provisión de materiales que facilita la continuidad productiva y la satisfacción de los pedidos, actuando como **colchón regulador entre los ritmos de entrada y salida**.

* **Tipos de inventarios**: de **materias primas**, de **productos semiterminados** y de **productos terminados**.
* **Objetivos**:
  1. **Reducción del riesgo** (mediante el stock de seguridad de productos terminados y materias primas).
  2. **Abaratar** las adquisiciones y la producción (aprovechando economías de escala o descuentos).
  3. **Anticipar** variaciones previstas de oferta y demanda.
  4. **Facilitar** el transporte y la distribución del producto.

***

## 2. Costes de los inventarios y nivel adecuado

Gestionar un almacén exige equilibrar tres fuerzas opuestas:

| Tipo de coste                                                 | Qué incluye                                                                                                                                                                                        | Comportamiento con el nivel de stock                                 |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Almacenamiento / posesión / mantenimiento**                 | Coste de capital, coste de oportunidad, alquiler/amortización de locales, control, manipulación, obsolescencia, etc.                                                                               | **Aumenta** al crecer el inventario.                                 |
| **Reaprovisionamiento / renovación / realización de pedidos** | Costes comerciales, administrativos y de distribución por cada pedido realizado.                                                                                                                   | **Disminuye** al crecer el tamaño del pedido (menos pedidos al año). |
| **Ruptura de stock**                                          | Quedarse sin existencias: en productos terminados $\rightarrow$ pérdida de imagen y ventas; en semiterminados/MP $\rightarrow$ parada total o parcial de producción y costes fijos de inactividad. | **Disminuye** con mayor stock de seguridad.                          |

* **Interesa mantener niveles ALTOS** cuando: los costes de pedido son elevados, los costes de almacenamiento bajos, hay grandes descuentos por volumen, se espera crecimiento de la demanda o fuertes subidas de precios.
* **Interesa mantener niveles BAJOS** cuando: los costes de almacenamiento son altos, los costes de pedido bajos, la demanda es estable, los proveedores son fiables sin problemas de suministro, hay dificultad financiera / imposibilidad de aplazar pagos, o se esperan bajadas de precios.

***

## 3. Tipos de demanda y sistemas de inventarios

* **Demanda independiente**: determinada directamente por el mercado (**bienes finales**).
* **Demanda dependiente**: vinculada a la demanda de otros productos de nivel superior (componentes, materias primas).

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

### 4.2 Perfil en «diente de sierra» y fórmulas

Como la demanda es uniforme y el pedido llega de golpe tras $L$ días, el nivel de almacén dibuja un **diente de sierra**:

```text
Stock
  ▲
Q + Ss ┤ |\            |\            |\
       | | \           | \           | \
       | |  \          |  \          |  \
Ss + R ┤ |---\---------|-- \---------|-- \----  <-- Punto de pedido (se pide Q)
       | |   :\        |   :\        |   :\
    Ss ┤-+---:-\-------+---:-\-------+---:-\--  <-- Stock de seguridad (Ss = 0 en determinista puro)
       └─────┴─┴───────────┴─┴───────────┴─┴──► Tiempo
             ◄L►           ◄L►           ◄L►
```

* Al llegar un pedido de tamaño $Q$, el inventario sube al máximo ($Q + S_s$) y va bajando en línea recta según se vende o consume.
* Cuando quedan $L$ días para tocar $S_s$, el stock cruza el **punto de pedido** ($S_s + R$) y se lanza la nueva orden de $Q$ unidades.
* Justo cuando el stock toca $S_s$, llega el nuevo lote y el ciclo se repite. Por simetría triangular, el **stock medio** de ciclo es siempre $Q/2$.

:::note[Aclaraciones clave de examen sobre variables y supuestos]


1. **Stock de seguridad ($S_s$)**: en el caso determinista puro (demanda y entrega 100% conocidas), **$S_s = 0$**. Si aun así la empresa mantiene un $S_s$ fijo, solo añade un coste constante $g \cdot S_s$ sin alterar el tamaño óptimo $Q^*$.
2. **Año comercial de 360 días**: al igual que en el [Tema 8](/apuntes/01_semestre/04_gei_gestion_empresas/01_temario/tema-8-las-fuentes-de-financiación-y-su-selección-el-coste-del-capital), la demanda diaria se calcula dividiendo entre **360 días** ($q/360$).
3. **Coste total ($C_T$)**: $C_T = C_P + C_R$ representa únicamente el **coste anual de gestión de inventarios** (**excluye** el coste de adquisición de la mercancía $P \cdot q$, ya que el precio $P$ es constante).
4. **Cuidado con la letra $P$**: en la Sección 3 (**Sistema $P$**), $P$ designa el **período constante de revisión**; en el modelo de Wilson, $P$ designa el **precio unitario** del artículo (y $C_P$ el coste de *posesión*).

:::

* **Variables**: $Q$ = tamaño del pedido; $L$ = plazo de entrega (días); $q$ = demanda anual (u.f.); $S_s$ = stock de seguridad ($0$ en determinista puro).

* **Punto de pedido ($R$)**: unidades necesarias para cubrir la demanda durante el plazo de entrega $L$ (si existe $S_s$, el nivel de inventario en el momento de pedir es $S_s + R$):

  $$
  R = L \cdot \frac{q}{360}
  $$

* **Stock medio ($\bar{S}$)**:

  $$
  \bar{S} = S_s + \frac{Q}{2}
  $$

* **Coste anual de mantenimiento o posesión ($C_P$)**: sea $g$ el coste anual de almacenar 1 unidad (si se desglosa en coste financiero $i$ sobre un producto de precio $P$ más otros gastos de almacén $a$, entonces $g = a + i\cdot P$):

  $$
  C_P = g \cdot \left(S_s + \frac{Q}{2}\right)
  $$

* **Coste anual de reaprovisionamiento ($C_R$)**: sea $k$ el coste fijo de realizar un pedido (y $q/Q$ el número de pedidos al año):

  $$
  C_R = k \cdot \frac{q}{Q}
  $$

* **Coste total anual de gestión de inventarios ($C_T$)**:

  $$
  C_T = C_P + C_R = g \cdot \left(S_s + \frac{Q}{2}\right) + k \cdot \frac{q}{Q}
  $$

* **Tamaño óptimo de pedido ($Q^*$, fórmula de Wilson)**: se obtiene derivando $C_T$ respecto a $Q$ e igualando a cero (en el óptimo con $S_s = 0$, $C_P = C_R$):

  $$
  Q^* = \sqrt{\frac{2\,k\,q}{g}}
  $$

:::note[Mini-ejemplo numérico: Wilson ( $Q^*$) y punto de pedido ($R$)]
Una empresa consume $q = 3\,600\text{ unidades/año}$ de un componente. Cada pedido tiene un coste administrativo/transporte de $k = 50\,€$, almacenar una unidad cuesta $g = 4\,€\text{/año}$ y el proveedor tarda $L = 5\text{ días}$ en entregar ($S_s = 0$).

1. **Lote económico óptimo**:
   $Q^* = \sqrt{\frac{2 \cdot 50 \cdot 3\,600}{4}} = \sqrt{90\,000} = 300\text{ unidades/pedido}$
2. **Frecuencia de pedidos**: $3\,600 / 300 = 12\text{ pedidos/año}$ (uno cada $360 / 12 = 30\text{ días}$).
3. **Punto de pedido**: la demanda diaria es $3\,600 / 360 = 10\text{ u./día}$, luego hay que pedir cuando queden:
   $R = 5 \cdot 10 = 50\text{ unidades}$
4. **Coste anual de gestión**: $C_P = 4 \cdot \frac{300}{2} = 600\,€$ y $C_R = 50 \cdot \frac{3\,600}{300} = 600\,€ \implies C_T = 1\,200\,€$ *(fíjate en que en el óptimo, cuando $S_s = 0$, siempre coinciden $C_P = C_R$)*.

:::

***

## 5. Modelo probabilístico, control de inventarios y Método ABC

### 5.1 Modelo probabilístico

En la realidad la demanda solo se conoce en términos de probabilidad. Si es aplicable el **Teorema Central del Límite**, la demanda agregada se aproxima mediante una **distribución normal** para fijar el tamaño de pedido y el stock de seguridad ($S_s > 0$) acorde al nivel de servicio deseado.

### 5.2 Control de inventarios

Sus funciones son mantener un registro actualizado (**sistema de inventario continuo**, informatizado), informar cuándo y cuánto pedir, notificar anomalías y elaborar informes para la dirección.

### 5.3 Método ABC (Principio de Pareto)

En casi todos los almacenes se cumple la regla de Pareto: un pequeño porcentaje de artículos concentra la mayor parte del valor invertido, por lo que no conviene vigilar todos por igual:

| Grupo       | Proporción de unidades físicas  | Proporción del valor de inversión | Grado de control                                       |
| ----------- | ------------------------------- | --------------------------------- | ------------------------------------------------------ |
| **Grupo A** | Muy pequeña                     | Muy elevado porcentaje            | **Máximo control** (revisión continua).                |
| **Grupo B** | Proporción semejante a su valor | Importancia intermedia            | Control intermedio.                                    |
| **Grupo C** | Mayor proporción de unidades    | Valor muy pequeño                 | **Menor interés de control** (procedimientos simples). |

***

## 6. La distribución física

Comprende el conjunto de elementos destinados a conducir materialmente el producto desde el vendedor hasta el comprador, con el objetivo de ofrecer un **buen nivel de servicio a coste moderado**.

* **Decisiones clave**: medios de transporte, localización de almacenes/puntos de venta, rutas e itinerarios, nivel y organización de almacenes, disposición de materiales, embalaje, medios propios o ajenos y selección/relación con transportistas.
* **Optimización de envíos (Modelo de Transporte o de Hitchcock)**: es un caso particular de programación lineal que minimiza el coste total de enviar mercancía desde $n$ almacenes (u orígenes, con oferta/capacidad $Q_i$) hasta $m$ puntos de compra (o destinos, con demanda $C_j$). Si $X_{ij} \ge 0$ es la cantidad transportada del origen $i$ al destino $j$ con coste unitario $c_{ij}$:

  $$
  \min Z = \sum_{i=1}^{n}\sum_{j=1}^{m} c_{ij}\,X_{ij}
  $$

  sujeto a las restricciones de **oferta** (capacidad de cada origen) y **demanda** (necesidad de cada destino):

  $$
  \sum_{j=1}^{m} X_{ij} \le Q_i \quad (i = 1, \dots, n) \qquad\qquad \sum_{i=1}^{n} X_{ij} \ge C_j \quad (j = 1, \dots, m) \qquad\qquad X_{ij} \ge 0
  $$

***

## 7. La traslación de los inventarios *(Epígrafe oficial 11.9)*

La **traslación de inventarios** consiste en desplazar total o parcialmente la carga financiera y los costes de almacenamiento/ruptura hacia otro eslabón de la cadena de suministro:

* **Hacia atrás (proveedores):** exigir entregas frecuentes y pequeños lotes justo cuando se necesitan (filosofía **JIT — _Just In Time_**) o inventarios en consignación (la propiedad sigue siendo del proveedor hasta su uso).
* **Hacia adelante (clientes / distribuidores):** ofrecer descuentos por volumen para trasladar el stock al mayorista/minorista o trabajar bajo pedido (*build-to-order*, típico en fabricantes de PCs).
* **Efecto global:** reduce el fondo de maniobra inmovilizado en la empresa focal, aunque solo optimiza el canal completo si el eslabón que asume el stock lo gestiona con menor coste o mejor información de demanda.
