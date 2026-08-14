// site.mjs — behaviour shared by every page: navigation and footer dates

export function initNavigation() {
  const menuButton = document.querySelector("#menu-btn");
  const navList = document.querySelector("#nav-list");

  if (!menuButton || !navList) {
    return;
  }

  menuButton.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    menuButton.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
}

export function initFooterDates() {
  const yearSpan = document.querySelector("#currentyear");
  const modified = document.querySelector("#lastModified");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  if (modified) {
    modified.textContent = document.lastModified;
  }
}
