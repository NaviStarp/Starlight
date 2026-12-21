---
title: Dudas y Conceptos Clave — Grafos (PREDA)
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

# Dudas y Conceptos Clave — Grafos (PREDA)

### 1. ¿Qué es una componente conexa?

Imagina un conjunto de islas conectadas por puentes:

* Si desde cualquier isla puedes llegar caminando a cualquier otra a través de los puentes, todo el archipiélago forma una **única componente conexa** (el grafo es conexo).
* Si el archipiélago está dividido en dos grupos de islas sin puentes entre ellos, tienes **dos componentes conexas**.

Formalmente, una **componente conexa** es un **subgrafo conexo maximal**:

* **Conexo:** Dentro de ese grupo, existe al menos un camino para ir de cualquier vértice a cualquier otro.
* **Maximal:** Significa que está "completo"; no puedes añadirle ningún otro nodo del grafo manteniendo la conexión con ellos.

> **Ejemplo visual del libro (Figura 2.4):**
>
> Tienes los nodos $\{1,2,3,4\}$ conectados entre sí por aristas, y por otro lado los nodos $\{5,6,7\}$ conectados entre sí, pero **ninguna arista une al grupo $\{1,2,3,4\}$ con el grupo $\{5,6,7\}$**.
>
> Este grafo tiene **2 componentes conexas**: la primera es $\{1,2,3,4\}$ y la segunda es $\{5,6,7\}$.

En grafos dirigidos (con flechas) se llama **componente fuertemente conexa**: es un grupo maximal de nodos donde para cada par de nodos $u$ y $v$, puedes ir de $u$ a $v$ **y** regresar de $v$ a $u$ siguiendo el sentido de las flechas (como $\{1,2,3\}$ en la Figura 2.5). *(Matiz fe de erratas: las CFC forman una partición de los vértices; un vértice aislado es una CFC de tamaño 1).*

### 2. Punto 4: Recorridos de grafos (DFS y BFS)

Recorrer un grafo significa visitar todos sus vértices de manera ordenada sin quedarse atrapado en bucles ni olvidar ninguno. Para evitar repetir, usamos un vector auxiliar `visitado[]` con booleanos.

#### A. Recorrido en Profundidad (DFS - *Depth-First Search*)

* **Idea intuitiva:** Es como resolver un laberinto. Avanzas por un camino tan lejos como puedas ("hacia el fondo"). Cuando llegas a un callejón sin salida (un nodo sin vecinos no visitados), **retrocedes** al paso anterior y pruebas otra bifurcación.
* **Mecanismo:** Es recursivo por naturaleza (o utiliza una **Pila / LIFO**).
* **Equivalencia:** En un árbol, equivale a un recorrido en **preorden** (visitas el nodo actual y luego te lanzas recursivamente por sus hijos).
* **Paso a paso:**
  1. Empiezas en un nodo $u$ y marcas `visitado[u] = cierto`.
  2. Miras su primer vecino no visitado $v$ y te vas a él de inmediato (`RecProfundidadRecursivo(v)`).
  3. No sigues mirando los otros vecinos de $u$ hasta que la llamada de $v$ haya terminado por completo.

#### B. Recorrido en Anchura (BFS - *Breadth-First Search*)

* **Idea intuitiva:** Funciona como tirar una piedra al agua y observar las ondas expansivas. Explora primero todos los vecinos inmediatos (a distancia 1), luego todos los vecinos de esos vecinos (a distancia 2), y así nivel por nivel.
* **Mecanismo:** No es recursivo; necesita obligatoriamente una **Cola (FIFO)**.
* **Propiedad de oro (examen):** En grafos sin pesos, BFS encuentra siempre el **camino más corto** (el que menos aristas tiene) desde el origen a cualquier nodo.
* **Paso a paso:**
  1. Metes el nodo inicial en la Cola y lo marcas como visitado.
  2. Mientras la cola no esté vacía: sacas el primer nodo $u$, miras **todos** sus vecinos no visitados, los marcas como visitados y los metes al final de la cola.

### 3. Punto 5: Algoritmos y conceptos avanzados

#### A. Árboles y Bosques de Recubrimiento

Cuando ejecutas un recorrido (DFS o BFS) en un grafo conexo, "descubres" nodos a través de ciertas aristas.

* Las aristas que utilizas para visitar por primera vez un nodo forman un **Árbol de Recubrimiento** (pasan por todos los nodos, pero sin ningún ciclo).
* Las aristas que descartas porque conducían a nodos ya visitados se quedan fuera del árbol (en los esquemas se dibujan con líneas discontinuas).
* **¿Y si el grafo no es conexo?** El recorrido no puede saltar de una "isla" a otra por sí solo. Genera un árbol para cada componente conexa; al conjunto de todos esos árboles se le llama **Bosque de Recubrimiento**.

#### B. Puntos de Articulación y Biconexión

* **Punto de articulación:** Es un nodo "crítico" cuya eliminación (junto con las aristas que tocan en él) rompe el grafo, separándolo en dos o más componentes conexas.
  * *Ejemplo real:* En una red de ordenadores, un router crítico es un punto de articulación: si se apaga, una parte de la oficina se queda sin internet.
* **Grafo biconexo:** Un grafo conexo que **no tiene ningún punto de articulación**. Es una red tolerante a fallos: si se cae un nodo cualquiera, la comunicación entre los restantes sigue siendo posible (para $|N| \ge 3$, tiene conectividad $k \ge 2$; $K_2$ es biconexo sin puntos de articulación pero tiene $k=1$).

**¿Cómo se calculan matemáticamente los puntos de articulación?**
Se hace un DFS y se calculan dos valores numéricos para cada nodo:

1. `numOrden[v]`: El turno o momento en que se visita el nodo durante el DFS (1.º, 2.º, 3.º...).
2. `bajo[v]`: El menor valor `numOrden` alcanzable desde $v$ bajando por el árbol (0 o más aristas de árbol) y usando como máximo un "atajo" (arista de retroceso).

* **Regla de decisión:**
  * **La raíz del árbol DFS** es punto de articulación si tiene **2 o más hijos** en el árbol.
  * **Cualquier otro nodo $v$** es punto de articulación si tiene algún hijo $w$ con `bajo[w] >= numOrden[v]` (lo que significa que $w$ no tiene ningún atajo para subir más arriba de $v$; si quitas $v$, $w$ queda totalmente aislado del resto).

#### C. Ordenación Topológica (en DAGs)

* Un **GDA (Grafo Dirigido Acíclico)** o **DAG** es un grafo con flechas que no tiene ningún camino cerrado (sin ciclos).
* Se utiliza para modelar **dependencias o prerrequisitos** de tareas (por ejemplo: para cursar PREDA antes hay que cursar Programación I).
* La **ordenación topológica** consiste en colocar todos los nodos en una fila recta de forma que todas las flechas apunten estrictamente de izquierda a derecha (ninguna tarea se realiza antes de cumplir sus prerrequisitos).
* **Algoritmo de Kahn:**
  1. Busca los nodos que tengan **grado de entrada 0** (tareas que no dependen de nadie).
  2. Los procesa, los saca del grafo y elimina sus arcos salientes.
  3. Repite el proceso con los nuevos nodos que se queden con grado de entrada 0 hasta ordenar todas las tareas.
