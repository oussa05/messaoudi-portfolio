const formulaire = document.getElementById("form-contact");

const nom = document.getElementById("nom");
const courriel = document.getElementById("courriel");
const message = document.getElementById("message");

const messageFormulaire = document.getElementById("message-formulaire");

formulaire.addEventListener("submit", function (event) {

    event.preventDefault();
    messageFormulaire.textContent = "";

    if (
        nom.value.trim() === "" ||
        courriel.value.trim() === "" ||
        message.value.trim() === ""
    ) {

        messageFormulaire.textContent =
            "Veuillez remplir tous les champs.";

        return;
    }

        if (
            !courriel.value.includes("@") ||
            !courriel.value.includes(".")
        ) {

            messageFormulaire.textContent =
                "Veuillez entrer une adresse courriel valide.";

            return;
        }

        messageFormulaire.textContent = "Message envoyé avec succès.";

        formulaire.reset();     

});

const boutonsFiltres =
    document.querySelectorAll(".filtres-projets button");

const projets =
    document.querySelectorAll(".projet");


boutonsFiltres.forEach(function (bouton) {

    bouton.addEventListener("click", function () {

        const categorieChoisie =
            bouton.getAttribute("data-categorie");


        projets.forEach(function (projet) {

            const categorieProjet =
                projet.getAttribute("data-categorie");


            if (
                categorieChoisie === "tous" ||
                categorieChoisie === categorieProjet
            ) {

                projet.style.display = "block";

            } else {

                projet.style.display = "none";

            }

        });

    });

});

const boutonMenu = document.getElementById("bouton-menu");
const navigation = document.querySelector("nav");

boutonMenu.addEventListener("click", function () {

    navigation.classList.toggle("ouvert");

});

const liensNavigation = document.querySelectorAll("nav a");

liensNavigation.forEach(function (lien) {

    lien.addEventListener("click", function () {

        navigation.classList.remove("ouvert");

    });

});

const boutonTheme = document.getElementById("bouton-theme");

boutonTheme.addEventListener("click", function () {

    document.body.classList.toggle("mode-clair");

    if (document.body.classList.contains("mode-clair")) {

        boutonTheme.textContent = "☀️";

    } else {

        boutonTheme.textContent = "🌙";

    }

});

const boutonLangue = document.getElementById("bouton-langue");

let langueActuelle = "fr";


boutonLangue.addEventListener("click", function () {

    if (langueActuelle === "fr") {

        langueActuelle = "en";

    } else {

        langueActuelle = "fr";

    }


    const elementsTraduits =
        document.querySelectorAll("[data-fr][data-en]");


    elementsTraduits.forEach(function (element) {

        if (langueActuelle === "fr") {

            element.textContent =
                element.getAttribute("data-fr");

        } else {

            element.textContent =
                element.getAttribute("data-en");

        }

    });


    if (langueActuelle === "fr") {

        boutonLangue.textContent = "EN";

        document.documentElement.lang = "fr";

    } else {

        boutonLangue.textContent = "FR";

        document.documentElement.lang = "en";

    }

});