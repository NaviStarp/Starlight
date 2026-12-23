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

# Ficha 04: Cálculo 1D — Extremos, Inversa, Taylor, Límites y Numérico

***

## Tipo 4.1 — Diferenciabilidad, monotonía, extremos y Weierstrass

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Estudie la diferenciabilidad de `f` y calcule `f'`", "pruebe la existencia de mínimos/máximos absolutos", "determine los subintervalos de crecimiento/decrecimiento, puntos críticos y extremos locales/globales".

### Receta paso a paso

1. **Diferenciabilidad en valor absoluto / a trozos (Proposición 10.5):**
   * Deshaz el valor absoluto por ramas separando en los puntos donde se anula lo de dentro.
   * En cada punto de cambio de rama $x_0$: comprueba **continuidad** y compara $f'(x_0^-)$ con $f'(x_0^+)$. Solo es derivable si ambas existen finitas y **coinciden**.
2. **Existencia de extremos globales (Teorema de Weierstrass, Teorema 9.6):**
   * Comprueba que $f$ es **continua** en un intervalo cerrado y acotado $[a, b]$ (compacto) $\implies$ alcanza máximo y mínimo absolutos en $[a, b]$.
3. **Monotonía y extremos en $[a, b]$:**
   * Halla todos los **candidatos**: $\{f'(x) = 0\} \cup \{\text{puntos no derivables}\} \cup \{a, b\}$.
   * Estudia el signo de $f'$ en cada subintervalo ($>0$ creciente, $<0$ decreciente).
   * **Clasificación de un crítico $c$ con $f'(c) = 0$:**
     * $f''(c) > 0 \implies$ **mínimo local**; $f''(c) < 0 \implies$ **máximo local**.
     * **Si $f''(c) = 0$ (Teorema 10.12):** calcula derivadas sucesivas hasta la primera $f^{(n)}(c) \neq 0$: si $n$ es **impar** $\implies$ punto de inflexión (ni máximo ni mínimo); si $n$ es **par** $\implies$ extremo ($>0$ mínimo, $<0$ máximo). *(O mira directamente si $f'$ cambia de signo alrededor de $c$.)*
   * **Extremos globales:** evalúa $f$ en **todos** los candidatos y compara (el mayor es el máximo global, el menor el mínimo global).
4. **Concavidad / Convexidad:** En un intervalo, $f''(x) \ge 0 \implies$ **convexa** ($\cup$); $f''(x) \le 0 \implies$ **cóncava** ($\cap$). Cambio de signo de $f''$ (con $f$ continua) $\implies$ punto de inflexión.

**Error típico a evitar:** olvidar evaluar los **extremos del intervalo $[a, b]$** al buscar extremos globales, o concluir que un punto con $f'(c) = f''(c) = 0$ es extremo sin revisar el cambio de signo de $f'$ ni las derivadas superiores.

***

### Ejercicios de examen resueltos (Tipo 4.1)

#### Resuelto A — Diferenciabilidad con valor absoluto (Febrero 2025, Modelo B — Ej. 3.i.a)

> **Enunciado:** Estudie la diferenciabilidad de $f(x) = x\left|x - \frac{1}{2}\right|$ en $\mathbb{R}$ y calcule $f'(x)$.

1. Deshacemos el valor absoluto en $x = \frac{1}{2}$:
   $f(x) = \begin{cases} x^2 - \frac{1}{2}x & \text{si } x \ge \frac{1}{2}, \\ -x^2 + \frac{1}{2}x & \text{si } x < \frac{1}{2}. \end{cases}$
2. Para $x \neq \frac{1}{2}$ es derivable (polinomios): $f'(x) = 2x - \frac{1}{2}$ si $x > \frac{1}{2}$, y $f'(x) = -2x + \frac{1}{2}$ si $x < \frac{1}{2}$.
3. En $x = \frac{1}{2}$: es continua ($f(\frac{1}{2}) = 0$), pero las derivadas laterales difieren:
   $f'\!\left(\frac{1}{2}^+\right) = 2\cdot\frac{1}{2} - \frac{1}{2} = \frac{1}{2}, \qquad f'\!\left(\frac{1}{2}^-\right) = -2\cdot\frac{1}{2} + \frac{1}{2} = -\frac{1}{2}$
   Por tanto, **$f$ es derivable en $\mathbb{R} \setminus \left\{\frac{1}{2}\right\}$** y **no** en $x = \frac{1}{2}$.

#### Resuelto B — Extremos locales y globales en intervalo cerrado (Febrero 2026, Modelo A — Ej. 3.i)

> **Enunciado:** Calcule los extremos locales y globales de $f(x) = x + \frac{1}{x}$ en $\left[\frac{1}{2}, 10\right]$.

1. $f'(x) = 1 - \frac{1}{x^2} = 0 \implies x = \pm 1$. Dentro de $\left[\frac{1}{2}, 10\right]$ solo está $x = 1$.
2. Signo de $f'$: negativa en $[\frac{1}{2}, 1)$ (decrece) y positiva en $(1, 10]$ (crece).
3. Evaluamos candidatos: $f(\frac{1}{2}) = 2.5$, $\ f(1) = 2$, $\ f(10) = 10.1$.
   * **Mínimo local y global:** $x = 1$ ($f(1) = 2$).
   * **Máximos locales (en los bordes):** $x = \frac{1}{2}$ y $x = 10$; **máximo global:** $x = 10$ ($f(10) = 10.1$).

#### Resuelto C — Weierstrass y mínimos absolutos (Febrero 2025, Modelo A — Ej. 3.i)

> **Enunciado:** Dada $f(x) = \cos(2x) - 2\sin(x)$ en $[-\pi, \pi]$, pruebe que existen mínimos absolutos y calcúlelos.

1. **Existencia:** $f$ es continua sobre el compacto $[-\pi, \pi]$; por el **Teorema de Weierstrass (Teorema 9.6)**, alcanza máximo y mínimo absolutos.
2. **Puntos críticos ($f'(x) = 0$):** usando $\sin(2x) = 2\sin x \cos x$:
   $f'(x) = -2\sin(2x) - 2\cos(x) = -2\cos(x)\,(2\sin x + 1) = 0$
   * $\cos x = 0 \implies x = -\frac{\pi}{2},\ \frac{\pi}{2}$.
   * $\sin x = -\frac{1}{2} \implies x = -\frac{\pi}{6},\ -\frac{5\pi}{6}$.
3. **Evaluación en críticos y extremos:**
   * $f(-\pi) = 1$, $\quad f(\pi) = 1$, $\quad f(-\pi/2) = -1 + 2 = 1$, $\quad f(\pi/2) = -1 - 2 = \mathbf{-3}$.
   * $f(-\pi/6) = \frac{1}{2} + 1 = \frac{3}{2}$, $\quad f(-5\pi/6) = \frac{1}{2} + 1 = \frac{3}{2}$.
     **Conclusión:** El mínimo absoluto es $-3$ y se alcanza en $x = \dfrac{\pi}{2}$.

#### Resuelto D — Taylor orden 2 + críticos con $f''(c) = 0$ y extremos globales (Septiembre 2024, Modelo A — Ej. 2)

> **Enunciado:** Dada $f(x) = \sin^3(3x)$: (i) calcule su polinomio de Taylor de orden 2 en $x = \frac{\pi}{2}$; (ii) clasifique sus puntos críticos y extremos globales en $[0, \pi]$.

1. **Derivadas y Taylor en $x = \frac{\pi}{2}$:** ($\sin\frac{3\pi}{2} = -1,\ \cos\frac{3\pi}{2} = 0$)
   * $f(x) = \sin^3(3x) \implies f\!\left(\frac{\pi}{2}\right) = (-1)^3 = -1$.
   * $f'(x) = 9\sin^2(3x)\cos(3x) \implies f'\!\left(\frac{\pi}{2}\right) = 0$.
   * $f''(x) = 54\sin(3x)\cos^2(3x) - 27\sin^3(3x) \implies f''\!\left(\frac{\pi}{2}\right) = 0 - 27(-1)^3 = 27$.
     $p_2(x) = -1 + \frac{27}{2}\left(x - \frac{\pi}{2}\right)^2$
2. **Puntos críticos en $[0, \pi]$** ($3x \in [0, 3\pi]$): $f'(x) = 0 \iff \sin(3x) = 0$ o $\cos(3x) = 0$:
   * $\cos(3x) = 0 \implies x = \frac{\pi}{6},\ \frac{\pi}{2},\ \frac{5\pi}{6}$:
     * $x = \frac{\pi}{6},\ \frac{5\pi}{6}$: $\sin(3x) = 1 \implies f'' = -27 < 0$ (**máximos locales y globales**, $f = 1$).
     * $x = \frac{\pi}{2}$: $\sin(3x) = -1 \implies f'' = 27 > 0$ (**mínimo local y global**, $f = -1$).
   * $\sin(3x) = 0 \implies x = 0,\ \frac{\pi}{3},\ \frac{2\pi}{3},\ \pi$ (todos con $f = 0$):
     * En $x = \frac{\pi}{3},\ \frac{2\pi}{3}$: como $\sin^2(3x) \ge 0$, $f'$ **no cambia de signo** al cruzarlos (mismo signo que $\cos(3x)$: negativo en $\frac{\pi}{3}$ y positivo en $\frac{2\pi}{3}$), luego son **puntos de inflexión** (ni máx. ni mín.; por Teorema 10.12, $f'' = 0$ y $f''' \neq 0$).
     * En los bordes: $x = 0$ ($f'$ positiva a la derecha $\implies$ mínimo local de valor $0$), $x = \pi$ ($f'$ negativa a la izquierda $\implies$ mínimo local de valor $0$). *(Ninguno es global porque el mínimo global vale $-1$.)*

***

## Tipo 4.2 — Función inversa, dominio y derivada

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Determine la función inversa `f^{-1}` (y su dominio)", "estudie la diferenciabilidad de `f^{-1}` en `x = ...` y calcule su derivada `(f^{-1})'(y_0)`".

### Receta paso a paso

1. **Existencia de inversa:** $f$ tiene inversa en un intervalo si es inyectiva (basta probar que es **estrictamente monótona**: $f'(x) > 0$ o $f'(x) < 0$).
2. **Dominio de $f^{-1}$:** $\boxed{\text{Dom}(f^{-1}) = \text{Im}(f)}$.
3. **Cálculo explícito de $f^{-1}$:** plantea $y = f(x)$ y despeja $x$ en función de $y$. *(Si te piden $f^{-1}(x)$, al final intercambia $x \leftrightarrow y$.)*
4. **Derivada $(f^{-1})'(y_0)$ — dos vías:**
   * **Vía 1 (directa):** deriva la expresión obtenida de $f^{-1}(y)$ y evalúa en $y_0$.
   * **Vía 2 (por fórmula):** $\boxed{(f^{-1})'(y_0) = \frac{1}{f'(x_0)}}$ donde $f(x_0) = y_0$ (si $f'(x_0) \neq 0$).

**Comprobación rápida (sin calculadora):** calcula $(f^{-1})'(y_0)$ por la **Vía 2** para comprobar la derivada obtenida por la **Vía 1**.

***

### Ejercicios de examen resueltos (Tipo 4.2)

#### Resuelto A — Inversa racional y derivada (Septiembre 2026, Modelo A — Ej. 3.i)

> **Enunciado:** $f(x) = \dfrac{2x - 1}{x + 3}$. Determine $f^{-1}(y)$ y $(f^{-1})'(1)$.

1. Despejamos $x$ de $y = \frac{2x-1}{x+3}$:
   $y(x + 3) = 2x - 1 \iff x(y - 2) = -1 - 3y \iff x = \frac{-1 - 3y}{y - 2} = \frac{3y + 1}{2 - y}$
   Luego $f^{-1}(y) = \dfrac{-1 - 3y}{y - 2}$ (con $\text{Dom}(f^{-1}) = \mathbb{R} \setminus \{2\}$).
2. Derivamos y evaluamos en $y = 1$:
   $(f^{-1})'(y) = \frac{-3(y - 2) - 1(-1 - 3y)}{(y - 2)^2} = \frac{7}{(y - 2)^2} \implies (f^{-1})'(1) = \frac{7}{(1 - 2)^2} = 7$
   *Comprobación (Vía 2):* $f^{-1}(1) = \frac{-4}{-1} = 4$; $f'(x) = \frac{2(x+3)-(2x-1)}{(x+3)^2} = \frac{7}{(x+3)^2} \implies f'(4) = \frac{7}{49} = \frac{1}{7} \implies (f^{-1})'(1) = \frac{1}{1/7} = 7$. Exacto.

#### Resuelto B — Inversa con raíz cuadrada, dominio y diferenciabilidad (Febrero 2026, Modelo B — Ej. 3.i)

> **Enunciado:** $f(x) = \sqrt{x - 2} + 1$ ($x \ge 2$). Halle $f^{-1}(x)$, su dominio, y estudie la diferenciabilidad de $f^{-1}$ en $x = 3$.

1. Como $x \ge 2 \implies \sqrt{x-2} \ge 0 \implies f(x) \ge 1$. Luego $\text{Dom}(f^{-1}) = \text{Im}(f) = [1, +\infty)$.
2. $y = \sqrt{x-2} + 1 \iff y - 1 = \sqrt{x-2} \iff x = (y-1)^2 + 2$. Intercambiando variables:
   $f^{-1}(x) = (x - 1)^2 + 2, \qquad x \in [1, +\infty)$
3. En $x = 3 \in (1, +\infty)$ es un polinomio, luego es diferenciable y $(f^{-1})'(3) = \left.2(x - 1)\right|_{x=3} = 4$.

#### Resuelto C — Inversa logarítmica justificando inyectividad (PEC 2024-25 — Ej. 3.ii)

> **Enunciado:** $g(x) = \ln(1+x) - \ln(1-x)$ en $(-1, 1)$. Estudie si existe $g^{-1}$ y calcúlela.

1. $g'(x) = \frac{1}{1+x} + \frac{1}{1-x} = \frac{2}{1-x^2} > 0\ \forall x \in (-1,1)$: estrictamente creciente $\implies$ inyectiva $\implies$ **existe $g^{-1}$**.
2. $y = \ln\left(\frac{1+x}{1-x}\right) \iff e^y = \frac{1+x}{1-x} \iff x(1 + e^y) = e^y - 1 \implies g^{-1}(x) = \dfrac{e^x - 1}{e^x + 1}$ ($\forall x \in \mathbb{R}$).

***

## Tipo 4.3 — Polinomio de Taylor 1D y Cota de Error (Lagrange)

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule el polinomio de Taylor de orden `n` en el punto `x = a`", "reescriba el polinomio en potencias de `(x - a)`", "acote el error `|f(x) - p_n(x)|`".

### Receta paso a paso

1. **Fórmula** *(para $f$ derivable $n$ veces en $a$)*:
   $\boxed{p_n(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}\,(x - a)^k = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n}$
2. **Reescribir un polinomio en potencias de $(x - a)$:** coincide exactamente con su Taylor de grado $n$ en $a$: $a_k = \frac{p^{(k)}(a)}{k!}$.
3. **Acotar el error en $[c, d]$ (Resto de Lagrange):** si $f \in C^n([c, d])$, derivable $n+1$ veces en $(c, d)$ y $a \in [c, d]$, existe $\xi$ entre $a$ y $x$ tal que:
   $|f(x) - p_n(x)| = \frac{|f^{(n+1)}(\xi)|}{(n+1)!}\,|x - a|^{n+1} \le \frac{\max_{t\in[c,d]} |f^{(n+1)}(t)|}{(n+1)!}\cdot \left(\max_{x\in[c,d]} |x - a|\right)^{n+1}$

**Error típico a evitar:** olvidar dividir por $k!$ (especialmente $2! = 2$ y $3! = 6$), o en la derivada segunda no simplificar/evaluar **antes** de expandir si solo te piden el valor en $a$.

***

### Ejercicios de examen resueltos (Tipo 4.3)

#### Resuelto A — Taylor de orden 2 en $x = 0$ (Febrero 2024, Modelo A — Ej. 3.i, enunciado corregido)

> **Enunciado:** Dada $f(x) = e^{x\cos x}$, calcule su polinomio de Taylor de orden 2 en $x = 0$.

1. $f(0) = e^0 = 1$.
2. $f'(x) = (x\cos x)'\, e^{x\cos x} = (\cos x - x\sin x)\, e^{x\cos x} \implies f'(0) = (1 - 0)\cdot 1 = 1$.
3. $f''(x) = (-2\sin x - x\cos x)\, e^{x\cos x} + (\cos x - x\sin x)^2 e^{x\cos x} \implies f''(0) = 0 + 1^2\cdot 1 = 1$.
4. **Polinomio:**
   $p_2(x) = 1 + x + \frac{1}{2}x^2$

#### Resuelto B — Reescribir polinomio en potencias de $(x - 2)$ (PEC 2021-22 — Ej. 3.i)

> **Enunciado:** Halle $a, b, c, d$ tales que $p(x) = x^3 - 2x^2 + x - 3 = a + b(x-2) + c(x-2)^2 + d(x-2)^3$.

$a = p(2) = -1, \quad b = p'(2) = (3x^2 - 4x + 1)|_{x=2} = 5, \quad c = \frac{p''(2)}{2!} = \frac{8}{2} = 4, \quad d = \frac{p'''(2)}{3!} = \frac{6}{6} = 1$
Luego $p(x) = -1 + 5(x-2) + 4(x-2)^2 + (x-2)^3$.

#### Resuelto C — Taylor y cota de error de Lagrange (Febrero 2019, 1ª sem — Problema b)

> **Enunciado:** Para $f(x) = (x+1)e^{x^2}$, halle $p_2(x)$ en $x = 0$ y una cota superior de $\max_{x\in[-1,1]} |f(x) - p_2(x)|$.

1. $f(0) = 1$; $f'(x) = e^{x^2}(2x^2+2x+1) \implies f'(0) = 1$; $f''(x) = e^{x^2}(4x^3+4x^2+6x+2) \implies f''(0) = 2$.
   $p_2(x) = 1 + x + x^2$
2. $f'''(x) = 2e^{x^2}(4x^4 + 4x^3 + 12x^2 + 6x + 3)$. En $[-1, 1]$: $|x| \le 1$ y $e^{x^2} \le e$, luego:
   $\max_{x\in[-1,1]} |f'''(x)| \le 2e(4 + 4 + 12 + 6 + 3) = 58e \implies \max_{x\in[-1,1]} |f(x) - p_2(x)| \le \frac{58e}{3!}\cdot 1^3 = \frac{29}{3}e$

***

## Tipo 4.4 — Límites (L'Hôpital), Continuidad, Asíntotas y Bolzano

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Calcule el límite", "estudie la continuidad / discontinuidades", "halle las asíntotas", "determine el número de raíces reales de `f(x) = 0`".

### Receta paso a paso

1. **Regla de L'Hôpital:** exige $f, g$ derivables y $g'(x) \neq 0$ en un entorno reducido de $a$, e indeterminación $\frac{0}{0}$ o $\frac{\infty}{\infty}$. Deriva numerador y denominador **por separado**. *(Si $\lim f'/g'$ no existe porque oscila, la regla **no decide**: el límite original puede existir igualmente.)*
   * Si es $0 \cdot \infty$: pasa uno al denominador ($\frac{f}{1/g}$).
   * Si es $1^\infty, 0^0, \infty^0$: $L = \exp(\lim g\ln f)$ (o $\exp(\lim g(f-1))$ si es $1^\infty$).
2. **Continuidad en $x = a$:** $\lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = f(a)$.
   * $\lim = L \neq f(a)$: evitable. Laterales finitos distintos: salto finito. Alguno $\pm\infty$: salto infinito.
3. **Asíntotas:** Vertical $x=a$ (límite lateral $\pm\infty$); Horizontal $y=L$ ($\lim_{x\to\pm\infty} f(x)=L$); Oblicua $y=mx+n$ ($m=\lim\frac{f(x)}{x}\neq 0$ finito, $n=\lim(f(x)-mx)$ finito).
4. **Teorema de Bolzano (raíces):** $f$ continua en $[a, b]$ y $f(a)f(b) < 0 \implies \exists c \in (a, b) : f(c) = 0$. Para contar el número exacto de raíces, estudia el signo de $f'$ (monotonía entre extremos locales; por Rolle, entre dos raíces de $f$ hay al menos una de $f'$).

***

### Ejercicios de examen resueltos (Tipo 4.4)

#### Resuelto A — L'Hôpital en $\frac{\infty}{\infty}$ y en $0\cdot(-\infty)$ (Feb 2022 B Ej. 3.i y Feb 2018)

1. **$\lim_{x\to\infty} \dfrac{x^2}{e^x \ln x}$ (Febrero 2022, Modelo B — Ej. 3.i):**
   Es $\frac{\infty}{\infty}$. Aplicando L'Hôpital:
   $\lim_{x\to\infty} \frac{2x}{e^x\ln x + \frac{e^x}{x}} = \lim_{x\to\infty} \frac{2x^2}{e^x(x\ln x + 1)} \xrightarrow{\text{L'Hôpital}} \lim_{x\to\infty} \frac{4x}{e^x(x\ln x + \ln x + 2)} \xrightarrow{\text{L'Hôpital}} 0$
2. **$\lim_{x\to 0} x^2 \ln(x^2)$ (Febrero 2018, 2ª sem):**
   $\lim_{x\to 0} \frac{\ln(x^2)}{x^{-2}} \xrightarrow{\text{L'Hôpital}} \lim_{x\to 0} \frac{2/x}{-2/x^3} = \lim_{x\to 0} (-x^2) = 0$

#### Resuelto B — Límite en el exponente (Febrero 2011, Modelo A — Ej. 6)

$\lim_{x\to 0} \frac{1 + x - e^x}{x^2} \xrightarrow{\text{L'Hôpital}} \lim_{x\to 0} \frac{1 - e^x}{2x} \xrightarrow{\text{L'Hôpital}} \lim_{x\to 0} \frac{-e^x}{2} = -\frac{1}{2} \implies \lim_{x\to 0} \exp\!\left(\frac{1+x-e^x}{x^2}\right) = e^{-1/2} = \frac{1}{\sqrt{e}}$

#### Resuelto C — Contar raíces reales por Bolzano + monotonía (Febrero 2011, Modelo A — Ej. 7)

> **Enunciado:** Determine el número de raíces reales de $f(x) = x^3 - x + 1 = 0$.

1. $f$ es continua en $\mathbb{R}$, $f(-2) = -5 < 0$ y $f(0) = 1 > 0 \implies$ por Bolzano, hay **al menos $1$ raíz** en $(-2, 0)$.
2. $f'(x) = 3x^2 - 1 = 0 \implies x = \pm \frac{1}{\sqrt{3}}$:
   * $f(-1/\sqrt{3}) = 1 + \frac{2}{3\sqrt{3}} > 0$ (máximo local).
   * $f(1/\sqrt{3}) = 1 - \frac{2}{3\sqrt{3}} > 0$ (mínimo local, ya que $\frac{2}{3\sqrt{3}} < 1$).
3. En $(-\infty, -\frac{1}{\sqrt{3}})$ se cumple $f'(x) > 0$ ($f$ estrictamente creciente), lo que garantiza la **unicidad** de la raíz en ese intervalo; y en $[-\frac{1}{\sqrt{3}}, +\infty)$ el mínimo es $f(1/\sqrt{3}) > 0$, así que no corta más el eje $X$. Tiene **exactamente $1$ raíz real**.

***

## Tipo 4.5 — Supremo, ínfimo, sucesiones e Inducción

*Frecuencia en examen: Ocasional*

1. **Supremo / ínfimo / máx / mín:** resuelve la inecuación como unión de intervalos. $\inf A$ (extremo izq.) es $\min A$ **solo si** $\inf A \in A$; análogo para $\sup A$ y $\max A$.
   * *Ejemplo (PED 2010):* $A = \{x : 1 < x^2 \le 2\} = [-\sqrt{2}, -1) \cup (1, \sqrt{2}] \implies \inf A = \min A = -\sqrt{2}$, $\sup A = \max A = \sqrt{2}$.
2. **Sucesión $1^\infty$:** $\lim_{n\to\infty} a_n^{b_n} = \exp\!\big(\lim_{n\to\infty} b_n(a_n - 1)\big)$.
   * *Ejemplo (Febrero 2019, 2ª sem):* $\lim \left(\frac{1+2n}{2n-1}\right)^{(n-2)/3} = \exp\!\left(\lim \frac{n-2}{3}\cdot\frac{2}{2n-1}\right) = e^{1/3}$.
3. **Inducción ($P(n)\ \forall n \ge n_0$):** (1) comprobar base $P(n_0)$; (2) suponer $P(k)$; (3) demostrar $P(k+1)$ sustituyendo la hipótesis.
   * *Ejemplo:* $\sum_{i=1}^n i = \frac{n(n+1)}{2}$. Base $n=1$: $1 = \frac{1\cdot 2}{2}$. Paso: $\sum_{i=1}^{k+1} i = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2}$. **Cierto $\forall n \ge 1$.**
4. **Continuidad a trozos con parámetro:** $f(x) = \begin{cases} x^2 + a & x \le 1 \\ 3x - 1 & x > 1 \end{cases}$ es continua en $x=1 \iff f(1^-) = f(1^+) \iff 1 + a = 2 \iff \mathbf{a = 1}$.

***

## Tipo 4.6 — Métodos Numéricos (Bisección, Newton y Diferencias Finitas)

*Frecuencia en examen: Ocasional*

:::note[Exámenes sin calculadora (2024–2026)]
Desde Febrero 2024 no se permite calculadora, por lo que no suelen pedirse iteraciones decimales largas. Conserva las fórmulas por si preguntan la expresión teórica o una iteración sencilla.
:::

* **Bisección** en $[a_0, b_0]$ con $f(a_0)f(b_0) < 0$: $c_k = \frac{a_k+b_k}{2}$; conserva el subintervalo con cambio de signo. Cota de error: $|c_n - r| \le \frac{b_0 - a_0}{2^{n+1}}$.
* **Newton-Raphson:** $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.
* **Diferencias finitas (paso $h > 0$):**
  * Progresiva: $f'(x) \approx \frac{f(x+h)-f(x)}{h}$. Regresiva: $f'(x) \approx \frac{f(x)-f(x-h)}{h}$.
  * Centrada (1ª deriv.): $f'(x) \approx \frac{f(x+h)-f(x-h)}{2h}$. Centrada (2ª deriv.): $f''(x) \approx \frac{f(x+h)-2f(x)+f(x-h)}{h^2}$.
* *Ejemplo rápido ($f(x) = x^3 - x - 1$, $[1, 2]$):* $c_0 = 1.5$ ($f(1.5) = 0.875 > 0 \implies [1, 1.5]$), $c_1 = 1.25$. Con Newton desde $x_0 = 1.5$: $x_1 = 1.5 - \frac{0.875}{5.75} = \frac{31}{23} \approx 1.3478$.
