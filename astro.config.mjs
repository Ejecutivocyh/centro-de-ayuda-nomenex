// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Centro de Ayuda Nomenex
// Sitio estático (sin SSR): el buscador y los simuladores corren 100% en el
// cliente contra un índice generado en build-time, por lo que no se requiere
// un adaptador de servidor para desplegar en Vercel.
export default defineConfig({
  site: "https://ayuda.nomenex.mx",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
