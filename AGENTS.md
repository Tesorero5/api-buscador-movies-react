# AGENTS.md — app-buscador-movies

Buscador de películas con la API de TMDB.

## Comportamiento
- Haz solo lo que se pide. No toques otros archivos.
- No instales dependencias sin permiso.
- No leas archivos innecesarios. No revises el historial de git salvo que se pida.
- No ejecutes el servidor (`pnpm dev`) ni abras el navegador.
- Si algo es ambiguo, elige la opción más simple y menciónalo al final.
- Respuestas cortas, sin explicaciones largas.
- Al terminar, explica en máximo 5 líneas qué hiciste.

## Stack y restricciones
- React + Vite + JavaScript (sin TypeScript). Gestor: pnpm.
- CSS normal con variables. Sin Tailwind ni librerías de UI.
- API: TMDB, siempre con `language=es-MX`.
- Solo componentes funcionales y hooks.
- Extra (solo si se pide): `react-router-dom` para la página de detalle.

## Funcionalidades
1. Al entrar: películas populares.
2. Barra de búsqueda que busca mientras se escribe (con debounce).
3. Tarjeta por película: póster, título, año y sinopsis.
4. Extra: página de detalle.

## Estructura
- `src/api/` — llamadas a TMDB (fetch). Nada de UI.
- `src/components/` — componentes reutilizables (tarjeta, buscador, etc.), cada uno con su CSS.
- `src/pages/` — páginas (Home, Detalle).
- `src/hooks/` — hooks personalizados (ej. `useDebounce`, `useMovies`).
- `src/styles/` — estilos globales; `variables.css` define colores y fuentes.
- `references/` — capturas de diseño (solo lectura, fuera de `src`).

## Variables de entorno (`.env`)
- `import.meta.env.VITE_API_KEY_API` — API key. Se envía como `api_key`.
- `import.meta.env.VITE_URL_BASE_API` — termina en `/`; úsala sin barra extra (ej. `${BASE}movie/popular`).
- Nunca leas, muestres ni escribas valores de `.env`. No hardcodees claves.

Endpoints: `movie/popular` y `search/movie?query=`.

## Imágenes TMDB
- URL: `https://image.tmdb.org/t/p/w500` + `poster_path`.
- Si `poster_path` es `null`, muestra un placeholder.

## Diseño (`references/`)
- Mira solo la imagen relevante, y solo en tareas de estilos/UI.
- Colores y fuentes se definen una sola vez en `src/styles/variables.css`.
- Los componentes usan `var(--...)`; nunca valores hardcodeados.
