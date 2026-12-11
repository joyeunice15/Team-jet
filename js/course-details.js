// MODULE 2 - Single course page (course id comes from ?id=).
import { COURSES, getCourse } from "./data.js";
import { $, $$, escapeHtml, formatPrice, formatCount, getParam, courseCardHtml, showToast } from "./utils.js";
import { getSession, getUserList, toggleUserList } from "./storage.js";

const root = $("[data-course-root]");
const course = getCourse(getParam("id"));

function loginUrl() {
  const back = `pages/course-details.html?id=${encodeURIComponent(course.id)}`;
  return `pages/login.html?redirect=${encodeURIComponent(back)}`;
}

function render() {
  const enrolled = getUserList("enrolled").includes(course.id);
  const saved = getUserList("wishlist").includes(course.id);
  const lessons = course.syllabus.reduce((n, [, items]) => n + items.length, 0);
  const related = COURSES.filter((c) => c.category === course.category && c.id !== course.id).slice(0, 3);
  document.title = `${course.title} | LearnSphere`;

  root.innerHTML = `
  <section class="course-hero" style="--hue:${course.hue}">
    <div class="container course-hero__inner">
      <div>
        <p class="breadcrumb"><a href="pages/courses.html">Courses</a> / <a href="pages/courses.html?category=${encodeURIComponent(course.category)}">${escapeHtml(course.category)}</a></p>
        <h1>${escapeHtml(course.title)}</h1>
        <p class="course-hero__summary">${escapeHtml(course.summary)}</p>
        <p class="course-hero__stats"><strong>★ ${course.rating.toFixed(1)}</strong> (${course.reviews.toLocaleString("en-IN")} reviews) &middot; ${formatCount(course.students)} learners &middot; ${escapeHtml(course.level)}</p>
        <p>Taught by <strong>${escapeHtml(course.instructor)}</strong></p>
      </div>
      <aside class="enroll-card card" aria-label="Enrol in this course">
        <div class="enroll-card__icon" aria-hidden="true">${course.icon}</div>
        <p class="enroll-card__price">${formatPrice(course.price)}</p>
        <button class="button button--primary button--block" type="button" data-enroll>${enrolled ? "✓ Enrolled - go to quiz" : "Enrol now"}</button>
        <button class="button button--secondary button--block" type="button" data-wishlist aria-pressed="${saved}">${saved ? "♥ Saved to wishlist" : "♡ Save to wishlist"}</button>
        <ul class="enroll-card__facts">
          <li>⏱ ${course.hours} hours of content</li><li>📚 ${lessons} lessons in ${course.syllabus.length} modules</li>
          <li>📝 Course quiz included</li><li>🏅 Certificate of completion</li>
        </ul>
      </aside>
    </div>
  </section>
  <div class="container course-body">
    <section aria-labelledby="learn-h"><h2 id="learn-h">What you'll learn</h2>
      <ul class="outcomes">${course.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul></section>
    <section aria-labelledby="syllabus-h"><h2 id="syllabus-h">Course content</h2>
      <div class="syllabus">${course.syllabus.map(([title, items], i) => `
        <details ${i === 0 ? "open" : ""}><summary>Module ${i + 1}: ${escapeHtml(title)} <span>${items.length} lessons</span></summary>
        <ul>${items.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul></details>`).join("")}</div></section>
    <section aria-labelledby="quiz-h" class="quiz-callout"><div><h2 id="quiz-h">Test your knowledge</h2>
      <p>Check what you have learned with the ${escapeHtml(course.title)} quiz. Your best score is saved to your profile.</p></div>
      <a class="button button--primary" href="pages/quiz.html?course=${encodeURIComponent(course.id)}">Take the quiz</a></section>
    ${related.length ? `<section aria-labelledby="related-h"><h2 id="related-h">More in ${escapeHtml(course.category)}</h2>
      <div class="course-grid">${related.map(courseCardHtml).join("")}</div></section>` : ""}
  </div>`;

  $("[data-enroll]").addEventListener("click", () => {
    if (!getSession()) { window.location.href = new URL(loginUrl(), document.baseURI).href; return; }
    if (!getUserList("enrolled").includes(course.id)) { toggleUserList("enrolled", course.id); showToast("You are enrolled. Good luck!"); render(); return; }
    window.location.href = new URL(`pages/quiz.html?course=${encodeURIComponent(course.id)}`, document.baseURI).href;
  });
  $("[data-wishlist]").addEventListener("click", () => {
    if (!getSession()) { window.location.href = new URL(loginUrl(), document.baseURI).href; return; }
    const nowSaved = toggleUserList("wishlist", course.id);
    showToast(nowSaved ? "Saved to your wishlist" : "Removed from wishlist");
    render();
  });
}

if (course) {
  render();
} else {
  document.title = "Course not found | LearnSphere";
  root.innerHTML = `<div class="container page-content"><div class="empty-state"><h1>Course not found</h1><p>We could not find that course.</p><a class="button button--primary" href="pages/courses.html">Browse all courses</a></div></div>`;
}
