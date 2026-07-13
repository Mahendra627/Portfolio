/* ==========================================
   TYPING ANIMATION
========================================== */

var typed = new Typed("#typing", {

    strings: [
        "Data Analyst",
        "Business Analyst",
        "Junior Data Analyst"
    ],

    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1800,
    startDelay: 300,
    loop: true,
    smartBackspace: true

});


/* ==========================================
   NAVBAR SCROLL EFFECT
========================================== */

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(5,15,28,0.97)";
        navbar.style.padding = "12px 0";
        navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.35)";

    } else {

        navbar.style.background = "rgba(7,18,33,.85)";
        navbar.style.padding = "18px 0";
        navbar.style.boxShadow = "none";

    }

});


/* ==========================================
   ACTIVE NAVIGATION LINK
========================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior:"smooth"

            });

    });

});


/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const backTop = document.querySelector(".back-top");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        backTop.style.opacity = "1";
        backTop.style.visibility = "visible";

    }

    else{

        backTop.style.opacity = "0";
        backTop.style.visibility = "hidden";

    }

});


/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(
    ".project-card, .stat-card, .soft-card, .certificate-card"
);

const revealOnScroll = () => {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if(top < triggerBottom){

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

};

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* ==========================================
   PROFILE IMAGE FLOAT EFFECT
========================================== */

const profile = document.querySelector(".profile-image img");

if(profile){

    profile.addEventListener("mousemove", () => {

        profile.style.transform = "scale(1.04) rotate(2deg)";

    });

    profile.addEventListener("mouseleave", () => {

        profile.style.transform = "scale(1) rotate(0deg)";

    });

}


/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = ".3s";

    });

});


/* ==========================================
   LOADER (Optional)
========================================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});


/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log(
"Portfolio Designed for Mahendra Gundapaneni 🚀"
);
