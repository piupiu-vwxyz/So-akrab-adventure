// CHARACTER FRAMES
const frames = [
  "characters 1.png",
  "characters 2.png",
  "characters 3.png",
  "characters 4.png",
  "characters 5.png",
  "characters 6.png"
];

const character = document.getElementById("character");
const characterStage = document.getElementById("characterStage");
const startButton = document.getElementById("startButton");
const game = document.getElementById("game");

let currentFrame = 0;
let started = false;

// PRELOAD CHARACTER IMAGES
frames.forEach((src) => {
  const image = new Image();
  image.src = src;
});

// CHARACTER IDLE ANIMATION: 8 FPS
setInterval(() => {
  currentFrame = (currentFrame + 1) % frames.length;
  character.src = frames[currentFrame];
}, 125);

// PIXEL TRANSITION
function createPixelTransition() {
  const transition = document.createElement("div");
  transition.className = "pixel-transition";

  game.appendChild(transition);

  const pixels = [];

  for (let i = 0; i < 144; i++) {
    const pixel = document.createElement("div");
    pixel.className = "pixel";

    transition.appendChild(pixel);
    pixels.push(pixel);
  }

  // RANDOM PIXEL ORDER
  for (let i = pixels.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [pixels[i], pixels[j]] = [pixels[j], pixels[i]];
  }

  // PIXELS APPEAR
  pixels.forEach((pixel, index) => {
    setTimeout(() => {
      pixel.classList.add("show");
    }, index * 18);
  });
}

// START BUTTON
function startGame() {
  if (started) return;

  started = true;

  startButton.style.display = "none";

  // CHARACTER RUNS TO THE RIGHT
  characterStage.classList.add("run-away");

  // WAIT UNTIL CHARACTER LEAVES THE SCREEN
  characterStage.addEventListener("transitionend", (event) => {
    if (event.propertyName === "transform") {
      createPixelTransition();
    }
  }, { once: true });
}

// CLICK INTERACTION
startButton.addEventListener("click", startGame);

// KEYBOARD INTERACTION
startButton.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    startGame();
  }
});
