// Índice central de categorías y artículos del Centro de Ayuda.
//
// No es contenido renderizado por sí mismo (cada artículo es una página
// .astro con su propio layout y simulador) — es el registro que alimenta:
// tarjetas de categoría, tarjetas de artículo, "artículos populares",
// breadcrumbs y, sobre todo, el buscador (src/scripts/search.ts).
//
// Agregar un nuevo artículo: añade un objeto a ARTICLES y, si corresponde,
// una categoría nueva a CATEGORIES. No hace falta tocar ningún componente.

export interface HelpCategory {
  slug: string;
  title: string;
  description: string;
  icon: string; // nombre de ícono de @lucide/astro
}

export interface HelpArticle {
  slug: string;
  categorySlug: string;
  title: string;
  excerpt: string;
  icon: string;
  readTime: string;
  updatedAt: string; // ISO date
  popular?: boolean;
  keywords: string[];
}

export const CATEGORIES: HelpCategory[] = [
  {
    slug: "primeros-pasos",
    title: "Primeros pasos",
    description: "Descarga la app, inicia sesión y registra tu jornada.",
    icon: "Rocket",
  },
  {
    slug: "reconocimiento-facial",
    title: "Reconocimiento facial",
    description: "Enrola tu rostro para poder marcar en tu kiosko asignado.",
    icon: "ScanFace",
  },
  {
    slug: "kioscos",
    title: "Kioscos de marcaje",
    description: "Configura un dispositivo fijo como punto de marcaje.",
    icon: "TabletSmartphone",
  },
  {
    slug: "ubicacion-geocerca",
    title: "Ubicación y geocercas",
    description: "Cómo funciona el marcaje validado por GPS.",
    icon: "MapPin",
  },
];

export const ARTICLES: HelpArticle[] = [
  {
    slug: "registro-de-tiempo",
    categorySlug: "primeros-pasos",
    title: "Descarga la app y marca tus registros",
    excerpt:
      "Instala Rankmi Asistencia, inicia sesión con tu dominio de empresa y marca entrada, comida y salida.",
    icon: "Smartphone",
    readTime: "3 min",
    updatedAt: "2026-11-20",
    popular: true,
    keywords: [
      "descargar",
      "instalar",
      "app store",
      "play store",
      "iniciar sesión",
      "dominio",
      "usuario",
      "contraseña",
      "marcar registro",
      "entrada",
      "salida",
      "inicio de comida",
      "fin de comida",
      "jornada",
    ],
  },
  {
    slug: "enrolamiento-facial",
    categorySlug: "reconocimiento-facial",
    title: "Registra tu rostro correctamente",
    excerpt:
      "Toma tus dos fotos de enrolamiento y espera la validación de un administrador antes de marcar.",
    icon: "ScanFace",
    readTime: "5 min",
    updatedAt: "2026-12-04",
    popular: true,
    keywords: [
      "enrolamiento",
      "rostro",
      "selfie",
      "foto",
      "reconocimiento facial",
      "perfil",
      "usuario",
      "validación",
      "administrador",
      "sin marcas para hoy",
      "botón de marcaje",
      "iluminación",
      "cubrebocas",
      "lentes oscuros",
    ],
  },
  {
    slug: "emparejamiento-kiosko",
    categorySlug: "kioscos",
    title: "Empareja un kiosko de marcaje",
    excerpt:
      "Usa la app Asistencia Rankmi en Modo Kiosko con el dominio y el código que entrega Nomenex.",
    icon: "TabletSmartphone",
    readTime: "1 min",
    updatedAt: "2026-12-04",
    popular: true,
    keywords: [
      "kiosko",
      "kiosco",
      "modo kiosko",
      "asistencia rankmi",
      "emparejar",
      "emparejamiento",
      "código",
      "código de emparejamiento",
      "dominio",
      "dispositivo",
      "tablet",
      "punto fijo",
      "entrada",
      "salida",
      "inicio descanso",
      "fin descanso",
      "inicio comida",
      "fin comida",
    ],
  },
  {
    slug: "marcaje-geocerca",
    categorySlug: "ubicacion-geocerca",
    title: "Marcaje con geocerca: qué es y cómo funciona",
    excerpt:
      "Entiende el radio permitido alrededor de tu lugar de trabajo y qué pasa si marcas fuera de él.",
    icon: "MapPin",
    readTime: "4 min",
    updatedAt: "2026-10-02",
    keywords: [
      "geocerca",
      "geofence",
      "gps",
      "ubicación",
      "radio",
      "metros",
      "dentro del radio",
      "fuera del radio",
      "bloqueado",
      "permiso de ubicación",
      "modo ahorro de batería",
      "rrhh",
    ],
  },
];

export function getCategory(slug: string): HelpCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getArticle(slug: string): HelpArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): HelpArticle[] {
  return ARTICLES.filter((a) => a.categorySlug === categorySlug);
}

export function getPopularArticles(): HelpArticle[] {
  return ARTICLES.filter((a) => a.popular);
}

export function articleHref(a: HelpArticle): string {
  return `/articulos/${a.slug}/`;
}

export function categoryHref(c: HelpCategory): string {
  return `/categorias/${c.slug}/`;
}
