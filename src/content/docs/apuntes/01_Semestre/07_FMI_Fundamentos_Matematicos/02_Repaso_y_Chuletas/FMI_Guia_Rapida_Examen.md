---
title: Guía Rápida y Formulario de Examen (FMI)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - fmi
  - formulario
  - examen
---

# Guía Rápida y Formulario de Examen (FMI)

:::note[Estructura estándar del examen (2024–2026)]


* **Duración:** 120 minutos. **Sin calculadora.** Permitido **un único ejemplar** de material escrito (apuntes, libros, etc.).
* **Puntuación y escalas:** Examen sobre **9 puntos** (normalizado a $[0,10]$). Fórmula oficial (tope **10**): $\text{Final} = 0{,}9 \cdot \text{NPP} + 0{,}1 \cdot \text{NPEC} + 0{,}1 \cdot \text{NAA}$ si $\text{NPP} \ge 3{,}6$. **Sin PEC ni NAA:** $5{,}0/9$ ($\approx 5{,}6/10$). **Con PEC completa sin NAA:** $4{,}0/9$ ($\approx 4{,}44/10$); el $3{,}6/10$ solo aprueba sumando también `NAA`. **Ej. 1 y 2 obligatorios; Ej. 3 y 4 a elegir 1 de 2 apartados.**
* **Dossier completo con ejercicios resueltos:** [Índice y Radar de Examen (Fichas 00–07)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/00_indice_y_radar_de_examen) · [Ficha 07: Derivadas, Integrales y Valores](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/07_formulario_derivadas_integrales_y_valores).
* **4 ejercicios de desarrollo:**
  * **Ej. 1 (Álgebra básica — 2.5 o 3 ptos):** Operaciones internas, Gauss-Jordan ($\text{red}(A)$ y matriz de paso $P$ como producto de elementales), sistemas lineales y $\ker A$, cambios de base $M_{A \to B}$.
  * **Ej. 2 (Espacios vectoriales y Aplicaciones — 2 o 2.5 ptos):** Matriz asociada $M(F; A, B)$ (en $\mathbb{R}^n, \mathcal{P}_n, \mathcal{M}_2$), $\ker F$ / $\text{Im}\, F$ (paramétricas e implícitas), o **diagonalización** ($D, B$ y $C^k = B D^k B^{-1}$).
  * **Ej. 3 (Cálculo 1D o Varias Variables — 2 ptos, elegir 1 de 2 apartados):** En 2024–2026 el apartado 3(i) suele ser Cálculo 1D (monotonía, extremos, Taylor 1D, función inversa, integrales 1D o derivada de integral) y el **3(ii) suele ser Varias Variables (UD 5)** (jacobiana, Taylor 2D/3D, derivada de integral en $(x,y)$). *(Excepcionalmente, p. ej. Septiembre 2024 Modelo A, los bloques de Ej. 2 y Ej. 3 se intercambiaron).*
  * **Ej. 4 (Varias variables e Integrales dobles — 2 ptos, da a elegir 1 de 2 apartados):** Derivada direccional / jacobiana (regla de la cadena) / plano tangente / Hessiana / Taylor de orden 2 / extremos en $\mathbb{R}^2$, o **integral doble** (triángulo Tipo I/II o cambio a polares).

:::

***

## 1. Álgebra Lineal (UD 1 – UD 3)

### Matrices Elementales e Inversas

* **Intercambio $F_i \leftrightarrow F_j$:** $F_{ij}$, inversa $F_{ij}$.
* **Escalar $F_i \leftarrow \lambda F_i$ ($\lambda \neq 0$):** $F_i(\lambda)$, inversa $F_i(1/\lambda)$.
* **Suma $F_i \leftarrow F_i + \lambda F_j$ ($i \neq j$):** $F_{ij}(\lambda)$ ($\lambda$ en pos. $(i,j)$), inversa $F_{ij}(-\lambda)$.
* **Producto por la izquierda:** $(A \mid I) \to (\text{red}(A) \mid P) \implies PA = \text{red}(A)$, con $P = E_k \cdots E_2 E_1$ (primera operación a la derecha).
* **Inversa del producto:** $(E_k \cdots E_1)^{-1} = E_1^{-1} \cdots E_k^{-1}$.
* **Inversa por adjunta (Teorema 1.3):** $A^{-1} = \frac{1}{\det A} (\text{Adj}(A))^T$ (si $\det A \neq 0$).

### Sistemas Lineales y Subespacios

* **Rouché-Frobenius (Teorema 2.1):**
  * $\text{rango}(A) \neq \text{rango}(A \mid \mathbf{b}) \implies$ Incompatible.
  * $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = n \implies$ SCD.
  * $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = r < n \implies$ SCI ($n - r$ parámetros).
  * $\text{Sol}(A, \mathbf{b}) = \mathbf{x}_p + \ker A$, con $\dim(\ker A) = n - \text{rango}(A)$.
* **Subespacio $W \subset \mathbb{R}^n$ de dimensión $k$:**
  * Necesita $k$ vectores en la base ($k$ parámetros) y **$n - k$ ecuaciones implícitas** independientes.
  * **De paramétricas a implícitas:** añadir columna $\mathbf{x}$ a la matriz de la base e imponer $\text{rango} = k$ (orlando menores de orden $k+1$ e igualando $\det = 0$).

### Cambios de Base y Aplicaciones Lineales

* **Cambio de base $M_{A \to B}$:** columnas $=$ vectores de $A$ en coordenadas de $B$.

  $$
  \mathbf{x}_B = M_{A \to B}\, \mathbf{x}_A, \qquad M_{A \to B} = B^{-1} A \text{ (respecto a } E\text{)}, \qquad M_{B \to A} = (M_{A \to B})^{-1}
  $$

  *(donde $E$ es la base canónica).*

* **Matriz asociada $M(F; A, B)$:** columnas $= F(\mathbf{a}_j)_B$.

  $$
  F(\mathbf{v})_B = M(F; A, B)\, \mathbf{v}_A
  $$

* **Cambio de bases en $F$:**

  $$
  M(F; A', B') = M_{B \to B'}\, M(F; A, B)\, M_{A' \to A}
  $$

* **Teorema de la dimensión (Teorema 6.2):** $\dim(\ker F) + \dim(\text{Im}\, F) = \dim V$.

### Diagonalización (Capítulo 7)

1. Polinomio característico $p(\lambda) = |C - \lambda I|$ y ecuación característica $p(\lambda) = 0 \implies$ autovalores $\lambda_i$ con mult. algebraica $m_i$.
2. Subespacios propios $\mathbb{E}_i = \ker(C - \lambda_i I) \implies$ mult. geométrica $\dim \mathbb{E}_i$.
3. **Diagonalizable $\iff$** todas las raíces son reales ($\sum m_i = n$) y $\dim \mathbb{E}_i = m_i$ $\forall i$. *(Si hay $n$ reales distintos, es diagonalizable directo).*
4. $B =$ columnas de autovectores, $D = \text{diag}(\lambda_1, \dots, \lambda_n) \implies C = B D B^{-1} \implies C^k = B D^k B^{-1}$.

***

## 2. Cálculo en Una Variable (UD 4)

* **Límite del número $e$ ($1^\infty$):** $\lim a_n^{b_n} = \exp\!\big(\lim b_n(a_n - 1)\big)$.
* **Derivada de la inversa:** $(f^{-1})'(y_0) = \frac{1}{f'(x_0)}$ con $y_0 = f(x_0)$, o despejar $f^{-1}(y)$ y derivar.
* **Bolzano:** $f$ continua en $[a, b]$ y $f(a)f(b) < 0 \implies \exists c \in (a,b) : f(c) = 0$.
* **Weierstrass (Teorema 9.6):** $f$ continua en $[a,b]$ (compacto) $\implies$ alcanza máx. y mín. absolutos.
* **Taylor de orden $n$ en $a$:** $p_n(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k$; resto $R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$.
* **Extremos en $[a,b]$:** comparar $f(x)$ en $\{f'(x)=0\} \cup \{\text{no derivables}\} \cup \{a, b\}$. Si $f'(c) = f''(c) = 0$ ($c$ interior), mirar primera $f^{(n)}(c) \neq 0$ (Teorema 10.12: $n$ impar $\to$ punto de inflexión con tangente horizontal; $n$ par $\to$ extremo).
* **Métodos numéricos:**
  * Bisección: $c_k = \frac{a_k+b_k}{2}$, error $\le \frac{b_0 - a_0}{2^{n+1}}$.
  * Newton-Raphson: $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$.
  * Diferencia centrada: $f'(x) \approx \frac{f(x+h)-f(x-h)}{2h}$.

***

## 3. Cálculo en Varias Variables (UD 5)

* **Derivada según $\mathbf{v}$ / direccional** *(si $f$ es diferenciable en $\mathbf{a}$)*: $D_{\mathbf{v}} f(\mathbf{a}) = \nabla f(\mathbf{a})^T \mathbf{v}$.
  *(Ojo: si $\mathbf{v}$ no es unitario, la definición formal 14.1 normaliza $\mathbf{u} = \mathbf{v}/\|\mathbf{v}\|$; conviene indicar si se normaliza o no).*

* **Regla de la cadena (Prop. 14.4):** $(\mathbf{g} \circ \mathbf{h})'(\mathbf{a}) = \mathbf{g}'(\mathbf{h}(\mathbf{a}))\, \mathbf{h}'(\mathbf{a})$.

* **Plano tangente a $z = f(x, y)$ en $(a, b)$:** $z = f(a,b) + D_1 f(a,b)(x-a) + D_2 f(a,b)(y-b)$.

* **Taylor orden 2 en $(a, b)$:**

  $$
  p_2(x,y) = f(a,b) + D_1 f(a,b)(x-a) + D_2 f(a,b)(y-b) + \frac{1}{2}D_{11}f(a,b)(x-a)^2 + D_{12}f(a,b)(x-a)(y-b) + \frac{1}{2}D_{22}f(a,b)(y-b)^2
  $$

* **Extremos relativos en $\mathbb{R}^2$ ($\nabla f(a,b) = \mathbf{0}$, Teoremas 15.2 y 15.3):**
  Sea $\Delta_1 = D_{11}f(a,b)$ y $\Delta_2 = \det \nabla^2 f(a,b) = D_{11}D_{22} - (D_{12})^2$:
  * $\Delta_1 > 0,\ \Delta_2 > 0 \implies$ **Mínimo local estricto** (Hessiana def. pos.).
  * $\Delta_1 < 0,\ \Delta_2 > 0 \implies$ **Máximo local estricto** (Hessiana def. neg.).
  * $\Delta_2 < 0 \implies$ **Punto de silla** (Hessiana indefinida).
  * $\Delta_2 = 0 \implies$ **No decide** (evaluar $\Delta f$ sobre trayectorias prueba **punto de silla** si cambia de signo, pero **no** basta para probar extremo local: se exige signo constante de $\Delta f$ en un entorno).
    *(En $\mathbb{R}^k$, $k \ge 3$: Hessiana DP $\to$ mínimo, DN $\to$ máximo, indefinida $\to$ silla, semidefinida/nula $\to$ no decide.)*

***

## 4. Integración (UD 6)

* **Derivada con límites variables:** $\dfrac{d}{dx}\displaystyle\int_{g(x)}^{h(x)} f(s)\,ds = f(h(x))h'(x) - f(g(x))g'(x)$.
* **Partes:** $\int u\,dv = uv - \int v\,du$ (ALPES).
* **Integrales dobles:**
  * **Tipo I ($x$ constante):** $\int_a^b \int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\,dx$.
  * **Tipo II ($y$ constante):** $\int_c^d \int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\,dy$.
  * **Polares:** $x = x_0 + r\cos\theta,\ y = y_0 + r\sin\theta \implies \boxed{dx\,dy = r\,dr\,d\theta}$.
  * **Cambio de variable general:** $dx\,dy = |\det \Phi'(u,v)|\,du\,dv$.

***

## 5. Checklist anti-errores antes de entregar

1. ¿En operaciones internas comprobaste que el neutro/resultado **pertenece al conjunto** $M$?
2. ¿En $PA = \text{red}(A)$ multiplicaste las matrices elementales **de derecha a izquierda**?
3. ¿En la matriz adjunta para $A^{-1}$ **transpusiste** $\text{Adj}(A)$?
4. ¿En $M_{A \to B}$ pusiste en **columnas** las coordenadas de $A$ respecto de $B$?
5. ¿En Taylor de 2 variables pusiste el factor $\frac{1}{2}$ delante de $D_{11}$ y $D_{22}$, pero **no** (o con el $2\cdot\frac{1}{2}=1$) delante de $D_{12}$?
6. ¿En polares añadiste la **$r$ del jacobiano** ($r\,dr\,d\theta$) y revisaste bien el cuadrante de $\theta$?
