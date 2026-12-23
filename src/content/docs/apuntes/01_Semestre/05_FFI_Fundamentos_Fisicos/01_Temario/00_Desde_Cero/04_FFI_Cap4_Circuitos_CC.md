---
title: 04 — Circuitos de Corriente Continua desde Cero
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - desde-cero
  - cap4
  - circuitos
  - kirchhoff
  - thevenin
  - millman
---

# ⚡ 04. Circuitos de Corriente Continua desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Entender por intuición qué son la **tensión ($V$), la corriente ($I$) y la resistencia ($R$)** sin memorizar a ciegas.
* Reconocer al instante qué resistencias están en **serie** y cuáles en **paralelo**.
* Resolver cualquier circuito con **Leyes de Kirchhoff** y usar los dos superatajos del examen: **Thévenin** y **Millman**.

:::

***

## 📖 Diccionario de símbolos del Capítulo 4

|        Símbolo        | Nombre                  |       Unidad SI      | Analogía hidráulica (agua en tuberías)                                          |
| :-------------------: | :---------------------- | :------------------: | :------------------------------------------------------------------------------ |
| $V$ (ó $\mathcal{E}$) | Tensión o voltaje       |  $\text{V}$ (voltio) | **Presión** que empuja al agua desde una bomba (pila).                          |
|          $I$          | Intensidad de corriente | $\text{A}$ (amperio) | **Caudal**: litros de agua (carga) que pasan cada segundo por un tubo.          |
|          $R$          | Resistencia             |   $\Omega$ (ohmio)   | **Estrechamiento** o gravilla dentro del tubo que frena el paso del agua.       |
|          $P$          | Potencia eléctrica      |  $\text{W}$ (vatio)  | Trabajo o calor que disipa el componente por segundo ($P = V\cdot I = I^2 R$).  |
|    $V_{Th}, R_{Th}$   | Equivalente Thévenin    |  $\text{V},\ \Omega$ | Resumen de toda una red complicada en **una sola pila y una sola resistencia**. |

***

## 1. Ley de Ohm y potencia: las reglas del juego

Si la pila empuja con presión $V$ a través de un estrechamiento $R$, el caudal $I$ que pasa es mayor cuanto más empuje la pila y menor cuanto más frene la resistencia:

$$
V = I\cdot R \qquad \Longleftrightarrow \qquad I = \frac{V}{R} \qquad \Longleftrightarrow \qquad R = \frac{V}{I}
$$

* **¿Cómo recordar el sentido de una pila en un dibujo?**
  El palito **largo y fino** es el polo **positivo ($+$)** (mayor altura/presión). El palito **corto y grueso** es el polo **negativo ($-$)**. Por fuera de la pila, la corriente sale del $+$ y vuelve al $-$.
* **Potencia disipada en una resistencia (Efecto Joule):**

  $$
  P = V\cdot I = I^2 R = \frac{V^2}{R}
  $$

***

## 2. Serie vs. Paralelo (¡el truco de pintar los cables!)

Para no confundirte nunca en un circuito enredado, imagina que **un cable limpio sin componentes en medio es todo el mismo "nudo" (puedes pintarlo del mismo color)**:

* **Resistencias en SERIE:** Están una detrás de otra en el mismo camino, sin ningún cruce entre medias. Todo el caudal que pasa por la primera **tiene que pasar por la segunda** (misma $I$).
  * Se suman directamente:

    $$
    R_{\text{eq}} = R_1 + R_2 + \dots
    $$

* **Resistencias en PARALELO:** Tienen sus dos extremos conectados a los **mismos dos colores** (mismo voltaje $V$). El agua llega al cruce y se reparte por dos caminos alternativos, así que es **más fácil pasar** ($R_{\text{eq}}$ siempre sale **más pequeña** que la menor de las dos!):

  $$
  \frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} \qquad \Longleftrightarrow \qquad \text{para dos: } R_1 \parallel R_2 = \frac{R_1\cdot R_2}{R_1 + R_2}
  $$

### Divisores de tensión y corriente (atajos muy rápidos)

* **Divisor de tensión** (dos resistencias en **serie** con tensión total $V_{\text{tot}}$):

  $$
  V_{R_1} = V_{\text{tot}}\cdot\frac{R_1}{R_1 + R_2}
  $$

* **Divisor de corriente** (dos resistencias en **paralelo** a las que les llega $I_{\text{tot}}$):

  $$
  I_{R_1} = I_{\text{tot}}\cdot\frac{R_2}{R_1 + R_2} \qquad \text{(¡OJO: arriba va la resistencia OPUESTA } R_2 \text{!)}
  $$

***

## 3. Las dos Leyes de Kirchhoff (para cuando no basta con simplificar)

1. **1ª Ley (Nudos — conservación del agua):** Toda la corriente que entra a un cruce (nudo) es igual a la que sale:

   $$
   \sum I_{\text{entran}} = \sum I_{\text{salen}}
   $$

2. **2ª Ley (Mallas — dar una vuelta completa):** Si das un paseo cerrado por cualquier bucle del circuito y sumas todas las subidas y bajadas de presión (voltaje), al volver al punto de salida tienes que estar a la misma altura:

   $$
   \sum \Delta V = 0
   $$

### Criterio de signos fijo para recorrer una malla (elige uno y no lo cambies nunca)

Supón un sentido para la corriente en cada rama (si te equivocas de sentido no pasa nada: al final el número te saldrá negativo, indicando que iba al revés) y recorre la malla en sentido horario:

* Al cruzar una **pila de $-$ a $+$**: **subes** $\implies$ escribe **$+V$**.
* Al cruzar una **pila de $+$ a $-$**: **bajas** $\implies$ escribe **$-V$**.
* Al cruzar una **resistencia $R$ a favor de tu flecha $I$**: gastas presión $\implies$ escribe **$-I\cdot R$**.
* Al cruzar una **resistencia $R$ en contra de tu flecha $I$**: **$+I\cdot R$**.

***

## 4. Teorema de Thévenin: el truco para simplificar cualquier red

:::note[Analogía cotidiana: La caja negra]
Imagina que tienes un circuito gigante con pilas y resistencias y solo salen dos cables $A$ y $B$ para enchufar una bobina, un condensador o un transistor. El Teorema de Thévenin te dice que, visto desde fuera, todo ese lío se comporta exactamente igual que **UNA sola pila ($V_{Th}$)** en serie con **UNA sola resistencia ($R_{Th}$)**.
:::

### Receta de 3 pasos para sacar el Thévenin entre $A$ y $B$

1. **Paso 1 — Desconecta** lo que haya entre $A$ y $B$ (deja los bornes $A$ y $B$ al aire).
2. **Paso 2 — Calcula $V_{Th}$:** es el voltaje $V_A - V_B$ con los bornes abiertos (resolviendo el circuito sin la carga).
3. **Paso 3 — Calcula $R_{Th}$ ("apagar las fuentes"):**
   * **Apaga todas las pilas ideales:** sustitúyelas por un **cable continuo (cortocircuito)**.
   * *(Si hubiera una fuente de corriente ideal: sustitúyela por un **corte abierto**).*
   * Ahora mira desde los bornes $A$ y $B$ hacia dentro y junta las resistencias en serie y paralelo. ¡Ese valor es $R_{Th}$!

* **Equivalente Norton (la pareja gemela):** En vez de pila + resistencia en serie, es una fuente de corriente $I_N = \dfrac{V_{Th}}{R_{Th}}$ en **paralelo** con $R_N = R_{Th}$.

***

## 5. Teorema de Millman: Thévenin en 10 segundos

Cuando tienes varias ramas verticales **en paralelo** entre un cable superior ($A$) y el suelo ($B$, a $0\ \text{V}$), donde cada rama tiene una pila $V_k$ en serie con una resistencia $R_k$ (si una rama solo tiene resistencia sin pila, pon $V_k = 0$):

$$
V_{AB} = \frac{\dfrac{V_1}{R_1} + \dfrac{V_2}{R_2} + \dots}{\dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots}
$$

*(Cuidado con el signo: pon $+V_k$ si el polo $+$ de la pila apunta hacia arriba al nudo $A$, y $-V_k$ si apunta hacia abajo).*

:::note[¿Por qué te salva la vida Millman en FFI?]
Porque este dibujo exacto (dos pilas en paralelo conectadas a un nudo superior) aparece en **casi la mitad de los problemas del Capítulo 5 (Transitorios)** y en el **Capítulo 7 (Diodos)**! Con Millman hallas $V_{Th}$ en una sola línea sin plantear sistemas de ecuaciones.
:::

***

## 📝 Ejercicios resueltos paso a paso

### Nivel 1 — Básico: Resistencias serie/paralelo y divisor

> **Enunciado:** Una pila de $V = 24\ \text{V}$ alimenta una resistencia $R_1 = 4\,\Omega$ conectada en serie con el bloque formado por $R_2 = 6\,\Omega$ y $R_3 = 12\,\Omega$ en paralelo. Calcula la resistencia equivalente total, la corriente que sale de la pila y la corriente que pasa por $R_3$.

1. **Primero el paralelo ($R_2 \parallel R_3$):**

   $$
   R_{23} = \frac{6\cdot 12}{6 + 12} = \frac{72}{18} = 4\,\Omega
   $$

2. **Ahora sumamos en serie con $R_1$:**

   $$
   R_{\text{eq}} = R_1 + R_{23} = 4 + 4 = \mathbf{8\,\Omega}
   $$

3. **Corriente total de la pila:**

   $$
   I_{\text{tot}} = \frac{V}{R_{\text{eq}}} = \frac{24}{8} = \mathbf{3\ \text{A}}
   $$

4. **Corriente por $R_3$ (divisor de corriente — arriba va la otra resistencia $R_2$):**

   $$
   I_{R_3} = I_{\text{tot}}\cdot\frac{R_2}{R_2 + R_3} = 3\cdot\frac{6}{6 + 12} = 3\cdot\frac{6}{18} = \mathbf{1\ \text{A}}
   $$

   *(Comprobación: por $R_2$ van los otros $2\ \text{A}$; $2\cdot 6 = 12\ \text{V}$ y $1\cdot 12 = 12\ \text{V}$, mismo voltaje!).*

***

### Nivel 2 — Miniproblema real UNED: Régimen CC con dos pilas (*Septiembre 2022, P4*)

> **Enunciado:** Tres ramas en paralelo entre el suelo y el cable superior: rama 1 con pila $V_1 = 10\ \text{V}$ (+ arriba) y $R_1 = 5\,\Omega$; rama 2 central con $R_2 = 3\,\Omega$ (una bobina en permanente es un cable); rama 3 con pila $V_2 = 5\ \text{V}$ (+ arriba) y $R_3 = 2\,\Omega$. Calcula la intensidad $I_1$ que circula por $R_1$ (saliendo de $V_1$ hacia el nudo superior).

1. **Calcular el voltaje del cable superior ($V_A$) por Millman en una línea:**
   Las tres ramas están en paralelo entre suelo ($0\ \text{V}$) y el nudo $A$. La rama central tiene $V = 0\ \text{V}$:

   $$
   V_A = \frac{\dfrac{10}{5} + \dfrac{0}{3} + \dfrac{5}{2}}{\dfrac{1}{5} + \dfrac{1}{3} + \dfrac{1}{2}} = \frac{2 + 0 + 2.5}{0.20 + 0.3333 + 0.50} = \frac{4.5}{1.0333} = \frac{4.5}{31/30} = \frac{135}{31} = 4.3548\ \text{V}
   $$

2. **Sacar la corriente $I_1$ por la rama 1 (Ley de Ohm en la rama):**
   En la rama 1, abajo tenemos $V_1 = 10\ \text{V}$ y arriba $V_A = 4.3548\ \text{V}$:

   $$
   I_1 = \frac{V_1 - V_A}{R_1} = \frac{10 - 4.3548}{5} = \frac{5.6452}{5} = \mathbf{1.129\ \text{A}}
   $$

***

### Nivel 3 — Problema estilo examen: Equivalente Thévenin de red con dos pilas

> **Enunciado:** Halla el equivalente Thévenin ($V_{Th}, R_{Th}$) visto desde los bornes $A$ y $B$ de la rama central en un circuito donde: a la izquierda hay una pila $V_1 = 20\ \text{V}$ (+ arriba) en serie con $R_1 = 2\,\Omega$; a la derecha hay una pila $V_2 = 16\ \text{V}$ (+ arriba) en serie con $R_2 = 2\,\Omega$; y en la rama central conectada a $A$ hay una resistencia $R_3 = 2\,\Omega$ hasta el borne libre (el borne inferior $B$ es el cable de abajo).

*(¡Este es exactamente el circuito de *Febrero 2025, P4* cuando le quitas el condensador!)*

1. **Voltaje en abierto ($V_{Th}$):** como los bornes $A\text{–}B$ están abiertos, por $R_3$ no pasa corriente ($I_{R_3} = 0$), así que no cae tensión en $R_3$: el voltaje en $A$ es el mismo que en el nudo superior entre $R_1$ y $R_2$. Aplicamos Millman entre las ramas izquierda y derecha:

   $$
   V_{Th} = \frac{20/2 + 16/2}{1/2 + 1/2} = \frac{10 + 8}{1} = \mathbf{18\ \text{V}}
   $$

2. **Resistencia Thévenin ($R_{Th}$):** apagamos $V_1$ y $V_2$ (las convertimos en cables continuos). Ahora, mirando desde el borne libre después de $R_3$ hacia el suelo, $R_1$ y $R_2$ quedan en paralelo y en serie con $R_3$:

   $$
   R_{Th} = R_3 + (R_1 \parallel R_2) = 2 + \frac{2\cdot 2}{2 + 2} = 2 + 1 = \mathbf{3\,\Omega}
   $$

***

## 🎯 Autoevaluación rápida

1. Tres resistencias de $10\,\Omega$, $15\,\Omega$ y $30\,\Omega$ se conectan en paralelo a una fuente de $15\ \text{V}$. ¿Cuál es la resistencia equivalente y la corriente total que sale de la fuente?
2. En un circuito de dos ramas en paralelo, la rama 1 tiene $V_1 = 30\ \text{V}$ (+ arriba) y $R_1 = 6\,\Omega$; la rama 2 tiene $V_2 = 12\ \text{V}$ (**¡cuidado: + ABAJO!**) y $R_2 = 3\,\Omega$. Calcula el voltaje del nudo superior con Millman.
3. Calcula el equivalente Thévenin ($V_{Th}$ y $R_{Th}$) de una fuente de $V = 36\ \text{V}$ en serie con $R_1 = 3\,\Omega$ seguida de $R_2 = 6\,\Omega$ en paralelo a masa (los bornes $A\text{–}B$ están en paralelo con $R_2$, como el lado izquierdo de *2023 Feb-2, P4*).

:::note[Ver solución paso a paso]


1. **Paralelo de tres:** $\dfrac{1}{R_{\text{eq}}} = \dfrac{1}{10} + \dfrac{1}{15} + \dfrac{1}{30} = \dfrac{3 + 2 + 1}{30} = \dfrac{6}{30} = \dfrac{1}{5} \implies R_{\text{eq}} = \mathbf{5\,\Omega}$. Corriente total: $I = \dfrac{15}{5} = \mathbf{3\ \text{A}}$.
2. **Millman con pila invertida:** ¡ojo al signo negativo de $V_2$ porque su $+$ apunta hacia abajo!
   $V_A = \frac{\frac{30}{6} + \frac{-12}{3}}{\frac{1}{6} + \frac{1}{3}} = \frac{5 - 4}{0.5} = \frac{1}{0.5} = \mathbf{2\ \text{V}}$
3. **Thévenin divisor de tensión (*2023 Feb-2, P4*):**
   * Sin carga en $A\text{–}B$, $R_1$ y $R_2$ forman un divisor de tensión:
     $V_{Th} = 36\cdot\frac{R_2}{R_1 + R_2} = 36\cdot\frac{6}{3 + 6} = \mathbf{24\ \text{V}}$
   * Apagando la pila de $36\ \text{V}$ (cable), $R_1$ y $R_2$ quedan en paralelo vistos desde $A\text{–}B$:
     $R_{Th} = R_1 \parallel R_2 = \frac{3\cdot 6}{3 + 6} = \mathbf{2\,\Omega}$

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Sigue al tema 5 (fijo en todos los exámenes): [05_FFI_Cap5_Fenomenos_Transitorios](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/05_ffi_cap5_fenomenos_transitorios)
* 📄 Resumen compacto de repaso: [FFI - Cap 4. Circuitos de Corriente Continua](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-4-circuitos-de-corriente-continua)
* 🎧 Escúchalo en audio: [EP04 - Circuitos de Corriente Continua](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep04---circuitos-de-corriente-continua)
