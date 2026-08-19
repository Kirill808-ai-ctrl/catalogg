const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger.addEventListener("click", function () {
    nav.classList.toggle("active");
});


const buyButtons = document.querySelectorAll(".buy-button");

buyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        button.textContent = "Добавлено ✓";

        setTimeout(function () {
            button.textContent = "Купить";
        }, 1500);

    });

});