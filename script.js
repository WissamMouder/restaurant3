const cartes = document.querySelectorAll(".service-card");

window.onload = function() {

    cartes.forEach(function(carte, index) {

        setTimeout(function() {
            carte.classList.add("show");
        }, index * 300);

    });

};
document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nom = document.querySelector("input[type='text']").value.trim();
        const email = document.querySelector("input[type='email']").value.trim();
        const message = document.querySelector("textarea").value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const nomRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

        if (nom === "" || email === "" || message === "") {
            alert(" Tous les champs sont obligatoires !");
        }
        else if (!nomRegex.test(nom)) {
            alert(" Le nom doit contenir uniquement des lettres !");
        }
        else if (!emailRegex.test(email)) {
            alert(" Email invalide ! Exemple: nom@gmail.com");
        }
        else {
            alert(" Message envoyé avec succès !");
            form.reset();
        }
    });
});