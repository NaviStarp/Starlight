---
title: UD 4. Funciones de una Variable Real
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
  - ud4
---

# 📈 UD 4. Funciones de una Variable Real

:::note[Orientación de la Unidad (Capítulos 8, 9, 10 y 11)]
Cubre todo el **cálculo diferencial en una variable**: propiedades de $\mathbb{R}$ y sucesiones, método de inducción, límites, continuidad y teoremas de existencia (Bolzano, Weierstrass), cálculo de derivadas, función inversa, L'Hôpital, estudio completo de funciones (monotonía, extremos, concavidad), **Polinomio de Taylor**, y **Métodos Numéricos** (bisección, Newton-Raphson y diferencias finitas).
:::

***

## Capítulo 8: El Conjunto $\mathbb{R}$, Sucesiones e Inducción

### 8.1 Los números reales $\mathbb{R}$: orden, acotación e infinitos

Dado un subconjunto no vacío $A \subset \mathbb{R}$:

* **Acotado superiormente / inferiormente:** Existe $M \in \mathbb{R}$ tal que $x \le M$ $\forall x \in A$ (cota superior), o $m \in \mathbb{R}$ tal que $m \le x$ $\forall x \in A$ (cota inferior).
* **Supremo ($\sup A$):** La **menor** de las cotas superiores (si existe en $\mathbb{R}$, garantizado por el Axioma del Supremo si $A$ está acotado superiormente).
* **Ínfimo ($\inf A$):** La **mayor** de las cotas inferiores.
* **Máximo ($\max A$) y Mínimo ($\min A$):** Es el supremo (o ínfimo) **cuando además pertenece al conjunto $A$**.
  * *Ejemplo:* Para $A = \{x \in \mathbb{R} : 1 < x^2 \le 2\} = [-\sqrt{2}, -1) \cup (1, \sqrt{2}]$, $\inf A = -\sqrt{2} = \min A$ y $\sup A = \sqrt{2} = \max A$; si la desigualdad fuera estricta $x^2 < 2$, tendría $\inf A = -\sqrt{2}$ y $\sup A = \sqrt{2}$, pero **no tendría ni máximo ni mínimo**.
* **Intervalo compacto $[a, b]$:** Intervalo cerrado y acotado ($a, b \in \mathbb{R}$, $a \le b$).

**Cálculo con infinitos en $\overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$:**

* **Operaciones determinadas:** $\infty + \infty = \infty$; $k + \infty = \infty$; $k \cdot (+\infty) = \pm\infty$ según el signo de $k \neq 0$; $\frac{k}{\pm\infty} = 0$; $a^{+\infty} = +\infty$ si $a > 1$ y $0$ si $0 \le a < 1$.
* **Las 7 indeterminaciones:**

  $$
  \frac{0}{0}, \quad \frac{\infty}{\infty}, \quad 0 \cdot \infty, \quad \infty - \infty, \quad 1^\infty, \quad 0^0, \quad \infty^0
  $$

### 8.2 Sucesiones de números reales

* **Definición de límite:** $\lim_{n\to\infty} a_n = L \iff \forall \varepsilon > 0,\ \exists n_0 \in \mathbb{N}$ tal que $\forall n \ge n_0,\ |a_n - L| < \varepsilon$.
* **Criterios de cálculo habituales:**
  1. **Cociente de polinomios / potencias:** dividir por la mayor potencia del denominador (o comparar órdenes para $p > 0$ y $a > 1$: $\ln n \ll n^p \ll a^n \ll n! \ll n^n$).
  2. **Diferencia de raíces ($\infty - \infty$):** multiplicar y dividir por el conjugado.
  3. **Teorema del emparedado (sándwich):** si $b_n \le a_n \le c_n$ y $\lim b_n = \lim c_n = L \implies \lim a_n = L$. (Útil cuando hay $\sin n$, $(-1)^n$, etc. multiplicando a algo que tiende a $0$).
  4. **Límites del número $e$ (indeterminación $1^\infty$):**

     $$
     \lim_{n\to\infty} \left(1 + \frac{1}{u_n}\right)^{u_n} = e \quad (\text{si } |u_n|\to \infty)
     $$

     **Fórmula general práctica:** Si $a_n \to 1$ y $b_n \to \pm\infty$, entonces:

     $$
     \lim_{n\to\infty} a_n^{b_n} = \exp\!\left(\lim_{n\to\infty} b_n (a_n - 1)\right)
     $$

### 8.3 Método de inducción matemática

Sirve para demostrar que una proposición $P(n)$ es cierta para todo número natural $n \ge n_0$:

1. **Caso base:** Comprobar que $P(n_0)$ es verdadera (normalmente $n_0 = 1$ o $n_0 = 0$).
2. **Hipótesis de inducción (HI):** Suponer que $P(k)$ es verdadera para un $k \ge n_0$ arbitrario.
3. **Paso inductivo:** Demostrar $P(k+1)$ usando obligatoriamente la Hipótesis de Inducción.

***

## Capítulo 9: Funciones de una Variable, Límites y Continuidad

### 9.1 Propiedades de las funciones y Función Inversa

Dada $f: D \subset \mathbb{R} \to \mathbb{R}$:

* **Inyectiva:** $f(x_1) = f(x_2) \implies x_1 = x_2$ (toda recta horizontal corta al grafo como máximo una vez; en particular, toda función **estrictamente monótona** es inyectiva).
* **Suprayectiva (sobreyectiva):** $\text{Im}(f) =$ codominio. **Biyectiva:** inyectiva y suprayectiva.
* **Composición:** $(g \circ f)(x) = g(f(x))$ (primero actúa $f$, luego $g$).

**Cálculo de la función inversa $f^{-1}$ (Sección 9.5.2 / Ejemplo 9.7):**

1. Comprobar que $f$ es inyectiva en su dominio $D$ (por ejemplo viendo que $f'(x) > 0$ o $f'(x) < 0$ en todo el intervalo).
2. El **dominio de $f^{-1}$** es exactamente la **imagen de $f$**: $\text{Dom}(f^{-1}) = \text{Im}(f)$.
3. Escribir $y = f(x)$, despejar $x$ en función de $y$ (e intercambiar $x \leftrightarrow y$ si se quiere escribir como $f^{-1}(x)$).

:::note[Ejemplo de Examen (Febrero 2026 Modelo B — Ej. 3.i)]
Sea $f(x) = \sqrt{x - 2} + 1$ con $x \ge 2$.

* Como $x \ge 2$, $\sqrt{x-2} \ge 0 \implies f(x) \ge 1$, luego $\text{Im}(f) = [1, +\infty) = \text{Dom}(f^{-1})$.
* Despejando: $y - 1 = \sqrt{x - 2} \implies x = (y - 1)^2 + 2$. Por tanto, $f^{-1}(x) = (x - 1)^2 + 2$ para $x \in [1, +\infty)$.

:::

### 9.2 Límites y Asíntotas

* **Caracterización por sucesiones (Proposición 9.3):** $\lim_{x \to a} f(x) = L \iff$ para toda sucesión $x_n \to a$ ($x_n \neq a$) se cumple $f(x_n) \to L$. (Muy útil para demostrar que **no existe** límite buscando dos sucesiones con distinto resultado).

* **Límites laterales:** Existe $\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L$.

* **Infinitésimos equivalentes (cuando $u(x) \to 0$):**

  $$
  \sin u \sim u, \qquad \tan u \sim u, \qquad 1 - \cos u \sim \frac{u^2}{2}, \qquad e^u - 1 \sim u, \qquad \ln(1+u) \sim u
  $$

* **Asíntotas de $y = f(x)$:**
  * **Vertical ($x = a$):** si $\lim_{x \to a^+} f(x) = \pm\infty$ o $\lim_{x \to a^-} f(x) = \pm\infty$.
  * **Horizontal ($y = L$):** si $\lim_{x \to +\infty} f(x) = L$ (o para $-\infty$).
  * **Oblicua ($y = mx + n$, $m \neq 0$):** si no hay horizontal en ese infinito y existen finitos:

    $$
    m = \lim_{x \to \pm\infty} \frac{f(x)}{x}, \qquad n = \lim_{x \to \pm\infty} \big(f(x) - mx\big)
    $$

### 9.3 Continuidad y Teoremas de Existencia

$f$ es continua en $a$ si $\lim_{x\to a} f(x) = f(a)$.

* **Tipos de discontinuidad en $a$:**
  * *Evitable:* existe el límite finito $L$, pero $L \neq f(a)$ (o $f(a)$ no existe).
  * *Salto finito:* existen los límites laterales finitos pero no coinciden.
  * *Esencial (o de salto infinito):* algún límite lateral es $\pm\infty$ o no existe (ej. oscilación $\sin(1/x)$).

:::note[Los dos teoremas estrella de funciones continuas]


1. **Teorema de Bolzano:** Si $f$ es continua en $[a, b]$ y $f(a) \cdot f(b) < 0$ (signos opuestos), entonces **existe al menos un $c \in (a, b)$ tal que $f(c) = 0$**.
   * *Aplicación a unicidad de raíces:* Si además $f$ es estrictamente monótona (por ej. $f'(x) > 0$ o $f'(x) < 0$ en $(a,b)$), la raíz es **única**.
2. **Teorema de Weierstrass (Teorema 9.6):** Si $f$ es continua en un intervalo compacto $[a, b]$, entonces **$f$ alcanza máximo absoluto y mínimo absoluto en $[a, b]$**.

:::

***

## Capítulo 10: Derivadas y Polinomio de Taylor

### 10.1 Derivada, Diferenciabilidad y Derivada de la Inversa

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h} = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}
$$

* Interpretación geométrica: pendiente de la recta tangente $y = f(a) + f'(a)(x - a)$.
* **Proposición 10.5 (funciones a trozos / valor absoluto):** $f$ es derivable en $a \iff$ es **continua** en $a$ **y** las derivadas laterales $f'(a^-)$ y $f'(a^+)$ existen finitas y coinciden.
* **Regla de la cadena:** $(g \circ f)'(x) = g'(f(x)) \cdot f'(x)$.
* **Derivada de la función inversa:** Si $f$ es derivable en $x_0$ con $f'(x_0) \neq 0$ y $y_0 = f(x_0)$, entonces:

  $$
  (f^{-1})'(y_0) = \frac{1}{f'(x_0)}
  $$

  *(También puedes calcular $f^{-1}(y)$ explícitamente y derivarla, como en Septiembre 2026 Modelo A).*

### 10.2 Teoremas fundamentales del Cálculo Diferencial

* **Teorema de Rolle:** Si $f$ es continua en $[a, b]$, derivable en $(a, b)$ y $f(a) = f(b)$, entonces $\exists c \in (a, b)$ tal que $f'(c) = 0$.

* **Teorema del Valor Medio (Lagrange):** Si $f$ es continua en $[a, b]$ y derivable en $(a, b)$, entonces $\exists c \in (a, b)$ tal que:

  $$
  f'(c) = \frac{f(b) - f(a)}{b - a}
  $$

* **Regla de L'Hôpital:** Si $\lim_{x\to a} \frac{f(x)}{g(x)}$ es indeterminación $\frac{0}{0}$ o $\frac{\infty}{\infty}$, y existe $\lim_{x\to a} \frac{f'(x)}{g'(x)} = L$, entonces el límite original vale $L$.
  * *Para $0 \cdot \infty$:* reescribir como $\frac{f}{1/g}$.
  * *Para $1^\infty, 0^0, \infty^0$:* tomar logaritmo natural $L = e^{\lim g \ln f}$ (o usar $e^{\lim g(f-1)}$ si es $1^\infty$).

### 10.3 Estudio completo: Monotonía, Extremos y Convexidad

1. **Monotonía:**
   * $f'(x) > 0$ en un intervalo $\implies f$ estrictamente creciente.
   * $f'(x) < 0$ en un intervalo $\implies f$ estrictamente decreciente.
2. **Candidatos a extremos en un intervalo $[a, b]$:**
   * Puntos críticos interiores: $f'(x) = 0$.
   * Puntos donde $f$ no sea derivable (picos, p. ej. valor absoluto).
   * Los extremos del intervalo $a$ y $b$.
3. **Clasificación de extremos relativos (locales):**
   * **Por el signo de $f'$:** si pasa de $+$ a $-$ es **máximo local**; de $-$ a $+$ es **mínimo local**.
   * **Por $f''$:** si $f'(c) = 0$ y $f''(c) > 0 \implies$ **mínimo local estricto**; si $f''(c) < 0 \implies$ **máximo local estricto**.
   * **Si $f''(c) = 0$ (Criterio de derivadas sucesivas, Teorema 10.12):** Calcula la primera derivada en $c$ distinta de cero, $f^{(n)}(c) \neq 0$:
     * Si $n$ es **impar** $\implies$ **no es extremo** (punto de silla / inflexión con tangente horizontal).
     * Si $n$ es **par** $\implies$ si $f^{(n)}(c) > 0$ es **mínimo local**; si $f^{(n)}(c) < 0$ es **máximo local**.
4. **Extremos globales (absolutos) en $[a, b]$:** Garantizados por Weierstrass si $f$ es continua. Evalúa $f$ en **todos** los puntos candidatos (críticos interiores + no derivabilidad + extremos $a, b$) y compara los valores numéricos.
5. **Concavidad, Convexidad y Puntos de Inflexión (Teorema 10.6):**
   * $f''(x) \ge 0$ en un intervalo $\implies f$ **convexa** ($\cup$).
   * $f''(x) \le 0$ en un intervalo $\implies f$ **cóncava** ($\cap$).
   * **Punto de inflexión:** punto donde cambia la curvatura (de convexa a cóncava o viceversa); si $f''$ es continua, se busca resolviendo $f''(x) = 0$ y comprobando cambio de signo.

### 10.4 Teorema de Taylor y Resto de Lagrange

Si $f$ es $n+1$ veces derivable cerca de $a$, el **polinomio de Taylor de orden $n$ centrado en $a$** es:

$$
p_n(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k
$$

**Resto de Lagrange (cota de error):** $f(x) = p_n(x) + R_n(x)$, donde para algún $c$ entre $a$ y $x$:

$$
R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1} \implies |f(x) - p_n(x)| \le \frac{\max_{c} |f^{(n+1)}(c)|}{(n+1)!}|x - a|^{n+1}
$$

**Desarrollos de Maclaurin ($a = 0$) imprescindibles:**

* $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$
* $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$
* $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots$
* $\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \dots \quad (|x| < 1)$
* $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots \quad (-1 < x \le 1)$

:::note[Truco de Examen: Polinomio en potencias de $(x-a)$ (PEC 2021-22 Ej. 3.i)]
Si te piden expresar un polinomio $p(x)$ de grado $n$ como $a_0 + a_1(x-a) + \dots + a_n(x-a)^n$, **coincide exactamente con su polinomio de Taylor de orden $n$ en $a$**: basta calcular $a_k = \frac{p^{(k)}(a)}{k!}$.
:::

***

## Capítulo 11: Métodos Numéricos

### 11.1 Resolución aproximada de ecuaciones $f(x) = 0$

#### A. Método de la Bisección

Basado en el Teorema de Bolzano. Se parte de un intervalo $[a_0, b_0]$ donde $f$ es continua y $f(a_0)\cdot f(b_0) < 0$:

1. Calcula el punto medio $c_k = \frac{a_k + b_k}{2}$.
2. Si $f(c_k) = 0$, ya es la raíz.
3. Si $f(a_k) \cdot f(c_k) < 0$, la raíz está en $[a_k, c_k]$ ($a_{k+1}=a_k,\ b_{k+1}=c_k$); si no, en $[c_k, b_k]$ ($a_{k+1}=c_k,\ b_{k+1}=b_k$).

* **Cota de error tomando el punto medio $c_n$** (con $c_0 = \frac{a_0 + b_0}{2}$ en la iteración inicial):

  $$
  |c_n - r| \le \frac{b_0 - a_0}{2^{n+1}}
  $$

  *(Permite saber de antemano cuántas iteraciones hacen falta para garantizar error $< \varepsilon$).*

#### B. Método de Newton-Raphson

Partiendo de una aproximación inicial $x_0$ cercana a la raíz (donde $f'(x) \neq 0$):

$$
x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
$$

* Tiene convergencia **cuadrática** (duplica aproximadamente los decimales exactos en cada paso si $f'(r) \neq 0$).
* Puede fallar si $f'(x_n) = 0$ o si $x_0$ está lejos de la raíz.

### 11.2 Derivación numérica: Fórmulas de Diferencias Finitas

Para aproximar derivadas de $f$ usando un paso $h > 0$ pequeño:

| Fórmula                                | Expresión                                             |      Orden del error     |
| :------------------------------------- | :---------------------------------------------------- | :----------------------: |
| **Diferencia progresiva (adelante)**   | $f'(x) \approx \dfrac{f(x+h) - f(x)}{h}$              |          $O(h)$          |
| **Diferencia regresiva (atrás)**       | $f'(x) \approx \dfrac{f(x) - f(x-h)}{h}$              |          $O(h)$          |
| **Diferencia centrada (1.ª derivada)** | $f'(x) \approx \dfrac{f(x+h) - f(x-h)}{2h}$           | $O(h^2)$ *(más precisa)* |
| **Diferencia centrada (2.ª derivada)** | $f''(x) \approx \dfrac{f(x+h) - 2f(x) + f(x-h)}{h^2}$ |         $O(h^2)$         |
