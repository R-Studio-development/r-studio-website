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
