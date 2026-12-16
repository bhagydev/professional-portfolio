// Portfolio JavaScript

// Future interactive features will be added here.
// ====================================
// PROFILE GRAPHICS ANIMATION
// ====================================

const profileVisual = document.querySelector(".profile-visual");

if (profileVisual) {

    const graphics = profileVisual.querySelectorAll(
        ".profile-dot, .profile-shape"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    // Move graphics according to mouse position
    profileVisual.addEventListener("mousemove", (event) => {

        if (reducedMotion.matches) return;

        const rect = profileVisual.getBoundingClientRect();

        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        graphics.forEach((item, index) => {

            const speed = (index + 1) * 0.025;

            item.style.translate =
                `${x * speed}px ${y * speed}px`;

        });

    });

    // Reset graphics when mouse leaves
    profileVisual.addEventListener("mouseleave", () => {

        graphics.forEach((item) => {

            item.style.translate = "0px 0px";

        });

    });

}