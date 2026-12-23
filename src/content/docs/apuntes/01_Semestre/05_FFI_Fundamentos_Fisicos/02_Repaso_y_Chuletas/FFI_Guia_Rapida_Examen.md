---
title: Guía Rápida y Formulario de Examen (FFI)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - formulario
  - examen
---

# ⚡ Guía Rápida y Formulario de Examen (FFI)

:::note[Cambio de formato en la Guía 2026/27 — ¡Léelo antes de estudiar!]
Aunque los exámenes de **2022–2026** tenían **6 preguntas de desarrollo** (total **8 ptos**, antiguo sistema 80/20), la **Guía 2026/27** establece una nueva estructura de **120 minutos** sobre **9 ptos** (+1 pto de PECs):

1. **Parte 1 — 6 Miniproblemas teórico-prácticos (3.0 ptos totales, 0.5/u):**
   * **Solo puntúan si alcanzas la solución numérica exacta.**
   * **Regla de corte:** Necesitas **al menos 2.0 puntos (4 de 6 exactos)** para que te corrijan la Parte 2.
2. **Parte 2 — 2 Problemas prácticos extensos (6.0 ptos totales, 3.0/u):**
   * Se valora el razonamiento y el desarrollo si no hay errores graves.
3. **Nota final:** $\text{Examen (sobre 9)} + 0.05\cdot\text{PEC1} + 0.05\cdot\text{PEC2}$ *(solo suma las PECs si sacas $\ge 4.5$ en el examen; aprobado sin PECs: $5.0$)*.
4. **Material permitido:** **Libro de texto básico original** (*Fundamentos Físicos de la Informática*, Margarita Bachiller Mayoral, UNED, `ISBN 978-84-362-6977-2` — **sin fotocopias**; *no se permiten Tipler ni Delgado/Mira/Canto en el examen*) + **Calculadora no programable**.

:::

***

## 1. De los exámenes 2022–2026 al formato 2026/27: qué esperar

Al analizar los **15 exámenes oficiales (2022–2026)** —incluyendo `2026_Septiembre.pdf` (flujo eléctrico en hemisferio superior, puente CA $V_{AB}$ y BJT con interruptor)— se ve un patrón clarísimo: las antiguas preguntas de 0.5–1 pto encajan directamente como **miniproblemas exactos**, y las preguntas largas de 1.5–2 ptos se agrupan ahora en los **2 problemas prácticos**.

### Candidatos principales a los 6 Miniproblemas (¡solución exacta!)

1. **Flujo eléctrico por Gauss o integral directa** (*Cap. 1*): flujo neto a través de prisma/pirámide/esfera ($Q_{\text{enc}}/\varepsilon_0$, o caras concretas).
2. **Carga total / capacidad / dieléctricos / trayectorias** (*Cap. 1–2*): $\int \rho(r)\,dV$, asociación $C$ con varios dieléctricos, equilibrio $qE = mg$, o $\Delta V$ en arco/hilo.
3. **Magnetismo o inducción puntual** (*Cap. 3*): fuerza entre hilo y espira, fem máxima $NBA\omega$ o $\frac{1}{2}B\omega R^2$, campo de arco $\frac{\mu_0 I \theta}{4\pi R}$ o por Ampère.
4. **Transitorio directo o tiempo al 80%/90%** (*Cap. 5*): calcular $v_C(t)$, $i_L(t)$ o $t$ hasta cierto porcentaje.
5. **Alterna / Resonancia / BJT o diodos numéricos** (*Cap. 6–7*): calcular $C$ de resonancia, $P = V_{\text{ef}}I_{\text{ef}}\cos\varphi$, $V_P$ con diodos o $V_{CE}/P_{R_E}$ en BJT.
6. **Parámetros de puertas lógicas o Fotónica** (*Cap. 8–9*): márgenes de ruido ($NM_H, NM_L$), *fan-out*, energía de fotón ($hc/\lambda$), ángulo límite ($\arcsin(n_2/n_1)$) o apertura numérica ($\sqrt{n_1^2 - n_2^2}$).

### Candidatos principales a los 2 Problemas Prácticos (6 ptos)

* **Bloque Electromagnetismo (Cap. 1–3):**
  * *Gauss + Potencial en regiones:* Esferas o cilindros concéntricos con densidad no uniforme $\rho(r)$ + cortezas conductoras (o conectadas a tierra) pidiendo cargas inducidas, $\vec{E}(r)$ y $V(r)$ en todo el espacio.
  * *Magnetismo compuesto:* Biot-Savart en espira formada por tramos rectos y arcos; o barra móvil deslizante / hilo con $dI/dt$ induciendo fem en espira por Faraday-Lenz.
* **Bloque Circuitos + Electrónica (Cap. 4–8):**
  * *Transitorio $RC$/$RL$ con Thévenin o doble conmutación* + cálculo de magnitudes en régimen alterno (impedancia desconocida, potencia activa y factor de potencia).
  * *Análisis completo de circuito lógico* (TTL multiemisor con totem-pole, DTL, NMOS o CMOS) indicando estado de cada diodo y transistor para entradas dadas.

***

## 2. Formulario Condensado por Bloque

### Parte I: Electromagnetismo (Cap. 1–3)

| Concepto                    | Fórmula                                                                                                                                                                                                                                                      |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Constantes**              | $K = 9\times 10^9\ \frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$, $\varepsilon_0 = 8.85\times 10^{-12}\ \frac{\text{C}^2}{\text{N}\cdot\text{m}^2}$, $\mu_0 = 4\pi\times 10^{-7}\ \frac{\text{N}}{\text{A}^2}$, $q_e = -e = -1.602\times 10^{-19}\ \text{C}$   |
| **Gauss y Campos**          | $\oint \vec{E}\cdot d\vec{S} = \dfrac{Q_{\text{enc}}}{\varepsilon_0}$; Carga puntual: $\dfrac{Kq}{r^2}$; Hilo $\infty$: $\dfrac{\lambda}{2\pi\varepsilon_0 r}$; Plano aislante: $\dfrac{\sigma}{2\varepsilon_0}$; Conductor: $\dfrac{\sigma}{\varepsilon_0}$ |
| **Diferenciales $\rho(r)$** | Esfera: $dV = 4\pi r^2\,dr$; Cilindro longitud $L$: $dV = 2\pi r L\,dr$                                                                                                                                                                                      |
| **Potencial y Energía**     | $V_B - V_A = -\int_A^B \vec{E}\cdot d\vec{l}$; Hilo $\infty$: $V(r)-V(r_0)=\dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{r_0}{r}$; $U = \frac{1}{2}CV^2 = \frac{Q^2}{2C}$                                                                                      |
| **Condensadores**           | Placas: $\varepsilon\dfrac{A}{d}$; Cilíndrico: $\dfrac{2\pi\varepsilon L}{\ln(R_2/R_1)}$; Esférico: $\dfrac{4\pi\varepsilon R_1 R_2}{R_2-R_1}$; Paralelo: $\sum C_i$; Serie: $(\sum C_i^{-1})^{-1}$                                                          |
| **Fuerza Magnética**        | $\vec{F} = q(\vec{v}\times\vec{B})$; $d\vec{F} = I(d\vec{l}\times\vec{B})$; Hilos paralelos: $\dfrac{F}{L} = \dfrac{\mu_0 I_1 I_2}{2\pi d}$                                                                                                                  |
| **Biot-Savart y Ampère**    | Hilo $\infty$: $B = \dfrac{\mu_0 I}{2\pi r}$; Segmento: $\dfrac{\mu_0 I}{4\pi a}(\sin\theta_1+\sin\theta_2)$; Arco ($\theta$ rad): $\dfrac{\mu_0 I\theta}{4\pi R}$; $\oint \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enc}}$                                     |
| **Faraday-Lenz**            | $\mathcal{E} = -\dfrac{d\Phi_B}{dt}$; Barra móvil en $v\perp B$: $\mathcal{E} = \int (\vec{v}\times\vec{B})\cdot d\vec{l}$; Disco/varilla girando: $\mathcal{E} = \frac{1}{2}B\omega R^2$                                                                    |

### Parte II: Circuitos (Cap. 4–6)

| Concepto                  | Fórmula                                                                                                                                                                                                     |
| :------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Millman**               | $V_{AB} = \dfrac{\sum V_k/R_k}{\sum 1/R_k}$ (polo $+$ hacia $A \implies +V_k$)                                                                                                                              |
| **Transitorio 1er orden** | $x(t) = x(\infty) + [x(t_0^+) - x(\infty)]e^{-(t-t_0)/\tau}$, $\tau_{RC} = R_{Th}C$, $\tau_{RL} = \dfrac{L}{R_{Th}}$                                                                                        |
| **Continuidad en $t_0$**  | $v_C(0^+) = v_C(0^-)$ ($C$ abierto en $t\to\infty$); $i_L(0^+) = i_L(0^-)$ ($L$ corto en $t\to\infty$)                                                                                                      |
| **Impedancias**           | $Z_R = R$, $Z_L = j\omega L$, $Z_C = \dfrac{1}{j\omega C} = -\dfrac{j}{\omega C}$; $Y = \dfrac{1}{Z} = G + jB$                                                                                              |
| **Resonancia**            | $\text{Im}(Z_{\text{total}}) = 0$ o $\text{Im}(Y_{\text{total}}) = 0$ (tanque $RL\parallel C$: $C = \dfrac{L}{R^2 + \omega^2 L^2}$)                                                                         |
| **Potencia CA**           | $\mathbf{S} = \mathbf{V}_{\text{ef}}\mathbf{I}_{\text{ef}}^* = P + jQ$; $P = V_{\text{ef}}I_{\text{ef}}\cos\varphi = \sum I_{k,\text{ef}}^2 R_k$ (si dan $V_m\sin\omega t$, $V_{\text{ef}} = V_m/\sqrt{2}$) |

### Parte III: Dispositivos, Familias y Fotónica (Cap. 7–9)

| Concepto                        | Regla / Fórmula clave                                                                                                                                                                                                                                                                                                                                               |
| :------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Diodos**                      | ON si $I_D > 0$ (cátodo a menor tensión; caída $V_D = V_\gamma + I_D r_d$, con $V_\gamma \approx 0.6\text{--}0.7\ \text{V}$); OFF si $V_{AK} < V_\gamma$                                                                                                                                                                                                            |
| **BJT (NPN)**                   | Comprobar primero **corte** ($V_{Th} < V_{BE} \implies I_B=I_C=0$) y luego **activa vs. saturación**: calcular $I_B = \frac{V_{Th}-V_{BE}}{R_{Th}+(\beta+1)R_E}$, $I_C=\beta I_B$ y $V_{CE}$. Si $V_{CE} < V_{CE,\text{sat}}$ $\implies$ **saturado**: fijar $V_{CE}=V_{CE,\text{sat}}$, $V_{BE}=V_{BE,\text{sat}}$ y resolver 2 mallas sin usar $I_C = \beta I_B$. |
| **MOSFET (NMOS)**               | $I_G = 0$. Corte: $V_{GS}\le V_T$; Óhmica: $V_{DS} < V_{GS}-V_T$; Saturación: $V_{DS}\ge V_{GS}-V_T$                                                                                                                                                                                                                                                                |
| **Familias Lógicas**            | **TTL** ($V_{BE,\text{sat}}=0.8$, $V_\gamma=0.7$, $V_{CE,\text{sat}}=0.2$): $V_{B(T_B)}=1.6\ \text{V}$ para saturar $T_B,T_D$. **CMOS**: PMOS arriba (ON con `0`), NMOS abajo (ON con `1`), redes duales. **NMOS**: pull-down serie = AND, paralelo = OR, salida negada.                                                                                            |
| **Márgenes de ruido y Fan-out** | $NM_H = V_{OH} - V_{IH}$, $NM_L = V_{IL} - V_{OL}$; $\text{Fan-out} = \min\!\left(\left\lfloor\lvert I_{OH\max}/I_{IH}\rvert\right\rfloor,\ \left\lfloor\lvert I_{OL\max}/I_{IL}\rvert\right\rfloor\right)$                                                                                                                                                         |
| **Fotónica**                    | $E = h\nu = \dfrac{hc}{\lambda}$ ($1\ \text{eV}=1.602\times 10^{-19}\ \text{J}$); Fibra: $\sin\theta_c = \dfrac{n_2}{n_1}$, $\text{NA} = n_0\sin\theta_a = \sqrt{n_1^2 - n_2^2}$ ($n_0 = 1$ en aire)                                                                                                                                                                |

***

## 3. Cómo preparar y marcar el Libro Original (sin anotar nada prohibido)

:::note[Estrategia con el libro original en el examen]


* Usa **marcadores de página / post-its limpios** (sin fórmulas escritas si las normas de tu centro no permiten texto en separadores) para localizar en 2 segundos:
  1. Tabla de campos y potenciales de distribuciones simétricas (Cap. 1–2).
  2. Tabla de capacidades y condensadores con dieléctricos (Cap. 2).
  3. Fórmulas de Biot-Savart para segmento finito, arco y solenoide (Cap. 3).
  4. Esquema equivalente de puerta **DTL** y **TTL** estándar con sus valores típicos de $V_\gamma, V_{BE,\text{sat}}, V_{CE,\text{sat}}$ (Cap. 8).
  5. Fórmulas de dispositivos fotónicos y fibra óptica (Cap. 9).

:::

***

## 4. Checklist Anti-Errores para los Miniproblemas (¡Recuerda el corte 2/3!)

1. **Unidades SI antes de teclear:** pasa `cm` $\to 10^{-2}\ \text{m}$, `mF` $\to 10^{-3}\ \text{F}$, $\mu\text{F} \to 10^{-6}\ \text{F}$, `mH` $\to 10^{-3}\ \text{H}$, $\mu\text{C} \to 10^{-6}\ \text{C}$, `rpm` $\to \frac{2\pi}{60}\ \text{rad/s}$.
2. **Calculadora en `DEG` vs `RAD`:** ángulos de fase de alterna ($\cos 60^\circ$) en `DEG`; ángulos de Biot-Savart en arcos ($\theta = \pi/3$) y funciones $\cos(1000t)$ o $\sin(50t)$ en **`RAD`**.
3. **Signos en carga inicial del condensador:** verifica qué placa tiene el `+` y cuál el `-` en el dibujo antes de poner el signo de $v_C(0)$.
4. **Valor pico vs. valor eficaz en CA:** si el generador dice $\xi = 150\sin(50t)\ \text{V}$, $V_{\text{ef}} = 150/\sqrt{2}$ antes de calcular $P = V_{\text{ef}}^2 G$.
5. **Área efectiva en Faraday:** si la región del campo $B(t)$ es más pequeña que la espira ($R < r$), el flujo solo atraviesa $\pi R^2$.
6. **Saturación en BJT:** nunca te fíes de $I_C = \beta I_B$ sin comprobar primero que $V_{CE} \ge V_{CE,\text{sat}}$.
