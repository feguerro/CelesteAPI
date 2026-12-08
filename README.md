# Compendio de la Montaña Celeste (`AstroCeleste`)

Aplicación web responsiva en español construida con **Astro** y **Tailwind CSS v4**, enfocada en el universo de **Celeste** — capítulos, Caras A/B/C, Corazones de Cristal, personajes con retratos de diálogo pixel-art, banda sonora de Lena Raine, coleccionables y mecánicas de movimiento — conectada a **CelesteAPI** con respaldo local automático.

## Características

- **6 Páginas Navegables + Rutas Dinámicas**:
  - `/` — Vista general de La Cima, estadísticas, capítulos destacados, retratos del elenco y música
  - `/chapters` — Catálogo de capítulos con buscador en vivo y filtros por Cara B / Cara C
  - `/chapters/[id]` — Detalle dinámico por capítulo con Corazones de Cristal y paneles interconectados de Banda Sonora, Personajes que debutan y Mecánicas
  - `/characters` — Directorio de personajes con **cuadritos de retrato pixel-art estilo diálogo**, filtros por rol y enlace a su capítulo de debut
  - `/soundtrack` — Banda sonora original de Lena Raine con filtros por ritmo (BPM), búsqueda por ambiente y enlace al capítulo
  - `/mechanics` — Guía de mecánicas y técnicas avanzadas + coleccionables con filtro por dificultad
- **Tailwind CSS v4 Nativo**: Usa `@import "tailwindcss";` y `@theme` en `src/styles/global.css`.
- **Integración con CelesteAPI**: Consume `CELESTE_API_URL` (`http://localhost:3000/api/v1`) y usa `src/data/celesteFallback.json` como respaldo si la API no está levantada.

## Instalación y Uso Local

```bash
# 1. Instalar dependencias
npm install

# 2. (Opcional) Levantar la API REST incluida en api/ en otra terminal
# cd api && npm install && npm run dev

# 3. Levantar servidor de desarrollo Astro
npm run dev
```

## Compilación para Producción

```bash
npm run build
npm run preview
```
