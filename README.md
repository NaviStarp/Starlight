# Apuntes II — Astro Starlight + starlight-obsidian

Sitio web estático generado con [Astro Starlight](https://starlight.astro.build/) y [`starlight-obsidian`](https://starlight-obsidian.vercel.app/) a partir del vault de Obsidian en [`NaviStarp/II_2`](https://github.com/NaviStarp/II_2), con estilo **Blueprint Emerald v3.0** adaptado a escritorio y móvil.

## Requisitos

- Node.js 22+ y `pnpm`
- GitHub CLI (`gh`) autenticado para sincronizar el repositorio privado `NaviStarp/II_2`
- Navegador Chromium/Chrome/Brave del sistema (en NixOS, `pnpm dev` y `pnpm build` detectan automáticamente el navegador nativo en `/run/current-system/sw/bin/` para renderizar diagramas Mermaid en SVG; puedes indicarlo manualmente con `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` o `PLAYWRIGHT_BROWSERS_PATH`) o Chromium de Playwright (`pnpm exec playwright install chromium`) en distros estándar

## Uso

1. **Sincronizar los apuntes desde GitHub (`./vault`) y publicar en GitHub Pages:**

   ```bash
   pnpm sync
   ```

   Sincroniza los archivos `.md` de `NaviStarp/II_2` mediante sparse-checkout (sin descargar los PDFs pesados), asegura `vault/.obsidian/app.json`, regenera las páginas y valida el build (`astro build`), hace commit de `src/content/docs/apuntes/` y ejecuta `git push` para disparar el despliegue en GitHub Pages.

   Opciones adicionales:

   ```bash
   # Sincronizar y regenerar solo en local (sin commit ni git push)
   pnpm sync --no-push

   # Incluir también los archivos PDF del vault
   pnpm sync --with-pdfs
   ```

2. **Servidor de desarrollo:**

   ```bash
   pnpm dev
   ```

3. **Compilar sitio estático (`./dist`):**

   ```bash
   pnpm build
   ```

4. **Previsualizar el build de producción:**

   ```bash
   pnpm preview
   ```
# Starlight
