---
title: Tema 6. Elementos financieros
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - gei
  - finanzas
  - balance
  - pmm
  - fondo_maniobra
  - punto_muerto
  - ratios
  - dupont
---

# Tema 6. Elementos financieros

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen Tema 06.pdf`.
:::

***

## 1. Estructura económico-financiera y balance

* **Estructura económica (Activo, $A$)**: conjunto de bienes y derechos que posee la empresa como resultado de sus inversiones. Se ordena según su **liquidez** (facilidad para convertirse en dinero):
  * **Activo fijo ($A_F$)**: bienes que permanecen en la empresa, no adquiridos para la venta (maquinaria, inmuebles).
  * **Activo circulante ($A_C$)**: bienes y derechos a corto plazo:
    * **Tesorería ($T$)**: dinero en caja y saldos a la vista en instituciones de crédito.
    * **Realizable ($R$)**: partidas a corto plazo que pueden venderse o liquidarse (ej. créditos sobre clientes).
    * **Existencias ($E$)**: materias primas, productos en curso, productos terminados, etc.

* **Estructura financiera (Pasivo en sentido amplio, $P$)**: conjunto de fuentes de financiación del activo, ordenadas según su exigibilidad:
  * **Capitales permanentes ($C_P$)**: recursos propios ($K$) + recursos ajenos / créditos a medio y largo plazo ($RA$).
  * **Pasivo a corto plazo ($P_C$)**: deudas que vencen en un período breve de tiempo.

* **Ecuación fundamental del patrimonio**:

  $$
  A = D + K \qquad (\text{Activo} = \text{Recursos ajenos / Deudas} + \text{Patrimonio neto / Recursos propios})
  $$

* **Componentes habituales de los recursos propios ($K$)**:
  * **Capital Social**: aportaciones directas de los socios (en una S.A., dividido en acciones).
  * **Reservas**: beneficios retenidos en la empresa (no repartidos como dividendos) para financiar activos. *(Nota: según los apuntes clásicos del temario basados en el PGC antiguo, si había pérdidas se recogían en el activo; bajo el PGC 2007 vigente figuran en el **Patrimonio Neto $K$ con signo negativo**)*.

* **Balance anual**: estado de inventario formulado anualmente donde el total del activo coincide siempre con el total del pasivo ($A = P$).

***

## 2. Objetivo financiero y medida de la rentabilidad

### 2.1 Objetivo financiero primario

Maximizar la **riqueza de los accionistas** (es decir, **maximizar el precio de la acción** —o, si no cotiza, el precio que tendría en el mercado—), porque es operativo, los accionistas son los propietarios que eligen a la dirección y somete la gestión al juicio del mercado.

Factores determinantes:

1. **Rentabilidad frente a beneficio**: importa la relación beneficio/fondos invertidos, no el beneficio absoluto aislado.
2. **Momento temporal** en que se generan los fondos.
3. **Riesgo**: a igual rentabilidad, se prefiere menor riesgo.
4. **Endeudamiento**: las fuentes de financiación alteran el riesgo (mayor endeudamiento $\Rightarrow$ mayor riesgo).
5. **Política de dividendos**.

### 2.2 Medidas de rentabilidad y rotación

| Magnitud                                                  | Definición                                                                              | Fórmula                                                |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| **Beneficio económico / operativo / bruto ($BE$)**        | Generado por los activos de la empresa antes de intereses e impuestos.                  | —                                                      |
| **Beneficio neto ($BN$)**                                 | Beneficio para los propietarios tras deducir los intereses de las deudas ($D \cdot i$). | $BN = BE - D \cdot i$                                  |
| **Beneficio líquido ($BL$)**                              | Beneficio tras aplicar el tipo impositivo ($t$) del Impuesto de Sociedades.             | $BL = BN(1 - t)$                                       |
| **Rentabilidad económica / bruta ($RE$)**                 | Beneficio económico por cada u.m. de activo.                                            | $\displaystyle RE = \frac{BE}{A}$                      |
| **Rentabilidad financiera / neta ($RF$)**                 | Beneficio neto por cada u.m. de recursos propios aportados.                             | $\displaystyle RF = \frac{BN}{K}$                      |
| **Rentabilidad financiera después de impuestos ($RF_D$)** | Rentabilidad neta de impuestos para los accionistas.                                    | $\displaystyle RF_D = \frac{(1 - t)BN}{K} = (1 - t)RF$ |
| **Rentabilidad bruta de las ventas ($RV$)**               | Margen económico sobre el volumen de ventas ($V$).                                      | $\displaystyle RV = \frac{BE}{V}$                      |
| **Rotación del capital total ($r_T$)**                    | Veces que el capital total está contenido en las ventas.                                | $\displaystyle r_T = \frac{V}{A}$                      |

***

## 3. Equilibrio económico-financiero y Fondo de Maniobra

Debe existir correspondencia entre la **liquidez del activo** y la **exigibilidad del pasivo** para evitar el riesgo de suspensión de pagos. Siguiendo un **criterio conservador**, el activo fijo y una parte del activo circulante deben financiarse con capitales permanentes.

* **Fondo de rotación o maniobra ($FR$ o $FM$)**:

  $$
  FR = A_C - P_C = C_P - A_F
  $$

***

## 4. Ciclos de actividad y Período Medio de Maduración (PMM)

* **Ciclo largo (de amortizaciones o depreciación)**: afecta al activo fijo (maquinaria, equipos), que se consume progresivamente por uso, depreciación y obsolescencia.
* **Ciclo corto (de explotación o dinero-mercaderías-dinero)**: afecta al activo circulante y comprende cuatro fases:
  1. **Almacenamiento de primeras materias** ($a$, valorado a coste).
  2. **Fabricación** ($c$, productos semiterminados).
  3. **Almacenamiento de productos terminados / venta** ($v$, valorado a coste de factores incorporados).
  4. **Cobro a clientes** ($e$, créditos sobre clientes valorados a precio de venta).

<picture><source height="49" id="mermaid-dark-0" media="(prefers-color-scheme: dark)" srcset="data:image/svg+xml,%3csvg%20id=&#x27;mermaid-dark-0&#x27;%20width=&#x27;100%25&#x27;%20xmlns=&#x27;http://www.w3.org/2000/svg&#x27;%20style=&#x27;max-width:%201424.3125px%3b&#x27;%20viewBox=&#x27;-8%20-8%201424.3125%2049&#x27;%20role=&#x27;graphics-document%20document&#x27;%20aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-dark-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20.error-icon%7bfill:%23a44141%3b%7d%23mermaid-dark-0%20.error-text%7bfill:%23ddd%3bstroke:%23ddd%3b%7d%23mermaid-dark-0%20.edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-dark-0%20.edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-dark-0%20.edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-dark-0%20.edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-dark-0%20.edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-dark-0%20.marker%7bfill:lightgrey%3bstroke:lightgrey%3b%7d%23mermaid-dark-0%20.marker.cross%7bstroke:lightgrey%3b%7d%23mermaid-dark-0%20svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-dark-0%20.label%7bfont-family:arial%2csans-serif%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.cluster-label%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster-label%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20.label%20text%2c%23mermaid-dark-0%20span%2c%23mermaid-dark-0%20p%7bfill:%23ccc%3bcolor:%23ccc%3b%7d%23mermaid-dark-0%20.node%20rect%2c%23mermaid-dark-0%20.node%20circle%2c%23mermaid-dark-0%20.node%20ellipse%2c%23mermaid-dark-0%20.node%20polygon%2c%23mermaid-dark-0%20.node%20path%7bfill:%231f2020%3bstroke:%2381B1DB%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.flowchart-label%20text%7btext-anchor:middle%3b%7d%23mermaid-dark-0%20.node%20.katex%20path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.node%20.label%7btext-align:center%3b%7d%23mermaid-dark-0%20.node.clickable%7bcursor:pointer%3b%7d%23mermaid-dark-0%20.arrowheadPath%7bfill:lightgrey%3b%7d%23mermaid-dark-0%20.edgePath%20.path%7bstroke:lightgrey%3bstroke-width:2.0px%3b%7d%23mermaid-dark-0%20.flowchart-link%7bstroke:lightgrey%3bfill:none%3b%7d%23mermaid-dark-0%20.edgeLabel%7bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3btext-align:center%3b%7d%23mermaid-dark-0%20.edgeLabel%20rect%7bopacity:0.5%3bbackground-color:hsl(0%2c%200%25%2c%2034.4117647059%25)%3bfill:hsl(0%2c%200%25%2c%2034.4117647059%25)%3b%7d%23mermaid-dark-0%20.labelBkg%7bbackground-color:rgba(87.75%2c%2087.75%2c%2087.75%2c%200.5)%3b%7d%23mermaid-dark-0%20.cluster%20rect%7bfill:hsl(180%2c%201.5873015873%25%2c%2028.3529411765%25)%3bstroke:rgba(255%2c%20255%2c%20255%2c%200.25)%3bstroke-width:1px%3b%7d%23mermaid-dark-0%20.cluster%20text%7bfill:%23F9FFFE%3b%7d%23mermaid-dark-0%20.cluster%20span%2c%23mermaid-dark-0%20p%7bcolor:%23F9FFFE%3b%7d%23mermaid-dark-0%20div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(20%2c%201.5873015873%25%2c%2012.3529411765%25)%3bborder:1px%20solid%20rgba(255%2c%20255%2c%20255%2c%200.25)%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-dark-0%20.flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23ccc%3b%7d%23mermaid-dark-0%20:root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;6&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%200%20L%2010%205%20L%200%2010%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-pointStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;4.5&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;12&#x27;%20markerHeight=&#x27;12&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%200%205%20L%2010%2010%20L%2010%200%20z&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleEnd&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;11&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-circleStart&#x27;%20class=&#x27;marker%20flowchart&#x27;%20viewBox=&#x27;0%200%2010%2010&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3ccircle%20cx=&#x27;5&#x27;%20cy=&#x27;5&#x27;%20r=&#x27;5&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%201%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossEnd&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;12&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cmarker%20id=&#x27;mermaid-dark-0_flowchart-crossStart&#x27;%20class=&#x27;marker%20cross%20flowchart&#x27;%20viewBox=&#x27;0%200%2011%2011&#x27;%20refX=&#x27;-1&#x27;%20refY=&#x27;5.2&#x27;%20markerUnits=&#x27;userSpaceOnUse&#x27;%20markerWidth=&#x27;11&#x27;%20markerHeight=&#x27;11&#x27;%20orient=&#x27;auto&#x27;%3e%3cpath%20d=&#x27;M%201%2c1%20l%209%2c9%20M%2010%2c1%20l%20-9%2c9&#x27;%20class=&#x27;arrowMarkerPath&#x27;%20style=&#x27;stroke-width:%202%3b%20stroke-dasharray:%201%2c%200%3b&#x27;/%3e%3c/marker%3e%3cg%20class=&#x27;root&#x27;%3e%3cg%20class=&#x27;clusters&#x27;/%3e%3cg%20class=&#x27;edgePaths&#x27;%3e%3cpath%20d=&#x27;M108.359%2c16.5L112.526%2c16.5C116.693%2c16.5%2c125.026%2c16.5%2c132.476%2c16.5C139.926%2c16.5%2c146.493%2c16.5%2c149.776%2c16.5L153.059%2c16.5&#x27;%20id=&#x27;L-M-A-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-M%20LE-A&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M287.766%2c16.5L300.009%2c16.5C312.253%2c16.5%2c336.74%2c16.5%2c360.343%2c16.5C383.947%2c16.5%2c406.667%2c16.5%2c418.027%2c16.5L429.388%2c16.5&#x27;%20id=&#x27;L-A-C-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-A%20LE-C&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M610.641%2c16.5L621.996%2c16.5C633.352%2c16.5%2c656.063%2c16.5%2c677.89%2c16.5C699.718%2c16.5%2c720.662%2c16.5%2c731.134%2c16.5L741.606%2c16.5&#x27;%20id=&#x27;L-C-V-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-C%20LE-V&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M871.859%2c16.5L885.44%2c16.5C899.021%2c16.5%2c926.182%2c16.5%2c952.46%2c16.5C978.739%2c16.5%2c1004.133%2c16.5%2c1016.831%2c16.5L1029.528%2c16.5&#x27;%20id=&#x27;L-V-E-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-V%20LE-E&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3cpath%20d=&#x27;M1184.109%2c16.5L1191.908%2c16.5C1199.706%2c16.5%2c1215.302%2c16.5%2c1230.015%2c16.5C1244.728%2c16.5%2c1258.558%2c16.5%2c1265.473%2c16.5L1272.388%2c16.5&#x27;%20id=&#x27;L-E-Cob-0&#x27;%20class=&#x27;edge-thickness-normal%20edge-pattern-solid%20flowchart-link%20LS-E%20LE-Cob&#x27;%20style=&#x27;fill:none%3b&#x27;%20marker-end=&#x27;url(%23mermaid-dark-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg%20class=&#x27;edgeLabels&#x27;%3e%3cg%20class=&#x27;edgeLabel&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(0%2c%200)&#x27;%3e%3cforeignObject%20width=&#x27;0&#x27;%20height=&#x27;0&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(361.2265625%2c%2016.5)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-48.4609375%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;96.921875&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eConsumo%20MP%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(678.7734375%2c%2016.5)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-43.1328125%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;86.265625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eTerminaci%c3%b3n%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(953.34375%2c%2016.5)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-56.484375%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;112.96875&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eVenta%20a%20clientes%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;edgeLabel&#x27;%20transform=&#x27;translate(1230.8984375%2c%2016.5)&#x27;%3e%3cg%20class=&#x27;label&#x27;%20transform=&#x27;translate(-21.7890625%2c%20-9)&#x27;%3e%3cforeignObject%20width=&#x27;43.578125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;edgeLabel&#x27;%3eCobro%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;nodes&#x27;%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-M-0&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;M&#x27;%20transform=&#x27;translate(54.1796875%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-54.1796875&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;108.359375&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-46.6796875%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;93.359375&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eCompras%20MP%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-A-1&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;A&#x27;%20transform=&#x27;translate(223.0625%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-64.703125&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;129.40625&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-57.203125%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;114.40625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eAlmac%c3%a9n%20MP%20(a)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-C-3&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;C&#x27;%20transform=&#x27;translate(522.6640625%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-87.9765625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;175.953125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-80.4765625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;160.953125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eProductos%20en%20curso%20(c)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-V-5&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;V&#x27;%20transform=&#x27;translate(809.3828125%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-62.4765625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;124.953125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-54.9765625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;109.953125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eAlmac%c3%a9n%20PT%20(v)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-E-7&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;E&#x27;%20transform=&#x27;translate(1109.46875%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-74.640625&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;149.28125&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-67.140625%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;134.28125&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eCr%c3%a9dito%20clientes%20(e)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg%20class=&#x27;node%20default%20default%20flowchart-label&#x27;%20id=&#x27;flowchart-Cob-9&#x27;%20data-node=&#x27;true&#x27;%20data-id=&#x27;Cob&#x27;%20transform=&#x27;translate(1343%2c%2016.5)&#x27;%3e%3crect%20class=&#x27;basic%20label-container&#x27;%20style=&#x27;&#x27;%20rx=&#x27;0&#x27;%20ry=&#x27;0&#x27;%20x=&#x27;-65.3125&#x27;%20y=&#x27;-16.5&#x27;%20width=&#x27;130.625&#x27;%20height=&#x27;33&#x27;/%3e%3cg%20class=&#x27;label&#x27;%20style=&#x27;&#x27;%20transform=&#x27;translate(-57.8125%2c%20-9)&#x27;%3e%3crect/%3e%3cforeignObject%20width=&#x27;115.625&#x27;%20height=&#x27;18&#x27;%3e%3cdiv%20xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27;%20style=&#x27;display:%20inline-block%3b%20white-space:%20nowrap%3b&#x27;%3e%3cspan%20class=&#x27;nodeLabel&#x27;%3eCobro%20a%20clientes%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="1424.3125" /><img alt="" height="49" id="mermaid-0" src="data:image/svg+xml,%3csvg id=&#x27;mermaid-0&#x27; width=&#x27;100%25&#x27; xmlns=&#x27;http://www.w3.org/2000/svg&#x27; style=&#x27;max-width: 1424.3125px%3b&#x27; viewBox=&#x27;-8 -8 1424.3125 49&#x27; role=&#x27;graphics-document document&#x27; aria-roledescription=&#x27;flowchart-v2&#x27;%3e%3cstyle%3e%23mermaid-0%7bfont-family:arial%2csans-serif%3bfont-size:16px%3bfill:%23333%3b%7d%23mermaid-0 .error-icon%7bfill:%23552222%3b%7d%23mermaid-0 .error-text%7bfill:%23552222%3bstroke:%23552222%3b%7d%23mermaid-0 .edge-thickness-normal%7bstroke-width:2px%3b%7d%23mermaid-0 .edge-thickness-thick%7bstroke-width:3.5px%3b%7d%23mermaid-0 .edge-pattern-solid%7bstroke-dasharray:0%3b%7d%23mermaid-0 .edge-pattern-dashed%7bstroke-dasharray:3%3b%7d%23mermaid-0 .edge-pattern-dotted%7bstroke-dasharray:2%3b%7d%23mermaid-0 .marker%7bfill:%23333333%3bstroke:%23333333%3b%7d%23mermaid-0 .marker.cross%7bstroke:%23333333%3b%7d%23mermaid-0 svg%7bfont-family:arial%2csans-serif%3bfont-size:16px%3b%7d%23mermaid-0 .label%7bfont-family:arial%2csans-serif%3bcolor:%23333%3b%7d%23mermaid-0 .cluster-label text%7bfill:%23333%3b%7d%23mermaid-0 .cluster-label span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 .label text%2c%23mermaid-0 span%2c%23mermaid-0 p%7bfill:%23333%3bcolor:%23333%3b%7d%23mermaid-0 .node rect%2c%23mermaid-0 .node circle%2c%23mermaid-0 .node ellipse%2c%23mermaid-0 .node polygon%2c%23mermaid-0 .node path%7bfill:%23ECECFF%3bstroke:%239370DB%3bstroke-width:1px%3b%7d%23mermaid-0 .flowchart-label text%7btext-anchor:middle%3b%7d%23mermaid-0 .node .katex path%7bfill:black%3bstroke:black%3bstroke-width:1px%3b%7d%23mermaid-0 .node .label%7btext-align:center%3b%7d%23mermaid-0 .node.clickable%7bcursor:pointer%3b%7d%23mermaid-0 .arrowheadPath%7bfill:%23333333%3b%7d%23mermaid-0 .edgePath .path%7bstroke:%23333333%3bstroke-width:2.0px%3b%7d%23mermaid-0 .flowchart-link%7bstroke:%23333333%3bfill:none%3b%7d%23mermaid-0 .edgeLabel%7bbackground-color:%23e8e8e8%3btext-align:center%3b%7d%23mermaid-0 .edgeLabel rect%7bopacity:0.5%3bbackground-color:%23e8e8e8%3bfill:%23e8e8e8%3b%7d%23mermaid-0 .labelBkg%7bbackground-color:rgba(232%2c 232%2c 232%2c 0.5)%3b%7d%23mermaid-0 .cluster rect%7bfill:%23ffffde%3bstroke:%23aaaa33%3bstroke-width:1px%3b%7d%23mermaid-0 .cluster text%7bfill:%23333%3b%7d%23mermaid-0 .cluster span%2c%23mermaid-0 p%7bcolor:%23333%3b%7d%23mermaid-0 div.mermaidTooltip%7bposition:absolute%3btext-align:center%3bmax-width:200px%3bpadding:2px%3bfont-family:arial%2csans-serif%3bfont-size:12px%3bbackground:hsl(80%2c 100%25%2c 96.2745098039%25)%3bborder:1px solid %23aaaa33%3bborder-radius:2px%3bpointer-events:none%3bz-index:100%3b%7d%23mermaid-0 .flowchartTitleText%7btext-anchor:middle%3bfont-size:18px%3bfill:%23333%3b%7d%23mermaid-0 :root%7b--mermaid-font-family:arial%2csans-serif%3b%7d%3c/style%3e%3cg%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;6&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 0 L 10 5 L 0 10 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-pointStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;4.5&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;12&#x27; markerHeight=&#x27;12&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 0 5 L 10 10 L 10 0 z&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleEnd&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;11&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-circleStart&#x27; class=&#x27;marker flowchart&#x27; viewBox=&#x27;0 0 10 10&#x27; refX=&#x27;-1&#x27; refY=&#x27;5&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3ccircle cx=&#x27;5&#x27; cy=&#x27;5&#x27; r=&#x27;5&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 1%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossEnd&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;12&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cmarker id=&#x27;mermaid-0_flowchart-crossStart&#x27; class=&#x27;marker cross flowchart&#x27; viewBox=&#x27;0 0 11 11&#x27; refX=&#x27;-1&#x27; refY=&#x27;5.2&#x27; markerUnits=&#x27;userSpaceOnUse&#x27; markerWidth=&#x27;11&#x27; markerHeight=&#x27;11&#x27; orient=&#x27;auto&#x27;%3e%3cpath d=&#x27;M 1%2c1 l 9%2c9 M 10%2c1 l -9%2c9&#x27; class=&#x27;arrowMarkerPath&#x27; style=&#x27;stroke-width: 2%3b stroke-dasharray: 1%2c 0%3b&#x27;/%3e%3c/marker%3e%3cg class=&#x27;root&#x27;%3e%3cg class=&#x27;clusters&#x27;/%3e%3cg class=&#x27;edgePaths&#x27;%3e%3cpath d=&#x27;M108.359%2c16.5L112.526%2c16.5C116.693%2c16.5%2c125.026%2c16.5%2c132.476%2c16.5C139.926%2c16.5%2c146.493%2c16.5%2c149.776%2c16.5L153.059%2c16.5&#x27; id=&#x27;L-M-A-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-M LE-A&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M287.766%2c16.5L300.009%2c16.5C312.253%2c16.5%2c336.74%2c16.5%2c360.343%2c16.5C383.947%2c16.5%2c406.667%2c16.5%2c418.027%2c16.5L429.388%2c16.5&#x27; id=&#x27;L-A-C-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-A LE-C&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M610.641%2c16.5L621.996%2c16.5C633.352%2c16.5%2c656.063%2c16.5%2c677.89%2c16.5C699.718%2c16.5%2c720.662%2c16.5%2c731.134%2c16.5L741.606%2c16.5&#x27; id=&#x27;L-C-V-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-C LE-V&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M871.859%2c16.5L885.44%2c16.5C899.021%2c16.5%2c926.182%2c16.5%2c952.46%2c16.5C978.739%2c16.5%2c1004.133%2c16.5%2c1016.831%2c16.5L1029.528%2c16.5&#x27; id=&#x27;L-V-E-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-V LE-E&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3cpath d=&#x27;M1184.109%2c16.5L1191.908%2c16.5C1199.706%2c16.5%2c1215.302%2c16.5%2c1230.015%2c16.5C1244.728%2c16.5%2c1258.558%2c16.5%2c1265.473%2c16.5L1272.388%2c16.5&#x27; id=&#x27;L-E-Cob-0&#x27; class=&#x27;edge-thickness-normal edge-pattern-solid flowchart-link LS-E LE-Cob&#x27; style=&#x27;fill:none%3b&#x27; marker-end=&#x27;url(%23mermaid-0_flowchart-pointEnd)&#x27;/%3e%3c/g%3e%3cg class=&#x27;edgeLabels&#x27;%3e%3cg class=&#x27;edgeLabel&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(0%2c 0)&#x27;%3e%3cforeignObject width=&#x27;0&#x27; height=&#x27;0&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3e%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(361.2265625%2c 16.5)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-48.4609375%2c -9)&#x27;%3e%3cforeignObject width=&#x27;96.921875&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eConsumo MP%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(678.7734375%2c 16.5)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-43.1328125%2c -9)&#x27;%3e%3cforeignObject width=&#x27;86.265625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eTerminaci%c3%b3n%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(953.34375%2c 16.5)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-56.484375%2c -9)&#x27;%3e%3cforeignObject width=&#x27;112.96875&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eVenta a clientes%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;edgeLabel&#x27; transform=&#x27;translate(1230.8984375%2c 16.5)&#x27;%3e%3cg class=&#x27;label&#x27; transform=&#x27;translate(-21.7890625%2c -9)&#x27;%3e%3cforeignObject width=&#x27;43.578125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;edgeLabel&#x27;%3eCobro%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;nodes&#x27;%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-M-0&#x27; data-node=&#x27;true&#x27; data-id=&#x27;M&#x27; transform=&#x27;translate(54.1796875%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-54.1796875&#x27; y=&#x27;-16.5&#x27; width=&#x27;108.359375&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-46.6796875%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;93.359375&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eCompras MP%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-A-1&#x27; data-node=&#x27;true&#x27; data-id=&#x27;A&#x27; transform=&#x27;translate(223.0625%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-64.703125&#x27; y=&#x27;-16.5&#x27; width=&#x27;129.40625&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-57.203125%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;114.40625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eAlmac%c3%a9n MP (a)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-C-3&#x27; data-node=&#x27;true&#x27; data-id=&#x27;C&#x27; transform=&#x27;translate(522.6640625%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-87.9765625&#x27; y=&#x27;-16.5&#x27; width=&#x27;175.953125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-80.4765625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;160.953125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eProductos en curso (c)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-V-5&#x27; data-node=&#x27;true&#x27; data-id=&#x27;V&#x27; transform=&#x27;translate(809.3828125%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-62.4765625&#x27; y=&#x27;-16.5&#x27; width=&#x27;124.953125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-54.9765625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;109.953125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eAlmac%c3%a9n PT (v)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-E-7&#x27; data-node=&#x27;true&#x27; data-id=&#x27;E&#x27; transform=&#x27;translate(1109.46875%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-74.640625&#x27; y=&#x27;-16.5&#x27; width=&#x27;149.28125&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-67.140625%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;134.28125&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eCr%c3%a9dito clientes (e)%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3cg class=&#x27;node default default flowchart-label&#x27; id=&#x27;flowchart-Cob-9&#x27; data-node=&#x27;true&#x27; data-id=&#x27;Cob&#x27; transform=&#x27;translate(1343%2c 16.5)&#x27;%3e%3crect class=&#x27;basic label-container&#x27; style=&#x27;&#x27; rx=&#x27;0&#x27; ry=&#x27;0&#x27; x=&#x27;-65.3125&#x27; y=&#x27;-16.5&#x27; width=&#x27;130.625&#x27; height=&#x27;33&#x27;/%3e%3cg class=&#x27;label&#x27; style=&#x27;&#x27; transform=&#x27;translate(-57.8125%2c -9)&#x27;%3e%3crect/%3e%3cforeignObject width=&#x27;115.625&#x27; height=&#x27;18&#x27;%3e%3cdiv xmlns=&#x27;http://www.w3.org/1999/xhtml&#x27; style=&#x27;display: inline-block%3b white-space: nowrap%3b&#x27;%3e%3cspan class=&#x27;nodeLabel&#x27;%3eCobro a clientes%3c/span%3e%3c/div%3e%3c/foreignObject%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" width="1424.3125" /></picture>

*(Ojo con la reutilización de símbolos en este bloque respecto al balance y ratios: aquí $A$ = consumo anual de MP, $V$ = ventas a coste y $E$ = ventas a precio de venta).*

### 4.1 Período Medio de Maduración Económico ($PM$)

| Subperíodo             | Magnitudes                                                     | Rotación anual ($n$) | Duración media (días)                       |
| ---------------------- | -------------------------------------------------------------- | -------------------- | ------------------------------------------- |
| **Almacenamiento MP**  | Consumo anual $A$, stock medio $a$                             | $n_a = \frac{A}{a}$  | $PM_a = \frac{365}{n_a} = \frac{365\,a}{A}$ |
| **Fabricación**        | Coste producción anual $C$, stock medio en curso $c$           | $n_c = \frac{C}{c}$  | $PM_c = \frac{365}{n_c} = \frac{365\,c}{C}$ |
| **Venta (Almacén PT)** | Ventas anuales a coste $V$, stock medio PT $v$                 | $n_v = \frac{V}{v}$  | $PM_v = \frac{365}{n_v} = \frac{365\,v}{V}$ |
| **Cobro a clientes**   | Ventas anuales a precio de venta $E$, saldo medio clientes $e$ | $n_e = \frac{E}{e}$  | $PM_e = \frac{365}{n_e} = \frac{365\,e}{E}$ |

$$
PM = PM_a + PM_c + PM_v + PM_e = 365\left(\frac{a}{A} + \frac{c}{C} + \frac{v}{V} + \frac{e}{E}\right)
$$

### 4.2 Período Medio de Maduración Financiero ($PMF$)

Si anualmente se compran $P$ u.m. de materias primas y el saldo medio con proveedores es $p$ u.m., la rotación de pagos es $n_p = \frac{P}{p}$ y el **período medio de pago** es $PM_p = \frac{365}{n_p} = \frac{365\,p}{P}$.

$$
PMF = PM - PM_p = 365\left(\frac{a}{A} + \frac{c}{C} + \frac{v}{V} + \frac{e}{E} - \frac{p}{P}\right)
$$

***

## 5. El fondo de maniobra mínimo

### 5.1 Modelo analítico

Si $t$ es la tesorería media necesaria:

$$
FM = A_C - P_C = t + a + c + v + e - p = t + \frac{A}{365}PM_a + \frac{C}{365}PM_c + \frac{V}{365}PM_v + \frac{E}{365}PM_e - \frac{P}{365}PM_p
$$

Si el consumo anual de MP coincide con las compras ($A = P$):

$$
FM = t + \frac{A}{365}(PM_a - PM_p) + \frac{C}{365}PM_c + \frac{V}{365}PM_v + \frac{E}{365}PM_e
$$

### 5.2 Modelo sintético

Sea $k$ el coste medio diario: $k = s \cdot p_s + m \cdot p_m + g \cdot p_g$ (consumos diarios y precios unitarios de materias primas $s$, mano de obra $m$ y gastos generales $g$), y sean $x_s, x_m, x_g$ sus períodos medios de pago:

* $A_C = PM \cdot k = PM\cdot(s\,p_s + m\,p_m + g\,p_g)$
* $P_C = x_s\,s\,p_s + x_m\,m\,p_m + x_g\,g\,p_g$

$$
FM = A_C - P_C = s\,p_s(PM - x_s) + m\,p_m(PM - x_m) + g\,p_g(PM - x_g)
$$

***

## 6. El punto muerto (umbral de rentabilidad)

El **punto muerto** ($X$) es el volumen de ventas que hace el beneficio operativo nulo ($BE = 0$) y a partir del cual comienza a ser positivo.

* Ingresos: $I = V \cdot p$
* Costes no financieros: $C = V \cdot c_v + C_F$
* Beneficio operativo: $BE = V \cdot p - V \cdot c_v - C_F$

$$
X = \frac{C_F}{p - c_v}
$$

* **Margen bruto unitario (o sobre costes variables)**: $m = p - c_v$.
* **Margen de seguridad**: diferencia entre las ventas previstas y el punto muerto ($V_{\text{prev}} - X$).

***

## 7. Ratios financieros y Método Dupont

### 7.1 Ratios de situación

Miden la distribución proporcional de las masas patrimoniales:

* **Relativos al activo**: $A_C/A$, $A_F/A$, $T/A$, $R/A$, $E/A$, etc.
* **Relativos al pasivo**: $P_C/P$, $RA/P$, $K/P$, $C_P/P$, etc.
* **Ratios de síntesis**:

| Categoría                       | Ratio                                  | Fórmula                            |
| ------------------------------- | -------------------------------------- | ---------------------------------- |
| **Equilibrio financiero a c/p** | Ratio de liquidez                      | $\displaystyle \frac{A_C}{P_C}$    |
|                                 | Ratio de tesorería inmediata           | $\displaystyle \frac{T}{P_C}$      |
|                                 | Ratio de tesorería ordinaria           | $\displaystyle \frac{T + R}{P_C}$  |
| **Equilibrio financiero a l/p** | Ratio de capital propio inmovilizado   | $\displaystyle \frac{A_F - RA}{K}$ |
|                                 | Ratio de capital propio en circulante  | $\displaystyle \frac{FR}{K}$       |
|                                 | Ratio de garantía                      | $\displaystyle \frac{A}{D}$        |
|                                 | Ratio de financiación del inmovilizado | $\displaystyle \frac{C_P}{A_F}$    |
| **Apalancamiento**              | Ratio de endeudamiento a corto plazo   | $\displaystyle \frac{P_C}{K}$      |
|                                 | Ratio de endeudamiento a largo plazo   | $\displaystyle \frac{RA}{K}$       |
|                                 | Ratio de endeudamiento total           | $\displaystyle \frac{D}{K}$        |

### 7.2 Ratios de rotación

Miden cuántas veces está contenida cada masa patrimonial en la cifra de negocios ($V$) o en el coste correspondiente:

| Ratio                                       | Fórmula         | Ratio                                 | Fórmula                     |
| ------------------------------------------- | --------------- | ------------------------------------- | --------------------------- |
| **Rotación del activo total**               | $\frac{V}{A}$   | **Rotación de existencias**           | $\frac{C}{E}$               |
| **Rotación del activo fijo**                | $\frac{V}{A_F}$ | **Rotación de capitales permanentes** | $\frac{V}{C_P}$             |
| **Rotación del activo circulante**          | $\frac{V}{A_C}$ | **Rotación de capitales propios**     | $\frac{V}{K}$               |
| **Rotación de clientes y efectos a cobrar** | $\frac{V}{e}$   | **Rotación de capitales totales**     | $\frac{V}{P} = \frac{V}{A}$ |

### 7.3 Método Dupont

Descompone multiplicativamente la rentabilidad en margen, rotación y apalancamiento:

1. **Rentabilidad económica ($RE$) y neta de los capitales totales ($RT$)**:

   $$
   RE = \frac{BE}{P} = \frac{BE}{A} = \frac{BE}{V} \cdot \frac{V}{A}, \qquad RT = \frac{BN}{A} = \frac{BN}{V} \cdot \frac{V}{A}
   $$

2. **Rentabilidad financiera ($RF$)**:

   $$
   RF = \frac{BN}{K} = \frac{BN}{V} \cdot \frac{V}{A} \cdot \frac{A}{K}
   $$

   donde $\frac{A}{K}$ mide el **grado de endeudamiento**:

   $$
   \frac{A}{K} = \frac{P}{K} = \frac{D + K}{K} = \frac{D}{K} + 1
   $$
