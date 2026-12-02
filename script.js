// Section 7. Changing an inline SVG from JavaScript.

// SVG elements live in their own namespace. This is the same address as the xmlns attribute.
const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const MAX_STEAM_PUFFS = 8;

const flame = document.querySelector(".flame");
const livePotjie = document.querySelector("#live-potjie");
const fireButton = document.querySelector("#fire-button");
const steamButton = document.querySelector("#steam-button");

function getRandomWholeNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function removeAllSteam() {
  livePotjie.querySelectorAll(".steam").forEach((puff) => puff.remove());
}

// The flame is an ordinary DOM element, so classList works on it like on any div.
function toggleFire() {
  const isOut = flame.classList.toggle("out");

  fireButton.textContent = isOut ? "Light the fire" : "Put the fire out";
  steamButton.disabled = isOut;

  if (isOut) removeAllSteam();
}

// The one trap: document.createElement("circle") makes an unknown HTML element that never draws.
// SVG elements have to be created with createElementNS and the SVG namespace.
function addSteam() {
  const steamCount = livePotjie.querySelectorAll(".steam").length;
  if (steamCount >= MAX_STEAM_PUFFS) return;

  const puff = document.createElementNS(SVG_NAMESPACE, "circle");
  puff.setAttribute("cx", getRandomWholeNumber(70, 130));
  puff.setAttribute("cy", getRandomWholeNumber(8, 30));
  puff.setAttribute("r", getRandomWholeNumber(3, 6));
  puff.classList.add("steam");

  livePotjie.appendChild(puff);
}

fireButton.addEventListener("click", toggleFire);
steamButton.addEventListener("click", addSteam);
