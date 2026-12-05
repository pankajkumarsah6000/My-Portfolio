const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function closeNavigation() {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
}

if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        primaryNav.classList.toggle("is-open", !isOpen);
    });

    primaryNav.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) closeNavigation();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeNavigation();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) closeNavigation();
    });
}

const revealItems = document.querySelectorAll("[data-reveal]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && "IntersectionObserver" in window && revealItems.length) {
    document.documentElement.classList.add("js-motion");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    revealItems.forEach((item) => revealObserver.observe(item));
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const contactScriptUrl = "https://script.google.com/macros/s/AKfycbzdoeL02wtgwp4QXfbgRdGxGFYC5FmqsbCIjKSS7vHl13oTSUwtvTwFhfVmTaHyFMIf/exec";

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;

        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        formStatus.textContent = "Sending your message…";
        delete formStatus.dataset.state;

        try {
            const response = await fetch(contactScriptUrl, {
                method: "POST",
                body: new FormData(contactForm)
            });

            if (!response.ok) throw new Error(`Contact form request failed with status ${response.status}`);
            formStatus.textContent = "Thanks — your message has been sent.";
            contactForm.reset();
        } catch (error) {
            console.error("Unable to send contact form:", error);
            formStatus.dataset.state = "error";
            formStatus.textContent = "Could not send right now. Please email me directly instead.";
        } finally {
            submitButton.disabled = false;
        }
    });
}
