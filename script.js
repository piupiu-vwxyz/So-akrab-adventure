const frames = [
  "character 1.png",
  "character 2.png",
  "character 3.png",
  "character 4.png",
  "character 5.png",
  "character 6.png",
  "character 5.png",
  "character 4.png",
  "character 3.png",
  "character 2.png"
];

const character = document.getElementById("character");
const characterStage = document.getElementById("characterStage");
const startButton = document.getElementById("startButton");
const game = document.getElementById("game");

let currentFrame = 0;
let started = false;

// Memuat gambar sebelum animasi dimulai
frames.forEach(src => {
  const img = new Image();
  img.src = src;
});

// Animasi karakter di tempat
setInterval(() => {
  currentFrame = (currentFrame + 1) % frames.length;
  character.src = frames[currentFrame];
}, 125);

// Transisi pixel hitam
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

// Tombol mulai
function startGame() {
  if (started) return;

  started = true;
  startButton.style.display = "none";

  characterStage.classList.add("run-away");

  characterStage.addEventListener("transitionend", event => {
    if (event.propertyName === "transform") {
      createPixelTransition();
    }
  }, { once: true });
}

startButton.addEventListener("click", startGame);

startButton.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    startGame();
  }
});
