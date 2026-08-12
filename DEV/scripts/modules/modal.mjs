// modal.mjs — accessible detail dialog for a single project

import { areaLabel } from "./cards.mjs";

const dialog = document.querySelector("#project-modal");
const content = document.querySelector("#modal-content");
const closeButton = document.querySelector("#modal-close");

export function openProjectModal(project) {
  const stack = project.stack.map((tool) => `<li>${tool}</li>`).join("");

  content.innerHTML = `
    <p class="card-meta"><span class="area-tag area-${project.area}">${areaLabel(project.area)}</span> ${project.year} &middot; ${project.role}</p>
    <h2 id="modal-title">${project.title}</h2>
    <img src="${project.image}" alt="Cover artwork for ${project.title}" loading="lazy" width="600" height="400">
    <p>${project.detail}</p>
    <h3>Built with</h3>
    <ul class="stack">${stack}</ul>
  `;

  dialog.showModal();
  closeButton.focus();
}

export function initModal() {
  if (!dialog) {
    return;
  }

  closeButton.addEventListener("click", () => dialog.close());

  // Clicking the backdrop closes the dialog
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}
