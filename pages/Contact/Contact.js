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
   FORMULAIRE DE DEVIS -> WHATSAPP / E-MAIL
===================================================== */

(function () {

    const form = document.getElementById("devis-form");
    if (!form) return;

    const errorBox = document.getElementById("devis-error");
    const fields = ["nom", "tel", "ville", "domaine", "message"];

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
        errorBox.hidden = ok;
        return ok ? data : null;
    }

    function buildText(d) {
        return [
            "Bonjour COMIT TRAVAUX, je souhaite un devis.",
            "",
            "Nom : " + d.nom,
            "Téléphone : " + d.tel,
            "Ville : " + d.ville,
            "Domaine : " + d.domaine,
            "",
            "Projet : " + d.message
        ].join("\n");
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = readForm();
        if (!d) return;
        const number = (typeof WHATSAPP_NUMBER !== "undefined") ? WHATSAPP_NUMBER : "212660061737";
        window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(buildText(d)), "_blank", "noopener");
    });

    document.getElementById("devis-mail").addEventListener("click", () => {
        const d = readForm();
        if (!d) return;
        window.location.href = "mailto:comittravaux@gmail.com?subject=" +
            encodeURIComponent("Demande de devis - " + d.domaine) +
            "&body=" + encodeURIComponent(buildText(d));
    });

    form.addEventListener("input", (e) => {
        if (e.target.classList.contains("is-invalid") && e.target.value.trim()) {
            e.target.classList.remove("is-invalid");
        }
    });

})();
