---
title: UD 2. Espacio de Coordenadas Rn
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
  - ud2
---

# 📐 UD 2. Espacio de Coordenadas $\mathbb{R}^n$

:::note[¿De qué va esta unidad?]
Pasamos de hacer cuentas mecánicas con matrices a entender la **geometría de los vectores** en $\mathbb{R}^n$. Verás cómo un sistema lineal es en realidad una pregunta sobre **combinaciones lineales**, qué es una **base** (el sistema de referencia desde el que medimos), cómo **cambiar de base** sin equivocarte de lado y cómo describir rectas y planos (**subespacios**) con ecuaciones **paramétricas** o **implícitas**.

* **Recursos:** 🎧 [Podcast EP02](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/05_podcast/ep02---espacio-de-coordenadas-rn) · 🖨️ [Chuleta Ficha 02 (Ejercicios resueltos)](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/02_espacios_bases_cambios_y_subespacios)

:::

***

## Capítulo 2: Combinaciones Lineales en $\mathbb{R}^n$ y Sistemas Lineales

### 2.1 El espacio $\mathbb{R}^n$ y sus operaciones

Un vector de $\mathbb{R}^n$ es una lista ordenada de $n$ números reales (que normalmente escribimos como columna):

$$
\mathbb{R}^n = \{(x_1, \dots, x_n) : x_1, \dots, x_n \in \mathbb{R}\}
$$

Con ellos solo hacemos dos operaciones básicas:

* **Sumar vectores** componente a componente: $(x_1, \dots, x_n) + (y_1, \dots, y_n) = (x_1 + y_1, \dots, x_n + y_n)$.
* **Escalar (estirar o encoger)** por un número $\lambda \in \mathbb{R}$: $\lambda (x_1, \dots, x_n) = (\lambda x_1, \dots, \lambda x_n)$.

### 2.2 Combinaciones lineales: mezclar ingredientes

Decimos que un vector $\mathbf{b}$ es **combinación lineal** de $\{\mathbf{a}_1, \dots, \mathbf{a}_k\}$ si podemos fabricar $\mathbf{b}$ sumando múltiplos de esos vectores (como mezclar ingredientes con cantidades $x_1, \dots, x_k$):

$$
\mathbf{b} = x_1 \mathbf{a}_1 + x_2 \mathbf{a}_2 + \dots + x_k \mathbf{a}_k
$$

**La conexión mágica con los sistemas lineales:**
Si colocas los vectores $\mathbf{a}_1, \dots, \mathbf{a}_k$ como **columnas** de una matriz $A = (\mathbf{a}_1 \mid \dots \mid \mathbf{a}_k)$, la mezcla anterior se escribe exactamente como:

$$
A \mathbf{x} = \mathbf{b}, \qquad \text{donde } \mathbf{x} = (x_1, \dots, x_k)^T
$$

Preguntar "¿es $\mathbf{b}$ combinación lineal de las columnas de $A$?" es exactamente lo mismo que preguntar "¿tiene solución el sistema $A\mathbf{x} = \mathbf{b}$?".

### 2.3 Independencia lineal y Rango

Un conjunto de vectores $\{\mathbf{a}_1, \dots, \mathbf{a}_k\}$ puede tener vectores **redundantes** (que se pueden fabricar usando los otros). Cuando **ninguno sobra**, decimos que son linealmente independientes:

* **Linealmente independientes (L.I.):** la única manera de fabricar el vector cero $\mathbf{0}$ es poniendo todos los coeficientes a cero:

  $$
  \lambda_1 \mathbf{a}_1 + \dots + \lambda_k \mathbf{a}_k = \mathbf{0} \implies \lambda_1 = \lambda_2 = \dots = \lambda_k = 0
  $$

* **Linealmente dependientes (L.D.):** existe alguna combinación no trivial que da $\mathbf{0}$ (si $k \ge 2$, equivale a que al menos un vector es combinación lineal de los demás; si $k = 1$, a que sea $\mathbf{0}$).

**¿Cómo se comprueba en la práctica?**
El **rango** de un conjunto de vectores es el rango de la matriz $A$ que forman:

1. Son **L.I.** $\iff \text{rango}(A) = k$ (todas las columnas aportan un pivote nuevo; ninguna sobra).
2. Si tienes **más vectores que dimensiones** ($k > n$ en $\mathbb{R}^n$), son **siempre L.D.**
3. **Atajo cuadrado ($n$ vectores en $\mathbb{R}^n$):** forman una matriz $n\times n$, luego son **L.I. $\iff \det(A) \neq 0$**.

:::note[Mini-ejemplo rápido en $\mathbb{R}^2$

* $\{(1,0),\ (0,1)\}$: $\det \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = 1 \neq 0 \implies$ **L.I.**
* $\{(1,2),\ (2,4)\}$: el segundo es el doble del primero ($\det = 0$) $\implies$ **L.D.**

:::

### 2.4 Sistemas lineales y Teorema de Rouché-Frobenius (Teorema 2.1)

Dado un sistema $A\mathbf{x} = \mathbf{b}$ con $A \in \mathcal{M}_{m \times n}$ ($n$ incógnitas) y matriz ampliada $(A \mid \mathbf{b})$:

| Comparación de rangos                                       | Qué significa                                                                     | Tipo de sistema                                       |
| :---------------------------------------------------------- | :-------------------------------------------------------------------------------- | :---------------------------------------------------- |
| $\text{rango}(A) \neq \text{rango}(A \mid \mathbf{b})$      | $\mathbf{b}$ aporta un pivote nuevo; no se puede fabricar con las columnas de $A$ | **Incompatible (SI)** — sin solución                  |
| $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = n$     | No falta ni sobra ningún grado de libertad                                        | **Compatible Determinado (SCD)** — 1 solución         |
| $\text{rango}(A) = \text{rango}(A \mid \mathbf{b}) = r < n$ | Hay $n - r$ columnas sin pivote (incógnitas libres)                               | **Compatible Indeterminado (SCI)** — $n-r$ parámetros |

#### La estructura de las soluciones: punto particular + núcleo ($\ker A$)

Cuando el sistema tiene infinitas soluciones, todas tienen la misma forma geométrica (una recta, un plano, etc. desplazado fuera del origen):

$$
\text{Sol}(A, \mathbf{b}) = \mathbf{x}_p + \ker A = \{\mathbf{x}_p + \mathbf{h} : \mathbf{h} \in \ker A\}
$$

* $\mathbf{x}_p$ es **una solución concreta** cualquiera del sistema completo (por ejemplo, poniendo los parámetros libres a $0$).
* $\ker A = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\}$ es el **núcleo** (todas las soluciones del sistema homogéneo igualado a cero), que es un subespacio de dimensión $\dim(\ker A) = n - \text{rango}(A)$.

:::note[Ejemplo real (PEC 2023-24 — Ej. 1)]
Si al resolver un sistema de 4 incógnitas llegas a:

$$
x_1 = -2,\quad x_2 = -3 - 3\lambda,\quad x_3 = -3 - 2\lambda,\quad x_4 = \lambda
$$

Separando los números fijos de lo que lleva $\lambda$:

$$
\text{Sol}(A, \mathbf{b}) = \underbrace{(-2, -3, -3, 0)}_{\mathbf{x}_p} + \lambda \underbrace{(0, -3, -2, 1)}_{\text{genera } \ker A}
$$

Así sacas al instante una base del núcleo: $\ker A = G[\{(0, -3, -2, 1)\}]$.

:::

***

## Capítulo 3: Estructura Vectorial de $\mathbb{R}^n$

### 3.1 y 3.2 Subespacios vectoriales de $\mathbb{R}^n$

Un **subespacio vectorial** $W \subset \mathbb{R}^n$ es un subconjunto que "funciona como un mini-espacio" por sí mismo: una recta o un plano **que pasa por el origen $\mathbf{0}$**.

:::note[Teorema de Caracterización (Teorema 3.1)]
Un conjunto no vacío $W \subset \mathbb{R}^n$ es subespacio vectorial $\iff$ es cerrado frente a combinaciones lineales:

$$
\forall \mathbf{u}, \mathbf{v} \in W,\ \forall \alpha, \beta \in \mathbb{R} \implies \alpha \mathbf{u} + \beta \mathbf{v} \in W
$$

**Filtro instantáneo de examen:** Todo subespacio contiene siempre al vector $\mathbf{0}$. Si $\mathbf{0} \notin W$ (por ejemplo, $x + y = 3$), **NO es subespacio**.

:::

* **Subespacio generado (Proposición 3.1):** Si coges unos vectores $S = \{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ y formas **todas** sus combinaciones lineales posibles, eso siempre es un subespacio vectorial, que se escribe $G[S]$ o $G[\{\mathbf{v}_1, \dots, \mathbf{v}_k\}]$.

**Dos operaciones entre subespacios $E_1$ y $E_2$:**

* **Intersección ($E_1 \cap E_2$):** vectores que están en los dos a la vez. Para calcularla, pasa ambos a ecuaciones implícitas y **junta todas las ecuaciones** en un mismo sistema.
* **Suma ($E_1 + E_2$):** vectores de la forma $\mathbf{u}_1 + \mathbf{u}_2$. Su sistema generador se obtiene **juntando los generadores** de ambos.
* **Fórmula de Grassmann:** $\dim(E_1 + E_2) = \dim E_1 + \dim E_2 - \dim(E_1 \cap E_2)$.

### 3.3 Sistemas generadores, Bases y Dimensión

Un conjunto $B = \{\mathbf{b}_1, \dots, \mathbf{b}_k\}$ es una **base** de un subespacio $W$ si cumple dos cosas justas y necesarias:

1. **Genera todo $W$** (no falta ningún vector para llegar a cualquier sitio de $W$).
2. **Es linealmente independiente** (no sobra ningún vector redundante).

* **Dimensión (Teorema 3.2):** Todas las bases de un mismo subespacio $W$ tienen exactamente el **mismo número de vectores**, llamado $\dim W$. Por ejemplo, $\dim \mathbb{R}^n = n$ y $\dim \{\mathbf{0}\} = 0$.
* **Atajo en $\mathbb{R}^n$ (Proposición 3.2):** Cualquier conjunto de $n$ vectores L.I. en $\mathbb{R}^n$ ($\det \neq 0$) es automáticamente una base de $\mathbb{R}^n$.

**¿Qué son las coordenadas $\mathbf{v}_B$?**
Cuando fijas una base $B = \{\mathbf{b}_1, \dots, \mathbf{b}_k\}$, cualquier vector $\mathbf{v} \in W$ se fabrica de **una única manera** mezclando las piezas de $B$. Los pesos de esa receta son sus **coordenadas respecto de $B$**:

$$
\mathbf{v} = \lambda_1 \mathbf{b}_1 + \dots + \lambda_k \mathbf{b}_k \quad \Longleftrightarrow \quad \mathbf{v}_B = (\lambda_1, \dots, \lambda_k)^T
$$

Si no te dicen ninguna base, siempre estamos usando la **base canónica** $E = \{\mathbf{e}_1, \dots, \mathbf{e}_n\}$, donde $\mathbf{e}_1 = (1,0,\dots,0)^T$, etc.

***

### 3.4 Matrices de Cambio de Base

Imagina que tienes un vector medido en la base $A$ ($\mathbf{x}_A$) y quieres saber cuánto mide en la base $B$ ($\mathbf{x}_B$). Para traducir de $A$ a $B$ multiplicas por la matriz $M_{A \to B}$:

$$
\mathbf{x}_B = M_{A \to B} \, \mathbf{x}_A
$$

:::note[Regla de oro UNED para construir $M_{A \to B}$]
La matriz de cambio $M_{A \to B}$ tiene por **columnas** los vectores de la base **de salida ($A$)** escritos en coordenadas de la base **de llegada ($B$)**:

$$
M_{A \to B} = \Big( (\mathbf{a}_1)_B \;\Big|\; (\mathbf{a}_2)_B \;\Big|\; \dots \;\Big|\; (\mathbf{a}_n)_B \Big)
$$

:::

#### Cómo calcularla sin liarse (Proposición 3.5)

1. **Si una de las bases es la canónica $E$:**
   * $M_{A \to E} = A$ (basta colocar los vectores de $A$ tal cual en columnas).
   * $M_{E \to A} = (M_{A \to E})^{-1} = A^{-1}$.

2. **Entre dos bases cualesquiera $A$ y $B$:** pasa por la canónica en medio ($A \to E \to B$, leyendo de derecha a izquierda):

   $$
   M_{A \to B} = M_{E \to B}\, M_{A \to E} = B^{-1} A
   $$

3. **Cambio en sentido contrario:**

   $$
   M_{B \to A} = (M_{A \to B})^{-1}
   $$

:::note[Ejemplo real de Examen (Febrero 2026, Modelo A — Ej. 1)]
Dadas $A = \{(1,1,0), (0,1,1), (1,0,1)\}$ y $B = \{(1,0,0), (1,1,0), (1,1,1)\}$ en $\mathbb{R}^3$:

1. **Comprobar que son bases:** Ponemos sus vectores por columnas:

   $$
   M_{A\to E} = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}\ (|A| = 2 \neq 0), \qquad M_{B\to E} = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}\ (|B| = 1 \neq 0)
   $$

2. **Cambio de $A$ a $B$:** Calculamos $B^{-1}$ y multiplicamos $B^{-1} A$:

   $$
   M_{A \to B} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix}
   $$

3. **Cambio inverso ($B$ a $A$):** Invertimos $M_{A \to B}$:

   $$
   M_{B \to A} = (M_{A \to B})^{-1} = \begin{pmatrix} \frac{1}{2} & 1 & \frac{1}{2} \\ -\frac{1}{2} & 0 & \frac{1}{2} \\ \frac{1}{2} & 0 & \frac{1}{2} \end{pmatrix}
   $$

:::

*(Nota: Si el enunciado te da directamente los vectores $\mathbf{v}_i$ escritos como combinación lineal de $\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3$, esos coeficientes ya son directamente las columnas de $M_{V \to U}$, sin necesitar la base canónica).*

***

### 3.5 Ecuaciones Paramétricas e Implícitas de Subespacios

Un subespacio $W \subset \mathbb{R}^n$ de dimensión $k$ se puede describir de dos maneras opuestas:

| Forma                        | Qué te da                                                                               | Cuántos elementos tiene                            |
| :--------------------------- | :-------------------------------------------------------------------------------------- | :------------------------------------------------- |
| **Paramétricas**             | Una receta constructiva con vectores de la base $\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ | **$k$ parámetros** ($\lambda_1, \dots, \lambda_k$) |
| **Implícitas (cartesianas)** | Las condiciones/reglas que deben cumplir las coordenadas $(x_1, \dots, x_n)$            | **$n - k$ ecuaciones** independientes $= 0$        |

:::note[Regla de oro de las dimensiones]
$\text{N.º de parámetros } (k) + \text{N.º de implícitas independientes } (n-k) = \text{Dimensión total } (n)$.
Por ejemplo, una recta ($k=1$) en $\mathbb{R}^3$ ($n=3$) lleva $1$ parámetro y $3 - 1 = 2$ ecuaciones implícitas.
:::

#### Cómo pasar de Paramétricas (o Generadores) $\longrightarrow$ Implícitas

1. Asegúrate de tener una **base** $\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ (elimina vectores dependientes si los hubiera). Así sabes que buscas **$n - k$ ecuaciones**.
2. **Opción A (Eliminar parámetros):** Despeja $\lambda_1, \dots, \lambda_k$ de $k$ ecuaciones sencillas y sustitúyelos en las $n - k$ restantes.
3. **Opción B (Determinantes, Sección 3.5.3):** Añade la columna $\mathbf{x} = (x_1, \dots, x_n)^T$ a la matriz $(\mathbf{v}_1 \mid \dots \mid \mathbf{v}_k)$. Para que $\mathbf{x}$ pertenezca al subespacio, el rango no puede subir a $k+1$: elige un menor $k\times k$ no nulo, **órlao** con la columna $\mathbf{x}$ y cada una de las $n-k$ filas sobrantes, e iguala cada determinante a $0$.

:::note[Ejemplo real (Septiembre 2022, Modelo A — Ej. 2.i)]
Sea $W = G[\{(1, 0, 0, 1),\ (0, -1, 0, 1)\}] \subset \mathbb{R}^4$.

* Los $2$ vectores son L.I. $\implies k = \dim W = 2$. Como estamos en $\mathbb{R}^4$ ($n=4$), habrá **$2$ parámetros** y **$4 - 2 = 2$ implícitas**.
* **Paramétricas:** $x_1 = \lambda_1,\quad x_2 = -\lambda_2,\quad x_3 = 0,\quad x_4 = \lambda_1 + \lambda_2$.
* **Implícitas:** Como $\lambda_1 = x_1$ y $\lambda_2 = -x_2$, sustituimos en las otras dos filas:

  $$
  x_3 = 0, \qquad x_1 - x_2 - x_4 = 0
  $$

:::

#### Cómo pasar de Implícitas $\longrightarrow$ Paramétricas y Base

1. Resuelve el sistema homogéneo $C\mathbf{x} = \mathbf{0}$ por Gauss-Jordan.
2. Si quedan $k = n - \text{rango}(C)$ variables libres, llámalas $\lambda_1, \dots, \lambda_k$ y despeja las demás en función de ellas (**paramétricas**).
3. Los vectores que multiplican a cada $\lambda_i$ forman automáticamente una **base** de $W$.

***

## 📌 Resumen rápido de la UD 2

* **Combinación lineal** $\mathbf{b} = \sum x_i \mathbf{a}_i$ equivale a resolver el sistema $A\mathbf{x} = \mathbf{b}$.
* **Rouché-Frobenius:** compatible $\iff \text{rango}(A) = \text{rango}(A \mid \mathbf{b})$; solución $= \mathbf{x}_p + \ker A$.
* **Cambio de base:** $\mathbf{x}_B = M_{A\to B}\mathbf{x}_A$, poniendo en **columnas** los vectores de $A$ en base $B$ ($M_{A\to B} = B^{-1}A$).
* **Subespacios:** en $\mathbb{R}^n$, $\dim W + \text{n.º implícitas} = n$.
* 👉 **Para practicar con ejercicios reales resueltos:** [Chuleta Ficha 02](/apuntes/01_semestre/07_fmi_fundamentos_matematicos/02_repaso_y_chuletas/chuletas/02_espacios_bases_cambios_y_subespacios).
