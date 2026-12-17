# Centro de Ayuda Nomenex

Centro de ayuda / help center para las apps de control de asistencia de **Nomenex Payrolling & IT Solutions**, construido con **Astro + TypeScript + Tailwind CSS v4 + GSAP**. Integra, en un solo sitio modular, cuatro guías que antes existían como archivos HTML sueltos:

1. Enrolamiento facial (reconocimiento facial)
2. Emparejamiento de kiosko (modo kiosko)
3. Registro de tiempo (app Rankmi Gestión de asistencia)
4. Marcaje con geocerca (validación por ubicación)

---

## Requisitos previos

- **Node.js 18.20.8 o superior** (recomendado 20+)
- **pnpm** como gestor de paquetes exclusivo del proyecto

Si no tienes pnpm instalado:

```bash
npm install -g pnpm
```

## Instalación

```bash
pnpm install
```

## Desarrollo local

```bash
pnpm dev
```

Levanta el servidor de desarrollo en `http://localhost:4321` con recarga en caliente.

## Build de producción

```bash
pnpm check   # valida tipos de Astro/TypeScript (0 errores antes de construir)
pnpm build   # genera el sitio estático en /dist
pnpm preview # sirve /dist localmente para una última verificación
```

El flujo completo recomendado antes de desplegar:

```bash
pnpm install && pnpm check && pnpm build && pnpm preview
```

---

## Estructura del proyecto

```
centro-ayuda-nomenex/
├── public/
│   ├── images/nomenex-logo.png     # logo real de Nomenex
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/     # Header, Footer, Breadcrumbs, Sidebar
│   │   ├── ui/         # HelpCard, SearchBar, Accordion, Callout, etc.
│   │   └── sections/   # los 4 simuladores interactivos
│   ├── data/
│   │   └── help-content.ts   # ÚNICA fuente de verdad: categorías + artículos
│   ├── layouts/
│   │   ├── MainLayout.astro     # shell global (head, Header, Footer, scripts)
│   │   └── ArticleLayout.astro  # layout de artículo (breadcrumbs, sidebar, feedback)
│   ├── pages/
│   │   ├── index.astro
│   │   ├── contacto.astro
│   │   ├── 404.astro
│   │   ├── categorias/[categoria].astro   # ruta dinámica, 1 por categoría
│   │   └── articulos/
│   │       ├── enrolamiento-facial.astro
│   │       ├── emparejamiento-kiosko.astro
│   │       ├── registro-de-tiempo.astro
│   │       └── marcaje-geocerca.astro
│   ├── scripts/
│   │   ├── search.ts       # buscador cliente, sin backend
│   │   ├── navigation.ts   # menú móvil, overlay de búsqueda, acordeón, feedback
│   │   └── animations.ts   # GSAP + ScrollTrigger, respeta prefers-reduced-motion
│   └── styles/global.css   # tokens de marca (@theme) + clases reutilizadas
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| Astro | ^7.5 | Framework, routing basado en archivos, build estático |
| TypeScript | ^5.7 | Tipado en componentes, scripts y datos |
| Tailwind CSS | ^4.3 (`@tailwindcss/vite`) | Utilidades y tokens de diseño vía `@theme` |
| GSAP + ScrollTrigger | ^3.15 | Animaciones de entrada y scroll-reveal |
| @lucide/astro | ^1.93 | Iconografía |
| pnpm | — | Gestor de paquetes exclusivo |

No se usan frameworks de UI adicionales (React/Vue): todo el sitio es Astro + islas de `<script>` TypeScript nativo, suficiente para la interactividad requerida (buscador, menú móvil, acordeón, simuladores).

## Decisión de arquitectura: paleta de marca

Los cuatro archivos HTML originales usaban **dos esquemas de nombres de color distintos pero con los mismos valores hexadecimales reales** de Nomenex/Rankmi (`#002A6D`, `#1863DC`, `#E0703C`, etc.): las dos landing pages los llamaban `leaf/leafdeep/clay` y los dos manuales los llamaban `navy/blue/clay`. Se unificaron bajo un único esquema (`navy`, `blue`, `bluetint`, `clay`, `claytint`, `pink`, `sky`, `gold`, `ok`, `danger`, `ink`, `paper`, `panel`, `line`) definido una sola vez en `src/styles/global.css` (bloque `@theme`), en vez de introducir una paleta genérica nueva, para no perder la identidad visual ya validada de la marca.

## Buscador

100% del lado del cliente, sin backend: `src/data/help-content.ts` es el índice que se compila en build-time e indexa en el navegador (normalizando acentos). Filtra por título/categoría/extracto/keywords, resalta coincidencias, soporta teclado (↑/↓/Enter/Esc) y navega directo al artículo o categoría. Hay dos instancias independientes: la del header (overlay global, atajo `/` o `Cmd/Ctrl+K`) y la del home (inline).

## Cómo agregar una nueva categoría o artículo

Todo el contenido vive en `src/data/help-content.ts`:

1. Agrega una entrada a `CATEGORIES` (slug, título, descripción, icono de `@lucide/astro`).
2. Agrega una entrada a `ARTICLES` con su `categorySlug`, `title`, `excerpt`, `icon`, `readTime`, `keywords` (para el buscador) y, opcionalmente, `popular: true`.
3. Crea el archivo de página en `src/pages/articulos/<slug>.astro` usando `ArticleLayout` (ver cualquiera de los 4 artículos existentes como plantilla) y defínelo con sus `sections`.

No es necesario tocar `Header`, `Footer`, `Sidebar`, el buscador ni la página de categoría dinámica (`categorias/[categoria].astro`): todos leen de `help-content.ts` automáticamente.

## Despliegue en Vercel

El proyecto usa `output: "static"`, compatible con el despliegue estático nativo de Vercel (no requiere el adaptador `@astrojs/vercel`, ya que no hay rutas server-side).

1. Importa el repositorio (o sube el ZIP) en Vercel.
2. Framework preset: **Astro** (detectado automáticamente).
3. Build command: `pnpm build` (o déjalo en automático: Vercel detecta `pnpm-lock.yaml` y usa pnpm).
4. Output directory: `dist`.
5. No se requieren variables de entorno ni redirecciones adicionales.

Si en el futuro se agrega una funcionalidad server-side (formularios con backend propio, por ejemplo), se puede añadir `@astrojs/vercel` y cambiar `output` a `"server"` o `"hybrid"`.

## Validaciones realizadas

- `pnpm astro check` → 0 errores, 0 advertencias, 0 hints.
- `pnpm build` → build de producción exitoso, 11 páginas generadas.
- Verificación con navegador automatizado (Playwright) de: las 11 rutas (sin errores de consola), el buscador (overlay global + inline, estado sin resultados), el acordeón de FAQ, el menú móvil, los 4 simuladores interactivos (estado final de cada uno), `prefers-reduced-motion` (animaciones deshabilitadas correctamente), y ausencia de enlaces internos rotos (crawl de los 12 `href` internos únicos del sitio construido).
- Corrección de un bug encontrado durante la verificación: el simulador de geocerca no bloqueaba la selección de texto nativa del navegador al arrastrar el pin con mouse (le faltaba `preventDefault()` + `user-select: none` durante el arrastre).
- Corrección de un typo de espaciado en el mensaje de "sin resultados" del buscador.

## Posibles mejoras futuras

- Persistir el feedback de "¿Te fue útil?" en un backend (hoy es solo `localStorage`, por navegador).
- Añadir un sitemap.xml generado automáticamente (`@astrojs/sitemap`).
- Internacionalización si Nomenex lo requiere para otros países.
- Tests automatizados (Playwright) incorporados al repo como suite de regresión.
- Página de búsqueda dedicada (`/buscar?q=`) para compartir resultados por URL.
