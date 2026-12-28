# Portafolio de Edgardo Panchana

[epanchanaf.github.io](https://epanchanaf.github.io/) es un sitio estático construido con Next.js. GitHub Actions compila y publica la carpeta `out` en GitHub Pages cuando se actualiza la rama `main`.

## Desarrollo

Con Node.js 22, ejecuta `npm ci` y luego `npm run dev`. Para comprobar la exportación estática, ejecuta `npm run build`. El archivo `index.html` de la raíz es una versión anterior y no forma parte de la publicación.

## Contenido

- `app/content.js` contiene los proyectos, eventos, perfiles y correo. Los primeros tres proyectos se muestran en portada.
- `app/page.jsx` contiene la presentación y biografía. Los estilos están en `app/globals.css` y las ilustraciones en `app/project-art.jsx`.
- `app/portrait.jsx` encuadra la foto original de `public/profile.jpeg` con un trazado SVG específico para esa imagen. Al cambiar la fotografía hay que ajustar ese trazado.
- Google Sans se sirve localmente desde el paquete Fontsource con licencia SIL Open Font License 1.1.
