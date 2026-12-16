---
title: Guía Rápida de Examen — Gestión de Empresas Informáticas (GEI)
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
  - formulario
  - examen
---

# ⚡ Guía Rápida de Examen (GEI) — Fórmulas y Reglas Clave

:::note[Estructura del examen]
Test de 20 preguntas (~50% teoría, ~50% problemas numéricos), 120 min. Acierto $+0.5$, Fallo $-0.15$, Blanco $0$. Mínimo $5.6$.
:::

***

## 1. Decisiones, Bayes, Información y PERT (Temas 4–5)

### Criterios en incertidumbre estructurada

* **Descarta primero estrategias dominadas** (peores que otra en todos los estados).
* **Laplace**: media aritmética ($\max$ si beneficios, $\min$ si costes).
* **Optimista**: $\text{maxi-max}$ (beneficios) / $\text{mini-min}$ (costes).
* **Wald (pesimista)**: $\text{maxi-min}$ (beneficios) / $\text{mini-max}$ (costes).
* **Hurwicz ($\alpha \in [0,1]$)**: $\alpha(\text{mejor de fila}) + (1-\alpha)(\text{peor de fila})$.
* **Savage**: matriz de pesares respecto al mejor de cada columna $\rightarrow$ elegir **mini-max**.

### Probabilidad, Bayes e Información

* **Esperanza y Varianza**: $E(x)=\sum x_i p_i$, $\sigma^2(x)=\sum (x_i-\bar{x})^2 p_i$, $CV(x)=\frac{\sigma(x)}{E(x)}$.
* **Bayes**: $P(S_i \mid T) = \dfrac{P(T \mid S_i)P(S_i)}{\sum_k P(T \mid S_k)P(S_k)}$.
* **Tipificación Normal**: $\xi = \dfrac{x - E(x)}{\sigma(x)}$.
* **Información y Entropía**:

  $$
  h(P) = -\log P \quad (\ln\to\text{Nit},\; \log_{10}\to\text{Hartley},\; \log_2\to\text{Bit}), \qquad H = -\sum P_i\log P_i \in [0, \log n]
  $$

  $$
  \text{Contenido mensaje: } \log\left(\frac{Q_j}{P_j}\right), \qquad I(Q:P)=\sum Q_j\log\left(\frac{Q_j}{P_j}\right)
  $$

### Árboles de decisión y PERT

* **Árboles**: $\bigcirc$ calcula esperanza; $\square$ elige mejor rama. $\text{VENI} = \text{VEI} - \text{Coste}$. Límite máximo a pagar = **VEIP**.

* **Holguras PERT** (actividad $i \xrightarrow{d_{ij}} j$):

  $$
  H_T = L_j - E_i - d_{ij} \qquad H_L = E_j - E_i - d_{ij} \qquad H_I = E_j - L_i - d_{ij}
  $$

  *(Si $E_j - L_i - d_{ij} < 0$, suele truncarse a $0$: $H_I = \max(0, E_j - L_i - d_{ij})$).* En actividades críticas: $H_T = H_L = H_I = 0$ y oscilación de nudos $L_i - E_i = 0$.

* **PERT incertidumbre (Beta)**:

  $$
  E = \frac{t_o + 4t_n + t_p}{6}, \qquad \sigma^2 = \frac{(t_p - t_o)^2}{36}, \qquad \sigma^2_{\text{proy}} = \sum_{k \in \text{camino cr\'itico}} \sigma^2_k
  $$

* **PERT-coste**: $\text{Coeficiente de costes} = \dfrac{c_e - c_n}{t_n - t_e}$.

***

## 2. Finanzas: Balance, PMM, Punto Muerto, VAN/TIR y WACC (Temas 6–8)

### Balance, Rentabilidad, Fondo de Maniobra y Dupont

* $A = D + K = A_F + A_C$, $P = C_P + P_C$, $FR = A_C - P_C = C_P - A_F$.
* $BN = BE - D\cdot i$, $BL = (1-t)BN$.
* $RE = \dfrac{BE}{A} = \dfrac{BE}{V}\cdot \dfrac{V}{A}$ $\quad|\quad$ $RF = \dfrac{BN}{K} = \dfrac{BN}{V}\cdot\dfrac{V}{A}\cdot\dfrac{A}{K}$ (con $\dfrac{A}{K} = \dfrac{D}{K}+1$), $\quad RF_D = (1-t)RF$.
* **Ratios c/p**: Liquidez $= A_C/P_C$, Tesorería inmediata $= T/P_C$, Tesorería ordinaria $= (T+R)/P_C$.
* **Ratios l/p y apalancamiento**: Garantía $= A/D$, Financiación inmovilizado $= C_P/A_F$, Endeudamiento total $= D/K$.

### Período Medio de Maduración y Punto Muerto

$$
PM = PM_a + PM_c + PM_v + PM_e = 365\left(\frac{a}{A} + \frac{c}{C} + \frac{v}{V} + \frac{e}{E}\right), \qquad PMF = PM - PM_p = PM - 365\frac{p}{P}
$$

* **Punto muerto**: $X = \dfrac{C_F}{p - c_v}$ (margen unitario $m = p - c_v$; margen de seguridad $= V_{\text{prev}} - X$).

### Inversiones ($VAN$ y $TIR$)

* **Inflación y riesgo**: $k = i + g + i\cdot g$, $p_h = k_h - R_f$, $r_R = \dfrac{r_A - g}{1 + g}$.
* **General**: $VAN = -A + \sum_{t=1}^n \dfrac{Q_t}{(1+k)^t}$; $TIR$ ($r$) anula $VAN$.
* **Cotas de $r$** ($S=\sum Q_t > A$, $r > 0$, $M=\sum tQ_t$, $D=\sum Q_t/t$): $r^* = (S/A)^{S/M}-1 < r < (S/A)^{S/D}-1 = r^{**}$.
* **Constantes ($n$ años)**: $VAN = -A + Q\cdot \dfrac{1-(1+k)^{-n}}{k}$. **Perpetuos**: $VAN \to -A + \dfrac{Q}{k}$, $r \to \dfrac{Q}{A}$.
* **Crecientes a tasa $f$**: $VAN = -A + Q_1\cdot\dfrac{1-(1+f)^n/(1+k)^n}{k-f}$. **Perpetuos**: $VAN \to -A + \dfrac{Q_1}{k-f}$, $r \to \dfrac{Q_1}{A}+f$.
* **Pay-back perpetuo ($P = A/Q$)**: $VAN \to Q(\frac{1}{k}-P)$, $r \to \frac{1}{P}$.

### Fuentes de financiación y $WACC$

* **Efecto fiscal deuda**: $k_i' = k_i(1 - t)$.
* **Crédito comercial** (descuento $s$, aplazamiento $D$ días): $h = \dfrac{s}{1-s}$, $h' = h(1-t)$, **tasa anual correcta**: $k_c = (1+h)^{360/D} - 1$ *(tras impuestos: $k_c' = (1+h')^{360/D} - 1$)*.
* **Acciones (dividendo constante)**: $P_e = \dfrac{d}{k_e} \implies k_e = \dfrac{d}{P_e}$. (Retener beneficios si $r \ge k_e$).
* **WACC**:

  $$
  k_0 = \frac{k_e S + k_i' B}{S + B}
  $$

***

## 3. Producción y Logística (Temas 9–11)

* **Producir vs. comprar**: producir si $C_F + c_v\cdot P < p\cdot P$.
* **Desviaciones en costes**: $DE = (f_r - f_s)F_r$, $DQ = (x_r - x_s)P_r f_s$.
* **Productividad global (a precios constantes)**: $IPG = \dfrac{\bar{P}_1}{\bar{P}_0}$, $TPG = IPG - 1$.
* **VANC (equipos)**: $VANC_i = VAN_i \dfrac{(1+k)^n}{(1+k)^n - 1}$. **Renta anual equivalente**: $VAN_i = Q'_i a_{n\rceil k}$.
* **Amortización** ($M = V_0 - V_r$):
  * Lineal: $A = M/n$.
  * Dígitos crecientes: $A_t = \dfrac{2t}{n(n+1)}M$; decrecientes: $A_t = \dfrac{2(n-t+1)}{n(n+1)}M$.
  * Tanto fijo decreciente: $t = 1 - (V_r/V_0)^{1/n}$, $A_k = tV_0(1-t)^{k-1}$.
* **Trabajo e incentivos**: $TN = TO\cdot GE$, $T = TN(1+s)$; $IMP = \frac{V+I+M}{3}AR$.
  * Destajo: $s_0 T$ $\quad|\quad$ Halsey: $s_0 t + \frac{s_0}{m}(T-t)$ $\quad|\quad$ Rowan: $s_0 t + s_0\frac{t}{T}(T-t)$ $\quad|\quad$ York ($t < T$): $s_0 t + s_0 T$.
* **Localización**: Aditivo $T_j = \sum p_{ij}W_i$; Multiplicativo $T_j = \prod p_{ij}^{W_i}$; **Huff**: $P_{ik} = \dfrac{S_k/T_{ik}^A}{\sum_j S_j/T_{ij}^A}$.
* **Wilson (EOQ)**:

  $$
  Q^* = \sqrt{\frac{2kq}{g}}, \qquad \bar{S} = S_s + \frac{Q}{2}, \qquad R = L\frac{q}{360} \ (\text{punto de pedido } = S_s + R), \qquad C_T = g\left(S_s+\frac{Q}{2}\right) + k\frac{q}{Q}
  $$

  *(Si incluye coste financiero $i$ sobre precio $P$: $g = a + iP$)*.

***

## 4. Marketing (Temas 12–14)

* **Elasticidades y óptimo c/p** ($l_p > 1$): $p_{\text{opt}} = \dfrac{l_p}{l_p-1}c_v$, $F_{\text{opt}} = (p-c_v)q l_F$, $A_{\text{opt}} = (p-c_v)q l_A$.
* **Desviaciones presupuesto comercial**: $DT = DM + DQ = \big[q_r(p_r-p_s) + q_r(c_{vs}-c_{vr})\big] + \big[m_s Q_r(t_r-t_s) + m_s t_s(Q_r-Q_s)\big]$.
* **Cadenas de Markov**: $Q(1) = P(0)M$; estado estacionario $L = LM$ con $\sum \lambda_i = 1$.
* **Afijación muestral**: Proporcional $n_i = \frac{n}{N}N_i$; Igual $n_i = \frac{n}{m}$; Óptima $n_i \propto N_i S_i$; Óptima con costes $n_i \propto \frac{N_i S_i}{\sqrt{C_i}}$.
* **Segmentación**: $\chi^2 \Rightarrow \max \sum \frac{(E_i-T_i)^2}{T_i}$; ANOVA $\Rightarrow D_{1-2} = \frac{N_1 N_2}{N}(\bar{y}_1-\bar{y}_2)^2$; Experimentación $F = \frac{D_f/(m-1)}{D_r/(N-m)}$.
* **Precios**: $p = c_v(1+s) \Rightarrow s \ge \frac{C_F}{c_v q}$; Discriminación: $p_i(1-\frac{1}{e_i}) = c'$ ($c'$: coste marginal; mayor precio donde menor elasticidad).
* **Audiencia neta (3 soportes)**: $n = n_1+n_2+n_3 - n_{12}-n_{13}-n_{23}+n_{123}$; Penetración $P = n/N$.
* **OPR vendedores**: $120\frac{P}{O}$ si $P=R$; $60\frac{P+R}{O}$ si $P<R$; $60\frac{3R-P}{O}$ si $P>R$.
* **Momento de inercia territorial**: $I_j = \sum_{i=1}^{N_j} V_i D_{ih}^2$ ($V_i$: ventas cliente $i$; $N_j$: n.º clientes en territorio $j$; $D_{ih}$: distancia a base $h$; menor = más compacto).
