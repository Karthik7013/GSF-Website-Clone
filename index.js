let x = document.getElementsByTagName("body");
x[0].onload = () => {
    let one = document.getElementById("one");
    one.classList.add("show");
    let two = document.getElementById("two");
    two.classList.add("show");
}

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    siteNav.classList.toggle("menu-open", !isExpanded);
});

siteNav.querySelectorAll(".nav-items a").forEach((link) => {
    link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        siteNav.classList.remove("menu-open");
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 1280) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        siteNav.classList.remove("menu-open");
    }
});

console.log('karthik added this changes')
console.log('bhargave added this changes');
console.log('bhaskar added this changes');
