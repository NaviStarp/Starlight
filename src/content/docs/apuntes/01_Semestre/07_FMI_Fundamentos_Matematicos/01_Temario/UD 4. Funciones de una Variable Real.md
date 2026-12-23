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

:::note[¿De qué va esta unidad?]
Aquí empieza el bloque de **Cálculo en una variable**. Repasas la estructura de los números reales, las **sucesiones** y el método de **inducción**, para pasar luego a **límites**, **continuidad** (Bolzano y Weierstrass), **derivadas** (L'Hôpital, extremos, función inversa y **Polinomio de Taylor**) y una introducción a los **métodos numéricos**.

* **Recursos:** 🎧 [Podcast EP04](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep04---funciones-de-una-variable-real) · 🖨️ [Chuleta Ficha 04 (Ejercicios resueltos)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/04_calculo_1d_limites_derivadas_taylor_y_numerico)

:::

***

## Capítulo 8: El Conjunto $\mathbb{R}$, Sucesiones e Inducción

### 8.1 Los números reales $\mathbb{R}$: cotas, supremo/ínfimo e infinitos

Imagina un conjunto $A \subset \mathbb{R}$ dibujado sobre la recta real. Queremos ponerle "topes" por la derecha y por la izquierda:

| Concepto                                  | Qué significa                                                                        | ¿Tiene que estar dentro de $A$? |
| :---------------------------------------- | :----------------------------------------------------------------------------------- | :-----------------------------: |
| **Cota superior / inferior**              | Cualquier número $M$ mayor o igual que todo $x \in A$ (o $m \le x\ \forall x \in A$) |        No necesariamente        |
| **Supremo ($\sup A$)**                    | El tope derecho **más ajustado** posible (la menor cota superior)                    |        No necesariamente        |
| **Ínfimo ($\inf A$)**                     | El tope izquierdo **más ajustado** posible (la mayor cota inferior)                  |        No necesariamente        |
| **Máximo ($\max A$) / Mínimo ($\min A$)** | Es el supremo (o el ínfimo) **cuando SÍ pertenece al conjunto $A$**                  |       **Sí, obligatorio**       |

:::note[Mini-ejemplo visual: intervalo abierto vs. cerrado]
Sea $A = \{x \in \mathbb{R} : 1 < x^2 \le 2\} = [-\sqrt{2}, -1) \cup (1, \sqrt{2}]$.

* El tope izquierdo más pegado es $-\sqrt{2}$ y está incluido en $A$ $\implies \inf A = \min A = -\sqrt{2}$.
* El tope derecho más pegado es $\sqrt{2}$ y está incluido en $A$ $\implies \sup A = \max A = \sqrt{2}$.
* *¿Qué cambiaría si fuera $1 < x^2 < 2$?* Seguiría teniendo $\inf = -\sqrt{2}$ y $\sup = \sqrt{2}$, pero **no tendría ni mínimo ni máximo** porque los extremos quedarían fuera.

:::

* **Intervalo compacto $[a, b]$:** es cualquier intervalo **cerrado y acotado** ($a, b \in \mathbb{R}$ con $a \le b$).

#### Operaciones con $\pm\infty$ frente a indeterminaciones

Cuando calculas límites, muchas expresiones con infinito tienen resultado directo, pero hay **7 indeterminaciones** donde a priori "hay pelea" y no sabes quién gana:

* **Directas:** $\infty + \infty = \infty$; $\ k + \infty = \infty$; $\ \frac{k}{\pm\infty} = 0$; $\ a^{+\infty} = +\infty$ si $a > 1$ (y $0$ si $0 \le a < 1$).
* **Las 7 indeterminaciones:**

  $$
  \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 0 \cdot \infty, \qquad \infty - \infty, \qquad 1^\infty, \qquad 0^0, \qquad \infty^0
  $$

### 8.2 Sucesiones de números reales

Una sucesión $(a_n)$ es una lista infinita de números $a_1, a_2, a_3, \dots$ Decimos que $\lim_{n\to\infty} a_n = L$ si, avanzando lo suficiente ($n \ge n_0$), los términos se acercan a $L$ tanto como queramos ($|a_n - L| < \varepsilon$).

**Los 4 trucos principales para calcular límites de sucesiones:**

1. **Cociente de potencias / infinitos:**
   Divide arriba y abajo por la mayor potencia del denominador, o compara qué crece más rápido cuando $n \to \infty$ (para $p > 0$ y $a > 1$):

   $$
   \ln n \;\ll\; n^p \;\ll\; a^n \;\ll\; n! \;\ll\; n^n
   $$

2. **Resta de raíces ($\infty - \infty$):**
   Multiplica y divide por el conjugado ($\sqrt{A} - \sqrt{B} \to \frac{A - B}{\sqrt{A} + \sqrt{B}}$).

3. **Teorema del emparedado (sándwich):**
   Si $b_n \le a_n \le c_n$ y tanto $b_n$ como $c_n$ tienden a $L$, entonces $a_n \to L$. Muy útil cuando aparece $\sin(n)$ o $(-1)^n$ (acotados entre $-1$ y $1$) multiplicado por algo que tiende a $0$.

4. **Límites del número $e$ (indeterminación $1^\infty$):**
   Recuerda que $\lim_{n\to\infty} \left(1 + \frac{1}{u_n}\right)^{u_n} = e$ si $|u_n| \to \infty$. En la práctica, siempre que veas $a_n \to 1$ y $b_n \to \pm\infty$, usa esta fórmula directa:

   $$
   \lim_{n\to\infty} a_n^{b_n} = \exp\!\left(\lim_{n\to\infty} b_n\,(a_n - 1)\right)
   $$

### 8.3 Método de inducción matemática

Sirve para demostrar que una fórmula o desigualdad $P(n)$ vale para **todos** los naturales $n \ge n_0$. Funciona como tirar una fila infinita de fichas de dominó:

1. **Caso base:** Comprueba a mano que la primera ficha cae ($P(n_0)$ es cierta, normalmente $n_0 = 1$).
2. **Hipótesis de inducción (HI):** Supón que la ficha $k$ cae (das por cierta $P(k)$).
3. **Paso inductivo:** Demuestra que, si cae la $k$, empuja a la $k+1$ (prueba $P(k+1)$ usando obligatoriamente la HI).

***

## Capítulo 9: Funciones de una Variable, Límites y Continuidad

### 9.1 Propiedades de las funciones y Función Inversa

Dada una función $f: D \subset \mathbb{R} \to \mathbb{R}$:

* **Inyectiva:** cada valor de salida viene de un único $x$ ($f(x_1) = f(x_2) \implies x_1 = x_2$). Gráficamente, ninguna recta horizontal corta la gráfica dos veces. *(Truco: si es estrictamente creciente o decreciente, es automáticamente inyectiva).*
* **Suprayectiva:** cubre todo el codominio ($\text{Im}(f) =$ codominio).
* **Biyectiva:** es inyectiva y suprayectiva a la vez (solo entonces tiene inversa global).
* **Composición $(g \circ f)(x) = g(f(x))$:** primero actúa $f$ y luego $g$ sobre el resultado.

#### Cómo calcular la función inversa $f^{-1}$ (Sección 9.1, Ejemplo 9.7)

1. Comprueba que $f$ es inyectiva en su dominio (p. ej., si el dominio es un intervalo, viendo que $f'(x) > 0$ o $f'(x) < 0$).
2. Apunta su dominio real: el **dominio de $f^{-1}$ es la imagen de $f$** ($\text{Dom}(f^{-1}) = \text{Im}(f)$).
3. Escribe $y = f(x)$ y **despeja $x$** en función de $y$. Si te piden escribirla como $f^{-1}(x)$, cambia al final $y$ por $x$.

:::note[Ejemplo real de Examen (Febrero 2026, Modelo B — Ej. 3.i)]
Sea $f(x) = \sqrt{x - 2} + 1$ para $x \ge 2$.

* Como $\sqrt{x-2} \ge 0$, entonces $f(x) \ge 1$. Por tanto, $\text{Dom}(f^{-1}) = \text{Im}(f) = [1, +\infty)$.

* Despejamos $x$ de $y = \sqrt{x-2} + 1$:

  $$
  y - 1 = \sqrt{x - 2} \implies (y - 1)^2 = x - 2 \implies x = (y - 1)^2 + 2
  $$

* Resultado: $f^{-1}(x) = (x - 1)^2 + 2$ definida para $x \in [1, +\infty)$.

:::

### 9.2 Límites y Asíntotas

* **Límites laterales:** Existe $\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L$.
* **Caracterización por sucesiones (Proposición 9.3):** $\lim_{x\to a} f(x) = L$ si y solo si para cualquier sucesión $x_n \to a$ ($x_n \neq a$) se cumple $f(x_n) \to L$. *(Muy útil para probar que un límite **no existe**: basta encontrar dos sucesiones que den resultados distintos).*
* **Infinitésimos equivalentes** (solo válidos multiplicando/dividiendo cuando $u(x) \to 0$):

  $$
  \sin u \sim u, \qquad \tan u \sim u, \qquad 1 - \cos u \sim \frac{u^2}{2}, \qquad e^u - 1 \sim u, \qquad \ln(1+u) \sim u
  $$

#### Resumen de Asíntotas de $y = f(x)$

| Tipo de asíntota | Cuándo aparece                                                             | Ecuación                                                                                                         |
| :--------------- | :------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| **Vertical**     | Algún límite lateral en $x = a$ da $+\infty$ o $-\infty$                   | $x = a$                                                                                                          |
| **Horizontal**   | $\lim_{x \to +\infty} f(x) = L$ (o cuando $x \to -\infty$), con $L$ finito | $y = L$                                                                                                          |
| **Oblicua**      | No hay horizontal en ese infinito y existen finitos $m \neq 0$ y $n$       | $y = mx + n$, donde $m = \lim\limits_{x\to\pm\infty}\frac{f(x)}{x}$ y $n = \lim\limits_{x\to\pm\infty}(f(x)-mx)$ |

### 9.3 Continuidad y Teoremas de Existencia

Una función es **continua** en $a$ cuando no hay saltos ni agujeros: $\lim_{x\to a} f(x) = f(a)$.

* **Tipos de discontinuidad en $a$:**
  * *Evitable:* existe el límite finito $L$, pero $f(a)$ no existe o vale distinto de $L$ (un "agujero").
  * *Salto finito:* existen los dos límites laterales finitos, pero son distintos.
  * *Esencial / Salto infinito:* al menos un límite lateral es $\pm\infty$ o no existe (por ejemplo $\sin(1/x)$ en $0$).

:::note[Los 2 teoremas estrella de funciones continuas]


1. **Teorema de Bolzano (buscar raíces):** Si $f$ es continua en $[a, b]$ y cambia de signo en los extremos ($f(a)\cdot f(b) < 0$), entonces **corta al eje $X$ al menos una vez** en $(a, b)$ ($\exists c \in (a, b) : f(c) = 0$).
   * *¿Cuándo es raíz única?* Si además $f$ es estrictamente monótona (p. ej. $f'(x) > 0$ o $f'(x) < 0$ en $(a, b)$).
2. **Teorema de Weierstrass (Teorema 9.6 — optimizar):** Si $f$ es continua en un intervalo compacto $[a, b]$, entonces **$f$ alcanza seguro su máximo absoluto y su mínimo absoluto** dentro de $[a, b]$.

:::

***

## Capítulo 10: Derivadas y Polinomio de Taylor

### 10.1 Derivada, Diferenciabilidad y Derivada de la Inversa

La derivada $f'(a)$ mide la **pendiente** de la recta tangente a la gráfica en el punto $(a, f(a))$:

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h} \qquad \text{(recta tangente: } y = f(a) + f'(a)(x - a)\text{)}
$$

* **¿Cuándo es derivable en un punto de empalme o valor absoluto? (Proposición 10.5):**
  $f$ es derivable en $a$ $\iff$ es **continua** en $a$ **y** las dos derivadas laterales $f'(a^-)$ y $f'(a^+)$ existen finitas y **coinciden**. *(Si hay un "pico" con distinta pendiente a izquierda y derecha, no es derivable ahí).*
* **Regla de la cadena:** $(g \circ f)'(x) = g'(f(x)) \cdot f'(x)$ *(se deriva "de fuera hacia dentro")*.
* **Derivada de la función inversa:** Si $y_0 = f(x_0)$ y $f'(x_0) \neq 0$:

  $$
  (f^{-1})'(y_0) = \frac{1}{f'(x_0)}
  $$

  *(En el examen también puedes despejar directamente $f^{-1}(y)$ y derivarla de forma normal).*

### 10.2 Teoremas fundamentales del Cálculo Diferencial

* **Teorema de Rolle:** Si $f$ es continua en $[a, b]$, derivable en $(a, b)$ y empieza y acaba a la misma altura ($f(a) = f(b)$), en algún punto interior $c \in (a, b)$ la tangente es horizontal: $f'(c) = 0$.

* **Teorema del Valor Medio (Lagrange):** Si $f$ es continua en $[a, b]$ y derivable en $(a, b)$, hay al menos un $c \in (a, b)$ cuya pendiente instantánea coincide con la pendiente media entre los extremos:

  $$
  f'(c) = \frac{f(b) - f(a)}{b - a}
  $$

* **Regla de L'Hôpital (para límites):**
  Si $f$ y $g$ son **derivables** en un entorno reducido de $a$ con **$g'(x) \neq 0$** en dicho entorno, $\lim_{x\to a} \frac{f(x)}{g(x)}$ presenta indeterminación $\frac{0}{0}$ o $\frac{\infty}{\infty}$, y existe $\lim_{x\to a} \frac{f'(x)}{g'(x)} = L$ (finito o $\pm\infty$), entonces el límite original también vale $L$. *(Ojo: si $\lim_{x\to a} \frac{f'(x)}{g'(x)}$ **no existe** —p. ej., oscila—, la regla **no decide**: el límite original puede existir igualmente).*
  * *Si da $0 \cdot \infty$:* reescribe $f \cdot g = \frac{f}{1/g}$ para pasarlo a $\frac{0}{0}$ o $\frac{\infty}{\infty}$.
  * *Si da $1^\infty, 0^0, \infty^0$:* toma logaritmo y calcula $\exp\!\big(\lim g \ln f\big)$.

### 10.3 Estudio completo: Monotonía, Extremos y Convexidad

1. **Crecimiento y decrecimiento en un intervalo (signo de $f'$):**
   * $f'(x) > 0 \implies f$ **creciente**.
   * $f'(x) < 0 \implies f$ **decreciente**.

2. **Dónde buscar los extremos en un intervalo $[a, b]$:**
   Haz siempre una lista con **todos** los candidatos:
   * Puntos críticos interiores donde $f'(x) = 0$.
   * Puntos interiores donde $f$ no sea derivable (picos).
   * Los dos bordes del intervalo: $a$ y $b$.

3. **Cómo clasificar un punto crítico $c$ ($f'(c) = 0$):**
   * **Por cambio de signo de $f'$:** de $+$ a $-$ es **máximo local**; de $-$ a $+$ es **mínimo local**.
   * **Por la segunda derivada $f''(c)$:** $f''(c) > 0 \implies$ **mínimo local estricto**; $f''(c) < 0 \implies$ **máximo local estricto**.
   * **¿Y si $f''(c) = 0$? (Teorema 10.12):** Sigue derivando hasta encontrar la primera derivada no nula $f^{(n)}(c) \neq 0$:
     * Si el orden $n$ es **impar**: **no es extremo** (es punto de inflexión con tangente horizontal).
     * Si el orden $n$ es **par**: es extremo ($>0$ mínimo local, $<0$ máximo local).

4. **Extremos globales (absolutos) en $[a, b]$:**
   Evalúa $f(x)$ en **todos** los candidatos de tu lista (críticos + picos + bordes $a, b$). El mayor valor es el **máximo global** y el menor es el **mínimo global**.

5. **Concavidad, Convexidad (en un intervalo) y Puntos de Inflexión (Teorema 10.6):**
   * $f''(x) \ge 0 \implies f$ **convexa** ($\cup$, forma de valle).
   * $f''(x) \le 0 \implies f$ **cóncava** ($\cap$, forma de montaña).
   * **Punto de inflexión:** punto donde cambia la curvatura (de $\cup$ a $\cap$ o al revés). Se busca resolviendo $f''(x) = 0$ y comprobando cambio de signo.

### 10.4 Teorema de Taylor y Resto de Lagrange

La idea del **Polinomio de Taylor** es muy sencilla: si $f$ es derivable $n$ veces en $x = a$, cerca de $a$ podemos imitar cualquier función complicada usando un polinomio $p_n(x)$ que tenga el mismo valor, la misma pendiente, la misma curvatura, etc. en $a$:

$$
p_n(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k
$$

#### ¿Cuánto error cometemos al aproximar? (Resto de Lagrange)

Si $f \in C^n([c, d])$ es **derivable $n+1$ veces** en $(c, d)$ y **$a \in [c, d]$**, entonces para cada $x \in [c, d]$ existe un punto intermedio $\xi$ entre $a$ y $x$ tal que $f(x) - p_n(x) = R_n(x)$:

$$
R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1} \implies |f(x) - p_n(x)| \le \frac{\max_{t \in [c, d]} |f^{(n+1)}(t)|}{(n+1)!}\,|x - a|^{n+1}
$$

**Desarrollos de Maclaurin ($a = 0$) que conviene tener a mano:**

* $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$
* $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$
* $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots$
* $\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \dots \quad (|x| < 1)$
* $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots \quad (-1 < x \le 1)$

:::note[Truco de Examen: Reescribir un polinomio en potencias de $(x - a)$]
Si te piden escribir un polinomio $p(x)$ de grado $n$ como $a_0 + a_1(x-a) + \dots + a_n(x-a)^n$, ese desarrollo **es exactamente su polinomio de Taylor de orden $n$ en $x = a$**: basta calcular $a_k = \frac{p^{(k)}(a)}{k!}$.
:::

***

## Capítulo 11: Métodos Numéricos

Cuando una ecuación $f(x) = 0$ no se puede despejar a mano (por ejemplo $x^3 - x - 1 = 0$ o $\cos x = x$), usamos algoritmos iterativos para aproximar la solución con calculadora.

### 11.1 Resolución aproximada de ecuaciones $f(x) = 0$

#### A. Método de la Bisección (seguro pero lento)

Parte de un intervalo $[a_0, b_0]$ donde $f$ es continua y cambia de signo ($f(a_0)f(b_0) < 0$):

1. Toma el punto medio: $c_k = \frac{a_k + b_k}{2}$.
2. Si $f(c_k) = 0$, encontraste la raíz exacta.
3. Si $f(a_k)\cdot f(c_k) < 0$, la raíz está en la mitad izquierda $[a_k, c_k]$; si no, en la mitad derecha $[c_k, b_k]$.

**Cota de error garantizada tras el paso $c_n$** (empezando en $c_0 = \frac{a_0+b_0}{2}$):

$$
|c_n - r| \le \frac{b_0 - a_0}{2^{n+1}}
$$

#### B. Método de Newton-Raphson (muy rápido)

Usa la recta tangente en un punto inicial $x_0$ cercano a la raíz (con $f'(x) \neq 0$) para saltar hacia el eje $X$:

$$
x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
$$

Tiene **convergencia cuadrática** (en cada iteración suele duplicar el número de decimales exactos), aunque puede fallar si $f'(x_n) = 0$ o si $x_0$ está mal elegido.

### 11.2 Derivación numérica: Diferencias Finitas

Si solo conoces valores de $f$ en puntos separados por un paso pequeño $h > 0$, puedes aproximar la derivada sustituyendo el límite por un cociente finito:

| Fórmula                         | Expresión                                             |          Precisión          |
| :------------------------------ | :---------------------------------------------------- | :-------------------------: |
| **Progresiva (hacia adelante)** | $f'(x) \approx \dfrac{f(x+h) - f(x)}{h}$              |            $O(h)$           |
| **Regresiva (hacia atrás)**     | $f'(x) \approx \dfrac{f(x) - f(x-h)}{h}$              |            $O(h)$           |
| **Centrada (1.ª derivada)**     | $f'(x) \approx \dfrac{f(x+h) - f(x-h)}{2h}$           | $O(h^2)$ *(la más precisa)* |
| **Centrada (2.ª derivada)**     | $f''(x) \approx \dfrac{f(x+h) - 2f(x) + f(x-h)}{h^2}$ |           $O(h^2)$          |

***

## 📌 Resumen rápido de la UD 4

* **Supremo/Ínfimo** son las cotas más ajustadas; solo son **máximo/mínimo** si pertenecen al conjunto.
* **Bolzano** garantiza raíces (por cambio de signo); **Weierstrass** garantiza extremos absolutos en $[a, b]$.
* Para extremos globales en $[a, b]$: compara $f$ en **críticos ($f'=0$) + no derivables + bordes $a, b$**.
* **Polinomio de Taylor** aproxima $f(x)$ cerca de $a$; el **Resto de Lagrange** acota el error máximo cometido.
* 👉 **Para practicar con ejercicios reales resueltos:** [Chuleta Ficha 04](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/04_calculo_1d_limites_derivadas_taylor_y_numerico).
