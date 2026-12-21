---
title: EP06 - Circuitos de Corriente Alterna
editUrl: false
tags:
  - uned
  - informatica
  - ffi
  - podcast
---

# Episodio 6. Circuitos de Corriente Alterna

Hola, qué tal estás. Bienvenido al Episodio 6 de Fundamentos Físicos de la Informática. Hoy dejamos la corriente continua y los transitorios para meternos en la corriente alterna. Si este tema te suena a complejos interminables, quédate conmigo doce minutos porque vamos a convertirlo en pura intuición física y geométrica.

Este capítulo pesa mucho en la nota. Entre 2022 y 2026 fue casi siempre la quinta pregunta del examen. En el formato actual 2026-2027 su valor es doble: en la primera parte necesitas acertar cuatro de seis miniproblemas exactos para pasar el corte, y calcular una capacidad de resonancia o una potencia activa es candidato fijo, además de salir en el problema extenso de circuitos junto a transitorios.

## Mapa del episodio

Para orientarte mientras caminas o viajas, recorreremos cinco bloques. Veremos qué es una señal sinusoidal, por qué manda el valor eficaz y cómo el fasor congela ondas en vectores. Después entenderemos impedancia, admitancia y quién adelanta a quién. Luego aplicaremos las leyes de continua en complejo y el teorema del coseno cuando solo dan módulos. Desmontaremos la trampa de la resonancia en paralelo, y cerraremos con potencia compleja, factor de potencia, un método de autocorrección y el mini-quiz final.

## Señales alternas, valores eficaces y la idea de fasor

Una señal alterna sinusoidal oscila con pulsación omega, igual a dos pi por la frecuencia en hercios. Aunque su media en un ciclo es cero, calienta una estufa porque manda su equivalente térmico en continua: el valor eficaz o RMS. Para obtenerlo a partir de la amplitud máxima o valor de pico, hay que dividir siempre entre la raíz cuadrada de dos.

Aquí llega la trampa número uno, el error más frecuente del capítulo. A veces el enunciado da el fasor en voltios eficaces, pero otras veces da la expresión temporal, por ejemplo ciento cincuenta por seno de cincuenta t. Ese ciento cincuenta es el valor de pico, no el eficaz. Si lo metes directo en la fórmula de potencia sin dividirlo antes entre raíz de dos, o sin multiplicar el producto de amplitudes por un medio, tu potencia saldrá el doble y perderás el miniproblema. Vigila también la calculadora: los argumentos del seno o coseno temporal van en radianes, mientras las fases en grados exigen modo DEG.

Y qué es un fasor. Imagina un reloj con una sola aguja girando a velocidad angular omega; su sombra horizontal dibuja una onda coseno. Como en un circuito lineal alimentado por una única fuente todo gira al mismo ritmo, paramos el reloj y hacemos una foto fija. La longitud de cada aguja es el valor eficaz y su ángulo es la fase. Eso es un fasor: un número complejo que transforma ecuaciones diferenciales en aritmética de vectores. Recuerda usar la letra jota para la unidad imaginaria y no confundirla con la intensidad, y ten presente que el seno va noventa grados retrasado respecto al coseno si toca alinear señales.

## Impedancia, admitancia y la danza de desfase en cada componente

Congelado el circuito en fasores, la Ley de Ohm sigue intacta, pero la resistencia generalizada se llama impedancia, zeta en ohmios. Tiene parte real, la resistencia que disipa calor, y parte imaginaria, la reactancia que almacena y devuelve energía. Su inversa es la admitancia, ye en siemens, suma de conductancia real y susceptancia imaginaria. La impedancia es comodísima en serie; la admitancia te salva en paralelo porque las admitancias de ramas paralelas se suman directamente.

En una resistencia pura, la reactancia es nula: tensión e intensidad van en fase, sin desfase. En cambio, la bobina odia los cambios bruscos de corriente porque defiende su campo magnético. Si aplicas un tirón de tensión, primero aparece el voltaje y la corriente llega un cuarto de ciclo después: la tensión adelanta noventa grados a la corriente. Su impedancia es positiva, jota por omega por la inductancia, así que a mayor frecuencia más se opone, mientras que en continua es un cortocircuito.

El condensador hace lo opuesto: odia cambios bruscos de tensión entre sus placas. Para que suba el voltaje primero debe entrar carga, así que la corriente adelanta noventa grados a la tensión. Su impedancia lleva signo menos, menos jota entre omega por la capacidad: al subir la frecuencia deja pasar la corriente con facilidad, mientras en continua bloquea el paso como un circuito abierto. Si dudas en el examen, recuerda la regla en inglés ELI the ICE man: en la L de bobina la E de tensión va antes que la I; en la C de condensador la I va antes que la E.

## Análisis de circuitos en alterna y el truco geométrico de los fasores

La gran ventaja de los fasores es que todas las técnicas de corriente continua siguen siendo válidas: Kirchhoff, divisores, Millman, Thévenin y Norton funcionan igual sustituyendo resistencias por impedancias complejas. Eso sí, pasa siempre milihenrios, microfaradios y demás prefijos al Sistema Internacional antes de teclear en la calculadora.

Ahora bien, en exámenes recientes como junio de 2026 apareció una variante muy ingeniosa donde solo te dan módulos eficaces. Imagina que un amperímetro mide treinta amperios entrando a un nudo y la corriente se bifurca en dos ramas en paralelo de veinte amperios y quince amperios. Si sumas veinte más quince obtienes treinta y cinco y parece imposible que entren treinta. Qué ocurre. Que el amperímetro mide solo la longitud de las agujas, pero ignora su ángulo. Kirchhoff se cumple vectorialmente, como caminar veinte pasos al este y quince hacia el noreste: la distancia resultante puede ser perfectamente treinta.

Cuando solo tengas módulos eficaces, dibuja el triángulo de corrientes punta con cola y aplica el teorema del coseno: el cuadrado de la corriente total es la suma de los cuadrados de ambas ramas más el doble de su producto por el coseno del ángulo relativo entre ellas. Así obtienes el desfase al instante, fijas la tensión desde la rama puramente resistiva y despejas cualquier impedancia desconocida.

## Resonancia en serie y la trampa de la resonancia en paralelo

La resonancia es otro clásico absoluto de la UNED. Físicamente ocurre cuando los efectos contrarios de bobinas y condensadores se anulan desde el punto de vista de la fuente: toda parte imaginaria desaparece, la impedancia o admitancia equivalente se vuelve puramente real, y la tensión e intensidad totales quedan en fase con factor de potencia uno.

En un circuito serie con resistencia, bobina y condensador, se anula la parte imaginaria de la impedancia cuando ambas reactancias se igualan, dando la conocida pulsación igual a uno entre la raíz de L por C. Ahí la impedancia es mínima, igual a la resistencia, y la corriente es máxima.

Pero cuidado con la gran trampa del examen: en la UNED casi siempre cae resonancia en paralelo, y aplicar a ciegas uno entre raíz de L por C cuando hay resistencias dentro de las ramas es un fallo grave. En una bobina real con resistencia propia en serie conectada en paralelo con un condensador, debes trabajar con admitancias y exigir que la parte imaginaria de la admitancia total sea cero. Al sumar más jota omega C con la inversa de R más jota omega L multiplicada por su conjugado, obtienes que la capacidad de resonancia es L dividida entre la suma de R al cuadrado más omega al cuadrado por L al cuadrado.

Fíjate también en la variante de junio de 2025: una resistencia en paralelo con una rama serie de resistencia, bobina y condensador ante una fuente ideal de tensión. La corriente por la resistencia suelta es fija, y la rama tanque entra en resonancia serie cuando ambas reactancias se igualan, dando corriente máxima en esa rama mientras el conjunto logra factor de potencia unidad. Lee siempre si piden corriente total mínima o corriente de rama máxima.

## Potencia en alterna, factor de potencia y doble comprobación

Cerramos la teoría con la potencia. Imagina una jarra de cerveza: la cerveza líquida útil es la potencia activa P en vatios, la única energía media que se transforma en calor o trabajo y se disipa exclusivamente en las resistencias. La espuma superior es la potencia reactiva Q en voltiamperios reactivos, energía que va y viene cargando campos magnéticos o eléctricos sin consumo neto; por convenio es positiva en cargas inductivas y negativa en las capacitivas. La capacidad total de la jarra, combinando ambas por Pitágoras, es la potencia aparente S en voltiamperios, igual al producto de tensión eficaz por corriente eficaz. El cociente entre cerveza y jarra, es decir P entre S, es el factor de potencia, igual al coseno del desfase fi.

Para calcularlas de una vez existe la potencia compleja: multiplicas el fasor de tensión eficaz por el complejo conjugado del fasor de corriente eficaz. Su parte real es P y la imaginaria es Q. Cuidado con la trampa del conjugado: si olvidas cambiar el signo al ángulo de la corriente y la tensión tiene ángulo distinto de cero grados, salen mal tanto P como Q (solo cuando la tensión lleva fase cero se salva P y se invierte únicamente el signo de Q).

Y llévate este truco de oro para autocorregirte en el examen: calcula la potencia activa P primero mediante la tensión eficaz por la corriente eficaz del generador por el coseno de fi, y después suma el cuadrado de la corriente eficaz por la resistencia en cada resistencia individual del circuito. Si ambos caminos te dan exactamente el mismo número en vatios, tienes la garantía matemática de que tus mallas y nudos están perfectos.

## Resumen flash

Recopilemos cuatro ideas clave. Primera, pasa siempre amplitudes máximas temporales a valores eficaces dividiendo entre raíz de dos antes de calcular potencias, y vigila grados frente a radianes en tu calculadora. Segunda, en la bobina la tensión adelanta noventa grados a la corriente y en el condensador ocurre al revés, regla ELI the ICE man. Tercera, con solo módulos aplica el teorema del coseno al triángulo de fasores, y en resonancia paralelo iguala a cero la parte imaginaria de la admitancia total sin copiar la fórmula de serie. Cuarta, la potencia activa solo se disipa en resistencias, la potencia compleja conjuga la corriente y la doble comprobación de vatios verifica todo el circuito.

## Mini-quiz de repaso

Vamos con cuatro preguntas rápidas para fijar lo aprendido.

Primera pregunta. El enunciado da un generador de cien por el seno de doscientos t voltios y te pide la potencia activa. Si trabajas con amplitudes máximas en vez de valores eficaces, qué factor te falta para no obtener el doble de potencia. Tómate unos segundos para pensarlo. ... ... Exacto, falta multiplicar por un medio, o bien dividir ambas amplitudes máximas entre raíz de dos antes de multiplicarlas.

Segunda pregunta. En un circuito tanque con una resistencia en serie con una bobina, puestas en paralelo con un condensador, qué condición debes igualar a cero para hallar la capacidad de resonancia. Piénsalo un instante. ... ... Muy bien, debes igualar a cero la parte imaginaria de la admitancia total, nunca aplicar sin más uno entre raíz de L por C.

Tercera pregunta. A un nudo llegan dos corrientes eficaces de diez amperios cada una y la corriente total eficaz medida es menor que veinte amperios. A qué se debe. Date unos segundos. ... ... Eso es, a que Kirchhoff en alterna suma vectores fasoriales y no módulos sueltos; al tener distinta fase se aplica el teorema del coseno.

Cuarta pregunta. Qué error produces si calculas la potencia compleja multiplicando tensión eficaz por corriente eficaz sin conjugar la corriente. Tómate un momento para recordarlo. ... ... Correcto, si la fase de la tensión no es cero fallan tanto la potencia activa P como la reactiva Q; solo si la tensión lleva fase cero queda bien P y se invierte únicamente el signo de Q.

Con estas ideas bien atadas tienes todo lo necesario para bordar la pregunta de alterna en la PEC y en el examen. Repasa ese truco de comprobación de potencia y nos escuchamos en el próximo episodio con los dispositivos electrónicos. Mucho ánimo y a por todas.
