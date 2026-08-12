// cards.mjs — builds the project card markup with template literals

const AREA_LABELS = {
  software: "Software",
  games: "Games",
  automation: "Automation"
};

export function areaLabel(area) {
  return AREA_LABELS[area] ?? area;
}

export function buildCard(project, viewedIds = []) {
  const card = document.createElement("article");
  card.classList.add("project-card");
  card.dataset.id = project.id;

  const stack = project.stack.map((tool) => `<li>${tool}</li>`).join("");
  const seen = viewedIds.includes(project.id)
    ? `<span class="seen-flag">Opened before</span>`
    : "";

  card.innerHTML = `
    <img src="${project.image}" alt="Cover artwork for ${project.title}" loading="lazy" width="600" height="400">
    <div class="card-text">
      <p class="card-meta"><span class="area-tag area-${project.area}">${areaLabel(project.area)}</span> ${project.year} &middot; ${project.role}</p>
      <h3>${project.title}</h3>
      <p class="card-summary">${project.summary}</p>
      <ul class="stack">${stack}</ul>
      ${seen}
      <button class="detail-btn" type="button" data-id="${project.id}">Read the details</button>
    </div>
  `;

  return card;
}

export function renderCards(container, projects, viewedIds) {
  container.innerHTML = "";
  projects.forEach((project) => container.appendChild(buildCard(project, viewedIds)));
}
