# Cuentas de la cena — versión para el móvil

Versión sin servidor para dar a otras personas. No tiene ninguna conexión con el NAS.

- Hace los cálculos igual que la versión del NAS y tiene la calculadora.
- Guarda solo la cena del momento, en el propio móvil, para no perderla si se cierra la app.
  "Nueva cena" la borra y empieza de cero. No hay histórico.
- Una vez instalada funciona sin conexión, aunque la web esté bloqueada (por ejemplo, durante los partidos).

## Archivos que hay que publicar (los 6, y nada más)

index.html, sw.js, manifest.json, icono-180.png, icono-192.png, icono-512.png

## Publicar en GitHub Pages (gratis, no usa Cloudflare)

1. Entrar en github.com (crear cuenta si no hay) → botón **New** (nuevo repositorio).
2. Nombre: `cuentas-cena`. Marcar **Public**. **Create repository**.
3. Enlace **uploading an existing file** → arrastrar los 6 archivos → **Commit changes**.
4. **Settings → Pages** → en *Branch* elegir `main` y `/ (root)` → **Save**.
5. Esperar uno o dos minutos. La dirección será:
   `https://TU-USUARIO.github.io/cuentas-cena/`

## Instalarla en el móvil

- **Android (Chrome):** abrir la dirección → menú ⋮ → **Instalar aplicación** (o "Añadir a pantalla de inicio").
- **iPhone (Safari):** abrir la dirección → Compartir → **Añadir a pantalla de inicio**.

Conviene instalarla un día sin partido. Después ya no necesita la web para funcionar.

## Actualizar

Subir al repositorio los archivos cambiados (sustituyendo los anteriores). Los móviles
descargan la versión nueva solos cuando tienen conexión, y la usan a partir de la
siguiente vez que se abre la app.
