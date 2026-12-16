document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Accessible, touch-friendly mobile navigation with backdrop and scroll lock.
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    let navBackdrop = null;
    const setMenuLabel = () => {
        if (!hamburger) return;
        const isEnglish = document.documentElement.lang === "en";
        hamburger.setAttribute("aria-label", isEnglish
            ? (hamburger.getAttribute("aria-expanded") === "true" ? "Close menu" : "Open menu")
            : (hamburger.getAttribute("aria-expanded") === "true" ? "بستن منو" : "باز کردن منو"));
    };
    const closeMenu = (restoreFocus = false) => {
        if (!hamburger || !navLinks) return;
        navLinks.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.classList.remove("mobile-menu-open");
        navBackdrop?.classList.remove("is-visible");
        navLinks.setAttribute("aria-hidden", "true");
        setMenuLabel();
        if (restoreFocus) hamburger.focus({ preventScroll: true });
    };
    if (hamburger && navLinks) {
        if (!navLinks.id) navLinks.id = "primary-navigation";
        hamburger.setAttribute("aria-controls", navLinks.id);
        hamburger.setAttribute("aria-expanded", "false");
        navLinks.setAttribute("aria-hidden", window.matchMedia("(max-width: 768px)").matches ? "true" : "false");
        navBackdrop = document.createElement("button");
        navBackdrop.type = "button";
        navBackdrop.className = "mobile-nav-backdrop";
        navBackdrop.setAttribute("aria-label", document.documentElement.lang === "en" ? "Close menu" : "بستن منو");
        navBackdrop.addEventListener("click", () => closeMenu(true));
        document.body.append(navBackdrop);
        setMenuLabel();

        hamburger.addEventListener("click", () => {
            const isOpen = hamburger.getAttribute("aria-expanded") !== "true";
            if (isOpen) {
                navLinks.classList.add("active");
                hamburger.setAttribute("aria-expanded", "true");
                document.body.classList.add("mobile-menu-open");
                navBackdrop.classList.add("is-visible");
                navLinks.setAttribute("aria-hidden", "false");
                setMenuLabel();
                navLinks.querySelector("a")?.focus({ preventScroll: true });
            } else {
                closeMenu(true);
            }
        });
        navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => closeMenu()));
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && hamburger.getAttribute("aria-expanded") === "true") closeMenu(true);
        });
        document.addEventListener("r-studio:languagechange", setMenuLabel);
        window.matchMedia("(min-width: 769px)").addEventListener?.("change", event => {
            if (event.matches) {
                closeMenu();
                navLinks.setAttribute("aria-hidden", "false");
            } else {
                navLinks.setAttribute("aria-hidden", "true");
            }
        });
    }

    // Homepage typing line — switch copy immediately when the site language changes.
    const typedSpan = document.getElementById("typed-text");
    if (typedSpan) {
        const copy = {
            en: ["Custom websites for ambitious brands", "Modern design. Thoughtful engineering.", "Digital experiences that stay memorable."],
            fa: ["سایت اختصاصی برای برند شما", "طراحی مدرن، سریع و هدفمند", "تجربه‌ای که ماندگار می‌شود"]
        };
        let texts = copy[document.documentElement.lang === "en" ? "en" : "fa"];
        let index = 0, charIndex = 0, deleting = false, generation = 0;
        const schedule = (delay, runId) => window.setTimeout(() => {
            if (runId === generation) typeEffect(runId);
        }, delay);
        const typeEffect = runId => {
            if (runId !== generation) return;
            const current = texts[index];
            typedSpan.textContent = current.substring(0, charIndex + (deleting ? 0 : 1));
            charIndex += deleting ? -1 : 1;
            if (!deleting && charIndex >= current.length) {
                deleting = true;
                schedule(1900, runId);
                return;
            }
            if (deleting && charIndex <= 0) {
                deleting = false;
                index = (index + 1) % texts.length;
                schedule(450, runId);
                return;
            }
            schedule(deleting ? 38 : 72, runId);
        };
        const setTypingLanguage = language => {
            generation++;
            texts = copy[language] || copy.fa;
            index = 0;
            charIndex = 0;
            deleting = false;
            const runId = generation;
            typedSpan.textContent = "";
            if (prefersReducedMotion) typedSpan.textContent = texts[0];
            else typeEffect(runId);
        };
        document.addEventListener("r-studio:languagechange", event => {
            setTypingLanguage(event.detail?.language || (document.documentElement.lang === "en" ? "en" : "fa"));
        });
        setTypingLanguage(document.documentElement.lang === "en" ? "en" : "fa");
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
        let isEnglish = document.documentElement.lang === "en";
        // Mini design editor: select, drag, resize, snap and nudge storefront elements.
        const dragToggle = document.getElementById("playground-drag-toggle");
        const dragReset = document.getElementById("playground-drag-reset");
        const dragTargets = () => [...playground.querySelectorAll(".shop-nav, .shop-toolbar, .shop-categories, .shop-product")];
        let dragMode = false, activePointer = null, selectedNode = null, suppressProductClick = false;
        const readOffset = node => ({
            x: parseFloat(node.style.getPropertyValue("--drag-x")) || 0,
            y: parseFloat(node.style.getPropertyValue("--drag-y")) || 0
        });
        const clearSelection = () => {
            playground.querySelectorAll(".is-editor-selected").forEach(node => node.classList.remove("is-editor-selected"));
            selectedNode = null;
        };
        const selectNode = node => {
            clearSelection();
            selectedNode = node;
            node.classList.add("is-editor-selected");
            node.focus?.({ preventScroll: true });
        };
        const removeHandles = () => playground.querySelectorAll(".editor-resize-handle").forEach(handle => handle.remove());
        const resetDraggedElements = () => {
            dragTargets().forEach(node => {
                node.style.removeProperty("--drag-x");
                node.style.removeProperty("--drag-y");
                node.style.removeProperty("--editor-scale");
                node.classList.remove("is-dragged", "is-editor-selected");
            });
            clearSelection();
            removeHandles();
            updateEditorStatus(isEnglish ? "Layout restored" : "چیدمان به حالت اولیه برگشت");
        };
        const status = document.createElement("span");
        status.className = "editor-status";
        status.setAttribute("aria-live", "polite");
        status.textContent = isEnglish ? "Select an element to edit" : "یک جزء را برای ویرایش انتخاب کن";
        const editorActions = document.createElement("div");
        editorActions.className = "playground-editor-actions";
        if (dragToggle && dragReset) {
            dragToggle.parentNode.insertBefore(editorActions, dragToggle);
            editorActions.append(dragToggle, dragReset, status);
        }
        function updateEditorStatus(message) { status.textContent = message; }
        const setDragMode = enabled => {
            dragMode = enabled;
            playground.classList.toggle("is-drag-mode", enabled);
            dragToggle?.classList.toggle("is-active", enabled);
            dragToggle?.setAttribute("aria-pressed", String(enabled));
            dragToggle?.setAttribute("aria-label", enabled ? (isEnglish ? "Exit design editor" : "خروج از ویرایشگر") : (isEnglish ? "Open design editor" : "باز کردن ویرایشگر طراحی"));
            if (dragToggle) {
                dragToggle.dataset.fa = enabled ? "پایان ویرایش" : "جابجایی اجزا";
                dragToggle.dataset.en = enabled ? "DONE EDITING" : "MOVE ELEMENTS";
                dragToggle.textContent = isEnglish ? dragToggle.dataset.en : dragToggle.dataset.fa;
            }
            if (!enabled) { clearSelection(); removeHandles(); }
            updateEditorStatus(enabled
                ? (isEnglish ? "Drag · resize · arrow keys" : "بکش · تغییر اندازه · کلیدهای جهت‌دار")
                : (isEnglish ? "Preview mode" : "حالت پیش‌نمایش"));
        };
        const snap = value => Math.round(value / 8) * 8;
        const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
        const addResizeHandle = node => {
            removeHandles();
            const handle = document.createElement("span");
            handle.className = "editor-resize-handle";
            handle.setAttribute("role", "presentation");
            node.append(handle);
        };
        dragToggle?.addEventListener("click", () => setDragMode(!dragMode));
        dragReset?.addEventListener("click", resetDraggedElements);

        dragTargets().forEach(node => {
            node.setAttribute("tabindex", "0");
            node.addEventListener("pointerdown", event => {
                if (!dragMode || event.button !== 0 || event.target.closest("button:not(.shop-product)")) return;
                const isResize = event.target.closest(".editor-resize-handle");
                selectNode(node);
                addResizeHandle(node);
                const rect = node.getBoundingClientRect();
                const stageRect = stage.getBoundingClientRect();
                const offset = readOffset(node);
                const baseScale = parseFloat(node.style.getPropertyValue("--editor-scale")) || 1;
                activePointer = {
                    node, pointerId: event.pointerId, mode: isResize ? "resize" : "move",
                    startX: event.clientX, startY: event.clientY,
                    baseX: offset.x, baseY: offset.y,
                    baseWidth: rect.width / baseScale, baseHeight: rect.height / baseScale,
                    baseScale, stageRect, moved: false
                };
                node.setPointerCapture(event.pointerId);
                node.classList.add("is-dragging");
                event.preventDefault();
            });
            node.addEventListener("pointermove", event => {
                const d = activePointer;
                if (!d || d.node !== node || d.pointerId !== event.pointerId) return;
                const dx = event.clientX - d.startX, dy = event.clientY - d.startY;
                if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
                if (d.mode === "resize") {
                    const scale = clamp(d.baseScale * Math.max((d.baseWidth + dx) / d.baseWidth, (d.baseHeight + dy) / d.baseHeight), .72, 1.65);
                    node.style.setProperty("--editor-scale", scale.toFixed(3));
                    updateEditorStatus((isEnglish ? "Scale " : "اندازه ") + Math.round(scale * 100) + "%");
                } else {
                    const x = snap(clamp(d.baseX + dx, -d.stageRect.width * .42, d.stageRect.width * .42));
                    const y = snap(clamp(d.baseY + dy, -d.stageRect.height * .42, d.stageRect.height * .42));
                    node.style.setProperty("--drag-x", x + "px");
                    node.style.setProperty("--drag-y", y + "px");
                    updateEditorStatus("X " + Math.round(x) + " · Y " + Math.round(y));
                }
                if (d.moved) {
                    node.classList.add("is-dragged");
                    suppressProductClick = true;
                }
            });
            const finish = event => {
                if (!activePointer || activePointer.node !== node || activePointer.pointerId !== event.pointerId) return;
                const moved = activePointer.moved;
                node.classList.remove("is-dragging");
                activePointer = null;
                if (moved) window.setTimeout(() => { suppressProductClick = false; }, 80);
            };
            node.addEventListener("pointerup", finish);
            node.addEventListener("pointercancel", finish);
            node.addEventListener("click", event => {
                if (!dragMode) return;
                event.preventDefault();
                event.stopImmediatePropagation();
                if (suppressProductClick) { suppressProductClick = false; return; }
                selectNode(node);
                addResizeHandle(node);
                updateEditorStatus(isEnglish ? "Selected · drag to move, corner to resize" : "انتخاب شد · برای جابه‌جایی بکش، گوشه را برای تغییر اندازه بگیر");
            }, true);
            node.addEventListener("keydown", event => {
                if (!dragMode || !["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key)) return;
                event.preventDefault();
                selectNode(node);
                const offset = readOffset(node), step = event.shiftKey ? 24 : 8;
                const x = offset.x + (event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0);
                const y = offset.y + (event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0);
                node.style.setProperty("--drag-x", snap(x) + "px");
                node.style.setProperty("--drag-y", snap(y) + "px");
                addResizeHandle(node);
                updateEditorStatus("X " + snap(x) + " · Y " + snap(y));
            });
        });

        playground.querySelectorAll("[data-fa][data-en]").forEach(node => { node.innerHTML = node.dataset[isEnglish ? "en" : "fa"]; });
        const products = [
            {name:"Arc Lounge Chair",nameFa:"صندلی آرک",category:"living",label:"Living / 01",labelFa:"خانه / ۰۱",price:420,description:"A sculptural silhouette made for slow afternoons and long conversations.",descriptionFa:"فرمی مجسمه‌وار برای بعدازظهرهای آرام و گفت‌وگوهای طولانی.",finish:["Sand","Ink","Moss"],finishFa:["شن‌ای","جوهر","خزه‌ای"]},
            {name:"Mono Speaker",nameFa:"اسپیکر مونو",category:"tech",label:"Tech / 02",labelFa:"تکنولوژی / ۰۲",price:185,description:"Small in footprint. Big on atmosphere. Sound, stripped back to its essentials.",descriptionFa:"ابعادی جمع‌وجور با صدایی پرقدرت؛ بازگشت صدا به جوهره‌ی اصلی‌اش.",finish:["Cloud","Graphite","Cobalt"],finishFa:["ابری","گرافیتی","لاجوردی"]},
            {name:"Halo Table Light",nameFa:"چراغ رومیزی هالو",category:"living",label:"Living / 03",labelFa:"خانه / ۰۳",price:240,description:"A soft, ambient glow with a shape that feels quietly unexpected.",descriptionFa:"نوری ملایم و فضاساز با فرمی ساده و درعین‌حال متفاوت.",finish:["Ivory","Black","Amber"],finishFa:["عاجی","مشکی","کهربایی"]},
            {name:"Everyday Tote",nameFa:"کیف روزمره",category:"wear",label:"Wear / 04",labelFa:"پوشیدنی / ۰۴",price:68,description:"An uncomplicated everyday companion, thoughtfully made to go everywhere.",descriptionFa:"همراهی ساده و کاربردی برای هر روز؛ طراحی‌شده برای همراهی در همه‌جا.",finish:["Natural","Onyx","Olive"],finishFa:["طبیعی","اونیکس","زیتونی"]}
        ];
        const productName = product => isEnglish ? product.name : product.nameFa;
        const productLabel = product => isEnglish ? product.label : product.labelFa;
        const productDescription = product => isEnglish ? product.description : product.descriptionFa;
        const productFinish = product => isEnglish ? product.finish : product.finishFa;
        const grid=document.getElementById("shop-product-grid"), detail=document.getElementById("shop-product-detail"), cartPanel=document.getElementById("shop-cart-panel");
        const cart={}, selectedFinish={}, qtyOutput=document.getElementById("shop-qty");
        let activeProduct=0, quantity=1, activeCategory="all", cartOpen=false;
        const money=value=>"$ "+value.toLocaleString("en-US");
        const renderGrid=()=>{
            let visible=0;
            grid.querySelectorAll(".shop-product").forEach(card=>{
                const product=products[Number(card.dataset.product)], show=activeCategory==="all"||product.category===activeCategory;
                card.hidden=!show; if(show) visible++;
                card.querySelector(".product-meta b").textContent=productName(product);
                card.querySelector(".product-meta small").textContent=productLabel(product);
            });
            document.getElementById("shop-result-count").textContent=isEnglish?String(visible).padStart(2,"0")+" OBJECTS":visible.toLocaleString("fa-IR")+" محصول";
            playground.querySelectorAll("[data-category]").forEach(button=>{const active=button.dataset.category===activeCategory;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));});
        };
        const openProduct=index=>{
            activeProduct=index; quantity=1; const product=products[index];
            document.getElementById("detail-name").textContent=productName(product);
            document.getElementById("detail-category").textContent=productLabel(product).toUpperCase();
            document.getElementById("detail-description").textContent=productDescription(product);
            document.getElementById("detail-price").textContent=money(product.price);
            document.getElementById("detail-art").className="detail-art product-art art-"+["chair","speaker","lamp","bag"][index];
            qtyOutput.textContent=quantity;
            playground.querySelectorAll(".shop-product").forEach(card=>card.classList.toggle("is-picked",Number(card.dataset.product)===index));
            const swatches=document.getElementById("detail-swatches");
            swatches.querySelectorAll("button").forEach((button,i)=>{button.classList.toggle("is-active",i===(selectedFinish[index]||0));button.setAttribute("aria-label",productFinish(product)[i]);});
            document.getElementById("shop-feedback").textContent="";
            grid.hidden=true; detail.hidden=false; cartPanel.hidden=true; cartOpen=false;
            document.getElementById("preview-selection").textContent=isEnglish?"VIEWING / "+product.name.toUpperCase():"در حال مشاهده / "+product.nameFa;
        };
        const renderCart=()=>{
            const entries=Object.entries(cart).filter(([,item])=>item.qty>0);
            const count=entries.reduce((sum,[,item])=>sum+item.qty,0), subtotal=entries.reduce((sum,[,item])=>sum+item.qty*item.price,0);
            document.getElementById("shop-cart-count").textContent=count;
            document.getElementById("shop-cart-total-count").textContent=count;
            document.getElementById("shop-cart-subtotal").textContent=money(subtotal);
            const target=document.getElementById("shop-cart-items");
            target.innerHTML=entries.length?entries.map(([key,item])=>'<div class="cart-line"><span class="cart-line-art art-'+["chair","speaker","lamp","bag"][item.index]+'"></span><span><b>'+productName(item)+'</b><small>'+productFinish(item)[item.finishIndex]+' · '+(isEnglish?'Qty ':'تعداد ')+item.qty+'</small></span><strong>'+money(item.qty*item.price)+'</strong><button type="button" data-remove="'+key+'" aria-label="'+(isEnglish?"Remove ":"حذف ")+productName(item)+'">×</button></div>').join(""):(isEnglish?'<p>Your bag is waiting for something good.</p>':'<p>سبد خریدت منتظر انتخاب توست.</p>');
            target.querySelectorAll("[data-remove]").forEach(button=>button.addEventListener("click",()=>{delete cart[button.dataset.remove];renderCart();}));
        };
        document.addEventListener("r-studio:languagechange", event => {
            isEnglish = event.detail?.language === "en";
            renderGrid();
            renderCart();
            if (detail && !detail.hidden) {
                const product = products[activeProduct];
                document.getElementById("detail-name").textContent = productName(product);
                document.getElementById("detail-category").textContent = productLabel(product).toUpperCase();
                document.getElementById("detail-description").textContent = productDescription(product);
                document.getElementById("detail-swatches").querySelectorAll("button").forEach((button, index) => button.setAttribute("aria-label", productFinish(product)[index]));
                document.getElementById("preview-selection").textContent = isEnglish ? "VIEWING / " + product.name.toUpperCase() : "در حال مشاهده / " + product.nameFa;
            }
            document.getElementById("shop-feedback").textContent = "";
            if (cartOpen) document.getElementById("preview-selection").textContent = isEnglish ? "BAG UPDATED" : "سبد خرید به‌روز شد";
            else if (detail && !detail.hidden) { /* detail label refreshed above */ }
            else document.getElementById("preview-selection").textContent = isEnglish ? "SELECT AN OBJECT" : "یک محصول را انتخاب کن";
            setDragMode(dragMode);
        });
        const closePanels=()=>{cartPanel.hidden=true;cartOpen=false;detail.hidden=true;grid.hidden=false;};
        grid.querySelectorAll(".shop-product").forEach(card=>card.addEventListener("click",()=>{if(suppressProductClick)return;openProduct(Number(card.dataset.product));}));
        playground.querySelectorAll("[data-category]").forEach(button=>button.addEventListener("click",()=>{activeCategory=button.dataset.category;renderGrid();}));
        document.getElementById("shop-back").addEventListener("click",()=>{detail.hidden=true;grid.hidden=false;document.getElementById("preview-selection").textContent=isEnglish?"SELECT AN OBJECT":"یک محصول را انتخاب کن";});
        document.getElementById("shop-qty-minus").addEventListener("click",()=>{quantity=Math.max(1,quantity-1);qtyOutput.textContent=quantity;});
        document.getElementById("shop-qty-plus").addEventListener("click",()=>{quantity=Math.min(9,quantity+1);qtyOutput.textContent=quantity;});
        document.getElementById("detail-swatches").querySelectorAll("button").forEach((button,index)=>button.addEventListener("click",()=>{selectedFinish[activeProduct]=index;document.querySelectorAll("#detail-swatches button").forEach((item,i)=>item.classList.toggle("is-active",i===index));}));
        document.getElementById("shop-add-button").addEventListener("click",()=>{
            const product=products[activeProduct], finishIndex=selectedFinish[activeProduct]||0, finish=productFinish(product)[finishIndex], key=activeProduct+"-"+finishIndex;
            if(!cart[key])cart[key]={...product,index:activeProduct,finishIndex,qty:0};
            cart[key].qty+=quantity;renderCart();
            document.getElementById("shop-feedback").textContent=isEnglish?quantity+" × "+product.name+" ADDED TO YOUR BAG":quantity.toLocaleString("fa-IR")+" × "+product.nameFa+" به سبد خرید اضافه شد";
            document.getElementById("preview-selection").textContent=isEnglish?"BAG UPDATED / "+document.getElementById("shop-cart-count").textContent+" ITEMS":"سبد خرید به‌روز شد / "+Number(document.getElementById("shop-cart-count").textContent).toLocaleString("fa-IR")+" محصول";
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
            const copy=isEnglish?{store:"STORE EXPERIENCE",portfolio:"PORTFOLIO MODE",studio:"STUDIO MODE"}:{store:"تجربه فروشگاهی",portfolio:"حالت نمونه‌کار",studio:"حالت استودیو"};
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
            document.getElementById("preview-selection").textContent=isEnglish?"NEW EXPERIENCE / "+layout.toUpperCase():"تجربه جدید / "+({store:"فروشگاه",portfolio:"نمونه‌کار",studio:"استودیو"}[layout]);
        });
        renderGrid();renderCart();
    }

    // Interactive visual focus and restrained hero parallax for the multidisciplinary homepage.
    const visualStage = document.querySelector(".studio-hero-visual");
    if (visualStage) {
        const focusButtons = visualStage.querySelectorAll("[data-visual-focus]");
        focusButtons.forEach(button => button.addEventListener("click", () => {
            const focus = button.dataset.visualFocus;
            visualStage.dataset.focus = focus;
            focusButtons.forEach(item => {
                const active = item === button;
                item.setAttribute("aria-pressed", String(active));
            });
        }));
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (finePointer && !prefersReducedMotion) {
            let frame = 0;
            visualStage.addEventListener("pointermove", event => {
                const rect = visualStage.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - .5;
                const y = (event.clientY - rect.top) / rect.height - .5;
                if (frame) cancelAnimationFrame(frame);
                frame = requestAnimationFrame(() => {
                    visualStage.style.setProperty("--parallax-x", (x * 18).toFixed(2) + "px");
                    visualStage.style.setProperty("--parallax-y", (y * 14).toFixed(2) + "px");
                });
            });
            visualStage.addEventListener("pointerleave", () => {
                visualStage.style.setProperty("--parallax-x", "0px");
                visualStage.style.setProperty("--parallax-y", "0px");
            });
        }
    }

    // Reveal the studio's editorial sections as they enter the viewport.
    const studioReveal = document.querySelectorAll(".studio-home .studio-kicker, .studio-home .studio-hero-copy, .studio-home .studio-section-heading, .studio-home .studio-discipline-card, .studio-home .studio-manifesto > *");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        studioReveal.forEach(element => element.classList.add("is-in-view"));
    } else {
        const studioObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-in-view");
                studioObserver.unobserve(entry.target);
            });
        }, { threshold: .12, rootMargin: "0px 0px -35px 0px" });
        studioReveal.forEach(element => studioObserver.observe(element));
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
