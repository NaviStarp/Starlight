---
title: 03 — Campos Magnéticos e Inducción desde Cero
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
  - cap3
  - magnetismo
  - biot-savart
  - ampere
  - faraday
---

# ⚡ 03. Campos Magnéticos e Inducción desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Usar la **regla de la mano derecha** sin dudar si el campo entra o sale del papel.
* Calcular la fuerza magnética sobre cargas e hilos/espiras cerca de cables largos.
* Construir campos magnéticos con **Biot-Savart** (arcos y segmentos) y **Ley de Ampère** (cilindros concéntricos).
* Resolver los 4 ejercicios clásicos de **inducción de Faraday-Lenz** que caen año tras año en la Pregunta 3.

:::

***

## 📖 Diccionario de símbolos del Capítulo 3

|    Símbolo    | Nombre                        |       Unidad SI      | Qué es en palabras llanas                                                            |
| :-----------: | :---------------------------- | :------------------: | :----------------------------------------------------------------------------------- |
|   $\vec{B}$   | Campo magnético               |  $\text{T}$ (tesla)  | Campo invisible creado por imanes o por **cargas en movimiento (corrientes)**.       |
|      $I$      | Intensidad de corriente       | $\text{A}$ (amperio) | Cantidad de carga que pasa cada segundo por un cable.                                |
|    $\mu_0$    | Permeabilidad del vacío       |    $\text{N/A}^2$    | Constante fija del examen: $\mu_0 = 4\pi\times 10^{-7}$.                             |
|    $\Phi_B$   | Flujo magnético               |  $\text{Wb}$ (weber) | Líneas de campo $\vec{B}$ que atraviesan una espira ($\vec{B}\cdot\vec{S}$).         |
| $\mathcal{E}$ | Fuerza electromotriz (f.e.m.) |  $\text{V}$ (voltio) | Voltaje que aparece mágicamente en un circuito cuando **cambia** el flujo magnético. |
|      $L$      | Autoinducción (inductancia)   |  $\text{H}$ (henrio) | Tendencia de una bobina a oponerse a cambios bruscos de corriente.                   |

### Cómo leer los símbolos de dirección 3D en un folio

Como los dibujos del examen son planos pero $\vec{B}$ muchas veces sale o entra perpendicular al folio:

* **$\odot$ (punto):** flecha **SALIENDO** del folio hacia tu cara (como ver la punta de una flecha).
* **$\otimes$ (cruz):** flecha **ENTRANDO** hacia dentro de la mesa (como ver las plumas traseras de la flecha).

***

## 1. Fuerza que ejerce un campo magnético ($\vec{B}$)

:::note[Idea clave]
Un campo eléctrico empuja a cualquier carga esté quieta o moviéndose. En cambio, un **campo magnético $\vec{B}$ es exigente**: **SOLO empuja a cargas que se estén moviendo** (y además nunca las frena ni las acelera en línea recta, solo las **tuerce de lado**).
:::

1. **Sobre una carga $q$ moviéndose a velocidad $\vec{v}$:**

   $$
   \vec{F}_m = q\,(\vec{v} \times \vec{B}) \implies |\vec{F}_m| = |q|\,v\,B\,\sin\theta
   $$

   * Si $\vec{v} \parallel \vec{B}$ ($\theta = 0^\circ$): fuerza nula ($0$).
   * Si $\vec{v} \perp \vec{B}$ uniforme: la fuerza apunta hacia el centro y hace dar vueltas a la carga en círculo con radio $R = \dfrac{m v}{|q| B}$.

2. **Sobre un cable recto de longitud $L$ por el que pasa corriente $I$:**

   $$
   \vec{F} = I\,(\vec{L} \times \vec{B})
   $$

3. **Fuerza entre dos cables paralelos largos** (separados $d$, con corrientes $I_1$ e $I_2$):

   $$
   \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}
   $$

   * Si las dos corrientes van **en el mismo sentido $\implies$ se ATRAEN**.
   * Si van **en sentidos opuestos $\implies$ se REPELEN**.

4. **Efecto Hall (para miniproblema):** Si pasa corriente $I$ por una lámina de espesor $t$ metida en $\vec{B}$ perpendicular, aparece un voltaje transversal entre los bordes:

   $$
   V_H = \frac{I B}{n |q| t}
   $$

   *(donde $n$ es el número de portadores por metro cúbico).*

***

## 2. Quién crea $\vec{B}$: Ley de Biot y Savart (piezas LEGO)

Una corriente eléctrica crea campo magnético a su alrededor. Para saber hacia dónde gira $\vec{B}$ alrededor de un cable recto: **agarra el cable con tu mano derecha apuntando el pulgar en el sentido de la corriente $I$**, y tus dedos curvados te dicen hacia dónde gira $\vec{B}$.

En el examen no tienes que deducir integrales monstruosas casi nunca: usa directamente estas **4 piezas LEGO** (fórmulas que además puedes localizar rápido en el libro original):

| Pieza del circuito                                  | Fórmula del módulo $B$                                     | Truco de examen                                                                                                                  |
| :-------------------------------------------------- | :--------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| **1. Hilo recto infinito** a distancia $r$          | $B = \dfrac{\mu_0 I}{2\pi r}$                              | El más usado de todo el capítulo.                                                                                                |
| **2. Segmento recto finito** a dist. perp. $a$      | $B = \dfrac{\mu_0 I}{4\pi a}(\sin\theta_1 + \sin\theta_2)$ | **¡OJO!** Si el punto $P$ está **en línea recta con el cable** (su prolongación), **$B = 0$ automáticamente**.                   |
| **3. Arco circular** de radio $R$ y ángulo $\theta$ | $B = \dfrac{\mu_0 I \theta}{4\pi R}$                       | **$\theta$ siempre en RADIANES** ($60^\circ = \pi/3$, media vuelta $=\pi$, vuelta completa $=2\pi \implies \frac{\mu_0 I}{2R}$). |
| **4. Solenoide largo** ($n = N/\ell$ vueltas/m)     | $B_{\text{interior}} = \mu_0 n I$                          | En el exterior idealmente vale $0$.                                                                                              |

:::note[Receta para circuitos con tramos rectos y arcos ( *2026 Feb, P3*)

1. Tacha cualquier tramo recto cuya prolongación pase por el punto $O$ donde te piden el campo: **aportan $0$**.
2. Calcula por separado el tamaño $B$ de cada arco o segmento que quede.
3. Usa la mano derecha (curva los dedos siguiendo la flecha de $I$ en el arco) para ver si cada trozo **sale ($\odot$, $+$)** o **entra ($\otimes$, $-$)**. Si van contrarios, se restan.

:::

***

## 3. Ley de Ampère (la "Ley de Gauss" del magnetismo)

Cuando tienes cables cilíndricos muy largos o simétricos (*2025 Sep, P2*), en vez de Biot-Savart usamos la **Ley de Ampère**:

$$
\oint \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enc}}
$$

Para un cable o cilindro simétrico a distancia $r$ del eje, dibujas una circunferencia centrada de radio $r$:

$$
B(r)\cdot (2\pi r) = \mu_0\,I_{\text{encerrada dentro de } r} \implies \boxed{B(r) = \frac{\mu_0 I_{\text{enc}}(r)}{2\pi r}}
$$

### Cómo calcular $I_{\text{enc}}(r)$ en cilindros macizos o huecos

Si la corriente $I$ baja uniformemente por toda la sección del metal:

* **Si la circunferencia $r$ queda FUERA del cilindro:** pasa toda su corriente ($I_{\text{enc}} = I$).

* **Si queda DENTRO de un cilindro macizo** de radio $R$: solo pasa la fracción de área circular $\pi r^2 / (\pi R^2)$:

  $$
  I_{\text{enc}}(r) = I\cdot \frac{r^2}{R^2}
  $$

* **Si queda DENTRO de un tubo hueco** entre $R_i$ y $R_e$: la parte del área con metal entre $R_i$ y $r$ es $\pi(r^2 - R_i^2)$ frente al área total del tubo $\pi(R_e^2 - R_i^2)$:

  $$
  I_{\text{enc}}(r) = I\cdot \frac{r^2 - R_i^2}{R_e^2 - R_i^2}
  $$

*(Si hay varios cilindros concéntricos, simplemente suma todas las corrientes encerradas con signo $+$ si suben y $-$ si bajan).*

***

## 4. Inducción electromagnética: Ley de Faraday-Lenz

:::note[Analogía cotidiana: Alérgico a los cambios]
A una espira de cable no le importa tener mucho flujo magnético $\Phi_B$ o poco: lo que odia es **el cambio**. Si el flujo magnético que la atraviesa aumenta o disminuye, la espira reacciona generando su propio voltaje (**fuerza electromotriz $\mathcal{E}$**) para intentar frenar ese cambio (**Ley de Lenz**):

$$
\mathcal{E} = -\frac{d\Phi_B}{dt}, \qquad I_{\text{inducida}} = \frac{|\mathcal{E}|}{R}
$$

:::

En los exámenes de la UNED **solo hay 4 formas** de hacer cambiar el flujo. Apréndete estos 4 trucos y tienes el problema resuelto:

1. **Espira quieta, campo $B(t)$ variable (*2023 Feb-2*):**
   $\Phi_B(t) = B(t)\cdot A_{\text{efectiva}}$. Solo derivas $B(t)$ respecto a $t$.
   * ⚠️ **Trampa clásica:** Si el campo $B(t)$ solo existe dentro de un círculo de radio $R = 10\ \text{cm}$, y tu espira mide $r = 12\ \text{cm}$, el área por la que pasa campo **es solo $\pi R^2$** (fuera de $R$ no hay campo!).

2. **Campo $B$ constante, espira girando a velocidad angular $\omega$ (*2022 Sep*):**
   El flujo oscila como $\Phi_B(t) = N B A \cos(\omega t)$. Al derivar: $\mathcal{E}(t) = N B A \omega \sin(\omega t)$, luego el valor máximo es:

   $$
   \mathcal{E}_{\text{máx}} = N\,B\,A\,\omega
   $$

3. **Barra recta deslizándose sobre raíles en campo $\vec{B}$ perpendicular (*2024 Feb-2, 2023 Sep, 2022 Feb*):**
   Cada trocito $dr$ de la barra que se mueve a velocidad $v(t)$ genera $d\mathcal{E} = v(t)\,B(r)\,dr$. Si el campo lo crea un hilo infinito ($B = \frac{\mu_0 I}{2\pi r}$) entre distancias $r_1$ y $r_2$:

   $$
   |\mathcal{E}(t)| = \int_{r_1}^{r_2} v(t)\frac{\mu_0 I}{2\pi r}\,dr = \frac{\mu_0 I\,v(t)}{2\pi}\ln\!\left(\frac{r_2}{r_1}\right)
   $$

   *(Si la barra parte del reposo con aceleración $a$, simplemente pon $v(t) = a\cdot t$).*

4. **Varilla o disco girando alrededor de un eje en $\vec{B}$ paralelo al eje (*2025 Feb, 2024 Sep*):**
   Un punto a distancia $r$ del centro tiene velocidad $v = \omega r$. Al integrar de $0$ a $R$ sale siempre esta fórmula comodín:

   $$
   \Delta V = |\mathcal{E}| = \int_0^R \omega r B\,dr = \frac{1}{2} B \omega R^2
   $$

   *(Si te dan revoluciones por minuto, pásalo a rad/s con $\omega = \dfrac{2\pi\cdot\text{rpm}}{60}$).*

***

## 5. Autoinducción ($L$) y energía magnética

Cuando por una bobina cambia la corriente, ella misma se autoinduce un voltaje $\mathcal{E}_L = -L\dfrac{dI}{dt}$.

* Solenoide largo ($N$ vueltas, sección $A$, largo $\ell$): $L = \dfrac{\mu_0 N^2 A}{\ell}$.
* Energía guardada en la bobina: $U_B = \dfrac{1}{2} L I^2$.

***

## 📝 Ejercicios resueltos paso a paso

### Nivel 1 — Básico: Fuerza neta sobre espira junto a un hilo (*Febrero 2026-2, P3*)

> **Enunciado:** Un hilo recto muy largo lleva $I_1 = 20\ \text{A}$ hacia arriba. A $r = 2\ \text{cm}$ a su derecha hay una espira rectangular de alto $L_1 = 12\ \text{cm}$ y ancho $L_2 = 6\ \text{cm}$ con $I_2 = 5\ \text{A}$ en sentido horario (el lado más cercano al hilo lleva corriente hacia arriba). Calcula la fuerza neta sobre la espira.

1. **Pasar todo a metros:** $r = 0.02\ \text{m}$, $L_1 = 0.12\ \text{m}$, $L_2 = 0.06\ \text{m}$. El lado lejano está a $r + L_2 = 0.02 + 0.06 = 0.08\ \text{m}$.

2. **Analizar los 4 lados:**
   * Lados horizontales (arriba y abajo): son iguales y llevan corrientes opuestas a las mismas distancias $\implies$ **sus fuerzas se anulan**.

   * Lado vertical cercano ($d_1 = 0.02\ \text{m}$): corriente hacia arriba (mismo sentido que el hilo $\implies$ **se ATRAE hacia la izquierda**):

     $$
     F_1 = \frac{\mu_0 I_1 I_2 L_1}{2\pi d_1} = \frac{4\pi\times 10^{-7}\cdot 20\cdot 5\cdot 0.12}{2\pi\cdot 0.02} = \frac{2\times 10^{-7}\cdot 100\cdot 0.12}{0.02} = 1.2\times 10^{-4}\ \text{N}
     $$

   * Lado vertical lejano ($d_2 = 0.08\ \text{m}$): corriente hacia abajo (sentido opuesto al hilo $\implies$ **se REPELE hacia la derecha**):

     $$
     F_2 = \frac{2\times 10^{-7}\cdot 20\cdot 5\cdot 0.12}{0.08} = 0.3\times 10^{-4}\ \text{N}
     $$

3. **Fuerza neta:** Gana el lado cercano porque está más cerca:

   $$
   F_{\text{neta}} = F_1 - F_2 = 1.2\times 10^{-4} - 0.3\times 10^{-4} = \mathbf{9.0\times 10^{-5}\ \text{N}} \quad (\text{atractiva, hacia el hilo})
   $$

***

### Nivel 2 — Miniproblema: Ley de Ampère con tres cilindros (*Septiembre 2025, P2*)

> **Enunciado:** Tres cilindros concéntricos largos: $C$ macizo ($R_c = 5\ \text{cm}$, sube $I_c = 10\ \text{A}$), $B$ hueco ($R_{bi} = 10\ \text{cm}$, $R_{be} = 14\ \text{cm}$, **baja** $I_b = 5\ \text{A}$), y $A$ hueco exterior ($R_{ai} = 22\ \text{cm}$, $R_{ae} = 30\ \text{cm}$, sube $I_a = 8\ \text{A}$). Calcula $B$ a distancia $r = 12\ \text{cm}$ del eje.

1. **Ver dónde cae $r = 12\ \text{cm}$:**
   * $C$ ($0$ a $5\ \text{cm}$) queda **entero dentro** de $r = 12\ \text{cm}$: atrapa los $+10\ \text{A}$ completos.
   * $B$ ($10$ a $14\ \text{cm}$) queda **cortado por la mitad** en $r = 12\ \text{cm}$: atrapa solo una fracción negativa.
   * $A$ ($22$ a $30\ \text{cm}$) queda **fuera** de $r = 12\ \text{cm}$: no cuenta ($0\ \text{A}$).
2. **Calcular la parte atrapada de $B$** (¡atento al signo negativo porque baja!):

   $$
   I_{b,\text{enc}} = -I_b \frac{r^2 - R_{bi}^2}{R_{be}^2 - R_{bi}^2} = -5\cdot \frac{12^2 - 10^2}{14^2 - 10^2} = -5\cdot \frac{144 - 100}{196 - 100} = -5\cdot \frac{44}{96} = -2.2917\ \text{A}
   $$

   *(Aquí puedes dejar los radios en cm dentro de la fracción porque se cancelan $\text{cm}^2/\text{cm}^2$, ¡pero para la fórmula de $B$ final usa $r = 0.12\ \text{m}$!).*
3. **Corriente neta encerrada:** $I_{\text{enc}} = 10 - 2.2917 = 7.7083\ \text{A}$.
4. **Aplicar Ampère** ($r = 0.12\ \text{m}$):

   $$
   B = \frac{\mu_0 I_{\text{enc}}}{2\pi r} = \frac{4\pi\times 10^{-7}\cdot 7.7083}{2\pi\cdot 0.12} = \frac{2\times 10^{-7}\cdot 7.7083}{0.12} = \mathbf{1.285\times 10^{-5}\ \text{T}}
   $$

***

### Nivel 3 — Problema de examen: Biot-Savart con arcos (*Febrero 2026, P3*)

> **Enunciado:** Por el circuito $ABCDA$ circula $I = 5\ \text{A}$ en sentido $A \to B \to C \to D \to A$. $AB$ y $CD$ son tramos rectos radiales hacia el centro $O$; $BC$ es un arco de radio $2R$ y $DA$ un arco de radio $R$, abarcando un ángulo $\theta = 60^\circ$. Con $R = 10\ \text{cm}$, calcula $\vec{B}$ en el centro $O$.

1. **Pasar a SI y radianes:** $R = 0.10\ \text{m}$, $2R = 0.20\ \text{m}$, $\theta = 60^\circ = \frac{60\pi}{180} = \frac{\pi}{3}\ \text{rad}$.

2. **Tramos rectos $AB$ y $CD$:** Como sus rectas pasan justo por $O$, **$B_{AB} = 0$ y $B_{CD} = 0$**.

3. **Arco exterior $BC$ (radio $2R = 0.20\ \text{m}$, sentido antihorario $\implies$ sale $\odot$):**

   $$
   B_{BC} = \frac{\mu_0 I \theta}{4\pi (2R)} = \frac{4\pi\times 10^{-7}\cdot 5\cdot (\pi/3)}{4\pi\cdot 0.20} = \frac{5\pi\times 10^{-7}}{0.60} = +2.618\times 10^{-6}\ \text{T}\ (\odot)
   $$

4. **Arco interior $DA$ (radio $R = 0.10\ \text{m}$, sentido horario $\implies$ entra $\otimes$):**

   $$
   B_{DA} = \frac{\mu_0 I \theta}{4\pi R} = \frac{4\pi\times 10^{-7}\cdot 5\cdot (\pi/3)}{4\pi\cdot 0.10} = 5.236\times 10^{-6}\ \text{T}\ (\otimes)
   $$

5. **Campo neto:** como el interior es más fuerte y entra ($\otimes$):

   $$
   B_{\text{neto}} = 5.236\times 10^{-6} - 2.618\times 10^{-6} = \mathbf{2.618\times 10^{-6}\ \text{T}}\ (\text{entrante }\otimes,\text{ es decir }-\hat{u}_x)
   $$

***

## 🎯 Autoevaluación rápida

1. Un disco metálico de radio $R = 10\ \text{cm}$ gira a $1500\ \text{rpm}$ en un campo uniforme paralelo al eje de $B = 2\ \text{T}$. Calcula la diferencia de potencial entre el eje y el borde (*2024 Sep, P3*).
2. Una espira circular de radio $r = 12\ \text{cm}$ rodea concéntricamente a una región cilíndrica de radio $R = 10\ \text{cm}$ donde hay un campo uniforme $B(t) = 2 + t\ \text{T}$ paralelo al eje. Calcula la f.e.m. inducida en la espira (*2023 Feb-2, P3b*).
3. Calcula la fuerza electromotriz en función del tiempo para una barra recta que desliza partiendo del reposo con aceleración $a = 5\ \text{m/s}^2$ sobre dos raíles situados a $r_1 = 2\ \text{cm}$ y $r_2 = 6\ \text{cm}$ de un cable largo con $I = 3\ \text{A}$ (*2023 Sep, P3*).

:::note[Ver solución paso a paso]


1. **Disco giratorio:** pasamos $\text{rpm}$ a $\text{rad/s}$: $\omega = \dfrac{2\pi\cdot 1500}{60} = 50\pi = 157.08\ \text{rad/s}$, y $R = 0.10\ \text{m}$.
   $\Delta V = \frac{1}{2} B \omega R^2 = \frac{1}{2}\cdot 2\cdot (50\pi)\cdot (0.10)^2 = 0.5\pi = \mathbf{1.571\ \text{V}}$
2. **Espira mayor que el campo ($r > R$):** ¡el campo solo existe dentro de $R = 0.10\ \text{m}$, NO uses $r = 0.12\ \text{m}$!
   $\Phi_B(t) = B(t)\cdot \pi R^2 = (2 + t)\cdot \pi(0.10)^2 \implies |\mathcal{E}| = \left|\frac{d\Phi_B}{dt}\right| = 1\cdot \pi(0.01) = \mathbf{3.142\times 10^{-2}\ \text{V}}$
3. **Barra acelerada junto a cable:** $v(t) = a t = 5t$, $r_1 = 0.02\ \text{m}$, $r_2 = 0.06\ \text{m}$.
   $|\mathcal{E}(t)| = \frac{\mu_0 I (a t)}{2\pi}\ln\!\left(\frac{r_2}{r_1}\right) = (2\times 10^{-7})\cdot 3\cdot (5t)\cdot \ln\!\left(\frac{0.06}{0.02}\right) = 3\times 10^{-6}\ln(3)\,t = \mathbf{3.296\times 10^{-6}\,t\ \text{V}}$

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Sigue al tema 4 (aquí empieza la parte más mecánica de circuitos): [04_FFI_Cap4_Circuitos_CC](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/04_ffi_cap4_circuitos_cc)
* 📄 Resumen compacto de repaso: [FFI - Cap 3. Campos Magnéticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-3-campos-magnéticos)
* 🎧 Escúchalo en audio: [EP03 - Campos Magnéticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep03---campos-magnéticos)
