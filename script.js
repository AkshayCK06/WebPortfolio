document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("nav ul li a").forEach((anchor) => {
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
