---
title: Matriz y Listas de Adyacencia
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
  - grafos
---

# Matriz y Listas de Adyacencia

Una **matriz de adyacencia** y unas **listas de adyacencia** son las dos formas estándar de representar un grafo en la memoria del ordenador.

Para entenderlas, imagina un grafo sencillo con $3$ nodos ($1, 2, 3$) donde:

* El nodo $1$ conecta con el nodo $2$ y con el $3$.
* El nodo $2$ conecta solo con el $3$.
* El nodo $3$ no tiene conexiones salientes.

## 1. Matriz de adyacencia

Es una **tabla o cuadrícula bidimensional de tamaño $n \times n$** (siendo $n$ el número total de vértices).

* Las filas representan el **nodo origen** y las columnas el **nodo destino**.
* En cada celda `MA[i, j]` se coloca un **$1$** (o valor booleano *cierto*) si existe una arista directa desde el nodo $i$ hasta el nodo $j$, y un **$0$** (o *falso*) si no existe conexión.
* Si el grafo tiene pesos o costes (grafo valorado), en lugar de $1$ se anota el valor numérico del enlace y en lugar de $0$ se suele usar un símbolo como $\infty$ o un guion para indicar que no hay camino directo.

**Ejemplo visual de la tabla:**

| Origen / Destino |  1  |  2  |  3  |
| :--------------: | :-: | :-: | :-: |
|       **1**      |  0  |  1  |  1  |
|       **2**      |  0  |  0  |  1  |
|       **3**      |  0  |  0  |  0  |

* **Propiedad clave:** Si el grafo es **no dirigido**, la arista $(u, v)$ es la misma que $(v, u)$, por lo que la matriz resulta **simétrica** respecto a la diagonal principal.

## 2. Listas de adyacencia

En lugar de una matriz completa, consiste en un **vector (array) de tamaño $n$, donde cada posición contiene una lista con los vecinos** a los que se puede llegar directamente desde ese nodo.

* La posición `[i]` del array apunta a una lista enlazada que guarda únicamente los identificadores de los nodos a los que apunta $i$.
* Si el nodo no tiene conexiones salientes, su lista queda vacía (marcada habitualmente con un puntero nulo `null` o fin de lista `*`).

**Ejemplo visual:**

* **Posición `[1]`** $\rightarrow$ `[2]` $\rightarrow$ `[3]` $\rightarrow$ `null`
* **Posición `[2]`** $\rightarrow$ `[3]` $\rightarrow$ `null`
* **Posición `[3]`** $\rightarrow$ `null` *(lista vacía)*

## 3. Diferencias clave para el examen

* **Espacio en memoria:**
  * La **matriz** reserva siempre espacio para todas las combinaciones posibles ($\Theta(n^2)$), aunque casi no haya aristas.
  * Las **listas** solo reservan espacio para los nodos y las conexiones que realmente existen ($\Theta(n + a)$, donde $a$ es el número de aristas).
* **¿Cuándo usar cada una?**
  * Usa **matriz de adyacencia** si el grafo es **denso** (tiene muchísimas aristas, $a \approx n^2$) o si necesitas comprobar de inmediato en tiempo constante ($O(1)$) si dos nodos están conectados (mirando directamente la celda `MA[i, j]`).
  * Usa **listas de adyacencia** si el grafo es **disperso** (tiene pocas aristas, $a \ll n^2$), ya que no desperdicias memoria guardando ceros y recorrer los adyacentes de un nodo es mucho más rápido.
