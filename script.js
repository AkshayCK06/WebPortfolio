// Start at the top on reload unless the URL points to a section.
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}
window.addEventListener("load", () => {
    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    // Smooth-scroll every in-page link (nav, hero buttons, brand) without adding #section to the URL.
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const href = anchor.getAttribute("href");
            if (!href || !href.startsWith("#")) {
                return;
            }

            const target = document.querySelector(href);
            if (!target) {
                return;
            }

            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
            history.replaceState(null, "", window.location.pathname + window.location.search);
        });
    });

    if (typeof AOS !== "undefined") {
        AOS.init({ duration: 700, once: true });
    }

    const themeToggleButton = document.getElementById("theme-toggle");
    const storedTheme = window.localStorage.getItem("theme");

    if (storedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    if (themeToggleButton) {
        themeToggleButton.textContent = document.body.classList.contains("light-mode") ? "Dark" : "Light";
        themeToggleButton.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
            const isLightMode = document.body.classList.contains("light-mode");
            themeToggleButton.textContent = isLightMode ? "Dark" : "Light";
            window.localStorage.setItem("theme", isLightMode ? "light" : "dark");
        });
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const formData = new FormData(contactForm);
            const name = (formData.get("name") || "").toString().trim();
            const email = (formData.get("email") || "").toString().trim();
            const message = (formData.get("message") || "").toString().trim();

            const subject = encodeURIComponent(`Portfolio inquiry from ${name || "Website visitor"}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
            window.location.href = `mailto:akshayckashyap@gmail.com?subject=${subject}&body=${body}`;
        });
    }
});
