// Collect every menu button that uses the shared .lp-menu or .menu-btn class.
const menuButtons = document.querySelectorAll(".lp-menu, .menu-btn");

const menuLinks = [
  { label: "មេរៀន", number: "01", href: "lessons.html" },
  { label: "លំហាត់", number: "02", href: "exercises.html" },
  { label: "វិញ្ញាសា", number: "03", href: "exams.html" },
  { label: "តេស្ត", number: "04", href: "tests.html" },
  { label: "អំពីយើង", number: "05", href: "about.html" }
];

// Create one reusable popover for each menu button on a page.
menuButtons.forEach((button, buttonIndex) => {
  // Keep existing custom menus, such as lesson.html, unchanged.
  if (button.closest(".lp-menu-wrap")?.querySelector(".lp-menu-panel")) return;

  // Wrap the button so the popover can be positioned beneath it.
  const wrapper = document.createElement("div");
  wrapper.className = "page-menu-wrap";
  button.before(wrapper);
  wrapper.appendChild(button);

  const panel = document.createElement("nav");
  panel.className = "page-menu-panel";
  panel.id = `page-menu-panel-${buttonIndex + 1}`;
  panel.setAttribute("aria-label", "ម៉ឺនុយចម្បង");
  panel.hidden = true;

  // Mark the current page by file name for visual highlighting.
  const currentFile = window.location.pathname.split("/").pop();

  menuLinks.forEach(link => {
    const anchor = document.createElement("a");
    anchor.className = "page-menu-link";
    anchor.href = link.href;

    if (link.href === currentFile) {
      anchor.classList.add("page-menu-link--active");
      anchor.setAttribute("aria-current", "page");
    }

    anchor.innerHTML = `<span>${link.label}</span><span aria-hidden="true">${link.number}</span>`;
    panel.appendChild(anchor);
  });

  wrapper.appendChild(panel);
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", panel.id);

  // Open or close the popover and move focus to the first link.
  button.addEventListener("click", event => {
    event.stopPropagation();

    const isOpen = button.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      panel.hidden = true;
      button.setAttribute("aria-expanded", "false");
      return;
    }

    document.querySelectorAll(".page-menu-panel").forEach(openPanel => {
      openPanel.hidden = true;
    });
    document.querySelectorAll(".lp-menu, .menu-btn").forEach(otherButton => {
      otherButton.setAttribute("aria-expanded", "false");
    });

    panel.hidden = false;
    button.setAttribute("aria-expanded", "true");
    panel.querySelector("a")?.focus();
  });

  // Close after choosing a destination.
  panel.addEventListener("click", event => {
    if (event.target.closest("a")) panel.hidden = true;
  });
});

// Close menus when clicking outside or pressing Escape.
document.addEventListener("click", event => {
  if (!event.target.closest(".page-menu-wrap")) {
    document.querySelectorAll(".page-menu-panel").forEach(panel => {
      panel.hidden = true;
    });
    menuButtons.forEach(button => button.setAttribute("aria-expanded", "false"));
  }
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  const openButton = Array.from(menuButtons).find(button => button.getAttribute("aria-expanded") === "true");
  if (!openButton) return;

  const wrapper = openButton.closest(".page-menu-wrap");
  wrapper?.querySelector(".page-menu-panel").setAttribute("hidden", "");
  openButton.setAttribute("aria-expanded", "false");
  openButton.focus();
});
