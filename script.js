document.addEventListener("DOMContentLoaded", () => {
    // Menu & Overlay element selections
    const menuBtn = document.getElementById("menuBtn");
    const darkDrawer = document.getElementById("darkDrawer");
    const navbar = document.querySelector(".navbar");

    const searchBtn = document.getElementById("searchBtn");
    const searchOverlay = document.getElementById("searchOverlay");
    const closeSearchBtn = document.getElementById("closeSearchBtn");
    const searchInput = document.getElementById("searchInput");

    const subNavLinks = document.querySelectorAll(".sub-nav-link");
    const scrollSections = document.querySelectorAll(".home-hero-section, .table-section");

    // 1. Clear current underlines and highlight newly selected nav anchor links on click
    subNavLinks.forEach(link => {
        link.addEventListener("click", () => {
            subNavLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");
        });
    });

    

    // 3. Hamburger Toggle Event Logic
    menuBtn.addEventListener("click", () => {
        menuBtn.classList.toggle("is-open");
        darkDrawer.classList.toggle("is-active");
        navbar.classList.toggle("menu-active");
        searchOverlay.classList.remove("is-open");
    });

    // 4. Search Bar Slide Actions
    searchBtn.addEventListener("click", () => {
        searchOverlay.classList.add("is-open");
        setTimeout(() => searchInput.focus(), 300);
        menuBtn.classList.remove("is-open");
        darkDrawer.classList.remove("is-active");
        navbar.classList.remove("menu-active");
    });

    closeSearchBtn.addEventListener("click", () => {
        searchOverlay.classList.remove("is-open");
        searchInput.value = "";
    });
});

