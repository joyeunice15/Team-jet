// MODULE 3 - Profile page: account details, enrolled courses, wishlist and quiz scores.
import { $, escapeHtml, formatPrice } from "./utils.js";
import { getCourse } from "./data.js";
import { getSession, getUsers, getUserList, getQuizResults, clearSession } from "./storage.js";

const root = $("[data-profile-root]");
const session = getSession();

if (!session) {
  window.location.href = new URL(`pages/login.html?redirect=${encodeURIComponent("pages/profile.html")}`, document.baseURI).href;
} else {
  const joined = getUsers().find((u) => u.email === session.email)?.joined;
  const results = getQuizResults();
  const enrolled = getUserList("enrolled").map(getCourse).filter(Boolean);
  const wishlist = getUserList("wishlist").map(getCourse).filter(Boolean);

  const row = (course, extra = "") => `<li class="mini-course" style="--hue:${course.hue}">
    <span class="mini-course__icon" aria-hidden="true">${course.icon}</span>
    <span><a href="pages/course-details.html?id=${course.id}"><strong>${escapeHtml(course.title)}</strong></a><small>${escapeHtml(course.instructor)} &middot; ${formatPrice(course.price)}</small></span>${extra}</li>`;

  const quizBadge = (course) => {
    const r = results[course.id];
    return r ? `<span class="score ${r.score / r.total >= 0.7 ? "score--pass" : ""}">Best: ${r.score}/${r.total}</span>`
             : `<a class="button button--secondary button--small" href="pages/quiz.html?course=${course.id}">Take quiz</a>`;
  };

  root.innerHTML = `
    <div class="profile-head">
      <span class="avatar" aria-hidden="true">${escapeHtml(session.name.trim()[0].toUpperCase())}</span>
      <div><h1>${escapeHtml(session.name)}</h1><p>${escapeHtml(session.email)}${joined ? ` &middot; Member since ${new Date(joined).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}` : ""}</p></div>
      <button class="button button--secondary button--small" type="button" data-logout>Log out</button>
    </div>
    <div class="profile-grid">
      <section class="card" aria-labelledby="enrolled-h"><h2 id="enrolled-h">My courses (${enrolled.length})</h2>
        ${enrolled.length ? `<ul class="mini-list">${enrolled.map((c) => row(c, quizBadge(c))).join("")}</ul>`
          : `<p>You have not enrolled in any course yet.</p><a class="button button--primary button--small" href="pages/courses.html">Explore courses</a>`}</section>
      <section class="card" aria-labelledby="wish-h"><h2 id="wish-h">Wishlist (${wishlist.length})</h2>
        ${wishlist.length ? `<ul class="mini-list">${wishlist.map((c) => row(c)).join("")}</ul>` : `<p>Courses you save will show up here.</p>`}</section>
    </div>`;

  $("[data-logout]").addEventListener("click", () => { clearSession(); window.location.href = new URL("index.html", document.baseURI).href; });
}
