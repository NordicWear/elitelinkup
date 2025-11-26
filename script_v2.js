// =========================================================
// SCRIPT_V2.JS — ELITE LINKUP V2 FUNCTIONALITY
// Luxury Black & Gold Version
// =========================================================

// ---------------------------------------------------------
// 1. Dynamic Year in Footer
// ---------------------------------------------------------
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ---------------------------------------------------------
// 2. Mentor Toggle System (Expand/Collapse)
// ---------------------------------------------------------
const mentorButtons = document.querySelectorAll("[data-mentor-toggle]");

mentorButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-mentor-toggle");
        const content = document.getElementById(`mentor-${target}`);

        if (!content) return;

        const isOpen = content.classList.contains("open");

        // Close all other mentor details
        document.querySelectorAll(".mentor-details").forEach(detail => {
            detail.classList.remove("open");
            detail.style.maxHeight = null;
        });

        if (!isOpen) {
            content.classList.add("open");
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.classList.remove("open");
            content.style.maxHeight = null;
        }
    });
});

// ---------------------------------------------------------
// 3. Smooth Fade-In on Scroll (Intersection Observer)
// ---------------------------------------------------------
const observerOptions = {
    threshold: 0.15
};

const fadeElements = document.querySelectorAll(
    ".hero-inner, .proof-card, .offer-card, .mentor-card, .faq-item, .final-cta-inner, .story-text, .section-heading"
);

const fadeObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
            obs.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeElements.forEach(el => fadeObserver.observe(el));

// ---------------------------------------------------------
// 4. Mobile Navigation (future friendly)
// ---------------------------------------------------------
const mobileNav = document.querySelector(".mobile-nav");
const mobileNavToggle = document.querySelector(".mobile-nav-toggle");

if (mobileNavToggle) {
    mobileNavToggle.addEventListener("click", () => {
        mobileNav.classList.toggle("open");
    });
}

// ---------------------------------------------------------
// 5. Smooth Anchor Scrolling for older browsers
// ---------------------------------------------------------
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(link => {
    link.addEventListener("click", e => {
        const targetID = link.getAttribute("href");
        const targetSection = document.querySelector(targetID);

        if (targetSection) {
            e.preventDefault();
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: "smooth"
            });
        }
    });
});

// ---------------------------------------------------------
// 6. Glow Pulse Effect (Optional Future Expansion)
// ---------------------------------------------------------
// This can be attached to buttons or CTAs when needed.
function addGlowPulse(element) {
    if (!element) return;
    element.classList.add("glow-pulse");
}

// Example usage:
// addGlowPulse(document.querySelector('.btn-primary'));

// ---------------------------------------------------------
// END OF SCRIPT
// ---------------------------------------------------------