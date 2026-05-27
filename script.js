const castButton = document.getElementById("cast-button");
const fishCountEl = document.getElementById("fish-count");
const castCountEl = document.getElementById("cast-count");
const messageEl = document.getElementById("message");
const splashEl = document.getElementById("splash");
const catchPopEl = document.getElementById("catch-pop");
const caughtFishEl = document.getElementById("caught-fish");
const birdEl = document.getElementById("bird");
const cookieBubbleEl = document.getElementById("cookie-bubble");
const manBubbleEl = document.getElementById("man-bubble");
const sonBubbleEl = document.getElementById("son-bubble");
const orcaEl = document.getElementById("orca");
const labDogEl = document.getElementById("lab-dog");
const boatEl = document.querySelector(".boat");
const wifeEl = document.querySelector(".wife");
const manEl = document.querySelector(".man");
const sonEl = document.querySelector(".son");

let fishCaught = 0;
let casts = 0;
let isCasting = false;
let speechLockUntil = 0;

const catchMessages = [
  "He reeled in a shiny fish while his wife and son cheered.",
  "A fish bit the hook. Dinner might be sorted tonight.",
  "The line tugged hard and he pulled up a good-sized catch."
];

const missMessages = [
  "No luck that time. The fish slipped away under the boat.",
  "The water splashed, but nothing grabbed the hook.",
  "Almost! He cast perfectly, but the fish were not interested."
];

const wifeQuotes = [
  "I didnt even have a floor!"
];

const manQuotes = [
  "I'm a beast",
  "Could I be wearing anymore Under Armour?",
  "Did you know I was a fishing boat captain?"
];

const sonQuotes = [
  "Retriever",
  "AlphaBlocks",
  "Bye"
];

function showTemporaryEffect(element) {
  element.classList.remove("hidden");
  window.setTimeout(() => {
    element.classList.add("hidden");
  }, 650);
}

function playCaughtFishAnimation() {
  caughtFishEl.classList.remove("hidden", "animate-catch");

  // Force the animation to restart on each successful cast.
  void caughtFishEl.offsetWidth;

  caughtFishEl.classList.add("animate-catch");

  window.setTimeout(() => {
    caughtFishEl.classList.add("hidden");
    caughtFishEl.classList.remove("animate-catch");
  }, 1250);
}

function playBirdFlyby() {
  birdEl.classList.remove("hidden", "fly");
  requestSpeech(wifeEl, cookieBubbleEl, "Cookie!", 3000, "pointing");

  // Restart the animation cleanly on each flyby.
  void birdEl.offsetWidth;

  birdEl.classList.add("fly");

  window.setTimeout(() => {
    birdEl.classList.add("hidden");
    birdEl.classList.remove("fly");
  }, 5500);
}

function scheduleBirdFlyby() {
  const delay = 15000 + Math.random() * 3000;

  window.setTimeout(() => {
    playBirdFlyby();
    scheduleBirdFlyby();
  }, delay);
}

function playOrcaPass() {
  orcaEl.classList.remove("hidden", "surfacing");

  // Restart the surface animation each time the orca appears.
  void orcaEl.offsetWidth;

  orcaEl.classList.add("surfacing");

  window.setTimeout(() => {
    orcaEl.classList.add("hidden");
    orcaEl.classList.remove("surfacing");
  }, 5200);
}

function showRetrieverDog(duration) {
  labDogEl.classList.remove("hidden", "show-dog");

  // Restart the little dog animation each time it appears.
  void labDogEl.offsetWidth;

  labDogEl.classList.add("show-dog");

  window.setTimeout(() => {
    labDogEl.classList.add("hidden");
    labDogEl.classList.remove("show-dog");
  }, duration);
}

function scheduleOrcaPass() {
  const delay = 9000 + Math.random() * 15000;

  window.setTimeout(() => {
    playOrcaPass();
    scheduleOrcaPass();
  }, delay);
}

function showSpeech(characterEl, bubbleEl, text, duration, extraClass = "") {
  const speechEndsAt = Date.now() + duration;

  speechLockUntil = speechEndsAt;
  bubbleEl.textContent = text;
  bubbleEl.classList.remove("hidden");

  if (extraClass) {
    characterEl.classList.add(extraClass);
  }

  window.setTimeout(() => {
    if (Date.now() < speechEndsAt - 50) {
      return;
    }

    bubbleEl.classList.add("hidden");

    if (extraClass) {
      characterEl.classList.remove(extraClass);
    }
  }, duration);
}

function canShowSpeech() {
  return Date.now() >= speechLockUntil;
}

function requestSpeech(characterEl, bubbleEl, text, duration, extraClass = "") {
  if (!canShowSpeech()) {
    window.setTimeout(() => {
      requestSpeech(characterEl, bubbleEl, text, duration, extraClass);
    }, 500);
    return;
  }

  showSpeech(characterEl, bubbleEl, text, duration, extraClass);

  if (characterEl === sonEl && text === "Retriever") {
    showRetrieverDog(duration);
  }
}

function chooseRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function scheduleCharacterTalk(characterEl, bubbleEl, lines, minDelay, maxDelay, extraClass = "") {
  const delay = minDelay + Math.random() * (maxDelay - minDelay);

  window.setTimeout(() => {
    requestSpeech(characterEl, bubbleEl, chooseRandom(lines), 2600, extraClass);
    scheduleCharacterTalk(characterEl, bubbleEl, lines, minDelay, maxDelay, extraClass);
  }, delay);
}

function updateScoreboard() {
  fishCountEl.textContent = String(fishCaught);
  castCountEl.textContent = String(casts);
}

function finishCast(caughtFish) {
  if (caughtFish) {
    fishCaught += 1;
    messageEl.textContent = catchMessages[Math.floor(Math.random() * catchMessages.length)];
    messageEl.classList.add("success");
    showTemporaryEffect(catchPopEl);
    playCaughtFishAnimation();
  } else {
    messageEl.textContent = missMessages[Math.floor(Math.random() * missMessages.length)];
    messageEl.classList.remove("success");
  }

  updateScoreboard();

  window.setTimeout(() => {
    boatEl.classList.remove("casting");
    castButton.disabled = false;
    castButton.textContent = "Cast Fishing Pole";
    isCasting = false;
  }, 700);
}

castButton.addEventListener("click", () => {
  if (isCasting) {
    return;
  }

  isCasting = true;
  casts += 1;
  castButton.disabled = true;
  castButton.textContent = "Waiting for a bite...";
  boatEl.classList.add("casting");
  messageEl.textContent = "The line is in the water. Everyone is watching the bobber...";
  messageEl.classList.remove("success");

  window.setTimeout(() => {
    showTemporaryEffect(splashEl);
    const caughtFish = Math.random() < 0.55;
    finishCast(caughtFish);
  }, 1100);
});

updateScoreboard();
scheduleBirdFlyby();
scheduleOrcaPass();
scheduleCharacterTalk(wifeEl, cookieBubbleEl, wifeQuotes, 9000, 17000);
scheduleCharacterTalk(manEl, manBubbleEl, manQuotes, 6000, 13000);
scheduleCharacterTalk(sonEl, sonBubbleEl, sonQuotes, 5500, 12000);
