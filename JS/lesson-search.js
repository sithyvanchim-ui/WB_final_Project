// Get the search form and input used in the lesson header.
const searchForm = document.querySelector(".lp-search");
const searchInput = document.querySelector("#lesson-search");

// Read lesson links from the left sidebar and build the searchable lesson list.
const lessonLinks = Array.from(document.querySelectorAll(".lp-side__item"));

const lessons = lessonLinks.map(link => {
  const number = link.querySelector(".lp-side__num")?.textContent.trim() || "";
  const title = link.querySelector("span:last-child")?.textContent.trim() || link.textContent.trim();

  return {
    number,
    title,
    target: link.getAttribute("href")
  };
});

// Create the search result panel below the search box.
const results = document.createElement("div");
results.className = "lp-search-results";
results.setAttribute("role", "listbox");
results.setAttribute("aria-label", "លទ្ធផលស្វែងរកមេរៀន");
searchForm.appendChild(results);

let activeIndex = -1;

// Render matching lessons in a dropdown list.
function showLessons(query) {
  const keyword = query.trim().toLowerCase();
  activeIndex = -1;

  if (!keyword) {
    results.classList.remove("lp-search-results--open");
    results.innerHTML = "";
    return;
  }

  const matches = lessons.filter(lesson => {
    return lesson.title.toLowerCase().includes(keyword) || lesson.number.includes(keyword);
  });

  if (matches.length === 0) {
    results.innerHTML = '<p class="lp-search-results__empty">រកមិនឃើញមេរៀន</p>';
  } else {
    results.innerHTML = matches.map((lesson, index) => `
      <button class="lp-search-results__item" type="button" role="option" data-index="${index}" data-target="${lesson.target}">
        <span class="lp-search-results__number">${lesson.number}</span>
        <span class="lp-search-results__title">${lesson.title}</span>
      </button>
    `).join("");
  }

  results.classList.add("lp-search-results--open");
}

// Filter lessons whenever the user types in the search box.
searchInput.addEventListener("input", event => {
  showLessons(event.target.value);
});

// Navigate to a lesson section when a result is selected.
results.addEventListener("click", event => {
  const item = event.target.closest(".lp-search-results__item");
  if (!item) return;

  const target = document.querySelector(item.dataset.target);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  results.classList.remove("lp-search-results--open");
  searchInput.value = "";
  searchInput.blur();
});

// Support Arrow Up, Arrow Down, Enter, and Escape for keyboard users.
searchInput.addEventListener("keydown", event => {
  const items = Array.from(results.querySelectorAll(".lp-search-results__item"));
  if (!items.length) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeIndex = (activeIndex + 1) % items.length;
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeIndex = (activeIndex - 1 + items.length) % items.length;
  } else if (event.key === "Enter") {
    event.preventDefault();
    if (activeIndex >= 0) items[activeIndex].click();
    return;
  } else if (event.key === "Escape") {
    results.classList.remove("lp-search-results--open");
    searchInput.blur();
    return;
  } else {
    return;
  }

  items.forEach((item, index) => {
    item.classList.toggle("lp-search-results__item--active", index === activeIndex);
  });
  items[activeIndex]?.scrollIntoView({ block: "nearest" });
});

// Prevent page refresh and let the typed query control the result panel.
searchForm.addEventListener("submit", event => {
  event.preventDefault();
});

// Close the result list when the user clicks outside the search area.
document.addEventListener("click", event => {
  if (!searchForm.contains(event.target)) {
    results.classList.remove("lp-search-results--open");
  }
});
