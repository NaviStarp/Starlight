---
title: Ejercicios Numéricos Críticos — Redes de Computadores (RC)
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
  - problemas
  - examen
---

# 📝 20 Ejercicios Numéricos Críticos — Redes de Computadores (RC)

> 🗺️ [MOC](/apuntes/01_semestre/01_rc_redes_de_computadores/00_moc_rc) · ⚡ [Guía Rápida](/apuntes/01_semestre/01_rc_redes_de_computadores/02_repaso_y_chuletas/rc_guia_rapida_examen) · *(Todos los cálculos verificados con aritmética exacta; usa tu **calculadora no programable** para entrenar).*

***

## Bloque I · Capa Física (Ejercicios 1–7)

### E1 · Decibelios y cadena de enlaces *\[real 2025 Feb A]*

1. Se amplifica una señal en **`+20 dB`**. Si la potencia inicial era $P_1$, ¿cuál es $P_2$?
   $20 = 10\log_{10}\!\left(\frac{P_2}{P_1}\right) \implies \frac{P_2}{P_1} = 10^{20/10} = 10^2 = \mathbf{100} \implies P_2 = \mathbf{100\,P_1}$
2. Un enlace pierde `-3 dB`, pasa por un amplificador de `+10 dB` y pierde otros `-3 dB`:
   $\text{dB}_{\text{tot}} = -3 + 10 - 3 = +4\ \text{dB} \implies \frac{P_{\text{sal}}}{P_{\text{ent}}} = 10^{4/10} \approx \mathbf{2{,}512}$

### E2 · Capacidad de Shannon *\[real 2025 Feb A / 2026 Sep A]*

* **Caso A (`2025 Feb A`):** $B = 1\ \text{MHz}$, $\text{SNR}_{\text{dB}} = 30\ \text{dB}$.
  $\text{SNR} = 10^{30/10} = 1000 \implies C = 10^6 \log_2(1 + 1000) = 10^6 \cdot \frac{\ln 1001}{\ln 2} \approx 9{,}967\ \text{Mbps} \approx \mathbf{10\ \text{Mbps}}$
* **Caso B (`2026 Sep A`):** $B = 500\ \text{kHz}$, $\text{SNR} = 31$ *(ya lineal, ¡NO hagas $10^{31/10}$!)*.
  $C = 500\times 10^3 \cdot \log_2(1 + 31) = 500\times 10^3 \cdot \log_2(32) = 500\times 10^3 \cdot 5 = \mathbf{2{,}5\ \text{Mbps}}$

### E3 · Teorema de Nyquist y uso combinado con Shannon *\[real 2026 Sep A]*

* **Caso A (`2026 Sep A`):** Canal sin ruido de $B = 3\ \text{MHz}$, $L = 8$ niveles:
  $C_{\max} = 2 B \log_2 L = 2 \cdot (3\times 10^6) \cdot \log_2 8 = 6\times 10^6 \cdot 3 = \mathbf{18\ \text{Mbps}}$
* **Caso B (combinado):** Canal de $B = 1\ \text{MHz}$ con $\text{SNR} = 63$. ¿Cuántos niveles $L$ permiten alcanzar su capacidad máxima?
  1. Shannon: $C = 10^6 \log_2(64) = 6\ \text{Mbps}$.
  2. Nyquist: $6\times 10^6 = 2\cdot 10^6 \log_2 L \implies \log_2 L = 3 \implies L = \mathbf{8\text{ niveles}}$.

### E4 · PCM (tasa de bits y $\text{SNR}_{\text{dB}}$ de cuantización) *\[real 2025 Feb A]*

Señal paso bajo de $B = 100\ \text{kHz}$ muestreada a la frecuencia mínima de Nyquist con $L = 128$ niveles:

1. $f_s = 2 f_{\max} = 2 \cdot 100\ \text{kHz} = 200\ \text{kHz}$.
2. $n_b = \log_2 128 = 7\ \text{bits/muestra}$.
3. Tasa de bits: $R = f_s \cdot n_b = 200\times 10^3 \cdot 7 = \mathbf{1\,400\ \text{kbps}}$ (`1,4 Mbps`).
4. $\text{SNR}_{\text{dB}} = 6{,}02 \cdot 7 + 1{,}76 = 42{,}14 + 1{,}76 = \mathbf{43{,}9\ \text{dB}}$.

### E5 · Diagrama de constelación (16-QAM) y Manchester *\[real 2025 Feb A]*

* Constelación de $M = 16$ puntos transmitiendo a $N = 4800\ \text{bps}$:
  $r = \log_2 16 = 4\ \text{bits/símbolo} \implies S = \frac{N}{r} = \frac{4800}{4} = \mathbf{1\,200\ \text{baudios}}$
* En **Manchester**, cada bit tiene 2 elementos de señal $\implies$ relación **`baudios:bits = 2:1`**.

### E6 · Ancho de banda: ASK binaria vs. QPSK *\[real 2025 Feb A]*

Ambas transmiten $N = 48\ \text{Mbps}$ con el mismo $d$ (supongamos $d = 0{,}5$ para comprobar):

* **ASK binaria** ($r = 1$): $B_{\text{ASK}} = (1 + d)\cdot 48 = \mathbf{72\ \text{MHz}}$.
* **QPSK** ($r = 2$): $B_{\text{QPSK}} = (1 + d)\cdot \dfrac{48}{2} = \mathbf{36\ \text{MHz}}$.
* **Conclusión:** $B_{\text{ASK binaria}} = \mathbf{2 \cdot B_{\text{QPSK}}}$ (el doble, independientemente de $d$).

### E7 · Latencia total, producto $B\times D$ y TDM síncrona

* **Enlace:** $d = 1000\ \text{km}$, $v = 2\times 10^8\ \text{m/s}$, $R = 10\ \text{Mbps}$, paquete $L = 1500\ \text{B}$ ($12\,000\ \text{bits}$):
  * $T_{\text{prop}} = \dfrac{10^6}{2\times 10^8} = \mathbf{5\ \text{ms}}$ · $T_{\text{trans}} = \dfrac{12\,000}{10^7} = \mathbf{1{,}2\ \text{ms}}$.
  * Producto $B \times D = 10^7 \cdot 5\times 10^{-3} = \mathbf{50\,000\ \text{bits}}$ en vuelo.
* **TDM síncrona:** 4 fuentes de `1 kbps`, 1 bit por ranura + 1 bit de sincronización por trama:
  * Tasa de trama $= 1000\ \text{tramas/s}$ · bits/trama $= 4 + 1 = \mathbf{5\ \text{bits}}$.
  * Tasa de salida $= 1000 \cdot 5 = \mathbf{5\,000\ \text{bps}}$ · duración de cada ranura $= 1/5000 = \mathbf{0{,}2\ \text{ms}}$.

***

## Bloque II · Capa de Enlace (Ejercicios 8–12)

### E8 · CRC (emisor y receptor) y distancia de Hamming

* **CRC:** dato `100100`, generador $G(x) = x^3 + x^2 + 1 \equiv$ `1101` ($r = 3$ ceros añadidos → dividendo `100100000`):
  ```text
  100100000 XOR 1101 (pos 0) -> 010000000
  10000000  XOR 1101 (pos 1) -> 01010000
  1010000   XOR 1101 (pos 2) -> 0111000
  111000    XOR 1101 (pos 3) -> 001100
  1100      XOR 1101 (pos 5) -> 0001  -> resto (3 bits) = 001
  ```
  * Trama transmitida: **`100100001`**.
  * En receptor, al dividir `100100001` entre `1101` (XOR), el resto es **`000`** $\implies$ trama válida.
* **Hamming:** para detectar hasta $s = 3$ errores, $d_{\min} \ge 3 + 1 = \mathbf{4}$. Para corregir hasta $t = 2$ errores, $d_{\min} \ge 2(2)+1 = \mathbf{5}$.

### E9 · Stop-and-Wait y ventanas ARQ

Enlace $R = 1\ \text{Mbps}$, $L = 1000\ \text{bits}$, $d = 2000\ \text{km}$, $v = 2\times 10^8\ \text{m/s}$:

1. $T_{\text{trans}} = 1000 / 10^6 = 1\ \text{ms}$; $T_{\text{prop}} = 2\times 10^6 / 2\times 10^8 = 10\ \text{ms} \implies a = 10/1 = \mathbf{10}$.
2. Eficiencia Stop-and-Wait: $\eta = \dfrac{1}{1 + 2(10)} = \dfrac{1}{21} \approx \mathbf{4{,}76\%}$.
3. Con $m = 4$ bits de secuencia: **Go-Back-N** $W_s \le 2^4 - 1 = \mathbf{15}$ ($W_r=1$); **Selective Repeat** $W_s, W_r \le 2^{4-1} = \mathbf{8}$.

### E10 · ALOHA puro vs. ranurado *\[real 2026 Sep A]*

* **ALOHA puro:** máximo en $G = 0{,}5 \implies S_{\max} = 0{,}5\,e^{-2(0{,}5)} = 0{,}5\,e^{-1} \approx \mathbf{0{,}184}$ (`18,4%`).
* **ALOHA ranurado:** máximo en $G = 1 \implies S_{\max} = 1\,e^{-1} \approx \mathbf{0{,}368}$ (`36,8%`).

### E11 · CSMA/CD — Tamaño mínimo de trama *\[real 2025 Feb A]*

$T_{\text{prop}} = 80\,\mu\text{s}$, $R = 100\ \text{Mbps}$:
$L_{\min} = 2 \cdot T_{\text{prop}} \cdot R = 2 \cdot (80\times 10^{-6}) \cdot (100\times 10^6) = 16\,000\ \text{bits} = \frac{16\,000}{8} = \mathbf{2\,000\ \text{bytes}}$

### E12 · CDMA con códigos de Walsh y tipo de MAC *\[real 2026 Sep A]*

* **CDMA:** $A = [+1,+1,+1,+1]$ envía `1` (`+1`), $B = [+1,-1,+1,-1]$ envía `0` (`-1`), $C = [+1,+1,-1,-1]$ silencio (`0`), $D = [+1,-1,-1,+1]$ envía `1` (`+1`).
  * Señal en el canal: $(+1)A + (-1)B + (0)C + (+1)D = \mathbf{[+1,\ +1,\ -1,\ +3]}$.
  * Decodificar $B$: $\dfrac{(1)(1)+(1)(-1)+(-1)(1)+(3)(-1)}{4} = \dfrac{1-1-1-3}{4} = \mathbf{-1}$ $\implies$ bit **`0`**.
  * Decodificar $C$: $\dfrac{1+1+1-3}{4} = \mathbf{0}$ $\implies$ **silencio**.
* **MAC `01:00:5E:00:00:01` (`2026 Sep A`):** 1.er byte `0x01 = 00000001`₂ → LSB = **`1`** $\implies$ **Multicast**.

***

## Bloque III · Capa de Red (Ejercicios 13–16)

### E13 · CIDR: red, broadcast, último host y máscaras *\[reales 2025 Feb A / 2026 Sep A]*

* **`88.26.10.30/20` (`2025 Feb A`):** máscara `255.255.240.0` (salto `256 - 240 = 16` en 3.er octeto).
  * Múltiplo de 16 $\le 10$ es `0` → **Red:** `88.26.0.0`.
  * Siguiente múltiplo `- 1` es `15` → **Broadcast:** **`88.26.15.255`**.
  * **Último host asignable:** **`88.26.15.254`**.
* **`255.255.252.0` (`2026 Sep A`):** $8 + 8 + 6 = \mathbf{/22}$ (`252 = 11111100`₂).
* **`255.255.255.128` (`2026 Sep A`):** `/25` $\implies$ totales $= 2^{32-25} = \mathbf{128}$ (útiles $= 126$).

### E14 · Subnetting y VLSM *\[real 2026 Sep A]*

* **`12.16.0.0/16` en 512 subredes (`2026 Sep A`):** $512 = 2^9 \implies$ prefijo $16 + 9 = \mathbf{/25} \implies 2^{32-25} - 2 = \mathbf{126\text{ hosts útiles/subred}}$.
* **Ejemplo VLSM sobre `192.168.10.0/24`:** Dpto. A (100 hosts), Dpto. B (50 hosts), Dpto. C (25 hosts):
  1. A (100 ≤ 126): **`192.168.10.0/25`** (`.0 – .127`).
  2. B (50 ≤ 62): **`192.168.10.128/26`** (`.128 – .191`).
  3. C (25 ≤ 30): **`192.168.10.192/27`** (`.192 – .223`). *(Libre: `.224/27`).*

### E15 · Cabecera IPv4 (`HLEN`) y Fragmentación *\[reales 2025 Feb A / 2026 Sep A]*

* `HLEN = 0001` (`2025 Feb A`): $1 \times 4 = 4\ \text{B} < 20\ \text{B} \implies$ **paquete corrupto**.

* `HLEN = 1010` (`2026 Sep A`): $10 \times 4 = 40\ \text{B}$ totales $\implies 40 - 20 = \mathbf{20\text{ B de opciones}}$.

* **Fragmentar datagrama de `4000 B` (20 B cabecera + `3980 B` datos) sobre `MTU = 1500 B`:**
  Payload máx. $= 1500 - 20 = 1480\ \text{B}$ (múltiplo de 8 exacto):

  | Fragmento |     Bytes de datos     | Long. Total (B) |   `MF`  | `Fragment Offset` (÷8) |
  | :-------: | :--------------------: | :-------------: | :-----: | :--------------------: |
  |   **1**   |   `0 – 1479` (1480 B)  |       1500      | **`1`** |         **`0`**        |
  |   **2**   | `1480 – 2959` (1480 B) |       1500      | **`1`** |        **`185`**       |
  |   **3**   | `2960 – 3979` (1020 B) |       1040      | **`0`** |        **`370`**       |

* **Caso trampa (`MTU - 20` no múltiplo de 8) — Mini-ejemplo con `MTU = 1000 B`:** para un datagrama de `2500 B` (20 B cab. + `2480 B` datos), $\text{MTU} - 20 = 980\ \text{B}$ **no** es divisible por 8 ($980/8 = 122{,}5$), así que se **trunca al mayor múltiplo de 8 $\implies 976\ \text{B}$** ($976/8 = 122$):
  * Frag. 1: `0–975` (`976 B`, total `996 B`, `MF = 1`, **`Offset = 0`**).
  * Frag. 2: `976–1951` (`976 B`, total `996 B`, `MF = 1`, **`Offset = 122`**).
  * Frag. 3: `1952–2479` (`528 B`, total `548 B`, `MF = 0`, **`Offset = 244`**).

### E16 · Dijkstra, Bellman-Ford y abreviación IPv6

* **Dijkstra (desde nodo `A`):** aristas `A–B:2`, `A–C:5`, `B–C:1`, `B–D:4`, `C–D:1`:
  1. Inicio: `D(B)=2`, `D(C)=5`, `D(D)=∞`. Fija **`B` (2)**.
  2. Desde `B`: `C = min(5, 2+1) = 3`, `D = min(∞, 2+4) = 6`. Fija **`C` (3)**.
  3. Desde `C`: `D = min(6, 3+1) = 4`. Fija **`D` (4)**. Ruta mínima `A→B→C→D` (coste **4**).
* **Bellman-Ford:** cada nodo actualiza $D_x(y) = \min_v \{c(x,v) + D_v(y)\}$ usando solo los vectores recibidos de sus vecinos.
* **IPv6:** `2001:0db8:0000:0000:0000:ff00:0042:8329` $\longrightarrow$ **`2001:db8::ff00:42:8329`**.

***

## Bloque IV · Transporte y Aplicación (Ejercicios 17–20)

### E17 · Volcado hexadecimal UDP y eficiencia *\[reales 2025 Feb A / 2026 Sep A]*

* **Volcado (`2025 Feb A`):** `06 32 00 0A 00 1C E2 17`
  * **Puerto origen:** `0x0632` $= 6\cdot 256 + 3\cdot 16 + 2 = \mathbf{1586}$.
  * **Puerto destino:** `0x000A` $= \mathbf{10}$.
  * **Longitud total:** `0x001C` $= 16 + 12 = \mathbf{28\text{ B}}$ $\implies$ **datos útiles** $= 28 - 8 = \mathbf{20\text{ B}}$.
  * **Checksum:** **`0xE217`**.
* **Eficiencia (`2026 Sep A`):** 32 B de datos UDP $\implies \eta = \dfrac{32}{32 + 8} = \dfrac{32}{40} = \mathbf{80\%}$.

### E18 · Número de secuencia TCP con `ISN` y `MTU` *\[real 2026 Sep A]*

Archivo de `6000 B`, `ISN = 5000`, `MTU = 1500 B` sin opciones:

1. **`MSS` $= 1500 - 20 - 20 = \mathbf{1460\text{ B}}$**.
2. Segmentos:
   * Seg. 1 (1460 B): `Seq = 5000` (bytes `5000..6459`)
   * Seg. 2 (1460 B): `Seq = 6460` (bytes `6460..7919`)
   * Seg. 3 (1460 B): `Seq = 7920` (bytes `7920..9379`)
   * Seg. 4 (1460 B): `Seq = 9380` (bytes `9380..10839`)
   * **Seg. 5 (160 B): `Seq = 10840`** (bytes `10840..10999`; siguiente esperado = `11000`).
3. En `2026 Sep A` P9 las opciones A/B/C eran `10999`, `11000` y `10960` $\implies$ **respuesta correcta: D) Ninguna de las otras opciones**.
4. **¡Ojo con el `ISN` según el enunciado!** Aquí el archivo se envía sobre una **conexión ya abierta**, por lo que `5000` es directamente el `Seq` del **1.er byte de datos** (sin `+1`). Si el problema incluyera el **inicio de conexión (`SYN` en `Seq = 5000`)**, ese `SYN` consumiría `+1` número de secuencia y el primer byte de datos empezaría en **`5001`** (desplazando todos los `Seq` en `+1`).

### E19 · Control de congestión TCP (Tahoe vs. Reno)

Supón `ssthresh = 16 MSS` y `cwnd` crece desde `1 MSS`:

* Slow Start: RTT1 `1` → RTT2 `2` → RTT3 `4` → RTT4 `8` → RTT5 `16` (alcanza `ssthresh`).
* Congestion Avoidance: RTT6 `17` → RTT7 `18` → RTT8 `19` → RTT9 **`20`**.
* En RTT9 llegan **3 ACKs duplicados** (`cwnd = 20`):
  * **TCP Tahoe:** `ssthresh = 10`, **`cwnd = 1`** (reinicia Slow Start).
  * **TCP Reno:** `ssthresh = 10`, **`cwnd = 10`** (Fast Recovery → RTT10 `11`, RTT11 `12`...).
* Si en vez de 3 ACKs dup. ocurre **Timeout**: **ambos** fijan `ssthresh = 10`, **`cwnd = 1`**.

### E20 · HTTP no persistente vs. persistente

Página HTML base + **8 objetos** en el mismo servidor (sin DNS ni tiempo de transmisión):

* **HTTP/1.0 no persistente (secuencial):** $(1+8)\times 2 = \mathbf{18\text{ RTTs}}$.
* **HTTP/1.0 no persistente (4 conexiones paralelas):** `2 RTT` (HTML) + $\lceil 8/4\rceil \times 2 = \mathbf{6\text{ RTTs}}$.
* **HTTP/1.1 persistente sin *pipelining*:** `1 RTT` (TCP) + `1 RTT` (HTML) + `8 RTT` (objetos) = **`10 RTTs`**.
* **HTTP/1.1 persistente con *pipelining*:** `1 RTT` (TCP) + `1 RTT` (HTML) + `1 RTT` (8 objetos en ráfaga) = **`3 RTTs`**.
