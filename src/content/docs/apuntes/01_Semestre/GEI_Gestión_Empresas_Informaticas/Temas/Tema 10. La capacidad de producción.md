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

:::note[Fuente base]
Apuntes elaborados a partir de `Resumen_Tema_10.pdf`.
:::

***

## 1. Horizontes de planificación de la producción

* **Largo plazo**: capacidad de las instalaciones y localización.
* **Medio plazo**: planificación conjunta de todas las líneas de productos.
* **Corto plazo**: programación de la producción y planificación de proyectos.

***

## 2. La capacidad de las instalaciones

La **capacidad** es el **máximo nivel de producción que puede alcanzarse en un período** (siempre referida a un plazo de tiempo).

:::note[Dos errores conceptuales frecuentes]


1. Confundir el **tamaño** (que no tiene en cuenta el tiempo) con la **capacidad**.
2. Confundir el **volumen de producción** (lo que realmente se produce en un período) con la **capacidad** (el máximo alcanzable).

:::

En sistemas de **producción múltiple** es difícil medir la capacidad porque no pueden sumarse unidades de productos distintos.

### 2.1 Tipos de capacidad y decisión

* **Capacidad normal**: alcanzable con las horas trabajadas en condiciones normales.
* **Capacidad punta**: solo mantenible durante un breve período de tiempo.
* **Capacidad sostenida**: mantenible de forma prolongada.
* **Capacidad necesaria** = Capacidad requerida (demanda prevista) $-$ Capacidad disponible futura.
* **Pasos para decidir la capacidad**: (1) medir capacidad, (2) prever demanda, (3) determinar capacidad necesaria, (4) generar alternativas (cuánta, cuándo, dónde), (5) evaluar (mediante $VAN$ y $TIR$), y (6) decidir (decisión de **alta dirección** por su impacto a largo plazo en toda la empresa).

***

## 3. La localización de las instalaciones

### 3.1 Instalación independiente

Se analizan una a una. Aunque los ingresos sean semejantes, varían los **costes y pagos** (terreno/local/equipo, materias primas, mano de obra, servicios, impuestos y seguros) y **factores cualitativos** (continuidad de suministro, mano de obra cualificada, conflictividad laboral/sindical, normativa local, calidad de vida).

Sean $p_{ij}$ la puntuación del factor $i$ en la localización $j$ y $W_i$ su peso o importancia:

* **Modelo aditivo**:

  $$
  T_j = \sum_{i=1}^{m} p_{ij} \cdot W_i
  $$

* **Modelo multiplicativo**:

  $$
  T_j = \prod_{i=1}^{m} p_{ij}^{W_i}
  $$

### 3.2 Varias instalaciones interdependientes

Con las capacidades ya fijadas, se busca minimizar los costes de distribución entre fábricas y almacenes mediante **programación lineal**.

### 3.3 Localización de centros comerciales (Modelo de Huff)

Los ingresos dependen de la ubicación (tamaño del local $S_j$ y tiempo de desplazamiento $T_{ij}$ desde la zona $i$). La probabilidad $P_{ik}$ y el número esperado de clientes $N_{ik}$ de la zona $i$ que acuden al centro $k$ son:

$$
N_{ik} = P_{ik} \cdot C_i = \frac{\dfrac{S_k}{T_{ik}^A}}{\displaystyle\sum_{j=1}^{n} \frac{S_j}{T_{ij}^A}} \cdot C_i
$$

donde $C_i$ es el número de clientes residentes en la zona $i$ y $A$ es un parámetro que refleja la sensibilidad al tiempo de desplazamiento.

### 3.4 Localización de servicios de emergencia

El criterio determinante es la **rapidez de prestación del servicio** (ej. bomberos, ambulancias o servicios postventa de reparación de sistemas informáticos/maquinaria crítica).

***

## 4. Planificación conjunta (medio plazo)

Debe coordinarse con la **dirección de marketing** y está limitada por la capacidad de las instalaciones. Alternativas ante oscilaciones de la demanda:

| Incidir en la demanda                                                                                                             | Incidir en la oferta                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - Variables mercadotécnicas (precios, promoción)<br/>- Espera del cliente y reserva de capacidad<br/>- Productos de ciclo inverso | - Plantilla flexible<br/>- Horas extraordinarias y jornadas reducidas<br/>- Trabajadores de temporada<br/>- Inventarios<br/>- Subcontratación temporal<br/>- Acuerdos con otras empresas |

***

## 5. Programación de la producción (corto plazo)

Consiste en distribuir los recursos limitados entre productos, tareas o clientes (cada posibilidad se denomina **programa productivo**). La técnica principal es la **programación lineal**:

$$
\max_{X_1, \dots, X_n} Z = c_1 X_1 + c_2 X_2 + \dots + c_n X_n \qquad \text{sujeto a } \sum_{j=1}^{n} a_{ij} X_j \le b_i \;\; (i=1,\dots,m),\;\; X_j \ge 0
$$

* $Z$: función de rendimiento; $c_j$: rendimiento unitario del proceso $j$; $X_j$: nivel de realización del proceso $j$.
* $B = (b_1, \dots, b_m)^T$: **vector de existencias** disponibles de cada factor $i$.
* Matriz $(a_{ij})$: **matriz tecnológica** ($a_{ij}$ es la cantidad de factor $i$ consumida por unidad del proceso $j$).

Para la **planificación y control de proyectos productivos** a corto plazo se utilizan las técnicas **PERT-CPM** y los **gráficos de Gantt**.
