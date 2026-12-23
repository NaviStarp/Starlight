---
title: 02 — Potencial Eléctrico, Condensadores y Dieléctricos desde Cero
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
  - cap2
  - potencial
  - condensadores
  - dielectricos
---

# ⚡ 02. Potencial Eléctrico, Condensadores y Dieléctricos desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Entender por fin qué es el **voltaje (potencial eléctrico $V$)** y dejar de confundirlo con el campo eléctrico $\vec{E}$.
* Calcular $V(r)$ paso a paso en esferas, hilos y arcos de examen, sin equivocarte en los signos ni en las fronteras.
* Asociar **condensadores en serie y paralelo** y resolver los famosos **condensadores partidos con varios dieléctricos**.

:::

***

## 📖 Diccionario de símbolos del Capítulo 2

|            Símbolo           | Nombre                                  |                Unidad SI               | Qué es en palabras llanas                                                                                                   |
| :--------------------------: | :-------------------------------------- | :------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------- |
|              $V$             | Potencial eléctrico (tensión / voltaje) |           $\text{V}$ (voltio)          | La "altura eléctrica" de un punto (como la altura en una montaña).                                                          |
|          $\Delta V$          | Diferencia de potencial ($V_B - V_A$)   |               $\text{V}$               | Desnivel eléctrico entre dos puntos: lo que mide un voltímetro o da una pila.                                               |
|              $U$             | Energía potencial eléctrica             |           $\text{J}$ (julio)           | Energía almacenada por colocar cargas juntas o cargar un condensador.                                                       |
|              $W$             | Trabajo eléctrico                       |               $\text{J}$               | Energía necesaria para mover una carga de un sitio a otro: $W = q\Delta V$.                                                 |
|              $C$             | Capacidad eléctrica                     |          $\text{F}$ (faradio)          | Cuánta carga cabe en un condensador por cada voltio que le conectes ($C = Q/V$).                                            |
| $\kappa$ (ó $\varepsilon_r$) | Constante dieléctrica relativa          |              (sin unidad)              | Factor por el que un material aislante (dieléctrico) multiplica la capacidad ($C = \kappa C_0$).                            |
|         $\varepsilon$        | Permitividad del material               | $\text{C}^2/(\text{N}\cdot\text{m}^2)$ | $\varepsilon = \kappa\,\varepsilon_0$ (en exámenes te dan directamente $\varepsilon = 4\varepsilon_0$, luego $\kappa = 4$). |

***

## 1. Potencial eléctrico ($V$): la "altura en la montaña"

:::note[Analogía cotidiana: Curvas de nivel en un mapa]
Imagina que estás en una montaña:

* El **campo eléctrico $\vec{E}$** es la **pendiente** de la cuesta (hacia dónde caería una pelota, siempre cuesta abajo).
* El **potencial eléctrico $V$** es la **altitud en metros** de cada punto. Es un simple **número (escalar)**, ¡sin flechas ni ejes $X, Y, Z$!
* Las **superficies equipotenciales** son las **curvas de nivel** del mapa: si caminas por una zona de igual potencial, ni subes ni bajas, así que **el trabajo para mover una carga sobre ella es CERO**.
* Regla de oro: **si avanzas a favor del campo $\vec{E}$ (cuesta abajo), el potencial $V$ SIEMPRE disminuye.**

:::

### Relación entre el campo $\vec{E}$ (vector) y el potencial $V$ (número)

Si ya sabes $\vec{E}$ (calculado por Gauss en el Cap. 1), para hallar cuánto cambia el potencial al ir de $A$ a $B$:

$$
V(B) - V(A) = -\int_A^B \vec{E}\cdot d\vec{l}
$$

* Para **cargas puntuales** (con referencia $V=0$ en el infinito): solo suma números (¡con el signo de cada $q$!):

  $$
  V = \sum_i \frac{K q_i}{r_i}
  $$

* Para **un hilo infinito** ($\lambda$) no existe $V(\infty)=0$, así que el enunciado te dará un punto donde $V(r_0)=0$ (*2024 Sep*):

  $$
  V(r) - V(r_0) = \frac{\lambda}{2\pi\varepsilon_0}\ln\!\left(\frac{r_0}{r}\right)
  $$

  *(Recuerda: $r$ es la distancia perpendicular al hilo. Si el hilo está en el eje $X$, $r = \sqrt{y^2 + z^2}$).*

### Cómo calcular $V(r)$ por regiones (la pregunta típica de esferas concéntricas)

Cuando tengas varias capas (ej.: esfera maciza + corteza conductora), **empieza siempre desde fuera hacia adentro**:

1. En el infinito ($r \to \infty$), toma $V(\infty)=0$ (salvo que una capa esté conectada a **tierra**, en cuyo caso esa capa vale $V=0$).

2. Integra $V(r)$ en la región más exterior.

3. Al cruzar una frontera $R$ hacia dentro, el potencial **NO da saltos** (es continuo): usas el valor $V(R)$ que ya tienes como punto de partida para la integral de la capa siguiente:

   $$
   V(r) = V(R_{\text{frontera}}) - \int_{R_{\text{frontera}}}^r E(r')\,dr'
   $$

4. **Dentro de cualquier conductor en equilibrio ($E = 0$):** el potencial **NO cambia**, es una meseta plana igual al valor en su superficie exterior!

***

## 2. Energía y esferas conductoras conectadas

* **Trabajo para mover una carga $q$ de $A$ a $B$:**
  * Trabajo que hace el **campo**: $W_{\text{campo}} = q(V_A - V_B)$.
  * Trabajo que haces **tú** (agente externo) para moverla despacio: $W_{\text{ext}} = q(V_B - V_A)$.
* **Dos esferas conductoras puestas en contacto o unidas por un cable** (*2023 Sep*):
  Al tocarse por un hilo, las cargas fluyen hasta que ambas están **a la misma "altura" (mismo potencial $V_1 = V_2$)**, conservando la carga total ($Q_1 + Q_2 = Q_{\text{tot}}$):

  $$
  \frac{K Q_1}{R_1} = \frac{K Q_2}{R_2} \implies Q_1 = Q_{\text{tot}}\frac{R_1}{R_1+R_2}, \qquad Q_2 = Q_{\text{tot}}\frac{R_2}{R_1+R_2}
  $$

  *(La esfera más grande se queda con más carga total, pero la más pequeña tiene mayor densidad superficial $\sigma = Q/(4\pi R^2)$).*
* **Dos esferas concéntricas conectadas a baterías $V_1$ y $V_2$** (*2024 Feb-2*):
  Como el potencial total es suma del que crea la esfera interior ($Q_1$) y la exterior ($Q_2$):
  * En la superficie de la esfera $1$ (está dentro de la $2$, donde el potencial de $Q_2$ vale $\frac{KQ_2}{R_2}$): $V_1 = \dfrac{K Q_1}{R_1} + \dfrac{K Q_2}{R_2}$.
  * En la superficie de la esfera $2$: $V_2 = \dfrac{K Q_1}{R_2} + \dfrac{K Q_2}{R_2}$.
    *(Restando ambas ecuaciones desaparece $Q_2$ al instante y despejas $Q_1$!).*

***

## 3. Condensadores: tanques para guardar carga y energía

:::note[Analogía cotidiana: Un tanque de agua a presión]
Un **condensador** son dos placas metálicas separadas por un aislante que almacenan carga ($+Q$ en una placa, $-Q$ en la otra). Cuanto más grande es el tanque (**capacidad $C$**), más culombios caben a la misma presión (**voltaje $V$**): $Q = C\cdot V$.
:::

### Fórmulas de capacidad $C$ (en vacío $\varepsilon_0$)

| Tipo de condensador                             | Fórmula de $C_0$                                     | Dato clave                                                                |
| :---------------------------------------------- | :--------------------------------------------------- | :------------------------------------------------------------------------ |
| **Placas paralelas** (área $A$, separación $d$) | $C_0 = \dfrac{\varepsilon_0 A}{d}$                   | A más área o placas más juntas, mayor $C$.                                |
| **Cilíndrico** (largo $L$, radios $R_1 < R_2$)  | $C_0 = \dfrac{2\pi\varepsilon_0 L}{\ln(R_2/R_1)}$    | Sale de integrar $E$ del hilo entre $R_1$ y $R_2$.                        |
| **Esférico** (radios $R_1 < R_2$)               | $C_0 = \dfrac{4\pi\varepsilon_0 R_1 R_2}{R_2 - R_1}$ | Si $R_2 \to \infty$, queda esfera aislada: $C_0 = 4\pi\varepsilon_0 R_1$. |

### Energía almacenada en un condensador

Tienes tres formas de escribirla (usa la que tenga los datos del enunciado):

$$
U = \frac{1}{2} Q V = \frac{1}{2} C V^2 = \frac{Q^2}{2C}
$$

***

## 4. Asociación de condensadores (¡al revés que las resistencias!)

¡Grábate esto a fuego para no liarte con el Capítulo 4!

| Conexión        | Qué comparten                   | Capacidad equivalente $C_{\text{eq}}$                                | Regla mental                                                   |
| :-------------- | :------------------------------ | :------------------------------------------------------------------- | :------------------------------------------------------------- |
| **En PARALELO** | Misma tensión ($V_1 = V_2 = V$) | $C_{\text{eq}} = C_1 + C_2 + \dots$                                  | Se **suman directamente** (juntas las áreas).                  |
| **En SERIE**    | Misma carga ($Q_1 = Q_2 = Q$)   | $\dfrac{1}{C_{\text{eq}}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \dots$ | Si solo hay dos: $C_{\text{eq}} = \dfrac{C_1 C_2}{C_1 + C_2}$. |

***

## 5. Dieléctricos (el aislante que mejora el condensador)

Un **dieléctrico** es un material aislante (plástico, vidrio, cerámica) que metemos entre las placas del condensador. Su constante $\kappa$ ($\varepsilon = \kappa\,\varepsilon_0$) siempre es $> 1$ y **multiplica la capacidad por $\kappa$**:

$$
C = \kappa\,C_0 = \frac{\varepsilon A}{d}
$$

### ¿Qué pasa si metemos un dieléctrico en un condensador? (pregunta trampa clásica)

Depende de si el condensador sigue enchufado a la pila o no:

* **Enchufado a la pila ($V$ fijo):** La capacidad sube a $\kappa C_0 \implies$ la pila mete más carga ($Q = \kappa Q_0$) y sube la energía ($U = \kappa U_0$).
* **Desenchufado de la pila ($Q$ fija, la carga no tiene a dónde ir):** Al subir $C = \kappa C_0$, el voltaje baja ($V = V_0/\kappa$) y la energía disminuye ($U = U_0/\kappa$).

### Condensador relleno con DOS dieléctricos distintos (*2023 Feb-2*)

Para saber si forman una asociación en **paralelo** o en **serie**, mira cómo está cortado el relleno respecto a las placas metálicas:

1. **División transversal (cada dieléctrico toca las dos placas metálicas):**
   Como la placa superior y la inferior son metálicas (mismo $V$ en toda la placa), ambos trozos tienen **el mismo voltaje $V$** $\implies$ están **en PARALELO**: $C_{\text{total}} = C_1 + C_2$.
2. **División en capas paralelas a las placas (la corriente imaginaria/campo atraviesa primero uno de grosor $d_1$ y luego el otro de grosor $d_2$):**
   Tienen la misma densidad $\sigma$ / carga $Q$ $\implies$ están **en SERIE**: $\dfrac{1}{C_{\text{total}}} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$.

***

## 📝 Ejercicios resueltos paso a paso

### Nivel 1 — Básico: Puente de condensadores (*Septiembre 2025, P3*)

> **Enunciado:** Dos ramas están conectadas en paralelo a una pila de $V_0 = 10\ \text{V}$. La rama izquierda tiene $C_1 = 1\ \mu\text{F}$ en serie con $C_2 = 1\ \mu\text{F}$ (con un punto $A$ en medio). La rama derecha tiene $C_3 = 1\ \mu\text{F}$ en serie con $C_4 = 4\ \mu\text{F}$ (ya con un dieléctrico $\varepsilon = 4\varepsilon_0$ dentro de $C_4$, y un punto $B$ en medio). Calcula la carga de los cuatro condensadores y la diferencia de potencial $V_A - V_B$.

1. **Rama izquierda ($C_1$ y $C_2$ en serie):**

   $$
   C_{12} = \frac{C_1 C_2}{C_1 + C_2} = \frac{1\cdot 1}{1 + 1} = 0.5\ \mu\text{F}
   $$

   Como están en serie, ambos tienen la **misma carga**:

   $$
   Q_1 = Q_2 = C_{12}\cdot V_0 = (0.5\times 10^{-6})\cdot 10 = \mathbf{5\ \mu\text{C}}
   $$

   Y el punto $A$ está encima de $C_2$ (tomando el cable de abajo como $0\ \text{V}$):

   $$
   V_A = \frac{Q_2}{C_2} = \frac{5\ \mu\text{C}}{1\ \mu\text{F}} = 5\ \text{V}
   $$

2. **Rama derecha ($C_3$ y $C_4$ en serie):**

   $$
   C_{34} = \frac{C_3 C_4}{C_3 + C_4} = \frac{1\cdot 4}{1 + 4} = \frac{4}{5} = 0.8\ \mu\text{F}
   $$

   Carga de $C_3$ y $C_4$:

   $$
   Q_3 = Q_4 = C_{34}\cdot V_0 = (0.8\times 10^{-6})\cdot 10 = \mathbf{8\ \mu\text{C}}
   $$

   Potencial en el punto $B$ (encima de $C_4$):

   $$
   V_B = \frac{Q_4}{C_4} = \frac{8\ \mu\text{C}}{4\ \mu\text{F}} = 2\ \text{V}
   $$

3. **Diferencia de potencial entre $A$ y $B$:**

   $$
   V_A - V_B = 5 - 2 = \mathbf{3\ \text{V}}
   $$

***

### Nivel 2 — Miniproblema real UNED: Condensador con dos dieléctricos (*Febrero 2023-2, P2*)

> **Enunciado:** Dos placas cuadradas metálicas de lado $L$ y separación $d$ forman un condensador de capacidad en vacío $C_0 = \dfrac{\varepsilon_0 L^2}{d}$. Rellenamos todo el espacio poniendo un dieléctrico $\varepsilon_1 = 4\varepsilon_0$ ocupando una franja de altura $e = L/3$ (de placa a placa) y otro $\varepsilon_2 = 3\varepsilon_0$ ocupando el resto de altura $L - e = 2L/3$. Halla $C_{\text{total}}$ en función de $C_0$.

1. **Identificar serie o paralelo:** Ambos dieléctricos tocan las dos placas metálicas (uno ocupa área $A_1 = e\cdot L$ y el otro $A_2 = (L-e)\cdot L$). Al compartir las mismas placas metálicas, tienen el **mismo voltaje**: están en **PARALELO**.
2. **Calcular cada trozo:**
   * $C_1 = \dfrac{\varepsilon_1 A_1}{d} = \dfrac{4\varepsilon_0 (L/3)\cdot L}{d} = \frac{4}{3} \dfrac{\varepsilon_0 L^2}{d} = \frac{4}{3} C_0$
   * $C_2 = \dfrac{\varepsilon_2 A_2}{d} = \dfrac{3\varepsilon_0 (2L/3)\cdot L}{d} = \frac{6}{3} \dfrac{\varepsilon_0 L^2}{d} = 2 C_0$
3. **Sumar en paralelo:**

   $$
   C_{\text{total}} = C_1 + C_2 = \frac{4}{3} C_0 + 2 C_0 = \mathbf{\frac{10}{3}\,C_0} \approx 3.333\,C_0
   $$

***

### Nivel 3 — Problema de examen: Esferas conectadas a baterías (*Febrero 2024-2, P1*)

> **Enunciado:** Dos cortezas esféricas conductoras concéntricas muy finas de radios $R_1 = 10\ \text{cm}$ y $R_2 = 25\ \text{cm}$ se conectan a dos baterías (respecto a tierra) a potenciales $V_1 = 10\ \text{V}$ y $V_2 = 20\ \text{V}$ respectivamente. Calcula la carga $Q_1$ y $Q_2$ en cada esfera.

1. **Pasar radios a metros:** $R_1 = 0.10\ \text{m}$, $R_2 = 0.25\ \text{m}$, $K = 9\times 10^9$.

2. **Escribir las ecuaciones de potencial en cada esfera:**
   * Sobre la superficie exterior $R_2$: está a distancia $R_2$ del centro de $Q_1$ y a distancia $R_2$ de $Q_2$:

     $$
     V_2 = \frac{K Q_1}{R_2} + \frac{K Q_2}{R_2} = 20 \implies K(Q_1 + Q_2) = 20\cdot 0.25 = 5
     $$

   * Sobre la superficie interior $R_1$: está a distancia $R_1$ de $Q_1$, y **dentro** de la corteza $2$ (donde el potencial debido a $Q_2$ es constante e igual al de su borde $K Q_2/R_2$):

     $$
     V_1 = \frac{K Q_1}{R_1} + \frac{K Q_2}{R_2} = 10
     $$

3. **Truco: restar las dos ecuaciones** ($V_1 - V_2$) para eliminar $Q_2$ de golpe:

   $$
   10 - 20 = K Q_1\left(\frac{1}{0.10} - \frac{1}{0.25}\right) \implies -10 = 9\times 10^9\cdot Q_1\,(10 - 4)
   $$

   $$
   Q_1 = \frac{-10}{5.4\times 10^{10}} = \mathbf{-1.852\times 10^{-10}\ \text{C}} = -185.2\ \text{pC}
   $$

4. **Sacar $Q_2$ de la primera ecuación:**

   $$
   Q_1 + Q_2 = \frac{5}{9\times 10^9} = 5.556\times 10^{-10}\ \text{C}
   $$

   $$
   Q_2 = 5.556\times 10^{-10} - (-1.852\times 10^{-10}) = \mathbf{7.407\times 10^{-10}\ \text{C}} = 740.7\ \text{pC}
   $$

***

## 🎯 Autoevaluación rápida

1. Un hilo infinito sobre el eje $X$ tiene $\lambda = 150\ \text{pC/m}$. Si $V = 0$ pasa por $(0, 5, 12)\ \text{m}$, calcula el potencial en $A = (2, 3, -4)\ \text{m}$ (*2024 Sep, P2*).
2. Dos esferas conductoras macizas de radios $R_1 = 5\ \text{cm}$ y $R_2 = 8\ \text{cm}$ se ponen en contacto con una carga total $Q = 20\ \text{C}$. Calcula la carga $Q_1$ y $Q_2$ de cada esfera y el potencial común al que quedan (*2023 Sep, P2*).
3. Un condensador de placas paralelas tiene $C_0 = 20\ \mu\text{F}$ en vacío, se carga a $V_0 = 100\ \text{V}$, **se desconecta de la batería** y después se rellena con un dieléctrico de $\kappa = 4$. ¿Cuál es la nueva energía almacenada?

:::note[Ver solución paso a paso]


1. **Potencial del hilo:** la coordenada $x$ no influye porque el hilo es infinito a lo largo del eje $X$. La distancia perpendicular al hilo es $r = \sqrt{y^2+z^2}$:
   * Referencia: $r_0 = \sqrt{5^2 + 12^2} = \sqrt{25+144} = 13\ \text{m}$.
   * Punto $A$: $r_A = \sqrt{3^2 + (-4)^2} = \sqrt{9+16} = 5\ \text{m}$.
     $V(A) = \frac{\lambda}{2\pi\varepsilon_0}\ln\!\left(\frac{r_0}{r_A}\right) = \frac{150\times 10^{-12}}{2\pi\cdot 8.85\times 10^{-12}}\ln\!\left(\frac{13}{5}\right) = 2.6976\cdot\ln(2.6) = \mathbf{2.578\ \text{V}}$
2. **Esferas en contacto:** $R_1 = 0.05\ \text{m}$, $R_2 = 0.08\ \text{m}$, $Q_{\text{tot}} = 20\ \text{C}$.
   * $Q_1 = 20\cdot\dfrac{0.05}{0.05 + 0.08} = \mathbf{7.692\ \text{C}}$
   * $Q_2 = 20\cdot\dfrac{0.08}{0.13} = \mathbf{12.308\ \text{C}}$
   * Potencial común: $V = \dfrac{K Q_1}{R_1} = \dfrac{9\times 10^9\cdot 7.6923}{0.05} = \mathbf{1.385\times 10^{12}\ \text{V}}$.
3. **Condensador desconectado + dieléctrico:**
   * Carga inicial (se queda fija al desconectar): $Q = C_0 V_0 = (20\times 10^{-6})(100) = 2\times 10^{-3}\ \text{C}$.
   * Nueva capacidad: $C = \kappa C_0 = 4\cdot 20\ \mu\text{F} = 80\ \mu\text{F}$.
   * Nueva energía: $U = \dfrac{Q^2}{2C} = \dfrac{(2\times 10^{-3})^2}{2\cdot 80\times 10^{-6}} = \mathbf{0.025\ \text{J}}$ (baja $4$ veces respecto a la inicial $0.1\ \text{J}$).

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Sigue al tema 3: [03_FFI_Cap3_Campos_Magneticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/03_ffi_cap3_campos_magneticos)
* 📄 Resumen compacto de repaso: [FFI - Cap 2. Potencial Eléctrico](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-2-potencial-eléctrico)
* 🎧 Escúchalo en audio: [EP02 - Potencial Eléctrico](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep02---potencial-eléctrico)
