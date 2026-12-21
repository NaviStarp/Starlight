---
title: EP07 - Las inversiones y su selección. La rentabilidad de las inversiones
editUrl: false
tags:
  - uned
  - informatica
  - gei
  - podcast
---

# Episodio 7. Las inversiones y su selección y su rentabilidad

Hola, ¿qué tal llevas el estudio? Bienvenido al séptimo episodio de Gestión de Empresas Informáticas. Hoy atacamos uno de los bloques más decisivos del temario: las inversiones, cómo seleccionarlas y cómo medir su rentabilidad. En un test de la UNED con veinte preguntas, donde la mitad son problemas numéricos y cada fallo resta cero coma quince puntos, el Tema 7 es apuesta segura tanto en teoría como en cálculo.

Piensa en una empresa informática que renueva servidores o lanza un servicio en la nube. Toda inversión sacrifica recursos hoy esperando recuperar más valor mañana. En doce minutos dominarás las fórmulas clave y las trampas de examen.

## Mapa del episodio

Vamos a recorrer cinco bloques: qué es invertir y cómo ajustar por riesgo e inflación; métodos estáticos y sus fallos; métodos dinámicos con el VAN, la TIR y su acotación; casos especiales de flujos constantes, crecientes y perpetuos; y finalmente Fisher, distinto riesgo e inversiones mixtas.

## Qué es invertir y cómo se comportan el riesgo y la inflación

Invertir es sacrificar algo inmediato a cambio de una esperanza futura apoyada en el bien adquirido. Podemos clasificar las inversiones en de activo fijo o circulante, y en financieras o productivas. Dentro de las productivas recuerda cinco tipos: reemplazamiento para mantenimiento, reemplazamiento para reducir costes o mejorar tecnológicamente, ampliación de productos o mercados actuales, ampliación a nuevos productos o mercados, e inversiones impuestas por normativa, seguridad o medio ambiente.

Económicamente, todo plan queda definido por su desembolso inicial, A mayúscula, los flujos netos de caja Q sub t en cada instante t, y su riesgo. Visualízalo como menos A hoy, seguido de Q sub uno, Q sub dos, hasta Q sub n.

Primera trampa de examen: las decisiones se toman siempre con flujos netos de caja, nunca con beneficios contables. El flujo neto de caja es cobros menos pagos en el momento t, incluyendo los impuestos sobre el beneficio de la inversión. El beneficio contable mezcla ingresos y gastos devengados, como la amortización, que no suponen salida real de dinero.

¿Por qué un euro hoy vale más que un euro futuro? Por tres razones: disponibilidad para reinvertirlo antes, inflación que reduce el poder de compra, y riesgo de impago. Una inversión solo es realizable si su rentabilidad esperada supera a la requerida.

Para calcular esa rentabilidad requerida ten en cuenta dos ajustes. Primero, la prima de riesgo p sub h, que es la diferencia entre k sub h y el tipo libre de riesgo R sub f; así, la rentabilidad neta de riesgo resta esa prima a la rentabilidad. Segundo, la inflación g: siendo i la rentabilidad real y k la aparente, nunca sumes i más g sin más. La fórmula exacta es k igual a i más g más el producto de i por g. Con un cinco por ciento real y un cuatro por ciento de inflación, la aparente es nueve coma veinte por ciento, no nueve.

## Métodos estáticos y por qué no bastan para decidir

Los métodos estáticos son aproximaciones rápidas con un fallo estructural: ignoran el distinto valor del dinero en el tiempo. Suman euros de distintos años como si fueran homogéneos, igual que sumar peras con manzanas, así que nunca deben ser tu criterio definitivo.

El primero es el plazo de recuperación o pay-back, el tiempo en recuperar A con los flujos de caja; se prefiere el menor plazo. Sus tres defectos son ignorar cuándo llegan los flujos previos al plazo, despreciar totalmente los flujos posteriores y sumar unidades monetarias heterogéneas.

El segundo es el flujo de caja total por unidad monetaria comprometida, r prima, igual a la suma de Q sub uno hasta Q sub n dividida entre A. Se acepta si r prima supera uno, es indiferente en uno y se rechaza por debajo. También suma magnitudes heterogéneas, impide comparar duraciones distintas y no mide una rentabilidad anual real.

El tercero es el flujo de caja medio anual por unidad monetaria comprometida, r doble prima, que divide la media anual de los flujos entre A, arrastrando el mismo defecto temporal. Completan el grupo la comparación de costes, que elige el menor coste anual ignorando flujos y riesgo, y la tasa de rendimiento contable, cociente entre beneficio medio anual e inmovilización media, que además usa beneficio contable.

## Métodos dinámicos: el valor actual neto, la tasa interna de rentabilidad y su acotación

Aquí entramos en los criterios rigurosos, que actualizan los flujos al tipo de descuento k.

El Valor Actual Neto o VAN suma cada flujo Q sub t dividido entre uno más k elevado a t, obteniendo el valor actual, y le resta el desembolso inicial A. Es efectuable si el VAN supera cero, indiferente en cero y no efectuable si es negativo; entre alternativas gana el mayor VAN.

La Tasa Interna de Rentabilidad o TIR, representada por r, es el tipo de descuento que anula el VAN. Es efectuable cuando r es mayor que k. Cuidado si te dan una TIR aparente r sub A y una inflación anual g: la rentabilidad real r sub R es r sub A menos g, dividido todo entre uno más g.

¿Y si el examen te pide acotar la TIR de una inversión simple sin resolver ecuaciones imposibles? Cuando la suma S de todos los flujos supera a A, r es positiva y podemos acotarla con dos variables auxiliares: M, suma de cada t multiplicado por Q sub t, y D, suma de cada Q sub t dividido entre t. La cota inferior r estrella vale S entre A elevado a S entre M, menos uno. La cota superior r doble estrella vale S entre A elevado a D entre S, menos uno (ojo: en las diapositivas oficiales aparece por errata S entre D invertido). Recuerda que M multiplica por t y deja el exponente menor, dándote el suelo, mientras D divide por t y marca el techo.

Menciona también tres criterios dinámicos adicionales: el pay-back con descuento, que actualiza los flujos antes de medir la recuperación pero sigue primando la liquidez sobre los flujos posteriores; la tasa de valor actual T, igual a VAN entre A; y el índice de rentabilidad o beneficio entre coste, que divide el valor actual de todos los cobros entre el valor actual de todos los pagos.

## Casos especiales de flujos constantes, crecientes y perpetuos

En los problemas del test brillan cinco atajos algebraicos que debes llevar de memoria.

Primero, flujos no anuales en instantes t sub i: simplemente elevas uno más k al instante exacto t sub i expresado en años.

Segundo, flujos constantes iguales a Q durante n años: el VAN es menos A más Q por la fracción uno menos uno más k elevado a menos n, dividido entre k.

Tercero, si esos flujos constantes son perpetuos, al tender n a infinito el VAN tiende a menos A más Q entre k, y la TIR r tiende a Q entre A.

Cuarto, flujos crecientes a tasa f, donde cada flujo crece multiplicado por uno más f respecto a Q sub uno: el VAN para n años es menos A más Q sub uno por la fracción cuyo numerador es uno menos el cociente entre uno más f elevado a n y uno más k elevado a n, y cuyo denominador es k menos f.

Quinto, flujos crecientes perpetuos: recuerda la condición obligatoria de que k sea mayor que f. Entonces el VAN tiende a menos A más Q sub uno entre k menos f, y la TIR tiende a Q sub uno entre A, más f. Trampa clásica: usar Q sub uno, no Q sub cero, y no olvidar sumar f al despejar la TIR.

## Conflictos entre criterios, intersección de Fisher e inversiones mixtas

En una inversión simple, con A positivo como desembolso y todos los Q sub t mayores o iguales que cero, el VAN y la TIR siempre coinciden al decidir si se acepta o rechaza un proyecto aislado. Además, cuando k vale cero, el VAN es exactamente menos A más S.

El conflicto surge con proyectos mutuamente excluyentes de igual riesgo cuyas curvas de VAN se cortan en la llamada Intersección de Fisher. Si el corte ocurre con VAN negativo, no hay conflicto en la zona efectuable: ambos criterios ordenan igual. Pero si la intersección ocurre con VAN positivo, para cualquier tipo k inferior a la tasa de Fisher el VAN y la TIR dan ordenaciones contrarias. Recuerda además que, con igual riesgo, la rentabilidad requerida de cada proyecto excluyente es la de la alternativa.

Cuando las inversiones tienen distinto riesgo, se prefiere la de mayor rentabilidad neta de riesgo. Será efectuable si r supera a k, siendo k el máximo entre tres referencias: el tipo libre de riesgo más la prima, la rentabilidad de otra alternativa ajustada por su diferencial de riesgo, y el coste de financiación k sub i.

También conviene recordar la relación perpetua con el pay-back P, igual a A entre Q: en flujos constantes e ilimitados, la TIR tiende a uno entre P y el VAN tiende a Q multiplicado por uno entre k menos P.

Por último, ¿qué pasa en inversiones no simples con flujos negativos intermedios? Según la regla de los signos de Descartes, hay tantas posibles raíces reales positivas para uno más r (es decir, r mayor que menos uno; positivas cuando la suma de flujos supera al desembolso inicial A) como cambios de signo en la serie menos A, Q sub uno hasta Q sub n. Si solo hay un cambio es simple y tiene única solución. Si hay más cambios puede ser no simple pura, con una única TIR positiva, o mixta, con ninguna o varias soluciones reales positivas. Ante esa inconsistencia de la TIR, para decidir efectuabilidad manda el VAN, y para comparar proyectos excluyentes se actualizan los flujos negativos al momento cero sumándolos al desembolso inicial.

## Resumen flash

Cuatro ideas clave para el examen. Primera: trabaja siempre con flujos netos de caja después de impuestos, nunca con beneficios contables, y compone la inflación multiplicando factores. Segunda: los métodos estáticos ignoran el tiempo y sirven como aproximación, no como decisión final. Tercera: en proyectos excluyentes con intersección de Fisher positiva, VAN y TIR chocan por debajo de esa tasa, y en inversiones mixtas la TIR falla y decide el VAN. Cuarta: domina las perpetuidades constantes y crecientes, vigilando que k supere a f.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas en voz alta para fijar lo aprendido.

Primera pregunta. Con rentabilidad real del cinco por ciento e inflación del tres por ciento, ¿por qué la tasa aparente no es el ocho por ciento y cuánto vale realmente? Tómate unos segundos para pensarlo. ... Exacto, porque la fórmula correcta añade el producto cruzado i por g: cinco más tres más cero coma quince da ocho coma quince por ciento.

Segunda pregunta. Dos proyectos excluyentes de igual riesgo se cortan en la intersección de Fisher al diez por ciento con VAN positivo. Si nuestro tipo k es del seis por ciento, ¿coinciden VAN y TIR? Piénsalo un momento. ... Correcto, no coinciden; por debajo de una intersección de Fisher positiva, ambos criterios dan ordenaciones contrarias.

Tercera pregunta. Una inversión perpetua cuesta cien mil euros y da veinticinco mil euros constantes al año. ¿Cuál es su pay-back y su TIR? Date tres segundos. ... Muy bien, el pay-back es cien mil entre veinticinco mil, cuatro años, y la TIR es su inversa, veinticinco por ciento.

Cuarta pregunta. Una serie de flujos presenta tres cambios de signo según Descartes. ¿Por qué no podemos fiarnos ciegamente de la TIR? Piénsalo bien. ... Así es, puede ser una inversión mixta con varias soluciones reales o ninguna, así que debemos usar el VAN directamente.

Enhorabuena por completar el repaso. Haz un par de ejercicios de perpetuidades y cotas de TIR, y nos escuchamos en el próximo episodio. ¡Mucho ánimo!
