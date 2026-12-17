---
title: Tema 10. La capacidad de producción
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
  - capacidad
  - localizacion
  - huff
  - programacion_produccion
---

# Tema 10. La capacidad de producción

:::note[¿De qué va este tema?]
Después de ver cómo se produce, toca responder a tres preguntas de escala: **cuánto** podemos producir (capacidad), **dónde** nos instalamos (localización de fábricas, tiendas o servicios de emergencia) y **cómo organizamos** el trabajo a medio y corto plazo ajustando oferta, demanda y programas productivos.

🎧 [Podcast EP10](/apuntes/01_semestre/gei_gestión_empresas_informaticas/podcast/ep10---la-capacidad-de-producción) · ⚡ [Guía Rápida de Examen](/apuntes/01_semestre/gei_gestión_empresas_informaticas/notas/guia_rapida_examen) · 🗺️ [MOC](/apuntes/01_semestre/gei_gestión_empresas_informaticas/moc)

:::

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_10.pdf`.
:::

***

## 1. Horizontes de planificación de la producción

| Horizonte       | Decisiones principales                                              |
| --------------- | ------------------------------------------------------------------- |
| **Largo plazo** | Capacidad de las instalaciones y localización.                      |
| **Medio plazo** | Planificación conjunta (agregada) de todas las líneas de productos. |
| **Corto plazo** | Programación de la producción y planificación/control de proyectos. |

***

## 2. La capacidad de las instalaciones

La **capacidad** es el **máximo nivel de producción que puede alcanzarse en un período** (siempre viene referida a un plazo de tiempo, como unidades/mes o peticiones/hora).

:::note[Dos errores conceptuales frecuentes]


1. Confundir el **tamaño** (magnitud estática que no tiene en cuenta el tiempo) con la **capacidad**.
2. Confundir el **volumen de producción** (lo que realmente se produce en un período) con la **capacidad** (el tope máximo alcanzable).

:::

En sistemas de **producción múltiple** es difícil medir la capacidad con una sola cifra porque no pueden sumarse unidades de productos distintos (p. ej., servidores y portátiles); en esos casos suele medirse en horas-máquina o valor añadido.

### 2.1 Tipos de capacidad y decisión

* **Capacidad normal**: nivel alcanzable con las horas trabajadas en condiciones normales de funcionamiento.
* **Capacidad punta**: máximo técnico solo mantenible durante un breve período de tiempo (turnos extra, sobrecarga).
* **Capacidad sostenida**: nivel máximo mantenible de forma prolongada.
* **Capacidad necesaria** = Capacidad requerida (demanda prevista) $-$ Capacidad disponible futura.

**Pasos para decidir la capacidad**:

1. Medir la capacidad actual.
2. Prever la demanda futura.
3. Determinar la capacidad necesaria.
4. Generar alternativas (cuánta capacidad añadir, cuándo y dónde).
5. Evaluar económicamente cada alternativa mediante $VAN$ y $TIR$ (ver [Tema 7](/apuntes/01_semestre/gei_gestión_empresas_informaticas/temas/tema-7-las-inversiones-y-su-selección-la-rentabilidad-de-las-inversiones)).
6. Decidir: corresponde a la **alta dirección**, por su impacto estratégico a largo plazo en toda la empresa.

***

## 3. La localización de las instalaciones

### 3.1 Instalación independiente

Cuando analizamos ubicaciones de una en una, aunque los ingresos estimados sean semejantes, varían tanto los **costes y pagos** (terreno/local/equipo, materias primas, mano de obra, servicios, impuestos y seguros) como los **factores cualitativos** (continuidad de suministro, mano de obra cualificada, conflictividad laboral/sindical, normativa local y calidad de vida).

Para combinar varios criterios numéricamente, sean $p_{ij}$ la puntuación del factor $i$ en la localización $j$ y $W_i$ su peso o importancia:

* **Modelo aditivo** (suma ponderada; una mala nota en un factor puede compensarse con una buena nota en otro):

  $$
  T_j = \sum_{i=1}^{m} p_{ij} \cdot W_i
  $$

* **Modelo multiplicativo** (penaliza con fuerza los valores muy bajos: si algún factor vale $0$, toda la ubicación cae a $0$):

  $$
  T_j = \prod_{i=1}^{m} p_{ij}^{W_i}
  $$

### 3.2 Varias instalaciones interdependientes

Si la empresa ya tiene fijadas las capacidades de varias fábricas y las demandas de varios almacenes, se busca minimizar los costes totales de transporte y distribución entre ellos mediante **programación lineal** (ver [Tema 5](/apuntes/01_semestre/gei_gestión_empresas_informaticas/temas/tema-5-técnicas-instrumentales-de-planificación-programación-y-control)).

### 3.3 Localización de centros comerciales (Modelo de Huff)

En comercios y centros de servicios, los ingresos dependen directamente de dónde nos situemos. El **Modelo de Huff** funciona de forma muy intuitiva, como una **«ley de la gravedad» comercial**:

* Cuanto **más grande o atractivo** es un local (superficie $S_k$), **más clientes atrae**.
* Cuanto **más se tarda en llegar** desde un barrio o zona $i$ (tiempo de desplazamiento $T_{ik}$), **menos atrae**, con una penalización exponencial marcada por el parámetro de fricción $A$ (que refleja cuánto le molesta desplazarse al cliente).
* La probabilidad $P_{ik}$ de que un residente de la zona $i$ vaya al centro $k$ es simplemente la **atracción de $k$ dividida entre la suma de atracciones de todos los centros competidores** ($j = 1, \dots, n$):

$$
N_{ik} = P_{ik} \cdot C_i = \frac{\dfrac{S_k}{T_{ik}^A}}{\displaystyle\sum_{j=1}^{n} \frac{S_j}{T_{ij}^A}} \cdot C_i
$$

donde $N_{ik}$ es el número esperado de clientes de la zona $i$ que acuden al centro $k$, y $C_i$ es el total de clientes residentes en la zona $i$.

:::note[Intuición rápida del Modelo de Huff]
Imagina dos tiendas competidoras con igual sensibilidad al tiempo ($A = 2$): la tienda 1 tiene $S_1 = 400\text{ m}^2$ a $T_{i1} = 10\text{ min}$ (atracción $= 400/10^2 = 4$) y la tienda 2 tiene $S_2 = 900\text{ m}^2$ a $T_{i2} = 15\text{ min}$ (atracción $= 900/15^2 = 4$). Como ambas atracciones son iguales, los clientes de la zona $i$ se reparten al 50% ($P_{i1} = P_{i2} = 4 / (4+4) = 0{,}5$).
:::

### 3.4 Localización de servicios de emergencia

En este caso no se busca minimizar costes ni maximizar ventas, sino la **rapidez de prestación del servicio** (ej. bomberos, ambulancias o servicios postventa de reparación de sistemas informáticos y maquinaria crítica).

***

## 4. Planificación conjunta (medio plazo)

La planificación agregada a medio plazo debe coordinarse estrechamente con la **dirección de marketing** y está limitada por la capacidad física de las instalaciones. Para cuadrar oferta y demanda ante variaciones estacionales o picos, existen dos palancas:

| Incidir en la demanda                                                                                                             | Incidir en la oferta                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - Variables mercadotécnicas (precios, promoción)<br/>- Espera del cliente y reserva de capacidad<br/>- Productos de ciclo inverso | - Plantilla flexible<br/>- Horas extraordinarias y jornadas reducidas<br/>- Trabajadores de temporada<br/>- Inventarios<br/>- Subcontratación temporal<br/>- Acuerdos con otras empresas |

***

## 5. Programación de la producción (corto plazo)

Consiste en asignar los recursos limitados entre productos, tareas o clientes (cada combinación factible se denomina **programa productivo**). La técnica matemática principal es la **programación lineal** (desarrollada en el [Tema 5](/apuntes/01_semestre/gei_gestión_empresas_informaticas/temas/tema-5-técnicas-instrumentales-de-planificación-programación-y-control)):

$$
\max_{X_1, \dots, X_n} Z = c_1 X_1 + c_2 X_2 + \dots + c_n X_n \qquad \text{sujeto a } \sum_{j=1}^{n} a_{ij} X_j \le b_i \;\; (i=1,\dots,m),\;\; X_j \ge 0
$$

* $Z$: función de rendimiento (beneficio o margen total).
* $c_j$: rendimiento unitario del proceso o producto $j$.
* $X_j$: nivel de realización del proceso $j$ (unidades a producir).
* $B = (b_1, \dots, b_m)^T$: **vector de existencias** disponibles de cada factor $i$.
* Matriz $(a_{ij})$: **matriz tecnológica** ($a_{ij}$ indica la cantidad de factor $i$ consumida por cada unidad del proceso $j$).

Para la **planificación y control de proyectos productivos** a corto plazo (obras, implantación de software, lanzamientos únicos) se emplean las técnicas **PERT-CPM** y los **gráficos de Gantt** (también explicadas en el [Tema 5](/apuntes/01_semestre/gei_gestión_empresas_informaticas/temas/tema-5-técnicas-instrumentales-de-planificación-programación-y-control)).
