// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", function () {
    const active = navLinks.classList.toggle("active");
    menuBtn.textContent = active ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(active));
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

// Automatic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Dark and light mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    const lightMode = document.body.classList.toggle("light-mode");
    themeBtn.textContent = lightMode ? "🌙" : "☀️";
    themeBtn.setAttribute(
        "aria-label",
        lightMode ? "Switch to dark mode" : "Switch to light mode"
    );
});

// Add and remove projects
const projectForm = document.getElementById("projectForm");
const projectName = document.getElementById("projectName");
const projectDescription = document.getElementById("projectDescription");
const projectContainer = document.getElementById("projectContainer");
const projectStatus = document.getElementById("projectStatus");
const storageKey = "portfolioProjects";

let projects = [
    {
        name: "Calculator",
        description: "A calculator application using HTML, CSS and JavaScript."
    },
    {
        name: "Image Gallery",
        description: "A colourful and responsive image gallery website."
    },
    {
        name: "Portfolio Website",
        description: "A personal website to showcase my skills and achievements."
    }
];

try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) {
        projects = saved;
    }
} catch (error) {
    projectStatus.textContent = "Saved projects could not be loaded.";
}

function saveProjects(message) {
    try {
        localStorage.setItem(storageKey, JSON.stringify(projects));
        projectStatus.textContent = message;
    } catch (error) {
        projectStatus.textContent =
            "Storage is unavailable. Changes may not stay after refresh.";
    }
}

function showProjects() {
    projectContainer.replaceChildren();

    projects.forEach(function (project, index) {
        const card = document.createElement("div");
        card.className = "project-card";

        const title = document.createElement("h2");
        title.textContent = project.name;

        const description = document.createElement("p");
        description.textContent = project.description;

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-project";
        removeBtn.textContent = "Remove Project";

        removeBtn.addEventListener("click", function () {
            projects.splice(index, 1);
            saveProjects("Project removed.");
            showProjects();
        });

        card.append(title, description, removeBtn);
        projectContainer.appendChild(card);
    });
}

projectForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = projectName.value.trim();
    const description = projectDescription.value.trim();

    if (!name || !description) {
        projectStatus.textContent = "Enter a project name and description.";
        return;
    }

    projects.push({ name: name, description: description });
    saveProjects("Project added.");
    showProjects();
    projectForm.reset();
});

showProjects();

// Animated statistics
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window && !reducedMotion) {
    const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.target);
            let current = 0;

            const timer = setInterval(function () {
                current++;
                counter.textContent = current + "+";

                if (current >= target) {
                    clearInterval(timer);
                }
            }, 40);

            counterObserver.unobserve(counter);
        });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });

    // Scroll reveal
    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll(".section").forEach(function (section) {
        section.classList.add("reveal");
        sectionObserver.observe(section);
    });
}