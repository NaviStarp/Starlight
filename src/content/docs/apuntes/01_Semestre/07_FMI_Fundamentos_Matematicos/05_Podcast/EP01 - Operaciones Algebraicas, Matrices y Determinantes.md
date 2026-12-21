---
title: EP01 - Operaciones Algebraicas, Matrices y Determinantes
editUrl: false
tags:
  - uned
  - informatica
  - fmi
  - podcast
---

# Episodio 1. Operaciones Algebraicas, Matrices y Determinantes

Hola, ¿qué tal? Ponte cómodo o cómoda y prepárate para estrenar Fundamentos Matemáticos de la Informática. Hoy atacamos la Unidad Didáctica 1: operaciones algebraicas, matrices y determinantes. Aunque te suene a repaso de bachillerato, en la UNED el salto de rigor es serio: no basta con hacer cuentas mecánicas, te exigen entender la estructura lógica y esquivar trampas muy finas.

Dominar este tema es clave. En el examen presencial de ciento veinte minutos, sobre nueve puntos (normalizados a diez) y donde necesitas al menos un tres con seis sobre diez para sumar la evaluación continua y las actividades adicionales (sin ellas hace falta un cinco sobre nueve, o cuatro con cinco sobre diez aproximadamente solo con la PEC completa), el primer ejercicio vale entre dos puntos y medio y tres. Casi un tercio de la nota sale de aquí: operaciones internas, Gauss-Jordan con matriz de paso y sistemas lineales. Además, todo el álgebra lineal posterior y las matrices del cálculo en varias variables se apoyan en estas bases.

## Mapa del episodio

Como vas sin papel delante, nos centraremos en la intuición y en los fallos típicos de examen. Primero veremos las matrices como máquinas de transformación y las reglas que rompen frente a los números reales. Luego bajaremos a las operaciones internas y las estructuras algebraicas, destacando el paso cero que tantos olvidan. En el tercer bloque destriparemos Gauss-Jordan y las matrices elementales para entender su orden de multiplicación. Después veremos qué mide un determinante y cómo domarlo. Cerraremos con los dos métodos para la matriz inversa, un resumen flash y un mini-quiz hablado.

## Las matrices como máquinas y las trampas de su álgebra

Una matriz es una tabla rectangular de números reales organizada en filas y columnas. Cuando tiene el mismo número de filas que de columnas es una matriz cuadrada. Dentro de las cuadradas destacan la matriz diagonal, con ceros fuera de la diagonal principal, y su caso estrella, la matriz identidad, llena de unos en la diagonal: actúa como el uno en la multiplicación de toda la vida, dejando intacta cualquier matriz que multiplique. También tienes las matrices triangulares, con todo ceros por encima o por debajo de la diagonal, comodísimas para calcular. Y una operación esencial es la transposición: volcar la matriz sobre su diagonal, cambiando filas por columnas. Si tras volcarla queda igual, es simétrica; si queda cambiada de signo, es antisimétrica, lo que obliga a que toda su diagonal sea cero.

La suma y el producto por un número se hacen casilla a casilla, sin misterio. El salto conceptual llega con el producto de matrices, que representa encadenar dos transformaciones, una después de otra. Y aquí aparecen tres diferencias brutales frente a los números reales.

La primera es que el producto no es conmutativo: aplicar primero B y luego A casi nunca equivale a aplicar primero A y luego B. Piensa en vestirte: no da igual ponerte primero los calcetines y luego los zapatos que al revés. Esa misma analogía explica por qué tanto la transpuesta como la inversa de un producto dan la vuelta al orden. Para deshacer el proceso de vestirte te quitas primero los zapatos y luego los calcetines. Olvidar invertir el orden en el producto al transponer o invertir es un error carísimo.

La segunda sorpresa son los divisores de cero: puedes multiplicar dos matrices llenas de números distintos de cero y obtener la matriz nula. La tercera consecuencia es que no hay cancelación directa. Si ves A por B igual a A por C, aunque A no sea nula, no puedes tacharla alegremente; solo puedes cancelarla si sabes que A es regular, es decir, que tiene inversa.

## Operaciones internas y estructuras algebraicas sin tropiezos

En muchos exámenes de la UNED te dan un conjunto y una operación inventada para estudiar sus propiedades. Una operación es interna si toma dos elementos del conjunto y devuelve otro elemento dentro del mismo conjunto. Aquí llega el paso cero obligatorio antes de mirar nada más: comprobar la cerradura. Es como verificar que dos socios de un club producen algo que sigue perteneciendo al club; si te sales del conjunto, ya no es operación interna.

Asegurada la cerradura, revisas cuatro propiedades: conmutativa, que el orden no importe; asociativa, que puedas agrupar paréntesis como quieras; elemento neutro, un elemento invisible que deja igual a cualquier otro al operarlo; y elemento simétrico, un compañero para cada elemento que al operarse devuelve el neutro. Ojo con dos trampas enormes de examen. Primero, si la operación no es conmutativa, hay que comprobar el neutro y el simétrico tanto por la izquierda como por la derecha. Segundo, cuando despejes un candidato a neutro o a simétrico, debes comprobar explícitamente que ese candidato pertenece al conjunto.

Dos ejemplos reales de examen lo ilustran. En uno, sobre intervalos cerrados de la recta real con suma extremo a extremo, al sumar dos intervalos válidos se conserva el orden, así que es cerrada, conmutativa y asociativa. El neutro sale el intervalo de cero a cero, que pertenece al conjunto. Pero el supuesto simétrico del intervalo de dos a cinco sería de menos dos a menos cinco, inválido porque menos dos es mayor que menos cinco: se sale del conjunto.

En otro clásico sobre los reales, una operación con valores absolutos devolvía el producto si ambos eran positivos, el producto cambiado de signo si eran negativos, y cero si tenían signos opuestos. Era conmutativa y asociativa, pero al despejar con uno salía neutro igual a uno, que fallaba con menos uno dando cero. Regla de oro: demostrar exige un argumento general, pero refutar solo requiere un contraejemplo numérico concreto.

Según las propiedades que sumes, subes por la escalera de las estructuras algebraicas: interna y asociativa forman un semigrupo; con neutro, un monoide; con simétrico, un grupo; si además conmuta, un grupo abeliano. Al combinar suma y producto con distributiva nace el anillo, y si el producto tiene unidad, es conmutativo y todos salvo el cero tienen inverso, llegamos al cuerpo, como los números reales o racionales, antesala de los espacios vectoriales.

## Gauss-Jordan, matrices elementales y la matriz de paso

Entramos en la eliminación de Gauss-Jordan. Una matriz está escalonada cuando las filas nulas quedan abajo y cada pivote, el primer número distinto de cero de cada fila, está estrictamente a la derecha del pivote superior. La forma escalonada reducida exige además que cada pivote valga uno y que en su columna todo lo demás, arriba y abajo, sea cero. Lo fantástico es que esta forma escalonada reducida es única para cada matriz, y su número de pivotes define el rango de la matriz.

Solo existen tres operaciones elementales por filas: intercambiar dos filas, multiplicar una fila por un número distinto de cero, y sumar a una fila un múltiplo de otra. Cada operación equivale a multiplicar la matriz por la izquierda por una matriz elemental, que es la matriz identidad tras aplicarle esa única operación. Todas las matrices elementales son invertibles de forma inmediata: el intercambio se deshace repitiéndolo, multiplicar por un escalar se deshace dividiendo por él, y sumar un múltiplo se deshace restándolo.

Atención a la trampa estrella del primer ejercicio. Al aplicar sucesivamente varias operaciones sobre las filas de A, la primera operación queda pegada justo a la izquierda de A, la segunda a la izquierda de la primera, y así sucesivamente. Por tanto, la matriz de paso P que verifica P por A igual a la escalonada reducida se escribe multiplicando las matrices elementales de derecha a izquierda. Escribirlas de izquierda a derecha invierte el producto y arruina la pregunta.

¿Cómo calcular P sin sufrir? Colocas una matriz doble con A a la izquierda y la identidad del mismo tamaño a la derecha, y aplicas las operaciones a la fila entera. Cuando a la izquierda quede la escalonada reducida, a la derecha aparecerá automáticamente la matriz P. Esta P siempre es invertible por ser producto de elementales, aunque no sea única si cambias el orden de pasos. Y cuidado con un matiz de examen: si A no tiene rango completo, no es regular, y su escalonada reducida tendrá filas nulas, así que esa reducida no puede descomponerse en elementales; es la matriz de paso P la que se expresa como producto de elementales.

Este mismo método clasifica y resuelve cualquier sistema lineal al instante. Al reducir la matriz ampliada con los términos independientes, si aparece una fila de ceros en las incógnitas igualada a un número distinto de cero, el sistema es incompatible. Si no hay contradicción y todas las columnas tienen pivote, es compatible determinado con solución única. Si no hay contradicción pero quedan columnas sin pivote, esas incógnitas pasan a ser parámetros libres y el sistema es compatible indeterminado.

## Determinantes, qué miden y cómo domarlos

Pasamos a los determinantes. Geométricamente, si ves las filas o columnas de una matriz cuadrada como las aristas de una caja, el determinante mide el factor de escala del área o del volumen y, con su signo, si la orientación se mantiene o se invierte como en un espejo. Si el determinante vale cero, la caja ha quedado aplastada sin volumen: hay filas o columnas redundantes, se ha perdido información y la matriz no tiene inversa.

En matrices de dos por dos es una resta cruzada; en tres por tres funciona la regla de Sarrus; pero desde orden cuatro Sarrus no vale y toca desarrollar por adjuntos a lo largo de la fila o columna que tenga más ceros, multiplicando cada elemento por el determinante menor que queda al tachar su fila y su columna, y aplicando el signo alterno en tablero de ajedrez empezando por más arriba a la izquierda.

Para no ahogarte en cuentas, combina el desarrollo con las propiedades elementales. El determinante de la transpuesta coincide con el de la matriz, el del producto es el producto de determinantes, y en una matriz triangular basta multiplicar su diagonal principal. Sobre todo, recuerda qué le hace cada operación por filas al determinante: sumar un múltiplo de otra fila no lo altera en absoluto, intercambiar dos filas le cambia el signo, y multiplicar una fila por un escalar lo multiplica por ese escalar.

Aquí acecha otra trampa clásica: si multiplicas toda una matriz cuadrada de orden ene por un escalar lambda, estás multiplicando sus ene filas a la vez, de modo que el determinante sale multiplicado por lambda elevado a ene, nunca por lambda a secas. Por último, los determinantes también hallan el rango de cualquier matriz: es el orden de la mayor submatriz cuadrada con determinante no nulo, algo que en práctica se comprueba orlando, es decir, partiendo de un menor dos por dos distinto de cero y ampliándolo con filas y columnas.

## La matriz inversa por dos caminos y el radar antitrampas

Cerramos con la matriz inversa. Una matriz cuadrada tiene inversa si y solo si su determinante es distinto de cero. Si es distinto de cero, tienes dos caminos.

El primer camino usa la matriz adjunta: calculas los adjuntos de cada posición con su signo en tablero de ajedrez, divides por el determinante y transpones. ¡Cuidado! Olvidar transponer la matriz de adjuntos es uno de los errores más frecuentes de la asignatura. Para matrices de dos por dos tienes un atajo instantáneo: intercambias los dos elementos de la diagonal principal, cambias de signo los otros dos y divides entre el determinante.

El segundo camino es Gauss-Jordan, ideal desde tamaño tres por tres. Pones la matriz junto a la identidad y reduces por filas hasta dejar la identidad a la izquierda; a la derecha aparece la inversa. Si surge una fila de ceros a la izquierda, paras porque no es invertible. Además, las matrices elementales aplicadas de derecha a izquierda descomponen la matriz inversa, y al invertir tanto ese orden como cada matriz elemental obtienes la matriz original descompuesta.

## Resumen flash

Quédate con cuatro ideas clave. Primera: en operaciones internas, comprueba siempre la cerradura primero y verifica que neutro y simétrico pertenezcan al conjunto y actúen por ambos lados. Segunda: el producto matricial no conmuta, admite divisores de cero e invierte el orden al transponer o invertir un producto. Tercera: las operaciones por filas multiplican por la izquierda, así que la matriz de paso se lee de derecha a izquierda. Cuarta: multiplicar toda la matriz por lambda escala el determinante por lambda elevado al orden, y en la inversa por adjuntos es obligatorio transponer la matriz adjunta.

## Mini-quiz de repaso

Vamos con tres preguntas rápidas de recuerdo activo. Piensa la respuesta unos segundos antes de que te la confirme.

Primera pregunta. Despejas el elemento neutro de una operación definida sobre intervalos cerrados y obtienes el intervalo de cero a cero. ¿Ya has terminado de demostrar que existe neutro? Tómate un momento para pensarlo. ... ... Aún no. Primero debes comprobar que ese candidato pertenece de verdad al conjunto y, si la operación no es conmutativa, verificar que funciona tanto por la izquierda como por la derecha.

Segunda pregunta. Al reducir una matriz A aplicas primero la operación E uno y luego la operación E dos. ¿Cómo se escribe la matriz de paso P tal que P por A da la escalonada reducida: E uno por E dos, o E dos por E uno? Piénsalo un segundo. ... ... Exacto, E dos por E uno. Al operar sobre filas multiplicamos por la izquierda, de modo que la primera operación queda pegada a A y las siguientes se acumulan hacia la izquierda.

Tercera pregunta. Tienes una matriz de orden tres con determinante igual a cuatro, y multiplicas toda la matriz por dos. ¿Cuál es el nuevo determinante? Calcúlalo rápido. ... ... Ojo si pensaste ocho. Al ser de orden tres, multiplicas tres filas por dos, así que el determinante se multiplica por dos al cubo, que es ocho. Cuatro por ocho da treinta y dos.

Con esto tienes todo el mapa conceptual del primer tema bajo control. En cuanto llegues a tu mesa, haz un par de ejercicios de Gauss-Jordan y de operaciones internas para soltar la mano. Mucho ánimo con el estudio y nos escuchamos en el próximo episodio.
