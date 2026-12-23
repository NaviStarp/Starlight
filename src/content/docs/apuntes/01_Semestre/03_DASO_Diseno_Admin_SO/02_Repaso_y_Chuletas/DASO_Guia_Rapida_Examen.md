---
title: Guía Rápida de Examen — DASO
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
  - examen
---

# ⚡ Guía Rápida de Examen — Diseño y Administración de Sistemas Operativos (DASO)

:::note[Reglas Oficiales (Guía 2026/27) y propósito]


* **Examen:** **Desarrollo** (4–6 preguntas teórico-prácticas, **NO es tipo test**), **120 min**, **solo calculadora no programable** (sin libro ni apuntes).
* **Calificación:** $0{,}8 \cdot \text{Examen} + 0{,}2 \cdot \text{Media\_PEDs}$ (2 PEDs prácticas voluntarias, guardadas para septiembre). **Sin PEDs hace falta `6,25`** (máx. final `8`).
* Esta guía sintetiza **fórmulas, estructuras de datos, algoritmos, llamadas al sistema, comandos y trampas clásicas** de los 9 temas del libro *Fundamentos del Sistema Operativo UNIX* (UNED). Úsala junto con las autoevaluaciones resueltas de cada tema.

:::

***

## 1. Arquitectura, Permisos y Administración (Temas 1 y 2)

### 1.1 Arquitectura vs. Estructura y Modos de Ejecución

* **Arquitectura lógica (4 niveles):** Hardware (1) → Núcleo (2) → Programas estándar / ejecutables de usuario (3) → Aplicaciones compuestas como `cc` (4).
* **Estructura del SO (3 niveles):** Usuario (`trap`) → Núcleo (subsistema de ficheros, subsistema de control de procesos, control del hardware) → Hardware.
* **Modos de ejecución:** Un proceso en modo usuario pasa a modo núcleo únicamente por **llamada al sistema** (`trap`, síncrona), **interrupción hardware** (asíncrona) o **excepción** (síncrona durante una instrucción, ej. fallo de página).
* **Trampa clásica:** Un proceso en modo núcleo **tampoco puede acceder** al espacio de direcciones de otro proceso. Además, las interrupciones y excepciones las atienden **rutinas del núcleo** (en contexto del proceso activo o del sistema), **no** procesos del núcleo.

### 1.2 Máscara de Modo de 16 bits (`M3M2M1M0`) y `umask`

|         Bits        | Campo / Constante                                                          | Quién lo modifica           |
| :-----------------: | :------------------------------------------------------------------------- | :-------------------------- |
|      **15–12**      | Tipo de fichero (`S_IFREG`, `S_IFDIR`, `S_IFIFO`, `S_IFCHR`, `S_IFBLK`...) | **Solo el núcleo** al crear |
|        **11**       | `S_ISUID` (`04000`, `u+s`)                                                 | Propietario o `root`        |
|        **10**       | `S_ISGID` (`02000`, `g+s`)                                                 | Propietario o `root`        |
|        **9**        | `S_ISVTX` *sticky bit* (`01000`, `+t`)                                     | Propietario o `root`        |
| **8–6 / 5–3 / 2–0** | Permisos `rwx` propietario (`M2`), grupo (`M1`), otros (`M0`)              | Propietario o `root`        |

* **Fórmula de creación:**

  $$
  \text{modo\_efectivo} = (\sim\text{umask}) \ \& \ \text{modo\_solicitado}
  $$

* **Letras en `ls -l`:**
  * `s` si `x` está activo; `S` si `x` **no** está activo.
  * `t` si `x` está activo para otros; `T` si `x` **no** está activo.

* **Permisos en directorios:** `r` = listar nombres; `w` = crear/borrar/renombrar entradas *(requiere también `x`)*; `x` = atravesar/`cd`/buscar entradas. Con *sticky bit* en un directorio, aunque otros tengan `wx`, solo el propietario del archivo, el propietario del directorio o `root` pueden borrar/renombrar sus ficheros.

### 1.3 Descriptores, Ficheros Abiertos y Nodos-i

<picture><source height="269" id="mermaid-dark-0" media="(prefers-color-scheme: dark)" srcset="data:image/svg+xml,%3csvg%20id=&#x27;mermaid-dark-0&#x27;%20width=&#x27;100%25&#x27;%20xmlns=&#x27;http://www.w3.org/2000/svg&#x27;%20style=&#x27;max-width:%20391.203125px%3b&#x27;%20viewBox=&#x27;-8%20-8%20391.203125%20269&#x27;%20role=&#x27;graphics-document%20document&#x27;%20aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-dark-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20.error-icon%7bfill:%23a44141%3b%7d%23mermaid-dark-0%20.error-text%7bfill:%23ddd%3bstroke:%23ddd%3b%7d%23mermaid-dark-0%20.edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-dark-0%20.edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-dark-0%20.edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-dark-0%20.edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-dark-0%20.edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-dark-0%20.marker%7bfill:lightgrey%3bstroke:lightgrey%3b%7d%23mermaid-dark-0%20.marker.cross%7bstroke:lightgrey%3b%7d%23mermaid-dark-0%20svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-dark-0%20.label%7bfont-family:arial%2csans-serif%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.cluster-label%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster-label%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20.label%20text%2c%23mermaid-dark-0%20span%2c%23mermaid-dark-0%20p%7bfill:%23ccc%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.node%20rect%2c%23mermaid-dark-0%20.node%20circle%2c%23mermaid-dark-0%20.node%20ellipse%2c%23mermaid-dark-0%20.node%20polygon%2c%23mermaid-dark-0%20.node%20path%7bfill:%231f2020%3bstroke:%2381B1DB%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.flowchart-label%20text%7btext-anchor:middle%3b%7d%23mermaid-dark-0%20.node%20.katex%20path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.node%20.label%7btext-align:center%3b%7d%23mermaid-dark-0%20.node.clickable%7bcursor:pointer%3b%7d%23mermaid-dark-0%20.arrowheadPath%7bfill:lightgrey%3b%7d%23mermaid-dark-0%20.edgePath%20.path%7bstroke:lightgrey%3bstroke-width:2.0px%3b%7d%23mermaid-dark-0%20.flowchart-link%7bstroke:lightgrey%3bfill:none%3b%7d%23mermaid-dark-0%20.edgeLabel%7bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3btext-align:center%3b%7d%23mermaid-dark-0%20.edgeLabel%20rect%7bopacity:0.5%3bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3bfill:hsl(0%2c%200%25%2c%2034.4117647059%25)%3b%7d%23mermaid-dark-0%20.labelBkg%7bbackground-color:rgba(87.75%2c%2087.75%2c%2087.75%2c%200.5)%3b%7d%23mermaid-dark-0%20.cluster%20rect%7bfill:hsl(180%2c%201.5873015873%25%2c%2028.3529411765%25)%3bstroke:rgba(255%2c%20255%2c%20255%2c%200.25)%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.cluster%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(20%2c%201.5873015873%25%2c%2012.3529411765%25)%3bborder:1px%20solid%20rgba(255%2c%20255%2c%20255%2c%200.25)%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-dark-0%20.flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20:root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;6&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%200%20L%2010%205%20L%200%2010%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;4.5&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%205%20L%2010%2010%20L%2010%200%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;11&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossEnd&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;12&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossStart&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cg%20class=&#x27;root&#x27;%3e%3cg%20class=&#x27;clusters&#x27;/%3e%3cg%20class=&#x27;edgePaths&#x27;%3e%3cpath%20d=&#x27;M187.602%2c51L187.602%2c55.167C187.602%2c59.333%2c187.602%2c67.667%2c187.602%2c75.117C187.602%2c82.567%2c187.602%2c89.133%2c187.602%2c92.417L187.602%2c95.7&#x27;%20id=&#x27;L-A-B-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-A%20LE-B&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M187.602%2c152L187.602%2c156.167C187.602%2c160.333%2c187.602%2c168.667%2c187.602%2c176.117C187.602%2c183.567%2c187.602%2c190.133%2c187.602%2c193.417L187.602%2c196.7&#x27;%20id=&#x27;L-B-C-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-B%20LE-C&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg%20class=&#x27;edgeLabels&#x27;%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;nodes&#x27;%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-A-0&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;A&#x27;%20transform=&#x27;translate(187.6015625%2c%2025.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-173.59375&#x27;%20y=&#x27;-25.5&#x27;%20width=&#x27;347.1875&#x27;%20height=&#x27;51&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-166.09375%2c%20-18)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;332.1875&#x27;%20height=&#x27;36&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eTabla%20de%20descriptores%3cbr%20/%3e(local%20por%20proceso:%200=stdin%2c%201=stdout%2c%202=stderr)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-B-1&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;B&#x27;%20transform=&#x27;translate(187.6015625%2c%20126.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-187.6015625&#x27;%20y=&#x27;-25.5&#x27;%20width=&#x27;375.203125&#x27;%20height=&#x27;51&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-180.1015625%2c%20-18)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;360.203125&#x27;%20height=&#x27;36&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eTabla%20de%20ficheros%20abiertos%3cbr%20/%3e(global:%20modo%20apertura%2c%20contador%20refs%2c%20puntero%20L/E)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-C-3&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;C&#x27;%20transform=&#x27;translate(187.6015625%2c%20227.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-145.796875&#x27;%20y=&#x27;-25.5&#x27;%20width=&#x27;291.59375&#x27;%20height=&#x27;51&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-138.296875%2c%20-18)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;276.59375&#x27;%20height=&#x27;36&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eTabla%20de%20nodos-i%20/%20nodos-v%20en%20memoria%3cbr%20/%3e(atributos%2c%20n.%c2%ba%20enlaces%2c%20tama%c3%b1o)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="391.203125" /><img alt="" height="269" id="mermaid-0" src="data:image/svg+xml,%3csvg id=&#x27;mermaid-0&#x27; width=&#x27;100%25&#x27; xmlns=&#x27;http://www.w3.org/2000/svg&#x27; style=&#x27;max-width: 391.203125px%3b&#x27; viewBox=&#x27;-8 -8 391.203125 269&#x27; role=&#x27;graphics-document document&#x27; aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23333%3b%7d%23mermaid-0 .error-icon%7bfill:%23552222%3b%7d%23mermaid-0 .error-text%7bfill:%23552222%3bstroke:%23552222%3b%7d%23mermaid-0 .edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-0 .edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-0 .edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-0 .edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-0 .edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-0 .marker%7bfill:%23333333%3bstroke:%23333333%3b%7d%23mermaid-0 .marker.cross%7bstroke:%23333333%3b%7d%23mermaid-0 svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-0 .label%7bfont-family:arial%2csans-serif%3bcolor:%23333%3b%7d%23mermaid-0 .cluster-label text%7bfill:%23333%3b%7d%23mermaid-0 .cluster-label span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 .label text%2c%23mermaid-0 span%2c%23mermaid-0 p%7bfill:%23333%3bcolor:%23333%3b%7d%23mermaid-0 .node rect%2c%23mermaid-0 .node circle%2c%23mermaid-0 .node ellipse%2c%23mermaid-0 .node polygon%2c%23mermaid-0 .node path%7bfill:%23ECECFF%3bstroke:%239370DB%3bstroke-width:1px%3b%7d%23mermaid-0 .flowchart-label text%7btext-anchor:middle%3b%7d%23mermaid-0 .node .katex path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-0 .node .label%7btext-align:center%3b%7d%23mermaid-0 .node.clickable%7bcursor:pointer%3b%7d%23mermaid-0 .arrowheadPath%7bfill:%23333333%3b%7d%23mermaid-0 .edgePath .path%7bstroke:%23333333%3bstroke-width:2.0px%3b%7d%23mermaid-0 .flowchart-link%7bstroke:%23333333%3bfill:none%3b%7d%23mermaid-0 .edgeLabel%7bbackground-color:%23e8e8e8%3btext-align:center%3b%7d%23mermaid-0 .edgeLabel rect%7bopacity:0.5%3bbackground-color:%23e8e8e8%3bfill:%23e8e8e8%3b%7d%23mermaid-0 .labelBkg%7bbackground-color:rgba(232%2c 232%2c 232%2c 0.5)%3b%7d%23mermaid-0 .cluster rect%7bfill:%23ffffde%3bstroke:%23aaaa33%3bstroke-width:1px%3b%7d%23mermaid-0 .cluster text%7bfill:%23333%3b%7d%23mermaid-0 .cluster span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(80%2c 100%25%2c 96.2745098039%25)%3bborder:1px solid %23aaaa33%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-0 .flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23333%3b%7d%23mermaid-0 :root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;6&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 0 L 10 5 L 0 10 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;4.5&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 5 L 10 10 L 10 0 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;11&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;-1&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossEnd&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;12&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossStart&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;-1&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cg class=&#x27;root&#x27;%3e%3cg class=&#x27;clusters&#x27;/%3e%3cg class=&#x27;edgePaths&#x27;%3e%3cpath d=&#x27;M187.602%2c51L187.602%2c55.167C187.602%2c59.333%2c187.602%2c67.667%2c187.602%2c75.117C187.602%2c82.567%2c187.602%2c89.133%2c187.602%2c92.417L187.602%2c95.7&#x27; id=&#x27;L-A-B-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-A LE-B&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M187.602%2c152L187.602%2c156.167C187.602%2c160.333%2c187.602%2c168.667%2c187.602%2c176.117C187.602%2c183.567%2c187.602%2c190.133%2c187.602%2c193.417L187.602%2c196.7&#x27; id=&#x27;L-B-C-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-B LE-C&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg class=&#x27;edgeLabels&#x27;%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;nodes&#x27;%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-A-0&#x27; data-node=&#x27;true&#x27; data-id=&#x27;A&#x27; transform=&#x27;translate(187.6015625%2c 25.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-173.59375&#x27; y=&#x27;-25.5&#x27; width=&#x27;347.1875&#x27; height=&#x27;51&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-166.09375%2c -18)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;332.1875&#x27; height=&#x27;36&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eTabla de descriptores%3cbr /%3e(local por proceso: 0=stdin%2c 1=stdout%2c 2=stderr)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-B-1&#x27; data-node=&#x27;true&#x27; data-id=&#x27;B&#x27; transform=&#x27;translate(187.6015625%2c 126.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-187.6015625&#x27; y=&#x27;-25.5&#x27; width=&#x27;375.203125&#x27; height=&#x27;51&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-180.1015625%2c -18)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;360.203125&#x27; height=&#x27;36&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eTabla de ficheros abiertos%3cbr /%3e(global: modo apertura%2c contador refs%2c puntero L/E)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-C-3&#x27; data-node=&#x27;true&#x27; data-id=&#x27;C&#x27; transform=&#x27;translate(187.6015625%2c 227.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-145.796875&#x27; y=&#x27;-25.5&#x27; width=&#x27;291.59375&#x27; height=&#x27;51&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-138.296875%2c -18)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;276.59375&#x27; height=&#x27;36&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eTabla de nodos-i / nodos-v en memoria%3cbr /%3e(atributos%2c n.%c2%ba enlaces%2c tama%c3%b1o)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="391.203125" /></picture>

* Dos `open()` independientes → **dos** entradas en la tabla de ficheros abiertos → punteros L/E **independientes**.
* `dup()`, `dup2()` o `fork()` → **comparten** la misma entrada en la tabla de ficheros abiertos → **comparten el puntero L/E** (posible condición de carrera entre padre e hijo).
* **`unlink()`** elimina una entrada de directorio; el fichero solo se borra físicamente cuando su contador de enlaces duros llega a `0` **y** ningún proceso lo mantiene abierto (`v_count == 0`).

### 1.4 Administración UNIX / `bash` (Tema 2)

* **`/etc/passwd` (7 campos):** `login:password(x):uid:gid:comentario:home:shell` (un `*` delante del hash en `shadow` deshabilita la cuenta sin borrarla).
* **Órdenes internas vs. externas:** Las internas (`cd`, `exit`, `export`, `echo`...) las ejecuta el propio *shell*; las externas crean un hijo (`fork` + `exec`). Para que una variable sea visible en subprocesos/órdenes externas debe exportarse (`export VAR`).
* **Control de tareas:** `&` lanza en segundo plano (sigue escribiendo en `stdout` si no se redirige y es inmune a `Ctrl+c`); `Ctrl+z` detiene (*Stopped*); `fg %n` / `bg %n` reanudan; `kill %n` usa nº de tarea, `kill PID` usa PID.
* **Arranque de `bash`:**
  * *Login shell:* `/etc/profile` → el primero legible entre `~/.bash_profile`, `~/.bash_login`, `~/.profile`.
  * *Non-login interactivo:* `/etc/bashrc` → `~/.bashrc`.
  * *No interactivo:* ejecuta el script indicado en la variable `BASH_ENV`.
* **Retorno de `system(orden)`:** `-1` si falla `fork()` o `wait()` al crear/esperar el hijo; estado codificado tipo `wait()` cuyo **`WEXITSTATUS(status) == 127`** si falla la ejecución de `/bin/sh`; en otro caso, el estado de terminación de la orden (decodificable con `WEXITSTATUS(status)`; `0` si éxito).
* **Depuración `bash`:** `VAR=valor` **sin espacios** alrededor de `=`; `set -x` / `set +x` para traza; **`tr -d '\r'`** si hay saltos de línea Windows (`^M`) *(nunca `tr "\r" " "`, que rompe el shebang)*.

***

## 2. Estructuras y Algoritmos de Procesos (Temas 3 y 4)

### 2.1 Estructuras de Control del Núcleo (Tema 3)

| Estructura                        | Ámbito | Dónde reside        | Contenido clave                                                                                                                                                                            |
| :-------------------------------- | :----- | :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pila del núcleo**               | Local  | Espacio del proceso | Marcos de rutinas en modo núcleo (**vacía** en modo usuario)                                                                                                                               |
| **Área U**                        | Local  | Espacio del proceso | Descriptores de ficheros, `cwd`/`rootdir`, argumentos/retorno/`errno`, manejadores de señales, estadísticas CPU; accesible vía `u` **solo para el proceso activo**                         |
| **Tabla de regiones por proceso** | Local  | Espacio del núcleo  | Dirección virtual inicio + puntero a tabla global de regiones + permisos (`R`/`RW`/`RX`)                                                                                                   |
| **Tabla de procesos**             | Global | Espacio del núcleo  | `pid`, `uid`/`euid`/`gid`/`egid`, estado, prioridad, canal de dormir, señales (`p_cursig`, `p_sig`, `p_hold`, `p_ignore`), genealogía, puntero al área U y a tabla de regiones por proceso |
| **Tabla de regiones**             | Global | Espacio del núcleo  | Puntero al nodo-i, tipo, tamaño, puntero a tabla de páginas, estado, contador de referencias                                                                                               |

### 2.2 Operaciones con Regiones y Reglas de Identificadores

* **8 operaciones con regiones:** **bloquear y desbloquear una región** (evita accesos concurrentes mientras el núcleo opera sobre ella; independiente de asignar/liberar), `allocreg()` (asigna), `attachreg()` (liga al proceso), `growreg()` (crece/decrece **solo datos o pila**, con `brk`/`sbrk` o pila), `loadreg()` (carga desde fichero en `exec`), `detachreg()` (desliga en `exec`/`exit`/`shmdt`), `freereg()` (libera si refcount=0), `dupreg()` (duplica en `fork`).
* **Identificadores y `setuid(par)`:**
  * `pid = 0`: proceso intercambiador (*swapper*); `pid = 1`: `init` (adopta huérfanos).
  * Si `euid == 0` (`root`): `setuid(par)` cambia **tanto `uid` como `euid`** a `par` (irreversible; para poder volver a `root` usar `seteuid()`).
  * Si `euid != 0`: `setuid(par)` cambia **solo `euid = par`** si `par == uid` real **o** si el programa es `S_ISUID` (`par != 0` coincide con el propietario del binario).

### 2.3 Contexto, Llamadas al Sistema y Estados

* **Contexto del proceso:** Nivel de usuario (texto, datos, pila usuario, memoria compartida) + Nivel de registros (`PC`, `PS`, `SP`, propósito general) + Nivel del sistema (**parte estática**: tabla procesos, área U, regiones/páginas; **parte dinámica**: pila de capas de contexto, registros guardados y pila del núcleo).
* **5 causas de cambio de contexto:** dormir esperando evento, fin de cuanto, retorno de llamada al sistema cuando hay otro más prioritario, fin de interrupción cuando despierta otro más prioritario, o `exit()`.
* **Interfaz `syscall()`:** `trap` → cambia a modo núcleo → busca rutina en tabla de llamadas según código → si error, activa **bit de acarreo** del `PS` y devuelve el código de error en `R0`; la librería copia `R0` a `errno` y devuelve **`-1`** al programa.
* **Estado dormido y `PZERO = 25`:**
  * **Prioridad $\le 25$ *(valor numérico $\le 25$, mayor prioridad; no interrumpible por señales)*:** espera E/S de disco (`PRIBIO`), espera de bloque/buffer/nodo-i y espera de memoria/intercambio (`PSWP`).
  * **Prioridad $> 25$ *(valor numérico $> 25$, menor prioridad; interrumpible por señales)*:** espera terminal, tubería, `pause()`, `wait()`.
  * **2 anomalías de `sleep`/`wakeup`:** (1) despierta a **todos** los procesos en un mismo canal aunque solo uno obtenga el recurso; (2) varios eventos distintos pueden mapearse al mismo canal.

### 2.4 Algoritmos `fork`, Señales, `sleep/wakeup`, `exit/wait`, `exec` y Hebras (Tema 4)

* **`fork()`:** Crea entrada en tabla de procesos; usa **`dupreg()`** para duplicar regiones privadas o incrementar el `refcount` si la región es compartida, y **`attachreg()`** para ligar **todas** las regiones (privadas y compartidas) a la tabla de regiones por proceso del hijo; crea capa de contexto 0 y capa 1 apuntando a `InstrC`, devuelve `PID_hijo` al padre y `0` al hijo.
* **Señales:**
  * El núcleo comprueba `issig()` en **3 únicos momentos**: al entrar a dormir (si prioridad interrumpible), al salir de dormir y al volver a modo usuario tras llamada al sistema o interrupción.
  * **`SIGKILL` (9) y `SIGSTOP`** no pueden capturarse, ignorarse ni bloquearse.
  * **3 problemas de SVR2:** (1) restablecía el manejador a `SIG_DFL` al ejecutarse (condición de carrera), (2) despertaba procesos en modo núcleo por señales ignoradas/bloqueadas, (3) no permitía bloquear señales sin perderlas. **Solución SVR3/SVR4:** máscaras en tabla de procesos (`p_cursig`, `p_sig`, `p_hold`, `p_ignore`) y vector `u_signal` en área U, más `sigsetmask`/`sigblock`/`sigvector` *(HP-UX/Apénd. D, equiv. `sigvec` BSD y `sigaction` SVR4/POSIX)*/`sigprocmask`.
* **`sleep(canal, pri)`:** Si prioridad interrumpible y hay señal pendiente → pasa a `Caso 2.1` (deshace cola, **no** llega a dormir formalmente y aborta llamada con `EINTR`).
* **`exit()` + `wait()`:** `exit()` libera memoria y ficheros, cierra recursos, pasa **todos sus hijos (vivos y zombis)** a `init` (`pid=1`, enviando `SIGCHLD` a `init` si había zombis), envía `SIGCHLD` al padre y entra en estado **zombi** (`SZOMB`). Su entrada en la tabla de procesos **no se borra hasta que el padre ejecuta `wait()`**.
* **`exec()`:** Mantiene el **mismo `pid`**, actualiza `euid`/`egid` si `S_ISUID`/`S_ISGID`, desliga regiones antiguas y carga nuevas, **restablece a `SIG_DFL` las señales capturadas**, pero **conserva** las señales ignoradas y bloqueadas, y cierra descriptores con `FCLOSEXEC`.
* **Hebras:**
  * *Hebras del núcleo:* objetos internos del núcleo invisibles directamente al usuario; muy baratas de crear/conmutar (sin cambio de modo usuario↔núcleo en cada operación), planificables independientemente y con máximo paralelismo en SMP.
  * *Hebras de usuario:* gestionadas por biblioteca en espacio de usuario; rápidas (sin cambio de modo), pero una llamada bloqueante bloquea todo el proceso y no aprovechan SMP (salvo si se multiplexan sobre varios LWP; sin protección del núcleo entre ellas).
  * *Procesos ligeros (LWP):* hebras visibles al usuario respaldadas 1:1 por una hebra del núcleo (paralelismo real en SMP y bloqueo independiente); su creación, destrucción y sincronización **requieren llamadas al sistema** (doble cambio de modo).
  * *Modelo híbrido (M:N):* múltiples hebras de usuario multiplexadas sobre uno o varios LWP del núcleo.

***

## 3. Planificación, Comunicación y Sincronización (Temas 5 y 6)

### 3.1 Reloj y Planificadores (Tema 5)

* **Temporizadores:** `alarm()` / `ITIMER_REAL` (`SIGALRM`, tiempo real); `ITIMER_VIRTUAL` (`SIGVTALRM`, solo modo usuario); `ITIMER_PROF` (`SIGPROF`, usuario + núcleo).
* **`times(&buf)`:** rellena `tms_utime`, `tms_stime`, `tms_cutime`, `tms_cstime` en tics (`sysconf(_SC_CLK_TCK)` tics/s). No cuenta tiempo dormido ni tiempo del sistema fuera del contexto del usuario.

| Característica            | Tradicional (BSD4.3 / SVR3)                                            | SVR4                                                                                | Solaris 2.x                                                                     |
| :------------------------ | :--------------------------------------------------------------------- | :---------------------------------------------------------------------------------- | :------------------------------------------------------------------------------ |
| **Escala de prioridades** | **`0 – 127`** (menor = más prioridad; `0–49` núcleo, `50–127` usuario) | **`0 – 159`** (**mayor** = más prioridad: `0–59` TS, `60–99` sistema, `100–159` RT) | Basado en SVR4 con clases modulares                                             |
| **Colas**                 | `qs[32]` (4 prioridades/cola) + bitmap `whichqs`                       | `dispq[160]` + bitmap `dqactmap`                                                    | Cola única para SMP + variables por CPU                                         |
| **Expropiación núcleo**   | **No expropiable**                                                     | **Puntos de expropiación** (`kprunrun` + `PREEMPT()`)                               | **Totalmente expropiable** (interrupciones como hebras)                         |
| **Fórmulas / Política**   | `roundrobin` cada 100 ms; recálculo cada 4 tics; `schedcpu` cada 1 s   | Conducida por eventos (`tsproc`: premia si bloquea, penaliza si agota cuanto)       | Planificación oculta (hebra callout) + **traspaso de prioridad** ante inversión |

**Fórmulas del planificador tradicional (división entera):**

$$
\text{p\_cpu} = \text{decay} \cdot \text{p\_cpu} \qquad \text{p\_usrpri} = 50 + \left\lfloor \frac{\text{p\_cpu}}{4} \right\rfloor + 2 \cdot \text{p\_nice}
$$

* **SVR3:** $\text{decay} = \frac{1}{2}$ | **BSD4.3:** $\text{decay} = \frac{2 \cdot \text{load\_average}}{2 \cdot \text{load\_average} + 1}$ | $\text{p\_nice} \in [0, 39]$ (defecto `20`; `nice(incr)` admite `[-20, 19]`, negativos solo `root`).

### 3.2 IPC Universales y System V (Tema 6)

* **Tuberías (`pipe(fd)`):** `fd[0]` lectura, `fd[1]` escritura. `PIPE_BUF` = **5120 bytes** (atomicidad garantizada hasta ese tamaño). Si último escritor cierra → `read` devuelve `0` (EOF). Si último lector cierra → `SIGPIPE` y `EPIPE`. Con `O_NDELAY` no bloquea.
* **FIFO (`mknod(ruta, S_IFIFO | permisos, 0)` / `mkfifo`):** persistentes en sistema de archivos, accesibles sin parentesco, requieren `unlink` explícito, tampoco garantizan ordenación con múltiples escritores/lectores.
* **Identificador System V:**

  $$
  N_{\text{IPC}} = \text{seq} \cdot N_T + I_T \qquad I_T = N_{\text{IPC}} \bmod N_T
  $$

  * `ftok(ruta, letra)`: el fichero en `ruta` **debe existir**.
  * `IPC_PRIVATE`: clave privada sin nombre compartido (útil para familia). `IPC_CREAT` / `IPC_EXCL`. Persisten hasta `IPC_RMID` o `ipcrm` (consultar con `ipcs`).
* **Semáforos (`semget`, `semop`, `semctl`):** Array de `struct sem`. `sem_op < 0` bloquea mientras `semval < |sem_op|` (en UNIX **no** toma valores negativos). Flag `SEM_UNDO` deshace cambios si el proceso muere.
* **Colas de mensajes (`msgget`, `msgsnd`, `msgrcv`, `msgctl`):** Doble copia (usuario ↔ núcleo). En `msgrcv(..., msgsz, msgtipo, flags)`:
  * `msgtipo == 0`: primer mensaje (más antiguo).
  * `msgtipo > 0`: primer mensaje de tipo `== msgtipo`.
  * `msgtipo < 0`: primer mensaje con tipo $\le \lvert\text{msgtipo}\rvert$ y **mínimo** en la cola.
  * `MSG_NOERROR` trunca si supera `msgsz`; `IPC_NOWAIT` devuelve `-1` (`ENOMSG` al leer, `EAGAIN` al enviar).
* **Memoria compartida (`shmget`, `shmat`, `shmdt`, `shmctl`):** IPC **más rápido** (sin copias). `shmat(id, 0, flags)` deja al núcleo elegir dirección; `SHM_RND` redondea a `SHMLBA`; `SHM_RDONLY` solo lectura; `SHM_LOCK` / `SHM_UNLOCK` (en el libro aparece como errata `SHM_UNLOK`) fijan/liberan en RAM (`root`).

### 3.3 Sincronización en el Núcleo: Tradicional vs. Moderna

* **Tradicional (monoprocesador):** núcleo no expropiable + bloqueo de interrupciones (`npi`) + indicadores `bloqueado`/`deseado`. **Falla en multiprocesadores** (varias CPUs ejecutando código del núcleo en paralelo).
* **Moderna (SMP):**
  * *Semáforos del núcleo* (limitación con `getblk()`): `wait_sem` (`P()`) **oculta al invocador si el proceso llegó a dormir**; si durmió esperando el buffer, al despertar no hay garantía de que el buffer siga correspondiendo al mismo bloque de disco.
  * *Cerrojos con bucle de espera (spinlocks)*: instrucción atómica `test_and_set`; **regla de oro: nunca dormir ni ceder la CPU teniendo un spinlock**.
  * *Variables de condición:* `wait(cerrojo)` libera el cerrojo y duerme **atómicamente**.

***

## 4. Memoria, Sistemas de Archivos y E/S (Temas 7, 8 y 9)

### 4.1 Gestión de Memoria en SVR3 (Tema 7)

* **Traducción de direcciones:**

  $$
  \text{DESV} = \text{DIRV} - \text{DIRV}_0 \qquad i = \left\lfloor \frac{\text{DESV}}{SP} \right\rfloor \qquad \text{DESF} = \text{DESV} \bmod SP \qquad \text{DIRF} = \text{DIRF}_0 + \text{DESF}
  $$

  $$
  NTM = \frac{C_{Mp}}{SP} \quad (\text{bits marco } m = \log_2 NTM,\ \text{bits offset } d = \log_2 SP)
  $$

* **Campos de entrada de tabla de páginas (PTE):**
  * Manipulados por **Hardware (MMU)**: `Modificada`, `Referenciada`.
  * Manipulados por **Núcleo**: `DIRF0`, `Edad`, `Copiar al escribir` (COW), `Válida`, `Bits de protección`.

* **Tablas complementarias:**
  * **`dbd`:** `disco`, `fichero`, **`DZ`** (*Demand Zero*, llenar de ceros), **`DF`** (*Demand Fill*, cargar desde ejecutable).
  * **`dmp` (`pfdata`):** una entrada por marco físico $j$; mantiene **lista de marcos libres LRU** (caché software) y **colas de dispersión** por `(dispositivo, bloque)`.
  * **Tabla de intercambio:** contador de copias por cada bloque en swap.

* **`fork()` (COW):** regiones compartidas → solo incrementa refcount en tabla de regiones (`dmp` sigue en 1). Regiones privadas → nueva tabla de páginas, incrementa refcount en `dmp` y tabla de intercambio, activa **`copiar al escribir`** en padre e hijo y **retira el permiso de escritura (marca solo lectura en los bits hardware de protección de la tabla de páginas)** para disparar el fallo de protección al escribir.

* **`exec()`:** marca `dbd` como `DF`/`DZ`; lista de bloques adjunta al **nodo-i** para evitar recorrer indirectos en cada fallo.

* **Ladrón de páginas:** actúa cuando marcos libres < mínimo hasta llegar a máximo, sobre páginas con `edad >= umbral` *(el libro p. 355 dejaba `edad == umbral` sin cubrir)*:
  1. Sin copia en swap → planifica escritura por lotes.
  2. Con copia en swap y `modificada == 0` → no escribe, limpia `válida`, `dmp` a lista libre.
  3. Con copia en swap y `modificada == 1` → escribe en nueva posición y decrementa refcount de la antigua en tabla de intercambio.

* **Fallos de página (los manipuladores SÍ pueden dormir esperando disco):**
  * *Fallo de validez* (5 casos: ilegal → **`SIGSEGV`**; en `dmp` lista libre; en `swap`/`fichero`; `DZ`; `DF`).
  * *Fallo de protección* (acceso prohibido → **`SIGBUS`**; si `copiar al escribir` activo → si `dmp refcount == 1` basta desactivar COW —y disociar copia en swap decrementando su contador si existía—; si `> 1`, copiar a nuevo marco, actualizar `DIRF0` y decrementar `dmp` antiguo).

* **Área U y cambio de modo:** registros triples distintos en modo núcleo vs. usuario; al cambiar de proceso se actualiza el tercer registro triple para mantener el área U siempre en la misma dirección virtual fija (`u`).

### 4.2 Sistemas de Archivos, `s5fs`, `nodo-v/sfv` y `FFS` (Tema 8)

* **Caché de buffers (`struct buf`):** colas hash + lista libre **LRU** con buffer mudo; escritura diferida (`B_DELWRI`); sincronización `B_BUSY`/`B_WANTED`. Inconvenientes: cuelgue antes de `sync` y vaciado de caché en lecturas secuenciales grandes.
* **Interfaz `nodo-v`/`sfv` (SVR4):**
  * `struct vnode` (`v_op`, `v_count`, `v_vfsp`, `v_vfsmountedhere`, `v_data`) + `struct vfs` (`vfs_op`, `vfs_vnodecovered`, `vfs_next`, `rootvfs`) + `vfssw[]`.
  * **`v_count`** (`VN_HOLD`/`VN_RELE`): un fichero abierto borrado de un directorio no se libera físicamente (`VOP_INACTIVE`) hasta que `v_count == 0`.
  * `lookuppn()` resuelve componentes, cruza puntos de montaje (`v_vfsmountedhere != NULL`), sube `..` por `VROOT` → `vfs_vnodecovered`, y usa la caché de búsqueda de nombres en directorios (LRU).
* **`s5fs` en disco:** Área arranque | Superbloque (único!) | Lista `dinode` (64 B) | Bloques de datos.
  * **Directorios `s5fs`:** 16 bytes (2 B nº nodo-i → máx. **65 535**; 14 B nombre → máx. **14 caracteres**; `.` y `..` en raíz = nodo-i `2`).

  * **Direccionamiento `dinode` (`di_addr`, 13 entradas × 3 B):** **10 directas** + **1 indirecta simple** ($N_D$) + **1 indirecta doble** ($N_D^2$) + **1 indirecta triple** ($N_D^3$), con:

    $$
    N_D = \frac{S_B}{n} \qquad B_L = \left\lfloor \frac{D_L}{S_B} \right\rfloor \qquad D_D = D_L \bmod S_B
    $$

  * Para $S_B = 1\text{ KB}$, $n = 4\text{ B}$: $N_D = 256$; directas `0–9`; simple `10–265`; doble `266–65801`; triple `65802–16843017`.

  * **Indirección triple:** requiere hasta **4 lecturas** a disco solo para hallar la dirección del bloque de datos (`nodo-i` + 3 bloques indirectos).
* **`FFS/UFS` frente a `s5fs`:** grupos de cilindros/*extents*, copias rotadas del superbloque, bloques $\ge 4\text{ KB}$ subdivididos en fragmentos $\ge 512\text{ B}$ (solo últimos bloques directos, mapa de bits), nombres de 255 caracteres, reserva del 10%, 5 políticas de asignación (cambio de grupo cada 48 KB / 12 directas).
* **Modernos:** transacciones (*journaling*: registra cambios antes de aplicarlos), *copy-on-write* + *snapshots* (solo metadatos/diferencias, **no sustituyen a copias de seguridad** ante fallo físico), *storage pools* (ZFS/Btrfs).

### 4.3 Gestión de E/S, `specfs` y STREAMS (Tema 9)

* **Drivers:** parte superior (síncrona, contexto del proceso) e inferior (asíncrona, contexto del sistema: manipuladores de interrupción que **no pueden dormir** salvo hebras Solaris 2.x, y `d_strategy()`).
* **Conmutadores:** `bdevsw[]` (bloque, con caché de buffers; `d_strategy`, `d_size`, `d_open`, `d_close`) y `cdevsw[]` (carácter y pseudodispositivos `mem`/`null`; `d_read`, `d_write`, `d_ioctl`, `d_mmap`/`d_segmap`, `d_str` para STREAMS). Entradas vacías → `nodev()` / `nulldev()`.
* **Números `major`/`minor` (`dev_t`):** `major` selecciona el driver en `bdevsw[]`/`cdevsw[]` (independientes entre bloque y carácter); `minor` selecciona instancia/variante. Clásico: 16 bits (`8+8`); SVR4: 32 bits (`14+18`) y tabla `MAJOR[]` entre externo (`i_rdev`) e interno.
* **`specfs` y nodo-s común:** `/dev` creado por `root` con `mknod()`. Cada apertura envuelve el nodo-v real en un `struct snode` (`spec_vnops[]`, `s_realvp` al real, `s_commonvp` al **nodo-s común** único por dispositivo físico) para garantizar un único `d_close()` final y coherencia de páginas en RAM.
* **STREAMS:** camino *full-duplex* (cabeza + módulos + driver) con colas de lectura (arriba) y escritura (abajo) + cola compañera; comunicación **exclusivamente por paso de mensajes**; multiplexión *fan-in* (superior), *fan-out* (inferior) y doble sentido.

***

## 5. Recopilación de Llamadas al Sistema (Apéndice D)

:::note[Regla general de retorno]
Salvo que se indique lo contrario, las llamadas al sistema devuelven **`0`** o un valor **positivo** en caso de éxito, y **`-1`** en caso de error, dejando el código de error en la variable global **`errno`**.
:::

| Categoría            | Llamada / Prototipo resumido                                      | Qué hace / Notas clave                                                                                                                              |
| :------------------- | :---------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ficheros y E/S**   | `int open(char *path, int oflag [, mode_t mode])`                 | Flags: `O_RDONLY`, `O_WRONLY`, `O_RDWR` (mutuamente excluyentes) + `O_CREAT`, `O_APPEND`, `O_TRUNC`. Devuelve fd o `-1`.                            |
|                      | `int creat(char *path, mode_t mode)`                              | Crea o trunca a 0 bytes; devuelve fd.                                                                                                               |
|                      | `int close(int fildes)`                                           | Libera fd y cierra si no quedan referencias.                                                                                                        |
|                      | `int read(int fildes, char *buf, unsigned nbyte)`                 | Lee hasta `nbyte`; devuelve bytes leídos (`0` en EOF) o `-1`.                                                                                       |
|                      | `int write(int fildes, char *buf, unsigned nbyte)`                | Escribe `nbyte`; devuelve bytes escritos o `-1`.                                                                                                    |
|                      | `off_t lseek(int fildes, off_t offset, int whence)`               | `SEEK_SET` (`0`), `SEEK_CUR` (`1`), `SEEK_END` (`2`). Admite `offset` negativo.                                                                     |
|                      | `int dup(int fildes)`                                             | Duplica fd en el **menor** fd libre; comparten `struct file` y puntero L/E.                                                                         |
|                      | `int link(char *path1, char *path2)` / `int unlink(char *path)`   | Crea/borra entrada de directorio (enlace duro).                                                                                                     |
|                      | `int stat(char *path, struct stat *buf)` / `fstat(fd, buf)`       | Rellena `st_dev`, `st_ino`, `st_mode`, `st_nlink`, `st_uid`, `st_gid`, `st_rdev`, `st_size`, `st_atime`, `st_mtime`, `st_ctime`.                    |
|                      | `int chmod(char *path, mode_t mode)` / `fchmod`                   | Cambia máscara de modo (`S_ISUID`, `S_ISGID`, `S_ISVTX`, `S_IRUSR`...).                                                                             |
|                      | `int chown(char *path, uid_t owner, gid_t group)` / `fchown`      | Cambia propietario y grupo.                                                                                                                         |
|                      | `int chdir(char *path)` / `int chroot(char *path)`                | Cambia directorio de trabajo actual / directorio raíz del proceso.                                                                                  |
|                      | `int mkdir(char *path, mode_t mode)` / `rmdir(char *path)`        | Crea directorio / borra directorio **solo si vacío**.                                                                                               |
|                      | `int mknod(char *path, mode_t mode, dev_t dev)`                   | Crea `S_IFIFO`, `S_IFCHR`, `S_IFBLK` o `S_IFDIR`.                                                                                                   |
|                      | `int mount(char *spec, char *dir, int rwflag)` / `umount(name)`   | Monta (`rwflag` bit 0 = 1 solo lectura) / desmonta SF.                                                                                              |
|                      | `void sync()`                                                     | Vuelca bloques sucios de caché de buffers a disco.                                                                                                  |
| **Procesos**         | `pid_t fork()`                                                    | Crea hijo; devuelve PID hijo al padre, `0` al hijo, `-1` si falla.                                                                                  |
|                      | `execl`, `execv`, `execle`, `execve`, `execlp`, `execvp`          | `l`=lista args (`NULL` final); `v`=array `argv`; `e`=entorno `envp`; `p`=busca en `PATH`. `argv[0]` = nombre programa.                              |
|                      | `void exit(int status)`                                           | Termina proceso y pasa `status` al padre (zombi hasta `wait`).                                                                                      |
|                      | `pid_t wait(int *stat_loc)`                                       | Suspende hasta finalizar un hijo; devuelve PID del hijo.                                                                                            |
|                      | `pid_t waitpid(pid_t pid, int *stat_loc, int options)`            | Como `wait()`, pero permite esperar a un hijo concreto (`pid`) y usar opciones como `WNOHANG`.                                                      |
|                      | `pid_t getpid()` / `getppid()`                                    | Devuelve PID propio / PID del padre.                                                                                                                |
|                      | `uid_t getuid()` / `geteuid()` / `getgid()` / `getegid()`         | Consulta identificadores reales y efectivos.                                                                                                        |
|                      | `int setuid(uid_t uid)` / `int setgid(gid_t gid)`                 | Modifica reales/efectivos según privilegios.                                                                                                        |
|                      | `int brk(char *endds)` / `char *sbrk(int incr)`                   | Modifica tamaño del segmento de datos.                                                                                                              |
|                      | `int ptrace(int request, int pid, int addr, int data)`            | Depuración padre→hijo (`0`=habilitar, `7`=continuar, `8`=exit, `9`=paso a paso).                                                                    |
| **Señales**          | `void (*signal(int sig, void (*action)()))()`                     | `SIG_DFL`, `SIG_IGN` o manejador; devuelve acción anterior o `SIG_ERR` (`-1`).                                                                      |
|                      | `int sigvector(int sig, struct sigvec *vec, struct sigvec *ovec)` | `sv_handler`, `sv_mask`, `sv_flags` (`SV_BSDSIG`, `SV_RESETHAND`). *(Equiv. `sigvec` BSD / `sigaction` SVR4-POSIX).*                                |
|                      | `long sigblock(long mask)` / `long sigsetmask(long mask)`         | Añade o fija máscara de señales bloqueadas (con `sigmask(j)`).                                                                                      |
|                      | `long sigpause(long mask)`                                        | Fija máscara y espera señal no bloqueada; al volver fija `errno = EINTR` y devuelve `-1`.                                                           |
|                      | `int kill(pid_t pid, int sig)` / `int raise(int sig)`             | `pid>0`: ese PID; `0`: mismo grupo; `-1`: mismo `euid` (o todos salvo 0 y 1 si `root`); `<-1`: `pgid == \|pid\|`.                                   |
| **Tiempo / Planif.** | `unsigned long alarm(unsigned long sec)`                          | Programa envío de `SIGALRM` tras `sec` segundos.                                                                                                    |
|                      | `getitimer(which, *val)` / `setitimer(which, *val, *oval)`        | `ITIMER_REAL`, `ITIMER_VIRTUAL`, `ITIMER_PROF`.                                                                                                     |
|                      | `time_t time(time_t *tloc)` / `int stime(long *tp)`               | Lee o fija segundos desde 1/1/1970 GMT.                                                                                                             |
|                      | `gettimeofday(tp, tzp)` / `settimeofday(tp, tzp)`                 | Fecha en segundos y microsegundos (`struct timeval`, `struct timezone`).                                                                            |
|                      | `clock_t times(struct tms *buffer)`                               | Tiempos de CPU propios e hijos en tics.                                                                                                             |
|                      | `int nice(int incr)`                                              | Suma `incr` (`-20..19`) al `p_nice` actual (negativos solo `root`). Devuelve el nuevo `nice` (fijar `errno = 0` antes, pues `-1` puede ser válido). |
| **IPC**              | `int pipe(int fildes[2])`                                         | `fildes[0]` lectura, `fildes[1]` escritura. (`PIPE_BUF`: 5120 B en SVR4/libro; 4096 B en Linux).                                                    |
|                      | `semget` / `semop` / `semctl`                                     | Conjuntos de semáforos (`SEM_UNDO`, `IPC_NOWAIT`).                                                                                                  |
|                      | `msgget` / `msgsnd` / `msgrcv` / `msgctl`                         | Colas de mensajes (`msgtipo` `0`, `>0`, `<0`, `MSG_NOERROR`).                                                                                       |
|                      | `shmget` / `shmat` / `shmdt` / `shmctl`                           | Memoria compartida (`SHM_RND`/`SHMLBA`, `SHM_RDONLY`). `shmat` devuelve `void *` (`(void *)-1` en error).                                           |

***

## 6. Top 17 Trampas Clásicas de Examen

1. **¿Qué espacio ve el núcleo?** En modo núcleo el proceso **no** accede al espacio de direcciones de otros procesos; la variable `u` solo apunta al área U del proceso activo.
2. **Interrupciones vs. procesos del núcleo:** Las interrupciones y excepciones las atienden **rutinas del núcleo** (que **no pueden dormir**, salvo manipuladores de fallos de página y hebras en Solaris 2.x), no procesos independientes.
3. **`dup`/`fork` vs. doble `open`:** `dup()` y `fork()` comparten entrada en la tabla de ficheros abiertos (mismo desplazamiento L/E); dos `open()` crean entradas distintas.
4. **Permisos en directorios:** `drw-------` **solo** permite listar nombres (`ls dir`, sin `-l`), y **no** permite entrar (`cd`), abrir ficheros **ni crear ni borrar** nada dentro por falta del permiso de búsqueda `x`.
5. **Orden de lectura en `sleep()`:** Si al entrar a `sleep(canal, pri)` hay señal pendiente y `pri > 25`, ejecuta el Caso 2.1 (no duerme formalmente, devuelve `EINTR`).
6. **`exec()` y señales:** Resetea a `SIG_DFL` las señales con manejador propio (porque su código deja de existir en memoria), pero **conserva** las ignoradas (`SIG_IGN`) y bloqueadas.
7. **Escalas de prioridad invertidas:** Tradicional `0–127` (**menor** = más prioridad; `0–49` núcleo); SVR4 `0–159` (**mayor** = más prioridad; `100–159` RT).
8. **Cuanto en planificador tradicional:** Expirar el cuanto (`roundrobin`, 100 ms) **solo** hace alternar entre procesos de la **misma cola**; si los demás tienen menor prioridad, el actual sigue.
9. **`msgsz` en `msgsnd`/`msgrcv`:** Es la longitud del texto del mensaje **sin contar** el campo `long mtype`.
10. **Semáforos UNIX vs. Dijkstra:** En UNIX `semval` nunca es negativo; el proceso se bloquea hasta que `semval >= |sem_op|`.
11. **Contadores en `fork()` con COW:** Región compartida → sube refcount en **tabla de regiones**, `dmp` sigue en `1`. Región privada → nueva región y tabla de páginas, sube refcount en **`dmp`** y en **tabla de intercambio**.
12. **`SIGSEGV` vs. `SIGBUS`:** En el texto de SVR3, un acceso ilegal en fallo de validez genera `SIGSEGV`; una escritura prohibida por permisos en fallo de protección genera `SIGBUS`.
13. **Directas en `s5fs`:** `di_addr` tiene **10** entradas directas (`0..9`), 1 indirecta simple (`10`), 1 doble (`11`) y 1 triple (`12`); la indirección triple requiere hasta **4 lecturas** para hallar la dirección del bloque de datos.
14. **Borrado físico de un fichero abierto:** Desaparece del directorio al hacer `unlink`, pero el nodo-i y los bloques solo se liberan cuando `v_count == 0` (`VOP_INACTIVE`).
15. **`specfs` y nodo-s común:** Existe **un único nodo-s común** por dispositivo físico para coordinar el último `d_close()` y evitar múltiples copias de página en memoria virtual.
16. **`$ cat /etc/shadow` por usuario normal:** **FALSO** que pida la contraseña de administración; al carecer de permiso de lectura sobre `/etc/shadow`, la orden falla directamente con **`Permiso denegado`** (`Permission denied`).
17. **0 cambios de contexto ante syscall + interrupciones anidadas (BSD4.3):** Si un proceso `A` invoca una llamada al sistema y durante su atención llegan interrupciones anidadas (p. ej., disco y reloj), se producen **0 cambios de contexto** porque el núcleo BSD4.3 es **no expropiable**: las interrupciones se atienden apilando y extrayendo capas en la **PCC** del propio proceso `A`.
