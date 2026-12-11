// SHARED CORE FILE - identical in all four modules.
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export const formatPrice = (price) => (price === 0 ? "Free" : `₹${price.toLocaleString("en-IN")}`);
export const formatCount = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));
export const getParam = (name) => new URLSearchParams(window.location.search).get(name);

// Only allow same-site relative redirects (blocks http://, //host and javascript: targets).
export function safeRedirect(target, fallback = "index.html") {
  return target && !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(target) ? target : fallback;
}

export function showToast(message) {
  let toast = $(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

// Shared course card markup (Home featured list and Courses page both use this).
export function courseCardHtml(course) {
  return `<article class="course-card">
    <a class="course-card__link" href="pages/course-details.html?id=${encodeURIComponent(course.id)}" aria-label="${escapeHtml(course.title)}">
      <div class="course-card__thumb" style="--hue:${course.hue}"><span aria-hidden="true">${course.icon}</span><span class="badge">${escapeHtml(course.level)}</span></div>
      <div class="course-card__body">
        <p class="course-card__category">${escapeHtml(course.category)}</p>
        <h3>${escapeHtml(course.title)}</h3>
        <p class="course-card__instructor">${escapeHtml(course.instructor)}</p>
        <p class="course-card__rating"><strong>★ ${course.rating.toFixed(1)}</strong> <span>(${course.reviews.toLocaleString("en-IN")})</span></p>
        <p class="course-card__meta"><span>${course.hours} hours</span><strong class="${course.price === 0 ? "is-free" : ""}">${formatPrice(course.price)}</strong></p>
      </div>
    </a>
  </article>`;
}
