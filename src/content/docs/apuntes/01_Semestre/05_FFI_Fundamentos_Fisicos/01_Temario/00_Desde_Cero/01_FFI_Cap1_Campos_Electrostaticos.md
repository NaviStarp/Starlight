---
title: 01 — Campos Electrostáticos desde Cero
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
  - cap1
  - electrostatica
  - gauss
---

# ⚡ 01. Campos Electrostáticos desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Entender qué es la carga eléctrica, cómo se reparte en hilos, planos o esferas, y calcular cuánta carga encierra una esfera o cilindro con densidad variable.
* Calcular fuerzas eléctricas y resolver problemas de equilibrio (bolitas colgadas o cargas flotando).
* Calcular el campo eléctrico en un punto sumando flechas o usando el atajo mágico del tema: **la Ley de Gauss** (flujo en pirámides/prismas y campos en esferas o cilindros con cortezas conductoras).

:::

***

## 📖 Diccionario de símbolos del Capítulo 1

|     Símbolo     | Nombre                 |                Unidad SI               | Qué es en palabras llanas                                                                                          |
| :-------------: | :--------------------- | :------------------------------------: | :----------------------------------------------------------------------------------------------------------------- |
|      $q, Q$     | Carga eléctrica        |          $\text{C}$ (culombio)         | Cantidad de electricidad que tiene un cuerpo ($+$ o $-$).                                                          |
|    $\lambda$    | Densidad lineal        |              $\text{C/m}$              | Cuánta carga hay en cada metro de un **cable o hilo**.                                                             |
|     $\sigma$    | Densidad superficial   |             $\text{C/m}^2$             | Cuánta carga hay en cada metro cuadrado de un **plano o chapa**.                                                   |
|      $\rho$     | Densidad volumétrica   |             $\text{C/m}^3$             | Cuánta carga hay en cada metro cúbico de una **esfera o cilindro macizo**.                                         |
|    $\vec{F}$    | Fuerza eléctrica       |           $\text{N}$ (newton)          | El empujón o tirón real que siente una carga.                                                                      |
|    $\vec{E}$    | Campo eléctrico        |       $\text{N/C}$ ó $\text{V/m}$      | Lo "tenso" o alterado que está el espacio alrededor de una carga (empujón por cada culombio).                      |
|     $\Phi_E$    | Flujo eléctrico        |   $\text{N}\cdot\text{m}^2/\text{C}$   | Cantidad de líneas de campo que atraviesan una ventana/superficie.                                                 |
|       $K$       | Constante de Coulomb   |  $\text{N}\cdot\text{m}^2/\text{C}^2$  | Número fijo del examen: $K = 9\times 10^9$.                                                                        |
| $\varepsilon_0$ | Permitividad del vacío | $\text{C}^2/(\text{N}\cdot\text{m}^2)$ | Número fijo del examen: $\varepsilon_0 = 8.85\times 10^{-12}$ (relacionado con $K = \frac{1}{4\pi\varepsilon_0}$). |

***

## 1. Carga eléctrica y cómo se reparte ($\lambda, \sigma, \rho$)

La carga eléctrica viene en "paquetes" múltiplos del electrón ($e = 1.602\times 10^{-19}\ \text{C}$, negativa para el electrón y positiva para el protón) y **ni se crea ni se destruye**: si mueves cargas dentro de un objeto aislado, la suma total sigue siendo la misma.

Cuando la carga está repartida en un objeto grande (no en un solo puntito), en vez de decir la carga total te dicen **cómo está de apretada** (la densidad):

* Si la densidad es **constante** (uniforme): simplemente multiplicas densidad $\times$ medida ($\lambda\cdot L$, $\sigma\cdot S$, o $\rho\cdot V$).
* Si la densidad **depende del radio $r$** (muy típico en UNED, por ejemplo $\rho(r) = 4/r^2$ ó $\rho(r) = 6r$): **prohibido multiplicar por el volumen total**. Hay que sumar capa a capa (integrar) usando la pieza diferencial de volumen $dV$:
  * **En una esfera** (capas de cebolla de radio $r$): $dV = 4\pi r^2\,dr$, así que la carga entre $R_1$ y $R_2$ es:

    $$
    Q = \int_{R_1}^{R_2} \rho(r)\cdot 4\pi r^2\,dr
    $$

  * **En un cilindro de longitud $L$** (tubos concéntricos de radio $r$): $dV = 2\pi r L\,dr$, así que:

    $$
    Q = \int_{R_1}^{R_2} \rho(r)\cdot 2\pi r L\,dr
    $$

***

## 2. Ley de Coulomb: ¿con qué fuerza se empujan dos cargas?

:::note[Analogía cotidiana]
Dos cargas eléctricas son como dos imanes: **signos iguales se repelen** (se empujan lejos) y **signos distintos se atraen** (se tiran cerca). Cuanto más lejos están, mucho más débil es el empujón (si duplicas la distancia, la fuerza baja $4$ veces porque va dividida entre $r^2$).
:::

$$
F = K \frac{|q_1|\cdot|q_2|}{r^2}
$$

* **Fórmula en módulo + dibujo:** En problemas de equilibrio no te líes con fórmulas vectoriales feas. Calcula el **tamaño** de $F$ sin signos (usando $|q_1|, |q_2|$), dibuja hacia dónde apunta la flecha (si se atrae o se repele) y aplica el equilibrio de fuerzas:
  * **Carga flotando sin caer** (*2022 Sep*): Fuerza eléctrica hacia arriba $=$ Peso hacia abajo $\implies |q|E = m g$.
  * **Bolita colgada de un hilo frente a una pared cargada** (*2022 Feb-2*): las dos fuerzas perpendiculares forman un triángulo rectángulo con el ángulo $\theta$ del hilo:

    $$
    \tan\theta = \frac{F_{\text{eléctrica}}}{\text{Peso}} = \frac{|q|E}{m g}
    $$

***

## 3. El Campo Eléctrico ($\vec{E}$): el "viento" invisible

:::note[Analogía cotidiana]
Imagina un ventilador encendido en medio de una habitación: aunque no pongas la mano delante, el aire de la habitación ya tiene un movimiento en cada punto. Eso es el **campo eléctrico $\vec{E}$**: la capacidad de empujar que crea una carga en el espacio que la rodea.

* De las cargas **positivas ($+$)** las flechas **SALEN** hacia fuera.
* En las cargas **negativas ($-$)** las flechas **ENTRAN** hacia dentro.
* Si ahora colocas una carga $q$ en ese punto, la fuerza que siente es simplemente $\vec{F} = q\,\vec{E}$. (Ojo: si $q$ es un electrón negativo, la fuerza va **en sentido contrario** al campo).

:::

### Chuleta de campos que debes reconocer por su forma

| Objeto que crea el campo                | Fórmula del tamaño $E$                                                                                             | Cómo apuntan las flechas                                                                       |
| :-------------------------------------- | :----------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| **Carga puntual $q$**                   | $E = \dfrac{K\lvert q\rvert}{r^2}$                                                                                 | Salen si $q>0$, entran si $q<0$.                                                               |
| **Hilo infinito ($\lambda$)**           | $E = \dfrac{\lvert\lambda\rvert}{2\pi\varepsilon_0 r} = \dfrac{2K\lvert\lambda\rvert}{r}$                          | Como las púas de un limpiabotellas, perpendicular al hilo ($r$ es la distancia perpendicular). |
| **Plano infinito aislante ($\sigma$)**  | $E = \dfrac{\lvert\sigma\rvert}{2\varepsilon_0}$                                                                   | Perpendiculares al plano, **iguales a cualquier distancia**.                                   |
| **Superficie de un conductor**          | $E = \dfrac{\lvert\sigma\rvert}{\varepsilon_0}$                                                                    | Perpendiculares hacia fuera (**el doble** que un plano aislante).                              |
| **Anillo de radio $R$ en su eje ($z$)** | $E_z = \dfrac{K Q z}{(R^2+z^2)^{3/2}}$                                                                             | A lo largo del eje del anillo (en el centro $z=0$ vale $0$).                                   |
| **Disco de radio $R$ en su eje ($z$)**  | $E_z = \operatorname{sgn}(z)\dfrac{\sigma}{2\varepsilon_0}\left(1 - \dfrac{\lvert z\rvert}{\sqrt{R^2+z^2}}\right)$ | Perpendiculares al disco (para $z>0$ salen si $\sigma>0$; para $z<0$ cambian de sentido).      |

:::note[Trampa de examen: Plano infinito + Hilo infinito juntos]
Si un problema mezcla un **plano infinito** y un **hilo infinito** (o dos planos inclinados), no puedes usar Gauss de golpe porque no comparten simetría. Calcula $\vec{E}_1$ (del plano) y $\vec{E}_2$ (del hilo) por separado mirando bien hacia dónde apunta cada flecha, y **súmalos como vectores** ($\vec{E} = \vec{E}_1 + \vec{E}_2$).
:::

### Movimiento de un electrón en un campo uniforme

Si un electrón ($q = -1.602\times 10^{-19}\ \text{C}$, $m = 9.11\times 10^{-31}\ \text{kg}$) entra con velocidad $v_0$ en el eje $Y$ dentro de un campo $\vec{E} = E\,\hat{u}_z$:

1. En el eje $Y$ nadie lo frena: $y = v_0 t \implies t = \dfrac{y}{v_0}$.
2. En el eje $Z$ lo acelera el campo con $a_z = \dfrac{q E}{m}$ (negativa porque el electrón es negativo!): $z = \frac{1}{2} a_z t^2$.
3. Sustituyendo $t$: $z(y) = \dfrac{q E}{2 m v_0^2} y^2$ (una parábola como tirar una piedra en horizontal).

***

## 4. Dipolos eléctricos (en pocas palabras)

Un **dipolo** es simplemente una pareja de cargas $+q$ y $-q$ separadas una distancia $d$.

* Su **momento dipolar** es un vector $\vec{p} = q\vec{d}$ que apunta **de la negativa a la positiva** ($-q \to +q$).
* Si metes un dipolo dentro de un campo externo $\vec{E}$ uniforme: no se desplaza ($\vec{F}_{\text{neta}} = 0$), pero **gira como la aguja de una brújula** hasta alinearse con $\vec{E}$ gracias a un par de torsión $\tau = p E \sin\theta$. Su energía mínima (posición estable) ocurre cuando $\vec{p}$ apunta igual que $\vec{E}$ ($U = -\vec{p}\cdot\vec{E} = -pE\cos\theta$).

***

## 5. Flujo eléctrico ($\Phi_E$) y la Ley de Gauss (el atajo estrella)

:::note[Analogía cotidiana: El viento y la ventana]
Imagina lluvia o viento horizontal atravesando una ventana abierta:

* Si pones la ventana **de frente** al viento, entra el máximo posible ($\Phi = E\cdot S$).
* Si pones la ventana **de canto** (paralela al viento), no entra nada ($\Phi = 0$).
* Si cierras una **caja** (como un prisma o una pirámide) y dentro **no hay ningún ventilador**, todo el aire que entra por una cara tiene que salir por las demás: **el flujo neto total de la caja cerrada es CERO**.

:::

Matemáticamente, el flujo en una superficie plana con campo uniforme es:

$$
\Phi_E = \vec{E} \cdot \vec{S} = E\cdot S\cdot \cos\theta
$$

donde $\theta$ es el ángulo entre el campo $\vec{E}$ y el vector **normal** $\hat{n}$ (perpendicular a la superficie). **Importante:** En cualquier figura cerrada, $\hat{n}$ siempre apunta **hacia fuera** de la caja.

### La Ley de Gauss

$$
\Phi_{\text{neto en superficie cerrada}} = \oint \vec{E}\cdot d\vec{S} = \frac{Q_{\text{enc}}}{\varepsilon_0}
$$

Esta frase tan corta te regala **dos armas brutales para el examen**:

1. **Para miniproblemas de flujo:** Si un hilo o un plano atraviesa un prisma o una esfera y te piden el flujo total que atraviesa la figura, **NO integres nada**. Calcula solo cuánta carga ha quedado atrapada dentro ($Q_{\text{enc}}$) y divide entre $\varepsilon_0$. Y si te piden el flujo por las caras laterales de una pirámide sin carga dentro, $\Phi_{\text{laterales}} = -\Phi_{\text{base}}$.
2. **Para calcular $E(r)$ en esferas y cilindros concéntricos (problema largo de 3 puntos):**
   Sigue esta **receta de 4 pasos sin pensar**:
   * **Paso 1:** Envuelve la zona donde quieres el campo con una superficie imaginaria ("gaussiana") con la misma forma:
     * Si el problema tiene **esferas**, envuelve con una **esfera** de radio $r$: área $S = 4\pi r^2 \implies \Phi = E(r)\cdot 4\pi r^2$.
     * Si el problema tiene **cilindros o hilos infinitos**, envuelve con un **cilindro** de radio $r$ y largo $L$: por las tapas no sale nada, solo por la pared lateral $S = 2\pi r L \implies \Phi = E(r)\cdot 2\pi r L$.
   * **Paso 2:** Suma **toda** la carga que ha quedado dentro de esa superficie imaginaria ($Q_{\text{enc}}$). Si hay capas con $\rho(r)$, integra hasta $r$ (o hasta donde acabe la capa si ya la pasaste entera).
   * **Paso 3:** Iguala $E(r)\cdot S_{\text{gaussiana}} = \dfrac{Q_{\text{enc}}}{\varepsilon_0}$.
   * **Paso 4:** Despeja $E(r)$ pasando $S_{\text{gaussiana}}$ dividiendo.

***

## 6. Conductores en equilibrio y conexiones a tierra

En un metal (conductor) las cargas pueden moverse libremente. Cuando ya están quietas (equilibrio):

1. **Dentro del metal sólido, el campo siempre es CERO ($\vec{E}_{\text{metal}} = 0$).** Si no fuera cero, los electrones seguirían moviéndose y no habría equilibrio.
2. **Regla del espejo en cortezas conductoras:** Si metes una carga $+Q$ dentro del hueco de una corteza metálica y dibujas una superficie gaussiana **por mitad de la pared metálica**, como ahí $\vec{E}=0$, la carga encerrada total debe ser $0$. Eso obliga a que en la pared interior de la corteza aparezca una carga inducida exacta de **$-Q$**. Y por conservación de la carga, si la corteza era neutra, en su pared exterior aparece **$+Q$** (o si tenía carga inicial $Q_c$, en la pared exterior queda $Q_c + Q$).
3. **Si la corteza está conectada a tierra:** el exceso de carga de la superficie exterior se escapa a tierra ($q_{\text{ext}} = 0$), así que **por fuera de la corteza $E = 0$**, aunque la carga inducida en la cara interior ($-Q$) **sí se queda ahí**.

***

## 📝 Ejercicios resueltos paso a paso (de menos a más)

### Nivel 1 — Básico: Equilibrio con plano infinito (*estilo 2022 Sep*)

> **Enunciado:** Un plano horizontal muy grande tiene densidad superficial uniforme $\sigma = 5\ \mu\text{C/m}^2$. Encima de él colocamos una bolita cargada con $q = 2\ \mu\text{C}$. ¿Qué masa debe tener la bolita para quedarse flotando quieta en el aire?

1. **Pasar todo a unidades SI:**
   * $\sigma = 5\times 10^{-6}\ \text{C/m}^2$
   * $q = 2\times 10^{-6}\ \text{C}$
   * $g = 9.8\ \text{m/s}^2$, $\varepsilon_0 = 8.85\times 10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2)$

2. **Calcular el campo del plano infinito:**

   $$
   E = \frac{\sigma}{2\varepsilon_0} = \frac{5\times 10^{-6}}{2 \cdot 8.85\times 10^{-12}} = \frac{5\times 10^{-6}}{1.77\times 10^{-11}} = 2.8249\times 10^5\ \text{N/C} \quad (\text{hacia arriba})
   $$

3. **Igualar fuerza eléctrica (arriba) con peso (abajo):**

   $$
   q E = m g \implies m = \frac{q E}{g} = \frac{(2\times 10^{-6})\cdot(2.8249\times 10^5)}{9.8} = \frac{0.56497}{9.8} = \mathbf{0.05765\ \text{kg}} \approx 57.65\ \text{g}
   $$

***

### Nivel 2 — Miniproblema real UNED: Flujo en pirámide (*Febrero 2026, P2*)

> **Enunciado:** Calcula el flujo eléctrico que atraviesa todas las caras laterales (sin contar la base) de una pirámide de base hexagonal de lado $s = 5\ \text{cm}$, si hay un campo uniforme $E = 10\ \text{N/C}$ perpendicular entrando por la base hacia el vértice.

1. **Convertir a metros:** $s = 5\ \text{cm} = 0.05\ \text{m}$.

2. **Usar el atajo de Gauss (caja cerrada sin carga dentro):**
   Dentro de la pirámide $Q_{\text{enc}} = 0$, así que:

   $$
   \Phi_{\text{base}} + \Phi_{\text{laterales}} = 0 \implies \Phi_{\text{laterales}} = -\Phi_{\text{base}}
   $$

3. **Calcular $\Phi_{\text{base}}$:**
   * Un hexágono regular son $6$ triángulos equiláteros de lado $s$, cuya área total es:

     $$
     A_{\text{hex}} = \frac{3\sqrt{3}}{2}\,s^2 = \frac{3\sqrt{3}}{2}\,(0.05)^2 = 6.4952\times 10^{-3}\ \text{m}^2
     $$

   * Como el campo **entra** por la base y la normal exterior $\hat{n}$ apunta hacia fuera (sentido contrario, $\cos 180^\circ = -1$):

     $$
     \Phi_{\text{base}} = -E\cdot A_{\text{hex}} = -10\cdot (6.4952\times 10^{-3}) = -0.06495\ \text{N}\cdot\text{m}^2/\text{C}
     $$

4. **Resultado exacto:**

   $$
   \Phi_{\text{laterales}} = -(-0.06495) = \mathbf{+6.495\times 10^{-2}\ \text{N}\cdot\text{m}^2/\text{C}}
   $$

***

### Nivel 3 — Problema de examen: Esfera + densidad $\rho(r)$ + corteza (*Febrero 2025, P1*)

> **Enunciado:** Una esfera metálica maciza de radio $R_1 = 10\ \text{cm}$ está rodeada por una corteza esférica conductora concéntrica de radio interior $R_i = 25\ \text{cm}$ y exterior $R_e = 30\ \text{cm}$ (ambas descargadas inicialmente). En el hueco entre ambas ($R_1 < r < R_i$) existe una densidad volumétrica de carga $\rho(r) = \dfrac{4}{r^2}\ \text{C/m}^3$. Calcula la carga en las superficies $R_1$, $R_i$ y $R_e$.

1. **Pasar radios a metros:** $R_1 = 0.10\ \text{m}$, $R_i = 0.25\ \text{m}$, $R_e = 0.30\ \text{m}$.

2. **Carga en $R_1$:** La esfera central metálica no tenía carga inicial ni tiene nada dentro de ella, así que $Q_{R_1} = \mathbf{0\ \text{C}}$.

3. **Carga total flotando en el hueco ($R_1$ a $R_i$):** integramos por capas esféricas ($dV = 4\pi r^2\,dr$):

   $$
   Q_{\text{hueco}} = \int_{0.10}^{0.25} \frac{4}{r^2}\cdot (4\pi r^2\,dr)
   $$

   ¡Mira qué regalo! $r^2$ arriba y $r^2$ abajo se tachan:

   $$
   Q_{\text{hueco}} = \int_{0.10}^{0.25} 16\pi\,dr = 16\pi\cdot (0.25 - 0.10) = 16\pi\cdot 0.15 = 2.4\pi = 7.5398\ \text{C}
   $$

4. **Carga inducida en la cara interna $R_i$ de la corteza:**
   Metemos una esfera gaussiana **por medio del metal** de la corteza ($0.25 < r < 0.30$). En el metal $E = 0$, luego la carga encerrada total es $0$:

   $$
   Q_{R_1} + Q_{\text{hueco}} + Q_{R_i} = 0 \implies 0 + 7.5398 + Q_{R_i} = 0 \implies \boxed{Q_{R_i} = -7.540\ \text{C}}
   $$

5. **Carga en la cara externa $R_e$ de la corteza:**
   Como la corteza conductora estaba descargada al principio ($Q_{\text{corteza}} = 0$):

   $$
   Q_{R_i} + Q_{R_e} = 0 \implies \boxed{Q_{R_e} = +7.540\ \text{C}}
   $$

***

## 🎯 Autoevaluación rápida (pon a prueba lo aprendido)

1. Un cilindro de radio $R = 3\ \text{cm}$ y longitud $L = 20\ \text{cm}$ tiene densidad volumétrica $\rho(r) = 4r^2\ \text{C/m}^3$ (en SI). Calcula su carga total (*2022 Sep, P2*).
2. Un hilo infinito cargado con $\lambda = 5\ \mu\text{C/m}$ atraviesa por el centro una esfera de radio $R = 20\ \text{cm}$. ¿Cuál es el flujo eléctrico neto que sale por la esfera? (*2024 Feb-2, P2*).
3. Un electrón entra con $\vec{v}_0 = 6\times 10^3\,\hat{u}_y\ \text{m/s}$ en un campo uniforme $\vec{E} = 2\times 10^3\,\hat{u}_z\ \text{N/C}$. Escribe la ecuación de su trayectoria $z(y)$ (*2025 Feb-2, P2*).

:::note[Ver solución paso a paso]


1. **Cilindro con $\rho(r) = 4r^2$:** pasamos a metros: $R = 0.03\ \text{m}$, $L = 0.20\ \text{m}$. Integramos por tubos ($dV = 2\pi r L\,dr$):
   $Q = \int_0^{0.03} 4r^2\,(2\pi r L\,dr) = 8\pi L \int_0^{0.03} r^3\,dr = 8\pi (0.20)\left[\frac{r^4}{4}\right]_0^{0.03} = 2\pi(0.20)(0.03)^4 = \mathbf{1.018\times 10^{-6}\ \text{C}}$
2. **Flujo del hilo en esfera:** la longitud de hilo atrapada dentro de la esfera es su diámetro $2R = 2(0.20) = 0.40\ \text{m}$. Así que $Q_{\text{enc}} = \lambda\cdot 2R = (5\times 10^{-6})(0.40) = 2\times 10^{-6}\ \text{C}$. Por Gauss:
   $\Phi_E = \frac{Q_{\text{enc}}}{\varepsilon_0} = \frac{2\times 10^{-6}}{8.85\times 10^{-12}} = \mathbf{2.260\times 10^5\ \text{N}\cdot\text{m}^2/\text{C}}$
3. **Trayectoria del electrón:** $q = -1.602\times 10^{-19}\ \text{C}$, $m = 9.11\times 10^{-31}\ \text{kg}$.
   $a_z = \frac{q E}{m} = \frac{(-1.602\times 10^{-19})(2\times 10^3)}{9.11\times 10^{-31}} = -3.517\times 10^{14}\ \text{m/s}^2$
   Como $y = v_0 t \implies t = y / (6\times 10^3)$, sustituimos en $z = \frac{1}{2}a_z t^2$:
   $z(y) = \frac{1}{2}(-3.517\times 10^{14})\frac{y^2}{(6\times 10^3)^2} = \mathbf{-4.885\times 10^6\,y^2\ \text{m}}$

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Sigue al tema 2: [02_FFI_Cap2_Potencial_Electrico](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/02_ffi_cap2_potencial_electrico)
* 📄 Resumen compacto de repaso: [FFI - Cap 1. Campos Electrostáticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-1-campos-electrostáticos)
* 🎧 Escúchalo en audio: [EP01 - Campos Electrostáticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep01---campos-electrostáticos)
