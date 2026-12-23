---
title: 07_Formulario_Derivadas_Integrales_y_Valores
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - fmi
  - chuleta
  - formulario
---

# Ficha 07: Formulario de Derivadas, Integrales y Valores Exactos

*Hoja de consulta rápida para examen sin calculadora.*

***

## 1. Tabla de Derivadas y Regla de la Cadena

| Función $f(x)$   | Derivada $f'(x)$                     | Con cadena $u = u(x)$         |
| :--------------- | :----------------------------------- | :---------------------------- |
| $k$ (constante)  | $0$                                  | $0$                           |
| $x^n$            | $n x^{n-1}$                          | $n u^{n-1} u'$                |
| $\dfrac{1}{x}$   | $-\dfrac{1}{x^2}$                    | $-\dfrac{u'}{u^2}$            |
| $\dfrac{1}{u^n}$ | —                                    | $-\dfrac{n u'}{u^{n+1}}$      |
| $\sqrt{x}$       | $\dfrac{1}{2\sqrt{x}}$               | $\dfrac{u'}{2\sqrt{u}}$       |
| $e^x$            | $e^x$                                | $u' e^u$                      |
| $a^x$ ($a > 0$)  | $a^x \ln a$                          | $u' a^u \ln a$                |
| $\ln x$          | $\dfrac{1}{x}$                       | $\dfrac{u'}{u}$               |
| $\sin x$         | $\cos x$                             | $u' \cos u$                   |
| $\cos x$         | $-\sin x$                            | $-u' \sin u$                  |
| $\tan x$         | $\dfrac{1}{\cos^2 x} = 1 + \tan^2 x$ | $\dfrac{u'}{\cos^2 u}$        |
| $\arctan x$      | $\dfrac{1}{1 + x^2}$                 | $\dfrac{u'}{1 + u^2}$         |
| $\arcsin x$      | $\dfrac{1}{\sqrt{1 - x^2}}$          | $\dfrac{u'}{\sqrt{1 - u^2}}$  |
| $\arccos x$      | $-\dfrac{1}{\sqrt{1 - x^2}}$         | $-\dfrac{u'}{\sqrt{1 - u^2}}$ |

**Reglas:** $(f \cdot g)' = f'g + fg'$, $\qquad \left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$.

**Derivadas vectoriales frecuentes ($\mathbf{x}, \mathbf{a} \in \mathbb{R}^k$):**

* $\nabla(\|\mathbf{x}\|) = \nabla\!\left(\sqrt{x_1^2 + \dots + x_k^2}\right) = \dfrac{\mathbf{x}}{\|\mathbf{x}\|}$ ($\mathbf{x} \neq \mathbf{0}$).
* $\nabla(\mathbf{x}^T \mathbf{x}) = 2\mathbf{x}$, $\qquad \nabla^2(\mathbf{x}^T \mathbf{x}) = 2I_k$.
* $\nabla(\mathbf{x}^T \mathbf{a}) = \mathbf{a}$, $\qquad \nabla^2(\mathbf{x}^T \mathbf{a}) = 0$.

***

## 2. Tabla de Integrales Inmediatas y Métodos

| Integral                                  | Primitiva ($+ C$)                                |
| :---------------------------------------- | :----------------------------------------------- |
| $\int x^n\,dx$ ($n \neq -1$)              | $\dfrac{x^{n+1}}{n+1}$                           |
| $\int \dfrac{1}{x}\,dx$                   | $\ln\lvert x\rvert$                              |
| $\int \dfrac{u'}{u}\,dx$                  | $\ln\lvert u\rvert$                              |
| $\int u' u^n\,dx$ ($n \neq -1$)           | $\dfrac{u^{n+1}}{n+1}$                           |
| $\int e^{ax}\,dx$ ($a \neq 0$)            | $\dfrac{1}{a} e^{ax}$                            |
| $\int a^x\,dx$ ($a > 0, a \neq 1$)        | $\dfrac{a^x}{\ln a}$                             |
| $\int \ln x\,dx$ ($x > 0$)                | $x\ln x - x$                                     |
| $\int \sin(ax)\,dx$ ($a \neq 0$)          | $-\dfrac{1}{a}\cos(ax)$                          |
| $\int \cos(ax)\,dx$ ($a \neq 0$)          | $\dfrac{1}{a}\sin(ax)$                           |
| $\int \dfrac{1}{1 + x^2}\,dx$             | $\arctan x$                                      |
| $\int \dfrac{1}{a^2 + x^2}\,dx$ ($a > 0$) | $\dfrac{1}{a}\arctan\!\left(\dfrac{x}{a}\right)$ |
| $\int \dfrac{1}{\sqrt{1 - x^2}}\,dx$      | $\arcsin x$                                      |
| $\int \dfrac{u'}{\sqrt{u}}\,dx$           | $2\sqrt{u}$                                      |

* **Por partes:** $\displaystyle\int u\,dv = uv - \int v\,du$. Orden para elegir $u$ (**ALPES**): **A**rcos, **L**ogaritmos, **P**olinomios, **E**xponenciales, **S**eno/Coseno.
* **Racional $\frac{P}{Q}$:** si $\deg P \ge \deg Q$, divide antes. Factor cuadrático irreducible $\frac{Mx+N}{a^2+x^2}$ se separa en $\frac{M}{2}\frac{2x}{a^2+x^2}$ ($\ln$) $+$ $\frac{N}{a^2+x^2}$ ($\arctan$). Si el denominador es $ax^2 + bx + c$ con $b \neq 0$, tras ajustar el término $2ax + b$ para el $\ln$, **completa el cuadrado** $a\!\left(x + \frac{b}{2a}\right)^2 + \left(c - \frac{b^2}{4a}\right)$ para llegar al $\arctan$.

***

## 3. Logaritmos y Exponenciales

| Expresión   |     Valor     | Propiedad clave                                                |
| :---------- | :-----------: | :------------------------------------------------------------- |
| $\ln(1)$    |      $0$      | $\ln(ab) = \ln a + \ln b$                                      |
| $\ln(e)$    |      $1$      | $\ln(a/b) = \ln a - \ln b$                                     |
| $\ln(e^k)$  |      $k$      | $\ln(x^k) = k\ln x$ ($x > 0$); $\ln(x^2) = 2\ln\lvert x\rvert$ |
| $e^0$       |      $1$      | $e^{a+b} = e^a e^b$, $\ e^{-a} = 1/e^a$                        |
| $e^{\ln k}$ | $k$ ($k > 0$) | $a^b = e^{b\ln a}$ ($a > 0$)                                   |

***

## 4. Trigonometría Exacta e Identidades

### Ángulos en los ejes

|  $\alpha$ (rad)  |    Grados   | $\sin(\alpha)$ | $\cos(\alpha)$ | $\tan(\alpha)$ |
| :--------------: | :---------: | :------------: | :------------: | :------------: |
|        $0$       |  $0^\circ$  |       $0$      |       $1$      |       $0$      |
|  $\frac{\pi}{2}$ |  $90^\circ$ |       $1$      |       $0$      |    No existe   |
|       $\pi$      | $180^\circ$ |       $0$      |      $-1$      |       $0$      |
| $\frac{3\pi}{2}$ | $270^\circ$ |      $-1$      |       $0$      |    No existe   |
|      $2\pi$      | $360^\circ$ |       $0$      |       $1$      |       $0$      |

### Ángulos notables (1er cuadrante)

|  $\alpha$ (rad) |   Grados   |    $\sin(\alpha)$    |    $\cos(\alpha)$    |    $\tan(\alpha)$    |
| :-------------: | :--------: | :------------------: | :------------------: | :------------------: |
| $\frac{\pi}{6}$ | $30^\circ$ |     $\frac{1}{2}$    | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{3}}{3}$ |
| $\frac{\pi}{4}$ | $45^\circ$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ |          $1$         |
| $\frac{\pi}{3}$ | $60^\circ$ | $\frac{\sqrt{3}}{2}$ |     $\frac{1}{2}$    |      $\sqrt{3}$      |

### Signos por cuadrante e inversas

| Cuadrante |     Rango de $\alpha$    | $\sin$ | $\cos$ | $\tan$ |
| :-------: | :----------------------: | :----: | :----: | :----: |
|   **I**   |   $(0, \frac{\pi}{2})$   |   $+$  |   $+$  |   $+$  |
|   **II**  |  $(\frac{\pi}{2}, \pi)$  |   $+$  |   $-$  |   $-$  |
|  **III**  |  $(\pi, \frac{3\pi}{2})$ |   $-$  |   $-$  |   $+$  |
|   **IV**  | $(\frac{3\pi}{2}, 2\pi)$ |   $-$  |   $+$  |   $-$  |

* $\arctan(0) = 0$, $\ \arctan(1) = \frac{\pi}{4}$, $\ \arctan(-1) = -\frac{\pi}{4}$.
* $\arcsin(0) = 0$, $\ \arcsin(1) = \frac{\pi}{2}$, $\ \arcsin(-1) = -\frac{\pi}{2}$.
* $\arccos(1) = 0$, $\ \arccos(0) = \frac{\pi}{2}$, $\ \arccos(-1) = \pi$.

### Identidades usadas en exámenes

* $\sin^2 x + \cos^2 x = 1$, $\qquad \sin(-x) = -\sin x$, $\qquad \cos(-x) = \cos x$.
* $\sin(2x) = 2\sin x \cos x$.
* $\cos(2x) = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x$.

***

## 5. Valores Numéricos Aproximados (para comparar extremos sin calculadora)

| Constante | Valor aproximado |   Constante  | Valor aproximado |
| :-------: | :--------------: | :----------: | :--------------: |
|   $\pi$   |      $3.142$     |  $\sqrt{2}$  |      $1.414$     |
|  $\pi^2$  |      $9.870$     |  $\sqrt{3}$  |      $1.732$     |
|    $e$    |      $2.718$     |  $\sqrt{5}$  |      $2.236$     |
|  $\ln 2$  |      $0.693$     |    $\ln 3$   |      $1.099$     |
|   $1/e$   |      $0.368$     | $1/\sqrt{e}$ |      $0.607$     |
