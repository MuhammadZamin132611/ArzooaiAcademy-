// Dynamically load header.html and footer.html using fetch()
async function loadSharedComponents() {
    try {
        const [headerRes, footerRes] = await Promise.all([
            fetch("header.html"),
            fetch("footer.html")
        ]);

        if (headerRes.ok) {
            const headerHtml = await headerRes.text();
            const headerTarget = document.getElementById("header-placeholder");
            if (headerTarget) {
                headerTarget.innerHTML = headerHtml;
                initNavigation();
            }
        }

        if (footerRes.ok) {
            const footerHtml = await footerRes.text();
            const footerTarget = document.getElementById("footer-placeholder");
            if (footerTarget) {
                footerTarget.innerHTML = footerHtml;
                const yr = document.getElementById("footer-year");
                if (yr) yr.textContent = new Date().getFullYear();
            }
        }
    } catch (err) {
        console.error("Component load error (run via local server such as Live Server):", err);
    }
}

function initNavigation() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("data-nav") === currentPage) {
            link.classList.add("text-cyan-400", "font-semibold", "border-b-2", "border-cyan-400");
        }
    });

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }
}

// IntersectionObserver for smooth scroll-reveal animations
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("opacity-100", "translate-y-0");
                    entry.target.classList.remove("opacity-0", "translate-y-6");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("opacity-0", "translate-y-6", "transition-all", "duration-700", "ease-out");
        observer.observe(el);
    });
}

// Animated number counters on Home page
function initCounters() {
    document.querySelectorAll("[data-count]").forEach(el => {
        const target = parseInt(el.getAttribute("data-count"), 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 45));
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                el.textContent = target + (el.getAttribute("data-suffix") || "");
                clearInterval(timer);
            } else {
                el.textContent = current + (el.getAttribute("data-suffix") || "");
            }
        }, 28);
    });
}

// Global Enquiry Modal Controls
function openEnquiryModal(topicName = "Multidisciplinary Framework") {
    const modal = document.getElementById("enquiry-modal");
    const topicInput = document.getElementById("modal-topic");
    if (modal && topicInput) {
        topicInput.value = topicName;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    }
}

function closeEnquiryModal() {
    const modal = document.getElementById("enquiry-modal");
    if (modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
    }
}

function handleEnquirySubmit(e) {
    e.preventDefault();
    const topic = document.getElementById("modal-topic")?.value || "Programme";
    alert(`Thank you! Your institutional/programme enquiry regarding "${topic}" has been recorded for AARZOOAI Venture Private Limited.`);
    closeEnquiryModal();
    e.target.reset();
}

document.addEventListener("DOMContentLoaded", () => {
    loadSharedComponents();
    initScrollAnimations();
    initCounters();
});
