---
title: EP11 - La logística
editUrl: false
tags:
  - uned
  - informatica
  - gei
  - podcast
---

# Episodio 11. La logística

Hola, qué tal. Bienvenido a este Episodio 11 de Gestión de Empresas Informáticas. Hoy cerramos el bloque de operaciones entrando en la logística, la gestión de inventarios y la distribución física. En el examen tipo test de la UNED, con veinte preguntas repartidas entre teoría y problemas numéricos, donde cada acierto suma medio punto y cada fallo resta cero coma quince, este tema suele aportar puntos clave tanto en teoría como en cálculo mediante el modelo de Wilson. Con el listón del aprobado en cinco coma seis, asegurar estas preguntas sin caer en sus trampas clásicas marca la diferencia.

## Mapa del episodio

En este episodio recorreremos el tema completo en seis bloques. Empezaremos definiendo la logística, los tipos de inventarios y sus objetivos. Después veremos los tres costes del stock y cuándo conviene tener niveles altos o bajos. En tercer lugar distinguiremos la demanda independiente de la dependiente y compararemos los sistemas Q y P. La cuarta parada será el modelo determinista de Wilson con sus fórmulas y trampas habituales. Luego pasaremos al modelo probabilístico, el control continuo y el método ABC de Pareto. Cerraremos con la distribución física y el modelo de transporte de Hitchcock.

## Logística e inventarios como reguladores de la empresa

La logística comprende las actividades y procesos para administrar estratégicamente el flujo y almacenamiento de materias primas, componentes, existencias en proceso y productos terminados. Su meta se resume en tres exigencias de test: tener los materiales en la cantidad adecuada, en el lugar correcto y en el momento apropiado.

Para lograr esa sincronización existe el inventario. Imagínalo como un depósito regulador entre dos tuberías con ritmos distintos: es una provisión de materiales que facilita la continuidad productiva y la satisfacción de los pedidos, regulando los ritmos de entrada y salida.

Según la fase productiva, distinguimos inventarios de materias primas, de productos semiterminados y de productos terminados. Sus objetivos son cuatro: reducir el riesgo mediante stock de seguridad de productos terminados y materias primas; abaratar las adquisiciones y la producción; anticipar variaciones previstas de oferta y demanda; y facilitar el transporte y la distribución del producto.

## Costes del inventario y nivel adecuado

Tener existencias protege la actividad, pero cuesta dinero. El tema clasifica los costes de inventario en tres grupos según cómo reaccionan al aumentar el stock.

Primero, el coste de almacenamiento, posesión o mantenimiento. Incluye el coste de capital y de oportunidad, alquiler o amortización de locales, control, manipulación y obsolescencia. Este coste aumenta al crecer el inventario.

Segundo, el coste de reaprovisionamiento, renovación o realización de pedidos. Abarca los costes comerciales, administrativos y de distribución de cada pedido. Disminuye al crecer el tamaño del inventario, porque se tramitan menos pedidos al año.

Tercero, el coste de ruptura de stock, que surge al quedarse sin existencias. Atento al matiz de examen: en productos terminados causa pérdida de imagen y ventas; en semiterminados o materias primas provoca parada total o parcial de producción y costes fijos de inactividad. Este coste disminuye con un mayor stock de seguridad.

Con esta lógica sabemos cuándo interesa mantener niveles altos o bajos. Conviene mantener niveles altos cuando los costes de pedido son elevados y los de almacenamiento bajos, cuando hay grandes descuentos por volumen, o si se espera crecimiento de la demanda o fuertes subidas de precios. Conviene mantener niveles bajos cuando almacenar es caro y pedir es barato, con demanda estable y proveedores fiables sin problemas de suministro, ante dificultad financiera o imposibilidad de aplazar pagos, o si se esperan bajadas de precios.

## Tipos de demanda y sistemas de reposición

Conviene distinguir dos tipos de demanda. La demanda independiente viene determinada directamente por el mercado, propia de los bienes finales. La demanda dependiente está vinculada a la demanda de otros productos, como componentes o materias primas.

Para reponer existencias se usan dos sistemas clásicos que en el test suelen intercambiar como trampa. En el sistema Q, de volumen de pedido constante o económico, todos los pedidos tienen el mismo tamaño Q y se lanzan cuando el inventario alcanza el punto de pedido. La cantidad es fija y el momento varía según el consumo. Se aplica a artículos caros porque reduce la inmovilización de recursos financieros.

En el sistema P, de período constante o revisión periódica, se revisa y se pide siempre cada intervalo fijo de tiempo P, variando el tamaño del pedido según el stock actual y la demanda prevista. Como requiere mayores inventarios para evitar rupturas entre revisiones, se emplea en productos de poco valor. Regla rápida: Q de artículos caros y cantidad fija; P de período fijo y poco valor.

## El modelo determinista de Wilson paso a paso

Entramos en el corazón numérico del tema: el modelo determinista de Wilson o lote económico. Parte de siete supuestos: demanda constante, uniforme y conocida; plazo de entrega constante; precio unitario constante e independiente del tamaño del pedido; coste de mantenimiento proporcional al inventario medio; precios y coste por pedido constantes; prohibición de rupturas de stock; y producto individual independiente de otros.

Sus variables son Q como tamaño del pedido, L como plazo de entrega en días, q minúscula como demanda anual en unidades físicas y S sub s como stock de seguridad.

Durante el plazo de entrega L se consumen R unidades, calculadas multiplicando L por el cociente entre q y trescientos sesenta días. Ojo a dos trampas: en Wilson se usan trescientos sesenta días, no trescientos sesenta y cinco; y el punto de pedido, es decir, el inventario en el momento de pedir, no es solo R, sino el stock de seguridad más R.

El stock medio, S barra, suma el stock de seguridad más la mitad del lote, Q dividido entre dos. A partir de ahí, el coste anual de mantenimiento o posesión, C sub P, multiplica g por ese stock medio, donde g es el coste anual de almacenar una unidad. Y aquí llega la trampa estrella de la Guía Rápida: si además de otros gastos de almacén a existen un coste financiero i y un precio unitario P, entonces g no es solo a, sino a más i por P. Olvidar el coste financiero i por P arruina todo el cálculo.

El coste anual de reaprovisionamiento, C sub R, multiplica el coste k de cada pedido por el número de pedidos anuales, q dividido entre Q. Sumando C sub P y C sub R obtenemos el coste total anual, C sub T. Y el tamaño óptimo de pedido de Wilson que minimiza ese coste total es la raíz cuadrada de dos por k por q dividido entre g. Recuerda que el stock de seguridad no aparece dentro de esa raíz, pero sí entra en el punto de pedido, el stock medio y el coste total.

## Modelo probabilístico, control continuo y método ABC

Cuando la demanda solo se conoce en términos de probabilidad pasamos al modelo probabilístico. Si es aplicable el Teorema Central del Límite, se estima mediante una distribución normal para fijar el tamaño de pedido y el stock de seguridad.

En la gestión diaria, el control de inventarios mantiene un registro actualizado mediante un sistema de inventario continuo informatizado, informa cuándo y cuánto pedir, notifica anomalías y elabora informes para la dirección.

Para priorizar esfuerzos se aplica el Método ABC, basado en el Principio de Pareto: un pequeño porcentaje de artículos concentra casi todo el valor invertido. El grupo A reúne muy pocas unidades físicas pero un porcentaje altísimo del valor, exigiendo máximo control. El grupo B guarda una proporción semejante entre unidades y valor, con control intermedio. El grupo C agrupa la mayor parte de unidades físicas pero un valor muy pequeño, por lo que requiere menor interés de control. No caigas en la trampa de pensar que el grupo A tiene más unidades físicas; es justo al revés.

## La distribución física y el modelo de Hitchcock

Cerramos con la distribución física, conjunto de elementos que conducen materialmente el producto del vendedor al comprador buscando un buen nivel de servicio a coste moderado. Sus decisiones clave abarcan medios de transporte, localización de almacenes y puntos de venta, rutas e itinerarios, nivel y organización de almacenes, disposición de materiales, embalaje, medios propios o ajenos y relación con transportistas.

Para minimizar los costes totales de distribución cubriendo las demandas desde varios almacenes hasta los puntos de compra se usa programación lineal mediante el modelo de transporte o modelo de Hitchcock. Retén ese nombre propio para la teoría.

## Resumen flash

Cuatro ideas esenciales para el examen. Primera, el inventario regula entradas y salidas equilibrando el coste de almacenamiento que crece con el stock, el de reaprovisionamiento que baja con pedidos mayores y el de ruptura que cae con más stock de seguridad. Segunda, el sistema Q de cantidad fija es para artículos caros y el sistema P de período fijo para productos baratos. Tercera, en Wilson el lote óptimo es la raíz cuadrada de dos por k por q dividido entre g, sumando i por P dentro de g si hay coste financiero, usando trescientos sesenta días y sumando el stock de seguridad al punto de pedido y al stock medio. Cuarta, el método ABC centra el máximo control en el grupo A y la distribución física optimiza envíos con el modelo de Hitchcock.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas de recuerdo activo.

Primera pregunta. Si los gastos de almacén son tres euros por unidad al año, el precio unitario es cuarenta euros y el coste financiero es del diez por ciento, ¿cuánto vale g en la fórmula de Wilson? Tómate unos segundos para pensarlo... ... Exacto, siete euros: tres más el diez por ciento de cuarenta, que son cuatro.

Segunda pregunta. ¿Qué sistema de inventario se aplica habitualmente a artículos caros, el sistema Q o el sistema P? Piénsalo un momento... ... Muy bien, el sistema Q de volumen de pedido constante, porque reduce la inmovilización financiera.

Tercera pregunta. En el método ABC de Pareto, ¿qué grupo tiene mayor proporción de unidades físicas pero un valor muy pequeño? Unos segundos... ... Correcto, el grupo C.

Cuarta pregunta. ¿Qué modelo de programación lineal optimiza los envíos desde varios almacenes hacia los puntos de compra? Tómate un instante... ... Eso es, el modelo de transporte o modelo de Hitchcock.

Con esto tienes todo el Tema 11 atado y listo para sumar puntos. Repasa las fórmulas en voz alta y nos escuchamos en el siguiente episodio. ¡Mucho ánimo!
