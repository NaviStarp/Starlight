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

:::note[Orientación de la Unidad (Capítulos 16 y 17)]
Trata la **integración en una variable** (propiedades, **Teoremas Fundamentales del Cálculo**, **Regla de Barrow** y métodos de cálculo de primitivas) y la **integración doble** en $\mathbb{R}^2$ (rectángulos, recintos proyectables de **Tipo I** y **Tipo II**, y **cambio de variable** —especialmente **coordenadas polares**—).
*(Nota: Las Orientaciones de la UD 6 señalan explícitamente que las fórmulas de **integración numérica** de las secciones 16.5 y 17.1 **no entran en evaluación**).*
:::

***

## Capítulo 16: Integración de una Variable

### 16.1 Conceptos básicos y sumas de Riemann

Para una función positiva y continua en $[a, b]$, la integral definida representa el **área** bajo la curva (si $f$ toma valores negativos, es el área neta con signo):

$$
\int_a^b f(x)\,dx = \lim_{n \to \infty} \frac{b - a}{n} \sum_{k=1}^n f\!\left(a + k\frac{b - a}{n}\right)
$$

*(Útil para convertir ciertos límites de sumatorios en una integral definida sobre $[0, 1]$, haciendo $\frac{1}{n} \leftrightarrow dx$ y $\frac{k}{n} \leftrightarrow x$: $\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n f\!\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx$).*

### 16.2 Propiedades de la integral definida

1. **Linealidad:** $\int_a^b (\alpha f(x) + \beta g(x))\,dx = \alpha\int_a^b f(x)\,dx + \beta\int_a^b g(x)\,dx$.
2. **Aditividad:** $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$. *(Imprescindible cuando el integrando tiene valor absoluto o está definido a trozos: hay que partir el intervalo donde cambia la rama).*
3. **Orientación:** $\int_a^a f(x)\,dx = 0$ y $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$.
4. **Positividad y monotonía:** Si $f(x) \le g(x)$ en $[a, b]$ ($a \le b$), entonces $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$, y $\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$.

### 16.3 Teoremas Fundamentales del Cálculo (Teoremas 16.1 y 16.2)

:::note[Primer Teorema Fundamental del Cálculo (Teorema 16.1)]
Si $f: [a, b] \to \mathbb{R}$ es continua, la función área acumulada $F(x) = \int_a^x f(s)\,ds$ es derivable y:

$$
F'(x) = f(x)
$$

**Generalización con regla de la cadena (¡muy frecuente en examen!):**
Si los límites dependen de $x$:

$$
F(x) = \int_{g(x)}^{h(x)} f(s)\,ds \implies F'(x) = f(h(x))\,h'(x) - f(g(x))\,g'(x)
$$

:::

**Ejemplo real (Febrero 2023 Modelo A — Ej. 3):**
Sea $f(x) = \int_1^{2x} \ln(s)\,ds$. Calcule su polinomio de Taylor de orden 2 en $x = 1$.

* $f(1) = \int_1^2 \ln(s)\,ds = \big[s\ln s - s\big]_1^2 = 2\ln 2 - 1$ (por partes).
* $f'(x) = \ln(2x) \cdot (2x)' = 2\ln(2x) \implies f'(1) = 2\ln 2$.
* $f''(x) = \frac{2}{2x}\cdot 2 = \frac{2}{x} \implies f''(1) = 2$.
* $p_2(x) = (2\ln 2 - 1) + 2\ln 2\,(x - 1) + (x - 1)^2$.

:::note[Segundo Teorema Fundamental / Regla de Barrow (Teorema 16.2)]
Si $G$ es cualquier **primitiva** de $f$ ($G'(x) = f(x)$):

$$
\int_a^b f(x)\,dx = \Big[G(x)\Big]_a^b = G(b) - G(a)
$$

:::

### 16.4 Métodos de integración

#### 1. Tabla de integrales inmediatas (y con regla de la cadena $u = u(x)$)

* $\int u^n u'\,dx = \frac{u^{n+1}}{n+1} + C$ ($n \neq -1$)
* $\int \frac{u'}{u}\,dx = \ln|u| + C$
* $\int e^u u'\,dx = e^u + C$; $\quad \int a^u u'\,dx = \frac{a^u}{\ln a} + C$
* $\int \sin u\, u'\,dx = -\cos u + C$; $\quad \int \cos u\, u'\,dx = \sin u + C$
* $\int \frac{u'}{\cos^2 u}\,dx = \int (1+\tan^2 u)u'\,dx = \tan u + C$
* $\int \frac{u'}{1 + u^2}\,dx = \arctan u + C$; $\quad \int \frac{u'}{a^2 + u^2}\,dx = \frac{1}{a}\arctan\!\left(\frac{u}{a}\right) + C$
* $\int \frac{u'}{\sqrt{1 - u^2}}\,dx = \arcsin u + C$

#### 2. Integración por partes

De $(uv)' = u'v + uv'$ se obtiene:

$$
\int u\,dv = u \cdot v - \int v\,du \qquad \text{(en definidas: } \int_a^b u\,dv = [uv]_a^b - \int_a^b v\,du \text{)}
$$

**Regla ALPES para elegir $u$** (lo primero que aparezca en la lista):
**A**rcos ($\arcsin, \arctan$) $>$ **L**ogaritmos ($\ln$) $>$ **P**olinomios ($x^n$) $>$ **E**xponenciales ($e^x$) $>$ **S**enos/cosenos.
*(Nota: Para $\int \ln x\,dx$ o $\int \arctan x\,dx$, se toma $u = \ln x$ y $dv = 1\,dx$).*

#### 3. Integración por sustitución / cambio de variable (Teorema 16.3)

Si hacemos $t = g(x)$, entonces $dt = g'(x)\,dx$ (o bien $x = \phi(t) \implies dx = \phi'(t)\,dt$).

:::note[En integrales definidas: ¡cambia los límites!]


$$
\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt
$$

*(Ejemplo Feb 2025 A: $\int e^{\sqrt{2x}}\,dx$ con $u = \sqrt{2x} \implies x = \frac{u^2}{2},\ dx = u\,du \implies \int u e^u\,du = (u-1)e^u + C = (\sqrt{2x}-1)e^{\sqrt{2x}} + C$).*

:::

#### 4. Integrales racionales $\int \frac{P(x)}{Q(x)}\,dx$

1. **Si $\text{grado}(P) \ge \text{grado}(Q)$:** divide primero $P(x) = C(x)Q(x) + R(x)$, con lo que:

   $$
   \frac{P(x)}{Q(x)} = C(x) + \frac{R(x)}{Q(x)}, \qquad \text{grado}(R) < \text{grado}(Q)
   $$

   *(Ejemplo Feb 2024 A: $\frac{x^3-1}{1+x^2} = x + \frac{-x-1}{1+x^2}$).*
2. **Factorizar $Q(x)$ y descomponer en fracciones simples:**
   * Factor lineal simple $(x - r)$: añade $\dfrac{A}{x - r}$ ($\to \ln|x-r|$).
   * Factor lineal múltiple $(x - r)^k$: añade $\dfrac{A_1}{x-r} + \dfrac{A_2}{(x-r)^2} + \dots + \dfrac{A_k}{(x-r)^k}$.
   * Factor cuadrático irreducible $(ax^2 + bx + c)$: añade $\dfrac{Mx + N}{ax^2 + bx + c}$ (se separa en parte proporcional a la derivada $\to \ln$, más constante $\to \arctan$ completando cuadrados).
     *(Ejemplo Feb 2022 A: $\frac{2}{x(x^2+2)} = \frac{1}{x} - \frac{x}{x^2+2} \implies \int \frac{2}{x(x^2+2)}\,dx = \ln|x| - \frac{1}{2}\ln(x^2+2) + C$).*

### 16.5 Nota breve sobre Integración Numérica (Regla del Trapecio)

:::note[Aclaración de Evaluación (Orientaciones UD 6)]
Según las *Orientaciones al estudio de la UD 6*, las fórmulas de integración numérica **no entran en evaluación**. Se incluye aquí la fórmula básica de la **Regla del Trapecio** únicamente como referencia de temario:

* **Trapecio simple en $[a,b]$:** $\int_a^b f(x)\,dx \approx \frac{b-a}{2}\big(f(a) + f(b)\big)$.
* **Trapecio compuesta** ($n$ subintervalos de paso $h = \frac{b-a}{n}$ y nodos $x_k = a + kh$):

  $$
  \int_a^b f(x)\,dx \approx \frac{h}{2}\left[f(x_0) + 2\sum_{k=1}^{n-1} f(x_k) + f(x_n)\right]
  $$

:::

***

## Capítulo 17: Introducción a la Integración en Dos Variables

### 17.1 Integración sobre un rectángulo $[a, b] \times [c, d]$ (Fubini)

Si $f(x, y)$ es continua sobre el rectángulo $R = [a, b] \times [c, d]$, podemos calcular la integral doble mediante **integración reiterada** en cualquier orden:

$$
\iint_R f(x, y)\,dx\,dy = \int_a^b \left(\int_c^d f(x, y)\,dy\right)dx = \int_c^d \left(\int_a^b f(x, y)\,dx\right)dy
$$

Al integrar respecto de $y$, la variable $x$ se trata como una **constante** (y viceversa).

### 17.2 Integración sobre conjuntos proyectables (Tipo I y Tipo II)

Para recintos no rectangulares $M \subset \mathbb{R}^2$, es **obligatorio dibujar el recinto** y describirlo en una de estas dos formas (o como unión finita de ellas):

| Tipo de recinto                           | Descripción matemática                                     | Integral reiterada                                                        |
| :---------------------------------------- | :--------------------------------------------------------- | :------------------------------------------------------------------------ |
| **Tipo I** *(proyectable sobre eje $X$)*  | $M = \{(x, y) : a \le x \le b,\ g_1(x) \le y \le g_2(x)\}$ | $\displaystyle\int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right)dx$ |
| **Tipo II** *(proyectable sobre eje $Y$)* | $M = \{(x, y) : c \le y \le d,\ h_1(y) \le x \le h_2(y)\}$ | $\displaystyle\int_c^d \left(\int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\right)dy$ |

* **Regla de oro:** La integral **exterior** siempre lleva **límites constantes**, y la integral **interior** puede llevar funciones de la variable exterior.
* **Área de un conjunto:** $\mathcal{A}(M) = \iint_M 1\,dx\,dy$.

#### Receta para triángulos dados por 3 vértices (ej. Septiembre 2026 — Ej. 4.ii)

Triángulo $T$ de vértices $(-1,0)$, $(0,-1)$ y $(1,0)$:

1. Dibujar los 3 puntos y unirlos. La base superior es el segmento horizontal $y = 0$ entre $x = -1$ y $x = 1$; el vértice inferior es $(0, -1)$.
2. Hallar las rectas de los lados inclinados:
   * Entre $(-1,0)$ y $(0,-1)$: $y = -x - 1 \iff x = -1 - y$.
   * Entre $(0,-1)$ y $(1,0)$: $y = x - 1 \iff x = 1 + y$.
3. Observando el dibujo:
   * En **Tipo II** sale en **una sola pieza**: $-1 \le y \le 0$ y $-1 - y \le x \le 1 + y$.
   * *(En Tipo I habría que partirlo en dos: $-1 \le x \le 0$ y $0 \le x \le 1$).*
4. Integrar: $\int_{-1}^0 \int_{-1-y}^{1+y} x^2 y\,dx\,dy = \int_{-1}^0 y\left[\frac{x^3}{3}\right]_{-1-y}^{1+y} dy = \frac{2}{3}\int_{-1}^0 y(1+y)^3\,dy = -\frac{1}{30}$.

#### Truco estrella: Cambio de orden de integración (Septiembre 2024 — Ej. 4.ii)

Si te dan $I = \int_0^1 \int_{\sqrt{y}}^1 \cos(x^3)\,dx\,dy$: la primitiva de $\cos(x^3)$ respecto a $x$ no es elemental.

* El recinto es Tipo II: $0 \le y \le 1,\ \sqrt{y} \le x \le 1$.

* Como $x \ge \sqrt{y} \iff y \le x^2$ (con $x,y \ge 0$), en **Tipo I** es:

  $$
  M = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le x^2\}
  $$

* Al cambiar el orden:

  $$
  I = \int_0^1 \int_0^{x^2} \cos(x^3)\,dy\,dx = \int_0^1 x^2 \cos(x^3)\,dx = \left[\frac{\sin(x^3)}{3}\right]_0^1 = \frac{\sin(1)}{3}
  $$

***

### 17.3 Teorema de Cambio de Variable en el Plano (Teorema 17.1)

Si $\Phi(u, v) = (x(u, v), y(u, v))$ transforma biyectivamente un recinto $M^*$ en $M$, entonces:

$$
\iint_M f(x, y)\,dx\,dy = \iint_{M^*} f(x(u, v), y(u, v))\, \left|\det \Phi'(u, v)\right|\,du\,dv
$$

donde $\det \Phi'(u,v) = \begin{vmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{vmatrix}$ es el **jacobiano** de la transformación (¡en valor absoluto!).

#### Caso 1: Coordenadas Polares (Sección 17.3.1 — ¡imprescindible!)

$$
x = r\cos\theta, \qquad y = r\sin\theta \qquad (r \ge 0,\ x^2 + y^2 = r^2)
$$

El jacobiano es:

$$
\det \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix} = r(\cos^2\theta + \sin^2\theta) = r \implies \boxed{dx\,dy = r\,dr\,d\theta}
$$

**Cómo fijar los límites de $\theta$ y $r$ según el cuadrante:**

* Círculo completo $x^2 + y^2 \le R^2$: $0 \le r \le R$, $0 \le \theta \le 2\pi$.
* 1.er cuadrante ($x \ge 0, y \ge 0$): $0 \le \theta \le \frac{\pi}{2}$.
* **2.º cuadrante ($x \le 0, y \ge 0$, Febrero 2026 Modelo A):** $\frac{\pi}{2} \le \theta \le \pi$.
* Semiplano superior ($y \ge 0$): $0 \le \theta \le \pi$; semiplano derecho ($x \ge 0$): $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$.
* **Polares desplazadas** (círculo de centro $(x_0, y_0)$ y radio $R$, como en Febrero 2023 Modelo A):

  $$
  x = x_0 + r\cos\theta,\quad y = y_0 + r\sin\theta \quad \text{con } 0 \le r \le R,\ 0 \le \theta \le 2\pi,\ \text{y } dx\,dy = r\,dr\,d\theta
  $$

#### Caso 2: Transformaciones afines entre triángulos (Sección 17.3.2)

Para transformar el triángulo unidad $T^* = \{(u, v) : u \ge 0,\ v \ge 0,\ u + v \le 1\}$ en un triángulo $T$ de vértices $P, Q, R \in \mathbb{R}^2$:

$$
\Phi(u, v) = P + u(Q - P) + v(R - P)
$$

Su jacobiano es constante: $|\det(Q - P \mid R - P)| = 2\,\text{\'Area}(T)$.
