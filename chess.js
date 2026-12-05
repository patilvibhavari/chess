// CHESS ARENA - HOMEPAGE JAVASCRIPT


// 1. MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// 2. CLOSE MENU AFTER CLICKING A LINK

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// 3. FEATURE CARD INTERACTION

const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const featureName = card.querySelector("h3").textContent;

        alert(featureName + " - Coming Soon!");

    });

});


// 4. UPDATE COPYRIGHT YEAR

const copyright = document.querySelector(".copyright");

copyright.textContent =
    "©️ " + new Date().getFullYear() +
    " Chess Arena. All Rights Reserved.";


// 5. WELCOME MESSAGE

console.log("Welcome to Chess Arena!");
