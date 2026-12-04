
// Smooth reveal when scrolling
const revealElements = document.querySelectorAll(
    ".research-image, .research-text, .stat-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});


// Animated statistics
const counters = document.querySelectorAll(".stat-number");

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);

        // Keep XX as a placeholder until a real value is added
        if (!target || target <= 0) return;

        let current = 0;
        const duration = 2000;
        const increment = target / (duration / 16);

        function updateCounter() {
            current += increment;

            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        }

        updateCounter();
        counterObserver.unobserve(counter);
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});
