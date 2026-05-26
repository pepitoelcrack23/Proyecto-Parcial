const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");
const noResults = document.getElementById("noResults");

const themeButton = document.getElementById("themeButton");

searchInput.addEventListener("input", () => {

    const text = searchInput.value.toLowerCase();

    let matches = 0;

    cards.forEach(card => {

        const title = card.querySelector("h2").textContent.toLowerCase();

        const description = card.querySelector("p").textContent.toLowerCase();

        if (title.includes(text) || description.includes(text)) {

            card.style.display = "block";
            matches++;

        } else {

            card.style.display = "none";
        }
    });

    if (matches === 0) {
        noResults.classList.remove("hidden");
    } else {
        noResults.classList.add("hidden");
    }

});


themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "☀️ Modo Claro";

    } else {

        themeButton.textContent = "🌙 Modo Oscuro";
    }

});

const buttons = document.querySelectorAll(".more-btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const extraInfo = button.previousElementSibling;

        extraInfo.classList.toggle("hidden");

        if (extraInfo.classList.contains("hidden")) {

            button.textContent = "Ver más";

        } else {

            button.textContent = "Ver menos";
        }

    });

});