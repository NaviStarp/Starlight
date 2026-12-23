---
title: Módulo 03. Capa de Enlace de Datos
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

# Módulo 03 · Capa de Enlace de Datos (Forouzan, Caps. 7–12)

> [← Módulo 02](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-02-capa-fisica) · 🗺️ [MOC](/apuntes/01_semestre/01_rc_redes_de_computadores/00_moc_rc) · ⚡ [Guía Rápida](/apuntes/01_semestre/01_rc_redes_de_computadores/02_repaso_y_chuletas/rc_guia_rapida_examen) · 📝 [Ejercicios Numéricos](/apuntes/01_semestre/01_rc_redes_de_computadores/03_practica_y_examenes/rc_ejercicios_numericos_criticos) · Siguiente: [Módulo 04 →](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-04-capa-de-red)

:::note[Complejidad oficial MEDIA — ¡Preguntas fijas en todos los exámenes!]
Fijos en el test UNED: **MAC unicast/multicast**, **CRC**, **ventanas ARQ**, **ALOHA**, **trama mínima CSMA/CD**, **estándares Ethernet (`10Base-T`, `100Base-TX`, `1000Base-SX/LX/CX`, `1000Base-T`)**, **Wi-Fi 802.11** y **dispositivos (hub / switch / router / VLAN)**.
:::

***

## Capítulo 7 · Introducción al Nivel de Enlace

### 7.1 Servicios y direccionamiento MAC (48 bits)

La capa de enlace gestiona la comunicación **salto a salto (nodo a nodo)** dentro de un mismo enlace o LAN. Cada interfaz tiene una dirección **MAC de 48 bits** (6 bytes en hexadecimal, p. ej. `4A:30:10:21:10:1A`):

* **Unicast:** el **bit menos significativo del 1.er byte es `0`** (en hex el 2.º dígito es **par**: `0,2,4,6,8,A,C,E`).
* **Multicast:** el **bit menos significativo del 1.er byte es `1`** (2.º dígito **impar**: `1,3,5,7,9,B,D,F`). *Ejemplo fijo UNED: `01:00:5E:00:00:01` es **multicast** (mapeo de IPv4 multicast).*
* **Broadcast:** todos los bits a `1` (`FF:FF:FF:FF:FF:FF`).
* **Regla de origen:** una dirección MAC **multicast o broadcast nunca** puede ser dirección de **origen** (la MAC origen es siempre **unicast**, ya que una trama parte de una única interfaz).

### 7.2 Detección y corrección de errores

* **Distancia de Hamming $d(x,y)$:** n.º de bits en que difieren dos palabras. Sea $d_{\min}$ la mínima distancia entre dos palabras código válidas:
  * **Detectar** hasta $s$ errores: $d_{\min} \ge s + 1$.
  * **Corregir** hasta $t$ errores: $d_{\min} \ge 2t + 1$.
* **Bit de paridad simple:** detecta un número **impar** de errores ($d_{\min} = 2$).
* **CRC (*Cyclic Redundancy Check*):** añade $r$ bits de redundancia ($r =$ grado del polinomio generador $G(x)$ de $r+1$ bits). En emisor: añade $r$ ceros al dato $M(x)$, divide en aritmética **XOR (módulo 2)** por $G(x)$ y sustituye esos ceros por el resto $R(x)$. En receptor: divide la trama recibida por $G(x)$; si el resto es **`0`**, se acepta; si $\neq 0$, se descarta.
* **Checksum (suma de verificación):** suma bloques de 16 bits en aritmética de **complemento a 1** (acarreo circular) y complementa bit a bit el resultado; el receptor suma todo incluyendo el checksum y debe obtener todo unos (`0xFFFF`).

***

## Capítulo 8 · Control de Enlace de Datos

### 8.1 Entramado (*Framing*)

* **Orientado a carácter:** delimitadores `FLAG` + **relleno de bytes** (*byte stuffing*) con carácter `ESC`.
* **Orientado a bit (HDLC):** delimitador **`01111110`** (`0x7E`) + **relleno de bits** (*bit stuffing*): el emisor inserta un `0` tras cada **cinco `1` consecutivos** en los datos; el receptor lo elimina si el siguiente bit es `0`.

### 8.2 Control de flujo y errores (ARQ)

Sea $m$ el número de bits para numerar secuencias ($0$ a $2^m - 1$) y $a = \dfrac{T_{\text{prop}}}{T_{\text{trans}}}$:

| Protocolo                 | Ventana emisor ($W_s$) | Ventana receptor ($W_r$) | Comportamiento ante error                                 | Eficiencia ideal ($\eta$)                   |
| :------------------------ | :--------------------: | :----------------------: | :-------------------------------------------------------- | :------------------------------------------ |
| **Stop-and-Wait**         |           $1$          |            $1$           | Retransmite la única trama                                | $\dfrac{1}{1 + 2a}$                         |
| **Go-Back-N (GBN)**       | $\le \mathbf{2^m - 1}$ |            $1$           | Descarta desordenadas y retransmite desde la perdida      | $\min\!\left(1, \dfrac{W_s}{1 + 2a}\right)$ |
| **Selective Repeat (SR)** | $\le \mathbf{2^{m-1}}$ |  $\le \mathbf{2^{m-1}}$  | Almacena fuera de orden y retransmite **solo** la perdida | $\min\!\left(1, \dfrac{W_s}{1 + 2a}\right)$ |

* **Stop-and-Wait ARQ (variable `S`):** en estado *Ready*, el emisor mantiene la variable de estado **`S`** ($0$ o $1$), que guarda el n.º de secuencia del **próximo** paquete a enviar (y el receptor mantiene `R`, el siguiente esperado).
* **Piggybacking:** aprovechar una trama de datos en sentido inverso para incluir el ACK.

### 8.3 HDLC y PPP

* **HDLC:** modos **NRM** (maestro/esclavo) y **ABM** (combinados simétricos); tramas **I** (información), **S** (supervisión: RR, RNR, REJ, SREJ) y **U** (no numeradas: control).
* **PPP** (*Point-to-Point Protocol*, enlaces WAN): **LCP** (configura el enlace), **PAP/CHAP** (autenticación opcional; CHAP es reto-respuesta seguro) y **NCP** (encapsula IP/IPv6).

***

## Capítulo 9 · Control de Acceso al Medio (MAC)

### 9.1 Acceso aleatorio (contención)

| Protocolo          | Productividad ($S$) |              Máximo teórico              | Tiempo vulnerable |
| :----------------- | :-----------------: | :--------------------------------------: | :---------------: |
| **ALOHA puro**     |   $S = G\,e^{-2G}$  | **$S = 0{,}184$ (18,4%) en $G = 0{,}5$** |    $2\,T_{fr}$    |
| **ALOHA ranurado** |   $S = G\,e^{-G}$   |   **$S = 0{,}368$ (36,8%) en $G = 1$**   |      $T_{fr}$     |

* **CSMA** (*Carrier Sense Multiple Access*): escuchar antes de transmitir (*1-persistente*, *no persistente*, *$p$-persistente*). Su **periodo vulnerable** es **$T_{\text{prop}} = d/v$** *(¡NO $2\,T_{\text{prop}}$!)*.
* **CSMA/CD** (Ethernet cableada estándar, **1-persistente** en semidúplex): escucha mientras transmite; si detecta colisión (dos estaciones transmiten a la vez), emite señal *jam* y espera un **backoff binario exponencial**: tras $k$ colisiones elige $R \in \{0,\dots,2^{\min(k,10)}-1\}$ ranuras —**tope de ventana en $k = 10$** ($2^{10}-1 = 1023$)— y **aborta** en **$k_{\max} = 15$** (**16 intentos** fallidos).
  * **Tamaño mínimo de trama (¡pregunta estrella UNED!):**
    $L_{\min} \ge 2 \cdot T_{\text{prop}} \cdot R \quad (\text{en bits})$
    *(Dividir por 8 para obtener bytes).*
* **CSMA/CA** (Wi-Fi inalámbrica): no puede detectar colisiones fácilmente al transmitir; usa tiempos entre tramas (**IFS**), ventana de contención y **ACK** obligatorio.

### 9.2 Acceso controlado y canalización

* **Controlado:** **reserva**, **sondeo** (*polling*) y **paso de testigo** (*token passing*).
* **Canalización:** **FDMA** (bandas de frecuencia), **TDMA** (ranuras de tiempo) y **CDMA** (*Code Division Multiple Access*):
  * Todas transmiten a la vez en el mismo ancho de banda usando códigos **ortogonales de Walsh** $c_i$ de longitud $N$ chips (`+1` para bit `1`, `-1` para bit `0`, `0` silencio).
  * Canal = suma vectorizada de todas las estaciones; para recuperar el bit de la estación $i$: $\text{bit}_i = \frac{1}{N}\sum_{j=1}^N \text{canal}_j \cdot c_{i,j}$.

***

## Capítulo 10 · LAN Cableadas: Ethernet (IEEE 802.3)

### 10.1 Formato de trama Ethernet

`[Preámbulo 7 B][SFD 1 B]` | **`[MAC Dst 6 B][MAC Src 6 B][Long/Tipo 2 B][Datos 46–1500 B][CRC 4 B]`**

* **Sin preámbulo/SFD:** trama **mínima = 64 bytes** (512 bits → asegura CSMA/CD a 10 Mbps hasta \~2500 m) y **máxima = 1518 bytes** (1500 B de payload MTU + 18 B de cabecera/cola).

### 10.2 Tabla maestra de estándares Ethernet (¡memorizar!)

| Generación   | Estándar                | Medio                | Topología              | Codificación (línea / bloque)                         |
| :----------- | :---------------------- | :------------------- | :--------------------- | :---------------------------------------------------- |
| **10 Mbps**  | `10Base5` / `10Base2`   | Coaxial              | Bus                    | **Manchester**                                        |
| **10 Mbps**  | **`10Base-T`**          | Par trenzado UTP     | **Estrella**           | **Manchester**                                        |
| **10 Mbps**  | `10Base-F`              | Fibra óptica         | Estrella               | **Manchester**                                        |
| **100 Mbps** | **`100Base-TX`**        | 2 pares UTP cat 5    | Estrella               | **`4B/5B` + `MLT-3`**                                 |
| **100 Mbps** | `100Base-FX`            | Fibra óptica         | Estrella               | **`4B/5B` + `NRZ-I`**                                 |
| **100 Mbps** | `100Base-T4`            | 4 pares UTP cat 3    | Estrella               | **`8B6T`**                                            |
| **1 Gbps**   | **`1000Base-SX/LX/CX`** | Fibra / Twinax       | Estrella               | **`8B/10B` + `NRZ`**                                  |
| **1 Gbps**   | **`1000Base-T`**        | 4 pares UTP cat 5e   | Estrella               | **`4D-PAM5`**                                         |
| **10 Gbps**  | **`10GBase-S/L/E`**     | Fibra óptica         | Estrella (Full-Duplex) | **`64B/66B`** *(`10GBase-X4`: `8B/10B`; sin CSMA/CD)* |
| **10 Gbps**  | **`10GBase-T`**         | 4 pares UTP cat 6/6a | Estrella (Full-Duplex) | **`64B/65B` + LDPC + PAM-16** *(sin CSMA/CD)*         |

***

## Capítulo 11 · LAN Inalámbricas (IEEE 802.11) y Bluetooth

* **Arquitecturas 802.11 (Wi-Fi):** **BSS** (*Basic Service Set*, *ad hoc* o con **AP**) y **ESS** (*Extended Service Set*, varios BSS unidos por sistema de distribución).
* **Problema del nodo oculto:** dos estaciones fuera de alcance mutuo transmiten a la vez hacia el mismo AP → colisión. **Solución:** mecanismo opcional **`RTS` / `CTS`** que reserva el canal actualizando el temporizador **`NAV`** (*Network Allocation Vector*) en los vecinos.
* **Tiempos:** **`SIFS`** (más corto, para ACK/CTS) $<$ **`DIFS`** (espera antes de nueva trama de datos).
* **Trama 802.11:** hasta **4 campos de dirección MAC** según los bits `To DS` y `From DS`:

  | `To DS` | `From DS` | Escenario                            | Dir. 1 (Receptor inalámbrico) | Dir. 2 (Emisor inalámbrico) | Dir. 3               | Dir. 4               |
  | :-----: | :-------: | :----------------------------------- | :---------------------------- | :-------------------------- | :------------------- | :------------------- |
  |   `0`   |    `0`    | *Ad hoc* (IBSS, estación → estación) | Destino (DA)                  | Origen (SA)                 | BSSID                | N/A                  |
  |   `0`   |    `1`    | AP → estación (sale del DS)          | Destino (DA)                  | AP emisor (BSSID)           | Origen original (SA) | N/A                  |
  |   `1`   |    `0`    | Estación → AP (entra al DS)          | AP receptor (BSSID)           | Origen (SA)                 | Destino final (DA)   | N/A                  |
  |   `1`   |    `1`    | AP → AP (puente inalámbrico WDS)     | AP receptor (RA)              | AP emisor (TA)              | Destino final (DA)   | Origen original (SA) |
* **Bluetooth (IEEE 802.15):** **piconet** (1 maestro + hasta **7 esclavos activos**, 255 aparcados); varias piconets enlazadas forman una **scatternet**.

***

## Capítulo 12 · Dispositivos de Conexión y VLANs

| Dispositivo            |  Capa máx.  | Separa dom. colisión | Separa dom. broadcast | Función clave                                                                    |
| :--------------------- | :---------: | :------------------: | :-------------------: | :------------------------------------------------------------------------------- |
| **Repetidor / Hub**    | L1 (Física) |        **No**        |         **No**        | Regenera bits y los reenvía por todos los puertos.                               |
| **Puente / Switch L2** | L2 (Enlace) |   **Sí** (1/puerto)  |         **No**        | Aprende MAC origen y conmuta; evita bucles con **STP (Spanning Tree Protocol)**. |
| **Router**             |   L3 (Red)  |        **Sí**        |         **Sí**        | Encamina paquetes IP entre distintas redes/subredes.                             |
| **VLAN (IEEE 802.1Q)** |  L2 lógica  |        **Sí**        |   **Sí** (por VLAN)   | Segmenta un switch en dominios de broadcast lógicos (etiqueta de **4 bytes**).   |

***

## 🎯 Autoevaluación rápida (Formato Test UNED)

**1.** ¿Cuál sería el tamaño mínimo de una trama Ethernet con CSMA/CD si $T_{\text{prop}} = 80\,\mu\text{s}$ y $R = 100\ \text{Mbps}$?

* A) 320 bytes
* B) 64 bytes
* C) 2000 bytes
* D) Ninguna de las otras opciones es correcta

**2.** ¿Qué valor de carga $G$ maximiza la productividad en **ALOHA puro** y cuál es esa productividad máxima $S$?

* A) $G = 0{,}5$ y $S = 0{,}184$
* B) $G = 1$ y $S = 0{,}368$
* C) $G = 0{,}5$ y $S = 0{,}368$
* D) Ninguna de las otras opciones es correcta

**3.** La dirección MAC destino `01:00:5E:00:00:01` es de tipo:

* A) Unicast
* B) Multicast
* C) Broadcast
* D) Ninguna de las otras opciones es correcta

**4.** ¿Qué codificación de bloque utilizan `1000Base-SX`, `1000Base-LX` y `1000Base-CX`?

* A) `8B/10B`
* B) `6B/10B`
* C) `10B/8B`
* D) Ninguna de las otras opciones es correcta

**5.** ¿Qué codificación utiliza **`1000Base-T`** (Gigabit Ethernet sobre par trenzado)?

* A) NRZ-I y `8B/10B`
* B) `4D-PAM5`
* C) Manchester diferencial
* D) Ninguna de las otras opciones es correcta

:::note[Ver soluciones]


1. **C)** $L_{\min} = 2 \cdot 80\times 10^{-6}\cdot 100\times 10^6 = 16\,000\ \text{bits} = \mathbf{2\,000\ \text{bytes}}$.
2. **A)** En ALOHA puro $G = 0{,}5 \implies S = 0{,}5 e^{-1} \approx \mathbf{0{,}184}$.
3. **B)** El primer byte `01` termina en bit `1` (impar) $\implies$ **multicast**.
4. **A)** `8B/10B`.
5. **B)** `4D-PAM5` sobre 4 pares trenzados.

:::
