---
title: Guía Rápida de Examen — Redes de Computadores (RC)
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
  - formulario
  - examen
---

# ⚡ Guía Rápida de Examen — Redes de Computadores (RC)

> 🗺️ [MOC](/apuntes/01_semestre/01_rc_redes_de_computadores/00_moc_rc) · 📝 [20 Ejercicios Numéricos](/apuntes/01_semestre/01_rc_redes_de_computadores/03_practica_y_examenes/rc_ejercicios_numericos_criticos) · [M1](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-01-introduccion-y-modelos-de-red) · [M2](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-02-capa-fisica) · [M3](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-03-capa-de-enlace-de-datos) · [M4](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-04-capa-de-red) · [M5](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-05-capa-de-transporte) · [M6](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-06-capa-de-aplicacion)

:::note[Reglas Oficiales del Examen y Estrategia del Test (Guía 2026/27)]


* **Formato:** Test de **20 preguntas** (4 opciones), **120 minutos**, **Calculadora no programable permitida** (sin apuntes ni libro).
* **Puntuación:** Acierto **`+0,5`**, Fallo **`-0,1667`** ($-1/3$ del acierto), Blanco **`0`**.
* **Nota final:** $0{,}8\cdot\text{Examen} + 0{,}2\cdot\text{Media\_PECs}$ **si $\text{Examen} \ge 4{,}0$** *(sin PECs hace falta **`6,3`**; máx. `8,0`)*.
* **Esperanza matemática al descartar $k$ opciones:**
  * $k = 0$ (azar puro): $E = 0$ → **no contestes**.
  * $k = 1$ (duda entre 3): $E = +0{,}056$ → solo si inclinas hacia una.
  * $k = 2$ (duda entre 2): $E = +0{,}167$ → **rentable contestar**.
* **¡Ojo con la opción D!** En casi todos los exámenes UNED la opción D es *"Ninguna de las otras opciones es correcta"*. Verifica tus cuentas antes de descartarla (p. ej. en `2026_Sep_A` P9 la respuesta real era **D**).

:::

***

## 1. Formulario Maestro de 1 Vista

### Capa Física (Módulo 2)

* **dB y SNR:** $\text{dB} = 10\log_{10}(P_2/P_1)$ · $\text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}$ *(+20 dB = $100\times$, +10 dB = $10\times$, +3 dB $\approx 2\times$, −3 dB $\approx 1/2$)*.
* **Nyquist (sin ruido):** $C_{\max} = 2 B \log_2 L$.
* **Shannon (con ruido):** $C = B \log_2(1 + \text{SNR})$ *(¡$\text{SNR}$ lineal, nunca en dB!)*.
* **Latencia y $B\times D$:** $T_{\text{prop}} = d/v$ ($v\approx 2\times 10^8\ \text{m/s}$ en cable/fibra) · $T_{\text{trans}} = L/R$ · bits en vuelo $= R\cdot T_{\text{prop}}$.
* **Baudios / constelación:** $r = \log_2 M$ · $S = N/r$ · $B_{\text{ASK/PSK/QAM}} = (1+d)S = (1+d)N/r$ · $B_{\text{BFSK}} = (1+d)S + 2\Delta f$.
* **PCM:** $f_s \ge 2 f_{\max}$ · $n_b = \log_2 L$ · $R = f_s \cdot n_b$ · **$\text{SNR}_{\text{dB}} = 6{,}02\,n_b + 1{,}76\ \text{dB}$**.

### Capa de Enlace (Módulo 3)

* **Hamming:** detectar $s$ errores $\to d_{\min} \ge s+1$ · corregir $t$ errores $\to d_{\min} \ge 2t+1$.
* **ARQ ($a = T_{\text{prop}}/T_{\text{trans}}$, $m$ bits seq):**
  * Stop-and-Wait: $\eta = \dfrac{1}{1+2a}$ · Go-Back-N: $W_s \le 2^m - 1, W_r = 1$ · Selective Repeat: $W_s, W_r \le 2^{m-1}$.
* **ALOHA:** Puro $S = G e^{-2G}$ (máx. **$0{,}184$ en $G=0{,}5$**) · Ranurado $S = G e^{-G}$ (máx. **$0{,}368$ en $G=1$**).
* **CSMA / CSMA-CD:** periodo vulnerable CSMA = **$T_{\text{prop}} = d/v$** *(no $2T_{\text{prop}}$)* · trama mínima CSMA/CD: $L_{\min} \ge 2 \cdot T_{\text{prop}} \cdot R$ (bits; $\div 8$ = bytes).
* **Ethernet (sin preámbulo 7 B + SFD 1 B):** mín. **64 B**, máx. **1518 B** (payload 46–1500 B).

### Capa de Red y Transporte (Módulos 4–5)

* **CIDR `/n`:** total $= 2^{32-n}$ · hosts asignables $= 2^{32-n}-2$ · $2^k$ subredes $\implies /(n+k)$.
* **IPv4 `HLEN`:** palabras de **4 B** (`5` = 20 B mín., `15` = 60 B máx., opciones $= (HLEN-5)\times 4$).
* **Fragmentación IPv4:** payload máx. = mayor múltiplo de 8 $\le \text{MTU}-20$ (`1480 B` si MTU=1500) · `Offset` = byte inicial $\div 8$.
* **UDP (8 B):** `[Src 2B][Dst 2B][Len 2B][Checksum 2B]` · datos $= \text{Len}-8$ · carga útil máx. sobre IPv4 (sin opc.) = **`65507 B`** ($65535-20-8$) · $\eta = \dfrac{\text{datos}}{\text{datos}+8}$.
* **TCP (20–60 B):** `MSS = MTU - 40` · `SYN`/`FIN` gastan 1 seq · `Seq` = **1.er byte** del segmento.
* **RTO:** $RTT_S + 4\cdot RTT_D$. **Congestión:** Timeout $\to$ `ssthresh=cwnd/2`, `cwnd=1`; 3 ACKs dup. $\to$ Tahoe `cwnd=1`, **Reno** `cwnd=ssthresh`.

***

## 2. Tablas Relámpago

### A. Estándares Ethernet y Codificaciones

| Estándar                | Velocidad | Topología / Medio                     | Codificación                                          |
| :---------------------- | :-------: | :------------------------------------ | :---------------------------------------------------- |
| **`10Base-T`**          |  10 Mbps  | **Estrella** / Par trenzado           | **Manchester** (`baudios:bits = 2:1`)                 |
| **`10Base-F`**          |  10 Mbps  | Estrella / Fibra óptica               | **Manchester**                                        |
| **`100Base-TX`**        |  100 Mbps | Estrella / 2 pares UTP                | **`4B/5B` + `MLT-3`**                                 |
| **`100Base-FX`**        |  100 Mbps | Estrella / Fibra                      | **`4B/5B` + `NRZ-I`**                                 |
| **`100Base-T4`**        |  100 Mbps | Estrella / 4 pares cat 3              | **`8B6T`**                                            |
| **`1000Base-SX/LX/CX`** |   1 Gbps  | Estrella / Fibra o twinax             | **`8B/10B` + `NRZ`**                                  |
| **`1000Base-T`**        |   1 Gbps  | Estrella / 4 pares UTP                | **`4D-PAM5`**                                         |
| **`10GBase-S/L/E`**     |  10 Gbps  | Estrella / Fibra (Full-Duplex)        | **`64B/66B`** *(`10GBase-X4`: `8B/10B`; sin CSMA/CD)* |
| **`10GBase-T`**         |  10 Gbps  | Estrella / UTP cat 6/6a (Full-Duplex) | **`64B/65B` + LDPC + PAM-16** *(sin CSMA/CD)*         |

### B. Tabla Rápida CIDR (`/16` a `/30`)

|  Prefijo  | Máscara               |   Salto bloque  | Direcciones totales | Hosts útiles |
| :-------: | :-------------------- | :-------------: | :-----------------: | :----------: |
|   `/16`   | `255.255.0.0`         |    1 (oct. 2)   |        65 536       |    65 534    |
|   `/20`   | `255.255.240.0`       | **16** (oct. 3) |        4 096        |     4 094    |
|   `/21`   | `255.255.248.0`       |    8 (oct. 3)   |        2 048        |     2 046    |
| **`/22`** | **`255.255.252.0`**   |    4 (oct. 3)   |        1 024        |     1 022    |
|   `/23`   | `255.255.254.0`       |    2 (oct. 3)   |         512         |      510     |
|   `/24`   | `255.255.255.0`       |    1 (oct. 3)   |         256         |      254     |
| **`/25`** | **`255.255.255.128`** |   128 (oct. 4)  |       **128**       |    **126**   |
|   `/26`   | `255.255.255.192`     |   64 (oct. 4)   |          64         |      62      |
|   `/27`   | `255.255.255.224`     |   32 (oct. 4)   |          32         |      30      |
|   `/28`   | `255.255.255.240`     |   16 (oct. 4)   |          16         |      14      |
|   `/29`   | `255.255.255.248`     |    8 (oct. 4)   |          8          |       6      |
|   `/30`   | `255.255.255.252`     |    4 (oct. 4)   |          4          |       2      |

### C. Puertos Bien Conocidos y Códigos ICMP Críticos

| Protocolo        |              Transp. / Puerto             | Nota clave                                       |
| :--------------- | :---------------------------------------: | :----------------------------------------------- |
| **FTP**          | TCP **21** (ctrl) / **20** (datos activo) | Dos conexiones separadas                         |
| **SSH**          |                 TCP **22**                | Cifrado + autenticación + multiplexión           |
| **Telnet**       |                 TCP **23**                | Texto plano inseguro                             |
| **SMTP**         |                 TCP **25**                | Solo ASCII NVT 7 bits (**MIME** adapta binarios) |
| **DNS**          |               UDP/TCP **53**              | Primario = dueño zona; TCP para transf. zona     |
| **DHCP**         |              UDP **67 / 68**              | Ambos bien conocidos (67 srv / 68 cli); DORA     |
| **HTTP / HTTPS** |              TCP **80 / 443**             | HTTP/1.0 no persistente (2 RTT/obj)              |
| **POP3 / IMAP**  |             TCP **110 / 143**             | POP3 descarga; IMAP sincroniza en servidor       |
| **SNMP**         |             UDP **161 / 162**             | Get/Set (161), Trap (162)                        |
| **BGP**          |                TCP **179**                | Interdominio (vector de caminos)                 |

* **ICMP críticos:** **3/0** *Network Unreachable* · **3/4** *Fragmentation Needed (`DF=1`)* · **8/0** *ping* · **11** *Time Exceeded (`TTL=0`)*.

***

## 3. Top 15 Trampas Reales de Exámenes UNED (2022–2026)

1. **Capa del switch:** su capa superior es **L2 (Enlace)**; el repetidor/hub es L1; el router es L3.
2. **Manchester (¡lee el orden pedido!):** **`baudios:bits = 2:1`**, pero **`bits:baudios = 1:2`** (nunca `1:1`).
3. **Shannon con dB:** ¡siempre convierte $\text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}$ antes de aplicar $\log_2(1+\text{SNR})$!
4. **PCM con $L$ niveles:** $n_b = \log_2 L$, $f_s = 2B$, **$R = 2 B n_b$** y $\text{SNR}_{\text{dB}} = 6{,}02 n_b + 1{,}76$.
5. **ASK binaria vs. QPSK:** a igual tasa $N$ y $d$, $B_{\text{ASK}}$ es el **doble** que $B_{\text{QPSK}}$.
6. **B8ZS vs. HDB3:** 8 ceros (`000VB0VB`) vs. 4 ceros (`000V` impar / `B00V` par).
7. **MAC `01:00:5E:...`:** 1.er byte impar en su LSB (`01`) $\implies$ **multicast** (no unicast).
8. **ALOHA puro vs. ranurado:** puro $G=0{,}5, S=0{,}184$; ranurado $G=1, S=0{,}368$.
9. **CSMA/CD $L_{\min}$:** no olvides el **factor 2** ($2 T_{\text{prop}} R$) ni pasar de **bits a bytes ($\div 8$)**.
10. **Ethernet `1000Base-SX/LX/CX` vs. `1000Base-T`:** fibra/twinax = **`8B/10B` + `NRZ`**; par trenzado = **`4D-PAM5`**.
11. **IPv4 `HLEN`:** `0001` = corrupto (mín. `0101` = 20 B); `1010` = 40 B totales = **20 B de opciones**.
12. **Fragmentación IPv4:** el offset va en **unidades de 8 bytes**; no mezcles `MTU` con payload (`MTU - 20`).
13. **Checksum UDP en IPv4:** **opcional**; si no se calcula se rellena con **todos ceros** (`0x0000`), no unos.
14. **TCP `Seq` del último segmento:** es el **primer byte** de ese último segmento (p. ej. `10840`), ¡no `ISN + tamaño` (`11000`) ni el último byte (`10999`)!
15. **Opción D ("Ninguna de las otras opciones"):** nunca la ignores si tu cálculo exacto no coincide con A/B/C.
