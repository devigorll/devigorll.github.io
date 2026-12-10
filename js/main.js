/*==================================================
PORTFÓLIO - IGOR CRUZ
main.js - Navegação, tema, rolagem, contato
==================================================*/

(function () {
    "use strict";

    const root = document.documentElement;
    const header = document.getElementById("header");
    const nav = document.getElementById("nav");
    const menuBtn = document.getElementById("menu-btn");
    const themeBtn = document.getElementById("theme-toggle");
    const backToTop = document.getElementById("back-to-top");
    const progressBar = document.getElementById("progress-bar");
    const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];

    /* ---------- Tema claro/escuro ---------- */
    function applyThemeIcon() {
        if (!themeBtn) return;
        const isLight = root.getAttribute("data-theme") === "light";
        const icon = themeBtn.querySelector("i");
        if (icon) icon.className = `fa-solid ${isLight ? "fa-moon" : "fa-sun"}`;
        themeBtn.setAttribute("aria-label", isLight ? "Alternar para tema escuro" : "Alternar para tema claro");
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", isLight ? "#f5f5f2" : "#08090b");
    }

    themeBtn?.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("portfolio-theme", next); } catch (e) { /* modo privado */ }
        applyThemeIcon();
    });

    applyThemeIcon();

    /* ---------- Menu mobile ---------- */
    function setMenu(open) {
        if (!nav || !menuBtn) return;
        nav.classList.toggle("active", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
        document.body.style.overflow = open ? "hidden" : "";
        if (open) {
            header?.classList.remove("is-hidden");
            navLinks[0]?.focus();
        }
    }

    menuBtn?.addEventListener("click", () => setMenu(!nav.classList.contains("active")));

    navLinks.forEach(link => link.addEventListener("click", () => setMenu(false)));

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && nav?.classList.contains("active")) {
            setMenu(false);
            menuBtn?.focus();
        }
    });

    // Fecha o menu se a tela crescer para o layout de desktop
    window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => {
        if (e.matches) setMenu(false);
    });

    /* ---------- Rolagem: progresso, header, topo, link ativo ---------- */
    const sections = navLinks
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    let lastY = window.scrollY;
    let ticking = false;

    function onScroll() {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

        // Esconde o header ao descer e mostra ao subir
        if (header && !nav?.classList.contains("active")) {
            const goingDown = y > lastY;
            header.classList.toggle("is-hidden", goingDown && y > 400);
        }

        backToTop?.classList.toggle("active", y > 600);

        // Link ativo
        const probe = y + window.innerHeight * .35;
        let currentId = null;
        sections.forEach(sec => {
            if (sec.offsetTop <= probe) currentId = sec.id;
        });
        navLinks.forEach(link => {
            const active = link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
        });

        lastY = y;
        ticking = false;
    }

    window.addEventListener("scroll", () => {
        if (!ticking) {
            requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });

    onScroll();

    backToTop?.addEventListener("click", () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.querySelector(".logo")?.focus({ preventScroll: true });
    });

    /* ---------- Copiar e-mail ---------- */
    const copyBtn = document.getElementById("copy-email");
    copyBtn?.addEventListener("click", async () => {
        const feedback = copyBtn.parentElement.querySelector(".copy-feedback");
        const icon = copyBtn.querySelector("i");
        try {
            await navigator.clipboard.writeText(copyBtn.dataset.email);
            if (feedback) feedback.textContent = "E-mail copiado!";
            if (icon) icon.className = "fa-solid fa-check";
        } catch (e) {
            if (feedback) feedback.textContent = "Não foi possível copiar. Selecione o endereço acima.";
        }
        setTimeout(() => {
            if (feedback) feedback.textContent = "";
            if (icon) icon.className = "fa-regular fa-copy";
        }, 2400);
    });

    /* ---------- Formulário de contato (abre o e-mail já preenchido) ---------- */
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    form?.addEventListener("submit", (e) => {
        e.preventDefault();

        const fields = {
            name: form.querySelector("#cf-name"),
            email: form.querySelector("#cf-email"),
            message: form.querySelector("#cf-message")
        };

        let firstInvalid = null;
        Object.values(fields).forEach(input => {
            const valid = input.checkValidity() && input.value.trim() !== "";
            input.closest(".field").classList.toggle("has-error", !valid);
            input.setAttribute("aria-invalid", String(!valid));
            if (!valid && !firstInvalid) firstInvalid = input;
        });

        if (firstInvalid) {
            status.textContent = "Preencha nome, um e-mail válido e a mensagem.";
            status.className = "form-status is-error";
            firstInvalid.focus();
            return;
        }

        const subject = `Contato pelo portfólio: ${fields.name.value.trim()}`;
        const body = `${fields.message.value.trim()}\n\n${fields.name.value.trim()}\n${fields.email.value.trim()}`;
        window.location.href = `mailto:igorcruzlsls@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        status.textContent = "Abrindo seu aplicativo de e-mail com a mensagem pronta...";
        status.className = "form-status is-ok";
    });

    form?.querySelectorAll("input, textarea").forEach(input => {
        input.addEventListener("input", () => {
            if (input.closest(".field").classList.contains("has-error") && input.checkValidity() && input.value.trim()) {
                input.closest(".field").classList.remove("has-error");
                input.setAttribute("aria-invalid", "false");
            }
        });
    });

    /* ---------- Ano no rodapé ---------- */
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
})();
