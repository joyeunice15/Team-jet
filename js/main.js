// Loads shared page components before initializing navigation behavior.
import { initializeNavigation } from "./navigation.js";

async function loadComponent(selector, path, label) {
  const mount = document.querySelector(selector);
  if (!mount) {
    return;
  }

  try {
    const componentUrl = new URL(path, document.baseURI);
    const response = await fetch(componentUrl);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    mount.innerHTML = await response.text();
  } catch (error) {
    mount.setAttribute("role", "alert");
    mount.textContent = `The shared ${label} could not be loaded. Run this site with VS Code Live Server and check the browser console.`;
    console.error(`LearnSphere failed to load ${componentUrlForLog(path)}.`, error);
    throw error;
  }
}

function componentUrlForLog(path) {
  return new URL(path, document.baseURI).href;
}

async function initializeApplication() {
  const skipLink = document.querySelector(".skip-link");
  if (skipLink) {
    const currentPage = new URL(window.location.href);
    currentPage.hash = "main-content";
    skipLink.href = currentPage.href;
  }

  try {
    await Promise.all([
      loadComponent('[data-component="navbar"]', "components/navbar.html", "navigation"),
      loadComponent('[data-component="footer"]', "components/footer.html", "footer")
    ]);
  } catch (error) {
    console.error("LearnSphere shared components did not initialize.", error);
    return;
  }

  initializeNavigation();

  const year = document.querySelector("[data-current-year]");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}

initializeApplication();
