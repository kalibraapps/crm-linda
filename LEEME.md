# Kalibra · Plantilla de app instalable (PWA)

Esta carpeta convierte cualquier web app de Apps Script en una app que se
instala con su ícono y su nombre, a pantalla completa, en laptop, Android y iPhone.

## Qué hay aquí
| Archivo | Para qué sirve | ¿Se toca? |
|---|---|---|
| `config.js` | La URL `/exec` de Apps Script | **Sí, solo esto** |
| `index.html` | Página de inicio con las 3 apps | Solo para cambiar textos |
| `crm/`, `supervision/`, `resumen/` | Una app instalable cada una (página, manifest, íconos) | No |
| `app.js`, `estilo.css`, `sw.js` | Motor común de las apps | No |

## Si cambia la URL de Apps Script
Edita `config.js` en GitHub, pega la URL nueva y guarda. En 1 o 2 minutos
todas las apps instaladas usan la URL nueva; no hay que reinstalar nada.

## Para una app nueva de Kalibra (reutilizar la plantilla)
1. Copia esta carpeta completa a un repositorio nuevo (o una subcarpeta nueva).
2. En `config.js` pon la URL `/exec` de la app nueva.
3. Renombra las carpetas de apps (ej. `bodega/`) y en su `index.html` cambia
   `data-ruta` (la parte `?p=...`), el título y `apple-mobile-web-app-title`.
4. En su `manifest.webmanifest` cambia `name`, `short_name` (máx. 12 letras) y `description`.
5. Pide a Claude íconos nuevos (192, 512, maskable 512, apple-touch 180, favicon 32).
6. En el `Codigo.gs` de la app nueva, el `doGet` debe terminar con
   `.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)`; si no, la página sale en blanco.
