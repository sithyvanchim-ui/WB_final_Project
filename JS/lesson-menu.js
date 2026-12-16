// Find the lesson-header menu button and navigation panel.
const menuButton = document.querySelector(".lp-menu");
const menuPanel = document.querySelector("#lp-menu-panel");

// Return the menu to the closed state and update accessibility.
function closeMenu() {
  menuPanel.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
}

// Open or close the menu panel from the header button.
menuButton.addEventListener("click", event => {
  event.stopPropagation();
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    closeMenu();
  } else {
    menuPanel.hidden = false;
    menuButton.setAttribute("aria-expanded", "true");

    // Move keyboard focus to the first menu link after opening.
    menuPanel.querySelector("a")?.focus();
  }
});

// Close the menu when the user chooses a destination or clicks outside it.
menuPanel.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("click", event => {
  if (!menuPanel.contains(event.target) && event.target !== menuButton && !menuButton.contains(event.target)) {
    closeMenu();
  }
});

// Close the popover and return focus to the menu button with Escape.
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
