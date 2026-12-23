---
title: Guía Rápida de Examen — PREDA
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - preda
  - formulario
---

# ⚡ Guía Rápida de Examen (PREDA)

:::note[Formato y reglas oficiales del examen (Guía 2026/27)]


* **Prácticas Java (BlueJ/JDK) OBLIGATORIAS:** sin ambas aprobadas **no se corrige el examen**. Exigen **asistencia presencial obligatoria** (también si vas a septiembre). Baremo discreto: **Aprobado `+0,5`**, **Notable `+0,75`**, **Sobresaliente `+1`** por práctica.
* **Examen (80%, 120 min, sin material):** **6 preguntas test** en **hoja de lectura óptica** (`+1`, fallo `-0,3`; mínimo `3` pts para corregir el problema — **¡ojo: `3` aciertos + `1` fallo = `2,7 < 3` ⇒ suspenso automático!**) + **1 problema de desarrollo (4 puntos)**.
* **Rúbrica excluyente del problema (4 puntos, orden estricto — fallar el apartado 1 anula los 4 puntos enteros):**
  1. Elección razonada + **estructura general del esquema** + aplicación al problema (**0,5 pts**).
  2. Estructuras de datos necesarias (**0,5 pts, solo si 1 es correcto**).
  3. Algoritmo completo refinando el esquema (**2,5 pts, solo si 1 es correcto**; demostración de optimalidad si Voraz; ecuaciones de recurrencia si PD).
  4. Estudio del coste (**0,5 pts, solo si 1 es correcto**).
* **Nota mínima en examen:** **`4,5`**, pero **solo aprueba si $0{,}8\cdot\text{Ex} + P_1 + P_2 \ge 5{,}0$** (con `4,5` exige $P_1+P_2 \ge 1{,}4$, ej. 2 Notables `+1,5`; con 2 Aprobados `+1,0` se necesita $\ge 5{,}0$ en el examen).

:::

***

## 1. ¿Qué esquema elegir en el problema de desarrollo?

| Si el enunciado pide...                                                                                 | Esquema recomendado               | Por qué / Condición clave                                                                    |
| :------------------------------------------------------------------------------------------------------ | :-------------------------------- | :------------------------------------------------------------------------------------------- |
| **Optimizar** y existe una elección local segura que **nunca hay que deshacer**                         | **Voraz (*Greedy*)**              | Demostrar optimalidad (inducción / intercambio / conjunto prometedor).                       |
| Dividir en subproblemas **independientes** del mismo tipo (sin solapamiento)                            | **Divide y Vencerás**             | Plantear `trivial`, `descomponer`, `combinar` y resolver recurrencia $T(n)$.                 |
| Optimizar o contar cuando los subproblemas **se solapan** y hay **Principio de Optimalidad de Bellman** | **Programación Dinámica**         | Ecuación de recurrencia + tabla + orden de llenado (filas/cols/diagonales) + reconstrucción. |
| Encontrar **una o todas las soluciones factibles** (satisfacer restricciones, no optimizar)             | **Vuelta Atrás (*Backtracking*)** | Grafo implícito + DFS + vector solución + `Completable` + desmarcar al retroceder.           |
| **Optimizar** en un espacio combinatorio donde **falla el voraz** y no cabe PD polinomial               | **Ramificación y Poda**           | Montículo (mínimos o máximos) + `EstimacionOpt` + `EstimacionPes` / `cota`.                  |

***

## 2. Problemas clásicos que aparecen en varios temas (Comparativa)

### A. Problema de la Mochila

* **Objetos fraccionables:** **Voraz** ($O(n \log n)$ ordenando por $v_i/p_i$).
* **Objetos indivisibles (0-1) con volúmenes enteros pequeños:** **Programación Dinámica** ($O(nV)$ tiempo y espacio).
* **Objetos indivisibles (0-1) con pesos reales o $V$ enorme:** **Ramificación y Poda** (montículo de máximos, `estOpt` = mochila fraccionable voraz, cota $O(2^n)$).

### B. Camino más corto en grafos

* **Grafo no ponderado (mínimo n.º de aristas) o grafo infinito:** **BFS** ($O(n+a)$ listas / $O(n^2)$ matriz).
* **Desde un origen a todos (pesos $\ge 0$):** **Dijkstra** ($O(n^2)$ matriz / $O((n+a)\log n)$ listas+montículo).
* **Entre todos los pares de nodos (pesos $\ge 0$, o incluso negativos sin ciclos negativos en Floyd):**
  * Grafo **denso**: **Floyd** (PD, $O(n^3)$ tiempo, $O(n^2)$ espacio).
  * Grafo **disperso** *(pesos $\ge 0$)*: $n$ veces **Dijkstra** con montículo ($O(n(n+a)\log n)$, o $O(n \cdot a \log n)$ si $a \ge n$).
* **Grafo dirigido acíclico por etapas (río abajo, todos los pares):** **Programación Dinámica** por diagonales ($O(n^3)$; desde un único origen en un DAG es $O(n+a)$).

### C. Árbol de Recubrimiento Mínimo (ARM / MST)

* **Grafo denso ($a \approx n^2$):** **Prim** con matriz ($O(n^2)$).
* **Grafo disperso ($a \ll n^2$):** **Kruskal** ($O(a \log n)$) o Prim con listas+montículo ($O(a \log n)$ supuesto grafo conexo; en general $O((n+a)\log n)$).

### D. Distancia de edición entre dos cadenas $X, Y$

* **Costes unitarios (1 por operación):** **Programación Dinámica** ($O(nm)$ tiempo y espacio).
* **Costes arbitrarios ($c_b, c_i, c_s$):** **Programación Dinámica** adaptando costes ($O(nm)$, exacto y recomendable; *la versión de Ramificación y Poda del libro tiene 3 defectos algorítmicos y cota $O(3^m)$*).

### E. Ciclos Hamiltonianos vs. Viajante de Comercio (TSP)

* **Encontrar todos / alguno (sin pesos):** **Vuelta Atrás** (fijar nodo 1, vector `incluidos[]`, comprobar arista de cierre `g[v[n],1]`, $O(n!)$).
* **Ciclo de coste mínimo (con pesos):** **Ramificación y Poda** (montículo de mínimos, `cota <- infinito`, `estOpt = costeT + (n-k+1)*minArista`, $O(n!)$).

***

## 3. Fórmulas imprescindibles de memoria

1. **Máximo de aristas en grafo simple ($n$ vértices, sin bucles):**
   * No dirigido: $\dfrac{n(n-1)}{2}$ | Dirigido: $n(n-1)$.
2. **Montículo en vector `T[1..n]`:**
   * Hijos de `i`: `2i` y `2i+1`; Padre: `i div 2`.
   * `CreaMonticuloLineal` (`Hundir` desde `n div 2` hasta `1`): **$O(n)$**.
   * `CreaMonticulo` (`Flotar` desde `2` hasta `n`): **$O(n \log n)$**.
3. **Hash:** Factor de carga $\delta = n/m$ (mantener $< 0.5$).
   * Lineal: $(h'(k) + i) \bmod m$ | Cuadrático: $(h'(k)+c_1 i + c_2 i^2)\bmod m$ ($c_2 \neq 0$; solo visita $(m+1)/2$ celdas incluso con $m$ primo, exige $\delta < 0{,}5$) | Doble: $(h_1(k)+i\cdot h_2(k))\bmod m$ ($h_2 \neq 0$, $h_2 \neq h_1$, primo relativo con $m$).
4. **Recurrencias DyV:**
   * $T(n) = aT(n/b) + cn^k \Rightarrow \Theta(n^k)$ si $a < b^k$; $\Theta(n^k \log n)$ si $a = b^k$; $\Theta(n^{\log_b a})$ si $a > b^k$.
   * $T(n) = aT(n-b) + cn^k \Rightarrow \Theta(n^k)$ si $a < 1$; $\Theta(n^{k+1})$ si $a = 1$; $\Theta(a^{n/b})$ si $a > 1$.
5. **Puntos de articulación (DFS):**
   * Raíz de $AR$ si tiene $> 1$ hijos en $AR$.
   * Nodo $v \neq \text{raíz}$ si tiene algún hijo $w$ con `bajo[w] >= numOrden[v]`.
