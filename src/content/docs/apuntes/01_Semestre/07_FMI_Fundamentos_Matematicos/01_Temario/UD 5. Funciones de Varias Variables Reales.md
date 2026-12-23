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

:::note[¿De qué va esta unidad?]
Generalizamos todo el Cálculo de 1 variable a funciones de **varias variables** $\mathbf{f}: \mathbb{R}^k \to \mathbb{R}^m$ (**escalares** si devuelven un número, $m=1$; **vectoriales** si devuelven un vector, $m>1$). Aprenderás a medir distancias y estudiar conjuntos en $\mathbb{R}^k$, resolver **límites en el plano**, calcular **derivadas parciales**, **direccionales**, **jacobianas** (regla de la cadena), **planos tangentes**, **Taylor 2D**, y encontrar **máximos, mínimos y puntos de silla** usando la **matriz Hessiana**.

* **Recursos:** 🎧 [Podcast EP05](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep05---funciones-de-varias-variables-reales) · 🖨️ [Chuleta Ficha 05 (Ejercicios resueltos)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/05_calculo_varias_variables_y_optimizacion)

:::

***

## Capítulo 12: Estructura Métrica de $\mathbb{R}^k$ y Sucesiones

### 12.1 Distancias, ángulos, bolas y topología en $\mathbb{R}^k$

En una variable medíamos distancias con el valor absoluto $|x - y|$. En $\mathbb{R}^k$ usamos la **norma euclídea** (el teorema de Pitágoras generalizado):

* **Producto escalar:** $\mathbf{x}^T \mathbf{y} = x_1 y_1 + x_2 y_2 + \dots + x_k y_k$.
* **Norma (longitud):** $\|\mathbf{x}\| = \sqrt{\mathbf{x}^T \mathbf{x}} = \sqrt{x_1^2 + \dots + x_k^2}$.
* **Distancia entre dos puntos:** $d(\mathbf{x}, \mathbf{y}) = \|\mathbf{x} - \mathbf{y}\|$.
* **Ángulo entre vectores no nulos:** $\cos \theta = \dfrac{\mathbf{x}^T \mathbf{y}}{\|\mathbf{x}\|\|\mathbf{y}\|}$ *(desigualdad de Cauchy-Schwarz: $|\mathbf{x}^T\mathbf{y}| \le \|\mathbf{x}\|\|\mathbf{y}\|$)*.

Los intervalos $(a-r, a+r)$ de la recta real se convierten ahora en **bolas** (en $\mathbb{R}^2$ son círculos; en $\mathbb{R}^3$, esferas):

$$
B(\mathbf{a}, r) = \{\mathbf{x} \in \mathbb{R}^k : \|\mathbf{x} - \mathbf{a}\| < r\} \quad (\text{abierta}), \qquad \overline{B}(\mathbf{a}, r) = \{\mathbf{x} \in \mathbb{R}^k : \|\mathbf{x} - \mathbf{a}\| \le r\} \quad (\text{cerrada})
$$

#### Cómo analizar un conjunto $A \subset \mathbb{R}^k$ (Tabla rápida)

> *(Regla práctica válida para recintos regulares definidos por inecuaciones de funciones continuas; falla en conjuntos de dimensión inferior como segmentos o puntos aislados).*

| Concepto                     | Qué es intuitivamente                                                          | Cómo identificarlo                   |
| :--------------------------- | :----------------------------------------------------------------------------- | :----------------------------------- |
| **Interior** $\text{Int}(A)$ | Puntos "bien metidos dentro" de $A$ (cabe una pequeña bola entera dentro)      | Cambia los $\le$ por $<$             |
| **Frontera** $\partial A$    | El "borde" del conjunto (cualquier bola alrededor toca dentro y fuera de $A$)  | Pon $=$ en las inecuaciones borde    |
| **Clausura** $\overline{A}$  | El conjunto relleno con todo su borde ($\overline{A} = A \cup \partial A$)     | Cambia los $<$ por $\le$             |
| **Abierto**                  | No contiene **ningún** punto de su borde ($A = \text{Int}(A)$)                 | Desigualdades estrictas ($<$, $>$)   |
| **Cerrado**                  | Contiene **todo** su borde ($\partial A \subset A$, o $A = \overline{A}$)      | Desigualdades amplias ($\le$, $\ge$) |
| **Acotado**                  | No se escapa al infinito: cabe entero dentro de alguna bola $B(\mathbf{0}, R)$ | Se puede encerrar                    |
| **Compacto**                 | **Cerrado y acotado** a la vez *(Teorema de Heine-Borel)*                      | Clave para aplicar Weierstrass       |

:::note[Mini-ejemplo: anillo $A = \{(x, y) \in \mathbb{R}^2 : 1 < x^2 + y^2 \le 4\}$

* $\text{Int}(A) = \{1 < x^2+y^2 < 4\}$; $\quad \partial A = \{x^2+y^2=1\} \cup \{x^2+y^2=4\}$; $\quad \overline{A} = \{1 \le x^2+y^2 \le 4\}$.
* No es abierto (tiene el borde exterior), ni cerrado (le falta el borde interior). Sí es acotado, pero **no es compacto** porque no es cerrado.

:::

### 12.2 Sucesiones en $\mathbb{R}^k$

Una sucesión de vectores $\mathbf{x}_n = (x_{n,1}, \dots, x_{n,k})$ converge a $\mathbf{L} = (L_1, \dots, L_k)$ **si y solo si cada coordenada converge por separado** (Proposición 12.3):

$$
\lim_{n\to\infty} \mathbf{x}_n = \mathbf{L} \iff \lim_{n\to\infty} x_{n,i} = L_i \quad \forall i = 1, \dots, k
$$

***

## Capítulo 13: Límites y Continuidad en Varias Variables

### 13.1 y 13.2 Funciones de varias variables y cálculo de límites

Para una función vectorial $\mathbf{f} = (f_1, \dots, f_m)$, tanto el límite como la continuidad se estudian **componente a componente** (Proposición 13.3). Por eso casi todo se reduce a estudiar funciones escalares $f(x, y)$.

En $\mathbb{R}^2$, para acercarte a un punto $(a, b)$ ya no solo puedes ir por la izquierda o la derecha: **hay infinitos caminos posibles** (rectas, parábolas, espirales...). Para que exista el límite, el resultado debe ser el mismo por **todos** los caminos.

#### Guía práctica para $\lim_{(x,y)\to(a,b)} f(x,y)$

* **Para demostrar que NO existe el límite:**
  1. **Límites iterados:** calcula $\lim_{x\to a}\left(\lim_{y\to b} f(x,y)\right)$ y $\lim_{y\to b}\left(\lim_{x\to a} f(x,y)\right)$. Si existen y son **distintos**, no hay límite. *(Cuidado: que coincidan NO demuestra que exista).*
  2. **Límites por trayectorias (Prop. 13.5):** acércate por rectas $y - b = m(x - a)$ o parábolas $y - b = m(x - a)^2$. Si el límite resultante **depende de $m$**, ¡el límite **no existe**!

* **Para demostrar que SÍ existe el límite $L$:**
  1. **Acotación directa:** acota $|f(x,y) - L|$ por una expresión que tienda a $0$ (por ejemplo usando $|\sin(\dots)| \le 1$, $|xy| \le \frac{x^2+y^2}{2}$, o $|x| \le \sqrt{x^2+y^2}$).
  2. **Coordenadas polares centradas en $(a, b)$:** haz $x = a + r\cos\theta$, $\ y = b + r\sin\theta$. Si $|f(a + r\cos\theta, b + r\sin\theta) - L|$ queda acotado por una expresión dependiente solo de $r$ que tiende a $0$ cuando $r \to 0^+$ (sin depender de $\theta$), el límite existe y vale $L$.

### 13.3 Continuidad y Teorema de Weierstrass (Teorema 13.1)

$f$ es continua en $\mathbf{a}$ si $\lim_{\mathbf{x}\to\mathbf{a}} f(\mathbf{x}) = f(\mathbf{a})$.

* **Teorema de Weierstrass (Teorema 13.1):** Si una función escalar $f: K \subset \mathbb{R}^k \to \mathbb{R}$ es **continua** sobre un conjunto **compacto** (cerrado y acotado) $K$, entonces alcanza en $K$ su **máximo absoluto** y su **mínimo absoluto**.

***

## Capítulo 14: Diferenciabilidad

### 14.1 Derivadas direccionales y Derivadas parciales

Imagina que $z = f(x, y)$ es la altura de una montaña. Si estás en el punto $\mathbf{a}$ y das un paso en la dirección de un vector $\mathbf{v}$, ¿qué pendiente notas? Eso es la **derivada según el vector $\mathbf{v}$**:

$$
D_{\mathbf{v}} f(\mathbf{a}) = \lim_{t \to 0} \frac{f(\mathbf{a} + t\mathbf{v}) - f(\mathbf{a})}{t}
$$

* **Derivada direccional formal (Def. 14.1):** cuando el vector dirección $\mathbf{v}$ tiene longitud $1$ ($\|\mathbf{v}\| = 1$).
* **Derivada parcial $i$-ésima ($D_i f(\mathbf{a}) = \frac{\partial f}{\partial x_i}(\mathbf{a})$):** es caminar justo en la dirección de uno de los ejes ($\mathbf{v} = \mathbf{e}_i$). En la práctica, derivas respecto a $x_i$ tratando **todas las demás variables como si fueran números constantes**.

:::note[Aviso clave de examen: ¿normalizar o no $\mathbf{v}$?]
En varios exámenes (Feb 2026 A, Sept 2026 A) piden *"derivada direccional según el vector $\mathbf{v} = (1, -1)$"*, donde $\|\mathbf{v}\| = \sqrt{2} \neq 1$.

* **Sin normalizar (derivada según $\mathbf{v}$, Prop. 14.5):** $D_{\mathbf{v}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{v}$.
* **Normalizando ($\mathbf{u} = \frac{\mathbf{v}}{\|\mathbf{v}\|}$, Def. 14.1):** $D_{\mathbf{u}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \dfrac{\mathbf{v}}{\|\mathbf{v}\|}$.
* En Septiembre 2026, el equipo docente dio por válidas **ambas respuestas**. En el examen, **indica claramente** qué convención usas (y si puedes, pon las dos).

:::

### 14.2 Diferenciabilidad, Matriz Jacobiana, Regla de la Cadena y Plano Tangente

Para una función vectorial $\mathbf{f} = (f_1, \dots, f_m): \mathbb{R}^k \to \mathbb{R}^m$, todas sus derivadas parciales de primer orden se guardan ordenadas en la **matriz jacobiana** $\mathbf{f}'(\mathbf{a}) \in \mathcal{M}_{m \times k}$:

$$
\mathbf{f}'(\mathbf{a}) = \begin{pmatrix} D_1 f_1(\mathbf{a}) & \cdots & D_k f_1(\mathbf{a}) \\ \vdots & \ddots & \vdots \\ D_1 f_m(\mathbf{a}) & \cdots & D_k f_m(\mathbf{a}) \end{pmatrix} \qquad \text{(cada fila } i \text{ corresponde a la componente } f_i \text{)}
$$

* **Caso escalar ($m=1$):** El **vector gradiente** $\nabla f(\mathbf{a}) = (D_1 f(\mathbf{a}), \dots, D_k f(\mathbf{a}))^T$ es esa única fila puesta en columna: $f'(\mathbf{a}) = \nabla f(\mathbf{a})^T$.
  * Si $f$ es diferenciable en $\mathbf{a}$, calcular cualquier derivada direccional es inmediato (Proposición 14.5):

    $$
    D_{\mathbf{v}} f(\mathbf{a}) = f'(\mathbf{a})\mathbf{v} = \nabla f(\mathbf{a})^T \mathbf{v}
    $$

  * El gradiente $\nabla f(\mathbf{a})$ apunta siempre en la **dirección de máximo crecimiento** de la función.

* **¿Cómo saber rápido si es diferenciable? (Teorema 14.1):**
  Si todas las derivadas parciales existen y son **continuas** en un entorno de $\mathbf{a}$ (clase $C^1$), entonces es **diferenciable** (y por tanto también continua). *(¡Cuidado!: en varias variables, la mera existencia de derivadas parciales —e incluso de todas las derivadas direccionales— **NO implica** continuidad ni diferenciabilidad.)*

#### Regla de la Cadena (Proposición 14.4 — ¡sale muchísimo!)

Si compones dos funciones $\mathbf{f} = \mathbf{g} \circ \mathbf{h}$, la matriz jacobiana de la composición es simplemente **multiplicar sus matrices jacobianas**:

$$
(\mathbf{g} \circ \mathbf{h})'(\mathbf{a}) = \mathbf{g}'(\mathbf{h}(\mathbf{a})) \cdot \mathbf{h}'(\mathbf{a})
$$

*(También sirve cuando una función es una integral cuyo límite depende de $x,y$, como $g(x,y) = \int_0^{x-2y+2} \phi(s)\,ds$: llamas $H(t)=\int_0^t \phi(s)\,ds$ y $t = x-2y+2$, y aplicas la regla de la cadena).*

#### Plano Tangente (Sección 14.2.5)

Es el equivalente a la recta tangente en 2D: el plano que mejor se pega a la superficie $z = f(x, y)$ en $(a, b, f(a, b))$:

$$
z = f(a, b) + D_1 f(a, b)(x - a) + D_2 f(a, b)(y - b)
$$

:::note[Mini-ejemplo de Examen (Septiembre 2025, Modelo A — Ej. 4.i)]
Plano tangente a $f(x, y) = \ln(x - 2y)$ en $(3, 1, 0)$:

* $f(3,1) = \ln(1) = 0$; $\quad D_1 f(3,1) = \left.\frac{1}{x-2y}\right|_{(3,1)} = 1$; $\quad D_2 f(3,1) = \left.\frac{-2}{x-2y}\right|_{(3,1)} = -2$.
* Plano tangente: $z = 0 + 1(x - 3) - 2(y - 1) \iff z = x - 2y - 1$.

:::

### 14.3 Derivadas de orden superior y Matriz Hessiana

Podemos derivar varias veces seguidas respecto a distintas variables: $D_{ij} f = D_j(D_i f)$ significa derivar primero respecto a $x_i$ y luego respecto a $x_j$.

* **Teorema de Schwarz (Teorema 14.8):** Si las derivadas cruzadas son continuas, **da igual el orden en que derives**: $D_{ij} f(\mathbf{a}) = D_{ji} f(\mathbf{a})$.
* **Matriz Hessiana $\nabla^2 f(\mathbf{a})$:** guarda todas las derivadas segundas en una matriz $k\times k$ (simétrica por Schwarz):

  $$
  \nabla^2 f(\mathbf{a}) = \begin{pmatrix} D_{11}f(\mathbf{a}) & D_{12}f(\mathbf{a}) & \cdots & D_{1k}f(\mathbf{a}) \\ D_{21}f(\mathbf{a}) & D_{22}f(\mathbf{a}) & \cdots & D_{2k}f(\mathbf{a}) \\ \vdots & \vdots & \ddots & \vdots \\ D_{k1}f(\mathbf{a}) & D_{k2}f(\mathbf{a}) & \cdots & D_{kk}f(\mathbf{a}) \end{pmatrix}
  $$

***

## Capítulo 15: Aplicaciones de la Diferenciabilidad

### 15.1 Formas cuadráticas y cómo clasificarlas

Dada una matriz simétrica $H \in \mathcal{M}_k$ (normalmente la Hessiana $\nabla^2 f(\mathbf{a})$), su **forma cuadrática** es $Q(\mathbf{x}) = \mathbf{x}^T H \mathbf{x}$. Saber qué signo tiene $Q(\mathbf{x})$ nos dirá si un punto crítico es mínimo, máximo o silla.

Tienes **dos métodos** para clasificarla (usa los menores principales para definida positiva/negativa/indefinida; si algún menor vale $0$, pásate a los autovalores):

| Tipo                      | Signo de $Q(\mathbf{x})$ ($\mathbf{x}\neq\mathbf{0}$) | Criterio 1: Autovalores $\lambda_i$ de $H$ | Criterio 2: Menores principales dominantes $\Delta_1, \dots, \Delta_k$ *(Teorema 15.2)* |
| :------------------------ | :---------------------------------------------------: | :----------------------------------------- | :-------------------------------------------------------------------------------------- |
| **Definida Positiva**     |                     Siempre $> 0$                     | Todos $\lambda_i > 0$                      | Todos positivos: $\Delta_1 > 0,\ \Delta_2 > 0, \dots,\ \Delta_k > 0$                    |
| **Definida Negativa**     |                     Siempre $< 0$                     | Todos $\lambda_i < 0$                      | Signos alternos desde $-$: $\Delta_1 < 0,\ \Delta_2 > 0,\ \Delta_3 < 0, \dots$          |
| **Semidefinida Positiva** |                 $\ge 0$ (toca el $0$)                 | Todos $\lambda_i \ge 0$ (alguno $= 0$)     | Si algún $\Delta_i = 0$, mejor usar autovalores                                         |
| **Semidefinida Negativa** |                 $\le 0$ (toca el $0$)                 | Todos $\lambda_i \le 0$ (alguno $= 0$)     | Si algún $\Delta_i = 0$, mejor usar autovalores                                         |
| **Indefinida**            |                Toma valores $>0$ y $<0$               | Hay $\lambda_i > 0$ y $\lambda_j < 0$      | *(Suficiente)* $\Delta_k \neq 0$ sin seguir ninguno de los dos patrones anteriores      |

*(Recuerda cómo se sacan los menores principales dominantes: $\Delta_1 = h_{11}$ es la esquina superior izquierda $1\times 1$; $\Delta_2$ es el determinante de la esquina $2\times 2$; y así hasta $\Delta_k = \det(H)$).*

### 15.2 Polinomio de Taylor en varias variables

En las cercanías de $\mathbf{a} \in \mathbb{R}^k$:

* **Orden 1 (aproximación lineal):** $p_1(\mathbf{x}) = f(\mathbf{a}) + \nabla f(\mathbf{a})^T (\mathbf{x} - \mathbf{a})$.
* **Orden 2 (aproximación cuadrática):**

  $$
  p_2(\mathbf{x}) = f(\mathbf{a}) + \nabla f(\mathbf{a})^T (\mathbf{x} - \mathbf{a}) + \frac{1}{2} (\mathbf{x} - \mathbf{a})^T \nabla^2 f(\mathbf{a}) (\mathbf{x} - \mathbf{a})
  $$

**Fórmula desarrollada para 2 variables $(x, y)$ en $(a, b)$:**

$$
p_2(x, y) = f(a, b) + D_1 f(a, b)(x - a) + D_2 f(a, b)(y - b) + \frac{1}{2}D_{11}f(a,b)(x-a)^2 + D_{12}f(a,b)(x-a)(y-b) + \frac{1}{2}D_{22}f(a,b)(y-b)^2
$$

:::note[Cuidado con el $\frac{1}{2}$ del término cruzado]
Como $D_{12} = D_{21}$ aparece dos veces en la matriz, el factor $\frac{1}{2}$ y el $2$ se cancelan: delante de $D_{12}f(a,b)(x-a)(y-b)$ **NO va $\frac{1}{2}$**.
:::

### 15.3 Extremos relativos (Teorema 15.3)

Para buscar los máximos y mínimos relativos de $f$ en un conjunto abierto:

1. **Paso 1 — Puntos críticos:** Resuelve el sistema de ecuaciones igualando el gradiente a cero:

   $$
   \nabla f(\mathbf{x}) = \mathbf{0} \iff \begin{cases} D_1 f(\mathbf{x}) = 0 \\ \vdots \\ D_k f(\mathbf{x}) = 0 \end{cases}
   $$

2. **Paso 2 — Clasificar cada punto crítico $\mathbf{a}$ con $\nabla^2 f(\mathbf{a})$:**
   * **En $\mathbb{R}^k$ ($k \ge 3$):** clasifica $H = \nabla^2 f(\mathbf{a})$ con la tabla anterior (**DP** $\implies$ mínimo local estricto; **DN** $\implies$ máximo local estricto; **Indefinida** $\implies$ punto de silla; **Semidefinida o nula** $\implies$ no decide).
   * **En 2 variables ($\mathbb{R}^2$)**, calcula $\Delta_1 = D_{11}f(\mathbf{a})$ y $\Delta_2 = \det \nabla^2 f(\mathbf{a}) = D_{11}D_{22} - (D_{12})^2$:
     * **$\Delta_1 > 0$ y $\Delta_2 > 0$** (Def. positiva) $\implies$ **Mínimo local estricto**.
     * **$\Delta_1 < 0$ y $\Delta_2 > 0$** (Def. negativa) $\implies$ **Máximo local estricto**.
     * **$\Delta_2 < 0$** (Indefinida) $\implies$ **Punto de silla** (sube por unas direcciones y baja por otras).
     * **$\Delta_2 = 0$** (Semidefinida o nula) $\implies$ **El criterio NO decide.**
       * *Qué hacer entonces:* acercarte por rectas/curvas sencillas (p. ej. $y=0$ o $y=x$ si $\mathbf{a}=(0,0)$) sirve para probar **punto de silla** si $f(\mathbf{x}) - f(\mathbf{a})$ cambia de signo, pero **no basta** para probar extremo local (requiere demostrar signo constante en todo un entorno de $\mathbf{a}$).

### 15.4 Concavidad y Convexidad en varias variables

Para $f \in C^2(U)$ en un abierto convexo $U \subset \mathbb{R}^k$:

* $f$ es **convexa** en $U$ $\iff \nabla^2 f(\mathbf{x})$ es **semidefinida positiva en sentido amplio** (todos los autovalores $\ge 0$, incluyendo definida positiva) en todo $U$.
* $f$ es **cóncava** en $U$ $\iff \nabla^2 f(\mathbf{x})$ es **semidefinida negativa en sentido amplio** (todos $\le 0$) en todo $U$.
* **Ventaja clave (Proposición 15.5):** Si $f$ es convexa en todo $U$, **cualquier mínimo local es automáticamente mínimo global** (y si es cóncava, cualquier máximo local es máximo global).

***

## 📌 Resumen rápido de la UD 5

* En $\mathbb{R}^2$, para demostrar que **no existe** límite usa trayectorias ($y=mx$ o $y=mx^2$); para probar que **sí existe**, acota o pasa a polares.
* **Derivada direccional:** $\nabla f(\mathbf{a})^T \mathbf{v}$ (indica si normalizas $\mathbf{v}$ o no).
* **Regla de la cadena:** jacobiana de la composición $=$ producto de jacobianas.
* **Extremos en $\mathbb{R}^2$:** $\nabla f = \mathbf{0}$ y luego mirar $\Delta_1 = D_{11}$ y $\Delta_2 = \det H$; si $\Delta_2 = 0$, estudiar a mano.
* 👉 **Para practicar con ejercicios reales resueltos:** [Chuleta Ficha 05](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/05_calculo_varias_variables_y_optimizacion).
