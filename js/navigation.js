// Adds accessible mobile-menu behavior, shows signed-in state and marks the current navigation link.
import { getSession, clearSession } from "./storage.js";

function renderAccountLink(navigation) {
  const loginLink = navigation.querySelector(".site-nav__login");
  const session = getSession();
  if (!loginLink || !session) {
    return;
  }
  loginLink.textContent = `Hi, ${session.name.split(" ")[0]}`;
  loginLink.setAttribute("href", "pages/profile.html");
  const logout = document.createElement("button");
  logout.type = "button";
  logout.className = "site-nav__logout";
  logout.textContent = "Log out";
  logout.addEventListener("click", () => {
    clearSession();
    window.location.href = new URL("index.html", document.baseURI).href;
  });
  loginLink.after(logout);
}

export function initializeNavigation() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const navigation = document.querySelector("[data-primary-navigation]");

  if (!toggle || !navigation) {
    return;
  }

  renderAccountLink(navigation);

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  };

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  const currentPath = normalizePath(window.location.pathname);
  navigation.querySelectorAll("a[href]").forEach((link) => {
    const linkPath = normalizePath(new URL(link.href).pathname);
    if (linkPath === currentPath) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function normalizePath(path) {
  return path.endsWith("/") ? `${path}index.html` : path;
}
