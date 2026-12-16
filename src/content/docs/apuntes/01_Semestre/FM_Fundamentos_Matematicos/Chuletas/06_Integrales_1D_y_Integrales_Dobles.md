---
title: 06_Integrales_1D_y_Integrales_Dobles
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - fmi
  - chuleta
  - integracion
---

# ∫ Ficha 06: Integrales 1D e Integrales Dobles

***

## Tipo 6.1 — Derivación de integrales con límites variables y Taylor

### 🧭 Guía paso a paso (1er Teorema Fundamental del Cálculo, Teorema 16.1)

Si $F(x) = \displaystyle\int_{g(x)}^{h(x)} f(s)\,ds$ con $f$ continua y $g, h$ derivables:
$F'(x) = f(h(x))\,h'(x) - f(g(x))\,g'(x)$

* Si piden $p_2(x)$ en $x = a$:
  1. Evalúa $F(a) = \int_{g(a)}^{h(a)} f(s)\,ds$ (integrando directamente o usando propiedades: si $g(a)=h(a)$, vale $0$!).
  2. Calcula $F'(x)$ con la fórmula de arriba y evalúa $F'(a)$.
  3. Deriva $F'(x)$ para obtener $F''(x)$ y evalúa $F''(a)$.
  4. Sustituye en $p_2(x) = F(a) + F'(a)(x-a) + \frac{F''(a)}{2}(x-a)^2$.

***

### ✅ Ejercicios resueltos (Tipo 6.1)

#### Resuelto A — Integral logarítmica con límite $2x$ (Febrero 2023, Modelo A — Ej. 3)

> **Enunciado:** $f(x) = \int_1^{2x} \ln(s)\,ds$. Calcule $f(1)$ y el polinomio de Taylor de orden 2 en $x = 1$.

1. **$f(1)$ por partes** ($u = \ln s,\ dv = ds \implies du = \frac{ds}{s},\ v = s$):
   $f(1) = \int_1^2 \ln(s)\,ds = \big[s\ln s\big]_1^2 - \int_1^2 s\cdot\frac{1}{s}\,ds = (2\ln 2 - 0) - 1 = 2\ln 2 - 1$
2. **Derivadas:**
   * $f'(x) = \ln(2x) \cdot (2x)' - 0 = 2\ln(2x) \implies f'(1) = 2\ln 2$.
   * $f''(x) = 2\cdot \frac{2}{2x} = \frac{2}{x} \implies f''(1) = 2$.
3. **Polinomio de Taylor:**
   $p_2(x) = (2\ln 2 - 1) + 2\ln 2\,(x - 1) + (x - 1)^2$

#### Resuelto B — Ambos límites variables (Septiembre 2025, Modelo A — Ej. 3.i)

> **Enunciado:** $f(x) = \int_{-x}^{x^2} \left(\frac{s}{2} - 1\right)^2 ds$. Halle $p_2(x)$ en $x = 1$.

1. **$f(1)$:** $\int_{-1}^1 \left(\frac{s}{2}-1\right)^2 ds = \left[\frac{2}{3}\left(\frac{s}{2}-1\right)^3\right]_{-1}^1 = \frac{2}{3}\left(\left(-\frac{1}{2}\right)^3 - \left(-\frac{3}{2}\right)^3\right) = \frac{2}{3}\cdot\frac{26}{8} = \dfrac{13}{6}$.
2. **Derivadas por 1er TFC:**
   * $f'(x) = \left(\frac{x^2}{2}-1\right)^2 (2x) - \left(\frac{-x}{2}-1\right)^2 (-1) = 2x\left(\frac{x^2}{2}-1\right)^2 + \left(\frac{x}{2}+1\right)^2 \implies f'(1) = 2\left(\frac{1}{4}\right) + \frac{9}{4} = \dfrac{11}{4}$.
   * $f''(x) = 2\left(\frac{x^2}{2}-1\right)^2 + 4x^2\left(\frac{x^2}{2}-1\right) + \left(\frac{x}{2}+1\right) \implies f''(1) = \frac{1}{2} - 2 + \frac{3}{2} = 0$.
3. **Polinomio:** $p_2(x) = \dfrac{13}{6} + \dfrac{11}{4}(x - 1)$.

***

## Tipo 6.2 — Integrales 1D (inmediatas, partes, sustitución, racionales y valor absoluto)

### 🧭 Guía paso a paso

1. **¿Es inmediata o casi inmediata?** Busca $\frac{u'}{u}$ ($\ln|u|$), $u' u^n$, $u' e^u$, $\frac{u'}{1+u^2}$ ($\arctan u$).
2. **¿Es producto de tipos distintos?** Usa **partes**: $\int u\,dv = uv - \int v\,du$ (regla **ALPES**: Arcos, Logaritmos, Polinomios, Exponenciales, Sen/Cos).
3. **¿Hay raíz $\sqrt{ax+b}$ o expresión fea repetida?** **Sustitución** $t = \sqrt{ax+b}$ (o $t = g(x)$); en definidas, **actualiza los límites**.
4. **¿Es racional $\frac{P(x)}{Q(x)}$?**
   * Si $\deg P \ge \deg Q$: **divide** primero ($\frac{P}{Q} = C + \frac{R}{Q}$).
   * Factoriza $Q(x)$: reales simples $\frac{A}{x-r}$ ($\to \ln$), reales múltiples $\frac{A_1}{x-r} + \dots + \frac{A_k}{(x-r)^k}$, cuadrático irreducible $\frac{Mx+N}{ax^2+bx+c}$ ($\to \ln + \arctan$).
5. **¿Lleva valor absoluto $|g(x)|$?** Parte la integral en los puntos donde $g(x) = 0$.

***

### ✅ Ejercicios resueltos (Tipo 6.2)

#### Resuelto A — Racional con raíces complejas (Febrero 2022, Modelo A — Ej. 3.ii)

> **Enunciado:** Calcule $I = \int_1^3 \dfrac{2}{x^3 + 2x}\,dx$.

1. Factorizamos $x^3 + 2x = x(x^2 + 2)$ ($x^2+2$ irreducible):
   $\frac{2}{x(x^2+2)} = \frac{A}{x} + \frac{Bx+C}{x^2+2} \implies 2 = A(x^2+2) + x(Bx+C) \implies A=1,\ B=-1,\ C=0$
2. Integramos y aplicamos Barrow:
   $\int_1^3 \left(\frac{1}{x} - \frac{x}{x^2+2}\right)dx = \left[\ln x - \frac{1}{2}\ln(x^2+2)\right]_1^3 = \left(\ln 3 - \frac{1}{2}\ln 11\right) - \left(0 - \frac{1}{2}\ln 3\right) = \frac{3}{2}\ln 3 - \frac{1}{2}\ln 11$

#### Resuelto B — Racional con división previa (Febrero 2026, Modelo A — Ej. 3.ii)

> **Enunciado:** Calcule $\int_0^2 \dfrac{x^2 + 3x + 1}{x^2 + 1}\,dx$.

Dividimos: $\frac{x^2+3x+1}{x^2+1} = 1 + \frac{3x}{x^2+1}$:
$\int_0^2 \left(1 + \frac{3}{2}\cdot\frac{2x}{x^2+1}\right)dx = \left[x + \frac{3}{2}\ln(x^2+1)\right]_0^2 = 2 + \frac{3}{2}\ln 5$

#### Resuelto C — Sustitución con cambio de límites e indefinida (Feb 2026 B Ej. 3.ii + Feb 2025 A Ej. 4.i)

1. **$\int_0^1 \dfrac{x}{\sqrt{x+1}}\,dx$ (Feb 2026 B):**
   Cambio $t = \sqrt{x+1} \iff x = t^2 - 1,\ dx = 2t\,dt$. Límites: $x=0 \to t=1$, $x=1 \to t=\sqrt{2}$:
   $\int_1^{\sqrt{2}} \frac{t^2-1}{t}\,2t\,dt = 2\int_1^{\sqrt{2}} (t^2-1)\,dt = 2\left[\frac{t^3}{3} - t\right]_1^{\sqrt{2}} = 2\left(\frac{2\sqrt{2}}{3}-\sqrt{2} - \frac{1}{3} + 1\right) = \frac{4}{3} - \frac{2\sqrt{2}}{3}$
2. **$\int e^{\sqrt{2x}}\,dx$ (Feb 2025 A):**
   Cambio $u = \sqrt{2x} \iff x = \frac{u^2}{2},\ dx = u\,du$. Luego partes ($u$ pol., $dv=e^u du$):
   $\int u e^u\,du = u e^u - \int e^u\,du = (u - 1)e^u + C = (\sqrt{2x} - 1)e^{\sqrt{2x}} + C$

#### Resuelto D — Por partes doble (Febrero 2011, Modelo A — Ej. 8)

> **Enunciado:** Calcule $\int_0^{\pi/2} x^2 \cos x\,dx$.

* 1ª vez ($u=x^2,\ dv=\cos x\,dx$): $\big[x^2\sin x\big]_0^{\pi/2} - 2\int_0^{\pi/2} x\sin x\,dx = \frac{\pi^2}{4} - 2\int_0^{\pi/2} x\sin x\,dx$.
* 2ª vez ($u=x,\ dv=\sin x\,dx$): $\int_0^{\pi/2} x\sin x\,dx = \big[-x\cos x\big]_0^{\pi/2} + \int_0^{\pi/2} \cos x\,dx = 0 + 1 = 1$.
* Resultado: $\dfrac{\pi^2}{4} - 2 = \dfrac{\pi^2 - 8}{4}$.

#### Resuelto E — Integral con valor absoluto (Febrero 2025, Modelo B — Ej. 3.i.b)

> **Enunciado:** Calcule $\int_{-1}^1 x\left|x - \frac{1}{2}\right|\,dx$.

Partimos en $x = \frac{1}{2}$:
$\int_{-1}^{1/2} \left(\frac{1}{2}x - x^2\right)dx + \int_{1/2}^1 \left(x^2 - \frac{1}{2}x\right)dx = \left[\frac{x^2}{4}-\frac{x^3}{3}\right]_{-1}^{1/2} + \left[\frac{x^3}{3}-\frac{x^2}{4}\right]_{1/2}^1 = -\frac{9}{16} + \frac{5}{48} = -\frac{11}{24}$

***

## Tipo 6.3 — Integrales dobles sobre rectángulos (Fubini)

### 🧭 Guía paso a paso

Sobre $R = [a, b] \times [c, d]$, puedes integrar en cualquier orden: elige aquel donde la primera integral sea inmediata sin partes. Al integrar respecto de $y$, trata $x$ como constante (y viceversa).

***

### ✅ Ejercicios resueltos (Tipo 6.3)

#### Resuelto A — Elección óptima del orden en rectángulo (Febrero 2019, 2ª semana — Problema b.ii)

> **Enunciado:** Calcule $I = \iint_M x \sin(xy)\,dx\,dy$ con $M = \left[\frac{\pi}{2}, \pi\right] \times [1, 2]$.

Integramos primero respecto a **$y$** (porque $x\sin(xy)$ es inmediata en $y$, su primitiva es $-\cos(xy)$):
$I = \int_{\pi/2}^\pi \left(\int_1^2 x\sin(xy)\,dy\right)dx = \int_{\pi/2}^\pi \big[-\cos(xy)\big]_{y=1}^{y=2} dx = \int_{\pi/2}^\pi \big(\cos x - \cos(2x)\big)\,dx = \left[\sin x - \frac{\sin(2x)}{2}\right]_{\pi/2}^\pi = -1$

#### Resuelto B — Polinomio en rectángulo (Septiembre 2019 — Problema b.ii)

> **Enunciado:** Calcule $\iint_{[-1,0]\times[1,2]} (1+x^3y)^2 dx\,dy$.

$\int_1^2 \int_{-1}^0 (1 + 2x^3y + x^6y^2)\,dx\,dy = \int_1^2 \left[x + \frac{x^4}{2}y + \frac{x^7}{7}y^2\right]_{-1}^0 dy = \int_1^2 \left(1 - \frac{1}{2}y + \frac{1}{7}y^2\right)dy = \left[y - \frac{y^2}{4} + \frac{y^3}{21}\right]_1^2 = \frac{7}{12}$

***

## Tipo 6.4 — Triángulos y recintos Tipo I / Tipo II y cambio de orden

### 🧭 Guía paso a paso

1. **Dibuja siempre el recinto** (ubica vértices y halla las ecuaciones de las rectas entre ellos).
2. **Elige la descripción que salga en UNA sola pieza** (o la que permita integrar más fácil):
   * **Tipo I:** $M = \{(x,y) : a \le x \le b,\ g_1(x) \le y \le g_2(x)\} \implies \displaystyle\int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\right)dx$ *(líneas verticales de abajo $g_1$ a arriba $g_2$)*.
   * **Tipo II:** $M = \{(x,y) : c \le y \le d,\ h_1(y) \le x \le h_2(y)\} \implies \displaystyle\int_c^d \left(\int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\right)dy$ *(líneas horizontales de izq. $h_1$ a dcha. $h_2$)*.
3. **Cambio de orden:** Si la integral interior no tiene primitiva elemental (ej. $\cos(x^3)$, $e^{x^2}$), dibuja el recinto, pásalo del otro tipo (Tipo II $\leftrightarrow$ Tipo I) e integra al revés.

***

### ✅ Ejercicios resueltos (Tipo 6.4)

#### Resuelto A — Triángulo Tipo II directo (Septiembre 2026, Modelo A — Ej. 4.ii)

> **Enunciado:** $T$ triángulo de vértices $(-1,0)$, $(0,-1)$ y $(1,0)$. Dé una representación de Tipo II y calcule $\iint_T x^2 y\,dx\,dy$.

1. Rectas laterales: entre $(-1,0)$ y $(0,-1)$ es $x = -1 - y$; entre $(0,-1)$ y $(1,0)$ es $x = 1 + y$.
   **Tipo II:** $T = \{(x,y) : -1 \le y \le 0,\ -1-y \le x \le 1+y\}$.
2. Integración reiterada:
   $\int_{-1}^0 y \left(\int_{-1-y}^{1+y} x^2\,dx\right)dy = \int_{-1}^0 y \left[\frac{x^3}{3}\right]_{-1-y}^{1+y} dy = \frac{2}{3}\int_{-1}^0 y(1+y)^3 dy$
   Cambio $z = 1+y \implies y = z-1,\ dz = dy$ ($y=-1\to 0,\ y=0\to 1$):
   $\frac{2}{3}\int_0^1 (z^4 - z^3)\,dz = \frac{2}{3}\left(\frac{1}{5} - \frac{1}{4}\right) = -\frac{1}{30}$

#### Resuelto B — Recinto con valor absoluto $|x| < y < 1$ (Febrero 2022, Modelo A — Ej. 4.ii)

> **Enunciado:** $A = \{(x,y) : |x| < y < 1,\ -1 < x < 1\}$. Calcule $\iint_A (x+y)^2 dx\,dy$.

En **Tipo II**: $0 < y < 1,\ -y < x < y$:
$\int_0^1 \int_{-y}^y (x+y)^2 dx\,dy = \int_0^1 \left[\frac{(x+y)^3}{3}\right]_{-y}^y dy = \int_0^1 \frac{8y^3}{3}\,dy = \frac{8}{3}\left[\frac{y^4}{4}\right]_0^1 = \frac{2}{3}$

#### Resuelto C — Triángulo oblicuo en Tipo II (Febrero 2022, Modelo B — Ej. 4.ii)

> **Enunciado:** $T$ triángulo de vértices $A=(1,0),\ B=(2,1),\ C=(3,0)$. Exprese $T$ en Tipo II y calcule $\iint_T xy\,dx\,dy$.

1. Recta $AB$: $y = x - 1 \implies x = y + 1$; recta $BC$: $y = 3 - x \implies x = 3 - y$.
   **Tipo II:** $T = \{(x,y) : 0 \le y \le 1,\ y+1 \le x \le 3-y\}$.
2. Integración:
   $\int_0^1 y \left[\frac{x^2}{2}\right]_{y+1}^{3-y} dy = \frac{1}{2}\int_0^1 y\big((3-y)^2 - (y+1)^2\big)dy = \frac{1}{2}\int_0^1 y(8 - 8y)\,dy = \int_0^1 (4y - 4y^2)\,dy = 2 - \frac{4}{3} = \frac{2}{3}$

#### Resuelto D — Cambio de orden de integración obligatorio (Septiembre 2024, Modelo A — Ej. 4.ii)

> **Enunciado:** Dada $I = \int_0^1 \int_{\sqrt{y}}^1 \cos(x^3)\,dx\,dy$, represente en Tipo I y Tipo II y calcule $I$.

* **Tipo II (dada):** $0 \le y \le 1,\ \sqrt{y} \le x \le 1$ (entre la parábola $x = \sqrt{y} \iff y = x^2$ y la recta $x = 1$).
* **Tipo I:** $0 \le x \le 1,\ 0 \le y \le x^2$. Cambiamos el orden:
  $I = \int_0^1 \int_0^{x^2} \cos(x^3)\,dy\,dx = \int_0^1 x^2\cos(x^3)\,dx = \left[\frac{\sin(x^3)}{3}\right]_0^1 = \frac{\sin(1)}{3}$

***

## Tipo 6.5 — Coordenadas Polares y Cambio de Variable en el plano

### 🧭 Guía paso a paso (Teorema 17.1)

1. **Polares estándar:** $x = r\cos\theta$, $y = r\sin\theta$, $x^2+y^2 = r^2$, y **$\boxed{dx\,dy = r\,dr\,d\theta}$**.
   * **Ángulo $\theta$:** 1er cuad. $[0, \frac{\pi}{2}]$; 2º cuad. $[\frac{\pi}{2}, \pi]$; 3er cuad. $[\pi, \frac{3\pi}{2}]$; 4º cuad. $[\frac{3\pi}{2}, 2\pi]$; bisector $y=x$ es $\theta = \frac{\pi}{4}$.
2. **Círculo desplazado de centro $(x_0, y_0)$ y radio $R$:**
   $x = x_0 + r\cos\theta, \qquad y = y_0 + r\sin\theta, \qquad 0 \le r \le R,\quad 0 \le \theta \le 2\pi, \qquad dx\,dy = r\,dr\,d\theta$
3. **Transformación afín entre triángulos (Sec. 17.3.2):** Para pasar $T^* = \{u \ge 0, v \ge 0, u+v \le 1\}$ al triángulo de vértices $P, Q, R$: $\Phi(u,v) = P + u(Q-P) + v(R-P)$, con jacobiano constante $|\det(Q-P \mid R-P)| = 2\,\text{Área}(T)$.

***

### ✅ Ejercicios resueltos (Tipo 6.5)

#### Resuelto A — Segundo cuadrante en polares (Febrero 2026, Modelo A — Ej. 4.ii)

> **Enunciado:** Calcule $\iint_M \sqrt{x^2+y^2}\,dx\,dy$ con $M = \{(x,y) : x^2+y^2 \le 4,\ x \le 0,\ y \ge 0\}$.

* $M$ es el 2º cuadrante del círculo de radio $2$: $0 \le r \le 2$, $\ \frac{\pi}{2} \le \theta \le \pi$.
* Integrando: $\sqrt{x^2+y^2} = r$, y $dx\,dy = r\,dr\,d\theta$:
  $\int_{\pi/2}^\pi \int_0^2 r \cdot r\,dr\,d\theta = \left(\int_{\pi/2}^\pi d\theta\right)\left(\int_0^2 r^2\,dr\right) = \frac{\pi}{2} \cdot \left[\frac{r^3}{3}\right]_0^2 = \frac{\pi}{2}\cdot\frac{8}{3} = \frac{4\pi}{3}$

#### Resuelto B — Sector acotado por recta $y=x$ (Febrero 2018, 2ª semana — Problema a.ii)

> **Enunciado:** Calcule $I = \int_0^{\sqrt{2}} \int_y^{\sqrt{4-y^2}} \dfrac{1}{\sqrt{1+x^2+y^2}}\,dx\,dy$ *(el recinto $0 \le y \le x$, $x^2+y^2 \le 4$ tiene $y_{\max} = \sqrt{2}$ en $x=y=\sqrt{2}$)*.

* En polares, $y \le x$ ($x, y \ge 0$) equivale a $0 \le \theta \le \frac{\pi}{4}$ y $0 \le r \le 2$:
  $I = \int_0^{\pi/4} \int_0^2 \frac{r}{\sqrt{1+r^2}}\,dr\,d\theta = \frac{\pi}{4}\left[\sqrt{1+r^2}\right]_0^2 = \frac{\pi}{4}\big(\sqrt{5} - 1\big)$

#### Resuelto C — Círculo desplazado (Febrero 2023, Modelo A — Ej. 4.ii)

> **Enunciado:** Calcule $\iint_M (x^2+y^2)\,dx\,dy$ donde $M$ es el círculo de centro $(1, 0)$ y radio $1$.

* Polares desplazadas: $x = 1 + r\cos\theta$, $\ y = r\sin\theta$, $\ 0 \le r \le 1,\ 0 \le \theta \le 2\pi$, $\ dx\,dy = r\,dr\,d\theta$.
* Integrando: $x^2+y^2 = (1+r\cos\theta)^2 + r^2\sin^2\theta = 1 + 2r\cos\theta + r^2$.
  $I = \int_0^{2\pi} \int_0^1 (r + 2r^2\cos\theta + r^3)\,dr\,d\theta = 2\pi\left[\frac{r^2}{2} + \frac{r^4}{4}\right]_0^1 + \left(\int_0^1 2r^2 dr\right)\underbrace{\int_0^{2\pi}\cos\theta\,d\theta}_{0} = 2\pi\left(\frac{1}{2}+\frac{1}{4}\right) = \frac{3\pi}{2}$

***

## Tipo 6.6 — Sumas de Riemann y nota sobre Integración Numérica

### 🧭 Guía rápida (Sumas de Riemann, Sec. 16.1)

Para calcular un límite del tipo $\displaystyle\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n f\!\left(\frac{k}{n}\right)$:

* Identifica $\frac{1}{n} \leftrightarrow dx$ y $\frac{k}{n} \leftrightarrow x$ en $[0, 1]$:
  $\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n f\!\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx$
* **Ejemplo:** $\lim_{n\to\infty} \sum_{k=1}^n \frac{n}{n^2 + k^2} = \lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n \frac{1}{1+(k/n)^2} = \int_0^1 \frac{dx}{1+x^2} = [\arctan x]_0^1 = \frac{\pi}{4}$.

:::note[Integración Numérica (Orientaciones UD 6)]
Las fórmulas de integración numérica (como la Regla del Trapecio) **no entran en evaluación** según las Orientaciones oficiales de la UD 6. Por referencia rápida, la Regla del Trapecio compuesta con $n$ subintervalos de paso $h = \frac{b-a}{n}$ y $x_k = a + kh$ es:
$\int_a^b f(x)\,dx \approx \frac{h}{2}\left[f(x_0) + 2\sum_{k=1}^{n-1} f(x_k) + f(x_n)\right]$
:::
