const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function closeNavigation() {
    if (!menuToggle || !primaryNav) {
        return;
    }

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
}

if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
        primaryNav.classList.toggle("is-open", !isExpanded);
    });

    primaryNav.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeNavigation();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeNavigation();
        }
    });
}

const skillTabs = [...document.querySelectorAll("[data-skill-tab]")];
const skillPanels = [...document.querySelectorAll("[data-skill-panel]")];

function activateSkillTab(selectedTab, moveFocus = false) {
    const selectedCategory = selectedTab.dataset.skillTab;

    for (const tab of skillTabs) {
        const isSelected = tab === selectedTab;
        tab.setAttribute("aria-selected", String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
    }

    for (const panel of skillPanels) {
        panel.hidden = panel.dataset.skillPanel !== selectedCategory;
    }

    if (moveFocus) {
        selectedTab.focus();
    }
}

skillTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateSkillTab(tab));
    tab.addEventListener("keydown", (event) => {
        let nextIndex;

        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % skillTabs.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + skillTabs.length) % skillTabs.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = skillTabs.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        activateSkillTab(skillTabs[nextIndex], true);
    });
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const contactScriptUrl = "https://script.google.com/macros/s/AKfycbzdoeL02wtgwp4QXfbgRdGxGFYC5FmqsbCIjKSS7vHl13oTSUwtvTwFhfVmTaHyFMIf/exec";

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        formStatus.textContent = "Sending your message…";
        delete formStatus.dataset.state;

        try {
            const response = await fetch(contactScriptUrl, {
                method: "POST",
                body: new FormData(contactForm)
            });

            if (!response.ok) {
                throw new Error(`Contact form request failed with status ${response.status}`);
            }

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
