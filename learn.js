// --- Hamburger Menu Functionality ---

const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

// Function to open the mobile menu
function openMenu() {
    mobileMenu.classList.add('is-active');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; 
}

// Function to close the mobile menu
function closeMenu() {
    mobileMenu.classList.remove('is-active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto'; 
}

// Event Listeners
if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openMenu);
}

if (mobileClose) {
    mobileClose.addEventListener('click', closeMenu);
}

// This function is also used by the mobile nav links in the HTML
// (Note: This function needs to be globally available, as it is)