---
title: Módulo 06. Capa de Aplicación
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

# Módulo 06 · Capa de Aplicación (Forouzan, Caps. 18–19)

> [← Módulo 05](/apuntes/01_semestre/01_rc_redes_de_computadores/01_temario/modulo-05-capa-de-transporte) · 🗺️ [MOC](/apuntes/01_semestre/01_rc_redes_de_computadores/00_moc_rc) · ⚡ [Guía Rápida](/apuntes/01_semestre/01_rc_redes_de_computadores/02_repaso_y_chuletas/rc_guia_rapida_examen) · 📝 [Ejercicios Numéricos](/apuntes/01_semestre/01_rc_redes_de_computadores/03_practica_y_examenes/rc_ejercicios_numericos_criticos)

:::note[Complejidad oficial básica — ¡Puntos rápidos y seguros en el test!]
Preguntas directas muy frecuentes: **HTTP (persistente vs. no persistente)**, **FTP (puertos 20/21)**, **SMTP + MIME (ASCII NVT)**, **POP3 vs. IMAP**, **DNS (servidor primario/secundario, iterativa vs. recursiva)**, **SSH (puerto 22, multiplexión segura)** y **SNMP**.
:::

***

## Capítulo 18 · Introducción al Nivel de Aplicación

* **Paradigma Cliente-Servidor:** servidor siempre activo con IP fija que atiende peticiones; clientes se comunican con el servidor (no directamente entre sí).
* **Paradigma Peer-to-Peer (P2P):** pares iguales que actúan simultáneamente como clientes y servidores (escalable, sin dependencia de servidor central único).
* **Servicios de transporte requeridos:**
  * *TCP* (fiable, orientado a conexión): HTTP, FTP, SMTP, POP3, IMAP, SSH, Telnet.
  * *UDP* (rápido, sin conexión): DNS (consultas), DHCP, SNMP, telefonía/vídeo en tiempo real.
* **API de sockets:** interfaz software entre la capa de aplicación y la de transporte.

***

## Capítulo 19 · Protocolos Estándar Cliente-Servidor

### 19.1 HTTP (*HyperText Transfer Protocol*)

* **Transporte:** **TCP puerto 80** (HTTPS sobre TLS: puerto **443**). Protocolo **sin estado** (*stateless*).
* **No persistente (HTTP/1.0):** abre una nueva conexión TCP por cada objeto $\implies$ **`2 RTT` por objeto** (1 RTT handshake + 1 RTT petición/respuesta) si va secuencial.
* **Persistente (HTTP/1.1):** reutiliza la misma conexión TCP para varios objetos $\implies$ **1 RTT inicial** (handshake) + **`1 RTT` por objeto** (sin *pipelining*) o prácticamente 1 RTT para todos los objetos del mismo servidor (*pipelining*).
* **Métodos principales:** `GET` (solicita recurso), `HEAD` (solo cabeceras), `POST` (envía datos en cuerpo), `PUT` (crea/reemplaza), `DELETE` (elimina).
* **Códigos de estado:** `1xx` informativo · `2xx` éxito (`200 OK`) · `3xx` redirección/caché (`301 Moved Permanently`, **`304 Not Modified`** con `If-Modified-Since`) · `4xx` error cliente (`400`, `403`, `404`) · `5xx` error servidor (`500`, `503`).
* **Cookies:** añaden noción de estado/sesión sobre HTTP. **Caché web (proxy):** reduce latencia y tráfico externo.

### 19.2 FTP (*File Transfer Protocol*)

* **Transporte:** TCP, con **dos conexiones separadas** (control *fuera de banda*):
  * **Conexión de control:** **puerto 21**, permanece abierta toda la sesión (comandos y respuestas).
  * **Conexión de datos:** **puerto 20** en modo activo (el servidor inicia hacia el cliente); puerto efímero en modo pasivo (`PASV`, el cliente inicia — compatible con firewalls/NAT).

### 19.3 Correo electrónico (SMTP, MIME, POP3, IMAP)

Arquitectura con **UA** (*User Agent*), **MTA** (*Mail Transfer Agent* — servidores) y **MAA** (*Mail Access Agent*):

* **SMTP** (*Simple Mail Transfer Protocol*, **TCP puerto 25**): protocolo de **empuje (*push*)** para enviar correo del cliente al servidor y entre servidores. **Limitación:** solo soporta texto **ASCII NVT de 7 bits**.
* **MIME** (*Multipurpose Internet Mail Extensions*): **transforma datos no-ASCII (imágenes, audio, adjuntos binarios, acentos/UTF-8) a formato ASCII NVT de 7 bits** para poder transportarlos sobre SMTP (cabeceras `MIME-Version`, `Content-Type`, `Content-Transfer-Encoding` como Base64).
* **Acceso al buzón (protocolos *pull*):**
  * **POP3** (**TCP puerto 110**): sencillo (sin sincronización avanzada de carpetas); define **2 modos oficiales**: **borrado (*delete*)**, que elimina los mensajes del servidor al descargarlos (equipo propio), y **mantenimiento (*keep*)**, que los conserva en el servidor (consulta desde un equipo temporal).
  * **IMAP** (**TCP puerto 143**): mantiene el correo en el servidor, permite carpetas, búsqueda y acceso sincronizado desde múltiples dispositivos.

### 19.4 DNS (*Domain Name System*)

Traduce nombres de dominio (p. ej. `www.uned.es`) a direcciones IP.

* **Transporte:** **UDP puerto 53** (consultas normales) y **TCP puerto 53** (transferencias de zona y respuestas > 512 B).
* **Jerarquía:** Servidores **raíz** → **TLD** (`.es`, `.com`, `.org`) → **autoritativos**.
* **Servidor primario vs. secundario:**
  * **Servidor primario:** **almacena el archivo de zona original, lo crea, mantiene y actualiza**.
  * **Servidor secundario:** obtiene una copia de solo lectura del primario mediante *transferencia de zona* (tolerancia a fallos y carga).
  * **Servidor caché / local:** guarda temporalmente respuestas previas según su `TTL`.
* **Resolución:** **iterativa** (cada servidor devuelve la referencia del siguiente) vs. **recursiva** (el servidor consultado resuelve toda la cadena y devuelve la respuesta final).
* **Registros de recurso (RR):** **`A`** (nombre → IPv4), **`AAAA`** (nombre → IPv6), **`NS`** (servidor autoritativo), **`CNAME`** (alias), **`MX`** (servidor de correo), **`PTR`** (resolución inversa IP → nombre).

### 19.5 Acceso remoto y gestión de red (Telnet, SSH, SNMP)

| Protocolo                                       |     Puerto    | Transporte | Función clave                                                                                                                                                                   |
| :---------------------------------------------- | :-----------: | :--------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Telnet**                                      |     **23**    |     TCP    | Terminal remoto en **texto plano** (inseguro).                                                                                                                                  |
| **SSH** (*Secure Shell*)                        |     **22**    |     TCP    | Terminal remoto **cifrado**, con **autenticación mutua (servidor y cliente)** y **multiplexión de múltiples canales lógicos seguros** sobre una única conexión (sftp, túneles). |
| **SNMP** (*Simple Network Management Protocol*) | **161 / 162** |     UDP    | Gestión de red: gestor consulta/modifica la **MIB** del agente (`Get`/`Set`, puerto **161**); el agente envía alertas asíncronas (`Trap`, puerto **162**).                      |

***

## 🎯 Autoevaluación rápida (Formato Test UNED)

**1.** ¿Cuál de las siguientes afirmaciones sobre el protocolo **SSH** es correcta?

* A) Ofrece autenticación del cliente, pero no del servidor
* B) Utiliza el puerto 23 por defecto y trabaja en texto plano
* C) Proporciona un canal seguro que puede multiplexar múltiples conexiones lógicas
* D) Ninguna de las otras opciones es correcta

**2.** ¿Cuál es la principal función del protocolo **MIME** en el correo electrónico?

* A) Cifrar todos los mensajes extremo a extremo
* B) Transformar datos no ASCII a formato ASCII NVT para poder enviarlos por SMTP
* C) Reemplazar completamente a SMTP en el envío
* D) Establecer la conexión TCP entre cliente y servidor

**3.** En el contexto del **DNS**, ¿qué es un servidor primario y cuál es su función principal?

* A) Un servidor que solo almacena en caché las respuestas de otros servidores
* B) Un servidor que resuelve todas las consultas de forma recursiva
* C) Un servidor que almacena el archivo de zona, lo crea, mantiene y actualiza
* D) Un servidor raíz que contiene todas las IPs del mundo

**4.** ¿Qué puerto TCP usa la conexión de **control** en FTP y qué puerto la de **datos** en modo activo?

* A) Control 20, Datos 21
* B) Control 21, Datos 20
* C) Control 22, Datos 20
* D) Ninguna de las otras opciones es correcta

**5.** Para descargar una página HTML base con **8 imágenes** en el mismo servidor usando **HTTP no persistente** sin conexiones paralelas, ¿cuántos RTTs se necesitan (ignorando tiempos de transmisión y DNS)?

* A) 9 RTTs
* B) 10 RTTs
* C) 18 RTTs
* D) Ninguna de las otras opciones es correcta

:::note[Ver soluciones]


1. **C)** SSH (puerto **22**) cifra, autentica servidor (y cliente) y multiplexa canales lógicos seguros.
2. **B)** MIME codifica datos no ASCII en ASCII NVT de 7 bits para compatibilidad con SMTP.
3. **C)** El primario es dueño del archivo de zona (el secundario lo copia por transferencia de zona).
4. **B)** Control = **21**; Datos (modo activo) = **20**.
5. **C)** 9 objetos (1 HTML + 8 imágenes) × `2 RTT/objeto` = **`18 RTTs`**.

:::
