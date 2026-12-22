document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ANIMATION AU SCROLL
    ====================================================== */

    const animatedElements = document.querySelectorAll(
        ".contact-card, .location-address, .contact-cta-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, obs) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("contact-visible");

                        obs.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        animatedElements.forEach((element) => {
            element.classList.add("contact-hidden");
            observer.observe(element);
        });
    }


    /* =====================================================
       LIEN "NOUS CONTACTER"
    ====================================================== */

    const contactButton = document.querySelector(".contact-button");

    if (contactButton) {

        contactButton.addEventListener("click", (event) => {

            const target = document.querySelector("#coordonnees");

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    }

});

/* =====================================================
   FORMULAIRE DE DEVIS -> E-MAIL (Web3Forms)
   Les demandes arrivent sur comittravaux@gmail.com
===================================================== */

(function () {

    const form = document.getElementById("devis-form");
    if (!form) return;

    const ENDPOINT = "https://api.web3forms.com/submit";
    const ACCESS_KEY = "bc6f780e-4ec8-4f35-b076-5e8ce1a4f28c"; // clé publique Web3Forms
    const errorBox = document.getElementById("devis-error");
    const submitBtn = document.getElementById("devis-submit");
    const success = document.getElementById("devis-success");
    const fields = ["nom", "tel", "ville", "domaine", "message"];
    const defaultError = errorBox.textContent;

    function showError(text) {
        errorBox.textContent = text;
        errorBox.hidden = false;
    }

    function readForm() {
        let ok = true;
        const data = {};
        fields.forEach((name) => {
            const el = form.elements[name];
            const value = el.value.trim();
            el.classList.toggle("is-invalid", !value);
            if (!value) ok = false;
            data[name] = value;
        });
        if (!ok) showError(defaultError); else errorBox.hidden = true;
        return ok ? data : null;
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (form.elements.botcheck.checked) return;
        const d = readForm();
        if (!d) return;

        submitBtn.disabled = true;
        submitBtn.firstChild.textContent = "Envoi en cours… ";

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15000);

        try {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                signal: controller.signal,
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    access_key: ACCESS_KEY,
                    subject: "Nouvelle demande de devis - " + d.domaine + " - " + d.nom,
                    from_name: "Site COMIT TRAVAUX",
                    "Nom": d.nom,
                    "Téléphone": d.tel,
                    "Ville": d.ville,
                    "Domaine": d.domaine,
                    ...(form.elements.type_bien && form.elements.type_bien.value
                        ? { "Type de projet": form.elements.type_bien.value } : {}),
                    "Projet": d.message
                })
            });
            const out = await res.json().catch(() => ({}));
            if (!res.ok || out.success !== true) throw new Error(out.message || "Erreur");

            clearTimeout(timer);
            form.hidden = true;
            success.hidden = false;
            success.scrollIntoView({ behavior: "smooth", block: "center" });

        } catch (err) {
            clearTimeout(timer);
            showError("L’envoi n’a pas fonctionné. Réessayez, ou contactez-nous sur WhatsApp au 06 60 06 17 37.");
            submitBtn.disabled = false;
            submitBtn.firstChild.textContent = "Envoyer ma demande ";
        }
    });

    form.addEventListener("input", (e) => {
        if (e.target.classList.contains("is-invalid") && e.target.value.trim()) {
            e.target.classList.remove("is-invalid");
        }
    });

})();
