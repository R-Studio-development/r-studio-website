(() => {
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const nav = {
    "index.html": "Home", "portfolio.html": "Work", "services.html": "Services",
    "about.html": "About", "contact.html": "Contact"
  };
  const pageCopy = {
    "index.html": [
      [".hero-text > p", "Make a few choices and watch a digital experience take shape. This isn't just a mockup — it's your playground."],
      [".hero-text .btn", "Let's build your idea"],
      [".section-title", ["What I do", "Selected work", "Client feedback"]],
      [".section-subtitle", ["Strategy, design and development — built around your brand.", "A closer look at selected digital projects.", "Trust is the best measure of good work."]],
      [".grid-3 .card h3", ["E-commerce websites", "Brand & showcase websites", "Website redesign"]],
      [".grid-3 .card p", ["Conversion-focused online stores with thoughtful UX, secure integrations and room to grow.", "Distinctive digital homes that communicate your brand with clarity and confidence.", "A sharper visual system, better performance and a smoother customer journey."]],
      [".footer-cta h3", "Your next idea deserves a remarkable digital home."],
      [".footer-cta p", "Let's talk about what we can build together."],
      [".footer-cta .btn", "Let's talk"]
    ],
    "services.html": [
      [".section-title", "Services"],
      [".section-subtitle", "A tailored digital experience for every business."],
      [".grid-3 .card h3", ["E-commerce websites", "Brand & showcase websites", "Website redesign"]],
      [".grid-3 .card p", ["End-to-end online stores: interface design, development, payment integration and analytics.", "Modern brand websites designed to present your products and services with clarity.", "Transform an outdated website into a faster, clearer and more effective experience."]],
      [".container > div[style*='margin-top'] h3", "Why R Studio?"],
      [".container > div[style*='margin-top'] p", "No off-the-shelf templates. Every website is designed and built around your goals, your audience and your brand."]
    ],
    "about.html": [
      [".about-text h2", "I'm <span style='color:var(--cyan)'>Armin Rahmani</span>", true],
      [".about-text p", ["Founder of R Studio. I create digital experiences that balance visual character with real-world performance. A website should be more than code — it should be your brand's strongest storefront.", "I build fast, responsive websites with a focus on custom design, search visibility and a clear user journey."]],
      [".about-features li", ["<i class=\"fas fa-check-circle\"></i> Custom design and development — no generic templates", "<i class=\"fas fa-check-circle\"></i> E-commerce and multilingual website experience", "<i class=\"fas fa-check-circle\"></i> A strong focus on performance, SEO and user experience"], true],
      [".process-wrapper h3", "How I work"],
      [".process-wrapper > p", "A clear process, from the first conversation to launch."],
      [".process-step h4", ["Discovery & strategy", "Design & approval", "Development & testing", "Launch & support"]],
      [".process-step p", ["We clarify your goals, audience and requirements before choosing the right direction.", "I shape the visual direction and refine it with your feedback before development.", "The website is built and checked across devices, browsers and key user journeys.", "After launch, I stay available to help your website keep moving forward."]]
    ],
    "portfolio.html": [
      [".section-title", "Selected work"],
      [".section-subtitle", "A closer look at the thinking behind each project."]
    ],
    "contact.html": [
      [".section-title", "Let's talk"],
      [".section-subtitle", "Tell me about the idea you have in mind."],
      [".contact-form input[name='name']", "Full name", "placeholder"],
      [".contact-form input[name='phone']", "Phone number", "placeholder"],
      [".contact-form input[name='email']", "Email address (optional)", "placeholder"],
      [".contact-form input[name='subject']", "What can I help you with?", "placeholder"],
      [".contact-form textarea", "A little about your project...", "placeholder"],
      [".contact-form button[type='submit']", "Send message"],
      [".contact-info-box h3", "Get in touch"],
      [".contact-info-box .contact-item span", ["WhatsApp: +98 913 137 3793", "Email: rahmani.armin@gmail.com", "Based in Iran"]],
      [".contact-info-box p", "For a faster response, send a message on WhatsApp. I'll get back to you as soon as possible."],
      [".contact-info-box .btn", "Message on WhatsApp"]
    ],
    "review.html": [
      [".section-title", "Share your feedback"],
      [".section-subtitle", "Your review will appear after it has been approved."],
      ["#reviewForm input[name='name']", "Full name", "placeholder"],
      ["#reviewForm input[name='business']", "Business or website name", "placeholder"],
      ["#reviewForm textarea", "Write your review...", "placeholder"],
      ["#reviewForm button", "Submit review"]
    ],
    "404.html": [
      [".error-title", "The page you're looking for can't be found"],
      [".error-message", "The address may be incorrect, or the page may have moved. You can use one of the links below to get back on track."],
      [".error-actions a", ["Back to home", "Explore selected work", "Contact me"]]
    ]
  };

  const globalCopy = [
    [".footer-cta h3", "Your next idea deserves a remarkable digital home."],
    [".footer-cta p", "Let's talk about what we can build together."],
    [".footer-cta .btn", "Start a project"],
    [".footer-contact-minimal a", ["<i class=\"fab fa-whatsapp\"></i> WhatsApp", "<i class=\"fas fa-envelope\"></i> Email"], true],
    ["footer > .container > p", "© 2026 R Studio | All rights reserved."],
    [".footer-brand p", "Web design for tomorrow."],
    [".footer-bottom p", "© 2026 R Studio | Custom design, no ready-made templates."],
    [".footer-bottom a", "Leave a review"],
    [".site-footer .footer-nav a", ["Home", "Work", "Services", "About", "Contact"]],
    ["#homePortfolioContainer > p", "Loading selected work..."],
    ["#testimonials-container > p", "Loading client feedback..."],
    ["#portfolioContainer > p", "Loading projects..."],

    [".shop-nav-links span", ["NEW IN", "OBJECTS", "STORIES"]],
    [".shop-overline", "THE EVERYDAY EDIT / 2026"],
    [".shop-title", "Objects with<br><em>personality.</em>", true],
    ["#shop-cart-trigger", "BAG <b id=\"shop-cart-count\">0</b>", true],
    [".shop-view-switch button", ["DESKTOP", "MOBILE"]],
    [".shop-categories button", ["ALL OBJECTS <span>04</span>", "LIVING", "TECH", "WEAR"], true],
    [".product-quick", "QUICK VIEW ↗"],
    [".shop-back", "← BACK TO OBJECTS"],
    [".detail-options > span", "FINISH"],
    [".shop-add-button", "ADD TO BAG <span>↗</span>", true],
    [".cart-panel-head b", "YOUR BAG <span id=\"shop-cart-total-count\">0</span>", true],
    [".cart-panel-foot > span", "SUBTOTAL"],
    ["#shop-continue-shopping", "CONTINUE EXPLORING"],
    [".shop-demo-foot span:first-child", "DESIGNED TO FEEL DIFFERENT."],
    [".shop-demo-foot span:last-child", "01 — 04 · FORM STUDIO"],
    ["#preview-selection", "SELECT AN OBJECT"],
    [".control-label", ["EXPERIENCE", "COLOR SYSTEM"]]
  ];
  const extraPageCopy = {
    "services.html": [
      [".section-title", "Services"],
      [".section-subtitle", "Every project deserves a digital experience of its own."],
      [".grid-3 .card h3", ["E-commerce website design", "Brand & showcase websites", "Website redesign"]],
      [".grid-3 .card p", [
        "End-to-end online stores, from interface design and development to payment, shipping and analytics integrations.",
        "Modern websites that present your brand, products and services with clarity, confidence and a distinctive visual identity.",
        "A complete refresh for outdated or slow websites, improving usability, performance and conversion."
      ]],
      [".container > div[style*='margin-top'] h3", "Why R Studio?"],
      [".container > div[style*='margin-top'] p", "No ready-made templates. Every website is designed and developed around your goals and brand identity."]
    ],
    "about.html": [
      [".about-text h2", "I'm <span style='color:var(--cyan)'>Armin Rahmani</span>", true],
      [".about-text p", [
        "Founder of R Studio. I love creating digital experiences that are both beautiful and useful. A website is more than code — it's your brand's storefront.",
        "I build fast, responsive websites with modern technology, a focus on search visibility and a clear user journey. Every project gets a distinctive, custom design."
      ]],
      [".about-features li", [
        "Custom design and development — no generic templates",
        "E-commerce and multilingual website expertise",
        "A strong focus on speed, SEO and user experience"
      ]],
      [".about-text .btn", "Let's talk about your project"],
      [".process-wrapper h3", "My <span style='color:var(--cyan)'>process</span>", true],
      [".process-wrapper > p", "From the first idea to launch, I'm with you at every step."],
      [".process-step h4", ["Discovery & strategy", "Design & approval", "Development & testing", "Launch & support"]],
      [".process-step p", [
        "We discuss your goals, audience and ideas to find the right direction.",
        "I prepare the initial design and refine it with your feedback before development.",
        "I build the website with modern technology and test it across devices.",
        "I launch your website and remain available to help after delivery."
      ]]
    ],
    "portfolio.html": [
      [".section-title", "Selected <span>work</span>", true],
      [".section-subtitle", "A closer look at successful projects — from challenge to outcome."],
      ["#portfolioContainer > p", "Loading projects..."]
    ],
    "contact.html": [
      [".section-title", "Get in <span>touch</span>", true],
      [".section-subtitle", "I'd love to hear about your ideas."],
      [".contact-form input[name='name']", "Full name", "placeholder"],
      [".contact-form input[name='phone']", "Phone number (e.g. +98 912 345 6789)", "placeholder"],
      [".contact-form input[name='email']", "Email address (optional)", "placeholder"],
      [".contact-form input[name='subject']", "Subject (e.g. website design)", "placeholder"],
      [".contact-form textarea", "Your message...", "placeholder"],
      [".contact-form button[type='submit']", "Send message"],
      [".contact-info-box h3", "Contact details"],
      [".contact-info-box .contact-item span", ["WhatsApp: +98 913 137 3793", "Email: rahmani.armin@gmail.com", "Iran"]],
      [".contact-info-box p", "For a faster response, send me a message on WhatsApp. I'll get back to you as soon as I can."],
      [".contact-info-box .btn", "Message on WhatsApp"]
    ],
    "review.html": [
      [".section-title", "Share your <span>feedback</span>", true],
      [".section-subtitle", "Your review will appear on the homepage after approval."],
      ["#reviewForm input[name='name']", "Full name", "placeholder"],
      ["#reviewForm input[name='business']", "Business or website name", "placeholder"],
      ["#reviewForm textarea", "Write your review...", "placeholder"],
      ["#reviewForm button", "Submit review"]
    ],
    "404.html": [
      [".error-title", "The page you're looking for can't be found"],
      [".error-message", "The address may be incorrect, or the page may have moved. You can use one of the links below to get back on track."],
      [".error-actions a", ["Back to home", "Explore selected work", "Contact me"]]
    ]
  };
  const persianPlaygroundCopy = [
    [".shop-nav-links span", ["تازه‌ها", "محصولات", "داستان‌ها"]],
    [".shop-overline", "انتخاب روزمره / ۱۴۰۵"],
    [".product-meta b", ["صندلی آرک", "اسپیکر مونو", "چراغ رومیزی هالو", "کیف روزمره"]],
    [".product-meta small", ["خانه / ۰۱", "تکنولوژی / ۰۲", "خانه / ۰۳", "پوشیدنی / ۰۴"]],
    [".product-quick", "مشاهده سریع ↗"],
    [".control-label", ["نوع تجربه", "رنگ‌بندی"]],
    [".shop-title", "اشیایی با<br><em>شخصیت.</em>", true],
    ["#shop-cart-trigger", "سبد خرید <b id=\"shop-cart-count\">۰</b>", true],
    [".shop-result-count", "۰۴ محصول"],
    [".shop-view-switch button", ["دسکتاپ", "موبایل"]],
    [".shop-categories button", ["همه محصولات <span>۰۴</span>", "خانه", "تکنولوژی", "پوشیدنی"], true],
    [".product-quick", "مشاهده سریع ↗"],
    [".shop-back", "← بازگشت به محصولات"],
    [".detail-options > span", "رنگ و جنس"],
    [".shop-add-button", "افزودن به سبد <span>↗</span>", true],
    [".cart-panel-head b", "سبد خرید <span id=\"shop-cart-total-count\">۰</span>", true],
    [".cart-panel-foot > span", "جمع جزء"],
    ["#shop-continue-shopping", "ادامه مشاهده محصولات"],
    [".shop-demo-foot span:first-child", "طراحی برای تجربه‌ای متفاوت."],
    [".shop-demo-foot span:last-child", "۰۱ — ۰۴ · فرم استودیو"],
    ["#preview-selection", "یک محصول را انتخاب کن"]
  ];
  // Complete visible copy for the public pages. Keep this separate from
  // the smaller legacy dictionaries above so every static section is covered.
  const completePageCopy = {
    "index.html": [
      [".stack-services .section-title", "Services"],
      [".stack-services .section-subtitle", "Custom design and development. No off-the-shelf templates."],
      [".stack-services .grid-3 .card h3", ["E-commerce website design", "Brand & showcase websites", "Website redesign"]],
      [".stack-services .grid-3 .card p", [
        "Fast, secure online stores built to turn visitors into customers, with payment and sales-tool integrations.",
        "Distinctive websites that present your brand, products and services with a clear visual identity.",
        "A fresh digital experience for an outdated website, with better performance and usability."
      ]],
      [".stack-portfolio .section-title", "Selected work"],
      [".stack-portfolio .section-subtitle", "Quality matters more than quantity."],
      ["#homePortfolioContainer > p", "Loading selected work..."],
      [".stack-portfolio .container > div a.btn", "Explore all projects"],
      [".stack-testimonials .section-title", "Client feedback"],
      [".stack-testimonials .section-subtitle", "Your trust is our greatest asset."],
      ["#testimonials-container > p", "Loading client feedback..."],
      [".stack-testimonials .container > div a.btn", "Leave a review"]
    ],
    "services.html": [
      [".section-title", "Services"],
      [".section-subtitle", "A custom digital experience for every project."],
      [".grid-3 .card h3", ["E-commerce website design", "Brand & showcase websites", "Website redesign"]],
      [".grid-3 .card p", [
        "A complete online store, from interface design and development to payment, shipping and analytics integrations.",
        "Modern websites that introduce your brand, products and services with a distinctive identity and thoughtful motion.",
        "Transform an outdated or slow website with a clearer design, stronger performance and a better user experience."
      ]],
      ["section .container > div[style*='margin-top'] h3", "Why R Studio?"],
      ["section .container > div[style*='margin-top'] p", "I don't use ready-made templates. Every website is designed and built around your goals and brand identity — for a faster, safer and more distinctive result."]
    ],
    "about.html": [
      [".about-img", "Portrait of Armin Rahmani", "alt"],
      [".about-text h2", "I'm <span style='color:var(--gold)'>Armin Rahmani</span>", true],
      [".about-text p", [
        "Founder of R Studio. I love creating digital experiences that are both beautiful and useful. A website is more than code — it's your brand's storefront.",
        "I build fast, responsive websites with modern technology, a focus on search visibility and a clear user journey. Every project gets a distinctive, custom design."
      ]],
      [".about-features li", [
        "<i class='fas fa-check-circle'></i> Custom design and development — no ready-made templates",
        "<i class='fas fa-check-circle'></i> Expertise in WooCommerce stores and multilingual websites",
        "<i class='fas fa-check-circle'></i> A strong focus on speed, SEO and user experience"
      ], true],
      [".about-text .btn", "Let's talk about your project"],
      [".process-wrapper h3", "My <span style='color:var(--gold)'>process</span>", true],
      [".process-wrapper > p", "From the first idea to launch, I'm with you every step of the way."],
      [".process-step h4", ["Discovery & strategy", "Design & approval", "Development & testing", "Launch & support"]],
      [".process-step p", [
        "We discuss your needs, goals and ideas to find the right solution.",
        "I prepare the initial design and refine it with your feedback before development.",
        "I build the website with modern technology and test it across devices.",
        "I deliver your website and remain available to help after launch."
      ]]
    ],
    "portfolio.html": [
      [".section-title", "Selected <span>work</span>", true],
      [".section-subtitle", "A closer look at successful projects — from challenge to outcome."],
      ["#portfolioContainer > p", "Loading projects..."]
    ],
    "contact.html": [
      [".section-title", "Get in <span>touch</span>", true],
      [".section-subtitle", "I'm ready to hear about your ideas."],
      [".contact-form input[name='name']", "Full name", "placeholder"],
      [".contact-form input[name='phone']", "Phone number (e.g. +98 912 345 6789)", "placeholder"],
      [".contact-form input[name='email']", "Email address (optional)", "placeholder"],
      [".contact-form input[name='subject']", "Subject (e.g. website design)", "placeholder"],
      [".contact-form textarea", "Your message...", "placeholder"],
      [".contact-form button[type='submit']", "Send message"],
      [".contact-info-box h3", "Contact details"],
      [".contact-info-box .contact-item span", ["WhatsApp: +98 913 137 3793", "Email: rahmani.armin@gmail.com", "Iran"]],
      [".contact-info-box p", "For a faster response, send me a message on WhatsApp. I'll get back to you as soon as possible."],
      [".contact-info-box .btn", "<i class='fab fa-whatsapp'></i> Message on WhatsApp", true]
    ],
    "review.html": [
      [".section-title", "Share your <span>feedback</span>", true],
      [".section-subtitle", "Your review will appear on the homepage after it has been approved."],
      ["#reviewForm input[name='name']", "Full name", "placeholder"],
      ["#reviewForm input[name='business']", "Business or website name", "placeholder"],
      ["#reviewForm textarea", "Write your review...", "placeholder"],
      ["#reviewForm button", "Submit review"]
    ],
    "404.html": [
      [".error-title", "The page you're looking for can't be found"],
      [".error-message", "The address may be incorrect, or the page may have moved. You can use one of the links below to get back on track."],
      [".error-actions a", ["Back to home", "Explore selected work", "Contact me"]]
    ]
  };
  const pageMeta = {
    "index.html": "Custom websites and digital experiences, designed and developed by R Studio.",
    "services.html": "Explore R Studio services: e-commerce websites, brand websites and custom redesigns.",
    "about.html": "Meet Armin Rahmani, founder of R Studio and custom web designer and developer.",
    "portfolio.html": "Explore selected R Studio web design and development projects.",
    "contact.html": "Get in touch with R Studio to discuss your website or digital project.",
    "review.html": "Share your feedback about working with R Studio.",
    "404.html": "The page you requested could not be found."
  };
  const pageTitles = { "index.html":"R Studio | Digital experiences for what’s next", "about.html":"About | R Studio", "services.html":"Services | R Studio", "portfolio.html":"Selected work | R Studio", "contact.html":"Contact | R Studio", "review.html":"Share your feedback | R Studio", "404.html":"Page not found | R Studio" };

  function setValue(selector, value, mode) {
    const nodes = document.querySelectorAll(selector);
    const values = Array.isArray(value) ? value : [value];
    nodes.forEach((node, index) => {
      if (values[index] === undefined) return;
      if (mode === "placeholder") node.setAttribute("placeholder", values[index]);
      else if (mode === "alt") node.setAttribute("alt", values[index]);
      else if (mode === true) node.innerHTML = values[index];
      else node.textContent = values[index];
    });
  }

  function applyPlaygroundAria(isEnglish) {
    const labels = isEnglish ? {
      '#shop-cart-trigger':'Open shopping bag','#shop-cart-close':'Close shopping bag',
      '#shop-qty-minus':'Decrease quantity','#shop-qty-plus':'Increase quantity',
      '.shop-view-switch':'Preview size','.shop-categories':'Filter products',
      '.layout-controls .control-options':'Choose a website experience',
      '.theme-options':'Choose a color theme'
    } : {
      '#shop-cart-trigger':'باز کردن سبد خرید','#shop-cart-close':'بستن سبد خرید',
      '#shop-qty-minus':'کاهش تعداد','#shop-qty-plus':'افزایش تعداد',
      '.shop-view-switch':'اندازه پیش‌نمایش','.shop-categories':'دسته‌بندی محصولات',
      '.layout-controls .control-options':'انتخاب نوع تجربه وب‌سایت',
      '.theme-options':'انتخاب رنگ‌بندی'
    };
    Object.entries(labels).forEach(([selector,label]) => document.querySelectorAll(selector).forEach(node => node.setAttribute('aria-label',label)));
  }

  function applyLanguage(language) {
    const isEnglish = language === "en";
    document.documentElement.lang = isEnglish ? "en" : "fa";
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
    document.body.classList.toggle("is-english", isEnglish);
    applyPlaygroundAria(isEnglish);
    document.querySelectorAll("[data-fa][data-en]").forEach(node => { node.innerHTML = node.dataset[isEnglish ? "en" : "fa"]; });
    const menuButton = document.querySelector(".hamburger");
    if (menuButton) menuButton.setAttribute("aria-label", isEnglish ? "Open menu" : "باز کردن منو");
    if (pageTitles[page]) document.title = isEnglish ? pageTitles[page] : ({
      "index.html":"R Studio | طراحی تجربه‌های دیجیتال",
      "about.html":"درباره من | R Studio","services.html":"خدمات | R Studio",
      "portfolio.html":"نمونه‌کارها | R Studio","contact.html":"تماس | R Studio",
      "review.html":"ثبت نظر | R Studio","404.html":"صفحه پیدا نشد | R Studio"
    }[page] || document.title);
    if (isEnglish) {
      globalCopy.forEach(([selector, value, mode]) => setValue(selector, value, mode));
      (extraPageCopy[page] || []).forEach(([selector, value, mode]) => setValue(selector, value, mode));
      const description = document.querySelector("meta[name=description]");
      if (description && pageMeta[page]) description.setAttribute("content", pageMeta[page]);
      const ogDescription = document.querySelector("meta[property=\"og:description\"]");
      if (ogDescription && pageMeta[page]) ogDescription.setAttribute("content", pageMeta[page]);
    }
    document.querySelectorAll(".nav-links a").forEach(link => {
      const key = link.getAttribute("href");
      if (nav[key]) link.textContent = isEnglish ? nav[key] : ({
        "index.html":"خانه","portfolio.html":"نمونه‌کارها","services.html":"خدمات","about.html":"درباره من","contact.html":"تماس"
      }[key]);
    });
    document.querySelectorAll(".footer-nav a").forEach(link => {
      const key = link.getAttribute("href");
      if (nav[key]) link.textContent = isEnglish ? nav[key] : ({
        "index.html":"خانه","portfolio.html":"نمونه‌کارها","services.html":"خدمات","about.html":"درباره من","contact.html":"تماس"
      }[key]);
    });
    if (isEnglish) {
      (pageCopy[page] || []).forEach(([selector, value, mode]) => setValue(selector, value, mode));
      (completePageCopy[page] || []).forEach(([selector, value, mode]) => setValue(selector, value, mode));
    }
    else location.reload();
    const toggle = document.querySelector(".language-toggle");
    if (toggle) {
      toggle.textContent = isEnglish ? "FA" : "EN";
      toggle.setAttribute("aria-label", isEnglish ? "Switch to Persian" : "Switch to English");
    }
    document.dispatchEvent(new CustomEvent("r-studio:languagechange", { detail: { language: isEnglish ? "en" : "fa" } }));
  }

  function init() {
    const navContainer = document.querySelector(".navbar .container");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "language-toggle";
    toggle.textContent = "EN";
    toggle.setAttribute("aria-label", "Switch to English");
    toggle.addEventListener("click", () => {
      const next = document.documentElement.lang === "en" ? "fa" : "en";
      if (next === "fa") localStorage.removeItem("r-studio-language");
      else localStorage.setItem("r-studio-language", "en");
      if (next === "fa") location.reload();
      else applyLanguage("en");
    });
    if (navContainer) navContainer.appendChild(toggle);
    else {
      toggle.classList.add("language-toggle-floating");
      document.body.appendChild(toggle);
    }
    if (localStorage.getItem("r-studio-language") === "en") applyLanguage("en");
    else { persianPlaygroundCopy.forEach(([selector, value, mode]) => setValue(selector, value, mode)); applyPlaygroundAria(false); document.dispatchEvent(new CustomEvent("r-studio:languagechange", { detail: { language: "fa" } })); }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();