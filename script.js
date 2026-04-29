// Typing Effect
const text = ["Data Scientist", "ML Engineer", "AI Enthusiast"];
let i = 0, j = 0, current = "", isDeleting = false;
const el = document.getElementById("typing-text");

function type() {
    current = text[i];
    if (isDeleting) {
        el.textContent = current.substring(0, j--);
    } else {
        el.textContent = current.substring(0, j++);
    }

    if (!isDeleting && j === current.length) {
        isDeleting = true;
        setTimeout(type, 1000);
    } else if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % text.length;
        setTimeout(type, 300);
    } else {
        setTimeout(type, isDeleting ? 50 : 100);
    }
}
type();


// Theme Toggle
const toggle = document.getElementById("theme-toggle");
toggle.onclick = () => {
    document.documentElement.dataset.theme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
};


// Scroll Animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));


// Skill Progress Animation
const skills = document.querySelectorAll(".progress");

const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.getAttribute("data-width");
            entry.target.style.width = width;
        }
    });
});

skills.forEach(skill => skillObserver.observe(skill));


// Project Filter
const buttons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

buttons.forEach(btn => {
    btn.onclick = () => {
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        projects.forEach(card => {
            card.style.display =
                filter === "all" || card.dataset.category === filter
                    ? "block"
                    : "none";
        });
    };
});


// Contact Form (demo)
document.getElementById("portfolio-form").addEventListener("submit", e => {
    e.preventDefault();
    alert("Message sent successfully!");
});