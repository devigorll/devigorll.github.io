/*==================================================
PORTFÓLIO - IGOR CRUZ
effects.js - Animações e microinterações

Tudo aqui é decorativo: com prefers-reduced-motion
ativo, os efeitos de movimento são desligados e o
conteúdo aparece direto.
==================================================*/

(function () {
    "use strict";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    /* ---------- Revelar ao rolar (com escalonamento) ---------- */
    const reveals = document.querySelectorAll(".reveal");

    if (reduceMotion || !("IntersectionObserver" in window)) {
        reveals.forEach(el => el.classList.add("is-visible"));
    } else {
        // Pequeno atraso em cascata para irmãos que entram juntos
        const groups = new Map();
        reveals.forEach(el => {
            const parent = el.parentElement;
            const i = groups.get(parent) || 0;
            el.style.setProperty("--delay", `${Math.min(i, 6) * 0.08}s`);
            groups.set(parent, i + 1);
        });

        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });

        reveals.forEach(el => io.observe(el));
    }

    /* ---------- Efeito de digitação ---------- */
    const typing = document.getElementById("typing");
    if (typing && !reduceMotion) {
        let words = [];
        try { words = JSON.parse(typing.dataset.words || "[]"); } catch (e) { words = []; }

        if (words.length) {
            // O texto completo fica em um span oculto visualmente; este é só decorativo
            let w = 0, c = words[0].length, deleting = true;

            const tick = () => {
                const word = words[w];
                c += deleting ? -1 : 1;
                typing.textContent = word.slice(0, c);

                let delay = deleting ? 40 : 85;
                if (!deleting && c === word.length) { delay = 2200; deleting = true; }
                else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }

                setTimeout(tick, delay);
            };

            setTimeout(tick, 2600);
        }
    }

    /* ---------- Contadores ---------- */
    const counters = document.querySelectorAll(".counter");
    const stats = window.PORTFOLIO_STATS || {};

    counters.forEach(el => {
        const target = el.dataset.source ? stats[el.dataset.source] : parseInt(el.dataset.target, 10);
        el.dataset.final = Number.isFinite(target) ? target : 0;
        if (reduceMotion) el.textContent = el.dataset.final;
    });

    if (!reduceMotion && "IntersectionObserver" in window) {
        const countIO = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const end = parseInt(el.dataset.final, 10);
                const start = performance.now();
                const dur = 1400;
                const step = (now) => {
                    const t = Math.min((now - start) / dur, 1);
                    const eased = 1 - Math.pow(1 - t, 3);
                    el.textContent = Math.round(end * eased);
                    if (t < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
                countIO.unobserve(el);
            });
        }, { threshold: .6 });
        counters.forEach(el => countIO.observe(el));
    } else {
        counters.forEach(el => { el.textContent = el.dataset.final; });
    }

    /* ---------- Acordeão de skills ---------- */
    document.querySelectorAll(".acc-trigger").forEach(btn => {
        btn.addEventListener("click", () => {
            const item = btn.closest(".acc-item");
            const open = btn.getAttribute("aria-expanded") === "true";
            btn.setAttribute("aria-expanded", String(!open));
            item.classList.toggle("is-open", !open);
        });
    });

    /* ---------- Linha do tempo que "se desenha" ---------- */
    const timeline = document.querySelector(".timeline");
    if (timeline) {
        if (reduceMotion) {
            timeline.style.setProperty("--timeline-progress", 1);
        } else {
            let pending = false;
            const update = () => {
                const r = timeline.getBoundingClientRect();
                const vh = window.innerHeight;
                const p = Math.min(Math.max((vh * .7 - r.top) / r.height, 0), 1);
                timeline.style.setProperty("--timeline-progress", p.toFixed(3));
                pending = false;
            };
            window.addEventListener("scroll", () => {
                if (!pending) { pending = true; requestAnimationFrame(update); }
            }, { passive: true });
            update();
        }
    }

    // A partir daqui, apenas efeitos de mouse com movimento permitido
    if (reduceMotion || !finePointer) return;

    /* ---------- Cursor ---------- */
    const cursor = document.querySelector(".cursor");
    if (cursor) {
        let mx = -100, my = -100, cx = -100, cy = -100, running = false;

        const loop = () => {
            cx += (mx - cx) * .18;
            cy += (my - cy) * .18;
            cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
            if (Math.abs(mx - cx) > .1 || Math.abs(my - cy) > .1) requestAnimationFrame(loop);
            else running = false;
        };

        window.addEventListener("pointermove", (e) => {
            if (e.pointerType !== "mouse") return;
            mx = e.clientX; my = e.clientY;
            cursor.classList.add("is-active");
            if (!running) { running = true; requestAnimationFrame(loop); }
        }, { passive: true });

        document.addEventListener("pointerleave", () => cursor.classList.remove("is-active"));

        document.addEventListener("pointerover", (e) => {
            const hit = e.target.closest("a, button, input, textarea, .project-card .project-media");
            cursor.classList.toggle("is-hover", Boolean(hit));
        });
    }

    /* ---------- Botões magnéticos ---------- */
    document.querySelectorAll(".magnetic").forEach(el => {
        el.addEventListener("pointermove", (e) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left - r.width / 2) * .25;
            const y = (e.clientY - r.top - r.height / 2) * .35;
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
        el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });

    /* ---------- Retrato com inclinação 3D + parallax do hero ---------- */
    const portrait = document.querySelector("[data-tilt]");
    const hero = document.querySelector(".hero");
    const heroWord = document.querySelector(".hero-word");
    const chips = document.querySelectorAll(".float-chip");

    if (hero && portrait) {
        hero.addEventListener("pointermove", (e) => {
            const r = hero.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - .5;
            const py = (e.clientY - r.top) / r.height - .5;
            portrait.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`;
            chips.forEach((chip, i) => {
                const depth = (i + 1) * 6;
                chip.style.translate = `${px * depth}px ${py * depth}px`;
            });
        });
        hero.addEventListener("pointerleave", () => {
            portrait.style.transform = "";
            chips.forEach(chip => { chip.style.translate = ""; });
        });
    }

    if (heroWord) {
        let pending = false;
        window.addEventListener("scroll", () => {
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => {
                const y = Math.min(window.scrollY, window.innerHeight);
                heroWord.style.transform = `translateX(calc(-50% - ${y * .25}px))`;
                pending = false;
            });
        }, { passive: true });
    }
})();
