---
title: Tabla de Valores — Logaritmos, Exponenciales y Trigonometría
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - fmi
  - formulario
---

# Tabla de Valores — Logaritmos, Exponenciales y Trigonometría

## 1. Logaritmos y exponenciales básicos

| Expresión    | Valor exacto | Por qué / Regla mnemotécnica                                                     |
| :----------- | :----------: | :------------------------------------------------------------------------------- |
| $\ln(1)$     |      $0$     | $e^0 = 1$ (siempre que el logaritmo tenga un $1$ dentro, da $0$)                 |
| $\ln(e)$     |      $1$     | El logaritmo de su propia base siempre es $1$                                    |
| $\ln(e^k)$   |      $k$     | La exponencial y el logaritmo se cancelan: $\ln(e^2) = 2,\ \ln(e^{-1}) = -1$     |
| $e^0$        |      $1$     | Cualquier número distinto de $0$ elevado a $0$ es $1$ ($0^0$ es indeterminación) |
| $e^1$        |      $e$     | Déjalo escrito simplemente como $e$ en el examen                                 |
| $e^{\ln(k)}$ |      $k$     | Se cancelan mutuamente (para $k > 0$; ej. $e^{\ln 3} = 3$)                       |

:::note[Propiedad clave de simplificación antes de derivar]
$\ln(x^k) = k \cdot \ln(x)$ para $x > 0$ (en general, $\ln(x^2) = 2\ln|x|$ para $x \neq 0$).
:::

## 2. Trigonometría: ángulos en los ejes ($0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}, 2\pi$)

*Estos son los que aparecen con más frecuencia en polinomios de Taylor, ejercicios de extremos e integrales.*

| Ángulo $\alpha$ (radianes) |    Grados   | $\sin(\alpha)$ | $\cos(\alpha)$ |      $\tan(\alpha)$     |
| :------------------------: | :---------: | :------------: | :------------: | :---------------------: |
|             $0$            |  $0^\circ$  |       $0$      |       $1$      |           $0$           |
|       $\frac{\pi}{2}$      |  $90^\circ$ |       $1$      |       $0$      | No existe ($\pm\infty$) |
|            $\pi$           | $180^\circ$ |       $0$      |      $-1$      |           $0$           |
|      $\frac{3\pi}{2}$      | $270^\circ$ |      $-1$      |       $0$      | No existe ($\pm\infty$) |
|           $2\pi$           | $360^\circ$ |       $0$      |       $1$      |           $0$           |

## 3. Trigonometría: ángulos notables del primer cuadrante

| Ángulo $\alpha$ |   Grados   |    $\sin(\alpha)$    |    $\cos(\alpha)$    |               $\tan(\alpha)$              |
| :-------------: | :--------: | :------------------: | :------------------: | :---------------------------------------: |
| $\frac{\pi}{6}$ | $30^\circ$ |     $\frac{1}{2}$    | $\frac{\sqrt{3}}{2}$ | $\frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$ |
| $\frac{\pi}{4}$ | $45^\circ$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ |                    $1$                    |
| $\frac{\pi}{3}$ | $60^\circ$ | $\frac{\sqrt{3}}{2}$ |     $\frac{1}{2}$    |                 $\sqrt{3}$                |

## 4. Signos de las funciones trigonométricas según cuadrante

| Cuadrante |              Ángulos             | Seno | Coseno | Tangente |
| :-------: | :------------------------------: | :--: | :----: | :------: |
|   **I**   |   $0 < \alpha < \frac{\pi}{2}$   |  $+$ |   $+$  |    $+$   |
|   **II**  |  $\frac{\pi}{2} < \alpha < \pi$  |  $+$ |   $-$  |    $-$   |
|  **III**  |  $\pi < \alpha < \frac{3\pi}{2}$ |  $-$ |   $-$  |    $+$   |
|   **IV**  | $\frac{3\pi}{2} < \alpha < 2\pi$ |  $-$ |   $+$  |    $-$   |

## 5. Funciones trigonométricas inversas (arcos)

|   Expresión   |   Valor exacto   |
| :-----------: | :--------------: |
|  $\arctan(0)$ |        $0$       |
|  $\arctan(1)$ |  $\frac{\pi}{4}$ |
| $\arctan(-1)$ | $-\frac{\pi}{4}$ |
|  $\arcsin(0)$ |        $0$       |
|  $\arcsin(1)$ |  $\frac{\pi}{2}$ |
| $\arcsin(-1)$ | $-\frac{\pi}{2}$ |
|  $\arccos(1)$ |        $0$       |
|  $\arccos(0)$ |  $\frac{\pi}{2}$ |
| $\arccos(-1)$ |       $\pi$      |
