// projects.js — entry point for projects.html

import { initNavigation, initFooterDates } from "./modules/site.mjs";
import { fetchProjects } from "./modules/fetchProjects.mjs";
import { renderCards } from "./modules/cards.mjs";
import { initModal, openProjectModal } from "./modules/modal.mjs";
import {
  getSavedFilter,
  saveFilter,
  getViewedProjects,
  markProjectViewed
} from "./modules/storage.mjs";

initNavigation();
initFooterDates();
initModal();

const grid = document.querySelector("#project-grid");
const areaSelect = document.querySelector("#area-filter");
const sortSelect = document.querySelector("#sort-order");
const resultCount = document.querySelector("#result-count");

let allProjects = [];

function applyFilters() {
  const area = areaSelect.value;
  const order = sortSelect.value;

  const filtered = area === "all"
    ? [...allProjects]
    : allProjects.filter((project) => project.area === area);

  filtered.sort((a, b) => (order === "oldest" ? a.year - b.year : b.year - a.year));

  renderCards(grid, filtered, getViewedProjects());

  const word = filtered.length === 1 ? "project" : "projects";
  resultCount.textContent = `Showing ${filtered.length} ${word}.`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="load-error">No projects in this area yet. Choose another filter.</p>`;
  }
}

async function loadProjects() {
  try {
    allProjects = await fetchProjects();

    // Restore the area the visitor chose on their last visit
    areaSelect.value = getSavedFilter();
    applyFilters();
  } catch (error) {
    grid.innerHTML = `<p class="load-error">The project list did not load. Refresh the page to try again.</p>`;
    resultCount.textContent = "";
  }
}

areaSelect.addEventListener("change", () => {
  saveFilter(areaSelect.value);
  applyFilters();
});

sortSelect.addEventListener("change", applyFilters);

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".detail-btn");

  if (!button) {
    return;
  }

  const project = allProjects.find((item) => item.id === button.dataset.id);

  if (project) {
    markProjectViewed(project.id);
    openProjectModal(project);
    applyFilters();
  }
});

loadProjects();
