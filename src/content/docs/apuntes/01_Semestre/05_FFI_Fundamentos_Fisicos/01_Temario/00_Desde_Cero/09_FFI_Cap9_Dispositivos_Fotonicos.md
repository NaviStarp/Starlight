---
title: 09 — Dispositivos Fotónicos desde Cero
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - desde-cero
  - cap9
  - fotonica
  - optoelectronica
  - fibra-optica
---

# ⚡ 09. Dispositivos Fotónicos desde Cero

:::note[¿Qué vas a dominar al terminar este capítulo?]


* Pasar de longitud de onda ($\lambda$) a energía de un fotón en julios y en electronvoltios ($\text{eV}$).
* Distinguir en una sola frase qué hace cada componente optoelectrónico (LDR, célula solar, fotodiodo, LED, láser, CCD, fotomultiplicador).
* Calcular en 30 segundos el **ángulo límite ($\theta_c$)**, la **apertura numérica ($\text{NA}$)** y la **atenuación** en fibra óptica — candidatos muy probables a miniproblema en el formato 2026/27.

:::

***

## 📖 Diccionario de símbolos del Capítulo 9

|     Símbolo    | Nombre                          |                     Unidad                     | Qué es en palabras llanas                                                                      |
| :------------: | :------------------------------ | :--------------------------------------------: | :--------------------------------------------------------------------------------------------- |
|       $c$      | Velocidad de la luz en el vacío |           $3\times 10^8\ \text{m/s}$           | Lo rápido que viaja la luz sin chocar con ningún material.                                     |
|    $\lambda$   | Longitud de onda                | $\text{m}$ (o $\text{nm} = 10^{-9}\ \text{m}$) | Distancia entre dos crestas seguidas de la onda (define el "color").                           |
|  $\nu$ (ó $f$) | Frecuencia                      |          $\text{Hz}$ ($\text{s}^{-1}$)         | Cuántas crestas pasan por segundo ($c = \lambda \cdot \nu$).                                   |
|       $h$      | Constante de Planck             |  $6.626\times 10^{-34}\ \text{J}\cdot\text{s}$ | Factor que convierte frecuencia de onda en energía del fotón ($E = h\nu$).                     |
| $1\ \text{eV}$ | Electronvoltio                  |        $1.602\times 10^{-19}\ \text{J}$        | Unidad pequeñita de energía comodísima para átomos y semiconductores.                          |
|       $n$      | Índice de refracción            |              (sin unidad, $\ge 1$)             | Cuánto frena un material a la luz ($n = c/v$). Vidrio $\approx 1.5$.                           |
|   $\text{NA}$  | Apertura Numérica               |                  (sin unidad)                  | "Anchura del cono" por donde acepta luz una fibra óptica ($\text{NA} = \sqrt{n_1^2 - n_2^2}$). |

***

## 1. La luz: onda y lluvia de "paquetes" llamados fotones

La luz tiene doble cara: viaja como una onda electromagnética, pero cuando choca contra un átomo entrega la energía en paquetes individuales llamados **fotones**.

* **Relación onda ($\lambda$ y frecuencia $\nu$):**

  $$
  c = \lambda \cdot \nu \qquad \Longrightarrow \qquad \nu = \frac{c}{\lambda}
  $$

* **Energía de UN fotón:**

  $$
  E = h\nu = \frac{h c}{\lambda}
  $$

* **¡Atajo de oro en electronvoltios ($\text{eV}$)!** Para pasar julios a $\text{eV}$, divides entre $1.602\times 10^{-19}$. Si $\lambda$ está en nanómetros ($\text{nm}$):

  $$
  E\ (\text{eV}) \approx \frac{1240}{\lambda\ (\text{nm})} \qquad \text{(en cálculos exactos usa } h = 6.626\times 10^{-34},\ c = 3\times 10^8,\ 1\ \text{eV} = 1.602\times 10^{-19}\ \text{J)}
  $$

* **¿Cuándo absorbe luz un semiconductor?**
  Para que un fotón arranque un electrón y salte la banda prohibida (*gap* $E_g$), tiene que traer **al menos** energía $E_g$ ($E_{\text{fotón}} \ge E_g$). Como a mayor $\lambda$ hay *menor* energía, existe una **longitud de onda máxima de corte**:

  $$
  \lambda_{\text{corte}} = \frac{h c}{E_g}
  $$

  *(Si $\lambda > \lambda_{\text{corte}}$, los fotones no tienen fuerza para saltar el muro y atraviesan el cristal sin crear corriente).*

***

## 2. Mapa de dispositivos optoelectrónicos (en 1 frase cada uno)

Piensa en dos familias: **emisores** (electricidad $\to$ luz) y **detectores** (luz $\to$ electricidad).

### Emisores de luz

* **LED (Diodo emisor de luz):** Unión PN polarizada en **directa**. Los electrones caen del nivel alto al bajo y sueltan fotones de forma **espontánea** (luz normal, incoherente).
* **Diodo Láser (LD):** Los fotones rebotan dentro de un espejo-cavidad provocando **emisión estimulada** en cascada (luz **coherente**, todos los fotones marchan al mismo paso, ideal para fibra larga distancia).

### Detectores y sensores de luz

| Dispositivo                     | Cómo funciona en palabras llanas                                                                                    | Polarización                   |
| :------------------------------ | :------------------------------------------------------------------------------------------------------------------ | :----------------------------- |
| **Fotorresistor (LDR)**         | Resistencia sensible a la luz: cuanta **más luz** le da, **menos resistencia** ofrece.                              | Sin polaridad (pasivo)         |
| **Célula fotovoltaica (Solar)** | Como una pila que carga con el sol: unión PN **sin batería externa** que produce voltaje y corriente.               | **Sin polarización**           |
| **Fotodiodo**                   | Diodo enchufado **al revés (inversa)**: solo deja pasar una corriente proporcional a la luz que recibe. Muy rápido. | **Polarización inversa**       |
| **Fototransistor**              | Un fotodiodo unido a la base de un BJT: amplifica la fotocorriente por $(\beta + 1)$. Más sensible, más lento.      | Activa (base óptica)           |
| **CCD**                         | Matriz de mini-condensadores MOS (píxeles de cámara) que guardan carga proporcional a la luz y la leen en fila.     | Relojes de desplazamiento      |
| **Fotomultiplicador (PMT)**     | Un solo fotón arranca 1 electrón que choca contra placas en cadena (**dinodos**), multiplicándose en millones.      | Muy alto voltaje ($\text{kV}$) |

***

## 3. Fibra óptica: cómo atrapar la luz dentro de un pelo de vidrio

:::note[Analogía cotidiana: El pasillo de espejos (Reflexión Interna Total)]
Una fibra óptica tiene un corazón central (**núcleo**, índice $n_1$) envuelto por una funda (**revestimiento**, índice $n_2$) donde siempre **$n_1 > n_2$**.
Cuando un rayo de luz intenta salir de un sitio más denso ($n_1$) a otro menos denso ($n_2$) rozando la pared con un ángulo mayor que el **ángulo límite ($\theta_c$)**, no puede escapar y **rebota el 100% hacia dentro** sin pérdidas de espejo!
:::

### Las 3 fórmulas de fibra óptica que te pueden pedir en miniproblemas

1. **Ángulo límite o crítico ($\theta_c$)** dentro del núcleo (medido respecto a la perpendicular de la pared):

   $$
   \sin\theta_c = \frac{n_2}{n_1} \implies \theta_c = \arcsin\!\left(\frac{n_2}{n_1}\right)
   $$

2. **Apertura Numérica ($\text{NA}$) y ángulo máximo de entrada ($\theta_a$) desde el aire ($n_0 = 1$):**

   $$
   \text{NA} = n_0 \sin\theta_a = \sqrt{n_1^2 - n_2^2}
   $$

   *(Si el rayo entra desde fuera más inclinado que $\theta_a$, chocará demasiado de frente contra la pared interior y se escapará del núcleo!).*

3. **Atenuación en decibelios por kilómetro ($\alpha$):**

   $$
   \alpha\ [\text{dB/km}] = \frac{10}{L(\text{km})}\log_{10}\!\left(\frac{P_{\text{entrada}}}{P_{\text{salida}}}\right)
   $$

   *(En este logaritmo usa **`log` en base 10**, NO `ln`!).*

### Monomodo vs. Multimodo

* **Multimodo:** núcleo ancho ($50\text{–}62.5\ \mu\text{m}$). Entran muchos rayos rebotando por caminos distintos $\implies$ unos llegan antes que otros (**dispersión modal**), deformando los pulsos en distancias largas.
* **Monomodo:** núcleo finísimo ($8\text{–}10\ \mu\text{m}$). Solo cabe un rayo recto $\implies$ **cero dispersión modal**, alcanza decenas de kilómetros a altísima velocidad.

***

## 📝 Ejercicios resueltos paso a paso

### Nivel 1 — Básico: Energía de un fotón y longitud de onda de corte

> **Enunciado:** El silicio tiene una banda prohibida $E_g = 1.12\ \text{eV}$. (a) ¿Cuál es la longitud de onda máxima $\lambda_{\text{corte}}$ capaz de generar un par electrón–hueco? (b) ¿La detecta el silicio si le enviamos luz infrarroja de $\lambda = 1550\ \text{nm}$?

1. **Pasar $E_g$ de $\text{eV}$ a julios ($\text{J}$):**

   $$
   E_g = 1.12\cdot (1.602\times 10^{-19}) = 1.7942\times 10^{-19}\ \text{J}
   $$

2. **Calcular $\lambda_{\text{corte}}$:**

   $$
   \lambda_{\text{corte}} = \frac{h c}{E_g} = \frac{(6.626\times 10^{-34})\cdot (3\times 10^8)}{1.7942\times 10^{-19}} = \frac{1.9878\times 10^{-25}}{1.7942\times 10^{-19}} = \mathbf{1.108\times 10^{-6}\ \text{m}} = \mathbf{1108\ \text{nm}}
   $$

3. **Comprobar con $\lambda = 1550\ \text{nm}$:**
   Como $1550\ \text{nm} > 1108\ \text{nm}$, los fotones de $1550\ \text{nm}$ traen **menos** energía ($0.80\ \text{eV} < 1.12\ \text{eV}$) y **NO** los absorbe el silicio (para $1550\ \text{nm}$ se usan otros materiales como InGaAs o Ge).

***

### Nivel 2 — Miniproblema: Ángulo crítico y Apertura Numérica de una fibra

> **Enunciado:** Una fibra óptica tiene núcleo con $n_1 = 1.48$ y revestimiento con $n_2 = 1.45$, rodeada de aire ($n_0 = 1$). Calcula (a) el ángulo crítico $\theta_c$ en la pared interna y (b) la Apertura Numérica ($\text{NA}$) y el ángulo máximo de aceptación $\theta_a$ (en grados, ¡calculadora en `DEG`!).

1. **Ángulo crítico $\theta_c$:**

   $$
   \sin\theta_c = \frac{n_2}{n_1} = \frac{1.45}{1.48} = 0.97973 \implies \theta_c = \arcsin(0.97973) = \mathbf{78.44^\circ}
   $$

2. **Apertura Numérica ($\text{NA}$):**

   $$
   \text{NA} = \sqrt{n_1^2 - n_2^2} = \sqrt{1.48^2 - 1.45^2} = \sqrt{2.1904 - 2.1025} = \sqrt{0.0879} = \mathbf{0.2965}
   $$

3. **Ángulo máximo de aceptación $\theta_a$ en aire ($n_0 = 1$):**

   $$
   \sin\theta_a = \frac{\text{NA}}{n_0} = 0.2965 \implies \theta_a = \arcsin(0.2965) = \mathbf{17.25^\circ}
   $$

***

### Nivel 3 — Problema corto: Atenuación y potencia en enlace de fibra

> **Enunciado:** Inyectamos $P_{\text{ent}} = 2\ \text{mW}$ en un enlace de fibra óptica de $L = 15\ \text{km}$ cuya atenuación es $\alpha = 0.4\ \text{dB/km}$. ¿Cuánta potencia llega al fotodiodo receptor al final del enlace? Si el fotodiodo tiene una responsividad $R_\lambda = 0.8\ \text{A/W}$, ¿qué fotocorriente genera?

1. **Calcular las pérdidas totales en dB:**

   $$
   \text{Pérdidas} = \alpha \cdot L = 0.4\ \frac{\text{dB}}{\text{km}}\cdot 15\ \text{km} = 6\ \text{dB}
   $$

2. **Despejar la potencia de salida $P_{\text{sal}}$** (recuerda que $10^{\log_{10}(x)} = x$):

   $$
   6 = 10\log_{10}\!\left(\frac{P_{\text{ent}}}{P_{\text{sal}}}\right) \implies \log_{10}\!\left(\frac{P_{\text{ent}}}{P_{\text{sal}}}\right) = 0.6 \implies \frac{P_{\text{ent}}}{P_{\text{sal}}} = 10^{0.6} = 3.9811
   $$

   $$
   P_{\text{sal}} = \frac{2\ \text{mW}}{3.9811} = \mathbf{0.5024\ \text{mW}} = 5.024\times 10^{-4}\ \text{W}
   $$

3. **Fotocorriente en el fotodiodo:**

   $$
   I_{ph} = R_\lambda \cdot P_{\text{sal}} = 0.8\ \frac{\text{A}}{\text{W}}\cdot (5.024\times 10^{-4}\ \text{W}) = \mathbf{4.019\times 10^{-4}\ \text{A}} = 0.402\ \text{mA}
   $$

***

## 🎯 Autoevaluación rápida

1. Un LED emite luz roja de $\lambda = 650\ \text{nm}$. Calcula la energía de cada fotón en julios y en electronvoltios ($\text{eV}$).
2. Calcula el índice $n_2$ del revestimiento que debe tener una fibra cuyo núcleo es $n_1 = 1.50$ para conseguir una Apertura Numérica $\text{NA} = 0.25$.
3. ¿Cómo debe estar polarizado un **fotodiodo** para trabajar como detector lineal y rápido en un receptor óptico, y qué diferencia hay frente a una **célula solar**?

:::note[Ver solución paso a paso]


1. **Energía del fotón ($650\ \text{nm} = 650\times 10^{-9}\ \text{m}$):**
   $E = \frac{h c}{\lambda} = \frac{(6.626\times 10^{-34})(3\times 10^8)}{650\times 10^{-9}} = \mathbf{3.058\times 10^{-19}\ \text{J}}$
   En electronvoltios:
   $E(\text{eV}) = \frac{3.058\times 10^{-19}}{1.602\times 10^{-19}} = \mathbf{1.909\ \text{eV}}$
2. **Despejar $n_2$ de la NA:**
   $\text{NA}^2 = n_1^2 - n_2^2 \implies n_2 = \sqrt{n_1^2 - \text{NA}^2} = \sqrt{1.50^2 - 0.25^2} = \sqrt{2.25 - 0.0625} = \sqrt{2.1875} = \mathbf{1.479}$
3. **Polarización:** El **fotodiodo** trabaja en **polarización inversa** (así la zona de deplexión es ancha, la capacidad pequeña y responde muy rápido y linealmente a la luz). La **célula solar** trabaja **sin polarización externa** (en el 4º cuadrante, generando potencia eléctrica propia).

:::

***

## 🔗 Siguiente paso y enlaces relacionados

* 👉 Último paso — plan de ataque y simulacro examen 2026/27: [10_FFI_Plan_de_Aprobado_y_Simulacro](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/00_desde_cero/10_ffi_plan_de_aprobado_y_simulacro)
* 📄 Resumen compacto de repaso: [FFI - Cap 9. Dispositivos Fotónicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/01_temario/ffi---cap-9-dispositivos-fotónicos)
* 🎧 Escúchalo en audio: [EP09 - Dispositivos Fotónicos](/apuntes/01_semestre/05_ffi_fundamentos_fisicos/05_podcast/ep09---dispositivos-fotónicos)
