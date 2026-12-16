---
title: 04_Calculo_1D_Limites_Derivadas_Taylor_y_Numerico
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
  - calculo
---

# 📈 Ficha 04: Cálculo 1D — Límites, Derivadas, Taylor y Numérico

***

## Tipo 4.1 — Supremo, ínfimo, sucesiones e Inducción

### 🧭 Guía paso a paso

1. **Supremo, ínfimo, máximo y mínimo de $A \subset \mathbb{R}$:**
   * Resuelve las inecuaciones para expresar $A$ como unión de intervalos.
   * $\inf A =$ mayor cota inferior (extremo izquierdo); $\sup A =$ menor cota superior (extremo derecho).
   * $\min A$ (resp. $\max A$) existe **solo si** $\inf A \in A$ (resp. $\sup A \in A$).
2. **Sucesiones con indeterminación $1^\infty$:**
   $\lim_{n\to\infty} a_n^{b_n} = \exp\!\left(\lim_{n\to\infty} b_n(a_n - 1)\right) \qquad (\text{si } a_n \to 1,\ b_n \to \pm\infty)$
3. **Inducción matemática** (probar $P(n)\ \forall n \ge n_0$):
   * **Paso 1 (Base):** Verificar $P(n_0)$.
   * **Paso 2 (Hipótesis):** Suponer cierto $P(k)$.
   * **Paso 3 (Paso inductivo):** Demostrar $P(k+1)$ sustituyendo la hipótesis de inducción.

***

### ✅ Ejercicios resueltos (Tipo 4.1)

#### Resuelto A — Ínfimo y supremo (PED 2010)

> **Enunciado:** Halle el ínfimo y supremo de $A = \{x \in \mathbb{R} : 1 < x^2 \le 2\}$.

* $1 < x^2 \le 2 \iff 1 < |x| \le \sqrt{2} \iff x \in [-\sqrt{2}, -1) \cup (1, \sqrt{2}]$.
* Por tanto, $\inf A = -\sqrt{2} = \min A$ (pertenece a $A$) y $\sup A = \sqrt{2} = \max A$ (pertenece a $A$).

#### Resuelto B — Límite de sucesión $1^\infty$ (Febrero 2019, 2ª semana — Ej. 5)

> **Enunciado:** Calcule $L = \lim_{n\to\infty} \left(\dfrac{1+2n}{2n-1}\right)^{\frac{n-2}{3}}$.

* Es indeterminación $1^\infty$ porque $\frac{1+2n}{2n-1} \to 1$ y $\frac{n-2}{3} \to \infty$. Aplicamos la fórmula del número $e$:
  $\lim_{n\to\infty} \frac{n-2}{3}\left(\frac{1+2n}{2n-1} - 1\right) = \lim_{n\to\infty} \frac{n-2}{3}\cdot\frac{2}{2n-1} = \lim_{n\to\infty} \frac{2n - 4}{6n - 3} = \frac{2}{6} = \frac{1}{3} \implies L = e^{1/3}$

#### Resuelto C — Demostración por inducción (modelo examen)

> **Enunciado:** Pruebe por inducción que $\sum_{i=1}^n i^2 = \dfrac{n(n+1)(2n+1)}{6}$ para todo $n \ge 1$.

1. **Base ($n=1$):** $1^2 = 1 = \frac{1\cdot 2\cdot 3}{6}$. Cierto.
2. **Hipótesis:** Suponemos cierto para $n=k$: $\sum_{i=1}^k i^2 = \frac{k(k+1)(2k+1)}{6}$.
3. **Paso inductivo ($n=k+1$):**
   $\sum_{i=1}^{k+1} i^2 = \frac{k(k+1)(2k+1)}{6} + (k+1)^2 = \frac{k+1}{6}\big[k(2k+1) + 6(k+1)\big] = \frac{k+1}{6}(2k^2 + 7k + 6) = \frac{(k+1)(k+2)(2k+3)}{6}$
   Que es exactamente la fórmula para $n = k+1$. Queda demostrado.

***

## Tipo 4.2 — Límites de funciones (L'Hôpital), Continuidad y Asíntotas

### 🧭 Guía paso a paso

1. **Regla de L'Hôpital:** Solo válida directamente en $\frac{0}{0}$ o $\frac{\infty}{\infty}$. Deriva numerador y denominador **por separado**.
   * Si es $0\cdot\infty$: pasa uno al denominador ($\frac{f}{1/g}$).
   * Si es $1^\infty, 0^0, \infty^0$: toma logaritmo $L = \exp\!\big(\lim g\ln f\big)$ (o $\exp(\lim g(f-1))$ si es $1^\infty$).
2. **Continuidad en $x = a$:** Comprueba $\lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = f(a)$.
   * Si $\lim = L \neq f(a)$: discontinuidad **evitable**.
   * Si límites laterales finitos distintos: **salto finito**.
   * Si alguno es $\pm\infty$ o no existe: **salto infinito / esencial**.
3. **Asíntotas:** Vertical ($x=a$ si límite lateral $\pm\infty$); Horizontal ($y=L$ si $\lim_{x\to\pm\infty} f(x) = L$); Oblicua ($y=mx+n$ si $m=\lim_{x\to\pm\infty}\frac{f(x)}{x} \neq 0$ finito y $n=\lim_{x\to\pm\infty}(f(x)-mx)$ finito).

***

### ✅ Ejercicios resueltos (Tipo 4.2)

#### Resuelto A — L'Hôpital doble en $\frac{\infty}{\infty}$ y en $0\cdot(-\infty)$ (Feb 2022 B Ej. 3.i y Feb 2018 2ª sem)

1. **$\lim_{x\to\infty} \dfrac{x^2}{e^x \ln x}$ (Feb 2022 B — Ej. 3.i):**
   Es $\frac{\infty}{\infty}$. Aplicando L'Hôpital:
   $\lim_{x\to\infty} \frac{2x}{e^x\ln x + e^x\frac{1}{x}} = \lim_{x\to\infty} \frac{2x^2}{e^x(x\ln x + 1)} \xrightarrow{\text{L'Hôpital}} \lim_{x\to\infty} \frac{4x}{e^x(x\ln x + \ln x + 2)} \xrightarrow{\text{L'Hôpital}} 0$
   *(En el denominador la exponencial $e^x$ domina cualquier potencia).*
2. **$\lim_{x\to 0} x^2 \ln(x^2)$ (Feb 2018 2ª sem):**
   Es $0\cdot(-\infty)$. Pasamos $x^2$ al denominador:
   $\lim_{x\to 0} \frac{\ln(x^2)}{x^{-2}} \xrightarrow{\text{L'Hôpital } \frac{\infty}{\infty}} \lim_{x\to 0} \frac{2x / x^2}{-2x^{-3}} = \lim_{x\to 0} \frac{2/x}{-2/x^3} = \lim_{x\to 0} (-x^2) = 0$

#### Resuelto B — Límite en el exponente (Febrero 2011, Modelo A — Ej. 6)

> **Enunciado:** Calcule $\lim_{x\to 0} \exp\!\left(\dfrac{1 + x - e^x}{x^2}\right)$.

Calculamos el límite del exponente ($\frac{0}{0}$):
$\lim_{x\to 0} \frac{1 + x - e^x}{x^2} \xrightarrow{\text{L'Hôpital}} \lim_{x\to 0} \frac{1 - e^x}{2x} \xrightarrow{\text{L'Hôpital}} \lim_{x\to 0} \frac{-e^x}{2} = -\frac{1}{2}$
Por continuidad de la exponencial, el límite es $e^{-1/2} = \dfrac{1}{\sqrt{e}}$.

***

## Tipo 4.3 — Teoremas de Bolzano y Weierstrass

### 🧭 Guía paso a paso

1. **Teorema de Bolzano (raíces de $f(x) = 0$):**
   * Comprueba **continuidad** de $f$ en $[a,b]$ y cambio de signo $f(a)\cdot f(b) < 0 \implies \exists c \in (a,b) : f(c) = 0$.
   * Para contar el **número exacto de raíces**: estudia el signo de $f'(x)$ (extremos locales / monotonía entre raíces de $f'$, Teorema de Rolle). Entre dos raíces de $f$ siempre hay al menos una de $f'$.
2. **Teorema de Weierstrass (Teorema 9.6 — extremos globales):**
   * Comprueba que $f$ es **continua** en un intervalo cerrado y acotado $[a, b]$ (compacto) $\implies$ **existen** máximo y mínimo absolutos en $[a, b]$.

***

### ✅ Ejercicios resueltos (Tipo 4.3)

#### Resuelto A — Número de raíces reales (Febrero 2011, Modelo A — Ej. 7)

> **Enunciado:** Determine el número de raíces reales de $f(x) = x^3 - x + 1 = 0$.

1. $f$ es continua en $\mathbb{R}$, $\lim_{x\to-\infty} f(x) = -\infty$ y $\lim_{x\to+\infty} f(x) = +\infty$ (por ejemplo $f(-2)=-5 < 0$ y $f(0)=1 > 0$), luego por Bolzano tiene **al menos una raíz** real en $(-2, 0)$.
2. Derivamos: $f'(x) = 3x^2 - 1 = 0 \implies x = \pm \frac{1}{\sqrt{3}}$.
   Evaluamos $f$ en los dos extremos relativos:
   * $f(-1/\sqrt{3}) = -\frac{1}{3\sqrt{3}} + \frac{1}{\sqrt{3}} + 1 = 1 + \frac{2}{3\sqrt{3}} > 0$ (máximo local).
   * $f(1/\sqrt{3}) = \frac{1}{3\sqrt{3}} - \frac{1}{\sqrt{3}} + 1 = 1 - \frac{2}{3\sqrt{3}} > 0$ (mínimo local, ya que $\frac{2}{3\sqrt{3}} < 1$).
3. Como en $[-\frac{1}{\sqrt{3}}, +\infty)$ el mínimo es $> 0$, $f$ no vuelve a cortar el eje $X$. Por tanto, tiene **exactamente $1$ raíz real**.

#### Resuelto B — Weierstrass + mínimos absolutos (Febrero 2025, Modelo A — Ej. 3.i)

> **Enunciado:** Dada $f(x) = \cos(2x) - 2\sin(x)$ en $[-\pi, \pi]$, pruebe que existen mínimos absolutos y calcúlelos.

1. **Existencia:** $f$ es continua por ser suma de funciones continuas sobre el intervalo compacto $[-\pi, \pi]$; por el **Teorema de Weierstrass (Teorema 9.6)**, alcanza máximo y mínimo absolutos.
2. **Puntos críticos ($f'(x) = 0$):**
   $f'(x) = -2\sin(2x) - 2\cos(x) = -2\big(2\sin x \cos x + \cos x\big) = -2\cos(x)\big(2\sin x + 1\big) = 0$
   * $\cos x = 0 \implies x = -\frac{\pi}{2},\ \frac{\pi}{2}$.
   * $\sin x = -\frac{1}{2} \implies x = -\frac{\pi}{6},\ -\frac{5\pi}{6}$.
3. **Evaluamos $f$ en todos los candidatos** (críticos interiores + extremos $-\pi, \pi$):
   * $f(-\pi) = 1$, $\quad f(\pi) = 1$
   * $f(-\pi/2) = \cos(-\pi) - 2\sin(-\pi/2) = -1 + 2 = 1$
   * $f(\pi/2) = \cos(\pi) - 2\sin(\pi/2) = -1 - 2 = \mathbf{-3}$
   * $f(-\pi/6) = \cos(-\pi/3) - 2\sin(-\pi/6) = \frac{1}{2} + 1 = \frac{3}{2}$
   * $f(-5\pi/6) = \cos(-5\pi/3) - 2\sin(-5\pi/6) = \frac{1}{2} + 1 = \frac{3}{2}$
     **Conclusión:** El mínimo absoluto es $-3$ y se alcanza en $x = \dfrac{\pi}{2}$.

***

## Tipo 4.4 — Función inversa, dominio y derivada

### 🧭 Guía paso a paso

1. **Existencia de inversa:** $f$ tiene inversa en un intervalo si es inyectiva (basta probar que es **estrictamente monótona**: $f'(x) > 0$ o $f'(x) < 0$ en todo el intervalo).
2. **Dominio de $f^{-1}$:** $\text{Dom}(f^{-1}) = \text{Im}(f)$.
3. **Cálculo explícito de $f^{-1}$:** Plantea $y = f(x)$, despeja $x$ en función de $y$ (y si piden $f^{-1}(x)$, intercambia $x \leftrightarrow y$).
4. **Derivada $(f^{-1})'(y_0)$:** Puedes usar cualquiera de las dos vías:
   * **Vía directa:** Derivar la expresión explícita obtenida de $f^{-1}(y)$ y evaluar en $y_0$.
   * **Por fórmula:** $(f^{-1})'(y_0) = \dfrac{1}{f'(x_0)}$ donde $f(x_0) = y_0$ (válida si $f'(x_0) \neq 0$).

***

### ✅ Ejercicios resueltos (Tipo 4.4)

#### Resuelto A — Inversa racional y su derivada (Septiembre 2026, Modelo A — Ej. 3.i)

> **Enunciado:** $f(x) = \dfrac{2x-1}{x+3}$. Determine $f^{-1}(y)$ y $(f^{-1})'(1)$.

1. Despejamos $x$ de $y = \frac{2x-1}{x+3}$:
   $y(x + 3) = 2x - 1 \iff x(y - 2) = -3y - 1 \iff x = \frac{-3y - 1}{y - 2} = \frac{3y + 1}{2 - y}$
   Luego $f^{-1}(y) = \dfrac{-1 - 3y}{y - 2}$ (definida para $y \neq 2$).
2. Derivamos respecto a $y$ y evaluamos en $y = 1$:
   $(f^{-1})'(y) = \frac{-3(y - 2) - 1(-1 - 3y)}{(y - 2)^2} = \frac{7}{(y - 2)^2} \implies (f^{-1})'(1) = \frac{7}{(1-2)^2} = 7$

#### Resuelto B — Inversa con raíz cuadrada, dominio y diferenciabilidad (Febrero 2026, Modelo B — Ej. 3.i)

> **Enunciado:** $f(x) = \sqrt{x-2} + 1$ ($x \ge 2$). Halle $f^{-1}(x)$, su dominio, y estudie diferenciabilidad de $f^{-1}$ en $x=3$.

1. Como $x \ge 2 \implies \sqrt{x-2} \ge 0 \implies f(x) \ge 1$. Luego $\text{Dom}(f^{-1}) = \text{Im}(f) = [1, +\infty)$.
2. $y = \sqrt{x-2} + 1 \iff y - 1 = \sqrt{x-2} \iff x = (y-1)^2 + 2$.
   Intercambiando variables: $f^{-1}(x) = (x - 1)^2 + 2$ para $x \in [1, +\infty)$.
3. En $x = 3 \in (1, +\infty)$ es un polinomio, luego es diferenciable y $(f^{-1})'(3) = \left.2(x-1)\right|_{x=3} = 4$.

#### Resuelto C — Inversa logarítmica justificando inyectividad (PEC 2024-25 — Ej. 3.ii)

> **Enunciado:** $g(x) = \ln(1+x) - \ln(1-x)$ en $(-1, 1)$. Estudie si existe $g^{-1}$ y calcúlela.

1. $g'(x) = \frac{1}{1+x} - \frac{-1}{1-x} = \frac{2}{1-x^2} > 0\ \forall x \in (-1, 1)$. Al ser estrictamente creciente es inyectiva, luego **existe $g^{-1}$**.
2. $y = \ln\left(\frac{1+x}{1-x}\right) \iff e^y = \frac{1+x}{1-x} \iff (1-x)e^y = 1+x \iff x(1+e^y) = e^y - 1 \implies g^{-1}(x) = \dfrac{e^x - 1}{e^x + 1}$ ($\forall x \in \mathbb{R}$).

***

## Tipo 4.5 — Diferenciabilidad, monotonía, extremos y convexidad 1D

### 🧭 Guía paso a paso

1. **Diferenciabilidad en funciones con valor absoluto / a trozos (Prop. 10.5):** Deshaz el valor absoluto por ramas. En los puntos de cambio de rama $x_0$: comprueba continuidad y compara $f'(x_0^-)$ con $f'(x_0^+)$. Solo es derivable si coinciden finitas.
2. **Monotonía y extremos en $[a, b]$:**
   * Resuelve $f'(x) = 0$ (y añade puntos de no derivabilidad + extremos $a, b$).
   * Estudia el signo de $f'$ en cada subintervalo: $>0$ creciente, $<0$ decreciente.
   * Si $f'(c) = 0$: $f''(c) > 0 \implies$ mínimo local; $f''(c) < 0 \implies$ máximo local.
   * **Si $f''(c) = 0$ (Teorema 10.12):** calcula derivadas sucesivas hasta la primera $f^{(n)}(c) \neq 0$: si $n$ es **impar** $\implies$ punto de inflexión (silla, no extremo); si $n$ es **par** $\implies$ extremo ($>0$ mínimo, $<0$ máximo).
   * **Globales:** compara los valores de $f$ en **todos** los candidatos (críticos + extremos $a, b$).
3. **Concavidad / Convexidad:** $f''(x) \ge 0 \implies$ **convexa** ($\cup$); $f''(x) \le 0 \implies$ **cóncava** ($\cap$). Donde cambia de signo (si $f$ es continua) hay **punto de inflexión**.

***

### ✅ Ejercicios resueltos (Tipo 4.5)

#### Resuelto A — Diferenciabilidad con valor absoluto (Febrero 2025, Modelo B — Ej. 3.i.a)

> **Enunciado:** Estudie la diferenciabilidad de $f(x) = x\left|x - \frac{1}{2}\right|$ en $\mathbb{R}$ y calcule $f'(x)$.

1. Deshacemos el valor absoluto en $x = \frac{1}{2}$:
   $f(x) = \begin{cases} x^2 - \frac{1}{2}x & \text{si } x \ge \frac{1}{2}, \\ -x^2 + \frac{1}{2}x & \text{si } x < \frac{1}{2}. \end{cases}$
2. Para $x \neq \frac{1}{2}$ es derivable (polinomios): $f'(x) = 2x - \frac{1}{2}$ si $x > \frac{1}{2}$, y $f'(x) = -2x + \frac{1}{2}$ si $x < \frac{1}{2}$.
3. En $x = \frac{1}{2}$: es continua ($f(\frac{1}{2}) = 0$), pero las derivadas laterales no coinciden:
   $f'\!\left(\frac{1}{2}^+\right) = 2\cdot\frac{1}{2} - \frac{1}{2} = \frac{1}{2}, \qquad f'\!\left(\frac{1}{2}^-\right) = -2\cdot\frac{1}{2} + \frac{1}{2} = -\frac{1}{2}$
   Luego **$f$ no es derivable en $x = \frac{1}{2}$** (sí en $\mathbb{R}\setminus\{\frac{1}{2}\}$).

#### Resuelto B — Extremos locales y globales en intervalo cerrado (Febrero 2026, Modelo A — Ej. 3.i)

> **Enunciado:** Calcule los extremos locales y globales de $f(x) = x + \frac{1}{x}$ en $\left[\frac{1}{2}, 10\right]$.

1. $f'(x) = 1 - \frac{1}{x^2} = 0 \implies x = \pm 1$. En $\left[\frac{1}{2}, 10\right]$ solo está $x = 1$.
2. Signo de $f'$: negativa en $[\frac{1}{2}, 1)$ (decrece) y positiva en $(1, 10]$ (crece).
3. Evaluamos candidatos: $f(\frac{1}{2}) = 2.5$, $\ f(1) = 2$, $\ f(10) = 10.1$.
   * **Mínimo local y global:** $x = 1$ ($f(1) = 2$).
   * **Máximos locales (en los bordes):** $x = \frac{1}{2}$ y $x = 10$; **máximo global:** $x = 10$ ($f(10) = 10.1$).

#### Resuelto C — Estudio partiendo de $f'(x)$ (PEC 2021-22 — Ej. 3.ii)

> **Enunciado:** Dada $f'(x) = \dfrac{x+1}{\sqrt{1+x^2}}$, halle crecimiento, extremos, convexidad e inflexión.

1. **Crecimiento y extremos:** El denominador siempre es $>0$, luego $f'(x) = 0 \iff x = -1$.
   * $f'(x) < 0$ en $(-\infty, -1)$ (decreciente) y $f'(x) > 0$ en $(-1, +\infty)$ (creciente) $\implies x = -1$ es **mínimo local y global**.
2. **Convexidad e inflexión:**
   $f''(x) = \frac{1\cdot\sqrt{1+x^2} - (x+1)\frac{x}{\sqrt{1+x^2}}}{1+x^2} = \frac{1 - x}{(1+x^2)^{3/2}}$
   * $f''(x) = 0 \iff x = 1$. Como $(1+x^2)^{3/2} > 0$: $f''(x) > 0$ en $(-\infty, 1)$ (**convexa**) y $f''(x) < 0$ en $(1, +\infty)$ (**cóncava**).
   * Luego $x = 1$ es el **punto de inflexión**.

#### Resuelto D — Caso con $f''(c) = 0$ y Teorema 10.12 (PEC 2023-24 — Ej. 3)

> **Enunciado:** $f(x) = \cos^3(x^2)$ en $[0, \pi]$. Halle $f'(x)$, $f''(x)$ y extremos locales y globales.

* $f'(x) = -6x\cos^2(x^2)\sin(x^2) = 0 \implies x_0=0$ y $x_k = \sqrt{\frac{k\pi}{2}}$ dentro de $[0,\pi]$ ($k=1,\dots,6$).
* Para $k$ impar ($x_1 = \sqrt{\pi/2},\ x_3 = \sqrt{3\pi/2},\ x_5 = \sqrt{5\pi/2}$): $\cos(x_k^2) = 0 \implies f''(x_k) = 0$, pero $f'''(x_k) \neq 0$ (orden impar) $\implies$ por el **Teorema 10.12**, son puntos de inflexión (silla), **no extremos**.
* Para $k$ par: $x_2=\sqrt{\pi},\ x_6=\sqrt{3\pi}$ dan $f''>0$ y $f=-1$ (**mínimos locales y globales**); $x_4=\sqrt{2\pi}$ da $f''<0$ y $f=1$ (**máximo local y global** junto con $x_0=0$, ya que $f(\pi)=\cos^3(\pi^2)\approx -0.736$).

***

## Tipo 4.6 — Polinomio de Taylor 1D y Cota de Error (Lagrange)

### 🧭 Guía paso a paso

1. **Fórmula:** $p_n(x) = \sum_{k=0}^n \dfrac{f^{(k)}(a)}{k!}(x - a)^k$.
2. **Reescribir un polinomio en potencias de $(x - a)$:** Un polinomio $p$ de grado $n$ coincide exactamente con su Taylor de orden $n$ en $a$: $a_k = \frac{p^{(k)}(a)}{k!}$.
3. **Acotar el error en un intervalo $[c, d]$ (Resto de Lagrange):**
   $|f(x) - p_n(x)| = |R_n(x)| = \frac{|f^{(n+1)}(\xi)|}{(n+1)!}|x - a|^{n+1} \le \frac{\max_{t \in [c, d]} |f^{(n+1)}(t)|}{(n+1)!} \cdot \left(\max_{x \in [c, d]} |x - a|\right)^{n+1}$

***

### ✅ Ejercicios resueltos (Tipo 4.6)

#### Resuelto A — Reescribir polinomio en potencias de $(x-2)$ (PEC 2021-22 — Ej. 3.i)

> **Enunciado:** Halle $a, b, c, d$ tales que $p(x) = x^3 - 2x^2 + x - 3 = a + b(x-2) + c(x-2)^2 + d(x-2)^3$.

$a = p(2) = -1, \quad b = p'(2) = (3x^2-4x+1)|_{x=2} = 5, \quad c = \frac{p''(2)}{2!} = \frac{(6x-4)|_{x=2}}{2} = 4, \quad d = \frac{p'''(2)}{3!} = \frac{6}{6} = 1$
Luego $p(x) = -1 + 5(x-2) + 4(x-2)^2 + (x-2)^3$.

#### Resuelto B — Polinomio de Taylor y Cota del Error (Febrero 2019, 1ª semana — Problema b)

> **Enunciado:** Sea $f(x) = (x+1)e^{x^2}$. Calcule $p_2(x)$ en $x=0$ y una cota superior de $\max_{x \in [-1, 1]} |f(x) - p_2(x)|$.

1. **Taylor en $x=0$:**
   * $f(0) = 1$
   * $f'(x) = e^{x^2}(2x^2 + 2x + 1) \implies f'(0) = 1$
   * $f''(x) = e^{x^2}(4x^3 + 4x^2 + 6x + 2) \implies f''(0) = 2$
     $p_2(x) = 1 + x + \frac{2}{2!}x^2 = 1 + x + x^2$
2. **Cota de error en $[-1, 1]$ (Resto de Lagrange, $n=2$):**
   Calculamos la tercera derivada:
   $f'''(x) = 2e^{x^2}(4x^4 + 4x^3 + 12x^2 + 6x + 3)$
   Para $x \in [-1, 1]$, tenemos $|x| \le 1$ y $e^{x^2} \le e^1 = e$:
   $\max_{x\in[-1,1]} |f'''(x)| \le 2e\big(4|1|^4 + 4|1|^3 + 12|1|^2 + 6|1| + 3\big) = 2e \cdot 29 = 58e$
   Y como $\max_{x\in[-1,1]} |x - 0|^3 = 1^3 = 1$:
   $\max_{x\in[-1,1]} |f(x) - p_2(x)| \le \frac{58e}{3!} \cdot 1 = \frac{29}{3}e \approx 26.277$

***

## Tipo 4.7 — Métodos Numéricos (Bisección, Newton y Diferencias Finitas)

### 🧭 Guía paso a paso y plantillas

#### A. Bisección para $f(x) = 0$ en $[a_0, b_0]$ con $f(a_0)f(b_0) < 0$

* Punto medio: $c_k = \dfrac{a_k + b_k}{2}$. Si $f(a_k)f(c_k) < 0$, nuevo intervalo $[a_k, c_k]$; si no, $[c_k, b_k]$.
* **Cota de error de $c_n$:** $|c_n - r| \le \dfrac{b_0 - a_0}{2^{n+1}}$. Para garantizar error $< \varepsilon$, elige $n$ tal que $2^{n+1} > \dfrac{b_0 - a_0}{\varepsilon}$.

#### B. Newton-Raphson

$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$

#### C. Diferencias Finitas (paso $h > 0$)

* **Progresiva:** $f'(x) \approx \dfrac{f(x+h) - f(x)}{h}$
* **Regresiva:** $f'(x) \approx \dfrac{f(x) - f(x-h)}{h}$
* **Centrada (1ª deriv., más precisa):** $f'(x) \approx \dfrac{f(x+h) - f(x-h)}{2h}$
* **Centrada (2ª deriv.):** $f''(x) \approx \dfrac{f(x+h) - 2f(x) + f(x-h)}{h^2}$

***

### ✅ Ejercicios modelo resueltos (Tipo 4.7)

> **Modelo:** Aproxime la raíz de $f(x) = x^3 - x - 1 = 0$ en $[1, 2]$ ($f(1)=-1 < 0,\ f(2)=5 > 0$).

1. **Bisección (3 iteraciones $c_0, c_1, c_2$):**
   * $k=0$: $[1, 2] \implies c_0 = 1.5$, $f(1.5) = 0.875 > 0 \implies$ nuevo intervalo $[1, 1.5]$.
   * $k=1$: $[1, 1.5] \implies c_1 = 1.25$, $f(1.25) = -0.2969 < 0 \implies$ nuevo intervalo $[1.25, 1.5]$.
   * $k=2$: $[1.25, 1.5] \implies c_2 = 1.375$, error $\le \frac{2-1}{2^3} = 0.125$.
     *(Para error $< 10^{-3}$: $\frac{1}{2^{n+1}} < 10^{-3} \iff 2^{n+1} > 1000 \implies n+1 \ge 10 \implies n = 9$, es decir 10 evaluaciones $c_0 \dots c_9$).*
2. **Newton-Raphson desde $x_0 = 1.5$** ($f'(x) = 3x^2 - 1$):
   * $x_1 = 1.5 - \dfrac{1.5^3 - 1.5 - 1}{3(1.5)^2 - 1} = 1.5 - \dfrac{0.875}{5.75} \approx 1.3478$
   * $x_2 = 1.3478 - \dfrac{1.3478^3 - 1.3478 - 1}{3(1.3478)^2 - 1} \approx 1.3478 - \dfrac{0.1006}{4.4497} \approx 1.3252$ *(raíz real $\approx 1.3247$)*.
3. **Diferencias finitas para $f(x)$ en $x = 1.5$ con $h = 0.1$:**
   * Progresiva: $\frac{f(1.6)-f(1.5)}{0.1} = \frac{1.496 - 0.875}{0.1} = 6.21$.
   * Centrada: $\frac{f(1.6)-f(1.4)}{0.2} = \frac{1.496 - 0.344}{0.2} = 5.76$ *(valor exacto $f'(1.5) = 5.75$)*.
