document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Accessible mobile navigation
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const closeMenu = () => {
        if (!hamburger || !navLinks) return;
        navLinks.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
    };
    if (hamburger && navLinks) {
        hamburger.setAttribute("aria-label", "باز کردن منو");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            hamburger.setAttribute("aria-expanded", String(isOpen));
        });
        navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });
    }

    // Homepage typing line
    const typedSpan = document.getElementById("typed-text");
    if (typedSpan) {
        const texts = document.documentElement.lang === "en" ? ["Custom websites for ambitious brands", "Modern design. Thoughtful engineering.", "Digital experiences that stay memorable."] : ["سایت اختصاصی برای برند شما", "طراحی مدرن، سریع و هدفمند", "تجربه‌ای که ماندگار می‌شود"];
        let index = 0, charIndex = 0, deleting = false;
        const typeEffect = () => {
            const current = texts[index];
            typedSpan.textContent = current.substring(0, charIndex + (deleting ? 0 : 1));
            charIndex += deleting ? -1 : 1;
            if (!deleting && charIndex >= current.length) {
                deleting = true;
                window.setTimeout(typeEffect, 1900);
                return;
            }
            if (deleting && charIndex <= 0) {
                deleting = false;
                index = (index + 1) % texts.length;
                window.setTimeout(typeEffect, 450);
                return;
            }
            window.setTimeout(typeEffect, deleting ? 38 : 72);
        };
        if (prefersReducedMotion) typedSpan.textContent = texts[0];
        else typeEffect();
    }

    // Compact glass navigation on scroll
    const navbar = document.querySelector(".navbar");
    if (navbar) {
        const updateNavbar = () => {
            navbar.classList.toggle("is-scrolled", window.scrollY > 40);
        };
        updateNavbar();
        window.addEventListener("scroll", updateNavbar, { passive: true });
    }

    // Subtle electric-blue particle field (disabled for reduced motion / small screens)
    const canvas = document.getElementById("particles-canvas");
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
            let particles = [], width = 0, height = 0, frame = 0;
            const resize = () => {
                const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = Math.floor(width * ratio);
                canvas.height = Math.floor(height * ratio);
                ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
                const count = width < 700 ? 18 : 34;
                particles = Array.from({ length: count }, () => ({
                    x: Math.random() * width, y: Math.random() * height,
                    vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
                    radius: Math.random() * 1.2 + .4
                }));
            };
            const draw = () => {
                frame = requestAnimationFrame(draw);
                ctx.clearRect(0, 0, width, height);
                particles.forEach((p, i) => {
                    p.x += p.vx; p.y += p.vy;
                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    ctx.fillStyle = "rgba(105, 150, 255, .48)";
                    ctx.fill();
                    for (let j = i + 1; j < particles.length; j++) {
                        const q = particles[j], dx = p.x - q.x, dy = p.y - q.y;
                        const distance = Math.hypot(dx, dy);
                        if (distance < 105) {
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
                            ctx.strokeStyle = `rgba(69, 226, 242, ${.075 * (1 - distance / 105)})`;
                            ctx.lineWidth = .6; ctx.stroke();
                        }
                    }
                });
            };
            resize();
            window.addEventListener("resize", resize, { passive: true });
            draw();
            document.addEventListener("visibilitychange", () => {
                if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0; }
                else if (!document.hidden && !frame) draw();
            });
        }
    }

    // Interactive hero playground: real state changes, not a decorative animation.
    const playground = document.getElementById("hero-playground");
    if (playground) {
        const stage = playground.querySelector(".playground-stage");
        const layoutButtons = playground.querySelectorAll("[data-layout].play-control");
        const themeButtons = playground.querySelectorAll(".theme-swatch");
        const cards = playground.querySelectorAll(".preview-card");
        const selection = document.getElementById("preview-selection");
        const remix = document.getElementById("playground-remix");
        const isEnglish = document.documentElement.lang === "en";
        playground.querySelectorAll("[data-fa][data-en]").forEach(node => { node.innerHTML = node.dataset[isEnglish ? "en" : "fa"]; });
        const copy = {
            store: { fa: ["ایده‌هایت را<br>قابل لمس کن.", "فراتر از معمول", "شروع کن"], en: ["Make your<br>ideas tangible.", "BEYOND ORDINARY", "GET STARTED"] },
            portfolio: { fa: ["کارهایت<br>حرف می‌زنند.", "داستان هر پروژه", "دیدن پروژه‌ها"], en: ["Let your work<br>speak louder.", "THE WORK / THE STORY", "EXPLORE WORK"] },
            studio: { fa: ["متفاوت فکر کن.<br>متفاوت بساز.", "آینده را طراحی کن", "بیشتر بدان"], en: ["Think different.<br>Build different.", "DESIGN THE FUTURE", "DISCOVER MORE"] }
        };
        let currentLayout = "store";
        let remixCount = 0;
        const applyLayout = layout => {
            currentLayout = layout;
            stage.dataset.layout = layout;
            const content = copy[layout][isEnglish ? "en" : "fa"];
            playground.querySelector(".preview-headline").innerHTML = content[0];
            playground.querySelector(".preview-kicker").textContent = content[1];
            playground.querySelector(".preview-cta").innerHTML = content[2] + " <b>↗</b>";
            layoutButtons.forEach(button => {
                const active = button.dataset.layout === layout;
                button.classList.toggle("is-active", active);
                button.setAttribute("aria-pressed", String(active));
            });
            if (selection) selection.textContent = isEnglish ? "EXPERIENCE: " + layout.toUpperCase() : "تجربه: " + ({store:"فروشگاه",portfolio:"نمونه‌کار",studio:"استودیو"}[layout]);
        };
        const applyTheme = theme => {
            stage.dataset.theme = theme;
            playground.dataset.theme = theme;
            themeButtons.forEach(button => {
                const active = button.dataset.theme === theme;
                button.classList.toggle("is-active", active);
                button.setAttribute("aria-pressed", String(active));
            });
        };
        layoutButtons.forEach(button => button.addEventListener("click", () => applyLayout(button.dataset.layout)));
        themeButtons.forEach(button => button.addEventListener("click", () => applyTheme(button.dataset.theme)));
        cards.forEach((card, index) => {
            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");
            card.setAttribute("aria-label", (isEnglish ? "Select design element " : "انتخاب جزء طراحی ") + (index + 1));
            const selectCard = () => {
                cards.forEach(item => item.classList.toggle("is-selected", item === card));
                if (selection) selection.textContent = isEnglish ? "ELEMENT 0" + (index + 1) + " / SELECTED" : "جزء " + (index + 1) + " انتخاب شد";
            };
            card.addEventListener("click", selectCard);
            card.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectCard(); }
            });
        });
        if (remix) remix.addEventListener("click", () => {
            remixCount++;
            const layouts = ["store", "portfolio", "studio"];
            const themes = ["cyan", "violet", "lime"];
            applyLayout(layouts[(layouts.indexOf(currentLayout) + 1 + (remixCount % 2)) % layouts.length]);
            applyTheme(themes[remixCount % themes.length]);
            const cardOrder = Array.from(playground.querySelectorAll(".preview-card"));
            cardOrder.forEach(card => card.classList.remove("is-selected"));
            if (selection) selection.textContent = isEnglish ? "NEW COMBINATION / " + String(remixCount).padStart(2, "0") : "ترکیب تازه / " + String(remixCount).padStart(2, "0");
            playground.classList.remove("is-remixing");
            void playground.offsetWidth;
            playground.classList.add("is-remixing");
        });
        applyLayout("store");
        applyTheme("cyan");
    }

    // Lightweight reveal, with a no-observer fallback
    const revealElements = document.querySelectorAll(".card, .portfolio-item, .section-title, .process-step");
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: .12 });
        revealElements.forEach(element => {
            element.classList.add("will-reveal");
            observer.observe(element);
        });
    }
});
