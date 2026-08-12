/* =========================================================
   COFFEELAB PREMIUM
   Vanilla JavaScript
   No Libraries
========================================================= */

"use strict";


/* =========================================================
   ELEMENTS
========================================================= */

const navbar = document.querySelector(".navbar");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

const scrollProgress = document.querySelector(".scroll-progress");

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

const reviewTrack = document.querySelector(".review-track");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const dotsContainer = document.querySelector(".carousel-dots");

const feedbackText = document.querySelector("#feedbackText");
const charCount = document.querySelector(".char-count");

const submitBtn = document.querySelector(".submit-btn");
const thankYouState = document.querySelector("#thankYouState");

const moodButtons = document.querySelectorAll(".moods button");

const magneticElements = document.querySelectorAll(".magnetic");


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuBtn.classList.toggle("active", isOpen);

        menuBtn.setAttribute(
            "aria-expanded",
            isOpen
        );

        document.body.classList.toggle(
            "menu-open",
            isOpen
        );

    });


    /* Close menu after clicking a link */

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuBtn.classList.remove("active");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

            document.body.classList.remove(
                "menu-open"
            );

        });

    });


    /* ESC */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("open");

            menuBtn.classList.remove("active");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

            document.body.classList.remove(
                "menu-open"
            );

        }

    });

}


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

function updateNavbar() {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}

window.addEventListener(
    "scroll",
    updateNavbar,
    { passive: true }
);

updateNavbar();


/* =========================================================
   SCROLL PROGRESS
========================================================= */

function updateScrollProgress() {

    if (!scrollProgress) return;

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

    scrollProgress.style.width =
        `${progress}%`;

}

window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
);

updateScrollProgress();


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-scale"
    );


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("visible");

                revealObserver.unobserve(
                    entry.target
                );

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -60px 0px"
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   ACTIVE NAVIGATION SECTION
========================================================= */

const sections =
    document.querySelectorAll(
        "header[id], section[id]"
    );

const navItems =
    document.querySelectorAll(".nav-link");


const sectionObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const id =
                    entry.target.getAttribute("id");

                navItems.forEach(link => {

                    link.classList.remove(
                        "active"
                    );

                    if (
                        link.getAttribute("href") ===
                        `#${id}`
                    ) {

                        link.classList.add(
                            "active"
                        );

                    }

                });

            });

        },

        {
            threshold: 0.25
        }

    );


sections.forEach(section => {

    sectionObserver.observe(section);

});


/* =========================================================
   CUSTOM CURSOR
========================================================= */

if (
    cursorDot &&
    cursorRing &&
    window.matchMedia("(pointer: fine)").matches
) {

    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;


    document.addEventListener(
        "mousemove",
        event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.left =
                `${mouseX}px`;

            cursorDot.style.top =
                `${mouseY}px`;

        }
    );


    function animateCursor() {

        ringX +=
            (mouseX - ringX) * 0.15;

        ringY +=
            (mouseY - ringY) * 0.15;

        cursorRing.style.left =
            `${ringX}px`;

        cursorRing.style.top =
            `${ringY}px`;

        requestAnimationFrame(
            animateCursor
        );

    }

    animateCursor();


    document.querySelectorAll("a, button").forEach(element => {

        element.addEventListener(
            "mouseenter",
            () => {
                cursorRing.classList.add(
                    "active"
                );
            }
        );

        element.addEventListener(
            "mouseleave",
            () => {
                cursorRing.classList.remove(
                    "active"
                );
            }
        );

    });

}


/* =========================================================
   MAGNETIC BUTTONS
========================================================= */

if (
    window.matchMedia("(pointer: fine)").matches
) {

    magneticElements.forEach(element => {

        element.addEventListener(
            "mousemove",
            event => {

                const rect =
                    element.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;

                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;

                element.style.transform =
                    `translate(${x * .18}px, ${y * .18}px)`;

            }
        );


        element.addEventListener(
            "mouseleave",
            () => {

                element.style.transform =
                    "translate(0, 0)";

            }
        );

    });

}


/* =========================================================
   PRODUCT CARD 3D TILT
========================================================= */

const productCards =
    document.querySelectorAll(".product-card");


if (
    window.matchMedia("(pointer: fine)").matches
) {

    productCards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const rotateX =
                    ((y - centerY) / centerY) * -3;

                const rotateY =
                    ((x - centerX) / centerX) * 3;

                card.style.transform =
                    `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-5px)
                    `;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    `
                    perspective(1000px)
                    rotateX(0)
                    rotateY(0)
                    translateY(0)
                    `;

            }
        );

    });

}


/* =========================================================
   HERO PARALLAX
========================================================= */

const heroVisual =
    document.querySelector(".hero-visual");

const hero =
    document.querySelector(".hero");


if (
    hero &&
    heroVisual &&
    window.matchMedia("(pointer: fine)").matches
) {

    hero.addEventListener(
        "mousemove",
        event => {

            const rect =
                hero.getBoundingClientRect();

            const x =
                event.clientX -
                rect.width / 2;

            const y =
                event.clientY -
                rect.height / 2;

            const moveX =
                x * 0.012;

            const moveY =
                y * 0.012;

            heroVisual.style.transform =
                `
                translate(
                    ${moveX}px,
                    ${moveY}px
                )
                `;

        }
    );


    hero.addEventListener(
        "mouseleave",
        () => {

            heroVisual.style.transform =
                "translate(0, 0)";

        }
    );

}


/* =========================================================
   REVIEW CAROUSEL
========================================================= */

if (
    reviewTrack &&
    prevBtn &&
    nextBtn
) {

    const cards =
        Array.from(
            reviewTrack.querySelectorAll(
                ".review-card"
            )
        );


    let currentIndex = 0;

    let isDragging = false;

    let startX = 0;

    let startScrollLeft = 0;


    /* Create dots */

    if (dotsContainer) {

        cards.forEach((_, index) => {

            const dot =
                document.createElement("button");

            dot.className =
                "carousel-dot";

            dot.setAttribute(
                "aria-label",
                `Go to review ${index + 1}`
            );

            dot.addEventListener(
                "click",
                () => {

                    currentIndex = index;

                    scrollToReview(
                        currentIndex
                    );

                }
            );

            dotsContainer.appendChild(dot);

        });

    }


    function getCardWidth() {

        if (!cards[0]) return 0;

        const gap = 20;

        return (
            cards[0].getBoundingClientRect().width +
            gap
        );

    }


    function scrollToReview(index) {

        if (!cards.length) return;

        currentIndex =
            Math.max(
                0,
                Math.min(
                    index,
                    cards.length - 1
                )
            );

        const cardWidth =
            getCardWidth();

        const target =
            currentIndex *
            cardWidth;

        reviewTrack.scrollTo({

            left: target,

            behavior: "smooth"

        });

        updateDots();

    }


    function updateDots() {

        if (!dotsContainer) return;

        const dots =
            dotsContainer.querySelectorAll(
                ".carousel-dot"
            );

        dots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentIndex
            );

        });

    }


    prevBtn.addEventListener(
        "click",
        () => {

            if (currentIndex <= 0) {

                currentIndex =
                    cards.length - 1;

            } else {

                currentIndex--;

            }

            scrollToReview(
                currentIndex
            );

        }
    );


    nextBtn.addEventListener(
        "click",
        () => {

            if (
                currentIndex >=
                cards.length - 1
            ) {

                currentIndex = 0;

            } else {

                currentIndex++;

            }

            scrollToReview(
                currentIndex
            );

        }
    );


    /* Drag */

    reviewTrack.addEventListener(
        "pointerdown",
        event => {

            isDragging = true;

            startX =
                event.clientX;

            startScrollLeft =
                reviewTrack.scrollLeft;

            reviewTrack.classList.add(
                "dragging"
            );

            reviewTrack.setPointerCapture(
                event.pointerId
            );

        }
    );


    reviewTrack.addEventListener(
        "pointermove",
        event => {

            if (!isDragging) return;

            const distance =
                event.clientX -
                startX;

            reviewTrack.scrollLeft =
                startScrollLeft -
                distance;

        }
    );


    function stopDragging() {

        if (!isDragging) return;

        isDragging = false;

        reviewTrack.classList.remove(
            "dragging"
        );

    }


    reviewTrack.addEventListener(
        "pointerup",
        stopDragging
    );

    reviewTrack.addEventListener(
        "pointercancel",
        stopDragging
    );

    reviewTrack.addEventListener(
        "mouseleave",
        stopDragging
    );


    /* Detect current card while scrolling */

    reviewTrack.addEventListener(
        "scroll",
        () => {

            if (isDragging) return;

            const width =
                getCardWidth();

            if (!width) return;

            currentIndex =
                Math.round(
                    reviewTrack.scrollLeft /
                    width
                );

            updateDots();

        },
        { passive: true }
    );


    updateDots();

}


/* =========================================================
   FEEDBACK CHARACTER COUNTER
========================================================= */

if (feedbackText && charCount) {

    const maxLength = 300;

    feedbackText.setAttribute(
        "maxlength",
        maxLength
    );


    feedbackText.addEventListener(
        "input",
        () => {

            const length =
                feedbackText.value.length;

            charCount.textContent =
                `${length} / ${maxLength}`;

        }
    );

}


/* =========================================================
   MOOD SELECTION
========================================================= */

let selectedMood = "";


moodButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            moodButtons.forEach(
                item => {

                    item.classList.remove(
                        "selected"
                    );

                }
            );

            button.classList.add(
                "selected"
            );

            selectedMood =
                button.dataset.mood || "";

        }
    );

});


/* =========================================================
   FEEDBACK SUBMISSION
========================================================= */

if (
    submitBtn &&
    thankYouState
) {

    submitBtn.addEventListener(
        "click",
        () => {

            const selectedRating =
                document.querySelector(
                    'input[name="rating"]:checked'
                );


            if (!selectedRating) {

                alert(
                    "Please select a rating first."
                );

                return;

            }


            if (
                !feedbackText.value.trim()
            ) {

                alert(
                    "Please write a short feedback."
                );

                feedbackText.focus();

                return;

            }


            /* Loading state */

            const originalHTML =
                submitBtn.innerHTML;

            submitBtn.disabled = true;

            submitBtn.innerHTML =
                `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Sending...
                `;


            setTimeout(() => {

                submitBtn.innerHTML =
                    originalHTML;

                submitBtn.disabled = false;

                thankYouState.classList.add(
                    "show"
                );

                thankYouState.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 1000);

        }
    );

}


/* =========================================================
   FAQ — ONE OPEN AT A TIME
========================================================= */

const faqDetails =
    document.querySelectorAll(
        ".faq-list details"
    );


faqDetails.forEach(detail => {

    detail.addEventListener(
        "toggle",
        () => {

            if (!detail.open) return;

            faqDetails.forEach(
                otherDetail => {

                    if (
                        otherDetail !== detail &&
                        otherDetail.open
                    ) {

                        otherDetail.open = false;

                    }

                }
            );

        }
    );

});


/* =========================================================
   SMOOTH ANCHOR SCROLL
========================================================= */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetId =
                    link.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) return;

                const target =
                    document.querySelector(
                        targetId
                    );

                if (!target) return;

                event.preventDefault();

                const navbarHeight =
                    navbar
                        ? navbar.offsetHeight
                        : 0;

                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    navbarHeight;

                window.scrollTo({

                    top: targetPosition,

                    behavior: "smooth"

                });

            }
        );

    });


/* =========================================================
   PRODUCT ARROW INTERACTION
========================================================= */

document
    .querySelectorAll(".product-arrow")
    .forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                const card =
                    button.closest(
                        ".product-card"
                    );

                if (!card) return;

                card.animate(
                    [
                        {
                            transform:
                                "scale(1)"
                        },
                        {
                            transform:
                                "scale(.97)"
                        },
                        {
                            transform:
                                "scale(1)"
                        }
                    ],
                    {
                        duration: 350,
                        easing:
                            "cubic-bezier(.22,1,.36,1)"
                    }
                );

            }
        );

    });


/* =========================================================
   WINDOW RESIZE
========================================================= */

window.addEventListener(
    "resize",
    () => {

        /* Close mobile navigation */

        if (
            window.innerWidth > 900 &&
            navLinks
        ) {

            navLinks.classList.remove(
                "open"
            );

            if (menuBtn) {

                menuBtn.classList.remove(
                    "active"
                );

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

            document.body.classList.remove(
                "menu-open"
            );

        }

    }
);


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );

    }
);