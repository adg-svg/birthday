/* =========================================================
   ✏️ EDIT ME — quick customization panel
   Change these values, then just save the file. No need to
   touch anything below this block.
========================================================= */
const CONFIG = {
  name: "Mahal",
  goalScore: 8,        // hearts needed to "level up"
  gameSeconds: 30,      // how long the game lasts

  // 📸 Memory Lane photos — add/remove/reorder as many as you want.
  // Just make sure the file exists in the assets folder with a matching name.
  photos: [
    { src: "assets/memory1.jpg", caption: "ito yung time na nag tampo ka nung acquaintance party, then in-approach kita para di ka na mag tampo kasi alam kong nahihiya kang lumapit pero nakikita kitang tumitingin using your peripheral vision akajkajaj" },
    { src: "assets/memory2.jpg", caption: "nag ninong ka dito, then sinusubukan mong itirintas buhok ko kasi wala tayong magawa, at fast learner ka naman" },
    { src: "assets/memory3.jpg", caption: "mas malambot ka kesa saakin eh" },
    { src: "assets/memory4.jpg", caption: "one of my favorite photo of us" },
    { src: "assets/memory5.jpg", caption: "first time nating gumawa ng ganitong style for picture, more goofy pictures kskskss" },
    { src: "assets/memory6.jpg", caption: "us being us" },
  ],

  // 🎬 the video slide at the end of Memory Lane
  video: { src: "assets/video.mp4", caption: "The Best, yet video nating dalawa. And yung mga vid mong nakaka tuwa. That's why I'm inlove with that personality of yours." },

  // 🎵 a song that reminds you of him — add your own file at assets/song.mp3
  song: { src: "assets/song.mp3", title: "a song that it reminds me of you." },

  message:
`To My Man, Happy Birthday. 🎂

Out of every level, every quest, every random side mission life throws at us, you're still my favorite player two.

Thank you for the laughs, the silly and corny jokes of yours, and sa pang-aasar (mas aasarin pa kita) ng dahil dyan is lumalalim pa lalo yung relationship. Here's to another year of us.

You're part of my silent prayers. Nagpapa salamat ako kay Lord sa buhay mo, ng dahil sayo naging part ka sa pagiging ako. Basta mapiling ka. 

Inar aro taka. Happy Birthday.`,
};

/* ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("goal").textContent = CONFIG.goalScore;
  document.getElementById("goal-inline").textContent = CONFIG.goalScore;
  document.getElementById("timer").textContent = CONFIG.gameSeconds;
  document.getElementById("message-text").textContent = CONFIG.message;
  document.getElementById("music-label").textContent = CONFIG.song.title;

  showScreen("screen-start");
  spawnFloatingHearts();

  document.getElementById("btn-start").addEventListener("click", () => {
    showScreen("screen-game");
    startGame();
  });
  document.getElementById("btn-retry").addEventListener("click", () => {
    startGame();
  });
  document.getElementById("btn-claim").addEventListener("click", () => {
    showScreen("screen-memories");
    initSlideshow();
    // Kick off the song right as he enters Memory Lane — this click is a
    // real user gesture, so the browser allows audio to start here even
    // though it wouldn't allow it to start on its own.
    playSong();
  });
  document.getElementById("btn-continue").addEventListener("click", () => {
    showScreen("screen-surprise");
    burstConfetti();
  });
  document.getElementById("btn-to-outro").addEventListener("click", () => {
    showScreen("screen-outro");
    burstConfetti();
  });
  document.getElementById("btn-replay").addEventListener("click", () => {
    showScreen("screen-start");
  });

  document.getElementById("slide-prev").addEventListener("click", () => goToSlide(currentSlide - 1));
  document.getElementById("slide-next").addEventListener("click", () => goToSlide(currentSlide + 1));

  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("screen-memories").classList.contains("active")) return;
    if (e.key === "ArrowLeft") goToSlide(currentSlide - 1);
    if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
  });

  initMusicWidget();
  initShareWidget();
});

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* ================= GAME LOGIC ================= */
let score = 0;
let timeLeft = CONFIG.gameSeconds;
let spawnInterval = null;
let timerInterval = null;
let gameActive = false;

const field = document.getElementById("game-field");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const xpFill = document.getElementById("xp-fill");
const gameOverBox = document.getElementById("game-over");
const gameOverText = document.getElementById("game-over-text");
const instructions = document.getElementById("game-instructions");

const HEART_EMOJIS = ["💖", "💕", "💗", "💓", "❤️"];

function startGame() {
  // reset state
  score = 0;
  timeLeft = CONFIG.gameSeconds;
  gameActive = true;
  scoreEl.textContent = score;
  timerEl.textContent = timeLeft;
  xpFill.style.width = "0%";
  gameOverBox.classList.add("hidden");
  instructions.classList.remove("hidden");
  field.innerHTML = "";

  clearInterval(spawnInterval);
  clearInterval(timerInterval);

  spawnInterval = setInterval(spawnHeart, 850);
  timerInterval = setInterval(tickTimer, 1000);
}

function tickTimer() {
  timeLeft -= 1;
  timerEl.textContent = Math.max(timeLeft, 0);
  if (timeLeft <= 0) endGame(score >= CONFIG.goalScore);
}

function spawnHeart() {
  if (!gameActive) return;
  const heart = document.createElement("button");
  heart.className = "falling-heart";
  heart.type = "button";
  heart.setAttribute("aria-label", "Catch heart");
  heart.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];

  const fieldWidth = field.clientWidth;
  const leftPos = Math.random() * (fieldWidth - 40);
  heart.style.left = leftPos + "px";

  const duration = 4 + Math.random() * 2;
  heart.style.animationDuration = duration + "s";

  heart.addEventListener("click", () => catchHeart(heart));
  heart.addEventListener("animationend", () => {
    if (heart.parentNode) heart.remove();
  });

  field.appendChild(heart);
}

function catchHeart(heart) {
  if (!gameActive || heart.classList.contains("pop")) return;
  score += 1;
  scoreEl.textContent = score;
  const pct = Math.min((score / CONFIG.goalScore) * 100, 100);
  xpFill.style.width = pct + "%";

  heart.classList.add("pop");
  setTimeout(() => heart.remove(), 250);

  if (score >= CONFIG.goalScore) {
    endGame(true);
  }
}

function endGame(won) {
  if (!gameActive) return;
  gameActive = false;
  clearInterval(spawnInterval);
  clearInterval(timerInterval);
  instructions.classList.add("hidden");

  // clear remaining hearts
  field.querySelectorAll(".falling-heart").forEach((h) => h.remove());

  if (won) {
    gameOverBox.classList.add("hidden");
    setTimeout(() => showScreen("screen-levelup"), 300);
  } else {
    gameOverText.textContent = `So close! You caught ${score}/${CONFIG.goalScore} hearts. Give it another shot 💪`;
    gameOverBox.classList.remove("hidden");
  }
}

/* ================= MEMORY LANE SLIDESHOW ================= */
const slideViewport = document.getElementById("slide-viewport");
const slideDots = document.getElementById("slide-dots");
const slideCaption = document.getElementById("slide-caption");
const slideCurrentEl = document.getElementById("slide-current");
const slideTotalEl = document.getElementById("slide-total");
const slidePrevBtn = document.getElementById("slide-prev");
const slideNextBtn = document.getElementById("slide-next");
const btnContinue = document.getElementById("btn-continue");

let slides = [];
let currentSlide = 0;
let slideshowBuilt = false;

function initSlideshow() {
  if (slideshowBuilt) {
    goToSlide(0);
    return;
  }
  slideshowBuilt = true;

  // photo slides + one video slide at the end
  slides = [
    ...CONFIG.photos.map((p) => ({ type: "photo", ...p })),
    { type: "video", ...CONFIG.video },
  ];

  slideViewport.innerHTML = "";
  slideDots.innerHTML = "";

  slides.forEach((slide, i) => {
    const item = document.createElement("div");
    item.className = "slide-item";
    item.dataset.index = i;

    if (slide.type === "photo") {
      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.caption || `Memory ${i + 1}`;
      img.onerror = function () {
        this.onerror = null;
        this.src = "assets/photo-placeholder.svg";
      };
      item.appendChild(img);
    } else {
      const badge = document.createElement("span");
      badge.className = "video-badge";
      badge.textContent = "🎬 VIDEO";
      const video = document.createElement("video");
      video.controls = true;
      video.poster = "assets/photo-placeholder.svg";
      const source = document.createElement("source");
      source.src = slide.src;
      source.type = "video/mp4";
      video.appendChild(source);
      item.appendChild(badge);
      item.appendChild(video);
    }

    slideViewport.appendChild(item);

    const dot = document.createElement("button");
    dot.className = "slide-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dot.addEventListener("click", () => goToSlide(i));
    slideDots.appendChild(dot);
  });

  slideTotalEl.textContent = slides.length;
  goToSlide(0);
}

function goToSlide(index) {
  if (index < 0 || index >= slides.length) return;

  // pause any playing video on the slide we're leaving
  const outgoing = slideViewport.querySelector(".slide-item.active video");
  if (outgoing) outgoing.pause();

  currentSlide = index;

  slideViewport.querySelectorAll(".slide-item").forEach((el, i) => {
    el.classList.toggle("active", i === index);
  });
  slideDots.querySelectorAll(".slide-dot").forEach((el, i) => {
    el.classList.toggle("active", i === index);
  });

  slideCurrentEl.textContent = index + 1;
  slideCaption.textContent = slides[index].caption || "";

  slidePrevBtn.disabled = index === 0;
  const isLast = index === slides.length - 1;
  slideNextBtn.classList.toggle("hidden", isLast);
  btnContinue.classList.toggle("hidden", !isLast);
}

/* ================= CONFETTI ================= */
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let confettiPieces = [];
let confettiAnimId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const CONFETTI_COLORS = ["#ff6fa5", "#ffd166", "#eef2ff", "#4f7cff", "#8fb3ff"];

function burstConfetti() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  confettiPieces = [];
  const count = 140;
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 8,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      speedY: 2 + Math.random() * 3,
      speedX: -1.5 + Math.random() * 3,
      rotation: Math.random() * 360,
      rotationSpeed: -6 + Math.random() * 12,
    });
  }

  cancelAnimationFrame(confettiAnimId);
  let frames = 0;
  const maxFrames = 260;

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frames++;
    if (frames < maxFrames) {
      confettiAnimId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
}

/* ================= MUSIC WIDGET ================= */
// Kept at module scope (not just inside initMusicWidget) so that both the
// manual play/pause button AND the auto-play-on-Memory-Lane trigger can
// share the same audio element and stay in sync with each other.
let musicAudio, musicToggleBtn, musicLabel, musicPlaying = false;

function initMusicWidget() {
  musicAudio = document.getElementById("bg-audio");
  const source = musicAudio.querySelector("source");
  source.src = CONFIG.song.src;
  musicAudio.load();

  musicToggleBtn = document.getElementById("music-toggle");
  musicLabel = document.getElementById("music-label");

  musicToggleBtn.addEventListener("click", () => {
    if (musicPlaying) {
      pauseSong();
    } else {
      playSong();
    }
  });
}

function playSong() {
  if (musicPlaying) return; // already playing, nothing to do
  musicAudio.play()
    .then(() => {
      musicPlaying = true;
      musicToggleBtn.textContent = "❚❚";
      musicLabel.textContent = "now playing: " + CONFIG.song.title;
    })
    .catch(() => {
      // Some browsers may still block it (e.g. if this ever gets called
      // without a user gesture in the call chain) — fall back to asking
      // for a tap instead of failing silently.
      musicPlaying = false;
      musicToggleBtn.textContent = "▶";
      musicLabel.textContent = "tap to play: " + CONFIG.song.title;
    });
}

function pauseSong() {
  musicAudio.pause();
  musicPlaying = false;
  musicToggleBtn.textContent = "▶";
  musicLabel.textContent = CONFIG.song.title;
}

/* ================= SHARE / QR WIDGET ================= */
function initShareWidget() {
  const modal = document.getElementById("qr-modal");
  const openBtn = document.getElementById("share-toggle");
  const closeBtn = document.getElementById("btn-close-qr");
  const genBtn = document.getElementById("btn-generate-qr");
  const input = document.getElementById("qr-url-input");
  const output = document.getElementById("qr-output");

  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    // prefill with current page URL if it's already hosted somewhere
    if (location.protocol.startsWith("http") && !input.value) {
      input.value = location.href;
    }
  });
  closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  genBtn.addEventListener("click", () => {
    const url = input.value.trim();
    if (!url) return;
    output.innerHTML = "";
    if (typeof QRCode === "undefined") {
      output.innerHTML = "<p style='color:#ff6fa5;font-size:0.8rem;'>Couldn't load the QR library — check your internet connection.</p>";
      return;
    }
    new QRCode(output, {
      text: url,
      width: 180,
      height: 180,
      colorDark: "#060b1f",
      colorLight: "#ffffff",
    });
  });
}

/* ================= AMBIENT FLOATING HEARTS ================= */
function spawnFloatingHearts() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const container = document.getElementById("floating-hearts");
  const emojis = ["💙", "💗", "✨", "💫"];

  setInterval(() => {
    if (container.childElementCount > 18) return;
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 8 + Math.random() * 6 + "s";
    heart.style.fontSize = 0.9 + Math.random() * 1.2 + "rem";
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 15000);
  }, 1400);
}
