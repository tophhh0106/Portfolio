// main.js

// --- Mobile Menu Functionality (Fixed) ---
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

// Use the consistent 'open' class
function openMenu() {
    mobileMenu.classList.add('open'); 
    mobileMenu.setAttribute('aria-hidden', 'false');
    // FIX: Prevent background scrolling when menu is open
    document.body.style.overflow = 'hidden'; 
}

function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    // FIX: Re-enable background scrolling when menu is closed
    document.body.style.overflow = 'auto'; 
}

// Event listeners with checks to prevent errors if elements don't exist
if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openMenu);
}
if (mobileClose) {
    mobileClose.addEventListener('click', closeMenu);
}

const mobileNavLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
mobileNavLinks.forEach(link => {
    // Also close the menu when a link is clicked
    link.addEventListener('click', closeMenu);
});


// --- Skills Card 3D Tilt Functionality (only for index.html) ---
const cards = document.querySelector(".cards");

// Check if the cards container exists (it only exists on index.html)
if (cards) {
    const backgrounds = document.querySelectorAll("#cards .card__bg");
    const range = 40;

    // Function to calculate the rotation value based on mouse position
    const calcValue = (a, b) => (a / b * range - range / 2).toFixed(1);

    let timeout;
    document.addEventListener('mousemove', ({ x, y }) => {
        if (timeout) {
            window.cancelAnimationFrame(timeout);
        }

        timeout = window.requestAnimationFrame(() => {
            const yValue = calcValue(y, window.innerHeight);
            const xValue = calcValue(x, window.innerWidth);

            // 1. Tilt the entire section container
            cards.style.transform = `rotateX(${yValue}deg) rotateY(${xValue}deg)`;

            // 2. Move the background subtly (Parallax effect)
            [].forEach.call(backgrounds, (background) => {
                background.style.backgroundPosition = `${xValue * .45}px ${-yValue * .45}px`;
            })
        })
    }, false);
}