document.addEventListener("DOMContentLoaded", function () {

    console.log("Navbar JS loaded!"); // debug line

    // -----------------------------
    // 1️⃣ Dropdown click behavior
    // -----------------------------
    const dropdownLinks = document.querySelectorAll('.nav-item.dropdown > .nav-link');

    dropdownLinks.forEach(link => {
        let clickedOnce = false;

        link.addEventListener("click", function (e) {
            if (!clickedOnce) {
                e.preventDefault(); // first click opens dropdown
                clickedOnce = true;
            } else {
                window.location = link.getAttribute("href"); // second click navigates
            }
        });

        const dropdownMenu = link.nextElementSibling;
        dropdownMenu.addEventListener('hidden.bs.dropdown', function () {
            clickedOnce = false; // reset when dropdown closes
        });
    });

    // -----------------------------
    // 2️⃣ Sliding underline effect
    // -----------------------------
    const navbar = document.querySelector('.navbar-nav');
    if (!navbar) return;

    // create a single underline element
    const underline = document.createElement('div');
    underline.style.position = 'absolute';
    underline.style.bottom = '0';
    underline.style.height = '2px';
    underline.style.backgroundColor = '#0d6efd'; // Bootstrap blue
    underline.style.transition = 'left 0.3s ease, width 0.3s ease';
    underline.style.pointerEvents = 'none';
    navbar.appendChild(underline);

    // position navbar relative to contain the underline
    navbar.style.position = 'relative';

    const links = navbar.querySelectorAll('.nav-link');

    links.forEach(link => {
        link.addEventListener('mouseenter', e => {
            const rect = link.getBoundingClientRect();
            const navRect = navbar.getBoundingClientRect();
            underline.style.width = rect.width + 'px';
            underline.style.left = (rect.left - navRect.left) + 'px';
        });
    });

    navbar.addEventListener('mouseleave', () => {
        underline.style.width = '0';
    });
});
