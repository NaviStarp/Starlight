---
title: MOC — Redes de Computadores (RC)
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
  - moc
---

# 📡 MOC: Redes de Computadores (RC)

:::note[Temario completo listo para estudiar]
Incluye los **6 módulos (Caps. 1–19 de Forouzan 5.ª ed.)**, la [Guía Rápida de Examen](/apuntes/01_semestre/01_rc_redes_de_computadores/02_repaso_y_chuletas/rc_guia_rapida_examen), [20 Ejercicios Numéricos Críticos](/apuntes/01_semestre/01_rc_redes_de_computadores/03_practica_y_examenes/rc_ejercicios_numericos_criticos) y **30 exámenes oficiales UNED (2022–2026)**.
:::

***

## 🎯 Reglas Oficiales de Examen y Evaluación (2026/27)

* **Formato:** Test de **20 preguntas** con **4 opciones** cada una (fórmula general: acierto $C=10/N$, fallo $-C/(R-1)$).
* **Corrección:** Acierto **$+0{,}5$**, Fallo **$-0{,}1667$** ($-1/3$ del acierto), Blanco **$0$**.
* **Duración:** **120 minutos**.
* **Material permitido:** **Calculadora no programable** *(fundamental para Capa Física: dB, SNR, logaritmos, Nyquist, Shannon)*.
* **PECs (obligatorias en el cómputo, 20%):** **2 prácticas** entregadas exclusivamente por curso virtual en plazo (10% cada una; media $(\text{PEC}_1 + \text{PEC}_2)/2$). Cuentan **0** si no se entregan y **se guardan para septiembre**.
* **Condición y fórmula de nota final:** Nota máxima sin PECs: **8,0**. Aprobado sin PECs: **6,3** ($0{,}8 \times 6{,}3 = 5{,}04$).
  $$
  \text{Nota Final} = \begin{cases} 0{,}8 \cdot \text{Examen} + 0{,}2 \cdot \dfrac{\text{PEC}_1 + \text{PEC}_2}{2} & \text{si } \text{Examen} \ge 4{,}0 \\ 0{,}8 \cdot \text{Examen}\text{ (suspenso; no suma PECs)} & \text{si } \text{Examen} < 4{,}0 \end{cases}
  $$
* **Texto base oficial (enfoque ASCENDENTE):** Behrouz A. Forouzan, *Transmisión de datos y redes de comunicaciones*, **5.ª ed.**, McGraw-Hill (`ISBN 9788448620714`), **Capítulos 1 al 19**.

***

## 🧭 Ruta de Estudio Paso a Paso (Checklist para el Examen)

1. [ ] **Paso 1 — Verificar PECs:** comprobar plazos y software de **PEC 1** y **PEC 2** en el curso virtual (valen hasta +2 ptos desde un 4,0).
2. [ ] **Paso 2 — Módulo 1 (Caps. 1–2):** lectura rápida de introducción, topologías, OSI vs. TCP/IP (complejidad baja).
3. [ ] **Paso 3 — Módulo 2: Capa Física (Caps. 3–6, CRÍTICO):** dominar con calculadora no programable dB/SNR, **Nyquist, Shannon**, latencia, codificación de línea, PCM, ASK/FSK/PSK/QAM, FDM/WDM/TDM y ensanchado (FHSS/DSSS).
4. [ ] **Paso 4 — Módulo 3: Capa de Enlace (Caps. 7–12):** dominar CRC, Hamming, ARQ (Stop-and-Wait, Go-Back-N, Selective Repeat), ALOHA/CSMA-CD/CSMA-CA/CDMA, Ethernet, 802.11, switches/STP y VLANs.
5. [ ] **Paso 5 — Módulo 4: Capa de Red (Caps. 13–15):** práctica diaria de **subnetting, CIDR y VLSM** sin calculadora de red, fragmentación IPv4, ARP/ICMP/NAT, Dijkstra/Bellman-Ford e IPv6.
6. [ ] **Paso 6 — Módulos 5 y 6: Transporte y Aplicación (Caps. 16–19):** alta rentabilidad en test — UDP/TCP (`seq`/`ACK`, 3-way handshake, `cwnd`/AIMD/Reno), puertos, HTTP, FTP, correo (**SMTP**/POP3/IMAP), DNS y SNMP.
7. [ ] **Paso 7 — Simulacros UNED (120 min):** resolver 8–10 exámenes reales de `03_Practica_y_Examenes/Examenes/` aplicando $+0{,}5 / -0{,}1667 / 0$ (no responder al azar; solo si descartas ≥ 2 opciones).

***

## 🗺️ Mapa de Contenidos (Temario Oficial — Forouzan 5.ª ed.)

* [Modulo 01. Introduccion y Modelos de Red](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-01-introduccion-y-modelos-de-red) *(Caps. 1–2 · Complejidad baja)*
  * Componentes, topologías, LAN/WAN, OSI vs. TCP/IP (5 capas), PDU y dispositivos por capa.
* [Modulo 02. Capa Fisica](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-02-capa-fisica) *(Caps. 3–6 · Complejidad **ALTA**)*
  * Datos y señales, dB/SNR, **Nyquist, Shannon**, latencia, codificación de línea/bloque (`Manchester`, `4B/5B`, `8B/10B`, `MLT-3`, `4D-PAM5`, `B8ZS`/`HDB3`), **PCM**, ASK/FSK/PSK/QAM, FDM/WDM/TDM y FHSS/DSSS.
* [Modulo 03. Capa de Enlace de Datos](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-03-capa-de-enlace-de-datos) *(Caps. 7–12 · Complejidad media)*
  * MAC (unicast/multicast/broadcast), Hamming, **CRC**, checksum, ARQ (`Stop-and-Wait`/`GBN`/`SR`), HDLC/PPP, **ALOHA/CSMA-CD/CSMA-CA/CDMA**, Ethernet, Wi-Fi 802.11/Bluetooth, switches/STP y VLANs.
* [Modulo 04. Capa de Red](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-04-capa-de-red) *(Caps. 13–15 · Complejidad básica)*
  * IPv4, **CIDR/VLSM/subnetting**, DHCP/NAT, cabecera `HLEN`, **fragmentación**, ARP/ICMP, Bellman-Ford/RIP, Dijkstra/OSPF, BGP e **IPv6**.
* [Modulo 05. Capa de Transporte](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-05-capa-de-transporte) *(Caps. 16–17 · Complejidad básica)*
  * Puertos, sockets, **UDP** (volcado hex, eficiencia, checksum), **TCP** (`MSS`, `ISN`, 3-way handshake, RTO, congestión AIMD Tahoe/Reno).
* [Modulo 06. Capa de Aplicacion](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-06-capa-de-aplicacion) *(Caps. 18–19 · Complejidad básica)*
  * Cliente-Servidor/P2P, **HTTP**, **FTP** (20/21), **SMTP + MIME** / POP3 / IMAP, **DNS** (primario/secundario, RR), **SSH** (22) / Telnet (23) y **SNMP** (161/162).

***

## ⚡ Repaso, Práctica, Material Oficial y Podcast

* **Repaso y chuletas (`02_Repaso_y_Chuletas/`):**
  * [🗺️ Roadmap Visual de Aprobado (RC — Prioridades 80/20 y Estrategia)](/apuntes/01_semestre/01_rc_redes_de_computadores/02_repaso_y_chuletas/rc_roadmap)
  * [⚡ Guía Rápida de Examen (RC — Formulario, Tablas y Top 15 Trampas)](/apuntes/01_semestre/01_rc_redes_de_computadores/02_repaso_y_chuletas/rc_guia_rapida_examen)
* **Práctica y exámenes (`03_Practica_y_Examenes/`):**
  * [📝 20 Ejercicios Numéricos Críticos Resueltos (con exámenes 2025–2026)](/apuntes/01_semestre/01_rc_redes_de_computadores/03_practica_y_examenes/rc_ejercicios_numericos_criticos)
  * `Examenes/`: **30 exámenes oficiales UNED** (2022–2026, Febrero y Septiembre, Tipos A–D).
* **Material oficial (`04_Material_Oficial/`):** pendiente añadir apuntes/PDFs propios; guía oficial en `Guias de estudio/Redes.pdf`.
* **Podcast (`05_Podcast/`):** *(sin episodios por ahora)*.
