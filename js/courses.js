// MODULE 2 - Course listing: search, filter, sort (state is mirrored in the URL).
import { COURSES, CATEGORIES } from "./data.js";
import { $, courseCardHtml } from "./utils.js";

const form = $("[data-toolbar]");
const grid = $("[data-course-grid]");
const empty = $("[data-empty]");
const count = $("[data-result-count]");

form.elements.category.insertAdjacentHTML("beforeend", CATEGORIES.map((c) => `<option>${c.name}</option>`).join(""));

const params = new URLSearchParams(window.location.search);
form.elements.q.value = params.get("q") || "";
form.elements.category.value = CATEGORIES.some((c) => c.name === params.get("category")) ? params.get("category") : "";

const sorters = {
  popular: (a, b) => b.students - a.students,
  rating: (a, b) => b.rating - a.rating,
  "price-asc": (a, b) => a.price - b.price,
  duration: (a, b) => a.hours - b.hours
};

function render() {
  const { q, category, level, sort } = Object.fromEntries(new FormData(form));
  const term = q.trim().toLowerCase();
  const results = COURSES
    .filter((c) => !category || c.category === category)
    .filter((c) => !level || c.level === level)
    .filter((c) => !term || `${c.title} ${c.category} ${c.instructor} ${c.summary}`.toLowerCase().includes(term))
    .sort(sorters[sort]);

  grid.innerHTML = results.map(courseCardHtml).join("");
  empty.hidden = results.length > 0;
  count.textContent = `${results.length} course${results.length === 1 ? "" : "s"} found`;

  const next = new URL(window.location.href);
  next.search = new URLSearchParams({ ...(term && { q: q.trim() }), ...(category && { category }) }).toString();
  history.replaceState(null, "", next);
}

form.addEventListener("input", render);
form.addEventListener("submit", (event) => event.preventDefault());
$("[data-reset]").addEventListener("click", () => { form.reset(); render(); });
render();
