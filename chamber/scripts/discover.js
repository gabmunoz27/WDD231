// discover.js — builds the discover cards and the visitor message (discover.html only)

import discoverItems from "../data/discover.mjs";

const gallery = document.querySelector("#discover-gallery");

function buildCards() {
  discoverItems.forEach((item, index) => {
    const card = document.createElement("section");
    card.classList.add("discover-card");
    // Each card gets its own named grid area
    card.style.gridArea = `card${index + 1}`;

    card.innerHTML = `
      <h2>${item.name}</h2>
      <figure>
        <img src="${item.image}" alt="${item.name} in Guayaquil" loading="lazy" width="300" height="200">
      </figure>
      <address>${item.address}</address>
      <p>${item.description}</p>
      <a class="learn-more" href="${item.url}" target="_blank" rel="noopener">Learn more</a>
    `;
    gallery.appendChild(card);
  });
}

function showVisitorMessage() {
  const messageBox = document.querySelector("#visitor-message");
  const lastVisit = localStorage.getItem("lastVisit");
  const now = Date.now();
  const msPerDay = 1000 * 60 * 60 * 24;

  let message = "";

  if (!lastVisit) {
    message = "Welcome! Let us know if you have any questions.";
  } else {
    const days = Math.floor((now - Number(lastVisit)) / msPerDay);

    if (days < 1) {
      message = "Back so soon! Awesome!";
    } else if (days === 1) {
      message = "You last visited 1 day ago.";
    } else {
      message = `You last visited ${days} days ago.`;
    }
  }

  messageBox.textContent = message;
  localStorage.setItem("lastVisit", now);
}

buildCards();
showVisitorMessage();
