/* =========================================================
   FULSUN FLORS — SCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initYear();
  initBackToTop();
  initMusic();
  initVideo();
});

/* ---------- Menu mobile ---------- */
function initNavigation() {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  const setOpen = (open) => {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    setOpen(!links.classList.contains("open"));
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

/* ---------- Tahun di footer ---------- */
function initYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Tombol kembali ke atas ---------- */
function initBackToTop() {
  const button = document.getElementById("topButton");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("show", window.scrollY > 500);
  });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Musik latar ---------- */
function initMusic() {
  const audio = document.getElementById("bgMusic");
  const button = document.getElementById("musicBtn");
  const icon = document.getElementById("musicIcon");
  const label = document.getElementById("musicLabel");
  const wave = document.getElementById("wave");
  if (!audio || !button) return;

  // Jika pengguna sudah menekan "Hentikan" sendiri, jangan dimulai otomatis lagi.
  let stoppedByUser = false;

  const render = () => {
    const playing = !audio.paused;
    icon.textContent = playing ? "❚❚" : "▶";
    label.textContent = playing ? "Hentikan musik" : "Putar musik";
    button.setAttribute("aria-pressed", String(playing));
    wave.classList.toggle("is-playing", playing);
  };

  const play = () => {
    // Musik tidak boleh berbunyi bersamaan dengan video.
    const video = document.getElementById("flowerVideo");
    if (video && !video.paused) video.pause();

    audio.play().catch(() => {
      // Browser bisa memblokir audio jika belum ada interaksi; tombol tetap bisa dipakai.
    });
  };

  button.addEventListener("click", () => {
    if (audio.paused) {
      stoppedByUser = false;
      play();
    } else {
      stoppedByUser = true;
      audio.pause();
    }
  });

  audio.addEventListener("play", render);
  audio.addEventListener("pause", render);
  audio.addEventListener("ended", render);
  render();

  // Mulai otomatis di interaksi pertama pengunjung (klik, sentuh, atau scroll),
  // karena browser tidak mengizinkan audio berbunyi sebelum ada interaksi.
  const events = ["pointerdown", "keydown", "touchstart", "wheel"];
  const startOnFirstInteraction = (event) => {
    // Klik pada tombol musik/video ditangani sendiri oleh tombol tersebut.
    if (event.target.closest && event.target.closest("#musicBtn, #videoBtn")) return;

    events.forEach((type) => window.removeEventListener(type, startOnFirstInteraction));

    const video = document.getElementById("flowerVideo");
    const videoPlaying = video && !video.paused;
    if (!stoppedByUser && audio.paused && !videoPlaying) play();
  };
  events.forEach((type) => {
    window.addEventListener(type, startOnFirstInteraction, { passive: true });
  });
}

/* ---------- Video bunga (diburamkan sampai diputar) ---------- */
function initVideo() {
  const video = document.getElementById("flowerVideo");
  const button = document.getElementById("videoBtn");
  const wrap = document.getElementById("videoWrap");
  const icon = document.getElementById("videoIcon");
  const label = document.getElementById("videoLabel");
  if (!video || !button || !wrap) return;

  const render = () => {
    const playing = !video.paused;
    video.classList.toggle("is-blurred", !playing);
    wrap.classList.toggle("is-playing", playing);
    icon.textContent = playing ? "❚❚" : "▶";
    label.textContent = playing ? "Jeda video" : "Putar video";
    button.setAttribute("aria-pressed", String(playing));
  };

  button.addEventListener("click", () => {
    if (video.paused) {
      // Video dan musik latar tidak boleh berbunyi bersamaan.
      const music = document.getElementById("bgMusic");
      if (music && !music.paused) music.pause();

      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });

  video.addEventListener("play", render);
  video.addEventListener("pause", render);
  video.addEventListener("ended", render);
  render();
}
