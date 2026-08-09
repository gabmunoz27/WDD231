// spotlights.js — random gold/silver member spotlights (index.html only)

const membershipNames = {
  1: "Member",
  2: "Silver",
  3: "Gold"
};

async function getSpotlights() {
  try {
    const response = await fetch("data/members.json");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const members = await response.json();

    // Keep only silver (2) and gold (3) members
    const eligible = members.filter((member) => member.membership >= 2);

    // Shuffle randomly and take three
    const shuffled = eligible.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);

    displaySpotlights(selected);
  } catch (error) {
    console.error("Error loading spotlights:", error);
  }
}

function displaySpotlights(members) {
  const container = document.querySelector(".spotlights");
  container.innerHTML = "";

  members.forEach((member) => {
    const card = document.createElement("section");
    card.classList.add("spotlight");
    card.innerHTML = `
      <h3>${member.name}</h3>
      <p class="tagline">${member.tagline}</p>
      <div class="card-body">
        <img src="${member.image}" alt="${member.name} logo" loading="lazy" width="90" height="90">
        <div>
          <p><span>PHONE:</span> ${member.phone}</p>
          <p><span>URL:</span> <a href="${member.website}" target="_blank" rel="noopener">Visit website</a></p>
          <p><span class="membership">${membershipNames[member.membership]}</span></p>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

getSpotlights();
