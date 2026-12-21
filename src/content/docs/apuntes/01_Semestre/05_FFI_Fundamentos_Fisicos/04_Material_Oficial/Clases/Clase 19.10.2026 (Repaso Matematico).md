---
title: Clase 19.10.2026 — Repaso de Derivadas, EDOs e Integrales
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - ffi
  - uned
  - calculo
  - repaso
---

# Clase 19.10.2026 — Repaso de Derivadas, EDOs e Integrales

## 1. Derivadas: ¿A qué ritmo cambia algo?

La derivada sirve para medir la **rapidez con la que cambia algo en un instante exacto**.

* **En física:**

  * Si mides la **posición**, su derivada es la **velocidad** (cómo cambia la posición con el tiempo).

  * Si mides la **velocidad**, su derivada es la **aceleración** (cómo cambia la velocidad con el tiempo).

### Tres ideas clave que debes recordar

1. **La derivada de una constante es cero:**

   Si vas en coche con el control de crucero a 100 km/h todo el rato, tu velocidad no cambia. Como el cambio es nulo, la aceleración (su derivada) vale **0**.

2. **Pico o esquina = No se puede derivar:**

   En una función con forma de triángulo o en $V$ (como el valor absoluto), puedes dibujar la gráfica sin levantar el lápiz (es **continua**). Pero justo en la punta o esquina no hay una inclinación clara: cambia de golpe. Por eso, **en los picos no existe la derivada**.

3. **Continuidad vs. Derivabilidad:**

   * Si una función es derivable en un punto, seguro que es continua (no tiene saltos).

   * Pero al revés no siempre se cumple: puede ser continua y tener una esquina donde no se pueda derivar.

### Reglas básicas para hacer derivadas

* **Potencia:** bajas el exponente a multiplicar y le restas 1.

  Ejemplo: $(x^3)' = 3x^2$

* **Suma o resta:** derivas cada término por separado.

  Ejemplo: $(x^2 + 5x)' = 2x + 5$

* **Multiplicar por un número:** el número se queda igual.

  Ejemplo: $(4x^3)' = 4 \cdot (3x^2) = 12x^2$

* **División (regla del cociente):**

  $$
  \left(\frac{\text{arriba}}{\text{abajo}}\right)' = \frac{\text{arriba}' \cdot \text{abajo} - \text{arriba} \cdot \text{abajo}'}{(\text{abajo})^2}
  $$

  *(Es decir: la derivada del de arriba por el de abajo sin derivar, menos el de arriba sin derivar por la del de abajo, todo dividido entre el de abajo al cuadrado).*

## 2. Ecuaciones Diferenciales de 1.er orden

Son ecuaciones donde la incógnita no es un simple número $x$, sino una **función desconocida**, y dentro de la ecuación aparece su derivada primera ($y'$ o $\frac{dy}{dt}$).

* **¿Para qué sirven en física?**

  La mayoría de las leyes de la naturaleza no te dicen dónde está un objeto, sino **cómo cambia**.

  * Por ejemplo: "El calor se pierde más rápido cuanto mayor es la diferencia de temperatura con el exterior". Al escribir esa frase en matemáticas, obtienes una ecuación diferencial.

* **Cómo se resuelven las más sencillas (variables separables):**

  Pones todo lo que tenga $y$ a un lado del igual y todo lo que tenga $t$ (tiempo) al otro lado. Luego, integras ambos lados.

## 3. Integrales: El camino inverso y la acumulación

La integral es fundamentalmente la **operación contraria a derivar** (también se le llama primitiva o antiderivada).

* Si derivar la posición te da la velocidad...

* **Integrar la velocidad te devuelve la posición**.

### Integral indefinida (con $+ C$)

Cuando integras sin límites, siempre se añade una constante $+ C$ al final:

$$
\int 2x \, dx = x^2 + C
$$

*(Se pone $+ C$ porque al derivar $x^2 + 5$, $x^2 + 20$ o $x^2 - 3$, en todos los casos la derivada da $2x$, ya que los números sueltos se convierten en 0).*

### Integral definida: El área bajo la curva

Una integral definida tiene dos números límites, por ejemplo entre $a$ y $b$: $\int_a^b f(x) \, dx$.

Geométricamente representa el **área encerrada** entre la gráfica y el eje horizontal.

* **En física:** Representa la acumulación total. Si multiplicas velocidad por tiempo obtienes el desplazamiento; si la velocidad varía, la integral de esa gráfica te da el desplazamiento exacto entre el instante $a$ y el instante $b$ *(si quieres la distancia total recorrida, se integra $|v(t)|$)*.

* **Cómo calcularla (Regla de Barrow):**

  1. Buscas la función integrada (la primitiva).

  2. Sustituyes el número de arriba ($b$).

  3. Sustituyes el número de abajo ($a$).

  4. Restas ambos resultados: **$F(b) - F(a)$** *(resultado en $b$ menos resultado en $a$)*.

### ¿Cómo calcular el área real cuando la curva cruza el eje?

La integral considera **positivas** las zonas por encima del eje y **negativas** las zonas por debajo. Si calculas la integral del tirón de $a$ a $b$, las partes de abajo restarán a las de arriba (te dará el balance neto, no la superficie total).

Para calcular el **área geométrica real**:

1. **Busca los cortes con el eje:** Iguala la función a cero ($f(x) = 0$) para ver dónde cruza la línea horizontal.

2. **Separa en trozos:** Si cruza en un punto intermedio, haces una integral para el primer tramo y otra para el segundo.

3. **Pasa todo a positivo:** Tomas cada trozo en positivo (en valor absoluto) y los sumas.

***

## Apéndice esencial para FFI (Reglas, funciones clave y EDO separable)

* **Regla del producto:** $(uv)' = u'v + uv'$.
* **Regla de la cadena:** $(f(g(x)))' = f'(g(x))\cdot g'(x)$. *(Ej.: $(e^{-t/\tau})' = -\frac{1}{\tau} e^{-t/\tau}$).*

| Función          | Derivada                | Primitiva ($+C$)                  |
| :--------------- | :---------------------- | :-------------------------------- |
| $\sin(\omega t)$ | $\omega\cos(\omega t)$  | $-\frac{1}{\omega}\cos(\omega t)$ |
| $\cos(\omega t)$ | $-\omega\sin(\omega t)$ | $\frac{1}{\omega}\sin(\omega t)$  |
| $e^{at}$         | $a e^{at}$              | $\frac{1}{a}e^{at}$               |
| $\ln x$ ($x>0$)  | $1/x$                   | $x\ln x - x$                      |
| $1/r$ ($r>0$)    | $-1/r^2$                | $\ln r$                           |

* **EDO separable de 1.er orden resuelta (descarga RC — Cap. 5.2):**
  $\frac{dv_C}{dt} = -\frac{v_C}{RC} \implies \frac{dv_C}{v_C} = -\frac{dt}{RC} \implies \ln v_C = -\frac{t}{RC} + K \implies v_C(t) = v_C(0)\,e^{-t/(RC)}$
