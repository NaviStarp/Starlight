---
title: FFI - Cap 7. Dispositivos Electrónicos
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - ffi
  - cap7
  - semiconductores
  - diodos
  - bjt
  - mosfet
---

# ⚡ Cap 7. Dispositivos Electrónicos

:::note[Enfoque de la Guía 26/27 y peso en exámenes (2022–2026)]
**Peso en la guía:** 12 h. Entra en la **PEC 2** (último tema incluido en esa PEC). En los exámenes de 2022–2026 aparece sistemáticamente en la **Pregunta 6**, ya sea directamente como análisis de **diodos en CC o recortadores de onda** (*2025 Sep*, *2022 Sep*) o como análisis de **punto de trabajo de un BJT** (*2026 Jun*, *2025 Jun-2*), además de ser la base de todas las familias lógicas del Cap. 8.
:::

***

## 7.1–7.2 Bandas de energía y semiconductores

* **Teoría de bandas:**
  * **Conductores:** Banda de valencia (BV) y banda de conducción (BC) solapadas o parcialmente llenas ($E_g = 0$).
  * **Aislantes:** Banda prohibida (*gap*) ancha ($E_g \gtrsim 5\ \text{eV}$).
  * **Semiconductores (Si, Ge):** *Gap* moderado ($E_g \approx 1.12\ \text{eV}$ en Si; $0.67\ \text{eV}$ en Ge).
* **Semiconductor intrínseco:** Puro. Por agitación térmica se crean pares electrón–hueco con $n = p = n_i$, cumpliendo la **ley de acción de masas**: $n \cdot p = n_i^2$.
* **Semiconductor extrínseco (dopado):**
  * **Tipo N** (impurezas donadoras pentavalentes: P, As, Sb): mayoría de **electrones** ($n \approx N_D \gg p = n_i^2/N_D$).
  * **Tipo P** (impurezas aceptoras trivalentes: B, Al, Ga, In): mayoría de **huecos** ($p \approx N_A \gg n = n_i^2/N_A$).
* **Corrientes en semiconductores:**
  * **Arrastre (deriva):** debida al campo eléctrico $\vec{E}$, proporcional a la movilidad $\mu$: $J_{\text{arr}} = q(n\mu_n + p\mu_p)E$.
  * **Difusión:** debida a gradientes de concentración: $J_{\text{dif},n} = q D_n \dfrac{dn}{dx}$, $J_{\text{dif},p} = -q D_p \dfrac{dp}{dx}$. (Relación de Einstein: $D/\mu = kT/q = V_T \approx 25\text{--}26\ \text{mV}$ a $300\ \text{K}$).

***

## 7.3 Diodos (Unión PN)

* **Polarización directa ($V_D > 0$, ánodo $P$ más positivo que cátodo $N$):** Se reduce la barrera de potencial y circula corriente al superar la tensión umbral $V_\gamma$ ($\approx 0.6\text{--}0.7\ \text{V}$ en Si; $0.2\text{--}0.3\ \text{V}$ en Ge).
* **Polarización inversa ($V_D < 0$):** Se ensancha la zona de deplexión; solo circula una pequeñísima corriente inversa de saturación $I_s$ hasta alcanzar la tensión de ruptura $V_Z$ (avalancha / Zener).
* **Ecuación exponencial (Shockley):** $I_D = I_s\left(e^{V_D/(n V_T)} - 1\right)$.

### Modelos equivalentes del diodo (para resolver circuitos)

| Modelo                                      | En conducción ($I_D > 0$)                                | En corte ($V_D < V_\gamma$)  | Cuándo usarlo en UNED                                                                                                    |
| :------------------------------------------ | :------------------------------------------------------- | :--------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **1. Diodo ideal**                          | Cortocircuito ($V_D = 0$)                                | Circuito abierto ($I_D = 0$) | En **recortadores / ondas** con $V_m \gg V_\gamma$ (*2025 Sep*) o análisis cualitativo                                   |
| **2. Fuente umbral ($V_\gamma$)**           | Pila fija $V_D = V_\gamma$ ($0.6\text{--}0.7\ \text{V}$) | Circuito abierto ($I_D = 0$) | El estándar en **DTL / TTL** y polarización                                                                              |
| **3. Lineal por tramos ($V_\gamma + r_d$)** | Pila $V_\gamma$ en serie con $r_d$                       | Circuito abierto ($I_D = 0$) | Cuando el enunciado da explícitamente $V_{\text{umbral}}$ y $r_d$ (*2022 Sep*: $V_\gamma=0.6\ \text{V}, r_d=30\,\Omega$) |

### Tipos especiales y aplicaciones elementales (*2025 Sep*)

* **Diodo Zener:** Diseñado para trabajar en **polarización inversa** en la zona de ruptura manteniendo una tensión constante $V_Z$ (ej. en *2026 Jun-2* se usa como desplazador de nivel / umbral de conducción). En directa se comporta como diodo normal ($0.7\ \text{V}$).
* **Diodo Schottky:** Unión metal–semiconductor con caída directa menor ($\approx 0.3\ \text{V}$) y conmutación ultrarrápida (evita almacenamiento de portadores minoritarios; clave en TTL Schottky).
* **Rectificadores (media onda y onda completa) y circuitos recortadores/limitadores (*2025 Sep*):** análisis mediante valores extremos de la entrada $v_i = \pm V_m$.

:::note[Método infalible para enlazar circuitos de diodos con gráficas de $V_o$ (*2025 Sep*)]
Analiza **dos valores extremos** de la entrada $v_i = \pm V_m$ (suponiendo diodo ideal):

1. **Semiciclo positivo ($v_i = +V_m$):** mira si el diodo queda en directa (conduce) o en inversa (abierto). Si conduce como cortocircuito en serie con $R$, $v_o = v_i$ (o $v_i \pm V$ si hay pila en la rama); si está en paralelo hacia tierra/pila $V$, fija $v_o = V$ (¡recorta la cresta!).
2. **Semiciclo negativo ($v_i = -V_m$):** repite exactamente igual.
3. **Compruébalo en $v_i = 0$:** si hay una pila $V$ en serie con el diodo en paralelo (*2025 Sep*, circuito 2), el diodo solo conduce cuando la tensión supera $V$; mientras tanto, ¡$v_o = v_i$!
   *(Nota sobre los circuitos 3 y 4 de 2025 Sep: en el circuito 3 la pila $V$ se opone a $v_i$ y conduce desde $v_i > V$, dando salida de $0$ a $V_m - V$; en el circuito 4 la pila $V$ ayuda a conducir desplazando el umbral a $v_i > -V$, dando salida de $0$ a $V_m + V$, correspondiente a la gráfica 3).*

:::

### Método de hipótesis para circuitos con varios diodos (*2022 Sep*)

1. **Supón un estado** (ON/OFF) para cada diodo (ej. $D_1$ ON, $D_2$ ON; o fíjate en la simetría si son idénticos).
2. Sustituye cada diodo ON por $(V_\gamma + r_d)$ y cada diodo OFF por circuito abierto, y resuelve el circuito lineal (nudos / Millman).
3. **Verifica la coherencia** de tu hipótesis:
   * Todo diodo supuesto **ON** debe tener **$I_D \ge 0$** (entrando por el ánodo $\triangleright$ hacia el cátodo $|$).
   * Todo diodo supuesto **OFF** debe tener **$V_{\text{\'anodo}} - V_{\text{c\'atodo}} \le V_\gamma$**.
4. Si alguna condición falla, cambia la hipótesis de ese diodo y recalcula.

***

## 7.4 Transistor Bipolar (BJT: NPN y PNP)

Tiene 3 terminales: **Base (B)**, **Colector (C)** y **Emisor (E)** (la flecha del símbolo está siempre en el Emisor y marca el sentido real de $I_E$: saliente en **NPN**, entrante en **PNP**). En todo transistor se cumple $I_E = I_B + I_C$.

### Regiones de funcionamiento (para NPN; en PNP se invierten todas las polaridades)

| Región             | Unión BE                                             | Unión BC                               | Relaciones clave                                                                            | Uso típico                  |
| :----------------- | :--------------------------------------------------- | :------------------------------------- | :------------------------------------------------------------------------------------------ | :-------------------------- |
| **Corte**          | Inversa ($V_{BE} < V_\gamma$)                        | Inversa                                | $I_B = I_C = I_E = 0$                                                                       | Interruptor abierto ("OFF") |
| **Activa directa** | Directa ($V_{BE} \approx 0.7\ \text{V}$)             | Inversa ($V_{CE} > V_{CE,\text{sat}}$) | $I_C = \beta I_B$, $I_E = (\beta+1)I_B$, $\alpha = \frac{\beta}{\beta+1}$                   | Amplificación lineal        |
| **Saturación**     | Directa ($V_{BE} \approx 0.7\text{--}0.8\ \text{V}$) | Directa ($V_{BC} > 0$)                 | $V_{CE} = V_{CE,\text{sat}} \approx 0.2\ \text{V}$ (o $0\ \text{V}$), **$I_C < \beta I_B$** | Interruptor cerrado ("ON")  |

:::note[Método estándar para resolver problemas de BJT en CC ( *2026 Jun*, *2025 Jun-2*)]
**¡Nunca des por hecho que está en activa ni apliques $I_C = \beta I_B$ sin comprobar saturación!**

1. **Simplifica la malla de base** (si hay divisores o varias fuentes, como en *2025 Jun-2*, saca $V_{Th}$ y $R_{Th}$ en la base).

2. **Comprueba si está en corte:** suponiendo $I_B = 0$, si $V_{BE,\text{abierto}} < V_\gamma$ ($0.7\ \text{V}$), está en **corte** ($I_B = I_C = 0$).

3. **Supón región activa:** fija $V_{BE} = 0.7\ \text{V}$ y $I_E = (\beta + 1)I_B$. Plantea LKV en la malla de base–emisor:

   $$
   V_{Th} - I_B R_{Th} - V_{BE} - (\beta + 1) I_B R_E = 0 \implies I_B = \frac{V_{Th} - V_{BE}}{R_{Th} + (\beta + 1)R_E}
   $$

   Calcula $I_C = \beta I_B$, y con LKV en la malla colector–emisor calcula:

   $$
   V_{CE} = V_C - I_C R_C - I_E R_E
   $$

4. **Comprueba si saturó:**
   * Si el $V_{CE}$ calculado es **$\ge V_{CE,\text{sat}}$** (como ocurre en *2026 Jun*): ¡confirmado, está en **activa**! Esos valores son finales.
   * Si el $V_{CE}$ calculado sale **$< V_{CE,\text{sat}}$** (o negativo, ¡como ocurre en *2025 Jun-2*!): **¡ESTÁ EN SATURACIÓN!**

5. **Recálculo obligatorio en saturación:**
   * **Descarta $I_C = \beta I_B$** (¡ya NO vale!).

   * Fija **$V_{BE} = V_{BE,\text{sat}}$** (ej. $0.7\ \text{V}$) y **$V_{CE} = V_{CE,\text{sat}}$** (ej. $0\ \text{V}$ o $0.2\ \text{V}$).

   * Plantea las **dos mallas acopladas** con las incógnitas $I_B$ e $I_C$ (recordando $I_E = I_B + I_C$):

     $$
     \begin{cases} V_{Th} - I_B R_{Th} - V_{BE} - (I_B + I_C)R_E = 0 \\ V_C - I_C R_C - V_{CE,\text{sat}} - (I_B + I_C)R_E = 0 \end{cases}
     $$

   * *(Atajo para comprobar que no te equivocaste en saturación: el nuevo $I_C$ debe cumplir $0 < I_C < \beta I_B$).*

:::

* **Pequeña señal y conmutación:** En pequeña señal alrededor del punto $Q$, $r_\pi = \beta V_T / I_{CQ}$ y $g_m = I_{CQ}/V_T$. En conmutación entre corte y saturación, el retardo principal al pasar de saturación a corte es el **tiempo de almacenamiento ($t_s$)** necesario para evacuar el exceso de portadores minoritarios de la base.

***

## 7.5 Transistores de Efecto Campo (MOSFET)

Controlados por **tensión** ($V_{GS}$, corriente de puerta **$I_G = 0$** en régimen estático gracias al óxido aislante $\text{SiO}_2$). Terminales: **Puerta (G)**, **Drenador (D)**, **Fuente (S)** y sustrato (B).

### Tipos de MOSFET y regiones de funcionamiento (canal N de enriquecimiento / acumulación)

*(Para canal P, se invierten los signos de $V_{GS}, V_{DS}, V_T$ y el sentido de $I_D$; conduce cuando $V_{SG} > |V_{TP}|$).*

| Región (NMOS de enriquecimiento, $V_T > 0$)       | Condición                                  | Ecuación de corriente $I_D$                            | Comportamiento                                                   |
| :------------------------------------------------ | :----------------------------------------- | :----------------------------------------------------- | :--------------------------------------------------------------- |
| **Corte**                                         | $V_{GS} \le V_T$                           | $I_D = 0$                                              | Circuito abierto entre D y S                                     |
| **Óhmica / Triodo (no saturación)**               | $V_{GS} > V_T$ y $V_{DS} < V_{GS} - V_T$   | $I_D = k\left[2(V_{GS} - V_T)V_{DS} - V_{DS}^2\right]$ | Resistencia controlada por $V_{GS}$ (nivel bajo `"0"` en lógica) |
| **Saturación** *(¡ojo, en MOS es la zona plana!)* | $V_{GS} > V_T$ y $V_{DS} \ge V_{GS} - V_T$ | $I_D = k(V_{GS} - V_T)^2$                              | Fuente de corriente controlada por $V_{GS}$                      |

*(Con $k = \frac{1}{2}\mu_n C_{ox}\frac{W}{L}$. Nota de examen: en **MOSFET de carga con puerta unida al drenador**, como $N_R$ en 2025 Jun, se cumple $V_{DS} = V_{GS} > V_{GS} - V_T$, por lo que siempre que conduce está en **saturación**).*

* **MOSFET de deplexión (empobrecimiento):** Tiene canal ya formado ($V_T < 0$ para NMOS), por lo que conduce incluso con $V_{GS} = 0$.
