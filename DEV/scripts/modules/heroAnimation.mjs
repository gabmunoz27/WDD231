// heroAnimation.mjs — decorative hero motion: a tile grid that lights in waves
// and a terminal line that types the three practice areas.

const COLUMNS = 12;
const ROWS = 8;
const PHRASES = ["software", "games", "automation"];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function buildTileGrid(panel) {
  const centerX = (COLUMNS - 1) / 2;
  const centerY = (ROWS - 1) / 2;
  const fragment = document.createDocumentFragment();

  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const tile = document.createElement("span");
      tile.className = "tile";

      // Distance from the centre drives the delay, so the light travels outward
      const distance = Math.hypot(column - centerX, row - centerY);
      tile.style.setProperty("--delay", `${(distance * 0.14).toFixed(2)}s`);

      // A quarter of the tiles use the accent colour to break up the field
      if ((row * COLUMNS + column) % 7 === 0) {
        tile.classList.add("tile-accent");
      }

      fragment.appendChild(tile);
    }
  }

  panel.appendChild(fragment);
}

function typePhrases(target) {
  let phraseIndex = 0;
  let letterIndex = 0;
  let removing = false;

  function step() {
    const phrase = PHRASES[phraseIndex];
    letterIndex += removing ? -1 : 1;
    target.textContent = phrase.slice(0, letterIndex);

    let wait = removing ? 45 : 90;

    if (!removing && letterIndex === phrase.length) {
      removing = true;
      wait = 1400;
    } else if (removing && letterIndex === 0) {
      removing = false;
      phraseIndex = (phraseIndex + 1) % PHRASES.length;
      wait = 350;
    }

    setTimeout(step, wait);
  }

  step();
}

export function initHeroAnimation() {
  const panel = document.querySelector("#tile-panel");
  const typed = document.querySelector("#typed-word");

  if (!panel || !typed) {
    return;
  }

  buildTileGrid(panel);

  if (prefersReducedMotion()) {
    // Show a settled state instead of motion
    typed.textContent = PHRASES[0];
    return;
  }

  panel.classList.add("is-live");
  document.querySelector(".hero").classList.add("is-live");
  typePhrases(typed);
}
