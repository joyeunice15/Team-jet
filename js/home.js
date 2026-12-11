// MODULE 1 - Home page behaviour: featured courses, categories and hero search.
import { COURSES, CATEGORIES } from "./data.js";
import { $, escapeHtml, courseCardHtml } from "./utils.js";

function renderFeatured() {
  const mount = $("[data-featured-courses]");
  const top = [...COURSES].sort((a, b) => b.students - a.students).slice(0, 4);
  mount.innerHTML = top.map(courseCardHtml).join("");
}

function renderCategories() {
  const mount = $("[data-categories]");
  mount.innerHTML = CATEGORIES.map((category) => {
    const count = COURSES.filter((course) => course.category === category.name).length;
    return `<a class="category-card" href="pages/courses.html?category=${encodeURIComponent(category.name)}">
      <span class="category-card__icon" aria-hidden="true">${category.icon}</span>
      <strong>${escapeHtml(category.name)}</strong>
      <span>${escapeHtml(category.blurb)}</span>
      <small>${count} course${count === 1 ? "" : "s"}</small>
    </a>`;
  }).join("");
}

function initializeSearch() {
  $("[data-hero-search]").addEventListener("submit", (event) => {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q").toString().trim();
    const target = new URL("pages/courses.html", document.baseURI);
    if (query) target.searchParams.set("q", query);
    window.location.href = target.href;
  });
}

$("[data-course-count]").textContent = String(COURSES.length);
renderFeatured();
renderCategories();
initializeSearch();
