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

# Ficha 05: Varias Variables, Regla de la Cadena, Taylor y Extremos

***

## Tipo 5.1 — Derivadas parciales, orden superior, direccional y plano tangente

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule la derivada direccional / según el vector `v`", "calcule el plano tangente", "calcule la derivada parcial `D_{12121} F`", "encuentre las direcciones con `D_v f = 1`".

### Receta paso a paso

1. **Derivada parcial por definición en un punto problema $(0,0)$:**
   $D_1 f(0,0) = \lim_{t\to 0}\frac{f(t,0)-f(0,0)}{t}, \qquad D_2 f(0,0) = \lim_{t\to 0}\frac{f(0,t)-f(0,0)}{t}$
2. **Atajo clave de examen (norma euclídea):**
   $\boxed{\nabla\!\left(\sqrt{x^2 + y^2}\right) = \left(\frac{x}{\sqrt{x^2+y^2}},\ \frac{y}{\sqrt{x^2+y^2}}\right)}, \qquad \text{en general } \nabla(\|\mathbf{x}\|) = \frac{\mathbf{x}}{\|\mathbf{x}\|} \quad (\mathbf{x} \neq \mathbf{0})$
3. **Derivadas de orden superior $D_{i_1 \dots i_r} f$:** deriva sucesivamente según cada índice. Si $f$ es $C^r$, el orden de las cruzadas no altera el resultado (Teorema de Schwarz).
4. **Derivada direccional / según vector $\mathbf{v}$ (cuando $f$ es diferenciable en $\mathbf{a}$):**
   * **Sin normalizar (Proposición 14.5):** $\boxed{D_{\mathbf{v}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{v} = v_1 D_1 f(\mathbf{a}) + \dots + v_k D_k f(\mathbf{a})}$.
   * **Normalizando (Definición 14.1):** si $\|\mathbf{v}\| \neq 1$, toma $\mathbf{u} = \frac{\mathbf{v}}{\|\mathbf{v}\|}$ y usa $D_{\mathbf{u}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{u}$.
   * *Criterio de examen (Septiembre 2026):* si el vector $\mathbf{v}$ no tiene norma $1$, **indica explícitamente** qué criterio aplicas; se han aceptado ambas respuestas razonándolas (y si quieres asegurar, añade la otra en una línea).
5. **Plano tangente a $z = f(x, y)$ en $(a, b, f(a, b))$ (Definición 14.5):**
   $\boxed{z = f(a, b) + D_1 f(a, b)(x - a) + D_2 f(a, b)(y - b)}$

***

### Ejercicios de examen resueltos (Tipo 5.1)

#### Resuelto A — Derivada direccional con norma euclídea (Febrero 2026, Modelo A — Ej. 4.i)

> **Enunciado:** $G(x, y) = \dfrac{1}{1 + \sqrt{x^2 + y^2}}$. Calcule la derivada direccional en $\mathbf{a} = (2, 3)$ según $\mathbf{v} = (1, -1)$. *(Análogo a Febrero 2023, Modelo B — Ej. 4.i.)*

1. Usamos el atajo $\frac{\partial}{\partial x}\sqrt{x^2+y^2} = \frac{x}{\sqrt{x^2+y^2}}$ y la regla de la cadena sobre $u^{-1}$ ($-u^{-2}u'$):
   $D_1 G(x,y) = \frac{-x}{\sqrt{x^2+y^2}\,(1 + \sqrt{x^2+y^2})^2}, \qquad D_2 G(x,y) = \frac{-y}{\sqrt{x^2+y^2}\,(1 + \sqrt{x^2+y^2})^2}$
2. En $(2, 3)$, $\sqrt{x^2+y^2} = \sqrt{13}$:
   $\nabla G(2, 3) = \frac{1}{\sqrt{13}\,(1 + \sqrt{13})^2}\,(-2,\ -3)^T$
3. Producto escalar con $\mathbf{v} = (1, -1)$:
   * **Según $\mathbf{v}$ (Prop. 14.5):** $D_{\mathbf{v}} G(2, 3) = \dfrac{(-2)(1) + (-3)(-1)}{\sqrt{13}\,(1 + \sqrt{13})^2} = \dfrac{1}{\sqrt{13}\,(1 + \sqrt{13})^2}$.
   * **Normalizando $\mathbf{u} = \frac{1}{\sqrt{2}}(1, -1)$ (Def. 14.1):** $D_{\mathbf{u}} G(2, 3) = \dfrac{1}{\sqrt{26}\,(1 + \sqrt{13})^2}$.

#### Resuelto B — Derivada direccional con raíz (Septiembre 2026, Modelo A — Ej. 4.i)

> **Enunciado:** $G(x, y) = 1 + \sqrt{2x^2 + y^3}$. Calcule la derivada direccional en $\mathbf{a} = (1, 1)$ según $\mathbf{v} = (1, -1)$.

1. Gradiente en $(1, 1)$:
   $D_1 G(1,1) = \left.\frac{2x}{\sqrt{2x^2+y^3}}\right|_{(1,1)} = \frac{2}{\sqrt{3}}, \qquad D_2 G(1,1) = \left.\frac{3y^2}{2\sqrt{2x^2+y^3}}\right|_{(1,1)} = \frac{3}{2\sqrt{3}} = \frac{\sqrt{3}}{2}$
2. Aplicando $\mathbf{v} = (1, -1)$:
   * **Prop. 14.5:** $D_{\mathbf{v}} G(1,1) = \frac{2}{\sqrt{3}} - \frac{\sqrt{3}}{2} = \frac{4 - 3}{2\sqrt{3}} = \frac{1}{2\sqrt{3}} = \dfrac{\sqrt{3}}{6}$.
   * **Normalizada (Def. 14.1):** $D_{\mathbf{u}} G(1,1) = \dfrac{1}{\sqrt{2}}\cdot\dfrac{\sqrt{3}}{6} = \dfrac{\sqrt{6}}{12}$.

#### Resuelto C — Plano tangente (Septiembre 2025, Modelo A — Ej. 4.i)

> **Enunciado:** Calcule el plano tangente a $f(x, y) = \ln(x - 2y)$ en $(3, 1, 0)$.

* $f(3,1) = \ln 1 = 0$, $\ D_1 f(3,1) = \left.\frac{1}{x-2y}\right|_{(3,1)} = 1$, $\ D_2 f(3,1) = \left.\frac{-2}{x-2y}\right|_{(3,1)} = -2$.
* **Plano tangente:** $z = 0 + 1(x - 3) - 2(y - 1) \iff x - 2y - z - 1 = 0$.

#### Resuelto D — Derivada parcial de orden superior (Febrero 2023, Modelo A — Ej. 4.i)

> **Enunciado:** $F(x, y) = e^{7x - 2y}$. Calcule $D_{12121} F(1, -1)$.

Hay $3$ derivadas respecto a $x_1 = x$ ($\times 7$ cada una) y $2$ respecto a $x_2 = y$ ($\times (-2)$ cada una):
$D_{12121} F(x, y) = 7^3 (-2)^2 e^{7x-2y} = 343 \cdot 4\, e^{7x-2y} = 1372 e^{7x-2y} \implies D_{12121} F(1, -1) = 1372 e^9$

#### Resuelto E — Direcciones unitarias con $D_{\mathbf{v}} f(\mathbf{a}) = 1$ (Febrero 2020, Modelo B — Ej. 4.i)

> **Enunciado:** Halle $\mathbf{v} = (v_1, v_2)$ con $\|\mathbf{v}\| = 1$ tales que $D_{\mathbf{v}} f(1, 0) = 1$ para $f(x, y) = x^2 + \sin(xy)$.

1. $\nabla f(1, 0) = (2x + y\cos(xy),\ x\cos(xy))^T|_{(1,0)} = (2, 1)^T$.
2. $2v_1 + v_2 = 1$ y $v_1^2 + v_2^2 = 1 \implies v_1^2 + (1 - 2v_1)^2 = 1 \iff 5v_1^2 - 4v_1 = 0 \implies v_1 = 0$ o $v_1 = \frac{4}{5}$.
   Soluciones: $\mathbf{v} = (0, 1)$ y $\mathbf{v} = \left(\frac{4}{5}, -\frac{3}{5}\right)$.

*(Nota — Parciales por definición en función a trozos, Febrero 2018: para $f(x,y) = \frac{xy(x^2-y^2)}{x^2+y^2}$ si $(x,y)\neq(0,0)$ y $f(0,0)=0$, se tiene $D_1 f(0,0) = \lim_{t\to 0}\frac{f(t,0)-0}{t} = 0$ y $D_2 f(0,0) = \lim_{t\to 0}\frac{f(0,t)-0}{t} = 0$.)*

***

## Tipo 5.2 — Regla de la Cadena (jacobianas, EDPs e integrales en (x, y))

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Determine la matriz jacobiana de la composición `f = g o h` en el punto...", "pruebe la identidad en derivadas parciales", "calcule la derivada de `g(x,y) = int_0^{u(x,y)} ... ds`".

### Receta paso a paso (Proposición 14.4)

* Para $\mathbf{f} = \mathbf{g} \circ \mathbf{h}$ ($\mathbb{R}^k \xrightarrow{\mathbf{h}} \mathbb{R}^p \xrightarrow{\mathbf{g}} \mathbb{R}^m$):
  $\boxed{\mathbf{f}'(\mathbf{a}) = \mathbf{g}'(\mathbf{h}(\mathbf{a})) \cdot \mathbf{h}'(\mathbf{a}) \in \mathcal{M}_{m \times k}}$
  En la **fila $i$** de cada jacobiana van las derivadas parciales de la **componente $i$**.
  *(Si la composición es sencilla, puedes sustituir $\mathbf{h}$ dentro de $\mathbf{g}$ y derivar directamente para comprobar.)*
* Para $h(x, y, z) = f(u(x,y,z),\ v(x,y,z))$ con $f: \mathbb{R}^2 \to \mathbb{R}$ genérica:
  $D_i h = D_1 f(u, v)\, D_i u + D_2 f(u, v)\, D_i v$
* Para $g(x, y) = \int_c^{u(x,y)} \varphi(s)\,ds$: escribe $g = H \circ u$ con $H'(t) = \varphi(t)$ (1er TFC, Teorema 16.1), luego $\boxed{\nabla g(\mathbf{a}) = \varphi(u(\mathbf{a}))\,\nabla u(\mathbf{a})}$. En el caso general con ambos límites variables, $g(x, y) = \int_{v(x,y)}^{u(x,y)} \varphi(s)\,ds \implies \boxed{\nabla g(\mathbf{a}) = \varphi(u(\mathbf{a}))\,\nabla u(\mathbf{a}) - \varphi(v(\mathbf{a}))\,\nabla v(\mathbf{a})}$.

***

### Ejercicios de examen resueltos (Tipo 5.2)

#### Resuelto A — Jacobiana de composición en un punto (Septiembre 2026, Modelo A — Ej. 3.ii)

> **Enunciado:** $\mathbf{h}(x,y) = (x^2+y,\ x-y,\ 2y)$, $g(x,y,z) = \dfrac{1}{x+2y-z+5}$. Halle $f'(1, 2)$ para $f = g \circ \mathbf{h}$.

1. $\mathbf{h}(1, 2) = (3, -1, 4)$ y $\mathbf{h}'(1, 2) = \left.\begin{pmatrix} 2x & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix}\right|_{(1,2)} = \begin{pmatrix} 2 & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix}$.
2. $g'(3, -1, 4) = \left.\dfrac{-1}{(x+2y-z+5)^2}(1,\ 2,\ -1)\right|_{(3,-1,4)} = -\dfrac{1}{2^2}(1,\ 2,\ -1) = \left(-\frac{1}{4},\ -\frac{1}{2},\ \frac{1}{4}\right)$.
3. Producto matricial:
   $f'(1, 2) = \left(-\frac{1}{4},\ -\frac{1}{2},\ \frac{1}{4}\right)\begin{pmatrix} 2 & 1 \\ 1 & -1 \\ 0 & 2 \end{pmatrix} = \left(-1,\ \frac{3}{4}\right)$

#### Resuelto B — Derivada direccional de integral en $(x,y)$ (Febrero 2025, Modelo B — Ej. 3.ii)

> **Enunciado:** $g(x, y) = \int_0^{x-2y+2} (2s - 1)^2\,ds$. Calcule la derivada en $\mathbf{a} = (1, 0)$ según $\mathbf{v} = (1, -1)$.

Con $H(t) = \int_0^t (2s-1)^2 ds$ ($H'(t) = (2t-1)^2$) y $u(x,y) = x - 2y + 2$:

* En $(1, 0)$: $u(1, 0) = 3 \implies H'(3) = (2\cdot 3 - 1)^2 = 25$.
* $\nabla g(1, 0) = 25\,\nabla u(1, 0) = 25\cdot (1, -2)^T = (25, -50)^T$.
* Según $\mathbf{v} = (1, -1)$: $D_{\mathbf{v}} g(1, 0) = 25(1) + (-50)(-1) = 75$ *(normalizada: $\frac{75}{\sqrt{2}}$)*.

#### Resuelto C — Identidad en derivadas parciales (PEC 2024-25 — Ej. 4.ii)

> **Enunciado:** Para $f: \mathbb{R}^2 \to \mathbb{R}$ diferenciable y $h(x,y,z) = f\!\left(\frac{y-x}{xy},\ \frac{z-x}{zx}\right)$, pruebe $x^2 D_1 h + y^2 D_2 h + z^2 D_3 h = 0$.

Sea $u = \frac{1}{x} - \frac{1}{y}$ y $v = \frac{1}{x} - \frac{1}{z}$:
$D_1 h = -\frac{1}{x^2}(D_1 f + D_2 f), \qquad D_2 h = \frac{1}{y^2} D_1 f, \qquad D_3 h = \frac{1}{z^2} D_2 f$
Multiplicando y sumando: $x^2 D_1 h + y^2 D_2 h + z^2 D_3 h = (-D_1 f - D_2 f) + D_1 f + D_2 f = 0$.

***

## Tipo 5.3 — Matriz Hessiana, Formas Cuadráticas y Taylor en R2 y Rk

*Frecuencia en examen: Muy frecuente*

**Cuándo usarlo:** "Calcule la matriz Hessiana de `G` en `a`", "clasifique la forma cuadrática", "determine el polinomio de Taylor de orden 2 de `f` en `(a, b)` o en `a \in R^k`".

### Receta paso a paso

1. **Matriz Hessiana:** $\nabla^2 f(\mathbf{a}) = \big(D_{ij} f(\mathbf{a})\big)_{i,j=1}^k$ (simétrica si $f$ es $C^2$).
2. **Clasificar forma cuadrática $Q(\mathbf{x}) = \mathbf{x}^T H \mathbf{x}$ ($H$ simétrica, Teorema 15.2):**
   * **Por menores principales dominantes ($\Delta_1, \dots, \Delta_k$):**
     * $\Delta_i > 0\ \forall i \implies$ **Definida positiva (DP)**.
     * $(-1)^i \Delta_i > 0$ ($\Delta_1 < 0,\ \Delta_2 > 0,\ \Delta_3 < 0, \dots$) $\implies$ **Definida negativa (DN)**.
     * $\Delta_k \neq 0$ sin seguir ninguno de los dos patrones $\implies$ **Indefinida**.
   * **Por autovalores $\lambda_1, \dots, \lambda_k$ de $H$** *(imprescindible si algún menor principal es nulo, en particular $\Delta_k = 0$)*:
     * Todos $\lambda_i > 0 \implies$ **DP**; todos $\lambda_i < 0 \implies$ **DN**.
     * Todos $\lambda_i \ge 0$ (y alguno $= 0$) $\implies$ **Semidefinida positiva (SDP)** ($Q(\mathbf{x}) \ge 0$).
     * Todos $\lambda_i \le 0$ (y alguno $= 0$) $\implies$ **Semidefinida negativa (SDN)** ($Q(\mathbf{x}) \le 0$).
     * Existen $\lambda_i > 0$ y $\lambda_j < 0 \implies$ **Indefinida**.
3. **Taylor de orden 2 en $\mathbb{R}^k$ (fórmula vectorial):**
   $\boxed{p_2(\mathbf{x}) = f(\mathbf{a}) + \nabla f(\mathbf{a})^T (\mathbf{x} - \mathbf{a}) + \frac{1}{2}(\mathbf{x} - \mathbf{a})^T \nabla^2 f(\mathbf{a})\,(\mathbf{x} - \mathbf{a})}$
   * **Caso 2D en $(a, b)$:**
     $p_2(x,y) = f(a,b) + D_1 f(a,b)(x-a) + D_2 f(a,b)(y-b) + \frac{1}{2}D_{11}f(a,b)(x-a)^2 + D_{12}f(a,b)(x-a)(y-b) + \frac{1}{2}D_{22}f(a,b)(y-b)^2$
   * **Derivadas matriciales inmediatas:** $\nabla(\mathbf{x}^T\mathbf{x}) = 2\mathbf{x}$, $\nabla^2(\mathbf{x}^T\mathbf{x}) = 2I_k$; $\nabla(\mathbf{x}^T\mathbf{a}) = \mathbf{a}$, $\nabla^2(\mathbf{x}^T\mathbf{a}) = 0$.

**Error típico a evitar:** en Taylor 2D, el término cruzado lleva factor **$1$** (no $\frac{1}{2}$), porque $\frac{1}{2}(D_{12} + D_{21}) = D_{12}$.

***

### Ejercicios de examen resueltos (Tipo 5.3)

#### Resuelto A — Matriz Hessiana (Febrero 2026, Modelo B — Ej. 4.i)

> **Enunciado:** Calcule la matriz Hessiana de $G(x, y) = \dfrac{1}{1 + x^2 + y}$ en $\mathbf{a} = (1, 1)$.

* $D_1 G = \dfrac{-2x}{(1+x^2+y)^2}$, $\quad D_2 G = \dfrac{-1}{(1+x^2+y)^2}$.
* $D_{11} G = \dfrac{6x^2 - 2y - 2}{(1+x^2+y)^3}$, $\quad D_{12} G = \dfrac{4x}{(1+x^2+y)^3}$, $\quad D_{22} G = \dfrac{2}{(1+x^2+y)^3}$.
* En $(1, 1)$ ($1 + x^2 + y = 3,\ 3^3 = 27$):
  $\nabla^2 G(1, 1) = \begin{pmatrix} \frac{2}{27} & \frac{4}{27} \\ \frac{4}{27} & \frac{2}{27} \end{pmatrix}$
  *(Nota: $\Delta_1 = \frac{2}{27} > 0$, $\Delta_2 = \frac{4 - 16}{729} < 0 \implies$ indefinida.)*

#### Resuelto B — Taylor de orden 2 vectorial en $\mathbb{R}^3$ (Septiembre 2025, Modelo A — Ej. 3.ii)

> **Enunciado:** Dado $\mathbf{a} = (1, 2, 3)^T$, sea $f(\mathbf{x}) = \mathbf{x}^T\mathbf{x} + 2\mathbf{x}^T\mathbf{a} + 3$ para $\mathbf{x} \in \mathbb{R}^3$. Determine su polinomio de Taylor de orden 2 en $\mathbf{a}$.

*(Nota: el solucionario oficial tenía una errata usando $+2$ en vez de $+3$ y $(z-1)$ en vez de $(z-3)$; aquí está el resultado exacto del enunciado.)*

* En forma desarrollada: $f(x,y,z) = x^2 + y^2 + z^2 + 2x + 4y + 6z + 3$.
* $f(1, 2, 3) = (1 + 4 + 9) + (2 + 8 + 18) + 3 = 14 + 28 + 3 = 45$.
* $\nabla f(\mathbf{x}) = 2\mathbf{x} + 2\mathbf{a} \implies \nabla f(\mathbf{a}) = 4\mathbf{a} = (4, 8, 12)^T$.
* $\nabla^2 f(\mathbf{x}) = 2I_3$ (constante).
* **Polinomio de Taylor:**
  $p_2(x, y, z) = 45 + 4(x - 1) + 8(y - 2) + 12(z - 3) + (x - 1)^2 + (y - 2)^2 + (z - 3)^2$
  *(Comprobación en $\mathbf{x} = (0, 0, 0)$: $p_2(0,0,0) = 45 - 4 - 16 - 36 + 1 + 4 + 9 = 3 = f(0,0,0)$. Exacto.)*

#### Resuelto C — Taylor de orden 2 en $\mathbb{R}^2$ (PEC 2024-25 — Ej. 4.i)

> **Enunciado:** Calcule el polinomio de Taylor de orden 2 de $f(x, y) = \dfrac{1}{1 + 2x + 3y}$ en $(1, 0)$.

En $(1, 0)$, $1 + 2x + 3y = 3$:

* $f(1,0) = \frac{1}{3}$, $\quad D_1 f(1,0) = -\frac{2}{9}$, $\quad D_2 f(1,0) = -\frac{1}{3}$.
* $D_{11} f(1,0) = \frac{8}{27}$, $\quad D_{12} f(1,0) = \frac{4}{9}$, $\quad D_{22} f(1,0) = \frac{2}{3}$.
  $p_2(x, y) = \frac{1}{3} - \frac{2}{9}(x - 1) - \frac{1}{3}y + \frac{4}{27}(x - 1)^2 + \frac{4}{9}(x - 1)y + \frac{1}{3}y^2$

***

## Tipo 5.4 — Extremos relativos, globales y convexidad en R2 y Rk

*Frecuencia en examen: Frecuente*

**Cuándo usarlo:** "Determine el gradiente y todos los puntos críticos", "halle los máximos y mínimos locales y absolutos de `f(x, y)`".

### Receta paso a paso (Teorema 15.3)

1. **Puntos críticos:** resuelve $\nabla f(\mathbf{x}) = \mathbf{0}$.
2. **Clasificación en cada punto crítico $\mathbf{a}$ ($f \in C^2$, criterio general en $\mathbb{R}^k$, $k \ge 2$):** clasifica $H = \nabla^2 f(\mathbf{a})$ (por menores o autovalores):
   * $H$ **definida positiva (DP)** $\implies$ **Mínimo local estricto**.
   * $H$ **definida negativa (DN)** $\implies$ **Máximo local estricto**.
   * $H$ **indefinida** $\implies$ **Punto de silla** (no es extremo).
   * $H$ **semidefinida o nula** $\implies$ **No decide** (estudiar directamente el signo de $\Delta f = f(\mathbf{x}) - f(\mathbf{a})$).
   * **Caso particular en $\mathbb{R}^2$** con $\Delta_1 = D_{11}f(\mathbf{a})$ y $\Delta_2 = \det \nabla^2 f(\mathbf{a}) = D_{11}D_{22} - (D_{12})^2$:
     * $\Delta_1 > 0,\ \Delta_2 > 0 \implies$ **Mínimo local estricto** (DP).
     * $\Delta_1 < 0,\ \Delta_2 > 0 \implies$ **Máximo local estricto** (DN).
     * $\Delta_2 < 0 \implies$ **Punto de silla** (indefinida).
     * $\Delta_2 = 0 \implies$ **No decide**: evaluar $\Delta f = f(\mathbf{x}) - f(\mathbf{a})$ por trayectorias/curvas sirve para **probar punto de silla** (si cambia de signo), pero **no basta** para probar extremo local (se exige demostrar signo constante en todo un entorno de $\mathbf{a}$).
3. **Atajo para extremos globales:**
   * Si $f(\mathbf{x})$ es **suma de cuadrados** ($\ge 0$) y existe $\mathbf{a}$ con $f(\mathbf{a}) = 0$, entonces $\mathbf{a}$ es **mínimo absoluto (global)** directamente.
   * Si $\nabla^2 f(\mathbf{x})$ es semidefinida positiva en todo un abierto convexo, $f$ es convexa y todo mínimo local es global.

**Error típico a evitar:** **nunca dividas por una incógnita** (como $x$) al resolver $\nabla f = \mathbf{0}$ sin contemplar el caso en que esa incógnita vale $0$; saca siempre **factor común**.

***

### Ejercicios de examen resueltos (Tipo 5.4)

#### Resuelto A — Gradiente y los 9 puntos críticos (Febrero 2025, Modelo B — Ej. 4.i)

> **Enunciado:** Para $f(x, y) = \frac{1}{4}\big((1 - x^2)^2 + (1 - y^2)^2\big)$, calcule $\nabla f(x, y)$ y todos sus puntos críticos.

1. $D_1 f(x,y) = \frac{1}{4}\cdot 2(1-x^2)(-2x) = x(x^2 - 1)$; $\quad D_2 f(x,y) = y(y^2 - 1)$.
   $\nabla f(x, y) = \big(x(x^2 - 1),\ y(y^2 - 1)\big)$
2. $\nabla f = (0, 0) \iff x \in \{-1, 0, 1\}$ e $y \in \{-1, 0, 1\}$. Combinando todas las parejas salen **9 puntos críticos**:
   $(0,0),\ (0,1),\ (0,-1),\ (1,0),\ (1,1),\ (1,-1),\ (-1,0),\ (-1,1),\ (-1,-1)$

#### Resuelto B — Suma de cuadrados: extremos locales y absolutos (Septiembre 2022, Modelo A — Ej. 4.i)

> **Enunciado:** Determine los extremos absolutos y locales de $f(x, y) = \frac{1}{2}(x^2 - y)^2 + \frac{1}{2}(1 - y)^2$.

1. **Puntos críticos:** $\nabla f = \big(2x(x^2 - y),\ 2y - x^2 - 1\big) = (0, 0)$:
   * Si $x = 0$: de la 2ª, $2y - 1 = 0 \implies y = \frac{1}{2} \implies \mathbf{a}_1 = \left(0, \frac{1}{2}\right)$.
   * Si $x^2 - y = 0$ ($y = x^2$): de la 2ª, $y - 1 = 0 \implies y = 1 \implies x = \pm 1 \implies \mathbf{a}_2 = (1, 1),\ \mathbf{a}_3 = (-1, 1)$.
2. **Clasificación:**
   * Como $f(x, y) \ge 0$ en todo $\mathbb{R}^2$ y $f(1, 1) = f(-1, 1) = 0$, **$(1, 1)$ y $(-1, 1)$ son mínimos locales y absolutos**. *(También $\Delta_1 = 4 > 0,\ \Delta_2 = 4\cdot 2 - (\mp 2)^2 = 4 > 0$.)*
   * En $\left(0, \frac{1}{2}\right)$: $\nabla^2 f = \begin{pmatrix} 2(3x^2 - y) & -2x \\ -2x & 2 \end{pmatrix} \implies \nabla^2 f\!\left(0, \frac{1}{2}\right) = \begin{pmatrix} -1 & 0 \\ 0 & 2 \end{pmatrix}$, con $\Delta_2 = -2 < 0 \implies$ **punto de silla**.
   * **Máximos absolutos:** no existen ($f(0, y) \to +\infty$ cuando $y \to +\infty$).

#### Resuelto C — Extremos trigonométricos en abierto (Febrero 2022, Modelo A — Ej. 4.i)

> **Enunciado:** Halle extremos relativos de $f(x, y) = \sin x + \sin y + \sin(x+y)$ en $(0, \pi) \times (0, \pi)$.

1. $\cos x + \cos(x+y) = 0$ y $\cos y + \cos(x+y) = 0 \implies \cos x = \cos y \implies x = y$ (inyectivo en $(0, \pi)$).
2. $\cos x + \cos(2x) = 2\cos^2 x + \cos x - 1 = 0 \implies \cos x = \frac{1}{2} \implies x = y = \frac{\pi}{3}$.
3. $\nabla^2 f\!\left(\frac{\pi}{3}, \frac{\pi}{3}\right) = \begin{pmatrix} -\sqrt{3} & -\frac{\sqrt{3}}{2} \\ -\frac{\sqrt{3}}{2} & -\sqrt{3} \end{pmatrix}$: $\Delta_1 = -\sqrt{3} < 0,\ \Delta_2 = \frac{9}{4} > 0 \implies$ **máximo local estricto**.

#### Resuelto D — Caso dudoso con Hessiana nula (PEC 2023-24 — Ej. 4.ii)

> **Enunciado:** Estudie los puntos críticos de $f(x, y) = x^3 - 2x^2 y + y^3$.

1. Único crítico: $(0, 0)$, donde $\nabla^2 f(0, 0) = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ (**no decide**).
2. Sobre la recta $y = 0$: $f(x, 0) = x^3$ cambia de signo alrededor de $x = 0$ ($>0$ si $x>0$, $<0$ si $x<0$) $\implies$ **$(0, 0)$ es punto de silla**.

***

## Tipo 5.5 — Topología en Rk y Límites en varias variables

*Frecuencia en examen: Ocasional*

* **Topología de $A \subset \mathbb{R}^k$** *(regla práctica válida para recintos regulares definidos por inecuaciones de funciones continuas; no para segmentos ni puntos aislados)*: $\text{Int}(A)$ (desigualdades estrictas $<$), $\partial A$ (bordes $=$), $\overline{A} = A \cup \partial A$. **Abierto:** $A = \text{Int}(A)$. **Cerrado:** $\partial A \subset A$. **Compacto:** cerrado y acotado.
  * *Ejemplo:* $A = \{1 < x^2 + y^2 \le 4\}$ no es abierto (contiene borde $r=2$), no es cerrado (falta borde $r=1$), es acotado, luego no es compacto.
* **Límites en $\mathbb{R}^2$:**
  * **No existe:** límites iterados distintos o trayectorias ($y = mx$, $y = mx^2$) cuyo resultado depende de $m$. *(Ej. $\frac{xy}{x^2+y^2}$ por $y=mx$ da $\frac{m}{1+m^2}$; $\frac{x^2y}{x^4+y^2}$ por $y=mx^2$ da $\frac{m}{1+m^2}$.)*
  * **Sí existe:** acotar $|f(x,y) - L| \le g(x,y) \to 0$ (p. ej. $|x^2\ln(x^2)\cos(\frac{\pi}{xy})| \le |x^2\ln(x^2)| \to 0$), o **acotación uniforme en polares**: $|f(a+r\cos\theta, b+r\sin\theta) - L| \le g(r) \to 0$ con $g(r)$ independiente de $\theta$. *(Ojo: que el límite puntual $\lim_{r\to 0^+} f(a+r\cos\theta, b+r\sin\theta) = L$ sea independiente de $\theta$ NO garantiza la existencia del límite; p. ej. $\frac{x^2 y}{x^4+y^2} = \frac{r\cos^2\theta\sin\theta}{r^2\cos^4\theta+\sin^2\theta} \to 0$ para todo $\theta$ fijo, pero por $y = x^2$ vale $\frac{1}{2}$.)*
* **Definición formal de diferenciabilidad en $\mathbf{a} = (0,0)$:**
  * Comprueba que existen parciales en $(0,0)$ y verifica $\displaystyle\lim_{\mathbf{h}\to\mathbf{0}} \frac{f(\mathbf{h}) - f(\mathbf{0}) - \nabla f(\mathbf{0})^T \mathbf{h}}{\|\mathbf{h}\|} = 0$.
  * *Ejemplo:* $f(x,y) = \dfrac{x^2 y^2}{x^2+y^2}$ si $(x,y)\neq(0,0)$, $0$ en $(0,0) \implies \nabla f(0,0) = (0,0)$ y en polares $\dfrac{r^4\cos^2\theta\sin^2\theta}{r^3} \le r \to 0 \implies$ **diferenciable en $(0,0)$**.
* **Convexidad / concavidad en $\mathbb{R}^2$:** una función $C^2$ en un dominio convexo abierto es **estrictamente convexa** si $\Delta_1 > 0, \Delta_2 > 0$ en todo el dominio (p. ej. $f(x,y) = x^2 + xy + y^2$ tiene $\nabla^2 f = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, $\Delta_1 = 2 > 0$, $\Delta_2 = 3 > 0$ en todo $\mathbb{R}^2$).
