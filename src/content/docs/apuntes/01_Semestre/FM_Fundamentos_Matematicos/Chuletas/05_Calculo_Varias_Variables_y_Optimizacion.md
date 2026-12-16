---
title: 05_Calculo_Varias_Variables_y_Optimizacion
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

# 🌐 Ficha 05: Varias Variables, Regla de la Cadena, Taylor y Extremos

***

## Tipo 5.1 — Topología en R^k y Límites en varias variables

### 🧭 Guía paso a paso

1. **Topología de $A \subset \mathbb{R}^k$:**
   * **Interior ($\text{Int}(A)$):** puntos con alguna bola $B(\mathbf{a}, r) \subset A$ (desigualdades estrictas $<$).
   * **Frontera ($\partial A$):** puntos cuya bola siempre toca $A$ y $\mathbb{R}^k \setminus A$ (los bordes $=$).
   * **Clausura ($\overline{A}$):** $A \cup \partial A$.
   * **Abierto:** $A = \text{Int}(A)$ (sin borde); **Cerrado:** $\partial A \subset A$ (incluye todo el borde); **Acotado:** cabe en una bola $B(\mathbf{0}, R)$; **Compacto:** **cerrado y acotado**.
2. **Límites $\lim_{(x,y)\to(a,b)} f(x,y)$:**
   * **Para probar que NO existe:** prueba **límites iterados** (si son distintos $\implies$ no existe) o **trayectorias** $y - b = m(x - a)$ / $y - b = m(x - a)^2$ (si el límite depende de $m \implies$ **no existe**).
   * **Para probar que SÍ existe:** acota $|f(x,y) - L| \le g(x,y) \to 0$ (por ej. $|0 \cdot \text{acotada}| \to 0$, o polares $x = a + r\cos\theta,\ y = b + r\sin\theta$ viendo que tiende a $L$ independientemente de $\theta$).

***

### ✅ Ejercicios resueltos (Tipo 5.1)

#### Resuelto A — Topología en $\mathbb{R}^2$ (modelo examen)

> **Conjunto:** $A = \{(x, y) \in \mathbb{R}^2 : 1 < x^2 + y^2 \le 4\}$.

* $\text{Int}(A) = \{(x,y) : 1 < x^2+y^2 < 4\}$.
* $\partial A = \{x^2+y^2 = 1\} \cup \{x^2+y^2 = 4\}$ (las dos circunferencias borde).
* $\overline{A} = \{(x,y) : 1 \le x^2+y^2 \le 4\}$.
* **Clasificación:** No es abierto (contiene el borde $x^2+y^2=4$), no es cerrado (le falta el borde $x^2+y^2=1$), **sí es acotado** ($A \subset B(\mathbf{0}, 3)$), luego **no es compacto** (para ser compacto ha de ser cerrado y acotado).

#### Resuelto B — Límite que SÍ existe por acotación (Febrero 2018, 2ª semana — Problema a.i)

> **Enunciado:** Deduzca $\lim_{(x,y)\to(0,0)} x^2 \ln(x^2) \cos\!\left(\frac{\pi}{xy}\right)$.

* Por L'Hôpital en 1D vimos (Tipo 4.2) que $\lim_{x\to 0} x^2 \ln(x^2) = 0$.
* Como $\left|\cos\!\left(\frac{\pi}{xy}\right)\right| \le 1$ está acotada para todo $(x,y)$ con $xy \neq 0$:
  $0 \le \left|x^2 \ln(x^2) \cos\!\left(\frac{\pi}{xy}\right)\right| \le |x^2 \ln(x^2)| \xrightarrow{(x,y)\to(0,0)} 0 \implies \text{el límite es } 0$

#### Resuelto C — Límites que NO existen por trayectorias (modelos clásicos)

1. $f(x,y) = \dfrac{xy}{x^2+y^2}$ en $(0,0)$: por rectas $y = mx$, $\lim_{x\to 0} \frac{mx^2}{x^2(1+m^2)} = \frac{m}{1+m^2}$ (depende de $m \implies$ **no existe**).
2. $f(x,y) = \dfrac{x^2 y}{x^4 + y^2}$ en $(0,0)$: por rectas $y = mx$ da $0$; ¡cuidado!, probamos parábolas $y = mx^2$: $\lim_{x\to 0}\frac{mx^4}{x^4(1+m^2)} = \frac{m}{1+m^2}$ (depende de $m \implies$ **no existe**).

***

## Tipo 5.2 — Derivadas parciales, orden superior, direccional y plano tangente

### 🧭 Guía paso a paso

1. **Derivadas parciales por definición en un punto problema $(0,0)$:**
   $D_1 f(0,0) = \lim_{t \to 0} \frac{f(t, 0) - f(0, 0)}{t}, \qquad D_2 f(0,0) = \lim_{t \to 0} \frac{f(0, t) - f(0, 0)}{t}$
2. **Derivadas de orden superior $D_{i_1 i_2 \dots i_r} f$:** Deriva sucesivamente respecto a las variables indicadas en orden. Si es $C^r$, el orden de las derivadas cruzadas no altera el resultado (Teorema de Schwarz).
3. **Derivada direccional / según vector $\mathbf{v}$ (cuando $f$ es diferenciable):**
   * **Según vector $\mathbf{v}$ (Prop. 14.5):** $D_{\mathbf{v}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{v} = v_1 D_1 f(\mathbf{a}) + \dots + v_k D_k f(\mathbf{a})$.
   * **Formal con vector unitario (Def. 14.1):** si $\|\mathbf{v}\| \neq 1$, normalizar $\mathbf{u} = \frac{\mathbf{v}}{\|\mathbf{v}\|}$ y usar $D_{\mathbf{u}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{u}$. *(En examen, si $\|\mathbf{v}\| \neq 1$, indica explícitamente si normalizas o no; ambos criterios se han aceptado en Sept 2026).*
4. **Plano tangente a $z = f(x, y)$ en $(a, b, f(a, b))$:**
   $z = f(a, b) + D_1 f(a, b)(x - a) + D_2 f(a, b)(y - b)$

***

### ✅ Ejercicios resueltos (Tipo 5.2)

#### Resuelto A — Parciales por definición en función a trozos (Febrero 2018, 1ª semana — Problema b.i)

> **Enunciado:** $f(x,y) = \dfrac{xy(x^2-y^2)}{x^2+y^2}$ si $(x,y)\neq(0,0)$, y $f(0,0)=0$. Calcule $D_1 f(0,0)$ y $D_2 f(0,0)$.

$D_1 f(0,0) = \lim_{t\to 0} \frac{f(t,0) - f(0,0)}{t} = \lim_{t\to 0} \frac{0 - 0}{t} = 0, \qquad D_2 f(0,0) = \lim_{t\to 0} \frac{f(0,t) - f(0,0)}{t} = \lim_{t\to 0} \frac{0 - 0}{t} = 0$

#### Resuelto B — Derivada parcial de orden superior (Febrero 2023, Modelo A — Ej. 4.i)

> **Enunciado:** $F(x,y) = e^{7x - 2y}$. Calcule $D_{12121} F(1, -1)$.

Cada derivada respecto a $x_1 = x$ multiplica por $7$ y cada derivada respecto a $x_2 = y$ multiplica por $-2$. Como hay $3$ derivadas respecto a $x_1$ y $2$ respecto a $x_2$:
$D_{12121} F(x, y) = 7^3 (-2)^2 e^{7x-2y} = 343 \cdot 4\, e^{7x-2y} = 1372 e^{7x-2y} \implies D_{12121} F(1, -1) = 1372 e^9$

#### Resuelto C — Derivada direccional (Septiembre 2026, Modelo A — Ej. 4.i)

> **Enunciado:** $G(x,y) = 1 + \sqrt{2x^2 + y^3}$. Calcule la derivada direccional en $\mathbf{a} = (1, 1)$ según $\mathbf{v} = (1, -1)$.

1. Gradiente en $(1, 1)$:
   $D_1 G(x,y) = \frac{2x}{\sqrt{2x^2+y^3}} \implies D_1 G(1,1) = \frac{2}{\sqrt{3}}, \qquad D_2 G(x,y) = \frac{3y^2}{2\sqrt{2x^2+y^3}} \implies D_2 G(1,1) = \frac{3}{2\sqrt{3}} = \frac{\sqrt{3}}{2}$
2. Aplicando Prop. 14.5:
   * **Sin normalizar $\mathbf{v} = (1,-1)$:** $D_{\mathbf{v}} G(1,1) = \frac{2}{\sqrt{3}}\cdot 1 + \frac{\sqrt{3}}{2}\cdot(-1) = \frac{2\sqrt{3}}{3} - \frac{\sqrt{3}}{2} = \dfrac{\sqrt{3}}{6}$.
   * **Normalizando $\mathbf{u} = \frac{1}{\sqrt{2}}(1,-1)$ (Def. 14.1):** $D_{\mathbf{u}} G(1,1) = \dfrac{1}{\sqrt{2}} \cdot \dfrac{\sqrt{3}}{6} = \dfrac{\sqrt{3}}{6\sqrt{2}} = \dfrac{\sqrt{6}}{12}$.

#### Resuelto D — Encontrar direcciones unitarias con $D_{\mathbf{v}} f(\mathbf{a}) = 1$ (Febrero 2020, Modelo B — Ej. 4.i)

> **Enunciado:** Encuentre las direcciones $\mathbf{v}=(v_1,v_2)$ ($\|\mathbf{v}\|=1$) tales que la derivada direccional de $f(x,y) = x^2 + \sin(xy)$ en $(1, 0)$ valga $1$.

1. $\nabla f(x,y) = (2x + y\cos(xy),\ x\cos(xy))^T \implies \nabla f(1,0) = (2,\ 1)^T$.
2. Condiciones: $2v_1 + v_2 = 1$ y $v_1^2 + v_2^2 = 1$. Sustituyendo $v_2 = 1 - 2v_1$:
   $v_1^2 + (1 - 2v_1)^2 = 1 \iff 5v_1^2 - 4v_1 = 0 \implies v_1 = 0 \text{ o } v_1 = \frac{4}{5}$
   * Si $v_1 = 0 \implies v_2 = 1 \implies \mathbf{v} = (0, 1)$.
   * Si $v_1 = \frac{4}{5} \implies v_2 = -\frac{3}{5} \implies \mathbf{v} = \left(\frac{4}{5}, -\frac{3}{5}\right)$.

#### Resuelto E — Plano tangente (Septiembre 2025, Modelo A — Ej. 4.i)

> **Enunciado:** Calcule el plano tangente a $f(x,y) = \ln(x - 2y)$ en $(3, 1, 0)$.

* $f(3,1) = \ln(1) = 0$, $\ D_1 f(3,1) = \left.\frac{1}{x-2y}\right|_{(3,1)} = 1$, $\ D_2 f(3,1) = \left.\frac{-2}{x-2y}\right|_{(3,1)} = -2$.
* **Plano tangente:** $z = 0 + 1(x - 3) - 2(y - 1) \iff x - 2y - z - 1 = 0$ (o $z = x - 2y - 1$).

***

## Tipo 5.3 — Regla de la Cadena (jacobianos, EDPs e integrales)

### 🧭 Guía paso a paso (Proposición 14.4)

* Para $\mathbf{f} = \mathbf{g} \circ \mathbf{h}$ ($\mathbb{R}^k \xrightarrow{\mathbf{h}} \mathbb{R}^p \xrightarrow{\mathbf{g}} \mathbb{R}^m$):
  $\mathbf{f}'(\mathbf{a}) = \mathbf{g}'(\mathbf{h}(\mathbf{a})) \cdot \mathbf{h}'(\mathbf{a}) \in \mathcal{M}_{m \times k}$
  Recuerda: en la **fila $i$** de cada jacobiana van las parciales de la **componente $i$**.
* Si $h(x, y, z) = f(u(x,y,z),\, v(x,y,z))$ con $f: \mathbb{R}^2 \to \mathbb{R}$ genérica:
  $D_i h = D_1 f(u, v)\cdot D_i u + D_2 f(u, v)\cdot D_i v$

***

### ✅ Ejercicios resueltos (Tipo 5.3)

#### Resuelto A — Jacobiana de composición en un punto (Septiembre 2026, Modelo A — Ej. 3.ii)

> **Enunciado:** $\mathbf{h}(x,y) = (x^2+y,\ x-y,\ 2y)$, $g(x,y,z) = \dfrac{1}{x+2y-z+5}$. Calcule la jacobiana de $f = g \circ \mathbf{h}$ en $(1, 2)$.

1. $\mathbf{h}(1,2) = (3, -1, 4)$ y $\mathbf{h}'(1,2) = \left.\begin{pmatrix} 2x & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix}\right|_{(1,2)} = \begin{pmatrix} 2 & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix}$.
2. $g'(3,-1,4) = \left.\dfrac{-1}{(x+2y-z+5)^2}(1,\ 2,\ -1)\right|_{(3,-1,4)} = -\dfrac{1}{2^2}(1,\ 2,\ -1) = \left(-\frac{1}{4},\ -\frac{1}{2},\ \frac{1}{4}\right)$.
3. Producto matricial:
   $f'(1,2) = g'(\mathbf{h}(1,2))\,\mathbf{h}'(1,2) = \left(-\frac{1}{4},\ -\frac{1}{2},\ \frac{1}{4}\right)\begin{pmatrix} 2 & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix} = \left(-1,\ \frac{3}{4}\right)$

#### Resuelto B — Identidad en derivadas parciales (PEC 2024-25 — Ej. 4.ii)

> **Enunciado:** Dada $f: \mathbb{R}^2 \to \mathbb{R}$ diferenciable y $h(x,y,z) = f\!\left(\frac{y-x}{xy},\ \frac{z-x}{zx}\right)$, pruebe $x^2 D_1 h + y^2 D_2 h + z^2 D_3 h = 0$.

Sea $u = \frac{y-x}{xy} = \frac{1}{x} - \frac{1}{y}$ y $v = \frac{z-x}{zx} = \frac{1}{x} - \frac{1}{z}$:

* $D_1 h = -\frac{1}{x^2} D_1 f(u,v) - \frac{1}{x^2} D_2 f(u,v)$
* $D_2 h = \frac{1}{y^2} D_1 f(u,v) + 0$
* $D_3 h = 0 + \frac{1}{z^2} D_2 f(u,v)$
  Sustituyendo:
  $x^2 D_1 h + y^2 D_2 h + z^2 D_3 h = (-D_1 f - D_2 f) + D_1 f + D_2 f = 0$

#### Resuelto C — Derivada direccional de integral en $(x,y)$ (Febrero 2025, Modelo B — Ej. 3.ii)

> **Enunciado:** $g(x,y) = \int_0^{x-2y+2} (2s-1)^2 ds$. Calcule la derivada en $\mathbf{a}=(1,0)$ según $\mathbf{v}=(1,-1)$.

Escribimos $g(x,y) = H(u(x,y))$ con $H(t) = \int_0^t (2s-1)^2 ds$ ($H'(t) = (2t-1)^2$ por 1er TFC) y $u(x,y) = x - 2y + 2$:

* En $(1,0)$, $u(1,0) = 3 \implies H'(3) = (2\cdot 3 - 1)^2 = 25$.
* $\nabla g(1,0) = H'(3)\nabla u(1,0) = 25\cdot (1, -2)^T = (25, -50)^T$.
* Según $\mathbf{v} = (1, -1)$: $D_{\mathbf{v}} g(1,0) = 25(1) + (-50)(-1) = 75$ *(normalizada: $\frac{75}{\sqrt{2}}$)*.

***

## Tipo 5.4 — Matriz Hessiana, Formas Cuadráticas y Taylor en varias variables

### 🧭 Guía paso a paso

1. **Matriz Hessiana:** $\nabla^2 f(\mathbf{a}) = \begin{pmatrix} D_{11}f(\mathbf{a}) & D_{12}f(\mathbf{a}) \\ D_{21}f(\mathbf{a}) & D_{22}f(\mathbf{a}) \end{pmatrix}$ (en general $k\times k$, simétrica si es $C^2$).
2. **Clasificar forma cuadrática $Q(\mathbf{x}) = \mathbf{x}^T H \mathbf{x}$:**
   * **Por autovalores de $H$:** todos $>0$ (Def. Pos.), todos $\ge 0$ (Semidef. Pos.), todos $<0$ (Def. Neg.), todos $\le 0$ (Semidef. Neg.), signos opuestos (Indefinida).
   * **Por menores principales dominantes $\Delta_1, \dots, \Delta_k$ (Teorema 15.2):**
     * $\Delta_i > 0\ \forall i \implies$ **Def. Positiva**.
     * $(-1)^i\Delta_i > 0$ ($\Delta_1 < 0,\ \Delta_2 > 0,\ \Delta_3 < 0 \dots$) $\implies$ **Def. Negativa**.
     * $\Delta_k \neq 0$ sin seguir ninguno de los dos patrones $\implies$ **Indefinida**.
3. **Taylor de orden 2 en $(a, b)$:**
   $p_2(x, y) = f(a, b) + D_1 f(a, b)(x - a) + D_2 f(a, b)(y - b) + \frac{1}{2}D_{11}f(a,b)(x-a)^2 + D_{12}f(a,b)(x-a)(y-b) + \frac{1}{2}D_{22}f(a,b)(y-b)^2$

***

### ✅ Ejercicios resueltos (Tipo 5.4)

#### Resuelto A — Matriz Hessiana (Febrero 2026, Modelo B — Ej. 4.i)

> **Enunciado:** Calcule la matriz Hessiana de $G(x,y) = \dfrac{1}{1+x^2+y}$ en $\mathbf{a} = (1, 1)$.

* $D_1 G = \dfrac{-2x}{(1+x^2+y)^2}$, $\quad D_2 G = \dfrac{-1}{(1+x^2+y)^2}$.
* $D_{11} G = \dfrac{6x^2-2y-2}{(1+x^2+y)^3}$, $\quad D_{12} G = \dfrac{4x}{(1+x^2+y)^3}$, $\quad D_{22} G = \dfrac{2}{(1+x^2+y)^3}$.
* Evaluando en $(1,1)$ ($1+x^2+y = 3,\ 3^3 = 27$):
  $\nabla^2 G(1,1) = \begin{pmatrix} \frac{2}{27} & \frac{4}{27} \\ \frac{4}{27} & \frac{2}{27} \end{pmatrix}$
  *(Nota: $\Delta_1 = \frac{2}{27} > 0$, $\Delta_2 = \frac{4-16}{729} < 0 \implies$ forma cuadrática indefinida).*

#### Resuelto B — Polinomio de Taylor de orden 2 en $\mathbb{R}^2$ (PEC 2024-25 — Ej. 4.i)

> **Enunciado:** Calcule el polinomio de Taylor de orden 2 de $f(x,y) = \dfrac{1}{1+2x+3y}$ en $(1, 0)$.

En $(1,0)$, $1+2x+3y = 3$:

* $f(1,0) = \frac{1}{3}$, $\quad D_1 f(1,0) = \left.\frac{-2}{(1+2x+3y)^2}\right|_{(1,0)} = -\frac{2}{9}$, $\quad D_2 f(1,0) = \left.\frac{-3}{(1+2x+3y)^2}\right|_{(1,0)} = -\frac{1}{3}$.
* $D_{11}f(1,0) = \frac{8}{27}$, $\quad D_{12}f(1,0) = \frac{12}{27} = \frac{4}{9}$, $\quad D_{22}f(1,0) = \frac{18}{27} = \frac{2}{3}$.
  $p_2(x,y) = \frac{1}{3} - \frac{2}{9}(x-1) - \frac{1}{3}y + \frac{4}{27}(x-1)^2 + \frac{4}{9}(x-1)y + \frac{1}{3}y^2$

#### Resuelto C — Desarrollo exacto de polinomio en potencias de $(x+1)^k y^l$ (PEC 2023-24 — Ej. 4.i)

> **Enunciado:** Exprese $f(x,y) = x^3 - 2x^2y + y^3$ en potencias de $(x+1)^k y^l$.

Es el Taylor de orden 3 centrado en $(-1, 0)$ ($f(-1,0)=-1,\ D_1 f=3,\ D_2 f=-2,\ D_{11}f=-6,\ D_{12}f=4,\ D_{22}f=0,\ D_{111}f=6,\ D_{112}f=-4,\ D_{122}f=0,\ D_{222}f=6$):
$f(x,y) = -1 + 3(x+1) - 2y - 3(x+1)^2 + 4(x+1)y + (x+1)^3 - 2(x+1)^2 y + y^3$

***

## Tipo 5.5 — Extremos relativos y Convexidad en varias variables

### 🧭 Guía paso a paso (Teorema 15.3)

1. **Puntos críticos:** Resuelve el sistema $\nabla f(\mathbf{x}) = \mathbf{0}$ (todas las derivadas parciales $= 0$).
2. **Clasificación en cada punto crítico $\mathbf{a}$ en $\mathbb{R}^2$** usando $\Delta_1 = D_{11}f(\mathbf{a})$ y $\Delta_2 = \det \nabla^2 f(\mathbf{a})$:
   * $\Delta_1 > 0,\ \Delta_2 > 0 \implies$ **Mínimo local estricto**.
   * $\Delta_1 < 0,\ \Delta_2 > 0 \implies$ **Máximo local estricto**.
   * $\Delta_2 < 0 \implies$ **Punto de silla** (no es extremo).
   * $\Delta_2 = 0 \implies$ **No decide** (estudiar directamente el signo de $f(\mathbf{x}) - f(\mathbf{a})$ por rectas o curvas).
3. **Convexidad / Concavidad y extremos globales:** Si $\nabla^2 f(\mathbf{x})$ es semidefinida positiva en todo un abierto convexo (ej. $\mathbb{R}^2$), $f$ es **convexa** y todo mínimo local es **mínimo global**.

***

### ✅ Ejercicios resueltos (Tipo 5.5)

#### Resuelto A — Extremos trigonométricos en abierto (Febrero 2022, Modelo A — Ej. 4.i)

> **Enunciado:** Halle máximos y mínimos relativos de $f(x,y) = \sin x + \sin y + \sin(x+y)$ en $M = \{(x,y) : 0<x<\pi,\ 0<y<\pi\}$.

1. $\nabla f(x,y) = \mathbf{0} \implies \begin{cases} \cos x + \cos(x+y) = 0 \\ \cos y + \cos(x+y) = 0 \end{cases} \implies \cos x = \cos y$. En $(0, \pi)$ el coseno es inyectivo $\implies x = y$.
2. Sustituyendo $y=x$: $\cos x + \cos(2x) = 0 \iff 2\cos^2 x + \cos x - 1 = 0 \implies \cos x = \frac{1}{2}$ o $\cos x = -1$.
   En $(0,\pi)$, única solución: $\cos x = \frac{1}{2} \implies x = y = \frac{\pi}{3}$. Único punto crítico: $\left(\frac{\pi}{3}, \frac{\pi}{3}\right)$.
3. Hessiana en $\left(\frac{\pi}{3}, \frac{\pi}{3}\right)$:
   $\nabla^2 f\!\left(\frac{\pi}{3},\frac{\pi}{3}\right) = \begin{pmatrix} -\sin\frac{\pi}{3}-\sin\frac{2\pi}{3} & -\sin\frac{2\pi}{3} \\ -\sin\frac{2\pi}{3} & -\sin\frac{\pi}{3}-\sin\frac{2\pi}{3} \end{pmatrix} = \begin{pmatrix} -\sqrt{3} & -\frac{\sqrt{3}}{2} \\ -\frac{\sqrt{3}}{2} & -\sqrt{3} \end{pmatrix}$
   $\Delta_1 = -\sqrt{3} < 0$, $\Delta_2 = 3 - \frac{3}{4} = \frac{9}{4} > 0 \implies$ **Definida negativa $\implies \left(\frac{\pi}{3}, \frac{\pi}{3}\right)$ es máximo local estricto**.

#### Resuelto B — Función cuadrática convexa: mínimo local y global (Febrero 2020, Modelo B — Ej. 4.ii)

> **Enunciado:** Determine los máximos y mínimos locales de $f(x,y) = x^2 - xy + 2y^2 - 5x + 6y - 9$.

1. $\nabla f = \mathbf{0} \implies \begin{cases} 2x - y - 5 = 0 \\ -x + 4y + 6 = 0 \end{cases} \implies (x,y) = (2, -1)$.
2. $\nabla^2 f(x,y) = \begin{pmatrix} 2 & -1 \\ -1 & 4 \end{pmatrix}$ constante en todo $\mathbb{R}^2$: $\Delta_1 = 2 > 0$, $\Delta_2 = 7 > 0 \implies$ definida positiva $\implies$ **$(2,-1)$ es mínimo local estricto** (y como $f$ es convexa en todo $\mathbb{R}^2$, es **mínimo global**).

#### Resuelto C — Caso dudoso con Hessiana nula (PEC 2023-24 — Ej. 4.ii)

> **Enunciado:** Estudie los puntos críticos de $f(x,y) = x^3 - 2x^2y + y^3$.

1. $\nabla f = (3x^2 - 4xy,\ -2x^2 + 3y^2) = (0,0)$. Si $x \neq 0$, de la 1ª $y = \frac{3}{4}x$, y en la 2ª $(-2 + \frac{27}{16})x^2 = -\frac{5}{16}x^2 = 0 \implies x = 0 \implies y = 0$. Único punto crítico: $(0,0)$.
2. $\nabla^2 f(0,0) = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} \implies$ **no decide**.
3. Estudiamos sobre la recta $y = 0$: $f(x, 0) = x^3$. Para $x = \frac{1}{n} > 0$, $f(\frac{1}{n},0) = \frac{1}{n^3} > 0 = f(0,0)$; para $x = -\frac{1}{n} < 0$, $f(-\frac{1}{n},0) = -\frac{1}{n^3} < 0 = f(0,0)$. Luego **$(0,0)$ es punto de silla**.
