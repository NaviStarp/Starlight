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

# Ficha 06: Integrales 1D e Integrales Dobles

***

## Tipo 6.1 — Derivación de integrales con límites variables y Taylor

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Dada `f(x) = int_{g(x)}^{h(x)} varphi(s) ds`, calcule `f'(a)` o su polinomio de Taylor de orden 2 en `x = a`".

### Receta paso a paso (1er Teorema Fundamental del Cálculo, Teorema 16.1)

Si $F(x) = \displaystyle\int_{g(x)}^{h(x)} \varphi(s)\,ds$ con $\varphi$ continua y $g, h$ derivables:
$\boxed{F'(x) = \varphi(h(x))\,h'(x) - \varphi(g(x))\,g'(x)}$
Para el polinomio de Taylor $p_2(x)$ en $x = a$:

1. Calcula $F(a) = \int_{g(a)}^{h(a)} \varphi(s)\,ds$ *(si $g(a) = h(a)$, vale $0$ directamente)*.
2. Calcula $F'(x)$ con la fórmula anterior y evalúa $F'(a)$.
3. Deriva $F'(x)$ para hallar $F''(x)$ y evalúa $F''(a)$.
4. Sustituye en $p_2(x) = F(a) + F'(a)(x - a) + \frac{F''(a)}{2}(x - a)^2$.

**Error típico a evitar:** olvidar multiplicar por $h'(x)$ o $g'(x)$ (la derivada del límite), o cambiar el signo del límite inferior.

***

### Ejercicios de examen resueltos (Tipo 6.1)

#### Resuelto A — Derivada en un punto con límite $x^3$ (Febrero 2024, Modelo B — Ej. 4.i)

> **Enunciado:** Dada $f(x) = \int_1^{x^3} \dfrac{3s}{1 + s^2}\,ds$, calcule $f'(2)$.

$f'(x) = \frac{3x^3}{1 + (x^3)^2}\cdot 3x^2 \implies f'(2) = \frac{3\cdot 8}{1 + 8^2}\cdot 12 = \frac{24}{65}\cdot 12 = \frac{288}{65}$

#### Resuelto B — Integral logarítmica y Taylor orden 2 (Febrero 2023, Modelo A — Ej. 3)

> **Enunciado:** $f(x) = \int_1^{2x} \ln(s)\,ds$. Calcule $f(1)$ y $p_2(x)$ en $x = 1$.

1. **$f(1)$ por partes** ($u = \ln s,\ dv = ds$): $f(1) = [s\ln s - s]_1^2 = (2\ln 2 - 2) - (0 - 1) = 2\ln 2 - 1$.
2. **Derivadas:** $f'(x) = \ln(2x)\cdot 2 = 2\ln(2x) \implies f'(1) = 2\ln 2$; $\quad f''(x) = \frac{2}{x} \implies f''(1) = 2$.
3. **Polinomio:** $p_2(x) = (2\ln 2 - 1) + 2\ln 2\,(x - 1) + (x - 1)^2$.

#### Resuelto C — Ambos límites variables (Septiembre 2025, Modelo A — Ej. 3.i)

> **Enunciado:** $f(x) = \int_{-x}^{x^2} \left(\frac{s}{2} - 1\right)^2 ds$. Halle $p_2(x)$ en $x = 1$.

1. **$f(1)$:** $\left[\frac{2}{3}\left(\frac{s}{2} - 1\right)^3\right]_{-1}^1 = \frac{2}{3}\left(\left(-\frac{1}{2}\right)^3 - \left(-\frac{3}{2}\right)^3\right) = \frac{2}{3}\cdot\frac{26}{8} = \dfrac{13}{6}$.
2. **Derivadas:**
   * $f'(x) = \left(\frac{x^2}{2} - 1\right)^2 (2x) - \left(\frac{-x}{2} - 1\right)^2 (-1) = 2x\left(\frac{x^2}{2} - 1\right)^2 + \left(\frac{x}{2} + 1\right)^2 \implies f'(1) = \frac{1}{2} + \frac{9}{4} = \dfrac{11}{4}$.
   * $f''(x) = 2\left(\frac{x^2}{2} - 1\right)^2 + 4x^2\left(\frac{x^2}{2} - 1\right) + \left(\frac{x}{2} + 1\right) \implies f''(1) = \frac{1}{2} - 2 + \frac{3}{2} = 0$.
3. **Polinomio:** $p_2(x) = \dfrac{13}{6} + \dfrac{11}{4}(x - 1)$.

***

## Tipo 6.2 — Integrales 1D (inmediatas, partes, sustitución, racionales y valor absoluto)

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule la integral indefinida / definida", "usando un cambio de variable adecuado".

### Receta paso a paso

1. **Inmediata / casi inmediata:** busca $\frac{u'}{u}$ ($\ln|u|$), $u' u^n$, $u' e^u$, $\frac{u'}{1+u^2}$ ($\arctan u$).
2. **Por partes:** $\int u\,dv = uv - \int v\,du$. Elige $u$ con la regla **ALPES** (Arcos, Logaritmos, Polinomios, Exponenciales, Sen/Cos).
3. **Sustitución ($t = g(x)$):** úsala con raíces $\sqrt{ax+b}$ o composiciones repetidas. **En definidas, actualiza siempre los límites** a $g(a)$ y $g(b)$.
4. **Racional $\frac{P(x)}{Q(x)}$:**
   * Si $\deg P \ge \deg Q$: **divide primero** ($\frac{P}{Q} = C + \frac{R}{Q}$).
   * Descompón en fracciones simples: real simple $\frac{A}{x-r}$ ($\to \ln$); real múltiple $\frac{A_1}{x-r} + \dots + \frac{A_k}{(x-r)^k}$; cuadrático irreducible $\frac{Mx+N}{ax^2+bx+c}$ ($\to \ln + \arctan$).
5. **Valor absoluto $|g(x)|$:** parte la integral donde $g(x) = 0$.

***

### Ejercicios de examen resueltos (Tipo 6.2)

#### Resuelto A — Racional con división, $\ln$ y $\arctan$ (Febrero 2024, Modelo A — Ej. 3.ii)

> **Enunciado:** Calcule $\int_0^1 \dfrac{x^3 - 1}{1 + x^2}\,dx$.

1. Dividimos $x^3 - 1$ entre $x^2 + 1$: cociente $x$, resto $-x - 1 \implies \dfrac{x^3 - 1}{1 + x^2} = x - \dfrac{x + 1}{1 + x^2}$.
2. Descomponemos en tres inmediatas:
   $\int_0^1 \left(x - \frac{1}{2}\cdot\frac{2x}{1 + x^2} - \frac{1}{1 + x^2}\right)dx = \left[\frac{x^2}{2} - \frac{1}{2}\ln(1 + x^2) - \arctan x\right]_0^1$
   $= \left(\frac{1}{2} - \frac{1}{2}\ln 2 - \frac{\pi}{4}\right) - (0 - 0 - 0) = \frac{1}{2} - \frac{1}{2}\ln 2 - \frac{\pi}{4}$

#### Resuelto B — Racional con factor cuadrático irreducible (Febrero 2022, Modelo A — Ej. 3.ii)

> **Enunciado:** Calcule $\int_1^3 \dfrac{2}{x^3 + 2x}\,dx$.

1. Factorizamos $x^3 + 2x = x(x^2 + 2)$: $\frac{2}{x(x^2+2)} = \frac{A}{x} + \frac{Bx+C}{x^2+2} \implies A = 1,\ B = -1,\ C = 0$.
2. Integramos y aplicamos Barrow:
   $\int_1^3 \left(\frac{1}{x} - \frac{x}{x^2+2}\right)dx = \left[\ln x - \frac{1}{2}\ln(x^2+2)\right]_1^3 = \left(\ln 3 - \frac{1}{2}\ln 11\right) - \left(0 - \frac{1}{2}\ln 3\right) = \frac{3}{2}\ln 3 - \frac{1}{2}\ln 11$

#### Resuelto C — Sustitución con cambio de límites e indefinida (Feb 2026 B Ej. 3.ii y Feb 2025 A Ej. 4.i)

1. **$\int_0^1 \dfrac{x}{\sqrt{x+1}}\,dx$ (Febrero 2026, Modelo B — Ej. 3.ii):**
   Cambio $t = \sqrt{x+1} \iff x = t^2 - 1,\ dx = 2t\,dt$. Límites: $x = 0 \to t = 1$, $x = 1 \to t = \sqrt{2}$:
   $\int_1^{\sqrt{2}} \frac{t^2 - 1}{t}\,2t\,dt = 2\left[\frac{t^3}{3} - t\right]_1^{\sqrt{2}} = 2\left(\frac{2\sqrt{2}}{3} - \sqrt{2} - \frac{1}{3} + 1\right) = \frac{4}{3} - \frac{2\sqrt{2}}{3}$
2. **$\int e^{\sqrt{2x}}\,dx$ (Febrero 2025, Modelo A — Ej. 4.i):**
   Cambio $u = \sqrt{2x} \iff x = \frac{u^2}{2},\ dx = u\,du$; luego partes ($u$, $dv = e^u du$):
   $\int u e^u\,du = (u - 1)e^u + C = (\sqrt{2x} - 1)e^{\sqrt{2x}} + C$

#### Resuelto D — Por partes doble (Febrero 2011, Modelo A — Ej. 8)

$\int_0^{\pi/2} x^2\cos x\,dx = \big[x^2\sin x\big]_0^{\pi/2} - 2\int_0^{\pi/2} x\sin x\,dx = \frac{\pi^2}{4} - 2\left(\big[-x\cos x\big]_0^{\pi/2} + \int_0^{\pi/2}\cos x\,dx\right) = \frac{\pi^2}{4} - 2$

#### Resuelto E — Valor absoluto (Febrero 2025, Modelo B — Ej. 3.i.b)

$\int_{-1}^1 x\left|x - \frac{1}{2}\right|dx = \int_{-1}^{1/2}\left(\frac{1}{2}x - x^2\right)dx + \int_{1/2}^1\left(x^2 - \frac{1}{2}x\right)dx = -\frac{9}{16} + \frac{5}{48} = -\frac{11}{24}$

***

## Tipo 6.3 — Integrales dobles sobre rectángulos (Fubini)

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Calcule `\int_a^b \int_c^d f(x, y) dx dy`" sobre un rectángulo $[a, b] \times [c, d]$.

### Receta paso a paso

Sobre un rectángulo puedes **invertir el orden** libremente. Elige como variable interior aquella cuya primitiva sea inmediata (sin partes ni funciones raras). Al integrar en $y$, trata $x$ como constante (y viceversa).

***

### Ejercicios de examen resueltos (Tipo 6.3)

#### Resuelto A — Invertir el orden sobre $[0, 1] \times [0, 1]$ (Febrero 2024, Modelo B — Ej. 4.ii)

> **Enunciado:** Calcule $\int_0^1 \int_0^1 y^x\,dx\,dy$.

En $x$, $y^x$ es exponencial con $\ln y$ en el denominador; invertimos para integrar primero en **$y$** (potencia simple):
$\int_0^1 \left(\int_0^1 y^x\,dy\right)dx = \int_0^1 \left[\frac{y^{x+1}}{x + 1}\right]_{y=0}^{y=1} dx = \int_0^1 \frac{1}{x + 1}\,dx = \big[\ln(x + 1)\big]_0^1 = \ln 2$

#### Resuelto B — Elección óptima del orden (Febrero 2019, 2ª sem — Problema b.ii)

> **Enunciado:** Calcule $\iint_{[\frac{\pi}{2}, \pi]\times[1, 2]} x\sin(xy)\,dx\,dy$.

Integramos primero en **$y$** (primitiva inmediata $-\cos(xy)$):
$\int_{\pi/2}^\pi \big[-\cos(xy)\big]_{y=1}^{y=2}\,dx = \int_{\pi/2}^\pi \big(\cos x - \cos(2x)\big)\,dx = \left[\sin x - \frac{\sin(2x)}{2}\right]_{\pi/2}^\pi = -1$

***

## Tipo 6.4 — Triángulos, recintos Tipo I / Tipo II y cambio de orden

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Dé una representación de tipo I / tipo II del recinto / triángulo `T`", "represente el recinto y calcule la integral doble".

### Receta paso a paso

1. **Dibuja el recinto** situando todos los vértices.
2. **Halla la ecuación de cada recta entre dos puntos $(x_1, y_1)$ y $(x_2, y_2)$:**
   $\boxed{y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}\,(x - x_1)}$
   **Comprobación obligatoria:** sustituye **ambos vértices** en la recta obtenida para asegurar que no hay ningún error de signo.
3. **Caso degenerado:** si los 3 vértices están **alineados** (ej. **Febrero 2026, Modelo B — Ej. 4.ii**: $(-1,0)$, $(0,0)$, $(1,0)$), el recinto es un segmento de área $0 \implies$ la integral vale **$0$**.
4. **Describe en Tipo I o Tipo II** (elige el que salga en **una sola pieza** o permita integrar fácil):
   * **Tipo I ($x$ entre constantes, líneas verticales):** $a \le x \le b,\ g_1(x) \le y \le g_2(x) \implies \displaystyle\int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right)dx$.
   * **Tipo II ($y$ entre constantes, líneas horizontales):** $c \le y \le d,\ h_1(y) \le x \le h_2(y) \implies \displaystyle\int_c^d \left(\int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\right)dy$.
5. **Cambio de orden obligatorio:** si la integral interior no tiene primitiva elemental (ej. $\cos(x^3)$ o $e^{x^2}$), dibuja el recinto, pásalo al otro tipo e integra al revés.

***

### Ejercicios de examen resueltos (Tipo 6.4)

#### Resuelto A — Triángulo Tipo II directo (Septiembre 2026, Modelo A — Ej. 4.ii)

> **Enunciado:** $T$ triángulo de vértices $(-1, 0)$, $(0, -1)$ y $(1, 0)$. Dé representación Tipo II y calcule $\iint_T x^2 y\,dx\,dy$.

1. Recta izq. entre $(-1,0)$ y $(0,-1)$: $y = -x - 1 \iff x = -1 - y$.
   Recta dcha. entre $(0,-1)$ y $(1,0)$: $y = x - 1 \iff x = 1 + y$.
   *(Check: en $(0,-1)$ ambas dan $x=0$; en $(-1,0)$ y $(1,0)$ dan $x=-1$ y $x=1$.)*
   **Tipo II:** $T = \{(x, y) : -1 \le y \le 0,\ -1 - y \le x \le 1 + y\}$.
2. Integración:
   $\int_{-1}^0 y\left[\frac{x^3}{3}\right]_{-1-y}^{1+y} dy = \frac{2}{3}\int_{-1}^0 y(1+y)^3\,dy \xrightarrow{z = 1+y} \frac{2}{3}\int_0^1 (z^4 - z^3)\,dz = \frac{2}{3}\left(\frac{1}{5} - \frac{1}{4}\right) = -\frac{1}{30}$

#### Resuelto B — Triángulo oblicuo en Tipo II (Febrero 2022, Modelo B — Ej. 4.ii)

> **Enunciado:** $T$ triángulo de vértices $(1,0)$, $(2,1)$ y $(3,0)$. Exprese $T$ en Tipo II y calcule $\iint_T xy\,dx\,dy$.

1. Rectas: $x = y + 1$ y $x = 3 - y$. **Tipo II:** $T = \{(x, y) : 0 \le y \le 1,\ y + 1 \le x \le 3 - y\}$.
2. Integración:
   $\int_0^1 y\left[\frac{x^2}{2}\right]_{y+1}^{3-y} dy = \frac{1}{2}\int_0^1 y\big((3-y)^2 - (y+1)^2\big)dy = \int_0^1 (4y - 4y^2)\,dy = 2 - \frac{4}{3} = \frac{2}{3}$

#### Resuelto C — Recinto Tipo I directo (Septiembre 2025, Modelo A — Ej. 4.ii)

> **Enunciado:** Calcule $\iint_M \dfrac{y}{1 + x^5}\,dx\,dy$ con $M = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le x^2\}$.

$\int_0^1 \frac{1}{1+x^5}\left[\frac{y^2}{2}\right]_0^{x^2} dx = \frac{1}{2}\int_0^1 \frac{x^4}{1 + x^5}\,dx = \frac{1}{10}\big[\ln(1 + x^5)\big]_0^1 = \frac{1}{10}\ln 2$

#### Resuelto D — Cambio de orden obligatorio (Septiembre 2024, Modelo A — Ej. 4.ii)

> **Enunciado:** Dada $I = \int_0^1 \int_{\sqrt{y}}^1 \cos(x^3)\,dx\,dy$, represente en Tipo I y II y calcule $I$.

* **Tipo II (dada):** $0 \le y \le 1,\ \sqrt{y} \le x \le 1$ (entre la parábola $y = x^2$ y la recta $x = 1$).
* **Tipo I:** $0 \le x \le 1,\ 0 \le y \le x^2$. Cambiamos el orden:
  $I = \int_0^1 \int_0^{x^2} \cos(x^3)\,dy\,dx = \int_0^1 x^2\cos(x^3)\,dx = \left[\frac{\sin(x^3)}{3}\right]_0^1 = \frac{\sin(1)}{3}$

***

## Tipo 6.5 — Coordenadas Polares y Cambio de Variable en el plano

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Dibuje el recinto y expréselo en coordenadas polares", "calcule la integral doble" sobre círculos, sectores, semicírculos o con $\sqrt{x^2+y^2}$ / $x^2+y^2$.

### Receta paso a paso (Teorema 17.1)

1. **Polares estándar:** $x = r\cos\theta$, $y = r\sin\theta$, $x^2 + y^2 = r^2$, y **$\boxed{dx\,dy = r\,dr\,d\theta}$**.
   * **Ángulo $\theta$:** 1er cuad. $[0, \frac{\pi}{2}]$; 2º cuad. $[\frac{\pi}{2}, \pi]$; 3er cuad. $[\pi, \frac{3\pi}{2}]$; 4º cuad. $[\frac{3\pi}{2}, 2\pi]$; bisectriz $y = x$ es $\theta = \frac{\pi}{4}$.
2. **Círculo desplazado de centro $(x_0, y_0)$ y radio $R$:**
   $x = x_0 + r\cos\theta, \qquad y = y_0 + r\sin\theta, \qquad 0 \le r \le R,\quad 0 \le \theta \le 2\pi, \qquad dx\,dy = r\,dr\,d\theta$
3. **Transformación afín entre triángulos:** para pasar $T^* = \{u \ge 0, v \ge 0, u+v \le 1\}$ al triángulo de vértices $P, Q, R$: $\Phi(u,v) = P + u(Q-P) + v(R-P)$, jacobiano constante $|\det(Q-P \mid R-P)|$.

**Error típico a evitar:** olvidar multiplicar por el **jacobiano $r$**. También vigila el orden de los diferenciales en enunciados: la **integral interior** corresponde siempre a la variable en función de la cual están los límites internos (ej. si el límite superior es $\sqrt{1 - x^2}$, se integra primero en $y$).

***

### Ejercicios de examen resueltos (Tipo 6.5)

#### Resuelto A — Segundo cuadrante en polares (Febrero 2026, Modelo A — Ej. 4.ii)

> **Enunciado:** Calcule $\iint_M \sqrt{x^2 + y^2}\,dx\,dy$ con $M = \{(x,y) : x^2+y^2 \le 4,\ x \le 0,\ y \ge 0\}$.

* 2º cuadrante del disco de radio $2$: $0 \le r \le 2$, $\frac{\pi}{2} \le \theta \le \pi$.
* $\sqrt{x^2+y^2} = r$, $dx\,dy = r\,dr\,d\theta$:
  $\int_{\pi/2}^\pi \int_0^2 r\cdot r\,dr\,d\theta = \frac{\pi}{2}\left[\frac{r^3}{3}\right]_0^2 = \frac{\pi}{2}\cdot\frac{8}{3} = \frac{4\pi}{3}$

#### Resuelto B — Primer cuadrante en polares (Febrero 2025, Modelo B — Ej. 4.ii)

> **Enunciado:** Calcule $\int_0^1 \int_0^{\sqrt{1-x^2}} \dfrac{x}{\sqrt{x^2 + y^2}}\,dy\,dx$. *(En el examen impreso figuraba `dxdy` por errata.)*

* 1er cuadrante del disco unidad: $0 \le r \le 1$, $0 \le \theta \le \frac{\pi}{2}$.
* Integrando: $\dfrac{r\cos\theta}{r} = \cos\theta$; multiplicando por el jacobiano $r$:
  $\int_0^{\pi/2} \int_0^1 \cos\theta\cdot r\,dr\,d\theta = \left(\int_0^{\pi/2}\cos\theta\,d\theta\right)\left(\int_0^1 r\,dr\right) = \big[\sin\theta\big]_0^{\pi/2}\left[\frac{r^2}{2}\right]_0^1 = 1\cdot\frac{1}{2} = \frac{1}{2}$

#### Resuelto C — Círculo desplazado (Febrero 2023, Modelo A — Ej. 4.ii)

> **Enunciado:** Calcule $\iint_M (x^2 + y^2)\,dx\,dy$ donde $M$ es el círculo de centro $(1, 0)$ y radio $1$.

* $x = 1 + r\cos\theta$, $y = r\sin\theta$, $0 \le r \le 1$, $0 \le \theta \le 2\pi$, $dx\,dy = r\,dr\,d\theta$.
* $x^2 + y^2 = 1 + 2r\cos\theta + r^2$:
  $\int_0^{2\pi} \int_0^1 (r + 2r^2\cos\theta + r^3)\,dr\,d\theta = 2\pi\left[\frac{r^2}{2} + \frac{r^4}{4}\right]_0^1 + 0 = 2\pi\cdot\frac{3}{4} = \frac{3\pi}{2}$

#### Resuelto D — Transformación afín entre triángulos

> **Enunciado:** Calcule $\iint_T (x - 1)\,dx\,dy$ donde $T$ es el triángulo de vértices $P=(1,0)$, $Q=(3,0)$, $R=(1,2)$.

* $Q - P = (2, 0)$, $R - P = (0, 2) \implies \Phi(u,v) = (1 + 2u,\ 2v)$ con jacobiano $|J| = \left|\det\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}\right| = \mathbf{4}$.
* Sobre el triángulo estándar $T^* = \{0 \le u \le 1,\ 0 \le v \le 1 - u\}$:
  $\int_0^1 \int_0^{1-u} (2u)\cdot 4\,dv\,du = 8\int_0^1 u(1-u)\,du = 8\left(\frac{1}{2} - \frac{1}{3}\right) = \mathbf{\frac{4}{3}}$

***

## Tipo 6.6 — Sumas de Riemann e Integración Numérica

*Frecuencia en examen: Ocasional*

* **Sumas de Riemann:** $\displaystyle\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n f\!\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx$.
  * *Ejemplo:* $\lim_{n\to\infty}\sum_{k=1}^n \frac{n}{n^2+k^2} = \int_0^1 \frac{dx}{1+x^2} = [\arctan x]_0^1 = \frac{\pi}{4}$.

:::note[Integración numérica (Orientaciones UD 6 vs. `Matematicas.pdf`)]
Las *Orientaciones oficiales de la UD 6* excluyen la integración numérica y **no entra en examen presencial sin calculadora**; no obstante, `Matematicas.pdf` (p. 19) aún menciona la Regla del Trapecio 1D/2D *(consulta `UD 6 §16.5` por si apareciera en alguna PEC)*.
:::
