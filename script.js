// Enam gambar animasi karakter
const frames = [
  "characters 1.png",
  "characters 2.png",
  "characters 3.png",
  "characters 4.png",
  "characters 5.png",
  "characters 6.png"
];

// Mengambil elemen dari HTML
const character = document.getElementById("character");
const characterStage = document.getElementById("characterStage");
const startButton = document.getElementById("startButton");
const game = document.getElementById("game");

// Pengaturan animasi
let currentFrame = 0;
let started = false;

// Memuat gambar lebih awal supaya pergantian frame lancar
frames.forEach((src) => {
  const image = new Image();
  image.src = src;
});

// Animasi karakter berjalan di tempat, 8 FPS
const characterAnimation = setInterval(() => {
  currentFrame = (currentFrame + 1) % frames.length;
  character.src = frames[currentFrame];
}, 125);

// Membuat transisi pixel hitam
function createPixelTransition() {
  const transition = document.createElement("div");
  transition.className = "pixel-transition";

  game.appendChild(transition);

  // Membuat 144 kotak pixel
  const pixels = [];

  for (let i = 0; i < 144; i++) {
    const pixel = document.createElement("div");
    pixel.className = "pixel";

    transition.appendChild(pixel);
    pixels.push(pixel);
  }

  // Mengacak urutan munculnya pixel
  for (let i = pixels.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [pixels[i], pixels[j]] = [pixels[j], pixels[i]];
  }

  // Menampilkan pixel secara bertahap
  pixels.forEach((pixel, index) => {
    setTimeout(() => {
      pixel.classList.add("show");
    }, index * 18);
  });
}

// Fungsi mulai permainan
function startGame() {
  if (started) return;

  started = true;

  // Menghilangkan tombol
  startButton.style.display = "none";

  // Membuat karakter berlari keluar layar
  characterStage.classList.add("run-away");

  // Menunggu karakter selesai bergerak
  characterStage.addEventListener(
    "transitionend",
    (event) => {
      if (event.propertyName === "transform") {
        createPixelTransition();
      }
    },
    { once: true }
  );
}

// Klik tombol untuk memulai
startButton.addEventListener("click", startGame);

// Bisa juga dimulai dengan tombol Enter atau Space
startButton.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    startGame();
  }
});
