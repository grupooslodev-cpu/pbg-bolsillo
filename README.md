# PBG en el bolsillo

Página para mostrar los proyectos de PBG Desarrollos desde el celular, en una
conversación. No es el sitio de la empresa: ese es
[pbgdesarrollos.com.ar](https://www.pbgdesarrollos.com.ar/).

Nueve tarjetas. **Al costado** se cambia de tarjeta; **para abajo**, más
imágenes de la obra en la que estás. Se instala en la pantalla de inicio y,
después de la primera visita, funciona sin conexión.

## Cómo está hecho

Sitio estático: HTML, CSS y un archivo de JavaScript. Sin framework, sin paso
de build. Lo que está en el repo es exactamente lo que se sirve.

| Qué | Dónde |
|---|---|
| Contenido de las tarjetas | `app.js`, las listas del principio |
| Imágenes | `img/` |
| Colores y tipografías | el bloque `:root` de `index.html` |
| Funcionamiento sin conexión | `sw.js` |
| Servidor | `Dockerfile` + `nginx.conf` (nginx, puerto 80) |

### 🔴 Al cambiar cualquier archivo, subir `VERSION` en `sw.js`

El teléfono sirve lo que tiene guardado antes que lo nuevo. Si `VERSION` no
cambia, nunca se entera de que hay otra cosa y sigue mostrando la versión
vieja. Es el error más fácil de cometer en este repo.

### Lo que no está confirmado se escribe "A confirmar"

Esta página la muestra alguien de la empresa a gente de afuera. Una fecha o un
metraje dicho de más es una promesa que después hay que cumplir. Las entregas
van por año, no por mes.
