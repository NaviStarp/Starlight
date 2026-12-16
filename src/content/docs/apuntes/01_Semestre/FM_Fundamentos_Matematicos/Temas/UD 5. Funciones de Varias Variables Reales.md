---
title: UD 5. Funciones de Varias Variables Reales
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
  - ud5
---

# 🌐 UD 5. Funciones de Varias Variables Reales

:::note[Orientación de la Unidad (Capítulos 12, 13, 14 y 15)]
Extiende el cálculo a funciones $\mathbf{f}: \mathbb{R}^k \to \mathbb{R}^m$ (**escalares** si $m=1$, **vectoriales** si $m>1$). Incluye la **topología básica de $\mathbb{R}^k$**, **límites y continuidad**, **derivadas direccionales y parciales**, **matriz jacobiana**, **regla de la cadena**, **plano tangente**, **matriz Hessiana**, **formas cuadráticas**, **Taylor de orden 2** y **extremos relativos / convexidad**.
:::

***

## Capítulo 12: Estructura Métrica de $\mathbb{R}^k$ y Sucesiones

### 12.1 Norma, distancia, ángulos y topología de $\mathbb{R}^k$

Dados $\mathbf{x} = (x_1, \dots, x_k)^T,\ \mathbf{y} = (y_1, \dots, y_k)^T \in \mathbb{R}^k$:

* **Producto escalar:** $\mathbf{x}^T \mathbf{y} = \sum_{i=1}^k x_i y_i$.
* **Norma euclídea:** $\|\mathbf{x}\| = \sqrt{\mathbf{x}^T \mathbf{x}} = \sqrt{x_1^2 + \dots + x_k^2}$.
* **Distancia:** $d(\mathbf{x}, \mathbf{y}) = \|\mathbf{x} - \mathbf{y}\|$.
* **Ángulo entre vectores no nulos:** $\cos \theta = \dfrac{\mathbf{x}^T \mathbf{y}}{\|\mathbf{x}\|\|\mathbf{y}\|}$ (desigualdad de Cauchy-Schwarz: $|\mathbf{x}^T\mathbf{y}| \le \|\mathbf{x}\|\|\mathbf{y}\|$).
* **Bola abierta / cerrada de centro $\mathbf{a}$ y radio $r > 0$:**

  $$
  B(\mathbf{a}, r) = \{\mathbf{x} \in \mathbb{R}^k : \|\mathbf{x} - \mathbf{a}\| < r\}, \qquad \overline{B}(\mathbf{a}, r) = \{\mathbf{x} \in \mathbb{R}^k : \|\mathbf{x} - \mathbf{a}\| \le r\}
  $$

**Conceptos topológicos de un conjunto $A \subset \mathbb{R}^k$:**

* **Punto interior:** existe alguna bola $B(\mathbf{a}, r) \subset A$. El conjunto de puntos interiores es $\text{Int}(A)$ (o $A^\circ$).
* **Punto frontera:** toda bola $B(\mathbf{a}, r)$ contiene puntos de $A$ **y** puntos de $\mathbb{R}^k \setminus A$. El conjunto de puntos frontera es $\partial A$.
* **Clausura / Adherencia:** $\overline{A} = A \cup \partial A$ (toda bola centrada en $\mathbf{a} \in \overline{A}$ corta a $A$).
* **Clasificación:**
  * **Abierto:** $A = \text{Int}(A)$ (no contiene ningún punto de su frontera; típico con desigualdades estrictas $<$).
  * **Cerrado:** $\partial A \subset A$, es decir $A = \overline{A}$ (su complementario es abierto; típico con desigualdades $\le$).
  * **Acotado:** existe $R > 0$ tal que $A \subset B(\mathbf{0}, R)$.
  * **Compacto:** **cerrado y acotado** (Teorema de Heine-Borel).

### 12.2 Sucesiones en $\mathbb{R}^k$

Una sucesión $\mathbf{x}_n = (x_{n,1}, \dots, x_{n,k})$ converge a $\mathbf{L} = (L_1, \dots, L_k)$ ($\lim_{n\to\infty} \|\mathbf{x}_n - \mathbf{L}\| = 0$) **si y solo si converge cada componente por separado** (Proposición 12.3):

$$
\lim_{n\to\infty} \mathbf{x}_n = \mathbf{L} \iff \lim_{n\to\infty} x_{n,i} = L_i \quad \forall i = 1, \dots, k
$$

***

## Capítulo 13: Límites y Continuidad en Varias Variables

### 13.1 y 13.2 Funciones de varias variables y cálculo de límites

Para una función vectorial $\mathbf{f} = (f_1, \dots, f_m): D \subset \mathbb{R}^k \to \mathbb{R}^m$, el límite (y la continuidad) se reducen componente a componente (Proposición 13.3): existe $\lim_{\mathbf{x}\to\mathbf{a}} \mathbf{f}(\mathbf{x}) = \mathbf{L} \iff \lim_{\mathbf{x}\to\mathbf{a}} f_j(\mathbf{x}) = L_j$ para cada $j=1,\dots,m$.

**¿Cómo estudiar $\lim_{(x,y)\to(a,b)} f(x,y)$ en la práctica?**

1. **Para demostrar que NO existe el límite:**
   * **Límites iterados:** $\lim_{x\to a}\left(\lim_{y\to b} f(x,y)\right)$ y $\lim_{y\to b}\left(\lim_{x\to a} f(x,y)\right)$. Si existen y son distintos, **no existe límite**. *(¡Ojo! Si coinciden, NO garantiza que exista el límite).*
   * **Límites por trayectorias (o sucesiones, Prop. 13.5):** Aproximarse por rectas $y - b = m(x - a)$ o curvas $y - b = m(x - a)^2$. Si el valor depende del parámetro $m$ (o da distinto por dos curvas), **el límite no existe**.
2. **Para demostrar que SÍ existe el límite $L$:**
   * **Acotación directa:** acotar $|f(x,y) - L| \le g(x,y) \to 0$ (por ej. usando $|xy| \le \frac{x^2+y^2}{2}$ o $|x| \le \sqrt{x^2+y^2}$).
   * **Coordenadas polares centradas en $(a,b)$:** $x = a + r\cos\theta,\ y = b + r\sin\theta$. Si $\lim_{r \to 0^+} f(a+r\cos\theta, b+r\sin\theta) = L$ **uniformemente respecto a $\theta$** (acotado por una función $h(r) \to 0$ independiente de $\theta$), entonces el límite existe y vale $L$.

### 13.3 Continuidad y Teorema de Weierstrass (Teorema 13.1)

$f$ es continua en $\mathbf{a}$ si $\lim_{\mathbf{x}\to\mathbf{a}} f(\mathbf{x}) = f(\mathbf{a})$.

* **Teorema de Weierstrass (Teorema 13.1):** Toda función escalar $f: K \subset \mathbb{R}^k \to \mathbb{R}$ **continua** sobre un conjunto **compacto** (cerrado y acotado) $K$ alcanza en $K$ su **máximo absoluto** y su **mínimo absoluto**.

***

## Capítulo 14: Diferenciabilidad

### 14.1 Derivadas direccionales y Derivadas parciales

Para una función escalar $f: \mathbb{R}^k \to \mathbb{R}$, un punto $\mathbf{a} \in \mathbb{R}^k$ y un vector $\mathbf{v} \in \mathbb{R}^k$:

$$
D_{\mathbf{v}} f(\mathbf{a}) = \lim_{t \to 0} \frac{f(\mathbf{a} + t\mathbf{v}) - f(\mathbf{a})}{t} = \left.\frac{d}{dt} f(\mathbf{a} + t\mathbf{v})\right|_{t=0}
$$

* Si $\|\mathbf{v}\| = 1$, se denomina formalmente **derivada direccional** (Definición 14.1).
* Si $\mathbf{v} = \mathbf{e}_i$, es la **derivada parcial $i$-ésima**: $D_i f(\mathbf{a}) = \dfrac{\partial f}{\partial x_i}(\mathbf{a})$ (en la práctica, derivar respecto a $x_i$ tratando las demás variables como constantes).

:::note[Ojo en el examen con la normalización de $\mathbf{v}$]
En varios exámenes recientes (Feb 2026 Modelo A, Sept 2026 Modelo A) piden *"Calcule la derivada direccional de $G$ en el punto $\mathbf{a}$ según el vector $\mathbf{v} = (1, -1)$"* donde $\|\mathbf{v}\| = \sqrt{2} \neq 1$.

* **Derivada según el vector $\mathbf{v}$ (sin normalizar, si $f$ es diferenciable, Prop. 14.5):** $D_{\mathbf{v}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{v}$.
* **Derivada direccional formal (normalizando $\mathbf{u} = \frac{\mathbf{v}}{\|\mathbf{v}\|}$, si $f$ es diferenciable, Def. 14.1):** $D_{\mathbf{u}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \dfrac{\mathbf{v}}{\|\mathbf{v}\|}$.
* En Septiembre 2026, el solucionario oficial indicó que **ambas respuestas se consideran correctas**, pero lo mejor es **indicar explícitamente si normalizas o no** (y poner ambos valores si vas sobrado de tiempo).

:::

### 14.2 Diferenciabilidad, Matriz Jacobiana, Regla de la Cadena y Plano Tangente

Para una función vectorial $\mathbf{f} = (f_1, \dots, f_m): \mathbb{R}^k \to \mathbb{R}^m$:

* **Matriz Jacobiana en $\mathbf{a}$:** matriz $\mathbf{f}'(\mathbf{a}) \in \mathcal{M}_{m \times k}$ donde la **fila $i$** contiene las derivadas parciales de la componente $f_i$:

  $$
  \mathbf{f}'(\mathbf{a}) = \begin{pmatrix} D_1 f_1(\mathbf{a}) & \cdots & D_k f_1(\mathbf{a}) \\ \vdots & \ddots & \vdots \\ D_1 f_m(\mathbf{a}) & \cdots & D_k f_m(\mathbf{a}) \end{pmatrix}
  $$

* **Caso escalar ($m=1$):** El **vector gradiente** $\nabla f(\mathbf{a}) = (D_1 f(\mathbf{a}), \dots, D_k f(\mathbf{a}))^T \in \mathbb{R}^k$ (columna) coincide con la transpuesta del jacobiano: $f'(\mathbf{a}) = \nabla f(\mathbf{a})^T$.
  * Si $f$ es diferenciable en $\mathbf{a}$, entonces para **cualquier** vector $\mathbf{v}$ (Proposición 14.5):

    $$
    D_{\mathbf{v}} f(\mathbf{a}) = Df(\mathbf{a})(\mathbf{v}) = f'(\mathbf{a})\mathbf{v} = \nabla f(\mathbf{a})^T \mathbf{v}
    $$

  * **Dirección de máximo crecimiento:** la del gradiente $\nabla f(\mathbf{a})$.

* **Condición suficiente de diferenciabilidad (Teorema 14.1):** Si todas las derivadas parciales de $\mathbf{f}$ existen y son **continuas** en un entorno de $\mathbf{a}$ (clase $C^1$), entonces $\mathbf{f}$ es diferenciable en $\mathbf{a}$. *(Y diferenciable $\implies$ continua y existen todas las derivadas direccionales).*

#### Regla de la Cadena (Proposición 14.4 — ¡muy preguntada!)

Si $\mathbf{h}: \mathbb{R}^k \to \mathbb{R}^p$ es diferenciable en $\mathbf{a}$ y $\mathbf{g}: \mathbb{R}^p \to \mathbb{R}^m$ es diferenciable en $\mathbf{h}(\mathbf{a})$, entonces la composición $\mathbf{f} = \mathbf{g} \circ \mathbf{h}$ es diferenciable en $\mathbf{a}$ y su jacobiano es el **producto matricial**:

$$
(\mathbf{g} \circ \mathbf{h})'(\mathbf{a}) = \mathbf{g}'(\mathbf{h}(\mathbf{a})) \cdot \mathbf{h}'(\mathbf{a})
$$

*(También aplica cuando hay una integral con límites que dependen de $x,y$, como $g(x,y) = \int_0^{x-2y+2} \phi(s)\,ds$ en Feb 2025 B y Sept 2024 A: definiendo $F(u)=\int_0^u \phi(s)\,ds$ y $u(x,y)=x-2y+2$, queda $g=F\circ u$, luego $D_1 g = \phi(u)\cdot 1$ y $D_2 g = \phi(u)\cdot (-2)$).*

#### Plano Tangente (Sección 14.2.5)

Para una función escalar diferenciable $z = f(x, y)$ en el punto $(a, b, f(a, b))$, la ecuación del **plano tangente** a su grafo es:

$$
z = f(a, b) + D_1 f(a, b)(x - a) + D_2 f(a, b)(y - b)
$$

*(Ejemplo Sept 2025 A: $f(x,y)=\ln(x-2y)$ en $(3,1,0) \implies f(3,1)=0$, $D_1 f(3,1)=1$, $D_2 f(3,1)=-2 \implies z = (x-3) - 2(y-1) = x - 2y - 1$).*

### 14.3 Derivadas de orden superior y Matriz Hessiana

* **Notación:** $D_{ij} f = D_j(D_i f)$ (primero se deriva respecto a $x_i$, luego respecto a $x_j$; en general, en $D_{i_1 i_2 \dots i_r} f$ se va derivando en el orden indicado).
* **Teorema de Schwarz (Teorema 14.8):** Si $D_{ij}f$ y $D_{ji}f$ existen y son continuas en un entorno de $\mathbf{a}$, entonces **$D_{ij}f(\mathbf{a}) = D_{ji}f(\mathbf{a})$** (las derivadas cruzadas coinciden y la matriz Hessiana es **simétrica**).
* **Matriz Hessiana:**

  $$
  \nabla^2 f(\mathbf{a}) = \begin{pmatrix} D_{11}f(\mathbf{a}) & D_{12}f(\mathbf{a}) & \cdots & D_{1k}f(\mathbf{a}) \\ D_{21}f(\mathbf{a}) & D_{22}f(\mathbf{a}) & \cdots & D_{2k}f(\mathbf{a}) \\ \vdots & \vdots & \ddots & \vdots \\ D_{k1}f(\mathbf{a}) & D_{k2}f(\mathbf{a}) & \cdots & D_{kk}f(\mathbf{a}) \end{pmatrix} \in \mathcal{M}_k
  $$

***

## Capítulo 15: Aplicaciones de la Diferenciabilidad

### 15.1 Formas cuadráticas y criterios de clasificación

Dada una matriz simétrica $H \in \mathcal{M}_k$ (por ejemplo $H = \nabla^2 f(\mathbf{a})$), su **forma cuadrática** asociada es $Q(\mathbf{x}) = \mathbf{x}^T H \mathbf{x}$.

| Tipo de forma cuadrática               | Definición ($\forall \mathbf{x} \neq \mathbf{0}$) | Criterio 1: Autovalores $\lambda_i$ de $H$ | Criterio 2: Menores principales dominantes $\Delta_1, \dots, \Delta_k$ *(Teorema 15.2)*                                                                |
| :------------------------------------- | :-----------------------------------------------: | :----------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Definida Positiva**                  |                $Q(\mathbf{x}) > 0$                | Todos $\lambda_i > 0$                      | Todos positivos: $\Delta_1 > 0, \Delta_2 > 0, \dots, \Delta_k > 0$                                                                                     |
| **Definida Negativa**                  |                $Q(\mathbf{x}) < 0$                | Todos $\lambda_i < 0$                      | Signos alternos empezando en $-$: $\Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0, \dots$ ($(-1)^i \Delta_i > 0$)                                            |
| **Semidefinida Positiva** *(estricto)* |               $Q(\mathbf{x}) \ge 0$               | Todos $\lambda_i \ge 0$ (y alguno $=0$)    | *(Si algún $\Delta_i = 0$, comprobar todos los menores principales $\ge 0$ o usar autovalores)*                                                        |
| **Semidefinida Negativa** *(estricto)* |               $Q(\mathbf{x}) \le 0$               | Todos $\lambda_i \le 0$ (y alguno $=0$)    | *(Usar autovalores o todos los menores principales con signo alterno $\le 0, \ge 0$)*                                                                  |
| **Indefinida**                         |              Toma valores $>0$ y $<0$             | Hay $\lambda_i > 0$ y $\lambda_j < 0$      | *(Suficiente)* $\Delta_k \neq 0$ y no cumple ninguno de los dos patrones de definida *(si $\Delta_k = 0$, aún puede ser indefinida: usar autovalores)* |

*(Recuerda: $\Delta_1 = h_{11}$, $\Delta_2 = \det \begin{pmatrix} h_{11} & h_{12} \\ h_{21} & h_{22} \end{pmatrix}$, ..., $\Delta_k = \det(H)$).*

### 15.2 Polinomio de Taylor en varias variables

En las cercanías de $\mathbf{a} \in \mathbb{R}^k$:

* **Orden 1:** $p_1(\mathbf{x}) = f(\mathbf{a}) + \nabla f(\mathbf{a})^T (\mathbf{x} - \mathbf{a})$
* **Orden 2:**

  $$
  p_2(\mathbf{x}) = f(\mathbf{a}) + \nabla f(\mathbf{a})^T (\mathbf{x} - \mathbf{a}) + \frac{1}{2} (\mathbf{x} - \mathbf{a})^T \nabla^2 f(\mathbf{a}) (\mathbf{x} - \mathbf{a})
  $$

**Fórmula explícita para 2 variables $(x, y)$ en $(a, b)$ (¡de memoria para examen!):**

$$
p_2(x, y) = f(a, b) + D_1 f(a, b)(x - a) + D_2 f(a, b)(y - b) + \frac{1}{2}\Big[D_{11}f(a,b)(x-a)^2 + 2 D_{12}f(a,b)(x-a)(y-b) + D_{22}f(a,b)(y-b)^2\Big]
$$

*(Fíjate en el $\mathbf{2}$ delante de $D_{12}f(a,b)$, que al multiplicar por $\frac{1}{2}$ se cancela quedando simplemente $+ D_{12}f(a,b)(x-a)(y-b)$).*

### 15.3 Extremos relativos (Teorema 15.3)

Para una función $f: U \subset \mathbb{R}^k \to \mathbb{R}$ de clase $C^2$ en un abierto $U$:

1. **Condición necesaria (Puntos críticos):** Los posibles extremos relativos interiores están donde se anula el gradiente:

   $$
   \nabla f(\mathbf{a}) = \mathbf{0} \iff \begin{cases} D_1 f(\mathbf{a}) = 0 \\ \vdots \\ D_k f(\mathbf{a}) = 0 \end{cases}
   $$

2. **Condición suficiente mediante la Hessiana $\nabla^2 f(\mathbf{a})$ (Teorema 15.3):**
   * $\nabla^2 f(\mathbf{a})$ **definida positiva** (en 2D: $D_{11} > 0$ y $\det H > 0$) $\implies$ **Mínimo local estricto**.
   * $\nabla^2 f(\mathbf{a})$ **definida negativa** (en 2D: $D_{11} < 0$ y $\det H > 0$) $\implies$ **Máximo local estricto**.
   * $\nabla^2 f(\mathbf{a})$ **indefinida** (en 2D: $\det H < 0$) $\implies$ **Punto de silla** (no es extremo).
   * $\nabla^2 f(\mathbf{a})$ **semidefinida o nula** (en 2D: $\det H = 0$) $\implies$ **El criterio NO decide.**
     * *Qué hacer si no decide:* estudiar directamente el signo de $\Delta f = f(\mathbf{x}) - f(\mathbf{a})$ cerca de $\mathbf{a}$ (o acercarse por dos trayectorias/sucesiones como en PEC 2023-24 Ej. 4.ii: para $f(x,y)=x^3-2x^2y+y^3$ en $(0,0)$, sobre $y=0$ queda $f(x,0)=x^3$ que cambia de signo $\implies$ punto de silla).

### 15.4 Concavidad y Convexidad en varias variables

En un conjunto abierto convexo $U \subset \mathbb{R}^k$:

* $f$ es **convexa** en $U$ $\iff \nabla^2 f(\mathbf{x})$ es **semidefinida positiva en sentido amplio** (todos $\lambda_i \ge 0$, incluyendo definida positiva) $\forall \mathbf{x} \in U$.
* $f$ es **cóncava** en $U$ $\iff \nabla^2 f(\mathbf{x})$ es **semidefinida negativa en sentido amplio** (todos $\lambda_i \le 0$, incluyendo definida negativa) $\forall \mathbf{x} \in U$.
* **Propiedad clave (Proposición 15.5 / optimización):** Si $f$ es convexa en $U$, **todo mínimo local es mínimo global** (y si es cóncava, todo máximo local es máximo global).
