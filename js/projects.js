/*==================================================
PORTFÓLIO - IGOR CRUZ
projects.js - Renderização, filtros, busca e carrosséis
==================================================*/

(function () {
    "use strict";

    const projects = window.PROJECTS || [];
    const categories = window.PROJECT_CATEGORIES || [];

    const grid = document.getElementById("projects-container");
    const filtersEl = document.getElementById("project-filters");
    const searchEl = document.getElementById("project-search");
    const countEl = document.getElementById("project-count");
    const emptyEl = document.getElementById("projects-empty");
    const resetEl = document.getElementById("projects-reset");

    if (!grid) return;

    // Cores no estilo do GitHub para cada linguagem
    const LANG_COLORS = {
        "Python": "#3572A5",
        "Jupyter Notebook": "#DA5B0B",
        "JavaScript": "#E9D44C",
        "TypeScript": "#3178C6",
        "HTML": "#E34C26",
        "CSS": "#7A4FBF",
        "T-SQL": "#E38C00",
        "PL/pgSQL": "#4A7FB5",
        "Mako": "#8A9199"
    };

    const categoryLabel = Object.fromEntries(categories.map(c => [c.id, c.label]));
    const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

    const state = { category: "todos", query: "" };

    /* ---------- Utilitários ---------- */
    const escapeHtml = (s) => String(s).replace(/[&<>"']/g, ch => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));

    const normalize = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

    const formatDate = (ym) => {
        const [y, m] = ym.split("-");
        return `${MONTHS[parseInt(m, 10) - 1]}/${y}`;
    };

    const repoPath = (url) => url.replace("https://github.com/", "");

    /* ---------- Templates ---------- */
    function mediaTemplate(p, index) {
        if (p.images && p.images.length) {
            const slides = p.images.map((src, i) => `
                <div class="carousel-slide${i === 0 ? " active" : ""}" ${i === 0 ? "" : 'aria-hidden="true"'}>
                    <img src="${src}" alt="${escapeHtml(p.title)}: captura ${i + 1} de ${p.images.length}"
                         loading="lazy" decoding="async" width="1200" height="675">
                </div>`).join("");

            const controls = p.images.length > 1 ? `
                <button class="carousel-btn prev" type="button" aria-label="Imagem anterior de ${escapeHtml(p.title)}">
                    <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
                </button>
                <button class="carousel-btn next" type="button" aria-label="Próxima imagem de ${escapeHtml(p.title)}">
                    <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                </button>
                <div class="carousel-dots">
                    ${p.images.map((_, i) => `
                        <button class="carousel-dot${i === 0 ? " active" : ""}" type="button" data-slide="${i}"
                                aria-label="Ver imagem ${i + 1}"${i === 0 ? ' aria-current="true"' : ""}></button>`).join("")}
                </div>
                <span class="slide-counter" aria-hidden="true">1/${p.images.length}</span>` : "";

            return `
                <div class="project-media" data-carousel id="carousel-${index}">
                    <div class="carousel-track">${slides}</div>
                    ${controls}
                </div>`;
        }

        // Capa gerada a partir dos dados reais do repositório
        const langs = (p.languages || []).slice(0, 3).map(([name, pct]) => `
            <li>
                <span>${escapeHtml(name)}</span>
                <span class="bar"><span style="--w:${pct}%; --c:${LANG_COLORS[name] || "var(--accent)"}"></span></span>
                <span class="pct">${pct}%</span>
            </li>`).join("");

        return `
            <div class="project-media" aria-hidden="true">
                <div class="code-cover">
                    <div class="code-cover-top"><i></i><i></i><i></i><span>~/${escapeHtml(repoPath(p.repo))}</span></div>
                    <p class="code-cover-title">${escapeHtml(p.title)}</p>
                    <ul class="code-cover-langs">${langs}</ul>
                </div>
            </div>`;
    }

    function cardTemplate(p, index) {
        const status = p.status
            ? `<span class="sep">/</span><span class="badge ${p.status === "Concluído" ? "is-done" : "is-wip"}">${escapeHtml(p.status)}</span>`
            : "";

        const langBar = (p.languages || []).map(([name, pct]) =>
            `<span style="width:${pct}%; --c:${LANG_COLORS[name] || "var(--accent)"}" title="${escapeHtml(name)} ${pct}%"></span>`
        ).join("");

        const legend = (p.languages || []).slice(0, 3).map(([name, pct]) =>
            `<li style="--c:${LANG_COLORS[name] || "var(--accent)"}">${escapeHtml(name)} ${pct}%</li>`
        ).join("");

        const demo = p.demo ? `
            <a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                ${escapeHtml(p.demoLabel || "Ver online")} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>` : "";

        return `
            <article class="project-card${p.featured ? " is-featured" : ""}" data-category="${p.category}" aria-labelledby="pt-${p.slug}">
                ${mediaTemplate(p, index)}
                <div class="project-body">
                    <div class="project-meta">
                        <span class="cat">${escapeHtml(categoryLabel[p.category] || p.category)}</span>
                        <span class="sep">/</span>
                        <time datetime="${p.created}">${formatDate(p.created)}</time>
                        ${status}
                    </div>

                    <h3 id="pt-${p.slug}">${escapeHtml(p.title)}</h3>
                    <p>${escapeHtml(p.description)}</p>

                    <ul class="tags" aria-label="Tecnologias">
                        ${p.stack.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
                    </ul>

                    <div class="lang-bar" role="img" aria-label="Linguagens do repositório: ${escapeHtml((p.languages || []).map(([n, v]) => `${n} ${v}%`).join(", "))}">${langBar}</div>
                    <ul class="lang-legend" aria-hidden="true">${legend}</ul>

                    <div class="project-links">
                        <a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
                            <i class="fa-brands fa-github" aria-hidden="true"></i> Código
                        </a>
                        ${demo}
                    </div>
                </div>
            </article>`;
    }

    /* ---------- Filtros ---------- */
    function renderFilters() {
        if (!filtersEl) return;
        filtersEl.innerHTML = categories.map(c => {
            const total = c.id === "todos" ? projects.length : projects.filter(p => p.category === c.id).length;
            return `
                <button type="button" class="filter-btn" data-filter="${c.id}" aria-pressed="${c.id === state.category}">
                    ${escapeHtml(c.label)} <span class="count">${String(total).padStart(2, "0")}</span>
                </button>`;
        }).join("");

        filtersEl.addEventListener("click", (e) => {
            const btn = e.target.closest(".filter-btn");
            if (!btn) return;
            state.category = btn.dataset.filter;
            filtersEl.querySelectorAll(".filter-btn").forEach(b =>
                b.setAttribute("aria-pressed", String(b === btn)));
            render(true);
        });
    }

    function matches(p) {
        if (state.category !== "todos" && p.category !== state.category) return false;
        if (!state.query) return true;
        const haystack = normalize([p.title, p.description, p.stack.join(" "), categoryLabel[p.category], repoPath(p.repo)].join(" "));
        return state.query.split(/\s+/).every(term => haystack.includes(term));
    }

    /* ---------- Render ---------- */
    function render(animate) {
        const list = projects.filter(matches);
        // Destaque só faz sentido na visão completa, sem busca
        const allowFeatured = state.category === "todos" && !state.query;

        grid.innerHTML = list.map((p, i) => cardTemplate(allowFeatured ? p : { ...p, featured: false }, i)).join("");

        if (countEl) {
            countEl.textContent = list.length === projects.length
                ? `// ${projects.length} projetos`
                : `// mostrando ${list.length} de ${projects.length} projetos`;
        }
        if (emptyEl) emptyEl.hidden = list.length > 0;

        const cards = grid.querySelectorAll(".project-card");
        cards.forEach((card, i) => {
            if (animate) {
                card.style.animationDelay = `${Math.min(i, 8) * 50}ms`;
                card.classList.add("is-entering", "is-visible");
            }
        });

        initCarousels();
        initSpotlight();
        observeCards(cards);
    }

    /* ---------- Carrosséis ---------- */
    function initCarousels() {
        grid.querySelectorAll("[data-carousel]").forEach(carousel => {
            const slides = carousel.querySelectorAll(".carousel-slide");
            const dots = carousel.querySelectorAll(".carousel-dot");
            const counter = carousel.querySelector(".slide-counter");
            if (slides.length < 2) return;

            let current = 0;

            const go = (next) => {
                slides[current].classList.remove("active");
                slides[current].setAttribute("aria-hidden", "true");
                if (dots[current]) {
                    dots[current].classList.remove("active");
                    dots[current].removeAttribute("aria-current");
                }

                current = (next + slides.length) % slides.length;

                slides[current].classList.add("active");
                slides[current].removeAttribute("aria-hidden");
                if (dots[current]) {
                    dots[current].classList.add("active");
                    dots[current].setAttribute("aria-current", "true");
                }
                if (counter) counter.textContent = `${current + 1}/${slides.length}`;
            };

            carousel.querySelector(".prev")?.addEventListener("click", () => go(current - 1));
            carousel.querySelector(".next")?.addEventListener("click", () => go(current + 1));
            dots.forEach(dot => dot.addEventListener("click", () => go(parseInt(dot.dataset.slide, 10))));

            // Gesto de arrastar no celular
            let startX = null;
            carousel.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
            carousel.addEventListener("touchend", (e) => {
                if (startX === null) return;
                const dx = e.changedTouches[0].clientX - startX;
                if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
                startX = null;
            });

            // Setas do teclado quando o foco está no carrossel
            carousel.addEventListener("keydown", (e) => {
                if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
                if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
            });
        });
    }

    /* ---------- Brilho que segue o mouse ---------- */
    function initSpotlight() {
        if (!window.matchMedia("(hover: hover)").matches) return;
        grid.querySelectorAll(".project-card").forEach(card => {
            card.addEventListener("pointermove", (e) => {
                const r = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - r.left}px`);
                card.style.setProperty("--my", `${e.clientY - r.top}px`);
            });
        });
    }

    /* ---------- Entrada dos cards ao rolar ---------- */
    let cardObserver = null;
    function observeCards(cards) {
        if (!("IntersectionObserver" in window)) {
            cards.forEach(c => c.classList.add("is-visible"));
            return;
        }
        if (!cardObserver) {
            cardObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        cardObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: .15 });
        }
        cards.forEach(c => { if (!c.classList.contains("is-visible")) cardObserver.observe(c); });
    }

    /* ---------- Busca ---------- */
    let searchTimer;
    searchEl?.addEventListener("input", () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            state.query = normalize(searchEl.value.trim());
            render(true);
        }, 160);
    });

    resetEl?.addEventListener("click", () => {
        state.category = "todos";
        state.query = "";
        if (searchEl) searchEl.value = "";
        filtersEl?.querySelectorAll(".filter-btn").forEach(b =>
            b.setAttribute("aria-pressed", String(b.dataset.filter === "todos")));
        render(true);
        searchEl?.focus();
    });

    /* ---------- Dados para os contadores ---------- */
    window.PORTFOLIO_STATS = {
        projects: projects.length,
        techs: new Set(projects.flatMap(p => p.stack.map(s => s.toLowerCase()))).size
    };

    renderFilters();
    render(false);
})();
