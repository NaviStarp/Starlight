---
title: Módulo 04. Capa de Red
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

# Módulo 04 · Capa de Red (Forouzan, Caps. 13–15)

> [← Módulo 03](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-03-capa-de-enlace-de-datos) · 🗺️ [MOC](/apuntes/01_semestre/01_rc_redes_de_computadores/00_moc_rc) · ⚡ [Guía Rápida](/apuntes/01_semestre/01_rc_redes_de_computadores/02_repaso_y_chuletas/rc_guia_rapida_examen) · 📝 [Ejercicios Numéricos](/apuntes/01_semestre/01_rc_redes_de_computadores/03_practica_y_examenes/rc_ejercicios_numericos_criticos) · Siguiente: [Módulo 05 →](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-05-capa-de-transporte)

:::note[Complejidad oficial básica — ¡Altísima frecuencia en examen!]
Prácticamente **todos** los exámenes UNED incluyen 2–4 preguntas de **CIDR/subnetting/máscaras/broadcast**, **campo `HLEN` de IPv4**, **fragmentación/MTU** e **ICMP (`DF=1`)**.
:::

***

## Capítulo 13 · Introducción al Nivel de Red

### 13.1 Servicios, conmutación y reenvío

La capa de red realiza la entrega **extremo a extremo (host a host)** a través de múltiples routers.

* **Datagramas (Internet IP):** sin conexión; cada paquete se encamina de forma independiente (pueden llegar desordenados o perderse).
* **Circuitos virtuales (ATM, MPLS, Frame Relay):** fase de establecimiento, ruta fija y conmutación por etiquetas.
* **Reenvío (*forwarding*):** acción local del router de pasar un paquete de una interfaz de entrada a la de salida según su tabla.
* **Encaminamiento (*routing*):** proceso global de construir las tablas de reenvío mediante algoritmos (Dijkstra, Bellman-Ford).

### 13.2 Direccionamiento IPv4 (32 bits)

#### A. Clases históricas (con clase)

| Clase | Primeros bits | Rango 1.er octeto |   Máscara por defecto   | Uso                      |
| :---: | :-----------: | :---------------: | :---------------------: | :----------------------- |
| **A** |      `0`      |     `0 – 127`     |    `/8` (`255.0.0.0`)   | Redes enormes            |
| **B** |      `10`     |    `128 – 191`    |  `/16` (`255.255.0.0`)  | Redes medianas           |
| **C** |     `110`     |    `192 – 223`    | `/24` (`255.255.255.0`) | Redes pequeñas           |
| **D** |     `1110`    |    `224 – 239`    |            —            | **Multicast**            |
| **E** |     `1111`    |    `240 – 255`    |            —            | Reservada / experimental |

* **Direcciones privadas (RFC 1918, no enrutables en Internet):** `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.
* **Loopback:** `127.0.0.0/8` (pruebas locales). **APIPA:** `169.254.0.0/16`.

#### B. Direccionamiento sin clase (CIDR) y VLSM

Notación `A.B.C.D/n`: los **$n$ bits de la izquierda** identifican la red y los **$32 - n$ bits de la derecha** el host.

* **Direcciones totales en el bloque:** $2^{32 - n}$
* **Direcciones asignables a hosts:** $2^{32 - n} - 2$ *(se reservan la de **red**, todo `0`, y la de **broadcast**, todo `1`)*.
* **Dividir un bloque `/n` en $S = 2^k$ subredes iguales:** se toman **$k$ bits prestados** $\implies$ nuevo prefijo **`/(n + k)`**.
* **VLSM (*Variable Length Subnet Mask*):** asignar primero la subred que necesite **más hosts**, luego la siguiente en tamaño, evitando solapamientos.
* **Agregación de rutas (*supernetting*) y *Longest Prefix Match*:** si varias entradas de la tabla de reenvío coinciden con una IP destino, gana la de **prefijo `/n` más largo** (más específica).

:::note[Método rápido de 3 pasos para CIDR sin calculadora de red]


1. Encuentra el octeto "interesante" donde cae `/n` y calcula el **salto de bloque** $= 256 - \text{valor\_máscara\_en\_ese\_octeto}$ (p. ej. `/20` $\implies$ `255.255.240.0` $\implies$ salto $= 256 - 240 = 16$ en el 3.er octeto).
2. **Red:** mayor múltiplo del salto $\le$ octeto de la IP (poniendo a `0` los octetos siguientes).
3. **Broadcast:** siguiente múltiplo $- 1$ (poniendo a `255` los octetos siguientes). **Último host** $=$ broadcast $- 1$.

:::

### 13.3 DHCP y NAT

* **DHCP** (configuración automática de IP, máscara, puerta de enlace y DNS): usa **UDP** y **ambos puertos son bien conocidos** (**`67`** servidor y **`68`** cliente, excepción al uso habitual de puerto efímero en cliente); intercambio de 4 mensajes **DORA** (**D**iscover → **O**ffer → **R**equest → **A**CK).
* **NAT / NAPT (PAT):** traduce direcciones privadas internas a una o pocas IPs públicas externas (PAT añade traducción de **puertos TCP/UDP** para compartir una sola IP pública).

***

## Capítulo 14 · Protocolos del Nivel de Red

### 14.1 Cabecera IPv4 (20 a 60 bytes)

| Campo                          |    Tamaño    | Detalle clave de examen                                                             |
| :----------------------------- | :----------: | :---------------------------------------------------------------------------------- |
| **Version**                    |    4 bits    | `4` (`0100`) para IPv4                                                              |
| **`HLEN` (IHL)**               |    4 bits    | Longitud de cabecera en **palabras de 4 bytes** (`5` = 20 B mín., `15` = 60 B máx.) |
| **Type of Service (DSCP/ECN)** |    8 bits    | Prioridad / QoS                                                                     |
| **Total Length**               |    16 bits   | Cabecera + datos en bytes (máx. 65 535 B)                                           |
| **Identification**             |    16 bits   | Identifica a qué datagrama original pertenece un fragmento                          |
| **Flags**                      |    3 bits    | Bit 0 reservado · **`DF`** (*Don't Fragment*) · **`MF`** (*More Fragments*)         |
| **Fragment Offset**            |    13 bits   | Posición del primer byte de datos del fragmento en **unidades de 8 bytes**          |
| **TTL**                        |    8 bits    | Saltos máximos restantes (evita bucles; cada router resta 1)                        |
| **Protocol**                   |    8 bits    | Protocolo superior (`1` = ICMP, `6` = TCP, `17` = UDP, `89` = OSPF)                 |
| **Header Checksum**            |    16 bits   | Solo cubre la **cabecera** IPv4 (recalculado en cada router por `TTL`)              |
| **IP Origen / Destino**        | 32 + 32 bits | Direcciones extremo a extremo                                                       |
| **Options + Padding**          |  0–40 bytes  | Solo si `HLEN > 5`: $\text{bytes de opciones} = (HLEN - 5)\times 4$                 |

* **Mapa compacto de bytes (cabecera IPv4 sin opciones, 20 B — volcados hexadecimales):**
  * `Byte 0`: Ver (4 b) + `HLEN` (4 b) *(p. ej. `0x45` = IPv4, 20 B)* · `Byte 1`: ToS/DSCP · `Bytes 2–3`: Longitud total · `Bytes 4–5`: ID · `Bytes 6–7`: Flags (3 b) + Fragment Offset (13 b) · `Byte 8`: `TTL` · `Byte 9`: Protocolo (`0x01` ICMP, `0x06` TCP, `0x11` UDP) · `Bytes 10–11`: Checksum · `Bytes 12–15`: IP origen · `Bytes 16–19`: IP destino.

:::note[Trampa estrella UNED — Campo `HLEN`

* Si `HLEN = 0001` (1 → 4 bytes): **¡paquete corrupto!** El mínimo válido es `0101` (5 → 20 bytes).
* Si `HLEN = 1010` (10 → 40 bytes totales): la cabecera mide **40 B**, de los cuales **`40 - 20 = 20 bytes` son opciones**. ¡Lee bien si preguntan longitud total o solo opciones!

:::

### 14.2 Fragmentación y reensamblado IPv4

Cuando un datagrama excede la **MTU** del siguiente enlace (y `DF = 0`), el router lo divide en fragmentos (el reensamblado ocurre **únicamente en el host destino final**):

1. Carga útil máxima por fragmento (salvo el último): **mayor múltiplo de 8** $\le \text{MTU} - 20$ *(para $\text{MTU} = 1500$: $1480$ bytes, pues $1480 / 8 = 185$ exacto)*.
2. `Fragment Offset` $=$ $\dfrac{\text{byte inicial del fragmento}}{8}$.
3. Flag **`MF = 1`** en todos los fragmentos **menos el último** (`MF = 0`).

### 14.3 ARP e ICMPv4

* **ARP** (*Address Resolution Protocol*): averigua la dirección **MAC** asociada a una **IP** en la misma LAN. Petición en **broadcast** (`FF:FF:FF:FF:FF:FF`), respuesta en **unicast**; se almacena temporalmente en la **caché ARP**.
* **ICMPv4** (*Internet Control Message Protocol*, sobre IP `Protocol = 1`): mensajes de diagnóstico y error:

|    Tipo / Código    | Nombre                     | Cuándo se genera                                                   |
| :-----------------: | :------------------------- | :----------------------------------------------------------------- |
|  **Type 3, Code 0** | *Network Unreachable*      | No existe ruta hacia la red destino                                |
|  **Type 3, Code 4** | ***Fragmentation Needed*** | El paquete supera la MTU del enlace de salida y lleva **`DF = 1`** |
|      **Type 5**     | *Redirect*                 | Existe un mejor primer salto en la LAN                             |
| **Type 8 / Type 0** | *Echo Request / Reply*     | Utilidad `ping`                                                    |
|     **Type 11**     | *Time Exceeded*            | **`TTL` llega a `0`** (usado por `traceroute`)                     |

### 14.4 Algoritmos y protocolos de encaminamiento

| Criterio               | Vector de Distancias (**Bellman-Ford**)                                         | Estado de Enlace (**Dijkstra**)                   | Vector de Caminos                   |
| :--------------------- | :------------------------------------------------------------------------------ | :------------------------------------------------ | :---------------------------------- |
| **Protocolo Internet** | **RIP** (intradominio, UDP 520)                                                 | **OSPF** (intradominio, IP 89)                    | **BGP** (interdominio, **TCP 179**) |
| **Qué comparte**       | Su tabla completa **solo a vecinos**                                            | Inundación (*flooding*) de **LSPs** a toda la red | Rutas completas (AS-Path)           |
| **Métrica**            | Saltos (**máx. 15**; `16 = ∞`)                                                  | Coste (inverso del ancho de banda)                | Políticas / AS-Path                 |
| **Problema clásico**   | Convergencia lenta y **cuenta a infinito** (*split horizon* / *poison reverse*) | Mayor memoria/CPU (árbol SPT)                     | Complejidad de políticas            |

***

## Capítulo 15 · IP de Nueva Generación (IPv6)

* **Direcciones de 128 bits** en 8 grupos de 4 dígitos hexadecimales separados por `:`.
  * **Regla 1:** omitir ceros a la izquierda en cada grupo (`0db8` → `db8`).
  * **Regla 2:** sustituir **una sola vez** la secuencia más larga de grupos `0000` por **`::`**.
* **Tipos:** *Unicast* global (`2000::/3`), *Link-local* (`fe80::/10`), *Multicast* (`ff00::/8`), *Anycast*. **En IPv6 NO existe broadcast** (se sustituye por multicast).
* **Cabecera fija de 40 bytes** (vs. 20–60 en IPv4): **no tiene checksum** de cabecera ni **fragmentación en routers intermedios** (solo en origen); las opciones van en **cabeceras de extensión** enlazadas con `Next Header`.
* **ICMPv6 / NDP:** sustituye a ARP y a ICMPv4.
* **Estrategias de transición IPv4 → IPv6:** **Doble pila** (*dual stack*), **túneles** (encapsular IPv6 dentro de IPv4) y **traducción** de cabeceras (NAT64).

***

## 🎯 Autoevaluación rápida (Formato Test UNED)

**1.** ¿Cuál es la notación CIDR equivalente a la máscara `255.255.252.0`?

* A) `/20`
* B) `/21`
* C) `/22`
* D) Ninguna de las otras opciones es correcta

**2.** En un paquete IPv4, el campo `HLEN` en binario vale `1010`. ¿Cuántos bytes de opciones contiene la cabecera?

* A) 20 bytes de cabecera total
* B) 40 bytes de opciones
* C) 20 bytes de opciones
* D) Ninguna de las otras opciones es correcta

**3.** ¿Qué mensaje ICMP genera un router cuando un paquete supera la MTU del enlace de salida y lleva el bit `DF = 1`?

* A) ICMP Type 3 Code 0 — Network Unreachable
* B) ICMP Type 3 Code 4 — Fragmentation Needed
* C) ICMP Type 11 — Time Exceeded
* D) Ninguna de las otras opciones es correcta

**4.** Una organización recibe `12.16.0.0/16` y desea crear `512` subredes. ¿Cuántas direcciones asignables a host tiene cada subred?

* A) 126
* B) 62
* C) 30
* D) Ninguna de las otras opciones es correcta

**5.** ¿Cuál de las siguientes afirmaciones sobre IPv6 es **correcta**?

* A) Mantiene un campo checksum obligatorio en la cabecera fija
* B) Utiliza direcciones de 128 bits, cabecera fija de 40 bytes y carece de direcciones broadcast
* C) Permite que los routers intermedios fragmenten paquetes
* D) Ninguna de las otras opciones es correcta

:::note[Ver soluciones]


1. **C)** `255` = 8 bits × 2 = 16; `252` = `11111100` (6 bits) $\implies 16 + 6 = \mathbf{/22}$.
2. **C)** `1010`₂ = 10 palabras de 4 B = **40 B totales** $\implies 40 - 20 = \mathbf{20\text{ B de opciones}}$.
3. **B)** *Type 3 Code 4 — Fragmentation Needed*.
4. **A)** $512 = 2^9 \implies$ nuevo prefijo `/(16+9) = /25` $\implies 2^{32-25} - 2 = 128 - 2 = \mathbf{126}$.
5. **B)** Cabecera fija de 40 B, 128 bits y sin broadcast (usa multicast).

:::
