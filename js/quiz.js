// MODULE 4 - Course quiz: intro -> questions -> results (with answer review and saved best score).
import { COURSES, getCourse } from "./data.js";
import { QUIZZES, PASS_MARK } from "./quiz-data.js";
import { $, escapeHtml, getParam } from "./utils.js";
import { getSession, saveQuizResult, getQuizResults } from "./storage.js";

const root = $("[data-quiz-root]");
const course = getCourse(getParam("course"));
const raw = course ? QUIZZES[course.id] : null;
const questions = raw ? raw.map(([text, options, answer, explanation]) => ({ text, options, answer, explanation })) : [];
let index = 0;
let answers = [];

function renderChooser(message) {
  root.innerHTML = `<h1>Course quizzes</h1><p class="page-lead">${message}</p>
    <div class="quiz-list">${COURSES.filter((c) => QUIZZES[c.id]).map((c) => `
      <a class="card quiz-pick" href="pages/quiz.html?course=${c.id}" style="--hue:${c.hue}"><span class="quiz-pick__icon" aria-hidden="true">${c.icon}</span>
      <span><strong>${escapeHtml(c.title)}</strong><small>${QUIZZES[c.id].length} questions</small></span></a>`).join("")}</div>`;
}

function renderIntro() {
  const best = getQuizResults()[course.id];
  document.title = `${course.title} Quiz | LearnSphere`;
  root.innerHTML = `<div class="quiz-card quiz-card--intro">
    <p class="eyebrow">Course quiz</p><h1>${escapeHtml(course.title)}</h1>
    <ul class="quiz-facts"><li>${questions.length} multiple-choice questions</li><li>Pass mark: ${Math.round(PASS_MARK * 100)}%</li><li>See explanations at the end</li></ul>
    ${best ? `<p class="quiz-note">Your best score: <strong>${best.score}/${best.total}</strong></p>` : ""}
    ${getSession() ? "" : `<p class="quiz-note">You can take this quiz now. <a href="pages/login.html?redirect=${encodeURIComponent(`pages/quiz.html?course=${course.id}`)}">Log in</a> to save your score.</p>`}
    <div class="quiz-actions"><button class="button button--primary" type="button" data-start>Start quiz</button>
    <a class="button button--secondary" href="pages/course-details.html?id=${course.id}">Back to course</a></div></div>`;
  $("[data-start]").addEventListener("click", () => { index = 0; answers = []; renderQuestion(); });
}

function renderQuestion() {
  const q = questions[index];
  const chosen = answers[index];
  root.innerHTML = `<div class="quiz-card">
    <div class="quiz-progress"><span>Question ${index + 1} of ${questions.length}</span>
      <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${questions.length}" aria-valuenow="${index + 1}"><span style="width:${((index + 1) / questions.length) * 100}%"></span></div></div>
    <form data-question><fieldset><legend>${escapeHtml(q.text)}</legend>
      ${q.options.map((o, i) => `<label class="option"><input type="radio" name="answer" value="${i}" ${chosen === i ? "checked" : ""} required><span>${escapeHtml(o)}</span></label>`).join("")}
    </fieldset>
    <div class="quiz-actions"><button class="button button--secondary" type="button" data-back ${index === 0 ? "disabled" : ""}>Back</button>
      <button class="button button--primary" type="submit">${index === questions.length - 1 ? "Finish quiz" : "Next"}</button></div></form></div>`;
  $("[data-back]").addEventListener("click", () => { index -= 1; renderQuestion(); });
  $("[data-question]").addEventListener("submit", (event) => {
    event.preventDefault();
    answers[index] = Number(new FormData(event.currentTarget).get("answer"));
    index += 1;
    index < questions.length ? renderQuestion() : renderResults();
  });
  $("legend").focus?.();
}

function renderResults() {
  const score = answers.filter((a, i) => a === questions[i].answer).length;
  const passed = score / questions.length >= PASS_MARK;
  const saved = saveQuizResult(course.id, score, questions.length);
  root.innerHTML = `<div class="quiz-card">
    <div class="result ${passed ? "result--pass" : ""}"><p class="result__score" aria-label="Score ${score} out of ${questions.length}">${score}<small>/${questions.length}</small></p>
      <h1>${passed ? "Great work, you passed!" : "Keep going, you are nearly there"}</h1>
      <p>${passed ? "You have a solid understanding of this course." : `You need ${Math.round(PASS_MARK * 100)}% to pass. Review the answers below and try again.`}</p>
      <p class="quiz-note">${saved ? "Your best score has been saved to your profile." : `<a href="pages/login.html?redirect=${encodeURIComponent(`pages/quiz.html?course=${course.id}`)}">Log in</a> to save your score.`}</p></div>
    <h2>Review your answers</h2>
    <ol class="review">${questions.map((q, i) => { const ok = answers[i] === q.answer; return `<li class="${ok ? "is-correct" : "is-wrong"}">
      <strong>${escapeHtml(q.text)}</strong>
      <span>${ok ? "✓ Correct" : "✗ Your answer"}: ${escapeHtml(q.options[answers[i]])}</span>
      ${ok ? "" : `<span>Correct answer: ${escapeHtml(q.options[q.answer])}</span>`}<small>${escapeHtml(q.explanation)}</small></li>`; }).join("")}</ol>
    <div class="quiz-actions"><button class="button button--primary" type="button" data-retake>Retake quiz</button>
      <a class="button button--secondary" href="pages/course-details.html?id=${course.id}">Back to course</a></div></div>`;
  $("[data-retake]").addEventListener("click", renderIntro);
}

if (!getParam("course")) {
  renderChooser("Pick a course to test what you have learned.");
} else if (!course || !questions.length) {
  renderChooser("We could not find a quiz for that course. Choose one below.");
} else {
  renderIntro();
}
