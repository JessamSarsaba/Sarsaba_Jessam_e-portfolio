/* =========================================
   PROFESSIONAL COFFEE PORTFOLIO JAVASCRIPT
========================================= */

/* =========================================
   TYPING ANIMATION
========================================= */

const typing = document.querySelector(".typing");

const words = [
    "Computer Science Student",
    "Web Developer",
    "Programmer",
    "Technology Enthusiast",
    "Future Software Developer"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typing) return;

    const currentWord = words[wordIndex];

    if (!deleting) {
        typing.textContent = currentWord.substring(
            0,
            letterIndex + 1
        );

        letterIndex++;

        if (letterIndex === currentWord.length) {
            deleting = true;
            window.setTimeout(typeEffect, 1800);
            return;
        }
    } else {
        typing.textContent = currentWord.substring(
            0,
            letterIndex - 1
        );

        letterIndex--;

        if (letterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    window.setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );
}

typeEffect();

/* =========================================
   SCROLL REVEAL
========================================= */

const sections = document.querySelectorAll("main section");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    sections.forEach(section => {
        revealObserver.observe(section);
    });
} else {
    sections.forEach(section => {
        section.classList.add("show");
    });
}

/* =========================================
   PROJECT BUTTONS
========================================= */

document.querySelectorAll(".project-button").forEach(button => {
    button.addEventListener("click", () => {
        alert("Project details will be added soon.");
    });
});

/* =========================================
   NAVIGATION ACTIVE LINK
========================================= */

const navLinks = document.querySelectorAll(".nav-links a");

const observedSections = document.querySelectorAll(
    "#about, #skills, #projects, #quiz, #exams, #project-evaluation, #contact"
);

function updateActiveLink() {
    let currentSection = "";

    const marker = window.scrollY + 170;

    observedSections.forEach(section => {
        if (marker >= section.offsetTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);
    });
}

window.addEventListener(
    "scroll",
    updateActiveLink,
    { passive: true }
);

window.addEventListener("load", updateActiveLink);

/* =========================================
   COFFEE PARTICLE CLICK EFFECT
========================================= */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {
    document.addEventListener("click", event => {

        if (
            event.target.closest(
                "a, button, input, textarea, select, label"
            )
        ) {
            return;
        }

        const particle = document.createElement("span");

        particle.textContent = "✦";

        Object.assign(particle.style, {
            position: "fixed",
            left: `${event.clientX}px`,
            top: `${event.clientY}px`,
            color: "#b78345",
            fontSize: "20px",
            pointerEvents: "none",
            zIndex: "9999",
            transition: "transform 1s ease, opacity 1s ease"
        });

        document.body.appendChild(particle);

        requestAnimationFrame(() => {
            particle.style.transform =
                "translateY(-70px) scale(1.8)";

            particle.style.opacity = "0";
        });

        window.setTimeout(() => {
            particle.remove();
        }, 1000);
    });
}

/* =========================================
   PAGE LOAD ANIMATION
========================================= */

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});
