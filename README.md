# paulcruz.net

Sitio personal y CV de **Paúl Cruz Gómez**, Ingeniero de Software en Mexicali, B.C., especializado en EDI X12, cumplimiento aduanal de EE. UU. (CBP) y logística transfronteriza.

🌐 **https://www.paulcruz.net**

## Características

- HTML, CSS y JavaScript puros, sin frameworks ni paso de compilación.
- Bilingüe español / inglés en la misma URL (español por defecto).
- CV descargable en PDF, generado a partir del propio sitio.
- Accesible (WCAG 2.2 AA): contraste, teclado, lector de pantalla y `prefers-reduced-motion`.
- Hospedado en AWS S3 + CloudFront.

## Estructura

```
files/          Sitio publicado (index.html, styles.css, script.js, fuentes, imágenes y PDFs)
  projects/     Capturas de proyectos (Kodo, METSURE)
design-src/     Fuentes HTML de la imagen OG, el ícono y el banner
deploy.ps1      Script de publicación en AWS
```

## Ver en local

No necesita instalación. Abre `files/index.html` en el navegador o levanta un servidor estático:

```powershell
npx serve files
```

## Publicar

Requiere [AWS CLI](https://aws.amazon.com/cli/) con acceso al bucket y Microsoft Edge (para generar los PDFs).

```powershell
.\deploy.ps1            # publica con confirmación
.\deploy.ps1 -DryRun    # muestra qué cambiaría sin subir nada
```

El script actualiza la versión de CSS/JS, regenera los PDFs del CV, sube los archivos con la caché adecuada y limpia la caché de CloudFront. Las opciones completas están al inicio de `deploy.ps1`.

## Contacto

- Correo: [me@paulcruz.net](mailto:me@paulcruz.net)
- LinkedIn: [linkedin.com/in/paulcrzg](https://www.linkedin.com/in/paulcrzg/)

## Derechos

© Paúl Cruz Gómez. Todos los derechos reservados. El contenido (textos, CV e imágenes) no puede reutilizarse sin permiso.
