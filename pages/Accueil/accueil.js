/* =========================================================
   COMIT TRAVAUX
   ACCUEIL - JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       APPARITION DES SECTIONS AU SCROLL
    ===================================================== */

    const animatedElements =
        document.querySelectorAll(
            ".expertise-content, " +
            ".expertise-image, " +
            ".section-heading, " +
            ".domain-card, " +
            ".presence-container, " +
            ".final-cta-container"
        );


    /*
     * État initial.
     */

    animatedElements.forEach((element) => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(30px)";

        element.style.transition =
            "opacity 0.7s ease, " +
            "transform 0.7s ease";

    });



    /* =====================================================
       OBSERVER
    ===================================================== */

    const observer =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {

                        return;

                    }


                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";


                    observer.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.12
            }
        );


    animatedElements.forEach((element) => {

        observer.observe(element);

    });



    /* =====================================================
       ANIMATION DES CARTES
    ===================================================== */

    const domainCards =
        document.querySelectorAll(
            ".domain-card"
        );


    domainCards.forEach(
        (card, index) => {

            card.style.transitionDelay =
                `${index * 0.08}s`;

        }
    );



    /* =====================================================
       EFFET SUR LES BOUTONS
    ===================================================== */

    const actionButtons =
        document.querySelectorAll(
            ".primary-button, " +
            ".secondary-button, " +
            ".presence-button, " +
            ".final-cta-button"
        );


    actionButtons.forEach((button) => {

        button.addEventListener(
            "mouseenter",
            () => {

                button.classList.add(
                    "button-hover"
                );

            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                button.classList.remove(
                    "button-hover"
                );

            }
        );

    });



    /* =====================================================
       ANIMATION DU HERO
    ===================================================== */

    const heroContent =
        document.querySelector(
            ".hero-content"
        );


    if (heroContent) {

        heroContent.style.opacity = "0";

        heroContent.style.transform =
            "translateY(25px)";

        heroContent.style.transition =
            "opacity 0.9s ease, " +
            "transform 0.9s ease";


        /*
         * Petite attente pour laisser
         * le Hero apparaître proprement.
         */

        setTimeout(() => {

            heroContent.style.opacity = "1";

            heroContent.style.transform =
                "translateY(0)";

        }, 150);

    }



    /* =====================================================
       PARALLAX LÉGER DU HERO
    ===================================================== */

    const hero =
        document.querySelector(".hero");


    if (hero) {

        const updateHero =
            () => {

                /*
                 * Sur téléphone, on désactive
                 * le parallax pour de meilleures
                 * performances.
                 */

                if (window.innerWidth <= 800) {

                    hero.style.backgroundPosition =
                        "center center";

                    return;

                }


                const scroll =
                    window.scrollY;


                /*
                 * Le Hero bouge très légèrement.
                 */

                if (scroll < hero.offsetHeight) {

                    hero.style.backgroundPosition =
                        `center ${scroll * 0.15}px`;

                }

            };


        window.addEventListener(
            "scroll",
            updateHero,
            { passive: true }
        );

    }



    /* =====================================================
       ANNÉE AUTOMATIQUE DANS LE FOOTER
    ===================================================== */

    const yearElements =
        document.querySelectorAll(
            "[data-current-year]"
        );


    yearElements.forEach((element) => {

        element.textContent =
            new Date().getFullYear();

    });



    /* =====================================================
       PROTECTION CONTRE LE FLASH
       APRÈS CHARGEMENT
    ===================================================== */

    document.documentElement.classList.add(
        "page-loaded"
    );


});

/* =========================================================
   HERO DYNAMIQUE : DIAPORAMA DES DOMAINES
========================================================= */

(function () {

    const slides = [...document.querySelectorAll(".hero-slide")];
    const tabs = [...document.querySelectorAll(".hero-domains button")];
    if (slides.length < 2) return;

    const SLIDE_TIME = 5000;
    document.documentElement.style.setProperty("--slide-time", SLIDE_TIME + "ms");

    let current = 0;
    let timer = null;

    function load(slide) {
        if (slide.dataset.src) {
            slide.style.backgroundImage = "url('" + slide.dataset.src + "')";
            delete slide.dataset.src;
        }
    }

    function show(index) {
        current = (index + slides.length) % slides.length;
        load(slides[current]);
        load(slides[(current + 1) % slides.length]);
        slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
        tabs.forEach((t) => {
            t.classList.remove("is-active");
            t.setAttribute("aria-selected", "false");
        });
        const tab = tabs.find((t) => Number(t.dataset.slide) === current);
        if (tab) {
            void tab.offsetWidth; // relance l'animation de la barre
            tab.classList.add("is-active");
            tab.setAttribute("aria-selected", "true");
        }
    }

    function start() {
        clearInterval(timer);
        timer = setInterval(() => show(current + 1), SLIDE_TIME);
    }

    tabs.forEach((t) => {
        t.addEventListener("click", () => {
            show(Number(t.dataset.slide));
            start();
        });
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) clearInterval(timer); else start();
    });

    // précharge la 2e image après le chargement de la page
    window.addEventListener("load", () => load(slides[1]));

    start();

})();


/* =========================================================
   DEVIS RAPIDE (Web3Forms -> comittravaux@gmail.com)
========================================================= */

(function () {

    const form = document.getElementById("quick-quote");
    if (!form) return;

    const card = form.closest(".hero-quote");
    const msg = form.querySelector(".hq-msg");
    const btn = form.querySelector("button");
    const fields = ["nom", "tel", "domaine"];

    function say(html, isError) {
        msg.innerHTML = html;
        msg.classList.toggle("is-error", !!isError);
        msg.hidden = false;
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (form.elements.botcheck.checked) return;

        let ok = true;
        const d = {};
        fields.forEach((n) => {
            const el = form.elements[n];
            const v = el.value.trim();
            el.classList.toggle("is-invalid", !v);
            if (!v) ok = false;
            d[n] = v;
        });
        if (!ok) {
            say("Merci de remplir les 3 champs.", true);
            return;
        }

        btn.disabled = true;
        btn.firstChild.textContent = "Envoi en cours… ";

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15000);

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                signal: controller.signal,
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    access_key: "bc6f780e-4ec8-4f35-b076-5e8ce1a4f28c",
                    subject: "Demande de rappel (accueil) - " + d.domaine + " - " + d.nom,
                    from_name: "Site COMIT TRAVAUX",
                    "Nom": d.nom,
                    "Téléphone": d.tel,
                    "Domaine": d.domaine,
                    "Origine": "Formulaire rapide de la page d'accueil"
                })
            });
            clearTimeout(timer);
            const out = await res.json().catch(() => ({}));
            if (!res.ok || out.success !== true) throw new Error("send");

            card.classList.add("is-done");
            card.querySelector("h2").textContent = "Merci " + d.nom.split(" ")[0] + " !";
            card.querySelector(":scope > p").textContent = "Votre demande est bien reçue. Nous vous rappelons très vite au " + d.tel + ".";
            form.hidden = true;

        } catch (err) {
            clearTimeout(timer);
            say('L’envoi n’a pas fonctionné. Réessayez, ou écrivez-nous sur <a href="https://wa.me/212660061737" target="_blank" rel="noopener">WhatsApp</a>.', true);
            btn.disabled = false;
            btn.firstChild.textContent = "Être rappelé ";
        }
    });

    form.addEventListener("input", (e) => {
        if (e.target.value.trim()) e.target.classList.remove("is-invalid");
    });

})();
