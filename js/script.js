// SheBenefits - Common JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Page navigation:", link.textContent.trim());
        });
    });

    // Search schemes
    const searchInput = document.getElementById("schemeSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchValue = searchInput.value.toLowerCase();
            const schemeCards = document.querySelectorAll(".scheme-card");

            schemeCards.forEach(function (card) {
                const schemeName = card.textContent.toLowerCase();

                card.style.display =
                    schemeName.includes(searchValue) ? "" : "none";
            });
        });
    }

    // Current year in footer
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});

// Display a message
function showMessage(message, elementId) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }
}// SheBenefits - Common JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Page navigation:", link.textContent.trim());
        });
    });

    // Search schemes
    const searchInput = document.getElementById("schemeSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchValue = searchInput.value.toLowerCase();
            const schemeCards = document.querySelectorAll(".scheme-card");

            schemeCards.forEach(function (card) {
                const schemeName = card.textContent.toLowerCase();

                card.style.display =
                    schemeName.includes(searchValue) ? "" : "none";
            });
        });
    }

    // Current year in footer
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});

// Display a message
function showMessage(message, elementId) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }
}// SheBenefits - Common JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Page navigation:", link.textContent.trim());
        });
    });

    // Search schemes
    const searchInput = document.getElementById("schemeSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchValue = searchInput.value.toLowerCase();
            const schemeCards = document.querySelectorAll(".scheme-card");

            schemeCards.forEach(function (card) {
                const schemeName = card.textContent.toLowerCase();

                card.style.display =
                    schemeName.includes(searchValue) ? "" : "none";
            });
        });
    }

    // Current year in footer
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});

// Display a message
function showMessage(message, elementId) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }
}
