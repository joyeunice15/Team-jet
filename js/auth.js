// MODULE 3 - Login and register forms (frontend-only demo: accounts live in localStorage).
import { $, $$, getParam, safeRedirect } from "./utils.js";
import { getUsers, saveUsers, getSession, setSession } from "./storage.js";

const form = $("[data-auth-form]");
const errorBox = $("[data-form-error]");
const mode = form.dataset.authForm;
const redirectParam = getParam("redirect");

// Hash passwords so they are never stored in plain text. (Demo only - a real site must hash on a server.)
async function hashPassword(password, email) {
  if (!window.crypto?.subtle) return btoa(`${email}:${password}`);
  const bytes = new TextEncoder().encode(`learnsphere:${email}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const fail = (message) => { errorBox.textContent = message; errorBox.hidden = false; };
const done = () => { window.location.href = new URL(safeRedirect(redirectParam), document.baseURI).href; };

if (getSession()) done();                                   // already signed in

// Keep ?redirect= when switching between login and register.
if (redirectParam) {
  $$("[data-keep-redirect]").forEach((link) => { link.href += `?redirect=${encodeURIComponent(redirectParam)}`; });
}

$$("[data-toggle-password]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.previousElementSibling;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "Hide" : "Show";
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.hidden = true;
  const data = Object.fromEntries(new FormData(form));
  const email = (data.email || "").trim().toLowerCase();
  const users = getUsers();

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail("Please enter a valid email address.");

  if (mode === "register") {
    const name = data.name.trim();
    if (name.length < 2) return fail("Please enter your full name.");
    if (data.password.length < 8) return fail("Your password must be at least 8 characters.");
    if (data.password !== data.confirm) return fail("The two passwords do not match.");
    if (!data.terms) return fail("Please accept the terms of use to continue.");
    if (users.some((u) => u.email === email)) return fail("An account with this email already exists. Try logging in.");
    const user = { name, email, hash: await hashPassword(data.password, email), joined: new Date().toISOString() };
    saveUsers([...users, user]);
    setSession(user);
    return done();
  }

  const user = users.find((u) => u.email === email);
  if (!user || user.hash !== (await hashPassword(data.password, email))) return fail("Incorrect email or password.");
  setSession(user);
  done();
});
