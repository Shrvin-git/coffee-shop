const toggleThemeBtns = document.querySelectorAll(".toggle-theme");
const toggleMenuOpen = document.querySelector(".submenu-open-btn");
const subMenu = document.querySelector(".submenu");

const nav = document.querySelector(".nav");
const navMenuOpen = document.querySelector(".nav-icon");
const navMenuClose = document.querySelector(".nav-close-btn");

const cartPanel = document.querySelector(".cart-mobile");
const cartOpenBtn = document.querySelector(".cart-icon");
const cartCloseBtn = document.querySelector(".cart-close-btn");

const overlay = document.querySelector(".overlay");

// Theme toggle
toggleThemeBtns.forEach((button) => {
  button.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
});

// Submenu toggle
if (toggleMenuOpen && subMenu) {
  toggleMenuOpen.addEventListener("click", () => {
    const isOpen = subMenu.classList.toggle("submenu--open");

    toggleMenuOpen.parentElement.classList.toggle(
      "text-orange-300",
      isOpen
    );

    toggleMenuOpen.setAttribute("aria-expanded", String(isOpen));
  });
}

// Shared overlay
const showOverlay = () => {
  if (!overlay) return;

  overlay.classList.remove("invisible", "opacity-0");
  overlay.classList.add("visible", "opacity-100");
};

const hideOverlay = () => {
  if (!overlay) return;

  overlay.classList.remove("visible", "opacity-100");
  overlay.classList.add("invisible", "opacity-0");
};

// Close navigation menu
const closeNav = () => {
  if (!nav) return;

  nav.classList.remove("right-0");
  nav.classList.add("-right-64");
};

// Close cart panel
const closeCart = () => {
  if (!cartPanel) return;

  cartPanel.classList.remove("left-0");
  cartPanel.classList.add("-left-64");
};

// Close both panels and the overlay
const closePanels = () => {
  closeNav();
  closeCart();
  hideOverlay();
};

// Open navigation menu and close cart if it is open
if (nav && navMenuOpen) {
  navMenuOpen.addEventListener("click", () => {
    closeCart();

    nav.classList.remove("-right-64");
    nav.classList.add("right-0");

    showOverlay();
  });
}

// Open cart and close navigation menu if it is open
if (cartPanel && cartOpenBtn) {
  cartOpenBtn.addEventListener("click", () => {
    closeNav();

    cartPanel.classList.remove("-left-64");
    cartPanel.classList.add("left-0");

    showOverlay();
  });
}

navMenuClose?.addEventListener("click", closePanels);
cartCloseBtn?.addEventListener("click", closePanels);

// Close panels by clicking the overlay
overlay?.addEventListener("click", closePanels);
