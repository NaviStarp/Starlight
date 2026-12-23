---
title: UD 6. Introducción a la Integración
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - fmi
  - calculo
  - ud6
---

# ∫ UD 6. Introducción a la Integración

:::note[¿De qué va esta unidad?]
Cerramos el curso aprendiendo a integrar en **una variable** (Teoremas Fundamentales del Cálculo, **Regla de Barrow** y los 4 métodos de primitivas) y dando el salto a **integrales dobles** en el plano $\mathbb{R}^2$ (sobre rectángulos, sobre triángulos y recintos **Tipo I / Tipo II**, y usando **coordenadas polares**).

* **Nota de examen:** Las *Orientaciones de la UD 6* aclaran que las fórmulas de **integración numérica** (secciones 16.5 y 17.1) **no entran en evaluación** ni en examen presencial sin calculadora *(no obstante, `Matematicas.pdf` p. 19 aún menciona la Regla del Trapecio 1D/2D; queda resumida en §16.5 por si apareciera en alguna PEC)*.
* **Recursos:** 🎧 [Podcast EP06](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep06---introducción-a-la-integración) · 🖨️ [Chuleta Ficha 06 (Ejercicios resueltos)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/06_integrales_1d_y_integrales_dobles)

:::

***

## Capítulo 16: Integración de una Variable

### 16.1 Conceptos básicos y sumas de Riemann

Integrar una función positiva $f(x)$ en un intervalo $[a, b]$ significa calcular el **área** que queda entre la curva y el eje $X$. (Si la curva baja por debajo del eje $X$, esa parte resta; es el "área neta").

La idea detrás de la integral es trocear $[a, b]$ en $n$ rectángulos muy finos de ancho $\frac{b-a}{n}$ y sumar sus áreas cuando $n \to \infty$ (**sumas de Riemann**):

$$
\int_a^b f(x)\,dx = \lim_{n \to \infty} \frac{b - a}{n} \sum_{k=1}^n f\!\left(a + k\frac{b - a}{n}\right)
$$

*(Truco de examen: si te piden un límite de sumatorio sobre $[0, 1]$, cambia $\frac{1}{n} \leftrightarrow dx$ y $\frac{k}{n} \leftrightarrow x$ para convertirlo en $\int_0^1 f(x)\,dx$).*

### 16.2 Propiedades de la integral definida

* **Linealidad:** puedes sacar constantes fuera y partir sumas: $\int_a^b (\alpha f + \beta g)\,dx = \alpha\int_a^b f\,dx + \beta\int_a^b g\,dx$.
* **Trocear el intervalo (Aditividad):** $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$. *(Obligatorio cuando hay un valor absoluto o función a trozos: parte en el punto donde cambia de signo).*
* **Cambiar los límites:** $\int_a^a f(x)\,dx = 0$, y si das la vuelta a los límites cambia el signo: $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$.
* **Monotonía:** si $f(x) \le g(x)$ en $[a, b]$ ($a \le b$), entonces $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$ y $\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$.

### 16.3 Teoremas Fundamentales del Cálculo (Teoremas 16.1 y 16.2)

Estos dos teoremas conectan las dos mitades del Cálculo: **derivar e integrar son operaciones inversas**.

:::note[Primer Teorema Fundamental (derivar una integral — Teorema 16.1)]
Si $f$ es continua y defines la función área acumulada $F(x) = \int_a^x f(s)\,ds$, entonces al derivarla recuperas la función original:

$$
F'(x) = f(x)
$$

**¿Y si los límites son funciones $g(x)$ y $h(x)$? (¡Pregunta estrella de examen!):**
Aplicando la regla de la cadena, derivas el límite superior, multiplicas por $f$ evaluada en él, y restas lo mismo con el límite inferior:

$$
F(x) = \int_{g(x)}^{h(x)} f(s)\,ds \quad \Longrightarrow \quad F'(x) = f\big(h(x)\big)\,h'(x) - f\big(g(x)\big)\,g'(x)
$$

:::

:::note[Ejemplo real de Examen (Febrero 2023, Modelo A — Ej. 3)]
Sea $f(x) = \int_1^{2x} \ln(s)\,ds$. Calcule $f(1)$ y su polinomio de Taylor de orden 2 en $x = 1$.

1. **$f(1)$:** $\int_1^2 \ln(s)\,ds = \big[s\ln s - s\big]_1^2 = 2\ln 2 - 1$ (integrando por partes).
2. **$f'(x)$ con el 1.er TFC:** $f'(x) = \ln(2x)\cdot(2x)' - 0 = 2\ln(2x) \implies f'(1) = 2\ln 2$.
3. **$f''(x)$:** derivamos $f'(x)$ normalmente: $f''(x) = \frac{2}{2x}\cdot 2 = \frac{2}{x} \implies f''(1) = 2$.
4. **Polinomio:** $p_2(x) = (2\ln 2 - 1) + 2\ln 2\,(x - 1) + (x - 1)^2$.

:::

:::note[Segundo Teorema Fundamental / Regla de Barrow (Teorema 16.2)]
Para calcular cualquier integral definida $\int_a^b f(x)\,dx$, basta encontrar una **primitiva** $G(x)$ (tal que $G'(x) = f(x)$) y restar los extremos:

$$
\int_a^b f(x)\,dx = \Big[G(x)\Big]_a^b = G(b) - G(a)
$$

:::

### 16.4 Métodos de integración

#### 1. Tabla de integrales inmediatas (con función $u = u(x)$)

| Tipo                       | Integral                                                          | Primitiva                                                                           |
| :------------------------- | :---------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| **Potencia** ($n \neq -1$) | $\int u^n u'\,dx$                                                 | $\dfrac{u^{n+1}}{n+1} + C$                                                          |
| **Logarítmica**            | $\int \dfrac{u'}{u}\,dx$                                          | $\ln\lvert u \rvert + C$                                                            |
| **Exponencial**            | $\int e^u u'\,dx$ / $\int a^u u'\,dx$                             | $e^u + C$ / $\dfrac{a^u}{\ln a} + C$ ($a > 0,\ a \neq 1$)                           |
| **Trigonométricas**        | $\int \sin u\, u'\,dx$ / $\int \cos u\, u'\,dx$                   | $-\cos u + C$ / $\sin u + C$                                                        |
| **Tangente**               | $\int \dfrac{u'}{\cos^2 u}\,dx = \int (1+\tan^2 u)u'\,dx$         | $\tan u + C$                                                                        |
| **Arcotangente**           | $\int \dfrac{u'}{1 + u^2}\,dx$ / $\int \dfrac{u'}{a^2 + u^2}\,dx$ | $\arctan u + C$ / $\dfrac{1}{a}\arctan\!\left(\dfrac{u}{a}\right) + C$ ($a \neq 0$) |
| **Arcoseno**               | $\int \dfrac{u'}{\sqrt{1 - u^2}}\,dx$                             | $\arcsin u + C$                                                                     |

#### 2. Integración por partes (productos de funciones distintas)

$$
\int u\,dv = u \cdot v - \int v\,du \qquad \text{(en definidas: } \int_a^b u\,dv = [uv]_a^b - \int_a^b v\,du\text{)}
$$

* **Regla ALPES para elegir quién es $u$** (elige la primera que aparezca):
  **A**rcos ($\arcsin, \arctan$) $\succ$ **L**ogaritmos ($\ln$) $\succ$ **P**olinomios ($x^n$) $\succ$ **E**xponenciales ($e^x$) $\succ$ **S**enos/cosenos.
* *(Truco: para integrar $\ln x$ o $\arctan x$ solas, elige $u = \ln x$ y $dv = 1\,dx$).*

#### 3. Integración por sustitución / cambio de variable (Teorema 16.3)

Cuando ves una raíz molesta (p. ej. $\sqrt{x+1}$ o $\sqrt{2x}$) o una expresión repetida, cámbiala por una letra nueva $t = g(x)$ y calcula $dt = g'(x)\,dx$.

:::note[Regla clave en integrales definidas]
Si cambias de variable en una integral definida $\int_a^b$, **cambia también los límites** de $x = a, b$ a $t = g(a), g(b)$ (o bien deshaz el cambio al final antes de aplicar Barrow):

$$
\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt
$$

:::

#### 4. Integrales racionales $\int \frac{P(x)}{Q(x)}\,dx$

1. **¿El grado de arriba $\ge$ grado de abajo?**
   Primero **divide los polinomios**: $\frac{P(x)}{Q(x)} = C(x) + \frac{R(x)}{Q(x)}$, donde el resto $R(x)$ ya tiene grado menor que $Q(x)$.
2. **Factoriza el denominador $Q(x)$** y separa en fracciones simples:
   * Cada raíz **real simple** $(x - r)$ aporta $\dfrac{A}{x - r}$ (sale un $\ln|x-r|$).
   * Cada raíz **real múltiple** $(x - r)^k$ aporta $\dfrac{A_1}{x-r} + \dfrac{A_2}{(x-r)^2} + \dots + \dfrac{A_k}{(x-r)^k}$.
   * Cada factor **cuadrático irreducible** $(ax^2 + bx + c)$ aporta $\dfrac{Mx + N}{ax^2 + bx + c}$ (se parte en parte con $x$ para $\ln$ + parte constante para $\arctan$).

### 16.5 Nota breve sobre Integración Numérica (Regla del Trapecio)

:::note[Aclaración de Evaluación (Orientaciones UD 6 vs. `Matematicas.pdf`)]
Según las *Orientaciones al estudio de la UD 6*, las fórmulas de integración numérica **no entran en evaluación** (ni se piden en presencial sin calculadora); no obstante, el documento `Matematicas.pdf` (p. 19) aún menciona la Regla del Trapecio 1D/2D. Se deja aquí como referencia del temario por si saliera en alguna PEC:

* **Trapecio simple en $[a, b]$:** $\int_a^b f(x)\,dx \approx \dfrac{b - a}{2}\big(f(a) + f(b)\big)$.
* **Trapecio compuesta** ($n$ subintervalos de paso $h = \frac{b-a}{n}$ y nodos $x_k = a + kh$):

  $$
  \int_a^b f(x)\,dx \approx \frac{h}{2}\left[f(x_0) + 2\sum_{k=1}^{n-1} f(x_k) + f(x_n)\right]
  $$

:::

***

## Capítulo 17: Introducción a la Integración en Dos Variables

Si en 1D integrábamos sobre un intervalo para sacar el área bajo una curva, en 2D integramos $f(x, y)$ sobre una región plana $M \subset \mathbb{R}^2$ (lo que representa el **volumen** bajo la superficie $z = f(x, y)$; y si integramos la función $1$, $\iint_M 1\,dx\,dy$, da directamente el **área** de $M$).

### 17.1 Integración sobre un rectángulo $[a, b] \times [c, d]$ (Fubini)

Para integrar sobre un rectángulo $R = [a, b] \times [c, d]$, simplemente haces **dos integrales de una variable seguidas** (**integración reiterada**), en el orden que te resulte más cómodo:

$$
\iint_R f(x, y)\,dx\,dy = \int_a^b \left(\int_c^d f(x, y)\,dy\right)dx = \int_c^d \left(\int_a^b f(x, y)\,dx\right)dy
$$

Cuando integras dentro respecto de $y$, tratas a la $x$ como un número constante (y al revés).

### 17.2 Integración sobre conjuntos proyectables (Tipo I y Tipo II)

Cuando el recinto $M$ es un triángulo, una parábola o una región curva, **dibuja siempre el recinto primero** y descríbelo cortándolo en tiras verticales (**Tipo I**) u horizontales (**Tipo II**):

| Tipo        | Cómo se corta el dibujo                                     | Descripción del recinto                                   | Integral reiterada                                                       |
| :---------- | :---------------------------------------------------------- | :-------------------------------------------------------- | :----------------------------------------------------------------------- |
| **Tipo I**  | Tiras **verticales** (de curva inferior a curva superior)   | $M = \{(x,y) : a \le x \le b,\ g_1(x) \le y \le g_2(x)\}$ | $\displaystyle\int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\right)dx$ |
| **Tipo II** | Tiras **horizontales** (de curva izquierda a curva derecha) | $M = \{(x,y) : c \le y \le d,\ h_1(y) \le x \le h_2(y)\}$ | $\displaystyle\int_c^d \left(\int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\right)dy$ |

:::note[Regla de oro de los límites]
La integral **de fuera** siempre tiene **números constantes** (de $a$ a $b$ o de $c$ a $d$); la integral **de dentro** es la que puede llevar funciones en sus límites. Elige el tipo (I o II) que te permita cubrir el dibujo **en una sola pieza** (o el que haga más fácil la integral interior).
:::

#### Ejemplo guiado 1 — Triángulo en Tipo II (Septiembre 2026, Modelo A — Ej. 4.ii)

:::note[Calcular $\iint_T x^2 y\,dx\,dy$ en el triángulo $T$ de vértices $(-1,0)$, $(0,-1)$ y $(1,0)$

1. **Dibujamos los 3 vértices:** La base superior es horizontal ($y=0$) y el pico inferior está en $(0,-1)$.

2. **Rectas de los lados inclinados:**
   * Izquierdo, entre $(-1,0)$ y $(0,-1)$: $y = -x - 1 \iff x = -1 - y$.
   * Derecho, entre $(0,-1)$ y $(1,0)$: $y = x - 1 \iff x = 1 + y$.

3. **Elegimos Tipo II** (sale en una sola pieza al cortar horizontalmente de $-1$ a $0$):

   $$
   T = \{(x, y) : -1 \le y \le 0,\ -1 - y \le x \le 1 + y\}
   $$

4. **Integramos primero en $x$ y luego en $y$:**

   $$
   \int_{-1}^0 y \left(\int_{-1-y}^{1+y} x^2\,dx\right)dy = \int_{-1}^0 y \left[\frac{x^3}{3}\right]_{-1-y}^{1+y} dy = \frac{2}{3}\int_{-1}^0 y(1+y)^3\,dy = -\frac{1}{30}
   $$

:::

#### Ejemplo guiado 2 — Truco del cambio de orden (Septiembre 2024, Modelo A — Ej. 4.ii)

:::note[Calcular $I = \int_0^1 \int_{\sqrt{y}}^1 \cos(x^3)\,dx\,dy$]
Tal como está escrita (Tipo II), $\cos(x^3)$ **no tiene primitiva elemental** respecto de $x$. Hay que darle la vuelta al orden:

1. El recinto dado es $0 \le y \le 1$ y $\sqrt{y} \le x \le 1$ (entre la curva $y = x^2$ y la vertical $x = 1$).
2. Visto en **Tipo I** (tiras verticales): $0 \le x \le 1$ y $0 \le y \le x^2$.
3. Cambiamos el orden (ahora integramos primero en $y$ y aparece el $x^2$ que necesitábamos):

   $$
   I = \int_0^1 \int_0^{x^2} \cos(x^3)\,dy\,dx = \int_0^1 x^2 \cos(x^3)\,dx = \left[\frac{\sin(x^3)}{3}\right]_0^1 = \frac{\sin(1)}{3}
   $$

:::

***

### 17.3 Teorema de Cambio de Variable en el Plano (Teorema 17.1)

Cuando el recinto es circular o diagonal, conviene cambiar las coordenadas $(x, y)$ por otras $(u, v)$ más cómodas mediante $\Phi(u, v) = (x(u, v), y(u, v))$. Al deformar el plano, el tamaño de los cuadraditos cambia según el **jacobiano** $|\det \Phi'(u, v)|$:

$$
\iint_M f(x, y)\,dx\,dy = \iint_{M^*} f\big(x(u, v), y(u, v)\big)\, \left|\det \Phi'(u, v)\right|\,du\,dv
$$

#### Caso 1: Coordenadas Polares (Sección 17.3.1 — ¡imprescindible!)

Perfectas cuando el recinto tiene círculos ($x^2+y^2 \le R^2$) o aparece $x^2 + y^2$ dentro de la integral:

$$
x = r\cos\theta, \qquad y = r\sin\theta, \qquad x^2 + y^2 = r^2, \qquad \boxed{dx\,dy = r\,dr\,d\theta}
$$

*(Nunca olvides multiplicar por la **$r$** del jacobiano).*

**Guía rápida de ángulos $\theta$:**

| Región del plano                           |         Límites de $\theta$        |
| :----------------------------------------- | :--------------------------------: |
| Círculo completo                           |       $0 \le \theta \le 2\pi$      |
| 1.er cuadrante ($x \ge 0,\ y \ge 0$)       |  $0 \le \theta \le \frac{\pi}{2}$  |
| 2.º cuadrante ($x \le 0,\ y \ge 0$)        | $\frac{\pi}{2} \le \theta \le \pi$ |
| Semiplano superior ($y \ge 0$)             |       $0 \le \theta \le \pi$       |
| Sector bajo la bisectriz ($0 \le y \le x$) |  $0 \le \theta \le \frac{\pi}{4}$  |

* **¿Y si el círculo NO está centrado en $(0,0)$ sino en $(x_0, y_0)$?** (ej. Febrero 2023 A):
  Usa **polares desplazadas**: $x = x_0 + r\cos\theta$, $\ y = y_0 + r\sin\theta$, con $0 \le r \le R$, $\ 0 \le \theta \le 2\pi$. El jacobiano sigue siendo exactamente el mismo: **$dx\,dy = r\,dr\,d\theta$**.

#### Caso 2: Transformaciones afines entre triángulos (Sección 17.3.2)

Permite llevar el triángulo estándar $T^* = \{(u, v) : u \ge 0,\ v \ge 0,\ u + v \le 1\}$ a un triángulo cualquiera $T$ de vértices $P, Q, R$:

$$
\Phi(u, v) = P + u(Q - P) + v(R - P)
$$

Su jacobiano es constante e igual al doble del área del triángulo: $|\det(Q - P \mid R - P)| = 2\,\text{Área}(T)$.

***

## 📌 Resumen rápido de la UD 6

* **1.er TFC:** $\frac{d}{dx}\int_{g(x)}^{h(x)} f(s)\,ds = f(h(x))h'(x) - f(g(x))g'(x)$.
* **2.º TFC (Barrow):** $\int_a^b f(x)\,dx = G(b) - G(a)$.
* **Integrales dobles:** dibuja siempre el recinto; la integral exterior lleva constantes y la interior funciones (Tipo I: $dy\,dx$; Tipo II: $dx\,dy$).
* **Coordenadas polares:** $x = r\cos\theta$, $y = r\sin\theta$, y siempre $dx\,dy = r\,dr\,d\theta$.
* 👉 **Para practicar con ejercicios reales resueltos:** [Chuleta Ficha 06](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/06_integrales_1d_y_integrales_dobles).
