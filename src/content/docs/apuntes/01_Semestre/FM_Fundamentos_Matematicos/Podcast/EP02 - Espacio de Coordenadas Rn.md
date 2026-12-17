---
title: EP02 - Espacio de Coordenadas Rn
editUrl: false
tags:
  - uned
  - informatica
  - fmi
  - podcast
---

# Episodio 2. Espacio de Coordenadas Rn

Hola, bienvenido de nuevo a estos repasos de Fundamentos Matemáticos de la Informática. Hoy conquistaremos la Unidad Didáctica dos, dedicada al espacio de coordenadas erre ene. Si en el episodio anterior reunimos las herramientas de matrices, determinantes y Gauss-Jordan, hoy todo cobra sentido geométrico.

Para el examen de la UNED este tema es clave. Casi todo el primer ejercicio de desarrollo, que vale entre dos puntos y medio y tres sobre nueve, sale de aquí, y sin dominarlo se complica el segundo ejercicio sobre aplicaciones lineales y diagonalización. Recuerda que necesitas al menos un tres con seis en el examen para sumar el punto de evaluación continua. No necesitas papel: vamos directos a la intuición y a las trampas típicas de examen.

## Mapa del episodio

Recorreremos cinco paradas. Primero veremos qué es erre ene, las combinaciones lineales y la independencia lineal. Luego abordaremos Rouché-Frobenius y la anatomía de las soluciones mediante el núcleo. En la tercera parada veremos subespacios vectoriales, suma e intersección, bases y dimensión. Después desmontaremos la trampa reina de la UNED: las matrices de cambio de base. Cerraremos traduciendo entre ecuaciones paramétricas e implícitas, más un resumen flash y un mini cuestionario hablado.

## Vectores, combinaciones lineales e independencia lineal

Piensa en erre ene como el conjunto de listas ordenadas de ene números reales. En erre dos dibujan un plano; en erre tres, el espacio habitual; en informática manejamos vectores de cientos de componentes para representar datos. Este espacio trae dos operaciones naturales: sumar listas posición a posición y multiplicarlas por un escalar, que estira, encoge o invierte el vector. Y recuerda un detalle de notación: imaginaremos cada vector colocado en vertical, como una columna.

Sobre esas operaciones nace la combinación lineal. Imagina un robot que solo avanza sumando pasos de ciertos vectores que lleva en su mochila, alargándolos o invirtiéndolos. Que un vector objetivo sea combinación lineal de los de la mochila significa que el robot puede alcanzarlo combinando dosis exactas de cada vector disponible.

Aquí aparece el puente maestro con el tema anterior. Si colocas los vectores de tu mochila como columnas de una matriz, buscar las dosis para fabricar el vector objetivo equivale exactamente a resolver un sistema lineal. Cada incógnita es el peso asignado a una columna. Si el sistema tiene solución, el objetivo es alcanzable; si no, queda fuera de tu alcance.

Con esa imagen del robot, la independencia lineal se vuelve intuitiva. Un conjunto de vectores es linealmente independiente cuando ninguno sobra ni puede construirse mezclando a los otros: cada vector aporta una dirección nueva. Si alguno es una mezcla disfrazada de sus compañeros, el conjunto es linealmente dependiente: llevas peso muerto.

Formalmente, son independientes cuando la única combinación que da el vector nulo pone peso cero a todos. En el examen los metes en una matriz y miras su rango, que cuenta cuántas direcciones nuevas hay. Tres criterios rápidos te ahorrarán tiempo. Primero: son independientes si y solo si el rango iguala al número de vectores, es decir, todas las columnas tienen pivote tras escalonar. Segundo: si tienes más vectores que dimensiones del espacio, por ejemplo cuatro vectores en erre tres, son siempre dependientes sin hacer cuentas. Tercero: en el caso cuadrado de ene vectores en erre ene, basta el determinante; si es distinto de cero, son independientes.

## Sistemas lineales, Rouché-Frobenius y el núcleo

Sabiendo que un sistema lineal pregunta si el término independiente se fabrica con las columnas de la matriz de coeficientes, el teorema de Rouché-Frobenius pasa a ser pura lógica.

Comparamos dos rangos: el de la matriz de coeficientes y el de la matriz ampliada, que añade al final la columna del vector objetivo. Si el rango de la ampliada sube, ese vector objetivo apunta hacia una dirección nueva inalcanzable con tus columnas: el sistema es incompatible y no hay solución.

Si ambos rangos coinciden, el objetivo está al alcance. Aquí hay dos salidas. Cuando el rango iguala al número de incógnitas, todas las columnas son independientes y la solución es única: sistema compatible determinado. Cuando el rango es menor que el número de incógnitas, hay infinitas recetas posibles: sistema compatible indeterminado. Ojo a la trampa clásica: el número de parámetros libres es siempre incógnitas menos rango, nunca ecuaciones menos rango.

Cuando hay infinitas soluciones, toda solución se escribe como una solución particular fija más cualquier vector del núcleo de la matriz. El núcleo reúne las soluciones del sistema homogéneo asociado, es decir, las combinaciones de pesos que dan el vector nulo. Piénsalo como un desplazamiento invisible: una vez encuentras un camino hacia tu destino, puedes añadirle cualquier rodeo que en neto valga cero y seguirás llegando al mismo sitio. Su dimensión coincide con los parámetros libres: incógnitas menos rango.

En convocatorias recientes de evaluación continua suele caer una variante astuta: te entregan la matriz ya reducida, la matriz de paso pe y un vector independiente. Quien tiene prisa reconstruye la matriz original para volver a reducirla y pierde diez minutos. No caigas en eso: como pe por la matriz original da la reducida, basta multiplicar pe por el vector independiente para obtener el sistema equivalente ya reducido, leer la solución particular anulando parámetros libres y sacar la base del núcleo al instante.

## Subespacios vectoriales, bases y operaciones

Un subespacio vectorial es una versión en miniatura de erre ene dentro de él: una recta o un plano que pasan por el origen, o su equivalente en más dimensiones. Según el teorema de caracterización, un subconjunto no vacío es subespacio si y solo si es cerrado bajo combinaciones lineales: tomas dos vectores de dentro, los combinas con cualquier pareja de escalares, y el resultado sigue dentro.

De aquí sale un filtro ultrarrápido de examen. Como puedes multiplicar por cero, todo subespacio contiene al vector nulo. Si te dan un conjunto definido por equis más i griega igual a uno, pruebas el origen y ves que cero más cero no es uno. Ni compruebes nada más: no es subespacio vectorial.

Todo subespacio de erre ene está generado por un conjunto finito de vectores. De ahí surgen dos operaciones que no debes confundir: intersección y suma. La intersección reúne los vectores que cumplen las reglas de ambos a la vez; como es más restrictiva, sus ecuaciones implícitas se obtienen juntando las implícitas de ambos y descartando las redundantes. La suma permite sumar un vector de cada subespacio; como es más expansiva, obtienes un generador juntando los generadores de ambos y limpiando los dependientes. Para controlar que tus cuentas cuadren, verifica siempre la fórmula de Grassmann: la dimensión de la suma iguala la suma de las dimensiones individuales menos la dimensión de la intersección.

Esto nos lleva a la base y dimensión. Una base es el equipo mínimo y completo de un subespacio: genera todo el subespacio y es linealmente independiente. El teorema de la base asegura que todas las bases de un subespacio tienen igual tamaño, llamado dimensión. Por convenio, el subespacio nulo tiene dimensión cero y erre ene tiene dimensión ene. Además, cualquier grupo de ene vectores independientes en erre ene forma automáticamente una base. Fijada una base, todo vector se expresa de forma única como combinación de ella, y esos coeficientes son sus coordenadas. Si no se indica base, asumimos la canónica.

## Matrices de cambio de base y la trampa de la UNED

Llegamos al punto donde más décimas vuelan en Fundamentos Matemáticos: el cambio de base. La guía rápida de examen avisa en rojo porque distintos libros usan convenios opuestos, y la UNED exige su notación oficial.

En el temario oficial, la matriz de cambio de base de A a B transforma coordenadas en base A en coordenadas en base B. La pones a la izquierda, la multiplicas por el vector columna en A y obtienes el vector columna en B. Sus columnas son las coordenadas de los vectores de la base de partida A expresados respecto a la base de llegada B. Grábate esta regla: columnas igual a vectores de salida escritos en el idioma de llegada.

Tres atajos resuelven cualquier ejercicio. Primero: si pasas de una base A hacia la canónica, como los vectores de A ya vienen en canónica, la matriz de A a la canónica coloca los vectores de A en columnas; jamás en filas. Segundo: para ir al revés, de la canónica hacia A, calculas la inversa. Tercero: para ir entre dos bases A y B usas la canónica como puente: primero pasas de A a la canónica y luego de la canónica a B. Leyendo de derecha a izquierda, multiplicas la inversa de B a la izquierda por A a la derecha. Y para el cambio inverso de B a A, inviertes el resultado.

Apunta una variante real de Febrero de dos mil veinte y Febrero de dos mil veintiséis. A veces te definen una base V dando sus vectores directamente como combinaciones lineales de otra base U, sin darlos en canónica. No faltan datos, te están regalando el ejercicio: esos coeficientes colocados por columnas ya son directamente la matriz de cambio de base de V a U.

## Ecuaciones paramétricas e implícitas de subespacios

Cerramos el bloque teórico viendo las dos caras para describir un subespacio de dimensión ka dentro de erre ene: receta constructiva frente a filtro de seguridad.

Las ecuaciones paramétricas son la receta: generan cualquier vector del subespacio ajustando ka parámetros libres, tantos como su dimensión ka, multiplicando cada uno a un vector de la base. Las ecuaciones implícitas o cartesianas son el filtro de entrada: un sistema homogéneo con ene menos ka ecuaciones independientes que todo candidato debe cumplir.

Comprobación de oro: parámetros libres más ecuaciones implícitas independientes siempre suman ene. En erre cuatro, un subespacio de dimensión dos tiene dos parámetros y dos implícitas.

Para pasar de paramétricas o generadores a implícitas, limpia primero los generadores dependientes hasta lograr una base de tamaño ka; si saltas esto contarás mal las ecuaciones. Luego tienes dos métodos. El directo despeja los ka parámetros en ka ecuaciones sencillas y sustituye en las restantes. El método por determinantes añade el vector genérico de incógnitas como columna extra junto a la base e impone que el rango siga siendo ka. Si es un hiperplano de dimensión ene menos uno, basta igualar a cero un único determinante cuadrado. En general, tomas un menor no nulo de orden ka y lo orlas con la columna de incógnitas y cada fila sobrante, igualando esos determinantes a cero.

El viaje inverso, de implícitas a paramétricas y base, es mecánico: resuelves el sistema homogéneo por Gauss-Jordan, asignas parámetros a las incógnitas libres y despejas las principales. Los vectores coeficientes de cada parámetro forman gratis una base.

## Resumen flash

Cerramos con cuatro ideas clave grabadas a fuego. Primera: comprobar si un vector es combinación lineal de otros equivale a resolver un sistema poniéndolos por columnas, y el rango mide las direcciones independientes. Segunda: según Rouché-Frobenius, en un sistema compatible indeterminado los parámetros libres y la dimensión del núcleo valen incógnitas menos rango, nunca ecuaciones menos rango. Tercera: sin vector nulo no hay subespacio; para intersecar subespacios se unen implícitas, para sumarlos se unen generadores, y Grassmann vigila las dimensiones. Cuarta: la matriz de cambio de base de A a B lleva en columnas las coordenadas de A en B y vale la inversa de B por A pasando por la canónica, mientras parámetros más implícitas siempre igualan la dimensión ambiente.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para activar tu memoria. Tras cada pregunta haré una breve pausa.

Primera pregunta. Te dan un subconjunto de erre tres definido por equis uno más dos equis dos menos equis tres igual a cuatro. ¿Es un subespacio vectorial? Tómate unos segundos para pensarlo. Exacto, no lo es. Al probar el vector cero cero cero obtienes cero igual a cuatro; al faltar el vector nulo queda descartado.

Segunda pregunta. Un sistema compatible indeterminado tiene cuatro ecuaciones, cinco incógnitas y rango tres. ¿Cuántos parámetros libres tiene y cuál es la dimensión del núcleo? Piénsalo un momento. Muy bien, dos parámetros libres y núcleo de dimensión dos. No restas las cuatro ecuaciones, sino cinco incógnitas menos el rango tres.

Tercera pregunta. Con notación de la UNED, quieres la matriz de cambio de base de A a B sabiendo ambos conjuntos en base canónica. ¿Qué producto haces? Tómate unos segundos para ordenarlo. Correcto, multiplicas la inversa de B a la izquierda por A a la derecha, ambas con sus vectores en columnas.

Cuarta pregunta. En erre cinco, un subespacio generado por cuatro vectores tiene rango tres. ¿Cuántas ecuaciones implícitas independientes necesita? Piénsalo con calma. Exacto, dos ecuaciones implícitas independientes. El cuarto vector sobraba; como la dimensión real es tres, restas cinco menos tres.

Si has acertado las cuatro, dominas erre ene. Confía en la intuición geométrica y nos escuchamos en el próximo episodio sobre espacios vectoriales generales y aplicaciones lineales. Mucho ánimo y hasta pronto.
