const frames = [
  "Character 1.png",
  "Character 2.png",
  "Character 3.png",
  "Character 4.png",
  "Character 5.png",
  "Character 6.png"
];

const character = document.getElementById("character");
const characterStage = document.getElementById("characterStage");
const startButton = document.getElementById("startButton");
const game = document.getElementById("game");

let currentFrame = 0;
let started = false;

// PRELOAD IMAGES
const loadedFrames = frames.map(src => {
  const image = new Image();
  image.src = src;
  return image;
});

// CHARACTER WALKING ANIMATION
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

  // Random pixel order
  for (let i = pixels.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [pixels[i], pixels[j]] = [pixels[j], pixels[i]];
  }

  pixels.forEach((pixel, index) => {
    setTimeout(() => {
      pixel.classList.add("show");
    }, index * 18);
  });
}

// START
function startGame() {
  if (started) return;

  started = true;
  startButton.style.display = "none";

  characterStage.addEventListener("transitionend", event => {
    if (event.propertyName === "transform") {
      createPixelTransition();
    }
  }, { once: true });

  characterStage.classList.add("run-away");
}

startButton.addEventListener("click", startGame);
