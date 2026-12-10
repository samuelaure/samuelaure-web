---
title: 'Plantilla: cómo consiguen clientes los despachos de abogados'
slug: ejemplo-articulo-de-investigacion
date: 2026-12-14
description: 'Artículo de ejemplo para comprobar el diseño del blog: muestra la cita destacada, la tabla, la caja de dato propio y la lista de fuentes. Los datos son ficticios.'
series: Clientes y captación
edition: 1
n_respuestas: 37
tags: [despachos, captación, plantilla]
draft: true
# cover: /blog/portadas/mi-portada.jpg   # opcional; si falta se genera una imagen con el título
# cta:                                     # opcional; si falta se usa la de LinkedIn por defecto
#   text: '¿Quieres que revisemos cómo llegan los clientes a tu despacho?'
#   label: 'Escríbeme por LinkedIn'
#   url: 'https://www.linkedin.com/in/samuelaure'
---

> **Este artículo es una plantilla.** Tiene `draft: true`, así que no se publica: solo se ve con `npm run dev`. Todos los datos son inventados para enseñar los componentes.

La mayoría de los despachos pequeños no saben con precisión de dónde llega cada cliente nuevo. Lo intuyen: «por recomendación», «por la web», «porque nos conocen». Este artículo de ejemplo enseña cómo presentar una investigación propia con datos, comparativas y fuentes.

## Lo que dicen los despachos

Un párrafo normal con **negrita**, _cursiva_ y un [enlace a la home](/). Las referencias a fuentes se escriben como notas al pie[^1] y se numeran solas al final del artículo[^2].

:::dato{n=37}
**El 62 %** de los despachos encuestados dice que más de la mitad de sus clientes nuevos llega por recomendación. Solo **1 de cada 5** mide de forma sistemática el origen de cada cliente.
:::

Si no pones `n`, la caja usa el valor de `n_respuestas` del frontmatter.

### Canales de captación declarados

| Canal principal        | % de despachos | Lo miden |
| ---------------------- | -------------: | :------: |
| Recomendación          |           62 % |    No    |
| Web y buscadores       |           19 % | A veces  |
| Redes sociales         |           11 % |    No    |
| Colegio o asociaciones |            8 % |    No    |

## Una cita que resume el problema

:::cita{autor="Socia de un despacho de familia" fuente="Encuesta propia, diciembre de 2026"}
No es que no tengamos clientes. Es que no sabemos cuáles podríamos estar perdiendo.
:::

Las citas normales de Markdown también funcionan:

> Una cita sencilla, sin autor, con el estilo de bloque lateral.

## Qué hacer con estos datos

1. Preguntar a cada cliente nuevo cómo llegó.
2. Registrar la respuesta en un solo sitio.
3. Revisar el resultado cada mes.

---

Texto de cierre antes de la llamada a la acción, que se añade sola al final.

[^1]: Fuente de ejemplo 1 — sustituir por el título del estudio, medio y año, con su enlace: <https://www.samuelaure.com>.

[^2]: Fuente de ejemplo 2 — encuesta propia por LinkedIn a 37 despachos, diciembre de 2026 (datos ficticios en esta plantilla).
