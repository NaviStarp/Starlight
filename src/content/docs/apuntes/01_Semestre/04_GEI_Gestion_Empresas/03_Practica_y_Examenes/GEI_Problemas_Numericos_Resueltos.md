---
title: 16 Problemas Numéricos Resueltos — Gestión de Empresas Informáticas (GEI)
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
  - problemas
  - examen
---

# 📝 16 Problemas Numéricos Resueltos Tipo Test (GEI)

> 🗺️ [MOC](/apuntes/01_semestre/04_gei_gestion_empresas/00_moc_gei) · ⚡ [Guía Rápida](/apuntes/01_semestre/04_gei_gestion_empresas/02_repaso_y_chuletas/gei_guia_rapida_examen) · *(Sin formulario en examen; usa calculadora no programable).*

***

## Bloque I · Decisiones, Probabilidad y PERT (Temas 4–5)

### P1 · Juego rectangular (punto de silla)

Matriz de pagos para el jugador A (filas): `[(4, 2, 6), (1, 0, 5), (3, 1, 2)]`.

* Mínimos por fila (`maximin`): `2`, `0`, `1` $\implies \max = \mathbf{2}$ (fila 1).
* Máximos por columna (`minimax`): `4`, **`2`**, `6` $\implies \min = \mathbf{2}$ (col. 2).
* Como $\text{maximin} = \text{minimax} = \mathbf{2}$: existe **punto de silla en `(1, 2)`**, valor del juego = **2**.

### P2 · Teorema de Bayes y Normal

Dos máquinas: $M_1$ produce 60% (3% defect.), $M_2$ produce 40% (5% defect.). Se elige una pieza defectuosa ($D$):
$P(M_2 \mid D) = \frac{0{,}40\cdot 0{,}05}{0{,}60\cdot 0{,}03 + 0{,}40\cdot 0{,}05} = \frac{0{,}020}{0{,}018 + 0{,}020} = \frac{0{,}020}{0{,}038} \approx \mathbf{52{,}63\%}$

### P3 · Árbol de decisión (VEI, VENI, VEIP)

Alternativa $A_1$: beneficio `100` si $S_1$ ($p=0{,}6$), `-20` si $S_2$ ($p=0{,}4$). Alternativa $A_2$: beneficio seguro `20`.

* $VE(A_1) = 0{,}6(100) + 0{,}4(-20) = 52$; $VE(A_2) = 20 \implies$ sin información elegimos **$A_1$ (`52`)**.
* Con información perfecta: $VEIP_{\text{con}} = 0{,}6(100) + 0{,}4(20) = 68$.
* **VEIP** (máximo a pagar por información) $= 68 - 52 = \mathbf{16}$.

### P4 · PERT Incertidumbre (Beta) y PERT-Coste

Actividad crítica con $t_o = 2$, $t_n = 5$, $t_p = 14$:
$E = \frac{2 + 4(5) + 14}{6} = \mathbf{6}, \qquad \sigma^2 = \left(\frac{14 - 2}{6}\right)^2 = \mathbf{4} \implies \sigma = 2$

* Si el coste normal es `c_n = 1000` ($t_n = 6$) y el extremo `c_e = 1600` ($t_e = 4$):
  $\text{Coef. costes} = \frac{1600 - 1000}{6 - 4} = \mathbf{300\ €/día}$

***

## Bloque II · Finanzas (Temas 6–8)

### P5 · Rentabilidad y Apalancamiento Financiero

$A = 1000$, $D = 400$ (interés $i = 7\%$), $K = 600$, $BE = 150$, $t = 25\%$:

* $RE = 150/1000 = \mathbf{15\%}$ (como $RE > i$, apalancamiento **positivo**).
* $RF = 0{,}15 + (0{,}15 - 0{,}07)\frac{400}{600} = \mathbf{20{,}33\%}$ *(comprobación: $BN = 150 - 28 = 122 \implies 122/600 = 20{,}33\%$)*.
* $RF_D = (1 - 0{,}25)\cdot 20{,}33\% = \mathbf{15{,}25\%}$.

### P6 · PMM / PMF y Punto Muerto (año `365 días`)

* $PM_a=20, PM_c=10, PM_v=15, PM_e=30, PM_p=25 \implies PM = 75\text{ d}$, $PMF = 75 - 25 = \mathbf{50\text{ d}}$.
* Si $C_F = 12\,000\,€$, $p = 50\,€$, $c_v = 30\,€$: $X = \dfrac{12\,000}{50 - 30} = \mathbf{600\text{ uds.}}$ (`30 000 €`).

### P7 · VAN, TIR y Cotas de $r$

Inversión $A = 1000$, $Q_1 = 600$, $Q_2 = 600$, $k = 10\%$:

* $VAN = -1000 + \frac{600}{1{,}1} + \frac{600}{1{,}21} = -1000 + 545{,}45 + 495{,}87 = \mathbf{+41{,}32\,€}$.
* $S = 1200$, $M = 1(600) + 2(600) = 1800$, $D = 600/1 + 600/2 = 900$:
  * $r^* = (1200/1000)^{1200/1800} - 1 = 1{,}2^{2/3} - 1 = \mathbf{12{,}92\%}$.
  * $r^{**} = (1200/1000)^{900/1200} - 1 = 1{,}2^{3/4} - 1 = \mathbf{14{,}65\%}$. *(TIR real $= 13{,}07\%$, dentro de `[12,92%, 14,65%]`!).*

### P8 · Préstamo Francés, Efecto Fiscal, Inflación y WACC

* **Préstamo francés** $A = 10\,000\,€$, $n = 4$ años, $i = 8\%$:
  $Q = 10\,000 \cdot \frac{0{,}08}{1 - (1{,}08)^{-4}} = \mathbf{3\,019{,}21\,€/año}$
  *(Año 1: interés $= 800{,}00\,€$, amortización $= 2\,219{,}21\,€$).*
* **Coste neto con $t=25\%$:** $k_i' = 0{,}08(1-0{,}25) = \mathbf{6\%}$. **Coste real** con inflación $g=2\%$: $k_R = \frac{0{,}08 - 0{,}02}{1{,}02} = \mathbf{5{,}88\%}$.
* **WACC** ($S=600, k_e=12\%, B=400, k_i'=6\%$): $k_0 = \frac{0{,}12(600)+0{,}06(400)}{1000} = \mathbf{9{,}6\%}$.

***

## Bloque III · Producción y Logística (Temas 9–11)

### P9 · Desviaciones en Costes (Tema 9)

Estándar: $x_s = 2\text{ kg/u.}$, $f_s = 5\text{ €/kg}$. Real ($P_r = 100\text{ u.}$): $x_r = 2{,}2\text{ kg/u.}$ ($F_r = 220\text{ kg}$), $f_r = 4{,}8\text{ €/kg}$:

* $DE = (4{,}8 - 5) \cdot 220 = \mathbf{-44\,€}$ (*favorable*).
* $DQ = (2{,}2 - 2) \cdot 100 \cdot 5 = \mathbf{+100\,€}$ (*desfavorable*).
* Total $DT = -44 + 100 = \mathbf{+56\,€}$ (*desfavorable*).

### P10 · VANC y Amortización Decreciente

* Equipo con $VAN = 1000\,€$, $n = 3$ años, $k = 10\%$: $VANC = 1000 \cdot \frac{1{,}1^3}{1{,}1^3 - 1} = \mathbf{4\,021{,}15\,€}$.
* **Dígitos decrecientes** ($V_0 = 1000, V_r = 100, n = 3 \implies M = 900$):
  $A_1 = \frac{2(3)}{3\cdot 4}\cdot 900 = \mathbf{450\,€}$; $A_2 = \mathbf{300\,€}$; $A_3 = \mathbf{150\,€}$.

### P11 · Incentivos (Halsey / Rowan) y Localización

Tiempo asignado $T = 10\text{ h}$, tiempo real $t = 8\text{ h}$, salario $s_0 = 10\text{ €/h}$, $m = 2$:

* **Halsey:** $10(8) + \frac{10}{2}(10 - 8) = \mathbf{90\,€}$.
* **Rowan:** $10(8) + 10\cdot \frac{8}{10}(10 - 8) = \mathbf{96\,€}$.
* **Localización (aditivo):** pesos $W=(0{,}6,\ 0{,}4)$; sitio A puntúa `(8, 5)` → $0{,}6(8)+0{,}4(5) = \mathbf{6{,}8}$.

### P12 · Wilson (EOQ) con coste financiero y stock probabilístico (`360 días`)

$k = 100\,€$, $q = 7200\text{ u./año}$, $a = 2\,€$, $i = 10\%$, $P = 20\,€$ ($\implies g = 2 + 0{,}1\cdot 20 = 4\,€$):

* $Q^* = \sqrt{\dfrac{2(100)(7200)}{4}} = \mathbf{600\text{ u.}}$ · $N = 7200/600 = \mathbf{12\text{ pedidos/año}}$ · $T = 360/12 = \mathbf{30\text{ días}}$.
* $C_T = 4(300) + 100(12) = \mathbf{2\,400\,€}$ ($C_P = C_R = 1200\,€$).
* **Stock de seguridad** ($\sigma_L = 20$, nivel servicio 95% $\implies z_\alpha = 1{,}645$): $S_s = 1{,}645\cdot 20 = \mathbf{32{,}9 \approx 33\text{ u.}}$.

***

## Bloque IV · Marketing (Temas 12–14)

### P13 · Óptimo a corto plazo (elasticidad)

$c_v = 20\,€$, elasticidad-precio $l_p = 3$, demanda $q = 1000$, elasticidad publicidad $l_A = 0{,}1$:

* $p_{\text{opt}} = \dfrac{3}{3 - 1}\cdot 20 = \mathbf{30\,€}$.
* $A_{\text{opt}} = (30 - 20)\cdot 1000 \cdot 0{,}1 = \mathbf{1\,000\,€}$.

### P14 · Afijación Muestral Estratificada ($n = 100$, $N = 1000$)

Estrato 1: $N_1 = 600, S_1 = 10$; Estrato 2: $N_2 = 400, S_2 = 20$:

* **Proporcional:** $n_1 = 60,\ n_2 = 40$.
* **Óptima:** $N_1 S_1 = 6000$, $N_2 S_2 = 8000$ (suma `14 000`) $\implies n_1 = 100\cdot \frac{6}{14} \approx \mathbf{43}$, $n_2 \approx \mathbf{57}$.

### P15 · ANOVA ($F$)

Grupo 1: `[10, 12, 14]` ($\bar y_1 = 12$); Grupo 2: `[16, 18, 20]` ($\bar y_2 = 18$); media general $\bar y = 15$ ($N = 6, m = 2$):

* $D_T = (25+9+1+1+9+25) = \mathbf{70}$.
* $D_f = 3(12-15)^2 + 3(18-15)^2 = \mathbf{54}$.
* $D_r = (4+0+4) + (4+0+4) = \mathbf{16}$ *(comprobación: $54 + 16 = 70$)*.
* $F = \dfrac{54 / (2 - 1)}{16 / (6 - 2)} = \dfrac{54}{4} = \mathbf{13{,}5}$.

### P16 · Discriminación de Precios, Audiencia Neta y OPR

* **Discriminación** ($c' = 20$, $e_1 = 2$, $e_2 = 4$):
  $p_1 = \frac{20}{1 - 1/2} = \mathbf{40\,€}, \qquad p_2 = \frac{20}{1 - 1/4} = \mathbf{26{,}67\,€}$
* **Audiencia neta** ($n_1=400, n_2=350, n_3=300, n_{12}=120, n_{13}=100, n_{23}=80, n_{123}=40$):
  $n = 400+350+300 - 120 - 100 - 80 + 40 = \mathbf{790}$
* **OPR** ($P = 80$, $R = 100$, $O = 100$; como $P < R$): $OPR = 60\cdot \dfrac{80 + 100}{100} = \mathbf{108\%}$.
