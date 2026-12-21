---
title: 00 — Ruta de Estudio y Base Matemática desde Cero (FFI)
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
  - matematicas
  - guia
---

# 🧭 00. Cómo usar este curso y Base Matemática desde Cero

Si al abrir los apuntes compactos sientes que te hablan en chino, **este es tu sitio**. Aquí no damos nada por sabido: antes de ver una sola fórmula de física, nos aseguramos de que entiendes **qué significa cada letra**, **por qué funciona así** (con analogías de la vida real) y **qué botones pulsar en la calculadora** sin equivocarte.

***

## 🎯 Cómo funciona el examen (Guía 2026/27) y qué necesitas para aprobar

Es vital que entiendas las reglas del juego antes de estudiar ni una hora:

1. **Duración:** 120 minutos.
2. **Material permitido:** **Libro de texto básico original** (*Fundamentos Físicos de la Informática*, de Margarita Bachiller Mayoral — no sirven fotocopias ni hojas sueltas) + **Calculadora científica NO programable**.
3. **Estructura en dos partes (total 9 puntos):**
   * **Parte 1 — 6 Miniproblemas (3 puntos = 0.5 ptos cada uno):**
     * Solo suman si das el **resultado numérico exacto** (con las unidades correctas). No hay puntos parciales por procedimiento.
     * ⚠️ **REGLA DE CORTE CRÍTICA:** Necesitas sacar **al menos 2.0 puntos (4 miniproblemas exactos de 6)** para que el tribunal te corrija la Parte 2. Si sacas 1.5 en los miniproblemas, suspendes automáticamente aunque tengas perfectos los problemas largos.
   * **Parte 2 — 2 Problemas prácticos extensos (6 puntos = 3.0 ptos cada uno):**
     * Aquí sí valoran el desarrollo, los dibujos, el planteamiento y las explicaciones paso a paso.
4. **PECs (1 punto extra):** PEC 1 (Cap. 1–3, finales de noviembre) y PEC 2 (Cap. 4–7, principios de enero) aportan hasta $0.5 + 0.5 = 1.0$ punto si sacas **al menos $4.5$** en el examen. Sin PECs, necesitas un $5.0$ en el examen.

:::note[Estrategia realista para aprobar desde cero]


1. **Asegura el corte de los 4 miniproblemas:** Casi todos los errores en miniproblemas no son de física, sino de olvidarse de pasar `cm` a `m`, tener la calculadora en `RAD` en vez de `DEG` (o al revés), o equivocarse en un signo. Por eso este módulo `00` es oro puro.
2. **Los temas de Circuitos y Electrónica (Cap. 4, 5, 6, 7, 8) son los más mecánicos:** Una vez pillas la receta, siempre se hacen igual. Son puntos muy seguros si partes de cero.

:::

***

## 🛠️ Bloque 1: Prefijos del Sistema Internacional y Calculadora

En física **siempre** trabajamos en unidades del **Sistema Internacional (SI)**: metros ($\text{m}$), segundos ($\text{s}$), kilogramos ($\text{kg}$), culombios ($\text{C}$), amperios ($\text{A}$), voltios ($\text{V}$), ohmios ($\Omega$), faradios ($\text{F}$), henrios ($\text{H}$), teslas ($\text{T}$).

Si el enunciado te da centímetros, milisegundos o microfaradios, **lo primero de todo antes de tocar ninguna fórmula es convertirlo**:

| Prefijo   |   Símbolo  | Significado                           | Cómo escribirlo en la calculadora (`×10ˣ` o `EXP`) | Ejemplo real de examen                          |
| :-------- | :--------: | :------------------------------------ | :------------------------------------------------- | :---------------------------------------------- |
| **kilo**  | $\text{k}$ | $\times 10^3$ ($1000$)                | `×10³`                                             | $4\ \text{k}\Omega = 4000\ \Omega$              |
| **centi** | $\text{c}$ | $\times 10^{-2}$ (dividir entre 100)  | `×10⁻²`                                            | $10\ \text{cm} = 0.10\ \text{m}$                |
| **mili**  | $\text{m}$ | $\times 10^{-3}$ (dividir entre 1000) | `×10⁻³`                                            | $2\ \text{ms} = 2\times 10^{-3}\ \text{s}$      |
| **micro** |    $\mu$   | $\times 10^{-6}$                      | `×10⁻⁶`                                            | $20\ \mu\text{C} = 20\times 10^{-6}\ \text{C}$  |
| **nano**  | $\text{n}$ | $\times 10^{-9}$                      | `×10⁻⁹`                                            | $5\ \text{nF} = 5\times 10^{-9}\ \text{F}$      |
| **pico**  | $\text{p}$ | $\times 10^{-12}$                     | `×10⁻¹²`                                           | $150\ \text{pC} = 150\times 10^{-12}\ \text{C}$ |

:::note[Trampa mortal con la calculadora y las fracciones]
Si tienes que calcular $\dfrac{20\times 10^{-6}}{2\pi \cdot 8.85\times 10^{-12} \cdot 0.10}$:

* **MAL:** teclear `20e-6 / 2 * pi * 8.85e-12 * 0.10` (la calculadora multiplicará por $\pi$ y por $10^{-12}$ arriba, ¡error gigante!).
* **BIEN:** usa la tecla de fracción $\frac{\square}{\square}$ de tu calculadora o mete **todo el denominador entre paréntesis**: `20e-6 / (2 * pi * 8.85e-12 * 0.10)`.

:::

***

## ➡️ Bloque 2: Vectores sin miedo (flechas en el espacio)

Un **escalar** es un simple número (como la temperatura: $20\ ^\circ\text{C}$, o el voltaje: $5\ \text{V}$).
Un **vector** es una flecha: además de cuánto mide (**módulo**), importa hacia dónde apunta (**dirección y sentido**). En 3D usamos tres flechas guía de tamaño $1$ a lo largo de los ejes:

* $\hat{u}_x$ (o $\hat{i}$): 1 paso hacia el eje $X$.
* $\hat{u}_y$ (o $\hat{j}$): 1 paso hacia el eje $Y$.
* $\hat{u}_z$ (o $\hat{k}$): 1 paso hacia el eje $Z$.

Así, un vector $\vec{v} = (3,\ -4,\ 0) = 3\hat{u}_x - 4\hat{u}_y$ significa simplemente: *"avanza 3 en X y retrocede 4 en Y"*.

### Las 4 operaciones con vectores que necesitas

1. **Cuánto mide (Módulo) — Teorema de Pitágoras en 3D:**

   $$
   |\vec{v}| = \sqrt{v_x^2 + v_y^2 + v_z^2}
   $$

   *(Ojo: al elevar al cuadrado un número negativo entre paréntesis, da positivo: $(-4)^2 = +16$. ¡No pongas `-4^2` sin paréntesis en la calculadora!).*

2. **Vector unitario ($\hat{u}$, flecha de tamaño $1$ en la misma dirección):**

   $$
   \hat{u} = \frac{\vec{v}}{|\vec{v}|}
   $$

3. **Sumar y restar vectores:** componente a componente ($X$ con $X$, $Y$ con $Y$, $Z$ con $Z$).
   * Vector que va del punto $A$ al punto $B$: $\vec{r}_{AB} = B - A = (x_B - x_A,\ y_B - y_A,\ z_B - z_A)$.

4. **Los dos productos entre vectores:**
   * **Producto escalar ($\vec{A} \cdot \vec{B}$):** devuelve un **número**. Mide cuánto empujan en la misma dirección (se usa en flujo $\vec{E}\cdot d\vec{S}$ y trabajo $\vec{E}\cdot d\vec{l}$):

     $$
     \vec{A} \cdot \vec{B} = |\vec{A}||\vec{B}|\cos\theta = A_x B_x + A_y B_y + A_z B_z
     $$

     * Si $\vec{A} \perp \vec{B}$ ($\theta = 90^\circ$), $\cos 90^\circ = 0 \implies$ **producto escalar vale 0**.
     * Si $\vec{A} \parallel \vec{B}$ ($\theta = 0^\circ$), $\cos 0^\circ = 1 \implies$ simplemente multiplicas módulos.
   * **Producto vectorial ($\vec{A} \times \vec{B}$):** devuelve otro **vector perpendicular** a ambos (se usa en fuerza magnética $q\vec{v}\times\vec{B}$ y Biot-Savart):
     * Su tamaño es $|\vec{A}\times\vec{B}| = |\vec{A}||\vec{B}|\sin\theta$. Si son paralelos ($\theta = 0^\circ$ ó $180^\circ$), vale **0**.

     * **Por determinantes (si te dan coordenadas):**

       $$
       \vec{A} \times \vec{B} = \begin{vmatrix} \hat{u}_x & \hat{u}_y & \hat{u}_z \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} = (A_y B_z - A_z B_y)\hat{u}_x - (A_x B_z - A_z B_x)\hat{u}_y + (A_x B_y - A_y B_x)\hat{u}_z
       $$

     * **Regla de la mano derecha:** pon los dedos de tu **mano derecha** siguiendo a $\vec{A}$, ciérralos hacia $\vec{B}$ por el ángulo más corto, y tu **pulgar** señala el sentido de $\vec{A}\times\vec{B}$.

***

## 📐 Bloque 3: Trigonometría básica y el peligro de `DEG` vs `RAD`

En un triángulo rectángulo con ángulo $\theta$, cateto opuesto $O$, cateto contiguo $C$ e hipotenusa $H$:

$$
\sin\theta = \frac{O}{H}, \qquad \cos\theta = \frac{C}{H}, \qquad \tan\theta = \frac{O}{C} = \frac{\sin\theta}{\cos\theta}
$$

* **Valores de ángulos notables (muy útiles para ir rápido):**
  * $\sin 0^\circ = 0,\ \cos 0^\circ = 1$
  * $\sin 30^\circ = 0.5,\ \cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0.866$
  * $\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2} \approx 0.707$
  * $\sin 60^\circ = \frac{\sqrt{3}}{2} \approx 0.866,\ \cos 60^\circ = 0.5$
  * $\sin 90^\circ = 1,\ \cos 90^\circ = 0$

:::note[¿Cuándo pongo la calculadora en `DEG` (grados) y cuándo en `RAD` (radianes)?

* Usa **`DEG`** cuando trabajes con ángulos en grados ($30^\circ, 45^\circ, 60^\circ$), por ejemplo en planos inclinados, péndulos o fases de corriente alterna ($50\angle 60^\circ$).
* Usa **`RAD`** cuando trabajes con $\omega t$ dentro de un seno o coseno en el tiempo (como $\cos(1000t)$ o $\sin(50t)$) o cuando un ángulo venga con $\pi$ ($\pi/3\ \text{rad}$). **Nota:** En la fórmula del arco de Biot-Savart ($B = \frac{\mu_0 I \theta}{4\pi R}$), $\theta$ se multiplica directamente como número en **radianes** ($60^\circ = \frac{60\pi}{180} = \frac{\pi}{3}$).

:::

***

## ∫ Bloque 4: Las 4 integrales de FFI (y qué significa "integrar por capas")

Si todavía no dominas derivadas e integrales, repasa primero la nota de clase [Clase 19.10.2026 (Repaso Matematico)](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/04_material_oficial/clases/clase-19102026-repaso-matematico). Aquí te resumo **las únicas integrales que realmente salen en los exámenes de FFI**:

:::note[¿Qué significa integrar en física?]
Imagina que quieres saber cuánto pesa una cebolla cuya densidad cambia en cada capa. No puedes multiplicar densidad $\times$ volumen total porque cada capa pesa distinto. ¿Qué haces? Cortas la cebolla en **capas finísimas** de grosor $dr$, calculas lo que pesa una sola capa ($dq = \rho(r)\cdot dV$) y **sumas todas las capas** desde el radio inicial hasta el final. Eso es integrar.

* **Cebolla esférica** (radio $r$): el área de una esfera es $4\pi r^2$, así que una capa de grosor $dr$ tiene volumen $dV = 4\pi r^2\,dr$.
* **Tubo cilíndrico** (radio $r$, largo $L$): el área lateral de un tubo es $2\pi r L$, así que una capa de grosor $dr$ tiene volumen $dV = 2\pi r L\,dr$.

:::

### Las 4 primitivas mágicas (con eso cubres el 95% del curso)

1. **Potencia ($n \neq -1$):**

   $$
   \int r^n\,dr = \frac{r^{n+1}}{n+1} \qquad \text{Ej.: } \int r^2\,dr = \frac{r^3}{3}, \quad \int r\,dr = \frac{r^2}{2}, \quad \int 1\,dr = r
   $$

2. **La inversa ($\frac{1}{r}$, caso $n = -1$):**

   $$
   \int_{r_1}^{r_2} \frac{1}{r}\,dr = \ln(r_2) - \ln(r_1) = \ln\!\left(\frac{r_2}{r_1}\right)
   $$

   *(Esta sale muchísimo en el hilo infinito y en la barra móvil de Faraday).*

3. **Potencia negativa ($1/r^2$):**

   $$
   \int \frac{1}{r^2}\,dr = \int r^{-2}\,dr = \frac{r^{-1}}{-1} = -\frac{1}{r}
   $$

4. **Seno y coseno (para flujo en espira giratoria):**

   $$
   \frac{d}{dt}[\cos(\omega t)] = -\omega\sin(\omega t), \qquad \frac{d}{dt}[\sin(\omega t)] = +\omega\cos(\omega t)
   $$

***

## 📈 Bloque 5: Exponenciales ($e^x$) y Logaritmos ($\ln$) para Transitorios

En el Tema 5 de circuitos siempre aparece la función exponencial $e^{-t/\tau}$, donde $e \approx 2.71828$.

* El número $e^0 = 1$.
* Si el exponente es muy negativo ($t \to \infty$), $e^{-\infty} \to 0$.
* **¿Cómo despejar el tiempo $t$ cuando está atrapado en el exponente?** Aplicando la operación inversa, el **logaritmo neperiano ($\ln$)**, porque $\ln(e^{\text{algo}}) = \text{algo}$.

**Ejemplo paso a paso:** Despeja $t$ en $e^{-t/0.002} = 0.25$:

1. Toma $\ln$ en ambos lados: $\ln(e^{-t/0.002}) = \ln(0.25)$.
2. Como $\ln$ y $e$ se cancelan: $-\dfrac{t}{0.002} = \ln(0.25) = -1.3863$.
3. Multiplica por $-0.002$: $t = (-0.002)\cdot(-1.3863) = 0.00277\ \text{s} = 2.77\ \text{ms}$. *(¡Un tiempo siempre sale positivo porque el logaritmo de un número entre $0$ y $1$ es negativo y el signo menos lo vuelve positivo!).*

***

## 🌀 Bloque 6: Números Complejos para Corriente Alterna (Cap. 6)

En corriente alterna los ingenieros llamamos **$j$** a la unidad imaginaria ($j^2 = -1$) para no confundirla con la intensidad $i$. Un número complejo tiene dos trajes distintos para decir lo mismo:

1. **Forma binómica (coordenadas cartesianas):** $Z = R + jX$ ("$R$ pasos a la derecha, $X$ pasos arriba o abajo").
   * **Suma y resta:** se hacen **siempre en binómica**, parte real con real e imaginaria con imaginaria.
2. **Forma polar (tamaño y ángulo):** $Z = |Z|\angle\varphi$ ("flecha de tamaño $|Z|$ apuntando en el ángulo $\varphi$").
   * **Multiplicación y división:** son comodísimas en **polar**:
     * Multiplicar: se multiplican tamaños y se **suman** ángulos.
     * Dividir: se dividen tamaños y se **restan** ángulos.

### Cómo pasar de una forma a otra (y atajos salvavidas)

* **De binómica ($R + jX$) a polar ($|Z|\angle\varphi$):**

  $$
  |Z| = \sqrt{R^2 + X^2}, \qquad \varphi = \arctan\!\left(\frac{X}{R}\right) \quad (\text{ojo al cuadrante si } R < 0)
  $$

* **De polar ($|Z|\angle\varphi$) a binómica ($R + jX$):**

  $$
  R = |Z|\cos\varphi, \qquad X = |Z|\sin\varphi
  $$

* **Dos trucos para operar en binómica sin calculadora compleja:**
  1. $\dfrac{1}{j} = -j$ *(porque $\frac{1}{j}\cdot\frac{j}{j} = \frac{j}{-1} = -j$)*. Así, $\dfrac{1}{5j} = -0.2j$ al instante.
  2. **Dividir por $(a + jb)$:** multiplica arriba y abajo por el conjugado $(a - jb)$:

     $$
     \frac{1}{a + jb} = \frac{a - jb}{a^2 + b^2}
     $$

*(Si tu calculadora tiene modo `CMPLX`, aprende a usar las teclas `Pol` y `Rec` o `∠`, pero sabiendo estos dos trucos no te quedas tirado nunca).*

***

## 🏋️ Mini-ejercicios de calentamiento (hazlos antes de seguir)

1. Convierte a unidades SI: (a) $25\ \text{cm}$; (b) $4\ \mu\text{C}$; (c) $6\ \text{mH}$; (d) $200\ \mu\text{F}$.
2. Dados $\vec{A} = (3,\ 4,\ 0)$ y $\vec{B} = (0,\ 2,\ 0)$, calcula $|\vec{A}|$, $\vec{A}\cdot\vec{B}$ y $\vec{A}\times\vec{B}$.
3. Calcula la integral $\int_{0.10}^{0.20} \frac{6}{r}\,dr$.
4. Despeja $t$ en $10\cdot(1 - e^{-t/0.005}) = 8$.
5. Pasa $Z = 4 + 3j$ a forma polar y calcula $\dfrac{1}{4 + 3j}$ en binómica.

:::note[Ver soluciones paso a paso]


1. (a) $25\times 10^{-2} = 0.25\ \text{m}$; (b) $4\times 10^{-6}\ \text{C}$; (c) $6\times 10^{-3}\ \text{H}$; (d) $200\times 10^{-6} = 2\times 10^{-4}\ \text{F}$.
2. $|\vec{A}| = \sqrt{3^2 + 4^2 + 0^2} = \sqrt{25} = 5$. Producto escalar: $\vec{A}\cdot\vec{B} = 3\cdot 0 + 4\cdot 2 + 0\cdot 0 = 8$. Producto vectorial: $(3\hat{u}_x + 4\hat{u}_y)\times(2\hat{u}_y) = 3\cdot 2\,(\hat{u}_x\times\hat{u}_y) + 0 = 6\hat{u}_z$.
3. $\int_{0.10}^{0.20} \frac{6}{r}\,dr = 6\ln\!\left(\frac{0.20}{0.10}\right) = 6\ln(2) \approx 4.1589$.
4. Dividimos por $10$: $1 - e^{-t/0.005} = 0.8 \implies e^{-t/0.005} = 0.2 \implies -t/0.005 = \ln(0.2) = -1.6094 \implies t = 0.005\cdot 1.6094 = 8.047\times 10^{-3}\ \text{s} = 8.05\ \text{ms}$.
5. $|Z| = \sqrt{4^2 + 3^2} = 5$, $\varphi = \arctan(3/4) = 36.87^\circ \implies 5\angle 36.87^\circ$. Inversa: $\dfrac{4 - 3j}{4^2 + 3^2} = \dfrac{4 - 3j}{25} = 0.16 - 0.12j$.

:::

***

## 🔗 Siguiente paso en tu ruta

* 👉 Continúa con el tema siguiente: [01_FFI_Cap1_Campos_Electrostaticos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/01_ffi_cap1_campos_electrostaticos) *(o si prefieres empezar por la parte más mecánica de circuitos, salta a [04_FFI_Cap4_Circuitos_CC](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/04_ffi_cap4_circuitos_cc))*.
* 📄 Repaso de cálculo básico: [Clase 19.10.2026 (Repaso Matematico)](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/04_material_oficial/clases/clase-19102026-repaso-matematico).
