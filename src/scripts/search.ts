// Buscador del Centro de Ayuda — 100% cliente, sin backend.
//
// Se indexan artículos y categorías en build-time (importados desde
// src/data/help-content.ts) y la coincidencia ocurre en el navegador,
// por lo que no hay llamadas de red ni estados de carga que simular.
//
// Se inicializa una vez por cada <SearchBar/> presente en la página
// (puede haber más de una: la del header y la del home), cada una con
// sus propios data-attributes para no pisarse entre sí.

import { ARTICLES, CATEGORIES, articleHref, categoryHref } from "../data/help-content";

type ResultKind = "articulo" | "categoria";

interface SearchItem {
  kind: ResultKind;
  title: string;
  excerpt: string;
  href: string;
  haystack: string; // título + excerpt + keywords, normalizado
  categoryTitle?: string;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, ""); // quita acentos para comparar
}

function buildIndex(): SearchItem[] {
  const items: SearchItem[] = ARTICLES.map((a) => {
    const category = CATEGORIES.find((c) => c.slug === a.categorySlug);
    return {
      kind: "articulo",
      title: a.title,
      excerpt: a.excerpt,
      href: articleHref(a),
      categoryTitle: category?.title,
      haystack: normalize([a.title, a.excerpt, category?.title ?? "", ...a.keywords].join(" ")),
    };
  });

  const categoryItems: SearchItem[] = CATEGORIES.map((c) => ({
    kind: "categoria",
    title: c.title,
    excerpt: c.description,
    href: categoryHref(c),
    haystack: normalize([c.title, c.description].join(" ")),
  }));

  return [...items, ...categoryItems];
}

function score(item: SearchItem, query: string): number {
  const q = normalize(query);
  const title = normalize(item.title);
  if (title === q) return 100;
  if (title.startsWith(q)) return 80;
  if (title.includes(q)) return 60;
  if (item.haystack.includes(q)) return 30;
  return 0;
}

function highlight(text: string, query: string): string {
  if (!query.trim()) return text;
  const q = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${q})`, "ig");
  return text.replace(re, "<mark>$1</mark>");
}

const KIND_LABEL: Record<ResultKind, string> = {
  articulo: "Artículo",
  categoria: "Categoría",
};

export function initSearch(root: ParentNode = document) {
  const bars = root.querySelectorAll<HTMLElement>("[data-searchbar]");
  if (!bars.length) return;

  const index = buildIndex();

  bars.forEach((bar) => {
    const input = bar.querySelector<HTMLInputElement>("[data-search-input]");
    const resultsEl = bar.querySelector<HTMLElement>("[data-search-results]");
    const emptyEl = bar.querySelector<HTMLElement>("[data-search-empty]");
    const hintEl = bar.querySelector<HTMLElement>("[data-search-hint]");
    if (!input || !resultsEl) return;

    let activeIndex = -1;
    let currentResults: SearchItem[] = [];

    function render(query: string) {
      resultsEl!.innerHTML = "";
      activeIndex = -1;

      if (!query.trim()) {
        currentResults = [];
        resultsEl!.classList.add("hidden");
        emptyEl?.classList.add("hidden");
        hintEl?.classList.remove("hidden");
        return;
      }

      hintEl?.classList.add("hidden");

      currentResults = index
        .map((item) => ({ item, s: score(item, query) }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, 8)
        .map((r) => r.item);

      if (currentResults.length === 0) {
        resultsEl!.classList.add("hidden");
        emptyEl?.classList.remove("hidden");
        return;
      }

      emptyEl?.classList.add("hidden");
      resultsEl!.classList.remove("hidden");

      currentResults.forEach((item, i) => {
        const a = document.createElement("a");
        a.href = item.href;
        a.className = "search-result";
        a.dataset.index = String(i);
        a.innerHTML = `
          <span class="mt-0.5 shrink-0 font-mono text-[10px] uppercase tracking-wide text-inksoft bg-paper border border-line rounded px-1.5 py-0.5">${KIND_LABEL[item.kind]}</span>
          <span class="min-w-0">
            <span class="block font-bold text-[14px] text-ink truncate">${highlight(item.title, query)}</span>
            <span class="block text-[12.5px] text-inksoft truncate">${item.categoryTitle ? item.categoryTitle + " · " : ""}${highlight(item.excerpt, query)}</span>
          </span>`;
        resultsEl!.appendChild(a);
      });
    }

    function setActive(i: number) {
      const links = resultsEl!.querySelectorAll<HTMLAnchorElement>(".search-result");
      links.forEach((l) => l.classList.remove("active"));
      if (i >= 0 && i < links.length) {
        activeIndex = i;
        links[i].classList.add("active");
        links[i].scrollIntoView({ block: "nearest" });
      } else {
        activeIndex = -1;
      }
    }

    input.addEventListener("input", () => render(input.value));

    input.addEventListener("keydown", (e) => {
      if (!currentResults.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive(Math.min(activeIndex + 1, currentResults.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(Math.max(activeIndex - 1, 0));
      } else if (e.key === "Enter") {
        const target =
          activeIndex >= 0 ? currentResults[activeIndex] : currentResults[0];
        if (target) window.location.href = target.href;
      } else if (e.key === "Escape") {
        input.value = "";
        render("");
        bar.dispatchEvent(new CustomEvent("search:close", { bubbles: true }));
      }
    });

    // estado inicial
    render(input.value);
  });
}
