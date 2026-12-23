---
title: Tema 6. Comunicación y sincronización de procesos en UNIX
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - daso
  - unix
---

# Tema 6. Comunicación y sincronización de procesos en UNIX

:::note[¿De qué va este tema?]
Aquí vas a descubrir cómo consiguen hablar entre sí y no pisarse los procesos de UNIX, desde los mecanismos clásicos (señales y tuberías) hasta la tríada IPC de System V (semáforos, colas de mensajes y memoria compartida). También verás cómo se sincroniza el núcleo por dentro —tanto en un solo procesador como en multiprocesadores— y cómo depurar otro proceso con `ptrace`.

* **Recursos:** 🎧 [Podcast EP06](/apuntes/01_semestre/03_daso_diseno_admin_so/05_podcast/ep06---comunicación-y-sincronización-de-procesos-en-unix) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/03_daso_diseno_admin_so/02_repaso_y_chuletas/daso_guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/03_daso_diseno_admin_so/00_moc_daso)

:::

## 1. Introducción

En un sistema multiproceso como UNIX, los procesos no viven aislados: colaboran, compiten por recursos y necesitan coordinarse. Para lograrlo, la comunicación y sincronización entre procesos (**IPC**, *Inter-Process Communication*) persigue cinco objetivos:

1. **Transferencia de datos**: enviar desde un byte hasta varios megabytes entre procesos.
2. **Compartir datos**: operar sobre datos comunes haciendo visibles las modificaciones.
3. **Notificación de eventos**: avisar asíncrona o síncronamente de sucesos (p. ej., finalización de un hijo).
4. **Compartir recursos**: definir protocolos propios de bloqueo y acceso exclusivo entre procesos.
5. **Control de procesos**: permitir que un proceso controlador (p. ej., un depurador) intercepte excepciones e interrupciones software de un proceso objetivo.

***

## 2. Servicios IPC universales

Las primeras distribuciones de UNIX disponían de tres mecanismos universales de comunicación entre procesos: **señales**, **tuberías** y **seguimiento de procesos** (`ptrace`, desarrollado en el apartado 5).

### 2.1 Señales

Piensa en las señales como en un **timbre de aviso o un toque en el teléfono**: solo te dicen *«ha pasado algo»*, pero no llevan una carta adjunta explicando los detalles.

Técnicamente, las señales notifican **eventos asíncronos** (diseñadas originalmente para tratar errores). Las versiones modernas de UNIX reconocen **32 señales** distintas (**45 en Solaris**), la mayoría con significado predefinido, salvo **`SIGUSR1`** y **`SIGUSR2`**, reservadas para uso libre del programador. Un proceso puede enviar una señal a otro proceso o grupo mediante **`kill`**, y el núcleo también las genera internamente.

**Limitaciones como mecanismo IPC:**

* **Costosas para el sistema**: el emisor realiza una llamada al sistema; el núcleo interrumpe al receptor, manipula su pila de usuario para invocar el manipulador y luego restaura la ejecución interrumpida.
* **Ancho de banda limitado**: solo existen 32 tipos de señales.
* **Información muy limitada**: apenas transportan datos (solo el hecho de haber ocurrido la señal).

### 2.2 Tuberías (*Pipes* y ficheros FIFO)

Una tubería funciona como una **manguera unidireccional de agua**: lo que un proceso vierte por un extremo sale por el otro en el mismo orden en que entró, y en cuanto el receptor lo lee, **desaparece de la tubería**.

Transmite un **flujo de bytes no estructurado** y, en un instante dado, solo un proceso la usa (para escribir o para leer). Además, ofrece control de flujo automático: leer de una tubería vacía bloquea al lector, y escribir en una tubería llena bloquea al emisor.

#### A. Tuberías sin nombre (`pipe`)

```c
resultado = pipe(tuberia);
```

* `tuberia` es un array `int tuberia[2]`: **`tuberia[0]`** es el descriptor de **lectura** y **`tuberia[1]`** el de **escritura**.
* Devuelve `0` en éxito y `-1` en error.
* Solo pueden utilizarlas el proceso creador y sus **descendientes** (que heredan los descriptores tras `fork`).

**Limitaciones de las tuberías:**

1. No sirven para difundir datos a múltiples receptores simultáneamente (al leer se borran).
2. Con múltiples lectores o escritores, el emisor no puede dirigir los datos a un lector concreto ni el lector sabe qué emisor escribió.
3. Si se escriben varios mensajes en una sola operación, el receptor no distingue fronteras de mensajes (es un flujo continuo de bytes).

**Implementaciones según variante UNIX:**

* **SVR2 (tradicional)**: utiliza el sistema de ficheros asociándole un nodo-i y una entrada en la tabla de ficheros.
* **BSD**: utiliza conectores (*sockets*), tratados sintácticamente como ficheros pero sin acceso a disco.
* **SVR4**: tuberías bidireccionales (*full-duplex*) basadas en **streams** (ruta entre un driver del núcleo y un proceso de usuario).

#### B. Tuberías con nombre o ficheros FIFO (`mknod` / `mkfifo`)

Si una tubería normal es una manguera privada entre padre e hijo, un **FIFO** es una **tubería con dirección postal en el disco**: cualquiera que conozca la ruta y tenga permisos puede conectarse a ella.

```c
resultado = mknod(ruta, modo, 0);
```

* `modo` combina el tipo **`S_IFIFO`** con los permisos de acceso (limitados por `umask`), por ejemplo `S_IFIFO | 0666`. Devuelve `0` o `-1`.
* Desde consola: `mknod fifo1 p` o `mkfifo fifo1`.

| Aspecto                  | Ventajas de los FIFO frente a tuberías sin nombre                                                          | Desventajas de los FIFO                                                                            |
| :----------------------- | :--------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| **Visibilidad y acceso** | Tienen nombre en el sistema de archivos; accesibles por procesos **sin relación familiar** (con permisos). | Menos seguros (cualquier proceso con privilegios puede acceder).                                   |
| **Ciclo de vida**        | Son **persistentes**: sobreviven a los procesos hasta borrarse explícitamente con `unlink`.                | Deben borrarse explícitamente al dejar de usarse; difíciles de configurar y consumen más recursos. |

*(Al igual que las tuberías sin nombre, con varios escritores/lectores concurrentes tampoco garantizan ordenación).*

#### C. Semántica de lectura y escritura en tuberías

La E/S se realiza con `read` y `write`:

* **`PIPE_BUF`**: tamaño límite definido por el núcleo (**5120 bytes** en SVR3/SVR4 y en el libro; **4096 bytes** en GNU/Linux). Si se escribe más de `PIPE_BUF` bytes en una sola llamada, el núcleo **no garantiza la atomicidad** de la escritura.
* **Lectura parcial**: si se piden más bytes de los disponibles, `read` lee los disponibles y devuelve esa cantidad; si está vacía, bloquea salvo que se abriera con **`O_NDELAY`** (modo no bloqueante; en el libro se menciona junto a `mknod`, aunque en POSIX/SVR4 `O_NDELAY`/`O_NONBLOCK` se pasa al abrir con `open()`).
* **Cierre de extremos** (el núcleo mantiene contadores de lectores y emisores activos):
  * Cuando cierra el **último emisor**, el núcleo despierta a los receptores; una vez vacía la tubería, `read` devuelve **`0`** (fin de fichero).
  * Cuando cierra el **último receptor**, el núcleo envía **`SIGPIPE`** a los emisores bloqueados y las siguientes escrituras fallan con **`EPIPE`**.

***

## 3. Mecanismos IPC del System V

System V introdujo tres mecanismos colectivos mucho más potentes: **semáforos**, **colas de mensajes** y **memoria compartida**. Todos comparten la misma arquitectura de permisos e identificación.

### 3.1 Conceptos, estructuras comunes y fórmulas de identificación

Para no confundir los términos de la tabla del núcleo:

* **Mecanismo IPC**: cada forma de comunicación (tiene una tabla configurable en el espacio del núcleo por mecanismo, de tamaño $N_T$).
* **Recurso**: realización concreta de un mecanismo (una entrada en su tabla, indexada por **$I_T$**).
* **Instancia**: utilización de un recurso por un proceso mediante un descriptor numérico **$N_{\text{IPC}}$** *(identificador global del sistema compartido por los procesos que acceden al mismo recurso; nota: en el libro oficial, pp. 285 y 287, aparece la errata «único para cada proceso», cuando en realidad $N_{\text{IPC}}$ es único a nivel global del sistema)*.

Cada entrada de cualquiera de las tres tablas incluye una estructura **`ipc_perm`**:

```c
struct ipc_perm {
    ushort uid;   /* UID del propietario actual */
    ushort gid;   /* GID del propietario actual */
    ushort cuid;  /* UID del proceso creador */
    ushort cgid;  /* GID del proceso creador */
    ushort mode;  /* Permisos (rwx usuario, grupo, otros) */
    ushort seq;   /* Número de secuencia (incrementado al cerrar) */
    key_t  key;   /* Llave numérica de acceso */
};
```

¿Para qué sirve `seq`? Imagina que una entrada de la tabla se cierra y se recicla para otro recurso nuevo: si un proceso rezagado intenta usar el identificador antiguo, **`seq` impide el acceso accidental** porque cambia en cada reutilización. La relación entre el descriptor $N_{\text{IPC}}$, el índice $I_T$ y `seq` es:

$$
N_{\text{IPC}} = \text{seq} \cdot N_T + I_T
$$

$$
I_T = N_{\text{IPC}} \bmod N_T = N_{\text{IPC}} \ \% \ N_T
$$

donde $N_T$ es el tamaño de la tabla del mecanismo IPC.

#### Creación de llaves (`ftok`), llamadas `get`/`ctl` y comandos de consola

* **`resultado = ftok(ruta, letra);`**: genera una llave `key_t` de 32 bits combinando `letra` (`char`), el número de nodo-i de `ruta` (el fichero **debe existir**) y el número de dispositivo. Devuelve `-1` si falla.

:::note[Aclaración técnica sobre `ftok()`]
Aunque en la pregunta de autoevaluación 6E del libro base se la denomina «llamada al sistema», **`ftok()` es en realidad una función de biblioteca C** declarada en `<sys/ipc.h>` (en espacio de usuario invoca internamente a `stat()` para leer el nodo-i y el dispositivo y componer la llave).
:::

* **Llamadas `get`** (`semget`, `msgget`, `shmget`):
  * Indicadores: **`IPC_CREAT`** (crear si no existe) y **`IPC_EXCL`** (junto con `IPC_CREAT`, falla si ya existía). Sin indicadores, busca la llave existente.
  * Llave **`IPC_PRIVATE`**: crea una instancia exclusiva sin llave compartida (solo accesible por el creador y sus hijos tras `fork`).
* **Llamadas `ctl`** (`semctl`, `msgctl`, `shmctl`): soportan **`IPC_STAT`** (leer estado), **`IPC_SET`** (modificar permisos/propietario) e **`IPC_RMID`** (eliminar recurso; solo creador, propietario o superusuario). Los recursos IPC **persisten tras finalizar los procesos** hasta eliminarse explícitamente.
* **Comandos de administración**: **`ipcs`** (listar recursos IPC abiertos; p. ej., `ipcs -q`) e **`ipcrm`** (cerrar/eliminar un recurso abierto).

***

### 3.2 Semáforos (`semget`, `semop`, `semctl`)

:::note[Analogía: fichas de acceso a una sala]
Piensa en un semáforo como en una **cesta con fichas en la puerta de una sala**. Si quieres entrar a por $k$ recursos (`sem_op = -k`), coges $k$ fichas; si no hay suficientes en la cesta, esperas en la puerta hasta que alguien devuelva las suyas (`sem_op > 0`). En UNIX, además, no manejas una sola cesta sino un **estante con varias cestas a la vez** (un array de semáforos).
:::

En UNIX un recurso de semáforos es un **conjunto (array) de semáforos**. En la tabla de semáforos del núcleo cada entrada (`semid`) almacena `struct semid_ds` y apunta a un array de estructuras `struct sem`:

```c
struct semid_ds {
    struct ipc_perm sem_perm;  /* Permisos */
    struct sem     *sem_base;  /* Puntero al primer semáforo del conjunto */
    ushort          sem_nsems; /* Número de semáforos en el conjunto */
    time_t          sem_otime; /* Fecha última operación semop */
    time_t          sem_ctime; /* Fecha último cambio semctl */
};

struct sem {
    ushort semval;   /* Valor actual del semáforo */
    pid_t  sempid;   /* PID del último proceso que operó con semop */
    ushort semncnt;  /* Procesos esperando a que semval incremente */
    ushort semzcnt;  /* Procesos esperando a que semval valga 0 */
};
```

<picture><source height="119" id="mermaid-dark-0" media="(prefers-color-scheme: dark)" srcset="data:image/svg+xml,%3csvg%20id=&#x27;mermaid-dark-0&#x27;%20width=&#x27;100%25&#x27;%20xmlns=&#x27;http://www.w3.org/2000/svg&#x27;%20style=&#x27;max-width:%201680.78125px%3b&#x27;%20viewBox=&#x27;-8%20-8%201680.78125%20119&#x27;%20role=&#x27;graphics-document%20document&#x27;%20aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-dark-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20.error-icon%7bfill:%23a44141%3b%7d%23mermaid-dark-0%20.error-text%7bfill:%23ddd%3bstroke:%23ddd%3b%7d%23mermaid-dark-0%20.edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-dark-0%20.edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-dark-0%20.edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-dark-0%20.edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-dark-0%20.edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-dark-0%20.marker%7bfill:lightgrey%3bstroke:lightgrey%3b%7d%23mermaid-dark-0%20.marker.cross%7bstroke:lightgrey%3b%7d%23mermaid-dark-0%20svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-dark-0%20.label%7bfont-family:arial%2csans-serif%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.cluster-label%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster-label%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20.label%20text%2c%23mermaid-dark-0%20span%2c%23mermaid-dark-0%20p%7bfill:%23ccc%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.node%20rect%2c%23mermaid-dark-0%20.node%20circle%2c%23mermaid-dark-0%20.node%20ellipse%2c%23mermaid-dark-0%20.node%20polygon%2c%23mermaid-dark-0%20.node%20path%7bfill:%231f2020%3bstroke:%2381B1DB%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.flowchart-label%20text%7btext-anchor:middle%3b%7d%23mermaid-dark-0%20.node%20.katex%20path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.node%20.label%7btext-align:center%3b%7d%23mermaid-dark-0%20.node.clickable%7bcursor:pointer%3b%7d%23mermaid-dark-0%20.arrowheadPath%7bfill:lightgrey%3b%7d%23mermaid-dark-0%20.edgePath%20.path%7bstroke:lightgrey%3bstroke-width:2.0px%3b%7d%23mermaid-dark-0%20.flowchart-link%7bstroke:lightgrey%3bfill:none%3b%7d%23mermaid-dark-0%20.edgeLabel%7bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3btext-align:center%3b%7d%23mermaid-dark-0%20.edgeLabel%20rect%7bopacity:0.5%3bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3bfill:hsl(0%2c%200%25%2c%2034.4117647059%25)%3b%7d%23mermaid-dark-0%20.labelBkg%7bbackground-color:rgba(87.75%2c%2087.75%2c%2087.75%2c%200.5)%3b%7d%23mermaid-dark-0%20.cluster%20rect%7bfill:hsl(180%2c%201.5873015873%25%2c%2028.3529411765%25)%3bstroke:rgba(255%2c%20255%2c%20255%2c%200.25)%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.cluster%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(20%2c%201.5873015873%25%2c%2012.3529411765%25)%3bborder:1px%20solid%20rgba(255%2c%20255%2c%20255%2c%200.25)%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-dark-0%20.flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20:root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;6&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%200%20L%2010%205%20L%200%2010%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;4.5&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%205%20L%2010%2010%20L%2010%200%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;11&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossEnd&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;12&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossStart&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cg%20class=&#x27;root&#x27;%3e%3cg%20class=&#x27;clusters&#x27;%3e%3cg%20class=&#x27;cluster%20default%20flowchart-label&#x27;%20id=&#x27;Array&#x27;%3e%3crect%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;756.59375&#x27;%20y=&#x27;0&#x27;%20width=&#x27;908.1875&#x27;%20height=&#x27;103&#x27;/%3e%3cg%20class=&#x27;cluster-label&#x27;%20transform=&#x27;translate(1141.3359375%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;138.703125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eArray%20de%20struct%20sem%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgePaths&#x27;%3e%3cpath%20d=&#x27;M273%2c51.5L277.167%2c51.5C281.333%2c51.5%2c289.667%2c51.5%2c297.117%2c51.5C304.567%2c51.5%2c311.133%2c51.5%2c314.417%2c51.5L317.7%2c51.5&#x27;%20id=&#x27;L-T-DS-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-T%20LE-DS&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M706.594%2c51.5L710.76%2c51.5C714.927%2c51.5%2c723.26%2c51.5%2c731.594%2c51.5C739.927%2c51.5%2c748.26%2c51.5%2c755.71%2c51.5C763.16%2c51.5%2c769.727%2c51.5%2c773.01%2c51.5L776.294%2c51.5&#x27;%20id=&#x27;L-DS-S0-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-DS%20LE-S0&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M1156.688%2c51.5L1160.854%2c51.5C1165.021%2c51.5%2c1173.354%2c51.5%2c1181.688%2c51.5C1190.021%2c51.5%2c1198.354%2c51.5%2c1202.521%2c51.5L1206.688%2c51.5&#x27;%20id=&#x27;L-S0-S1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-S0%20LE-S1&#x27;%20style=&#x27;fill:none%3b&#x27;/%3e%3cpath%20d=&#x27;M1317.719%2c51.5L1321.885%2c51.5C1326.052%2c51.5%2c1334.385%2c51.5%2c1342.719%2c51.5C1351.052%2c51.5%2c1359.385%2c51.5%2c1363.552%2c51.5L1367.719%2c51.5&#x27;%20id=&#x27;L-S1-S2-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-S1%20LE-S2&#x27;%20style=&#x27;fill:none%3b&#x27;/%3e%3cpath%20d=&#x27;M1478.75%2c51.5L1482.917%2c51.5C1487.083%2c51.5%2c1495.417%2c51.5%2c1503.75%2c51.5C1512.083%2c51.5%2c1520.417%2c51.5%2c1524.583%2c51.5L1528.75%2c51.5&#x27;%20id=&#x27;L-S2-S3-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-S2%20LE-S3&#x27;%20style=&#x27;fill:none%3b&#x27;/%3e%3c/g%3e%3cg%20class=&#x27;edgeLabels&#x27;%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;nodes&#x27;%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-S3-7&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;S3&#x27;%20transform=&#x27;translate(1584.265625%2c%2051.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-55.515625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;111.03125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-48.015625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;96.03125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%5b3%5d%20struct%20sem%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-S2-6&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;S2&#x27;%20transform=&#x27;translate(1423.234375%2c%2051.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-55.515625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;111.03125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-48.015625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;96.03125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%5b2%5d%20struct%20sem%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-S1-5&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;S1&#x27;%20transform=&#x27;translate(1262.203125%2c%2051.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-55.515625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;111.03125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-48.015625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;96.03125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%5b1%5d%20struct%20sem%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-S0-3&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;S0&#x27;%20transform=&#x27;translate(969.140625%2c%2051.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-187.546875&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;375.09375&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-180.046875%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;360.09375&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%5b0%5d%20struct%20sem%20(semval%2c%20sempid%2c%20semncnt%2c%20semzcnt)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-T-0&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;T&#x27;%20transform=&#x27;translate(136.5%2c%2051.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-136.5&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;273&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-129%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;258&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eTABLA%20DE%20SEM%c3%81FOROS%20(semid=0)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-DS-1&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;DS&#x27;%20transform=&#x27;translate(514.796875%2c%2051.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-191.796875&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;383.59375&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-184.296875%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;368.59375&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3esemid_ds%20(sem_perm%2c%20sem_base%2c%20sem_nsems=4...)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="1680.78125" /><img alt="" height="119" id="mermaid-0" src="data:image/svg+xml,%3csvg id=&#x27;mermaid-0&#x27; width=&#x27;100%25&#x27; xmlns=&#x27;http://www.w3.org/2000/svg&#x27; style=&#x27;max-width: 1680.78125px%3b&#x27; viewBox=&#x27;-8 -8 1680.78125 119&#x27; role=&#x27;graphics-document document&#x27; aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23333%3b%7d%23mermaid-0 .error-icon%7bfill:%23552222%3b%7d%23mermaid-0 .error-text%7bfill:%23552222%3bstroke:%23552222%3b%7d%23mermaid-0 .edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-0 .edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-0 .edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-0 .edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-0 .edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-0 .marker%7bfill:%23333333%3bstroke:%23333333%3b%7d%23mermaid-0 .marker.cross%7bstroke:%23333333%3b%7d%23mermaid-0 svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-0 .label%7bfont-family:arial%2csans-serif%3bcolor:%23333%3b%7d%23mermaid-0 .cluster-label text%7bfill:%23333%3b%7d%23mermaid-0 .cluster-label span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 .label text%2c%23mermaid-0 span%2c%23mermaid-0 p%7bfill:%23333%3bcolor:%23333%3b%7d%23mermaid-0 .node rect%2c%23mermaid-0 .node circle%2c%23mermaid-0 .node ellipse%2c%23mermaid-0 .node polygon%2c%23mermaid-0 .node path%7bfill:%23ECECFF%3bstroke:%239370DB%3bstroke-width:1px%3b%7d%23mermaid-0 .flowchart-label text%7btext-anchor:middle%3b%7d%23mermaid-0 .node .katex path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-0 .node .label%7btext-align:center%3b%7d%23mermaid-0 .node.clickable%7bcursor:pointer%3b%7d%23mermaid-0 .arrowheadPath%7bfill:%23333333%3b%7d%23mermaid-0 .edgePath .path%7bstroke:%23333333%3bstroke-width:2.0px%3b%7d%23mermaid-0 .flowchart-link%7bstroke:%23333333%3bfill:none%3b%7d%23mermaid-0 .edgeLabel%7bbackground-color:%23e8e8e8%3btext-align:center%3b%7d%23mermaid-0 .edgeLabel rect%7bopacity:0.5%3bbackground-color:%23e8e8e8%3bfill:%23e8e8e8%3b%7d%23mermaid-0 .labelBkg%7bbackground-color:rgba(232%2c 232%2c 232%2c 0.5)%3b%7d%23mermaid-0 .cluster rect%7bfill:%23ffffde%3bstroke:%23aaaa33%3bstroke-width:1px%3b%7d%23mermaid-0 .cluster text%7bfill:%23333%3b%7d%23mermaid-0 .cluster span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(80%2c 100%25%2c 96.2745098039%25)%3bborder:1px solid %23aaaa33%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-0 .flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23333%3b%7d%23mermaid-0 :root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;6&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 0 L 10 5 L 0 10 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;4.5&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 5 L 10 10 L 10 0 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;11&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;-1&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossEnd&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;12&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossStart&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;-1&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cg class=&#x27;root&#x27;%3e%3cg class=&#x27;clusters&#x27;%3e%3cg class=&#x27;cluster default flowchart-label&#x27; id=&#x27;Array&#x27;%3e%3crect style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;756.59375&#x27; y=&#x27;0&#x27; width=&#x27;908.1875&#x27; height=&#x27;103&#x27;/%3e%3cg class=&#x27;cluster-label&#x27; transform=&#x27;translate(1141.3359375%2c 0)&#x27;%3e%3cforeignObject width=&#x27;138.703125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eArray de struct sem%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgePaths&#x27;%3e%3cpath d=&#x27;M273%2c51.5L277.167%2c51.5C281.333%2c51.5%2c289.667%2c51.5%2c297.117%2c51.5C304.567%2c51.5%2c311.133%2c51.5%2c314.417%2c51.5L317.7%2c51.5&#x27; id=&#x27;L-T-DS-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-T LE-DS&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M706.594%2c51.5L710.76%2c51.5C714.927%2c51.5%2c723.26%2c51.5%2c731.594%2c51.5C739.927%2c51.5%2c748.26%2c51.5%2c755.71%2c51.5C763.16%2c51.5%2c769.727%2c51.5%2c773.01%2c51.5L776.294%2c51.5&#x27; id=&#x27;L-DS-S0-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-DS LE-S0&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M1156.688%2c51.5L1160.854%2c51.5C1165.021%2c51.5%2c1173.354%2c51.5%2c1181.688%2c51.5C1190.021%2c51.5%2c1198.354%2c51.5%2c1202.521%2c51.5L1206.688%2c51.5&#x27; id=&#x27;L-S0-S1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-S0 LE-S1&#x27; style=&#x27;fill:none%3b&#x27;/%3e%3cpath d=&#x27;M1317.719%2c51.5L1321.885%2c51.5C1326.052%2c51.5%2c1334.385%2c51.5%2c1342.719%2c51.5C1351.052%2c51.5%2c1359.385%2c51.5%2c1363.552%2c51.5L1367.719%2c51.5&#x27; id=&#x27;L-S1-S2-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-S1 LE-S2&#x27; style=&#x27;fill:none%3b&#x27;/%3e%3cpath d=&#x27;M1478.75%2c51.5L1482.917%2c51.5C1487.083%2c51.5%2c1495.417%2c51.5%2c1503.75%2c51.5C1512.083%2c51.5%2c1520.417%2c51.5%2c1524.583%2c51.5L1528.75%2c51.5&#x27; id=&#x27;L-S2-S3-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-S2 LE-S3&#x27; style=&#x27;fill:none%3b&#x27;/%3e%3c/g%3e%3cg class=&#x27;edgeLabels&#x27;%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;nodes&#x27;%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-S3-7&#x27; data-node=&#x27;true&#x27; data-id=&#x27;S3&#x27; transform=&#x27;translate(1584.265625%2c 51.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-55.515625&#x27; y=&#x27;-16.5&#x27; width=&#x27;111.03125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-48.015625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;96.03125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%5b3%5d struct sem%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-S2-6&#x27; data-node=&#x27;true&#x27; data-id=&#x27;S2&#x27; transform=&#x27;translate(1423.234375%2c 51.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-55.515625&#x27; y=&#x27;-16.5&#x27; width=&#x27;111.03125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-48.015625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;96.03125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%5b2%5d struct sem%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-S1-5&#x27; data-node=&#x27;true&#x27; data-id=&#x27;S1&#x27; transform=&#x27;translate(1262.203125%2c 51.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-55.515625&#x27; y=&#x27;-16.5&#x27; width=&#x27;111.03125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-48.015625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;96.03125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%5b1%5d struct sem%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-S0-3&#x27; data-node=&#x27;true&#x27; data-id=&#x27;S0&#x27; transform=&#x27;translate(969.140625%2c 51.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-187.546875&#x27; y=&#x27;-16.5&#x27; width=&#x27;375.09375&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-180.046875%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;360.09375&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%5b0%5d struct sem (semval%2c sempid%2c semncnt%2c semzcnt)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-T-0&#x27; data-node=&#x27;true&#x27; data-id=&#x27;T&#x27; transform=&#x27;translate(136.5%2c 51.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-136.5&#x27; y=&#x27;-16.5&#x27; width=&#x27;273&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-129%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;258&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eTABLA DE SEM%c3%81FOROS (semid=0)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-DS-1&#x27; data-node=&#x27;true&#x27; data-id=&#x27;DS&#x27; transform=&#x27;translate(514.796875%2c 51.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-191.796875&#x27; y=&#x27;-16.5&#x27; width=&#x27;383.59375&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-184.296875%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;368.59375&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3esemid_ds (sem_perm%2c sem_base%2c sem_nsems=4...)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="1680.78125" /></picture>

#### Llamadas al sistema de semáforos

1. **Creación u obtención (`semget`)**:
   ```c
   semid = semget(key, count, flags);
   ```
   Crea u obtiene un conjunto de `count` semáforos asociado a `key` (o `IPC_PRIVATE`) con máscara `flags` (permisos + `IPC_CREAT` / `IPC_EXCL`). Devuelve `semid` o `-1`.

2. **Operaciones sobre semáforos (`semop`)**:
   ```c
   resultado = semop(semid, sops, nsops);
   ```
   Ejecuta atómicamente `nsops` operaciones descritas en el array `sops` de `struct sembuf`:
   ```c
   struct sembuf {
       unsigned short sem_num; /* Índice del semáforo (0 .. N-1) */
       short          sem_op;  /* Operación a realizar */
       short          sem_flg; /* IPC_NOWAIT, SEM_UNDO */
   };
   ```
   * `sem_op > 0`: suma `sem_op` a `semval` y despierta a procesos esperando incremento.
   * `sem_op == 0`: bloquea hasta que `semval == 0`.
   * `sem_op < 0`: bloquea hasta que `semval >= |sem_op|` y entonces resta `|sem_op|` (a diferencia de la operación `P()` clásica de Dijkstra, en UNIX `semval` no pasa a negativo mientras el proceso espera).
   * `sem_flg`: **`IPC_NOWAIT`** (devuelve error `-1` en vez de bloquear) y **`SEM_UNDO`** (el núcleo mantiene una lista por proceso y deshace las operaciones si el proceso termina prematuramente, evitando interbloqueos).

3. **Control (`semctl`)**:
   ```c
   resultado = semctl(semid, semnum, cmd, arg);
   ```
   Usa `union semun { int val; struct semid_ds *buf; ushort *array; } arg;`.

| Comando (`cmd`)        | Significado                                                                                                      |
| :--------------------- | :--------------------------------------------------------------------------------------------------------------- |
| `GETVAL` / `SETVAL`    | Lee o inicializa el valor de un semáforo (`val`).                                                                |
| `GETPID`               | Devuelve el PID del último proceso que actuó sobre el semáforo.                                                  |
| `GETNCNT` / `GETZCNT`  | Número de procesos esperando incremento (`semncnt`) o valor cero (`semzcnt`).                                    |
| `GETALL` / `SETALL`    | Lee o inicializa todos los semáforos del conjunto (`array`).                                                     |
| `IPC_STAT` / `IPC_SET` | Lee o modifica `semid_ds` (`buf`).                                                                               |
| `IPC_RMID`             | Borra inmediatamente el conjunto de semáforos y despierta a los procesos bloqueados devolviendo error (`EIDRM`). |

```c
/* Emulación de primitivas clásicas (Ejemplo 6.10) */
int wait_sem(int semid) {
    struct sembuf op[1] = {{0, -1, 0}};
    return semop(semid, op, 1);
}
int signal_sem(int semid) {
    struct sembuf op[1] = {{0, 1, 0}};
    return semop(semid, op, 1);
}
```

***

### 3.3 Colas de mensajes (`msgget`, `msgsnd`, `msgrcv`, `msgctl`)

:::note[Analogía: un buzón con sobres etiquetados por tipo]
A diferencia de una tubería (donde los bytes se mezclan como un chorro continuo), una cola de mensajes es un **buzón gestionado por el núcleo donde cada carta va en su propio sobre cerrado y con una etiqueta numérica (`msg_type`)**. Quien recoge el correo puede pedir «el primer sobre que haya», «el primero con etiqueta 5» o «el más urgente hasta etiqueta 3».
:::

Cada mensaje es discreto e indivisible y consta de un **tipo** (entero positivo) y un **cuerpo/texto** (bytes sin interpretar por UNIX).

El núcleo mantiene tres estructuras:

1. **Tabla de colas de mensajes** (`msqid`), cada entrada con `struct msqid_ds` (`msg_perm`, `msg_first`, `msg_last`, `msg_cbytes`, `msg_qbytes`, `msg_qnum`, `msg_lspid`, `msg_lrpid`, `msg_stime`, `msg_rtime`, `msg_ctime`).
2. **Lista enlazada de cabeceras** de mensajes (`struct msg`: `msg_sig`, `msg_type`, `msg_ts`, `msg_spot`).
3. **Área de datos del núcleo** donde reside el texto de cada mensaje.

<picture><source height="132" id="mermaid-dark-0" media="(prefers-color-scheme: dark)" srcset="data:image/svg+xml,%3csvg%20id=&#x27;mermaid-dark-0&#x27;%20width=&#x27;100%25&#x27;%20xmlns=&#x27;http://www.w3.org/2000/svg&#x27;%20style=&#x27;max-width:%201341.65625px%3b&#x27;%20viewBox=&#x27;-8%20-8%201341.65625%20132&#x27;%20role=&#x27;graphics-document%20document&#x27;%20aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-dark-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20.error-icon%7bfill:%23a44141%3b%7d%23mermaid-dark-0%20.error-text%7bfill:%23ddd%3bstroke:%23ddd%3b%7d%23mermaid-dark-0%20.edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-dark-0%20.edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-dark-0%20.edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-dark-0%20.edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-dark-0%20.edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-dark-0%20.marker%7bfill:lightgrey%3bstroke:lightgrey%3b%7d%23mermaid-dark-0%20.marker.cross%7bstroke:lightgrey%3b%7d%23mermaid-dark-0%20svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-dark-0%20.label%7bfont-family:arial%2csans-serif%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.cluster-label%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster-label%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20.label%20text%2c%23mermaid-dark-0%20span%2c%23mermaid-dark-0%20p%7bfill:%23ccc%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.node%20rect%2c%23mermaid-dark-0%20.node%20circle%2c%23mermaid-dark-0%20.node%20ellipse%2c%23mermaid-dark-0%20.node%20polygon%2c%23mermaid-dark-0%20.node%20path%7bfill:%231f2020%3bstroke:%2381B1DB%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.flowchart-label%20text%7btext-anchor:middle%3b%7d%23mermaid-dark-0%20.node%20.katex%20path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.node%20.label%7btext-align:center%3b%7d%23mermaid-dark-0%20.node.clickable%7bcursor:pointer%3b%7d%23mermaid-dark-0%20.arrowheadPath%7bfill:lightgrey%3b%7d%23mermaid-dark-0%20.edgePath%20.path%7bstroke:lightgrey%3bstroke-width:2.0px%3b%7d%23mermaid-dark-0%20.flowchart-link%7bstroke:lightgrey%3bfill:none%3b%7d%23mermaid-dark-0%20.edgeLabel%7bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3btext-align:center%3b%7d%23mermaid-dark-0%20.edgeLabel%20rect%7bopacity:0.5%3bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3bfill:hsl(0%2c%200%25%2c%2034.4117647059%25)%3b%7d%23mermaid-dark-0%20.labelBkg%7bbackground-color:rgba(87.75%2c%2087.75%2c%2087.75%2c%200.5)%3b%7d%23mermaid-dark-0%20.cluster%20rect%7bfill:hsl(180%2c%201.5873015873%25%2c%2028.3529411765%25)%3bstroke:rgba(255%2c%20255%2c%20255%2c%200.25)%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.cluster%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(20%2c%201.5873015873%25%2c%2012.3529411765%25)%3bborder:1px%20solid%20rgba(255%2c%20255%2c%20255%2c%200.25)%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-dark-0%20.flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20:root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;6&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%200%20L%2010%205%20L%200%2010%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;4.5&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%205%20L%2010%2010%20L%2010%200%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;11&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossEnd&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;12&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossStart&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cg%20class=&#x27;root&#x27;%3e%3cg%20class=&#x27;clusters&#x27;/%3e%3cg%20class=&#x27;edgePaths&#x27;%3e%3cpath%20d=&#x27;M340.016%2c58L344.182%2c58C348.349%2c58%2c356.682%2c58%2c364.132%2c58C371.582%2c58%2c378.149%2c58%2c381.432%2c58L384.716%2c58&#x27;%20id=&#x27;L-Q-H1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-Q%20LE-H1&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M627.293%2c41.5L646.135%2c37.333C664.977%2c33.167%2c702.66%2c24.833%2c737.537%2c20.667C772.413%2c16.5%2c804.482%2c16.5%2c820.517%2c16.5L836.552%2c16.5&#x27;%20id=&#x27;L-H1-H2-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-H1%20LE-H2&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M627.293%2c74.5L646.135%2c78.667C664.977%2c82.833%2c702.66%2c91.167%2c724.785%2c95.333C746.91%2c99.5%2c753.477%2c99.5%2c756.76%2c99.5L760.044%2c99.5&#x27;%20id=&#x27;L-H1-D1-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-dotted%20flowchart-link%20LS-H1%20LE-D1&#x27;%20style=&#x27;fill:none%3bstroke-width:2px%3bstroke-dasharray:3%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M943.992%2c16.5L960.91%2c16.5C977.828%2c16.5%2c1011.664%2c16.5%2c1031.865%2c16.5C1052.067%2c16.5%2c1058.633%2c16.5%2c1061.917%2c16.5L1065.2%2c16.5&#x27;%20id=&#x27;L-H2-D2-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-dotted%20flowchart-link%20LS-H2%20LE-D2&#x27;%20style=&#x27;fill:none%3bstroke-width:2px%3bstroke-dasharray:3%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg%20class=&#x27;edgeLabels&#x27;%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;nodes&#x27;%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-Q-0&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;Q&#x27;%20transform=&#x27;translate(170.0078125%2c%2058)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-170.0078125&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;340.015625&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-162.5078125%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;325.015625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eTabla%20de%20colas%20(msqid=0:%20msg_first%2c%20msg_last)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-H1-1&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;H1&#x27;%20transform=&#x27;translate(552.6796875%2c%2058)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-162.6640625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;325.328125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-155.1640625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;310.328125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3estruct%20msg%201%20(msg_type%2c%20msg_ts%2c%20msg_spot)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-H2-3&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;H2&#x27;%20transform=&#x27;translate(892.921875%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-51.0703125&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;102.140625&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-43.5703125%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;87.140625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3estruct%20msg%202%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-D1-5&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;D1&#x27;%20transform=&#x27;translate(892.921875%2c%2099.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-127.578125&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;255.15625&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-120.078125%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;240.15625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%c3%81rea%20de%20datos%20del%20n%c3%bacleo%20(texto%201)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-D2-7&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;D2&#x27;%20transform=&#x27;translate(1198.078125%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-127.578125&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;255.15625&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-120.078125%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;240.15625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3e%c3%81rea%20de%20datos%20del%20n%c3%bacleo%20(texto%202)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="1341.65625" /><img alt="" height="132" id="mermaid-0" src="data:image/svg+xml,%3csvg id=&#x27;mermaid-0&#x27; width=&#x27;100%25&#x27; xmlns=&#x27;http://www.w3.org/2000/svg&#x27; style=&#x27;max-width: 1341.65625px%3b&#x27; viewBox=&#x27;-8 -8 1341.65625 132&#x27; role=&#x27;graphics-document document&#x27; aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23333%3b%7d%23mermaid-0 .error-icon%7bfill:%23552222%3b%7d%23mermaid-0 .error-text%7bfill:%23552222%3bstroke:%23552222%3b%7d%23mermaid-0 .edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-0 .edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-0 .edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-0 .edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-0 .edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-0 .marker%7bfill:%23333333%3bstroke:%23333333%3b%7d%23mermaid-0 .marker.cross%7bstroke:%23333333%3b%7d%23mermaid-0 svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-0 .label%7bfont-family:arial%2csans-serif%3bcolor:%23333%3b%7d%23mermaid-0 .cluster-label text%7bfill:%23333%3b%7d%23mermaid-0 .cluster-label span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 .label text%2c%23mermaid-0 span%2c%23mermaid-0 p%7bfill:%23333%3bcolor:%23333%3b%7d%23mermaid-0 .node rect%2c%23mermaid-0 .node circle%2c%23mermaid-0 .node ellipse%2c%23mermaid-0 .node polygon%2c%23mermaid-0 .node path%7bfill:%23ECECFF%3bstroke:%239370DB%3bstroke-width:1px%3b%7d%23mermaid-0 .flowchart-label text%7btext-anchor:middle%3b%7d%23mermaid-0 .node .katex path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-0 .node .label%7btext-align:center%3b%7d%23mermaid-0 .node.clickable%7bcursor:pointer%3b%7d%23mermaid-0 .arrowheadPath%7bfill:%23333333%3b%7d%23mermaid-0 .edgePath .path%7bstroke:%23333333%3bstroke-width:2.0px%3b%7d%23mermaid-0 .flowchart-link%7bstroke:%23333333%3bfill:none%3b%7d%23mermaid-0 .edgeLabel%7bbackground-color:%23e8e8e8%3btext-align:center%3b%7d%23mermaid-0 .edgeLabel rect%7bopacity:0.5%3bbackground-color:%23e8e8e8%3bfill:%23e8e8e8%3b%7d%23mermaid-0 .labelBkg%7bbackground-color:rgba(232%2c 232%2c 232%2c 0.5)%3b%7d%23mermaid-0 .cluster rect%7bfill:%23ffffde%3bstroke:%23aaaa33%3bstroke-width:1px%3b%7d%23mermaid-0 .cluster text%7bfill:%23333%3b%7d%23mermaid-0 .cluster span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(80%2c 100%25%2c 96.2745098039%25)%3bborder:1px solid %23aaaa33%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-0 .flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23333%3b%7d%23mermaid-0 :root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;6&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 0 L 10 5 L 0 10 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;4.5&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 5 L 10 10 L 10 0 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;11&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;-1&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossEnd&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;12&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossStart&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;-1&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cg class=&#x27;root&#x27;%3e%3cg class=&#x27;clusters&#x27;/%3e%3cg class=&#x27;edgePaths&#x27;%3e%3cpath d=&#x27;M340.016%2c58L344.182%2c58C348.349%2c58%2c356.682%2c58%2c364.132%2c58C371.582%2c58%2c378.149%2c58%2c381.432%2c58L384.716%2c58&#x27; id=&#x27;L-Q-H1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-Q LE-H1&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M627.293%2c41.5L646.135%2c37.333C664.977%2c33.167%2c702.66%2c24.833%2c737.537%2c20.667C772.413%2c16.5%2c804.482%2c16.5%2c820.517%2c16.5L836.552%2c16.5&#x27; id=&#x27;L-H1-H2-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-H1 LE-H2&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M627.293%2c74.5L646.135%2c78.667C664.977%2c82.833%2c702.66%2c91.167%2c724.785%2c95.333C746.91%2c99.5%2c753.477%2c99.5%2c756.76%2c99.5L760.044%2c99.5&#x27; id=&#x27;L-H1-D1-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-dotted flowchart-link LS-H1 LE-D1&#x27; style=&#x27;fill:none%3bstroke-width:2px%3bstroke-dasharray:3%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M943.992%2c16.5L960.91%2c16.5C977.828%2c16.5%2c1011.664%2c16.5%2c1031.865%2c16.5C1052.067%2c16.5%2c1058.633%2c16.5%2c1061.917%2c16.5L1065.2%2c16.5&#x27; id=&#x27;L-H2-D2-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-dotted flowchart-link LS-H2 LE-D2&#x27; style=&#x27;fill:none%3bstroke-width:2px%3bstroke-dasharray:3%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg class=&#x27;edgeLabels&#x27;%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;nodes&#x27;%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-Q-0&#x27; data-node=&#x27;true&#x27; data-id=&#x27;Q&#x27; transform=&#x27;translate(170.0078125%2c 58)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-170.0078125&#x27; y=&#x27;-16.5&#x27; width=&#x27;340.015625&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-162.5078125%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;325.015625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eTabla de colas (msqid=0: msg_first%2c msg_last)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-H1-1&#x27; data-node=&#x27;true&#x27; data-id=&#x27;H1&#x27; transform=&#x27;translate(552.6796875%2c 58)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-162.6640625&#x27; y=&#x27;-16.5&#x27; width=&#x27;325.328125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-155.1640625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;310.328125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3estruct msg 1 (msg_type%2c msg_ts%2c msg_spot)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-H2-3&#x27; data-node=&#x27;true&#x27; data-id=&#x27;H2&#x27; transform=&#x27;translate(892.921875%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-51.0703125&#x27; y=&#x27;-16.5&#x27; width=&#x27;102.140625&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-43.5703125%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;87.140625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3estruct msg 2%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-D1-5&#x27; data-node=&#x27;true&#x27; data-id=&#x27;D1&#x27; transform=&#x27;translate(892.921875%2c 99.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-127.578125&#x27; y=&#x27;-16.5&#x27; width=&#x27;255.15625&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-120.078125%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;240.15625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%c3%81rea de datos del n%c3%bacleo (texto 1)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-D2-7&#x27; data-node=&#x27;true&#x27; data-id=&#x27;D2&#x27; transform=&#x27;translate(1198.078125%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-127.578125&#x27; y=&#x27;-16.5&#x27; width=&#x27;255.15625&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-120.078125%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;240.15625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3e%c3%81rea de datos del n%c3%bacleo (texto 2)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="1341.65625" /></picture>

#### Llamadas al sistema de colas de mensajes

1. **`msqid = msgget(key, flags);`**: crea u obtiene una cola. Devuelve `msqid` o `-1`.
2. **`resultado = msgsnd(msqid, &buffer, msgsz, msgflags);`**: envía un mensaje (`msgsz` es el tamaño del texto **excluyendo** `long msg_type`). Devuelve `0` o `-1`. Bloqueante por defecto (dormido interrumpible si llena); con **`IPC_NOWAIT`** devuelve `-1` y `errno = EAGAIN`.
   * **Secuencia cronológica real del núcleo en `msgsnd`**:
     1. Comprueba permiso de escritura para la cola `msqid`.
     2. Comprueba límites de longitud del sistema y que el tipo de mensaje (`msg_type`) sea entero positivo.
     3. Comprueba si añadir este mensaje excede el límite de bytes de la cola (`msg_qbytes`): si lo excede, **duerme** al emisor hasta que se libere espacio (o devuelve `-1` inmediatamente si está activo **`IPC_NOWAIT`**).
     4. Reserva espacio en el área de datos del núcleo y copia el texto desde el espacio de usuario.
     5. Asigna una cabecera `struct msg`, la enlaza al final de la cola, guarda tipo, tamaño y puntero al texto, y actualiza las estadísticas de `msqid_ds`.
     6. Despierta a los procesos lectores que estaban dormidos esperando mensajes en la cola.
3. **`resultado = msgrcv(msqid, &buffer, msgsz, msgtipo, msgflags);`**: extrae un mensaje y devuelve el número de bytes recibidos (sin el tipo) o `-1`.
   * **`msgtipo == 0`**: extrae el primer mensaje (más antiguo).
   * **`msgtipo > 0`**: extrae el primer mensaje de tipo igual a `msgtipo`.
   * **`msgtipo < 0`**: extrae el primer mensaje cuyo tipo sea $\le \lvert\text{msgtipo}\rvert$ y sea el **menor** existente en la cola (p. ej., con tipos `{3, 1, 2}` y `msgtipo = -2`, devuelve el de tipo `1`).
   * Indicadores: **`IPC_NOWAIT`** (`-1` y `errno = ENOMSG` si no hay mensaje) y **`MSG_NOERROR`** (trunca el mensaje a `msgsz` bytes en vez de dar error si es mayor).
4. **`resultado = msgctl(msqid, cmd, &buffer);`**: soporta `IPC_RMID`, `IPC_STAT` e `IPC_SET` (el usuario puede modificar `msg_perm.uid`, `gid`, `mode`; el superusuario también el límite de bytes `msg_qbytes`).

:::note
**Ventajas y limitaciones de colas de mensajes:** transmiten mensajes discretos y permiten prioridades/selección por tipo, pero sufren **doble copia en memoria** (usuario → núcleo → usuario) siendo lentas para grandes volúmenes, no restringen el receptor concreto ni permiten difusión (*broadcast*). En UNIX modernos suelen preferirse los *streams*.
:::

***

### 3.4 Memoria compartida (`shmget`, `shmat`, `shmdt`, `shmctl`)

:::note[Analogía: una pizarra compartida en la oficina]
En vez de pasarse notas a través de un cartero (el núcleo), los procesos acuerdan mirar exactamente **la misma pizarra física**. Uno escribe con tiza y el otro lo ve al instante sin copiar nada; eso sí, si dos escriben a la vez en el mismo sitio sin turnarse (sin semáforos), se pisarán los datos.
:::

Es el mecanismo IPC **más rápido**: los procesos comparten directamente páginas físicas mapeadas en sus espacios de direcciones virtuales, evitando copias al núcleo en cada lectura o escritura.

Cada entrada (`shmid`) en la tabla de memoria compartida almacena `struct shmid_ds`:

* `shm_perm` (`ipc_perm`), `shm_segsz` (tamaño), `shm_lpid` (último PID), `shm_cpid` (creador), `shm_nattch` (procesos enlazados), `shm_atime`, `shm_dtime`, `shm_ctime` y `shm_pages` (puntero a la tabla de regiones).

#### Llamadas al sistema de memoria compartida

1. **`shmid = shmget(key, size, flags);`**: busca o crea (con `IPC_CREAT`) un segmento de `size` bytes. Si crea uno nuevo: verifica límites de tamaño, asigna región con `allocreg()`, guarda permisos/tamaño/puntero en `shmid_ds`, activa el bit de memoria compartida y el bit de persistencia (los datos sobreviven aunque ningún proceso tenga el segmento enlazado).
2. **`resultado = shmat(shmid, shmdir, shmflags);`**: enlaza la región al espacio de direcciones virtuales del proceso (añade entrada en su tabla de regiones por proceso). Devuelve la dirección virtual asignada (`void *`) o `(void *)-1` en error.
   * Si `shmdir == 0`: el sistema elige la dirección (opción recomendada y portable).
   * Si `shmdir != 0`: usa `shmdir` (redondeada por **`SHMLBA`** si se pasa **`SHM_RND`** en `shmflags`).
   * Indicador **`SHM_RDONLY`**: solo lectura (por defecto lectura y escritura).
   * Una vez ligada, se accede con **punteros normales de C**, sin llamadas al sistema.
3. **`resultado = shmdt(shmdir);`**: desliga el segmento del espacio de direcciones del proceso. Devuelve `0` o `-1`.
4. **`resultado = shmctl(shmid, cmd, &buffer);`**: soporta `IPC_STAT`, `IPC_SET`, `IPC_RMID` (borra cuando todos se desligan), **`SHM_LOCK`** (fija en RAM evitando intercambio; solo superusuario) y **`SHM_UNLOCK`** *(en la Tabla 6-2 del libro figura como errata `SHM_UNLOK`)* (desbloquea el segmento permitiendo intercambio; solo superusuario).

***

## 4. Mecanismos de sincronización tradicionales en el núcleo

Usados exclusivamente por el núcleo en sistemas **monoprocesador** (donde solo una CPU ejecuta código del núcleo en cada instante):

1. **Núcleo no expropiable**: un proceso ejecutándose en modo núcleo continúa aunque expire su cuanto hasta que vuelve a modo usuario o entra en estado dormido. Así protege las estructuras del núcleo entre llamadas al sistema.
2. **Bloqueo (enmascaramiento) de interrupciones**: un proceso en modo núcleo sí puede ser interrumpido por hardware. Cuando código del núcleo y un manipulador de interrupciones comparten estructuras (p. ej., cola de buffers de disco), el núcleo **eleva el `npi`** antes de la sección crítica y lo restaura al salir.
3. **Indicadores `bloqueado` y `deseado`**: permiten mantener exclusión mutua sobre un recurso aunque el proceso entre en estado **dormido** (p. ej., esperando E/S de disco sobre un buffer).
   * Al solicitar el recurso: si `bloqueado` está libre, se activa y se usa. Si está activo, el segundo proceso activa **`deseado`** y duerme.
   * Al liberar el recurso: se desactiva `bloqueado`; si `deseado` está activo, despierta a los procesos dormidos, que vuelven a comprobar `bloqueado`.

:::note
**Limitación en multiprocesadores:** el modelo tradicional asume que solo un proceso ejecuta código del núcleo a la vez. En sistemas **multiprocesador**, varias CPUs pueden ejecutar código del núcleo simultáneamente, por lo que estas técnicas son insuficientes y se necesitan mecanismos modernos.
:::

***

## 5. Seguimiento de procesos (`ptrace`)

Mecanismo universal orientado a **depuradores** para que un proceso padre controle la ejecución de un hijo:

```c
ptrace(cmd, id, addr, data);
```

donde `id` es el PID del hijo y `addr` una dirección en su espacio de direcciones. Según `cmd`, el padre puede:

* Leer o escribir una palabra en el espacio de direcciones, área U o registros generales del hijo.
* Interceptar señales (el núcleo suspende al hijo y notifica al padre, que espera con `wait`).
* Configurar puntos de chequeo (*breakpoints*).
* Reanudar ejecución normal o **paso a paso** (una sola instrucción).
* Terminar al proceso hijo.

**Limitaciones de `ptrace`:**

1. Solo controla a su hijo directo (no a nietos o descendientes creados por el hijo).
2. Extremadamente **ineficiente**: requiere varios cambios de contexto para transferir una sola palabra.
3. No puede seguir a un proceso ya en ejecución (el hijo debe invocar primero `ptrace` para dejarse depurar).

*(SVR4 y Solaris proporcionan servicios de depuración más eficientes).*

***

## 6. Mecanismos de sincronización modernos (multiprocesador y monoprocesador)

### 6.1 Semáforos del núcleo

Garantizan operaciones atómicas incluso en multiprocesador. Tres patrones de uso:

* **Exclusión mutua**: inicializar a `1` (`wait_sem` → sección crítica → `signal_sem`).
* **Espera de evento**: inicializar a `0`.
* **Gestión de recurso con $N$ instancias**: inicializar a $N$ (si el contador fuese negativo, su valor absoluto indica peticiones pendientes).

**Inconvenientes:**

1. Requieren primitivas atómicas de bajo nivel para proteger la propia variable semáforo.
2. Son **lentos** para recursos retenidos brevemente (implican cambios de contexto y colas del planificador/dormidos).
3. Ocultan si el proceso llegó a dormir (ejemplo **`getblk()`** en la caché de buffers: al despertar tras dormir en `wait_sem`, el buffer podría haber cambiado y contener otro bloque distinto).

### 6.2 Cerrojos con bucle de espera (*Spin locks*)

Si un semáforo es dormir esperando a que te llamen, un *spin lock* es **quedarse en la puerta preguntando sin parar «¿ya?, ¿ya?, ¿ya?»**. Compensa únicamente cuando sabes que el ocupante va a tardar microsegundos en salir.

Es una primitiva de bajo nivel con **espera ocupada**: una variable escalar (`0` = libre, `1` = cerrado) manipulada mediante una instrucción atómica hardware **`test_and_set`**:

```c
void spin_lock(spinlock_t *s) {
    while (test_and_set(s) != 0)
        ; /* Espera ocupada */
}

void spin_unlock(spinlock_t *s) {
    *s = 0;
}
```

* **Ventajas**: muy económicos (1 instrucción al cerrar y 1 al abrir sin disputa); ideales para operaciones muy cortas (p. ej., eliminar de una lista doblemente enlazada) y para implementar la atomicidad de los semáforos.
* **Reglas estrictas**: deben mantenerse cerrados periodos brevísimos, conviene bloquear interrupciones antes de cerrarlos y **un proceso nunca debe ceder la CPU mientras retiene un cerrojo** (vital para evitar bucles infinitos en sistemas monoprocesador).

### 6.3 Variables de condición

Mecanismo asociado a un **predicado lógico** sobre un dato compartido, útil para **esperar un evento** (p. ej., un servidor esperando peticiones en una cola no vacía).

Para evitar perder notificaciones entre la comprobación del predicado y el bloqueo del proceso, la función `wait(lock)` recibe un cerrojo y **atómicamente bloquea al proceso y abre el cerrojo**. Cuando ocurre el evento y el proceso despierta, `wait()` **vuelve a cerrar el cerrojo antes de retornar**.

```c
/* Mini-patrón estándar con variable de condición */
spin_lock(&lock);
while (!condicion_cumplida()) {
    wait(&lock); /* Libera lock y duerme atómicamente; al despertar, lo readquiere */
}
/* Aquí tienes exclusión mutua y la condición es verdadera */
procesar_evento();
spin_unlock(&lock);
```

*(Nota: se usa siempre `while` y no `if` porque entre el despertar y la readquisición del cerrojo otro proceso podría haber consumido el recurso y vuelto falsa la condición).*

***

## 7. Resumen comparativo de mecanismos IPC

| Mecanismo                | Ámbito                             | Formato / Velocidad                             | Persistencia / Notas clave                              |
| :----------------------- | :--------------------------------- | :---------------------------------------------- | :------------------------------------------------------ |
| **Señales**              | Cualquier proceso (con permisos)   | Solo notificación (32 tipos; `SIGUSR1/2`)       | Costosas, ancho de banda mínimo                         |
| **Tuberías (`pipe`)**    | Proceso y descendientes            | Flujo de bytes sin estructura (`PIPE_BUF`=5120) | Se borran al leer; desaparecen al cerrar                |
| **FIFO (`mknod`)**       | Procesos sin relación familiar     | Flujo de bytes sin estructura                   | Persistentes en disco hasta `unlink`                    |
| **Semáforos SysV**       | Procesos con `key_t`/descendientes | Array de enteros (`semop`, `SEM_UNDO`)          | Sincronización; persisten hasta `IPC_RMID`              |
| **Colas mensajes SysV**  | Procesos con `key_t`/descendientes | Mensajes tipificados (2 copias en RAM)          | Selección por `msgtipo`; persisten hasta `IPC_RMID`     |
| **Mem. compartida SysV** | Procesos con `key_t`/descendientes | Acceso directo por punteros (el más rápido)     | Sin sincronización implícita; persiste hasta `IPC_RMID` |
| **`ptrace`**             | Padre depurador → hijo             | Palabra a palabra (lento)                       | Solo hijo directo; requiere llamada previa del hijo     |

***

## 8. Autoevaluación del Tema 6 y respuestas oficiales (Apéndice A)

:::note
En el libro original existe un desfase de numeración a partir de la pregunta **6G**: el enunciado del Tema 6 tiene 13 preguntas (**6A–6M**), mientras que el Apéndice A incluye una pregunta adicional (`6G: ¿Cómo se implementa un mensaje?`) y desplaza las siguientes (**6H–6N**). Aquí se recogen **todas** con su correspondencia exacta.
:::

### 6A) Describe las principales limitaciones que presentan las señales.

:::note[Respuesta oficial]
Como mecanismo IPC, las señales poseen varias limitaciones:

* Las señales resultan costosas en relación con las tareas que suponen para el sistema. El proceso que envía la señal debe realizar una llamada al sistema; el núcleo debe interrumpir al proceso receptor y manipular la pila de usuario de dicho proceso, para invocar al manipulador de la señal y posteriormente poder retomar la ejecución del proceso interrumpido.
* Tienen un ancho de banda limitado, ya que solamente existen 32 tipos de señales distintas.
* Una señal puede transportar una cantidad limitada de información.

:::

### 6B) Describe las principales limitaciones que presentan las tuberías.

:::note[Respuesta oficial]
Como mecanismo IPC, las tuberías proporcionan una forma eficiente de transferir datos de un proceso a otro. Sin embargo poseen algunas limitaciones importantes:

* Una tubería no puede ser utilizada para transmitir datos a múltiples procesos receptores de forma simultánea, ya que al leer los datos de la tubería estos son borrados.
* Si existen varios procesos que desean leer en un extremo de la tubería, un proceso que escriba en el otro extremo no puede dirigir los datos a un proceso en concreto. Asimismo, si existen varios procesos que desean escribir en la tubería, no existe forma de determinar cuál de ellos envía los datos.
* Si un proceso envía varios mensajes de diferente longitud en una sola operación de escritura en la tubería, el proceso que lee el otro extremo de la tubería no puede determinar cuántos mensajes han sido enviados, o dónde termina un mensaje y dónde empieza el otro, ya que los datos en la tubería son tratados como un flujo de bytes no estructurados.

:::

### 6C) Explica las principales ventajas y desventajas que presentan los ficheros FIFO frente a las tuberías sin nombre.

:::note[Respuesta oficial]
Los ficheros FIFO poseen las siguientes ventajas sobre las tuberías sin nombre:

* Tienen un nombre en el sistema de archivos.
* Pueden ser accedidos por procesos sin ninguna relación familiar.
* Son persistentes, es decir, continúan existiendo hasta que un proceso los desenlaza explícitamente usando la llamada al sistema `unlink`. Por tanto son útiles para mantener datos que deban sobrevivir a los usuarios activos.

Asimismo, poseen las siguientes desventajas:

* Deben ser borrados de forma explícita cuando no son usados.
* Son menos seguros que las tuberías, puesto que cualquier proceso con los privilegios adecuados puede acceder a ellos.
* Son difíciles de configurar y consumen más recursos.

:::

### 6D) Describe cómo es el tratamiento de la operación de lectura en las tuberías.

:::note[Respuesta oficial]
El tratamiento de la operación distingue dos casos:

* Si el tamaño requerido es mayor que la cantidad de datos existentes actualmente en la tubería, el núcleo lee los datos que están disponibles y retorna el número de bytes leídos al proceso solicitante.
* Si no existe disponible ningún dato, el proceso receptor se bloqueará hasta que otro proceso escriba en la tubería. La especificación de la opción `O_NDELAY` *(en el texto figura en `mknod`, aunque en POSIX/SVR4 `O_NDELAY`/`O_NONBLOCK` se pasa realmente al abrir el FIFO con `open()`)* pone a la tubería en modo no bloqueante, es decir, las lecturas y escrituras se completarán sin bloquear, transfiriendo tantos datos como sea posible.

:::

### 6E) Explica brevemente qué es una llave numérica.

:::note[Respuesta oficial]
Cada entrada de una tabla de un determinado tipo de mecanismo IPC tiene una llave numérica, que permite controlar el acceso a dicha instancia del mecanismo IPC. La llamada al sistema `ftok` permite a un usuario crear una llave. Su sintaxis es la siguiente:
`resultado=ftok(ruta,letra);`
Esta llamada tiene dos parámetros de entrada, `ruta` que es la ruta de acceso de un fichero que ya debe estar creado y `letra` que es un carácter. Si la llamada se ejecuta con éxito en `resultado`, que es una variable del tipo predefinido `key_t`, se almacenará una llave. En caso de error en `resultado` se almacenará el valor `-1`.
En general `ftok` produce una llave de 32 bits combinando el parámetro `letra` con el número del nodo-i del fichero del parámetro `ruta` y con el número de dispositivo del sistema de archivos al que pertenece este fichero.

*(Nota técnica: aunque el texto oficial del libro denomina a `ftok()` «llamada al sistema», en realidad es una **función de la biblioteca estándar C** definida en `<sys/ipc.h>`).*

:::

### 6F) Explica la llamada al sistema `semget` en los semáforos.

:::note[Respuesta oficial]
La llamada al sistema `semget` crea u obtiene un array o conjunto de semáforos. Su sintaxis es:
`semid=semget(key,count,flags);`
donde `key` es una llave numérica del tipo predefinido `key_t` o bien la constante `IPC_PRIVATE`, `count` es el número entero de semáforos del conjunto o array asociados a `key` y `flags` es una máscara de indicadores (máscara de bits). Estos indicadores permiten especificar, de forma similar a como se hace para los ficheros, los permisos de acceso al conjunto de semáforos. Asimismo en `flags` también se pueden introducir los indicadores `IPC_CREAT` e `IPC_EXCL`.
Si la llamada al sistema `semget` se ejecuta con éxito entonces en `semid` se almacenará el identificador entero de un array o conjunto de `count` semáforos asociados a la llave `key`. Si no existe un conjunto de semáforos asociado a la llave la orden fallará y en `semid` se almacenará el valor `-1` a menos que se haya realizado con el indicador `IPC_CREAT` de `flags` activo, lo que fuerza a crear un nuevo conjunto de semáforos. También se crea un nuevo conjunto de semáforos si el parámetro `key` se configura al valor `IPC_PRIVATE`.
:::

### *(Adicional en Apéndice A — 6G)* ¿Cómo se implementa un mensaje?

:::note[Respuesta oficial]
*(Apéndice A, 6G)* De forma general un mensaje se implementa mediante una estructura que consta de dos campos: el tipo del mensaje y el texto o cuerpo del mensaje. El tipo del mensaje es un entero positivo que permite identificar al mensaje de acuerdo con una tipificación previamente establecida por el programador. Por su parte, el texto del mensaje es un array de caracteres que contiene el mensaje propiamente dicho.
:::

### 6G) ¿Qué estructuras de datos mantiene el núcleo para implementar las colas de mensajes?

:::note[Respuesta oficial]
*(Apéndice A, 6H)* El núcleo mantiene básicamente tres tipos de estructuras de datos para implementar las colas de mensajes: la tabla de colas de mensajes, la lista enlazada de cabeceras de mensajes asociadas a una cola y un área de datos.
:::

### 6H) Enumera las acciones que realiza el núcleo en la llamada al sistema `msgsnd`.

:::note[Respuesta oficial]
*(Apéndice A, 6I)* Cuando se realiza la llamada al sistema `msgsnd` el núcleo realiza la siguiente secuencia de acciones:

* Comprueba que el proceso emisor tiene permiso de escritura para la cola `msqid`.
* Comprueba que la longitud del mensaje no excede los límites del sistema y que no contiene demasiados bytes.
* Comprueba que el tipo de mensaje es un entero positivo.
* Si todas las comprobaciones anteriores son superadas con éxito, asigna espacio para el mensaje en el área de datos del núcleo y copia los datos desde el espacio de direcciones del usuario al espacio de direcciones del núcleo.
* Asigna una cabecera de mensaje y la coloca al final de la lista enlazada de cabeceras de mensajes de la cola de mensajes `msqid`.
* Salva el tipo de mensaje y su tamaño en la cabecera del mensaje.
* Configura la cabecera del mensaje para que apunte al texto de mensaje en el área de datos del núcleo.
* Actualiza varios campos de tipo estadístico en la entrada de la tabla de colas asignada a la cola `msqid`.
* El núcleo despierta a los procesos que estaban dormidos esperando por la llegada de un mensaje en dicha cola.
* Si el número de bytes en la cola excede el límite de la cola, el proceso emisor dormirá hasta que otros mensajes sean eliminados de la cola.
* Si el proceso estableció en su llamada a `msgsnd` (indicador `IPC_NOWAIT` del campo `msgflags`) que no desea esperar, entonces la llamada devolverá el valor `-1`.

*(Nota sobre el orden: el Apéndice A lista los dos últimos puntos sobre el límite de bytes de la cola al final fuera de orden; cronológicamente, como se detalla en el apartado 3.3, esa comprobación y el posible bloqueo/error con `IPC_NOWAIT` ocurren **antes** de asignar memoria en el núcleo, copiar el mensaje, encolarlo y despertar a los lectores).*

:::

### 6I) ¿En qué consiste la llamada al sistema `msgrcv`?

:::note[Respuesta oficial]
*(Apéndice A, 6J)* La llamada al sistema `msgrcv` permite que un proceso pueda extraer un mensaje de una determinada cola de mensajes. Su sintaxis es:
`resultado=msgrcv(msqid,&buffer,msgsz,msgtipo,msgflags);`
donde `msqid` es un identificador de una cola de mensajes, `buffer` es la variable del espacio de direcciones del usuario donde se va a almacenar el mensaje, `msgsz` es la longitud del texto del mensaje en bytes, `msgtipo` indica el tipo del mensaje que se desea extraer y `msgflags` es una máscara de indicadores que permite especificar el comportamiento del proceso receptor en caso de que no pueda extraerse ningún mensaje del tipo especificado. Si la llamada al sistema tiene éxito en `resultado` se almacenará el número de bytes del mensaje recibido (este número no incluye los bytes asociados al tipo de mensaje). En caso de error en `resultado` se almacenará el valor `-1`.
:::

### 6J) Explica en qué consiste la llamada `shmat`.

:::note[Respuesta oficial]
*(Apéndice A, 6K)* Antes de que un proceso pueda usar la región de memoria compartida `shmid`, es necesario asignarle un espacio de direcciones virtuales de dicho proceso. Esto es lo que se conoce como unirse o enlazarse al segmento de memoria compartida.
La llamada `shmat` asigna un espacio de direcciones virtuales al segmento de memoria cuyo identificador `shmid` ha sido dado por `shmget`. Por lo tanto `shmat` enlaza una región de memoria compartida de la tabla de regiones con el espacio de direcciones de un proceso.
La llamada al sistema `shmat` tiene la siguiente sintaxis:
`resultado=shmat(shmid,shmdir,shmflags);`
:::

### 6K) Explica en qué consiste la no expropiabilidad del núcleo.

:::note[Respuesta oficial]
*(Apéndice A, 6L)* El núcleo no expropiable es un mecanismo de sincronización tradicional. En multiprogramación, la primera medida de seguridad que utiliza UNIX es asegurar la no expropiabilidad del núcleo. Es decir, cualquier proceso ejecutándose en modo núcleo continuará ejecutándose, incluso aunque su cuanto haya expirado, hasta que vuelva a modo usuario o entre en el estado dormido en espera de algún recurso que se encuentra ocupado. Esto permite al código del núcleo manipular las estructuras de datos sin necesidad de bloquearlas, sabiendo que ningún otro proceso podrá acceder a ellas hasta que el proceso actual haya terminado de utilizarlas y esté listo para ceder el núcleo en un estado consistente.
:::

### 6L) ¿Qué limitaciones presenta la llamada `ptrace`?

:::note[Respuesta oficial]
*(Apéndice A, 6M)* Aunque `ptrace` ha permitido el desarrollo de muchos depuradores, tiene varios inconvenientes y limitaciones:

* Un proceso solo puede controlar la ejecución de su hijo. Si este hijo crea otro proceso, el depurador no puede controlar la ejecución de este nuevo proceso o sus descendientes.
* `ptrace` es extremadamente ineficiente, requiere de varios cambios de contexto para transferir una sola palabra desde el hijo al padre. Estos cambios de contexto son necesarios porque el depurador no tiene acceso directo al espacio de direcciones del hijo.
* Un depurador no puede seguir a un proceso que ya se está ejecutando, puesto que el hijo primero necesita llamar a `ptrace` para informar al núcleo de que desea ser seguido.

Durante mucho tiempo, `ptrace` era la única herramienta para depurar programas. Los sistemas UNIX modernos tales como SVR4 o Solaris suministran servicios de depuración más eficientes.

:::

### 6M) Explica qué es un cerrojo con bucle de espera y cuáles son sus principales ventajas.

:::note[Respuesta oficial]
*(Apéndice A, 6N)* Un cerrojo con bucle de espera (*spin lock*) es una primitiva muy simple que permite el acceso en exclusiva a un recurso. Si un recurso está protegido por un cerrojo, un proceso intentando acceder a un recurso no disponible estará ejecutando un bucle, lo que se denomina espera ocupada, hasta que el recurso esté disponible. Un cerrojo suele ser una variable escalar que vale `0` si el recurso está disponible y que vale `1` si el recurso no está disponible. Poner a `1` el cerrojo significa "cerrar el cerrojo" y ponerlo a `0` significa "abrir el cerrojo". La variable es manipulada usando un bucle sobre una instrucción atómica del tipo comprobar-configurar.
La mayor ventaja de los cerrojos es que son muy económicos en cuanto a tiempo de ejecución. Cuando no hay disputa por un cerrojo, tanto la operación de cierre como la de apertura típicamente requieren únicamente una instrucción cada una. Resultan ideales para estructuras de datos de uso exclusivo que necesitan ser accedidas rápidamente, como por ejemplo la eliminación de un elemento en una lista doblemente enlazada o mientras se realiza una operación del tipo carga-modificación-almacenamiento de una variable. Por tanto, los cerrojos son utilizados para proteger aquellas estructuras de datos que no necesitaban de protección en un sistema monoprocesador. Los semáforos utilizan un cerrojo para garantizar la atomicidad de sus operaciones.
:::
