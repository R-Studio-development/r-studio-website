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

    // Interactive commerce playground: browse, configure, add to bag and switch viewport.
    const playground = document.getElementById("hero-playground");
    if (playground) {
        const stage = playground.querySelector(".playground-stage");
        const layoutButtons = playground.querySelectorAll("[data-layout].play-control");
        const themeButtons = playground.querySelectorAll(".theme-swatch");
        const remix = document.getElementById("playground-remix");
        // Optional freeform layout mode: drag selected storefront elements inside the stage.
        const dragToggle = document.getElementById("playground-drag-toggle");
        const dragReset = document.getElementById("playground-drag-reset");
        const dragTargets = () => [...playground.querySelectorAll(".shop-nav, .shop-toolbar, .shop-categories, .shop-product")];
        let dragMode = false, activeDrag = null, suppressProductClick = false;
        const resetDraggedElements = () => dragTargets().forEach(node => {
            node.style.removeProperty("--drag-x"); node.style.removeProperty("--drag-y");
            node.classList.remove("is-dragged");
        });
        const setDragMode = enabled => {
            dragMode = enabled;
            playground.classList.toggle("is-drag-mode", enabled);
            dragToggle?.classList.toggle("is-active", enabled);
            dragToggle?.setAttribute("aria-pressed", String(enabled));
            dragToggle?.setAttribute("aria-label", enabled ? (isEnglish ? "Turn off element moving" : "پایان جابجایی اجزا") : (isEnglish ? "Turn on element moving" : "شروع جابجایی اجزا"));
        };
        dragToggle?.addEventListener("click", () => setDragMode(!dragMode));
        dragReset?.addEventListener("click", resetDraggedElements);
        dragTargets().forEach(node => {
            node.addEventListener("pointerdown", event => {
                if (!dragMode || event.button !== 0 || event.target.closest("button:not(.shop-product)")) return;
                const rect = node.getBoundingClientRect();
                const stageRect = stage.getBoundingClientRect();
                activeDrag = { node, pointerId:event.pointerId, startX:event.clientX, startY:event.clientY,
                    baseX:parseFloat(node.style.getPropertyValue("--drag-x")) || 0,
                    baseY:parseFloat(node.style.getPropertyValue("--drag-y")) || 0,
                    stageRect, width:rect.width, height:rect.height, moved:false };
                node.setPointerCapture(event.pointerId);
                node.classList.add("is-dragging");
                event.preventDefault();
            });
            node.addEventListener("pointermove", event => {
                if (!activeDrag || activeDrag.node !== node || activeDrag.pointerId !== event.pointerId) return;
                const d=activeDrag, dx=event.clientX-d.startX, dy=event.clientY-d.startY;
                if (Math.abs(dx)+Math.abs(dy)>4) d.moved=true;
                const x=Math.max(-rectLimit(d.width,d.stageRect.width),Math.min(rectLimit(d.width,d.stageRect.width),d.baseX+dx));
                const y=Math.max(-rectLimit(d.height,d.stageRect.height),Math.min(rectLimit(d.height,d.stageRect.height),d.baseY+dy));
                node.style.setProperty("--drag-x",x+"px"); node.style.setProperty("--drag-y",y+"px");
                if(d.moved) { node.classList.add("is-dragged"); suppressProductClick=true; }
            });
            const finishDrag = event => {
                if (!activeDrag || activeDrag.node !== node || activeDrag.pointerId !== event.pointerId) return;
                node.classList.remove("is-dragging"); activeDrag=null;
                if(suppressProductClick) setTimeout(()=>{suppressProductClick=false;},0);
            };
            node.addEventListener("pointerup",finishDrag);
            node.addEventListener("pointercancel",finishDrag);
        });
        function rectLimit(size, available) { return Math.max(12,(available-size)/2); }
        const isEnglish = document.documentElement.lang === "en";
        playground.querySelectorAll("[data-fa][data-en]").forEach(node => { node.innerHTML = node.dataset[isEnglish ? "en" : "fa"]; });
        const products = [
            {name:"Arc Lounge Chair",category:"living",label:"Living / 01",price:420,description:"A sculptural silhouette made for slow afternoons and long conversations.",finish:["Sand","Ink","Moss"]},
            {name:"Mono Speaker",category:"tech",label:"Tech / 02",price:185,description:"Small in footprint. Big on atmosphere. Sound, stripped back to its essentials.",finish:["Cloud","Graphite","Cobalt"]},
            {name:"Halo Table Light",category:"living",label:"Living / 03",price:240,description:"A soft, ambient glow with a shape that feels quietly unexpected.",finish:["Ivory","Black","Amber"]},
            {name:"Everyday Tote",category:"wear",label:"Wear / 04",price:68,description:"An uncomplicated everyday companion, thoughtfully made to go everywhere.",finish:["Natural","Onyx","Olive"]}
        ];
        const grid=document.getElementById("shop-product-grid"), detail=document.getElementById("shop-product-detail"), cartPanel=document.getElementById("shop-cart-panel");
        const cart={}, selectedFinish={}, qtyOutput=document.getElementById("shop-qty");
        let activeProduct=0, quantity=1, activeCategory="all", cartOpen=false;
        const money=value=>"$ "+value.toLocaleString("en-US");
        const renderGrid=()=>{
            let visible=0;
            grid.querySelectorAll(".shop-product").forEach(card=>{
                const product=products[Number(card.dataset.product)], show=activeCategory==="all"||product.category===activeCategory;
                card.hidden=!show; if(show) visible++;
            });
            document.getElementById("shop-result-count").textContent=String(visible).padStart(2,"0")+" OBJECTS";
            playground.querySelectorAll("[data-category]").forEach(button=>{const active=button.dataset.category===activeCategory;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));});
        };
        const openProduct=index=>{
            activeProduct=index; quantity=1; const product=products[index];
            document.getElementById("detail-name").textContent=product.name;
            document.getElementById("detail-category").textContent=product.label.toUpperCase();
            document.getElementById("detail-description").textContent=product.description;
            document.getElementById("detail-price").textContent=money(product.price);
            document.getElementById("detail-art").className="detail-art product-art art-"+["chair","speaker","lamp","bag"][index];
            qtyOutput.textContent=quantity;
            playground.querySelectorAll(".shop-product").forEach(card=>card.classList.toggle("is-picked",Number(card.dataset.product)===index));
            const swatches=document.getElementById("detail-swatches");
            swatches.querySelectorAll("button").forEach((button,i)=>{button.classList.toggle("is-active",i===(selectedFinish[index]||0));button.setAttribute("aria-label",product.finish[i]);});
            document.getElementById("shop-feedback").textContent="";
            grid.hidden=true; detail.hidden=false; cartPanel.hidden=true; cartOpen=false;
            document.getElementById("preview-selection").textContent="VIEWING / "+product.name.toUpperCase();
        };
        const renderCart=()=>{
            const entries=Object.entries(cart).filter(([,item])=>item.qty>0);
            const count=entries.reduce((sum,[,item])=>sum+item.qty,0), subtotal=entries.reduce((sum,[,item])=>sum+item.qty*item.price,0);
            document.getElementById("shop-cart-count").textContent=count;
            document.getElementById("shop-cart-total-count").textContent=count;
            document.getElementById("shop-cart-subtotal").textContent=money(subtotal);
            const target=document.getElementById("shop-cart-items");
            target.innerHTML=entries.length?entries.map(([key,item])=>'<div class="cart-line"><span class="cart-line-art art-'+["chair","speaker","lamp","bag"][item.index]+'"></span><span><b>'+item.name+'</b><small>'+item.finish+' · Qty '+item.qty+'</small></span><strong>'+money(item.qty*item.price)+'</strong><button type="button" data-remove="'+key+'" aria-label="Remove '+item.name+'">×</button></div>').join(""):'<p>Your bag is waiting for something good.</p>';
            target.querySelectorAll("[data-remove]").forEach(button=>button.addEventListener("click",()=>{delete cart[button.dataset.remove];renderCart();}));
        };
        const closePanels=()=>{cartPanel.hidden=true;cartOpen=false;detail.hidden=true;grid.hidden=false;};
        grid.querySelectorAll(".shop-product").forEach(card=>card.addEventListener("click",()=>{if(suppressProductClick)return;openProduct(Number(card.dataset.product));}));
        playground.querySelectorAll("[data-category]").forEach(button=>button.addEventListener("click",()=>{activeCategory=button.dataset.category;renderGrid();}));
        document.getElementById("shop-back").addEventListener("click",()=>{detail.hidden=true;grid.hidden=false;document.getElementById("preview-selection").textContent="SELECT AN OBJECT";});
        document.getElementById("shop-qty-minus").addEventListener("click",()=>{quantity=Math.max(1,quantity-1);qtyOutput.textContent=quantity;});
        document.getElementById("shop-qty-plus").addEventListener("click",()=>{quantity=Math.min(9,quantity+1);qtyOutput.textContent=quantity;});
        document.getElementById("detail-swatches").querySelectorAll("button").forEach((button,index)=>button.addEventListener("click",()=>{selectedFinish[activeProduct]=index;document.querySelectorAll("#detail-swatches button").forEach((item,i)=>item.classList.toggle("is-active",i===index));}));
        document.getElementById("shop-add-button").addEventListener("click",()=>{
            const product=products[activeProduct], finish=product.finish[selectedFinish[activeProduct]||0], key=activeProduct+"-"+finish;
            if(!cart[key])cart[key]={...product,index:activeProduct,finish,qty:0};
            cart[key].qty+=quantity;renderCart();
            document.getElementById("shop-feedback").textContent=quantity+" × "+product.name+" ADDED TO YOUR BAG";
            document.getElementById("preview-selection").textContent="BAG UPDATED / "+document.getElementById("shop-cart-count").textContent+" ITEMS";
        });
        document.getElementById("shop-cart-trigger").addEventListener("click",()=>{detail.hidden=true;grid.hidden=true;cartPanel.hidden=false;cartOpen=true;});
        document.getElementById("shop-cart-close").addEventListener("click",()=>{cartPanel.hidden=true;cartOpen=false;grid.hidden=false;});
        document.getElementById("shop-continue-shopping").addEventListener("click",()=>{cartPanel.hidden=true;cartOpen=false;grid.hidden=false;});
        playground.querySelectorAll("[data-device]").forEach(button=>button.addEventListener("click",()=>{
            const mobile=button.dataset.device==="mobile";playground.classList.toggle("is-mobile-preview",mobile);
            playground.querySelectorAll("[data-device]").forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});
        }));
        layoutButtons.forEach(button=>button.addEventListener("click",()=>{
            const layout=button.dataset.layout;stage.dataset.layout=layout;
            layoutButtons.forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});
            const copy={store:"STORE EXPERIENCE",portfolio:"PORTFOLIO MODE",studio:"STUDIO MODE"};
            document.getElementById("preview-selection").textContent=copy[layout];
            if(layout!=="store"){activeCategory=layout==="portfolio"?"living":"tech";renderGrid();}else{activeCategory="all";renderGrid();}
        }));
        themeButtons.forEach(button=>button.addEventListener("click",()=>{
            const theme=button.dataset.theme;stage.dataset.theme=theme;playground.dataset.theme=theme;
            themeButtons.forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});
        }));
        if(remix)remix.addEventListener("click",()=>{
            const themes=["cyan","violet","lime"],layouts=["store","portfolio","studio"];
            const theme=themes[Math.floor(Math.random()*themes.length)],layout=layouts[Math.floor(Math.random()*layouts.length)];
            stage.dataset.theme=theme;playground.dataset.theme=theme;stage.dataset.layout=layout;
            themeButtons.forEach(item=>{const active=item.dataset.theme===theme;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});
            layoutButtons.forEach(item=>{const active=item.dataset.layout===layout;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});
            activeCategory=layout==="store"?"all":layout==="portfolio"?"living":"tech";renderGrid();
            playground.classList.remove("is-remixing");void playground.offsetWidth;playground.classList.add("is-remixing");
            document.getElementById("preview-selection").textContent="NEW EXPERIENCE / "+layout.toUpperCase();
        });
        renderGrid();renderCart();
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
