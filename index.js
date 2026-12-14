let x = document.getElementsByTagName("body");
x[0].onload = () => {
    let one = document.getElementById("one");
    one.classList.add("show");
    let two = document.getElementById("two");
    two.classList.add("show");
}

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

const setMenuOpen = (isOpen) => {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    siteNav.classList.toggle("menu-open", isOpen);
};

menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
});

siteNav.querySelectorAll(".nav-items a").forEach((link) => {
    link.addEventListener("click", () => {
        setMenuOpen(false);
    });
});

document.addEventListener("pointerdown", (event) => {
    if (!siteNav.contains(event.target)) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuButton.focus();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 1280) {
        setMenuOpen(false);
    }
});

console.log('karthik added this changes')
console.log('bhargave added this changes');
console.log('bhaskar added this changes');
