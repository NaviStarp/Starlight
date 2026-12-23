---
title: Módulo 02. Capa Física
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - redes
  - tema
---

# Módulo 02 · Capa Física (Forouzan, Caps. 3–6)

> [← Módulo 01](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-01-introduccion-y-modelos-de-red) · 🗺️ [MOC](/apuntes/01_semestre/01_rc_redes_de_computadores/00_moc_rc) · ⚡ [Guía Rápida](/apuntes/01_semestre/01_rc_redes_de_computadores/02_repaso_y_chuletas/rc_guia_rapida_examen) · 📝 [Ejercicios Numéricos](/apuntes/01_semestre/01_rc_redes_de_computadores/03_practica_y_examenes/rc_ejercicios_numericos_criticos) · Siguiente: [Módulo 03 →](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-03-capa-de-enlace-de-datos)

:::note[Complejidad oficial ALTA — ¡Bloque más matemático del examen!]
La Guía UNED advierte expresamente que los **Caps. 3, 4 y 5 son complejos** y requieren cálculo numérico con **calculadora no programable**. Aparecen entre **5 y 8 preguntas** en casi todas las convocatorias (Nyquist, Shannon, dB/SNR, PCM, baudios/bits, constelaciones QAM, Manchester/4D-PAM5/8B10B, ASK vs. QPSK, TDM).
:::

***

## Capítulo 3 · Datos y Señales

### 3.1 Magnitudes periódicas, espectro y ancho de banda

* **Analógica vs. digital:** señal analógica toma valores continuos; digital toma un número finito de niveles.
* **Periódica:** repite un patrón cada periodo $T$ (s).
  $f = \frac{1}{T} \ (\text{Hz}), \qquad \lambda = \frac{v}{f} \ (\text{m}), \qquad \text{Fase } \phi \in [0^\circ, 360^\circ]$
* **Dominio del tiempo vs. frecuencia:** una onda senoidal pura es un solo impulso en frecuencia; una señal compuesta (Fourier) es suma de armónicos.
* **Ancho de banda (Hz):** $B = f_{\max} - f_{\min}$.
* **Tasa de bits ($N$, bps):** bits enviados en 1 segundo. **Longitud de bit:** $v \cdot T_b = v / N$.

### 3.2 Deterioro, decibelios (dB) y SNR

1. **Atenuación:** pérdida de potencia con la distancia. Se mide en **decibelios (dB)**:
   $\text{dB} = 10 \log_{10}\!\left(\frac{P_2}{P_1}\right) \iff \frac{P_2}{P_1} = 10^{\text{dB}/10}$
   * Valores instantáneos de examen:
     * **$+3\ \text{dB}$** $\implies P_2 \approx 2 P_1$ | **$-3\ \text{dB}$** $\implies P_2 \approx P_1 / 2$
     * **$+10\ \text{dB}$** $\implies P_2 = 10 P_1$ | **$+20\ \text{dB}$** $\implies P_2 = 100 P_1$ | **$+30\ \text{dB}$** $\implies P_2 = 1000 P_1$
   * **Etapas en cadena:** los dB se **suman** (p. ej. $-3 + 7 - 3 = +1\ \text{dB}$).
2. **Distorsión:** distinta velocidad de propagación de cada componente de frecuencia.
3. **Ruido** (térmico, inducido, diafonía, impulsivo): se cuantifica con la **relación señal-ruido (SNR)**:
   $\text{SNR} = \frac{P_{\text{señal}}}{P_{\text{ruido}}}, \qquad \text{SNR}_{\text{dB}} = 10 \log_{10}(\text{SNR}), \qquad \text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}$

### 3.3 Límites de tasa de datos (Nyquist y Shannon)

| Canal                   | Fórmula                        | Significado de variables                                 |
| :---------------------- | :----------------------------- | :------------------------------------------------------- |
| **Sin ruido (Nyquist)** | $C_{\max} = 2 B \log_2 L$      | $B$ = ancho de banda (Hz); $L$ = n.º de niveles de señal |
| **Con ruido (Shannon)** | $C = B \log_2(1 + \text{SNR})$ | $\text{SNR}$ en **escala LINEAL** (¡NO en dB!)           |

:::note[Trampa clásica UNED — ¡Nunca metas dB en Shannon!]
Si te dan $\text{SNR}_{\text{dB}} = 30\ \text{dB}$, primero convierte: $\text{SNR} = 10^{30/10} = 1000$, luego $C = B \log_2(1 + 1000) \approx 10 B$.
**Uso combinado:** primero obtén $C$ con Shannon; después despeja niveles $L$ con Nyquist ($L \le 2^{C/(2B)}$).
:::

### 3.4 Prestaciones y retardo (latencia)

* **Ancho de banda en Hz** (rango de frecuencias) vs. **en bps** (tasa teórica máxima).
* **Throughput (caudal):** tasa real conseguida ($\le$ ancho de banda en bps).
* **Latencia total:**
  $\text{Latencia} = T_{\text{prop}} + T_{\text{trans}} + T_{\text{cola}} + T_{\text{proc}}$
  donde $T_{\text{prop}} = \dfrac{d}{v}$ ($v \approx 2\times 10^8\ \text{m/s}$ en cable/fibra, $3\times 10^8\ \text{m/s}$ en vacío) y $T_{\text{trans}} = \dfrac{L}{R}$ ($L$ en **bits**, $R$ en **bps**).
* **Producto ancho de banda × retardo ($B \times D$):** número máximo de **bits que caben "en vuelo"** simultáneamente en el enlace ($R \cdot T_{\text{prop}}$).
* **Jitter:** variación en el retardo de llegada entre paquetes consecutivos.

***

## Capítulo 4 · Transmisión Digital

### 4.1 Tasa de datos ($N$) vs. Tasa de señalización ($S$)

Un **elemento de dato** es un bit; un **elemento de señal** es la parte mínima de la señal (pulso). Se define **$r = \text{bits / elemento de señal}$** (n.º de elementos de dato transportados por cada elemento de señal):

* **Tasa de baudios nominal (elementos de señal/s):**
  $S_{\text{nom}} = \frac{N}{r} \quad (\text{baudios})$
* **Tasa de señalización media (para estimar ancho de banda medio en NRZ/AMI):**
  $S_{\text{med}} = c \cdot \frac{N}{r} \quad \text{(factor de caso } c = \tfrac{1}{2} \text{ en el caso medio típico; } c = 1 \text{ en el peor caso)}$
* **¡Cuidado con $r$!** La expresión $r = \log_2 M$ (o $\log_2 L$) **solo** aplica a modulación $M$-aria sin redundancia (Cap. 5) o a codificaciones multinivel puras como `2B1Q` ($L = 4 \implies r = 2$); **NO** aplica a esquemas con transiciones forzadas o redundancia como **Manchester / RZ** ($r = 1/2$), **AMI** ($L = 3$, pero $r = 1$) ni **`8B6T`** ($L = 3$, pero $r = 8/6 = 4/3$).
* $N$ = tasa de bits (bps) | $S$ = tasa de baudios (elementos de señal/s) | $c$ = factor de caso ($0 \le c \le 1$).

### 4.2 Codificación de línea (tabla maestra de examen)

| Esquema               |      Niveles      |   Relación `baudios:bits`  | Sincronización                                  | Componente DC | Uso / Notas clave                                                    |
| :-------------------- | :---------------: | :------------------------: | :---------------------------------------------- | :-----------: | :------------------------------------------------------------------- |
| **Unipolar NRZ**      |    2 (`+V, 0`)    |            `1:1`           | Mala (largas sec. de 0/1)                       |       Sí      | Obsoleta                                                             |
| **NRZ-L** (polar)     |    2 (`+V, -V`)   |            `1:1`           | Mala                                            |       Sí      | Nivel = bit                                                          |
| **NRZ-I** (polar)     |    2 (`+V, -V`)   |            `1:1`           | Mala en rachas de `0`                           |       Sí      | Inversión en `1`, sin cambio en `0`                                  |
| **RZ** (polar)        |  3 (`+V, 0, -V`)  |          **`2:1`**         | Buena                                           |      Baja     | Vuelve a 0 a mitad de bit                                            |
| **Manchester**        |    2 (`+V, -V`)   |          **`2:1`**         | **Excelente** (transición en mitad de cada bit) |     **No**    | **`10Base-T` Ethernet**                                              |
| **Manchester Dif.**   |    2 (`+V, -V`)   |          **`2:1`**         | **Excelente**                                   |     **No**    | Transición siempre en mitad; inversión al inicio si `0` (Token Ring) |
| **AMI** (bipolar)     |  3 (`+V, 0, -V`)  |            `1:1`           | Mala en rachas de `0`                           |     **No**    | `0` = 0 V; `1` alterna `+V / -V`                                     |
| **Pseudoternaria**    |  3 (`+V, 0, -V`)  |            `1:1`           | Mala en rachas de `1`                           |     **No**    | Inversa de AMI (`1` = 0 V)                                           |
| **2B1Q** (multinivel) |         4         |        `1:2` ($r=2$)       | Regular                                         |       No      | DSL                                                                  |
| **8B6T** (multinivel) |         3         |        `3:4` ($6/8$)       | Buena                                           |       No      | `100Base-T4`                                                         |
| **4D-PAM5**           | 5 (`-2,-1,0,1,2`) |        `1:2` por par       | Buena                                           |       No      | **`1000Base-T`** (4 pares simultáneos)                               |
| **MLT-3**             |  3 (`+V, 0, -V`)  | $\le 1:1$ ($f_{\max}=N/4$) | Media (exige `4B/5B`)                           |      Baja     | **`100Base-TX`**                                                     |

:::note[Trampa fija UNED — *Scrambling* (B8ZS y HDB3)]
Mantienen la tasa de baudios `1:1` pero sustituyen rachas largas de ceros por **violaciones intencionadas** de la regla bipolar AMI para no perder sincronización:

* **B8ZS** (América): sustituye **8 ceros** consecutivos por **`000VB0VB`** (donde `V` = violación, `B` = bipolar normal).
* **HDB3** (Europa): sustituye **4 ceros** consecutivos por **`000V`** (si n.º de pulsos distintos de 0 desde la última sustitución es **impar**) o **`B00V`** (si es **par**).

:::

### 4.3 Codificación en bloque ($mB/nB$)

Añade bits redundantes para garantizar suficientes transiciones (sincronización) y detección de errores:

* **`4B/5B`:** mapea 4 bits en 5 bits (+25% sobrecarga). Usada en **`100Base-TX`** (junto a `MLT-3`) y **`100Base-FX`** (junto a `NRZ-I`).
* **`8B/10B`:** mapea 8 bits en 10 bits (+25% sobrecarga, equilibrio DC). Usada en **`1000Base-SX`, `1000Base-LX` y `1000Base-CX`**.

### 4.4 Conversión analógico-digital: PCM y Modulación Delta

**PCM (*Pulse Code Modulation*):** 3 etapas (**Muestreo → Cuantificación → Codificación**).

1. **Muestreo (Teorema de Nyquist):** la frecuencia de muestreo debe ser al menos el doble de la frecuencia máxima de la señal:
   $f_s \ge 2 f_{\max}$
   *(Para señal paso bajo de ancho de banda $B$: $f_{\max} = B \implies f_s \ge 2 B$).*
2. **Cuantificación uniforme** en $L = 2^{n_b}$ niveles ($n_b = \log_2 L$ bits por muestra). El error de cuantificación fija la **$\text{SNR}_{\text{dB}}$ de cuantización**:
   $\text{SNR}_{\text{dB}} = 6{,}02 \cdot n_b + 1{,}76 \ \text{dB}$
3. **Tasa de bits PCM:**
   $R = f_s \cdot n_b$
   * **PCM inverso:** si te dan la tasa $R$ y el ancho de banda $B$ (muestreo de Nyquist $f_s = 2B$), despeja $n_b = \dfrac{R}{2B}$ para calcular $L = 2^{n_b}$ y $\text{SNR}_{\text{dB}} = 6{,}02\,n_b + 1{,}76\ \text{dB}$.
   * **PCM multicanal / estéreo ($k$ canales):** $R = k \cdot f_s \cdot n_b$ *(estéreo: $k = 2$)*.

* *Companding* ($\mu$-law / A-law): cuantificación no uniforme para señales de voz.
* **Modulación Delta (DM):** solo codifica la diferencia (`+1` o `-1`, 1 bit/muestra) respecto a la muestra anterior; sufre sobrecarga de pendiente y ruido granular.

### 4.5 Transmisión serie vs. paralelo

* **Paralelo:** $n$ hilos simultáneos (rápido a corta distancia, problemas de *skew* y coste).
* **Serie:** 1 bit tras otro: **asíncrona** (start/stop por carácter), **síncrona** (tramas con sincronización de reloj) e **isócrona** (retardo garantizado para audio/vídeo).

***

## Capítulo 5 · Transmisión Analógica

### 5.1 Conversión digital-analógica (modulación paso banda)

Modula una portadora senoidal variando su amplitud (**ASK**), frecuencia (**FSK**), fase (**PSK**) o amplitud + fase (**QAM**):

| Modulación            | Puntos constelación ($M$) | Bits/símbolo ($r = \log_2 M$) | Baudios ($S$) | Ancho de banda ($B$)    |
| :-------------------- | :-----------------------: | :---------------------------: | :-----------: | :---------------------- |
| **ASK binaria (OOK)** |             2             |              $1$              |      $N$      | $(1+d)\,S = (1+d)\,N$   |
| **BFSK**              |             2             |              $1$              |      $N$      | $(1+d)\,S + 2\Delta f$  |
| **BPSK**              |             2             |              $1$              |      $N$      | $(1+d)\,S = (1+d)\,N$   |
| **QPSK (4-PSK)**      |             4             |              $2$              |     $N/2$     | $(1+d)\,S = (1+d)\,N/2$ |
| **16-QAM**            |             16            |              $4$              |     $N/4$     | $(1+d)\,S = (1+d)\,N/4$ |
| **64-QAM**            |             64            |              $6$              |     $N/6$     | $(1+d)\,S = (1+d)\,N/6$ |

:::note[Relación directa de examen (ASK vs. QPSK)]
Si dos modulaciones transmiten la **misma tasa de bits $N$** y tienen el **mismo factor $d$**:
$B_{\text{ASK binaria}} = (1+d)N = 2 \cdot (1+d)\frac{N}{2} = \mathbf{2 \cdot B_{\text{QPSK}}}$
**Diagrama de constelación:** muestra amplitud (distancia al origen) y fase (ángulo) de cada símbolo. Con $M$ puntos, $r = \log_2 M$ y $S = N/r$.
:::

### 5.2 Conversión analógica-analógica

* **AM** (amplitud): $B_{\text{AM}} = 2 B_m$.
* **FM** (frecuencia): $B_{\text{FM}} = 2(1 + \beta) B_m$ (regla de Carson, $\beta = \Delta f / B_m$).
* **PM** (fase): similar a FM, $\beta$ depende de la amplitud moduladora.

***

## Capítulo 6 · Utilización del Ancho de Banda

### 6.1 Multiplexación (compartir un enlace físico)

| Técnica             | Qué divide                        | Características clave                                                                                                   |
| :------------------ | :-------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| **FDM**             | Frecuencias (analógico)           | Usa **bandas de guarda** para evitar solapamientos.                                                                     |
| **WDM**             | Longitudes de onda (fibra óptica) | Es FDM aplicado a luz (láseres de distintos colores; DWDM).                                                             |
| **TDM síncrona**    | Ranuras de tiempo (*slots*)       | Cada fuente tiene turno fijo (desperdicia ranuras si está inactiva). Suele añadir **bits de sincronización** por trama. |
| **TDM estadística** | Ranuras de tiempo bajo demanda    | Solo asigna ranuras a fuentes activas; requiere **dirección** en cada ranura.                                           |

* **Fórmulas clave de TDM síncrona** ($n$ fuentes de igual tasa $R_{\text{fuente}}$, $u$ bits por unidad/ranura y $s$ bits de sincronización por trama, típicamente $s = 0$ o $1$):
  * **Tasa de tramas:** $R_{\text{trama}} = \dfrac{R_{\text{fuente}}}{u}$ (tramas/s) · **Duración de trama:** $T_{\text{trama}} = \dfrac{1}{R_{\text{trama}}}$.
  * **Bits por trama:** $L_{\text{trama}} = n \cdot u + s$ · **Tasa de salida:** $R_{\text{sal}} = R_{\text{trama}} \cdot L_{\text{trama}} = R_{\text{trama}} \cdot (n\cdot u + s)$.
  * **Duración de bit de salida:** $T_{b,\text{sal}} = \dfrac{1}{R_{\text{sal}}}$ · **Duración de ranura (*slot*):** $T_{\text{ranura}} = \dfrac{u}{R_{\text{sal}}}$ *(sin bits de sync: $T_{\text{trama}} / n$)*.

### 6.2 Espectro ensanchado (*Spread Spectrum*)

Añade redundancia ensanchando deliberadamente el ancho de banda para resistir interferencias e interceptación:

* **FHSS** (*Frequency Hopping*): la portadora salta entre frecuencias según una secuencia pseudoaleatoria (usado en Bluetooth).
* **DSSS** (*Direct Sequence*): cada bit se multiplica por una secuencia de *chips* más rápida (código de Barker en 802.11b).

***

## 🎯 Autoevaluación rápida (Formato Test UNED)

**1.** En una codificación Manchester, ¿cuál es la relación entre la tasa de baudios y la tasa de bits (`baudios:bits`)?

* A) 1:1
* B) 1:2
* C) 2:1
* D) Ninguna de las otras opciones es correcta

**2.** Una señal atraviesa un canal de $B = 1\ \text{MHz}$ con una SNR de $30\ \text{dB}$. ¿Cuál es la capacidad máxima aproximada según Shannon?

* A) 10 Mbps
* B) 5 Mbps
* C) 1 Mbps
* D) Ninguna de las otras opciones es correcta

**3.** Se amplifica una señal en $20\ \text{dB}$. Si su potencia inicial era $P_1$, ¿cuál es la potencia final?

* A) $2\,P_1$
* B) $P_1/2$
* C) $100\,P_1$
* D) Ninguna de las otras opciones es correcta

**4.** Dado un diagrama de constelación de 16 puntos transmitiendo a $4800\ \text{bps}$, ¿cuál es la tasa de baudios?

* A) 4800 baudios
* B) 1200 baudios
* C) 2400 baudios
* D) Ninguna de las otras opciones es correcta

**5.** Una señal paso bajo de $100\ \text{kHz}$ se digitaliza con PCM usando $128$ niveles a la frecuencia mínima de Nyquist. ¿Cuáles son su tasa de bits y su $\text{SNR}_{\text{dB}}$ de cuantización?

* A) 1400 kbps, $\text{SNR}_{\text{dB}} = 43{,}9$
* B) 700 kbps, $\text{SNR}_{\text{dB}} = 43{,}9$
* C) 1400 kbps, $\text{SNR}_{\text{dB}} = 96{,}61$
* D) Ninguna de las otras opciones es correcta

:::note[Ver soluciones]


1. **C)** `2:1` (2 transiciones/elementos de señal por cada bit).
2. **A)** $\text{SNR} = 10^{30/10} = 1000 \implies C = 10^6 \log_2(1001) \approx 9{,}97\ \text{Mbps} \approx \mathbf{10\ \text{Mbps}}$.
3. **C)** $P_2 = P_1 \cdot 10^{20/10} = 10^2 P_1 = \mathbf{100\,P_1}$.
4. **B)** $r = \log_2 16 = 4$ bits/símbolo $\implies S = 4800 / 4 = \mathbf{1200\ \text{baudios}}$.
5. **A)** $f_s = 2 \cdot 100\ \text{kHz} = 200\ \text{kHz}$; $n_b = \log_2 128 = 7$ bits; $R = 200\cdot 7 = \mathbf{1400\ \text{kbps}}$; $\text{SNR}_{\text{dB}} = 6{,}02\cdot 7 + 1{,}76 = \mathbf{43{,}9\ \text{dB}}$.

:::
