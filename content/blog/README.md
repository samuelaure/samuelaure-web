# Cómo publicar un artículo

Cada archivo `.md` de esta carpeta es un artículo del blog (`/blog`). No hay
base de datos ni CMS: publicar = añadir un archivo y hacer merge.

## 1. Crear el archivo

Copia `ejemplo-articulo-de-investigacion.md` con un nombre nuevo (el nombre
del archivo no importa, la URL sale del `slug`) y edita el frontmatter:

```yaml
---
title: 'Cómo consiguen clientes los despachos'
slug: como-consiguen-clientes-los-despachos # → /blog/como-consiguen-clientes-los-despachos/
date: 2026-12-14 # AAAA-MM-DD
description: 'Una o dos frases. Es el extracto del listado y la meta description.'
series: Clientes y captación # Clientes y captación · IA en el despacho · Seguridad digital · Operaciones e ingresos · Tesis
edition: 1
n_respuestas: 37 # opcional: respuestas de la encuesta propia
tags: [despachos, captación]
cover: /blog/portadas/mi-portada.jpg # opcional (archivo en public/); sin portada se genera una imagen OG con el título
draft: false # true = no se publica
# Opcionales:
# updated: 2026-12-20
# lang: es            # es (por defecto), en o it → /en/blog/…, /it/blog/…
# cta: false          # oculta la llamada a la acción final
# cta:                # o la personaliza (cualquier campo que falte usa el valor por defecto)
#   text: '¿Quieres que revisemos cómo llegan los clientes a tu despacho?'
#   label: 'Escríbeme por LinkedIn'
#   url: 'https://www.linkedin.com/in/samuelaure'
---
```

El build falla con un mensaje claro si falta un campo obligatorio, la serie no
existe, la fecha no es AAAA-MM-DD o el slug se repite.

## 2. Escribir el texto

Markdown normal (títulos desde `##`, el `#` ya es el título del artículo),
más estos bloques:

| Qué                        | Cómo                                                                             |
| -------------------------- | -------------------------------------------------------------------------------- |
| Cita destacada             | `:::cita{autor="Nombre" fuente="Medio, 2026" url="https://…"}` … `:::`           |
| Caja «Dato propio (n = X)» | `:::dato{n=37}` … `:::` (sin `n` usa `n_respuestas`)                             |
| Tabla                      | Tabla Markdown normal (`\| a \| b \|`); en móvil se desplaza en horizontal       |
| Fuentes numeradas al final | Notas al pie: `texto[^1]` y, en cualquier parte, `[^1]: Autor, título, año, URL` |

Las imágenes van en `public/blog/…` y se enlazan como `![texto alternativo](/blog/…)`.

## 3. Revisar en local

```bash
npm run dev            # http://localhost:5173/blog/ (los borradores se ven con la etiqueta «Borrador»)
npm run verify         # lint + tests + build (los borradores NO entran en dist/)
npm run preview        # sirve dist/ en http://localhost:4173/blog/
```

Para ver un borrador tal como quedará publicado: `BLOG_DRAFTS=1 npm run build && npm run preview`
(nunca subas ese `dist/`).

## 4. Publicar

1. Pon `draft: false` (o borra la línea).
2. Abre un PR con el archivo, haz merge a `main`.
3. Despliega como siempre: `npm ci && npm run build` y sube el contenido de
   `dist/` al servidor. El build genera también el HTML estático del artículo,
   su imagen OG, `/sitemap.xml` y `/blog/rss.xml`.

Después de publicar, comprueba la vista previa de LinkedIn con el
[Post Inspector](https://www.linkedin.com/post-inspector/) pegando la URL del artículo.
