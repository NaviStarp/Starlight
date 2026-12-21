---
title: UD 3. Espacios Vectoriales y Aplicaciones Lineales
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - fmi
  - algebra
  - ud3
---

# 📐 UD 3. Espacios Vectoriales y Aplicaciones Lineales

:::note[¿De qué va esta unidad?]
Aquí das dos pasos clave: primero descubres que los polinomios o las matrices se comportan **exactamente igual** que los vectores de $\mathbb{R}^n$ gracias a las coordenadas (**isomorfismo canónico**); segundo, estudias las **aplicaciones lineales** (funciones entre espacios que se representan con una matriz) y aprendes a **diagonalizar matrices**, una técnica estrella de examen para simplificar potencias y sistemas.

* **Recursos:** 🎧 [Podcast EP03](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep03---espacios-vectoriales-y-aplicaciones-lineales) · 🖨️ [Chuleta Ficha 03 (Ejercicios resueltos)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/03_aplicaciones_lineales_y_diagonalizacion)

:::

***

## Capítulo 4: Espacios Vectoriales Generales y Aplicaciones Lineales

### 4.1 Espacios vectoriales generales $(V, +, \cdot)$

Un **espacio vectorial** no tiene por qué ser solo listas de números como $\mathbb{R}^n$. Cualquier conjunto $V$ donde puedas **sumar elementos** y **multiplicarlos por números reales** cumpliendo las reglas habituales (asociativa, conmutativa, neutro, opuesto y distributivas) es un espacio vectorial.

**Los 4 espacios que aparecen en exámenes:**

| Espacio                                 | Qué contiene                                                  |                Dimensión                | Base canónica                                                                                                                                                           |
| :-------------------------------------- | :------------------------------------------------------------ | :-------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| $\mathbb{R}^n$                          | Vectores de $n$ números                                       |                   $n$                   | $\{\mathbf{e}_1, \dots, \mathbf{e}_n\}$                                                                                                                                 |
| **Polinomios $\mathcal{P}_n$**          | Polinomios de grado $\le n$: $a_0 + a_1 x + \dots + a_n x^n$  |                 $n + 1$                 | $\{1, x, x^2, \dots, x^n\}$                                                                                                                                             |
| **Matrices $\mathcal{M}_{m \times n}$** | Matrices $m \times n$ (p. ej. $\mathcal{M}_2$ de $2\times 2$) | $m \cdot n$ *(en $\mathcal{M}_2$: $4$)* | $\left\{\begin{pmatrix}1&0\\0&0\end{pmatrix}, \begin{pmatrix}0&1\\0&0\end{pmatrix}, \begin{pmatrix}0&0\\1&0\end{pmatrix}, \begin{pmatrix}0&0\\0&1\end{pmatrix}\right\}$ |
| **Todos los polinomios $\mathcal{P}$**  | Polinomios de cualquier grado                                 |               **Infinita**              | $\{1, x, x^2, x^3, \dots\}$                                                                                                                                             |

*(Ojo al detalle: $\mathcal{P}_2$ tiene dimensión **$3$**, no $2$, porque también está el término independiente $1$).*

### 4.2 Aplicaciones lineales

Una **aplicación lineal** $F: V \to W$ es una función entre dos espacios vectoriales que **respeta las sumas y los múltiplos**:

$$
F(\alpha \mathbf{u} + \beta \mathbf{v}) = \alpha F(\mathbf{u}) + \beta F(\mathbf{v}) \qquad \forall \mathbf{u}, \mathbf{v} \in V,\ \forall \alpha, \beta \in \mathbb{R}
$$

*(Consecuencia directa: toda aplicación lineal lleva el cero al cero, $F(\mathbf{0}_V) = \mathbf{0}_W$. Si ves que $F(\mathbf{0}) \neq \mathbf{0}$, ya sabes que **no es lineal**).*

Toda aplicación lineal tiene **dos subespacios fundamentales** que describen por completo cómo funciona:

1. **Núcleo ($\ker F \subset V$):** Todo lo del espacio de **salida** que la aplicación aplasta al cero:

   $$
   \ker F = \{\mathbf{v} \in V : F(\mathbf{v}) = \mathbf{0}_W\}
   $$

   * *¿Para qué sirve?* Te dice si $F$ pierde información: **$F$ es inyectiva $\iff \ker F = \{\mathbf{0}_V\}$**.

2. **Imagen ($\text{Im}\, F \subset W$):** Todo lo que puede salir como resultado en el espacio de **llegada**:

   $$
   \text{Im}\, F = \{F(\mathbf{v}) : \mathbf{v} \in V\}
   $$

   * *Truco práctico:* Si $\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ es una base de $V$, entonces $\text{Im}\, F = G[\{F(\mathbf{a}_1), \dots, F(\mathbf{a}_n)\}]$.
   * **$F$ es suprayectiva $\iff \text{Im}\, F = W$**.

### 4.4 Isomorfismos e Isomorfismo Canónico con $\mathbb{R}^n$

Un **isomorfismo** es una aplicación lineal **biyectiva** (inyectiva y suprayectiva a la vez): significa que dos espacios son "gemelos" en estructura aunque sus elementos se escriban distinto.

:::note[El truco maestro: Isomorfismo Canónico (Proposición 4.3)]
Si $V$ tiene dimensión $n$ y fijas una base $A$, la regla que cambia cada elemento $\mathbf{v} \in V$ por su lista de coordenadas $\mathbf{v}_A \in \mathbb{R}^n$ es un **isomorfismo**.

**¿Por qué te salva la vida?** Porque gracias a esto, si te piden comprobar independencia lineal, sacar bases o hallar ecuaciones implícitas de un subespacio de **polinomios** ($\mathcal{P}_2$) o **matrices** ($\mathcal{M}_2$), lo traduces a sus coordenadas en $\mathbb{R}^3$ o $\mathbb{R}^4$ y lo resuelves exactamente igual que en la UD 2.

:::

***

## Capítulo 5: Aplicaciones Lineales entre Espacios de Dimensión Finita

### 5.1 Matriz asociada a una aplicación lineal (Definición 5.1)

Cuando $V$ tiene base $A = \{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ y $W$ tiene base $B = \{\mathbf{b}_1, \dots, \mathbf{b}_m\}$, la aplicación $F$ queda totalmente guardada en una única matriz $M(F; A, B) \in \mathcal{M}_{m \times n}$.

**¿Cómo se construye?**
Calculas la imagen de cada vector de la base de salida $A$, la pasas a coordenadas de la base de llegada $B$, y pones esas coordenadas **en columnas**:

$$
M(F; A, B) = \Big( F(\mathbf{a}_1)_B \;\Big|\; F(\mathbf{a}_2)_B \;\Big|\; \dots \;\Big|\; F(\mathbf{a}_n)_B \Big)
$$

**¿Para qué sirve?** Para calcular cualquier imagen multiplicando la matriz por las coordenadas del vector:

$$
F(\mathbf{v})_B = M(F; A, B)\, \mathbf{v}_A
$$

:::note[Ejemplo real (PEC 2023-24 — Ej. 2)]
Sea $F: \mathcal{P}_2 \to \mathbb{R}^2$ definida por $F(p) = (p'(1),\, p(0))$, con bases $A = \{p_0 = x^2,\ p_1 = -2x^2 - 2x + 1,\ p_2 = -1\}$ y $B = \{(0,1),\ (-1,0)\}$.

1. **Calculamos las imágenes de $A$ y las escribimos en base $B$:**
   * $F(x^2) = (2, 0) = 0(0,1) - 2(-1,0) \implies F(p_0)_B = (0, -2)^T$
   * $F(-2x^2-2x+1) = (-6, 1) = 1(0,1) + 6(-1,0) \implies F(p_1)_B = (1, 6)^T$
   * $F(-1) = (0, -1) = -1(0,1) + 0(-1,0) \implies F(p_2)_B = (-1, 0)^T$

2. **Colocamos por columnas:**

   $$
   M(F; A, B) = \begin{pmatrix} 0 & 1 & -1 \\ -2 & 6 & 0 \end{pmatrix}
   $$

3. **Comprobación con $q(x) = -x^2 + 7$:** Sus coordenadas en $A$ son $q_A = (-1, 0, -7)^T$ (ya que $-1\cdot x^2 + 0\cdot p_1 - 7\cdot(-1) = -x^2 + 7$). Multiplicamos:

   $$
   F(q)_B = \begin{pmatrix} 0 & 1 & -1 \\ -2 & 6 & 0 \end{pmatrix} \begin{pmatrix} -1 \\ 0 \\ -7 \end{pmatrix} = \begin{pmatrix} 7 \\ 2 \end{pmatrix}
   $$

   Si lo haces directo: $F(q) = (-2, 7) = 7(0,1) + 2(-1,0) \implies (7, 2)^T$. ¡Clavado!

:::

### 5.2 Cambio de bases en aplicaciones lineales (Fórmula 5.2 / Prop. 5.1)

Si ya conoces la matriz $M(F; A, B)$ y quieres cambiar a unas nuevas bases $A'$ en la salida y $B'$ en la llegada:

$$
M(F; A', B') = M_{B \to B'} \; M(F; A, B) \; M_{A' \to A}
$$

:::note[Cómo no olvidar jamás el orden (leer de derecha a izquierda)]
Sigue el viaje de un vector que entra en coordenadas de $A'$:

$$
\mathbf{v}_{A'} \xrightarrow{M_{A' \to A}} \mathbf{v}_A \xrightarrow{M(F; A, B)} F(\mathbf{v})_B \xrightarrow{M_{B \to B'}} F(\mathbf{v})_{B'}
$$

* **En $\mathbb{R}^n \to \mathbb{R}^m$ desde las canónicas ($E_n, E_m$):** $M(F; A, B) = B^{-1} \, M(F; E_n, E_m) \, A$.
* **Endomorfismo ($V = W$, misma base a izquierda y derecha):** $M(F; A', A') = M_{A' \to A}^{-1}\, M(F; A, A)\, M_{A' \to A}$ (se llaman **matrices semejantes**).

:::

***

## Capítulo 6: Aplicaciones Lineales entre Espacios de Coordenadas

Cualquier aplicación lineal $F: \mathbb{R}^n \to \mathbb{R}^m$ en bases canónicas es multiplicar por una matriz: $F(\mathbf{x}) = M\mathbf{x}$. Y en cualquier par de bases $A, B$, todo se reduce a estudiar la matriz $M = M(F; A, B) \in \mathcal{M}_{m \times n}$:

1. **Cómo sacar $\ker F$ (en coordenadas de $A$):**
   Resuelve el sistema homogéneo $M \mathbf{x}_A = \mathbf{0}$.
   * Las filas independientes de $M$ (o $\text{red}(M)$) igualadas a $0$ son directamente las **ecuaciones implícitas** de $\ker F$.
   * Parametrizando obtienes una **base** de $\ker F$.

2. **Cómo sacar $\text{Im}\, F$ (en coordenadas de $B$):**
   $\text{Im}\, F$ es el subespacio generado por las **columnas de $M$**.
   * $\dim(\text{Im}\, F) = \text{rango}(M)$.
   * **Base de $\text{Im}\, F$:** toma las columnas **originales de $M$** que corresponden a las columnas con pivote en $\text{red}(M)$ *(no cojas las de $\text{red}(M)$, porque las operaciones por filas cambian el espacio columna)*.

3. **Comprobación obligatoria — Teorema de la Dimensión (Teorema 6.2):**

   $$
   \dim(\ker F) + \dim(\text{Im}\, F) = \dim V = n \quad (\text{n.º de columnas de } M)
   $$

***

## Capítulo 7: Diagonalización de Matrices

Multiplicar una matriz $C$ normal por un vector mezcla todas las coordenadas. **Diagonalizar** consiste en buscar una base especial donde la matriz se vuelva **diagonal** ($D$), es decir, donde cada eje solo se estire o encoja sin mezclarse con los demás.

### 7.1 y 7.2 Autovalores, Autovectores y Subespacios Propios

* Un **autovector** de $C \in \mathcal{M}_n$ es un vector no nulo $\mathbf{v} \neq \mathbf{0}$ cuya dirección **no gira** al aplicarle $C$: solo cambia de tamaño (y quizá de sentido) por un factor $\lambda \in \mathbb{R}$, llamado **autovalor**:

  $$
  C \mathbf{v} = \lambda \mathbf{v} \iff (C - \lambda I_n)\mathbf{v} = \mathbf{0}
  $$

* **¿Cómo encontrar los $\lambda$?** Resolviendo la **ecuación característica**:

  $$
  p(\lambda) = |C - \lambda I_n| = 0
  $$

  Al factorizar $p(\lambda)$, el exponente $m_i$ con que aparece $(\lambda - \lambda_i)^{m_i}$ es la **multiplicidad algebraica** de $\lambda_i$.

* **¿Cómo encontrar los autovectores de $\lambda_i$?** Forman el **subespacio propio** $\mathbb{E}_i$:

  $$
  \mathbb{E}_i = \ker(C - \lambda_i I_n) = \{\mathbf{x} \in \mathbb{R}^n : (C - \lambda_i I_n)\mathbf{x} = \mathbf{0}\}
  $$

  La dimensión de este subespacio es la **multiplicidad geométrica** $d_i = \dim \mathbb{E}_i = n - \text{rango}(C - \lambda_i I_n)$, y siempre cumple $1 \le \dim \mathbb{E}_i \le m_i$.

### 7.3 Cuándo es diagonalizable y cómo hacerlo paso a paso (Teorema 7.1 / 7.2)

:::note[Criterio completo de diagonalización en $\mathbb{R}$]
$C \in \mathcal{M}_n$ es **diagonalizable** en $\mathbb{R}$ $\iff$ se cumplen **estas dos condiciones**:

1. **Todas** las raíces de $p(\lambda) = 0$ son **reales** ($\sum m_i = n$; si hay raíces complejas, **no** es diagonalizable).
2. En cada autovalor $\lambda_i$, las dos multiplicidades coinciden: **$\dim \mathbb{E}_i = m_i$**.

**Atajo estrella (Proposición 7.3):** Si obtienes **$n$ autovalores reales distintos**, no hace falta comprobar multiplicidades: es **automáticamente diagonalizable** porque $1 \le \dim \mathbb{E}_i \le m_i = 1 \implies \dim \mathbb{E}_i = 1$.

:::

**Receta en 4 pasos:**

1. Calcula $p(\lambda) = |C - \lambda I|$ y halla sus raíces $\lambda_i$ y sus multiplicidades $m_i$. *(Truco de comprobación: si todas las raíces son reales, su suma con multiplicidades $=$ traza de $C$, y su producto $= \det C$).*
2. Para cada $\lambda_i$, resuelve $(C - \lambda_i I)\mathbf{x} = \mathbf{0}$ para sacar una base de $\mathbb{E}_i$ y comprobar que $\dim \mathbb{E}_i = m_i$.
3. Si falla alguno, para: **no es diagonalizable**.
4. Si todos cumplen:
   * Coloca todas las bases de $\mathbb{E}_i$ en **columnas** formando la matriz regular $B$ (esos vectores forman la base $\mathcal{A}$ de autovectores).
   * Coloca en la diagonal de $D$ los autovalores $\lambda_i$ **en el mismo orden exacto** que sus vectores en $B$.
   * Entonces se cumple:

     $$
     D = B^{-1} C B \quad \Longleftrightarrow \quad C = B D B^{-1}
     $$

### Aplicación estrella de examen: Calcular potencias $C^k$ (Septiembre 2026 — Ej. 2)

Si necesitas $C^7$ o $C^{100}$, multiplicar $C$ tantas veces sería eterno. Usando $C = B D B^{-1}$, las parejas $B^{-1}B$ del medio se cancelan y queda:

$$
C^k = B D^k B^{-1}
$$

donde $D^k$ es facilísima: solo elevas a $k$ cada número de la diagonal.

:::note[Ejemplo real (Septiembre 2026, Modelo A — Ej. 2)]
Sea $C = \begin{pmatrix} -1 & -2 \\ 3 & 4 \end{pmatrix}$. Estudie si es diagonalizable y calcule $C^7$.

1. **Autovalores:** $p(\lambda) = \begin{vmatrix} -1-\lambda & -2 \\ 3 & 4-\lambda \end{vmatrix} = \lambda^2 - 3\lambda + 2 = (\lambda - 2)(\lambda - 1) = 0 \implies \lambda_1 = 2,\ \lambda_2 = 1$.
   *(Dos raíces reales distintas $\implies$ diagonalizable por Prop. 7.3).*

2. **Autovectores:**
   * Para $\lambda_1 = 2$: $(C - 2I)\mathbf{x} = \mathbf{0} \implies -3x - 2y = 0 \implies \mathbf{v}_1 = (-2, 3)^T$.
   * Para $\lambda_2 = 1$: $(C - I)\mathbf{x} = \mathbf{0} \implies -2x - 2y = 0 \implies \mathbf{v}_2 = (-1, 1)^T$.

3. **Matrices $D$ y $B$:**

   $$
   D = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} -2 & -1 \\ 3 & 1 \end{pmatrix}, \qquad B^{-1} = \begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix}
   $$

4. **Potencia $C^7$:**

   $$
   C^7 = B D^7 B^{-1} = \begin{pmatrix} -2 & -1 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 2^7 & 0 \\ 0 & 1^7 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -3 & -2 \end{pmatrix} = \begin{pmatrix} -253 & -254 \\ 381 & 382 \end{pmatrix}
   $$

:::

***

## 📌 Resumen rápido de la UD 3

* **Isomorfismo canónico:** trabajar con polinomios $\mathcal{P}_n$ o matrices $\mathcal{M}_2$ equivale a trabajar con sus coordenadas en $\mathbb{R}^{n+1}$ o $\mathbb{R}^4$.
* **$M(F; A, B)$:** columnas $= F(\mathbf{a}_j)_B$, y cumple $F(\mathbf{v})_B = M(F; A, B)\mathbf{v}_A$.
* **Cambio de base en $F$:** $M(F; A', B') = M_{B\to B'}\,M(F; A, B)\,M_{A'\to A}$.
* **Teorema de la dimensión:** $\dim(\ker F) + \dim(\text{Im}\, F) = \dim V$.
* **Diagonalización:** raíces reales y $\dim \mathbb{E}_i = m_i$; entonces $C = B D B^{-1}$ y $C^k = B D^k B^{-1}$.
* 👉 **Para practicar con ejercicios reales resueltos:** [Chuleta Ficha 03](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/03_aplicaciones_lineales_y_diagonalizacion).
