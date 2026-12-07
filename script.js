const revealElements = document.querySelectorAll(
    ".section-padding:not(.hero) .eyebrow, " +
    ".section-padding:not(.hero) .section-title, " +
    ".section-padding:not(.hero) .section-description, " +
    ".about-content, .skill-card, .project-card, " +
    ".education-card, .language-card, .contact-links"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}

const supportsHoverTilt = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (!prefersReducedMotion && supportsHoverTilt) {
    const tiltElements = document.querySelectorAll(
        ".hero-card, .skill-card, .project-card, .education-card, .language-card"
    );

    tiltElements.forEach((element) => {
        element.classList.add("tilt-card");

        element.addEventListener("pointermove", (event) => {
            const bounds = element.getBoundingClientRect();
            const pointerX = (event.clientX - bounds.left) / bounds.width;
            const pointerY = (event.clientY - bounds.top) / bounds.height;
            const rotateX = (0.5 - pointerY) * 6;
            const rotateY = (pointerX - 0.5) * 6;
            const lift = element.classList.contains("hero-card") ? 3 : 5;

            element.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) ` +
                `rotateY(${rotateY}deg) translateY(-${lift}px)`;
        });

        element.addEventListener("pointerleave", () => {
            element.style.transform = "";
        });
    });
}
