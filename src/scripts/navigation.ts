// Navegación: menú móvil, overlay de búsqueda del header y
// resaltado de la sección activa dentro de un artículo largo.

export function initMobileMenu(root: ParentNode = document) {
  const toggle = root.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const panel = root.querySelector<HTMLElement>("[data-menu-panel]");
  if (!toggle || !panel) return;

  const close = () => {
    panel.classList.add("hidden");
    toggle.setAttribute("aria-expanded", "false");
  };
  const open = () => {
    panel.classList.remove("hidden");
    toggle.setAttribute("aria-expanded", "true");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    isOpen ? close() : open();
  });

  panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

export function initSearchOverlay(root: ParentNode = document) {
  const openBtn = root.querySelector<HTMLButtonElement>("[data-search-open]");
  const overlay = root.querySelector<HTMLElement>("[data-search-overlay]");
  const closeBtn = root.querySelector<HTMLButtonElement>("[data-search-close]");
  if (!openBtn || !overlay) return;

  const input = overlay.querySelector<HTMLInputElement>("[data-search-input]");

  const open = () => {
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => input?.focus());
  };
  const close = () => {
    overlay.classList.add("hidden");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  overlay.addEventListener("search:close", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.classList.contains("hidden")) close();
    if ((e.key === "/" || (e.metaKey && e.key === "k")) && overlay.classList.contains("hidden")) {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
      e.preventDefault();
      open();
    }
  });
}

/** Resalta en el sidebar/breadcrumb el enlace cuya sección está en viewport. */
export function initActiveSection(root: ParentNode = document) {
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>("[data-section-link]"));
  if (!links.length) return;

  const sections = links
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      return id ? document.getElementById(id) : null;
    })
    .filter((el): el is HTMLElement => Boolean(el));

  if (!sections.length) return;

  const setActive = (id: string) => {
    links.forEach((l) => {
      l.classList.toggle("text-navy", l.getAttribute("href") === `#${id}`);
      l.classList.toggle("font-bold", l.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-20% 0px -70% 0px" },
  );

  sections.forEach((s) => observer.observe(s));
}

export function initAccordion(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-accordion-item]").forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>("[data-accordion-trigger]");
    trigger?.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      item.parentElement
        ?.querySelectorAll("[data-accordion-item]")
        .forEach((sibling) => sibling.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
      trigger.setAttribute("aria-expanded", String(!wasOpen));
    });
  });
}

/** Botón "¿Te fue útil?" — guarda la respuesta en localStorage (no hay backend). */
export function initFeedback(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-feedback]").forEach((widget) => {
    const slug = widget.dataset.feedback;
    const buttons = widget.querySelectorAll<HTMLButtonElement>("[data-feedback-choice]");
    const thanks = widget.querySelector<HTMLElement>("[data-feedback-thanks]");
    const prompt = widget.querySelector<HTMLElement>("[data-feedback-prompt]");

    const storageKey = `nomenex-ayuda:feedback:${slug}`;
    if (slug && localStorage.getItem(storageKey)) {
      prompt?.classList.add("hidden");
      thanks?.classList.remove("hidden");
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (slug) {
          try {
            localStorage.setItem(storageKey, btn.dataset.feedbackChoice ?? "si");
          } catch {
            /* localStorage puede no estar disponible (modo privado); no es crítico */
          }
        }
        prompt?.classList.add("hidden");
        thanks?.classList.remove("hidden");
      });
    });
  });
}
