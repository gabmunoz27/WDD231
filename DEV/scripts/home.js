// home.js — entry point for index.html

import { initNavigation, initFooterDates } from "./modules/site.mjs";
import { initHeroAnimation } from "./modules/heroAnimation.mjs";
import { fetchProjects } from "./modules/fetchProjects.mjs";
import { renderCards } from "./modules/cards.mjs";
import { initModal, openProjectModal } from "./modules/modal.mjs";
import { getViewedProjects, markProjectViewed } from "./modules/storage.mjs";

initNavigation();
initFooterDates();
initModal();
initHeroAnimation();

const featuredGrid = document.querySelector("#featured-grid");
const countLabel = document.querySelector("#project-count");
let loadedProjects = [];

async function showFeatured() {
  try {
    loadedProjects = await fetchProjects();

    // filter() keeps only the highlighted work for the landing page
    const featured = loadedProjects.filter((project) => project.featured);
    renderCards(featuredGrid, featured, getViewedProjects());

    // reduce() counts how many separate technologies appear across the catalog
    const tools = loadedProjects.reduce((set, project) => {
      project.stack.forEach((tool) => set.add(tool));
      return set;
    }, new Set());

    countLabel.textContent = `${loadedProjects.length} projects built with ${tools.size} different tools.`;
  } catch (error) {
    featuredGrid.innerHTML = `<p class="load-error">The project list did not load. Refresh the page to try again.</p>`;
  }
}

featuredGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".detail-btn");

  if (!button) {
    return;
  }

  const project = loadedProjects.find((item) => item.id === button.dataset.id);

  if (project) {
    markProjectViewed(project.id);
    openProjectModal(project);
  }
});

showFeatured();
