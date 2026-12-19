// =====================================
// WEBLANCE DIGITAL
// Website Interactions
// =====================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.innerHTML = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MENU WHEN LINK IS CLICKED

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// UPDATE FOOTER YEAR

const footerYear = document.querySelector(".footer p");

if (footerYear) {

    footerYear.innerHTML =
        `© ${new Date().getFullYear()} Weblance Digital. All rights reserved.`;

}


// SCROLL TO TOP WHEN LOGO IS CLICKED

const logos = document.querySelectorAll(".logo");

logos.forEach(function (logo) {

    logo.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.innerHTML = "☰";

    });

});


// NAVIGATION ACCESSIBILITY

menuToggle.setAttribute("aria-expanded", "false");

console.log("Weblance Digital website loaded successfully!");