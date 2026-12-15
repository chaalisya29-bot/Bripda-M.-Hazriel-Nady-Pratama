const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Musik diputar";
      musicToggle.firstChild.textContent = "♫ ";
    } catch (error) {
      musicLabel.textContent = "Tambahkan music.mp3";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Putar musik";
  }
});

// Kelopak bunga jatuh perlahan sebagai dekorasi.
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "❀";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (10 + Math.random() * 13) + "px";
  petal.style.animationDuration = (7 + Math.random() * 7) + "s";
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 15000);
}
setInterval(createPetal, 900);
