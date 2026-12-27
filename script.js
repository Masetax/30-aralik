// 0. UÇUŞAN KALPLER
const heartsLayer = document.getElementById("heartsLayer");
const heartChars = ["♡", "♥", "✦", "❀"];

function spawnHeart() {
  if (!heartsLayer) return;
  const el = document.createElement("span");
  el.className = "floating-heart";
  el.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
  el.style.left = `${Math.random() * 100}%`;
  el.style.fontSize = `${14 + Math.random() * 18}px`;
  const duration = 6 + Math.random() * 6;
  el.style.animationDuration = `${duration}s`;
  heartsLayer.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}

setInterval(spawnHeart, 650);

// KALP PATLAMASI
function burstHearts(x, y, count = 14) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = i % 2 === 0 ? "♥" : "♡";

    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.175);
    const distance = 65 + Math.random() * 85;

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    heart.style.setProperty("--dy", `${Math.sin(angle) * distance - 25}px`);

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1200);
  }
}

// 1. GİRİŞ EKRANI + KLİP SESİ + 12 KALP OYUNU + GEÇİŞ + ANA PLAK
const introScreen = document.getElementById("introScreen");
const sceneTransition = document.getElementById("sceneTransition");
const enterBtn = document.getElementById("enterBtn");
const mainSite = document.getElementById("mainSite");

const moodToggle = document.getElementById("moodToggle");
const moodLabel = document.getElementById("moodLabel");

if (moodToggle) {
  moodToggle.addEventListener("click", () => {
    const dim = document.body.classList.toggle("mood-dim");
    if (moodLabel) moodLabel.textContent = dim ? "Açık" : "Loş";
  });
}

const gameArena = document.getElementById("gameArena");
const gameScoreEl = document.getElementById("gameScore");
const gameBarFill = document.getElementById("gameBarFill");

const introVideo = document.getElementById("introVideo");
const introAudioWidget = document.getElementById("introAudioWidget");
const introAudioToggle = document.getElementById("introAudioToggle");
const introVinylDisc = document.getElementById("introVinylDisc");
const introAudioStatus = document.getElementById("introAudioStatus");
const introPlayIcon = document.getElementById("introPlayIcon");
const introVolumeSlider = document.getElementById("introVolumeSlider");
const introVolumeIcon = document.getElementById("introVolumeIcon");

const bgMusic = document.getElementById("bgMusic");
const vinylWidget = document.getElementById("vinylWidget");
const vinylToggle = document.getElementById("vinylToggle");
const vinylDisc = document.getElementById("vinylDisc");
const vinylStatus = document.getElementById("vinylStatus");
const mainPlayIcon = document.getElementById("mainPlayIcon");
const volumeSlider = document.getElementById("volumeSlider");
const volumeIcon = document.getElementById("volumeIcon");

let isMusicPlaying = false;

function syncIntroAudioUi() {
  if (!introVideo) return;
  const active = !introVideo.muted && introVideo.volume > 0;
  if (introVinylDisc) introVinylDisc.classList.toggle("playing", active);
  if (introAudioWidget) introAudioWidget.classList.toggle("needs-tap", !active);
  if (introAudioStatus) {
    introAudioStatus.textContent = active ? "Çalıyor" : "Sesi açmak için dokun";
  }
  if (introPlayIcon) introPlayIcon.textContent = active ? "❚❚" : "▶";
  const subLabel = introAudioWidget?.querySelector(".spotify-info small");
  if (subLabel) subLabel.textContent = active ? "HANIMEFENDİ · açık" : "HANIMEFENDİ";
  if (introVolumeIcon) {
    if (!active) introVolumeIcon.textContent = "×";
    else if (introVideo.volume < 0.4) introVolumeIcon.textContent = "♪";
    else introVolumeIcon.textContent = "♫";
  }
}

async function startIntroAudio() {
  if (!introVideo || !introVolumeSlider) return;
  introVideo.muted = false;
  introVideo.volume = 0.45;
  introVolumeSlider.value = "45";
  try {
    await introVideo.play();
  } catch (err) {}
  syncIntroAudioUi();
}

if (introScreen && introVideo) {
  introScreen.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#introAudioWidget, #enterBtn")) return;
    if (introVideo.muted || introVideo.volume === 0) {
      startIntroAudio();
    }
  }, { once: true });
}

if (introVideo && introVolumeSlider) {
  introVideo.volume = 0;
  introVideo.muted = true;
  syncIntroAudioUi();

  introVolumeSlider.addEventListener("input", () => {
    const val = Number(introVolumeSlider.value);
    introVideo.volume = val / 100;
    introVideo.muted = val === 0;
    if (val > 0) introVideo.play().catch(() => {});
    syncIntroAudioUi();
  });
}

if (introAudioToggle) {
  introAudioToggle.addEventListener("click", () => {
    if (!introVideo) return;
    if (introVideo.muted || introVideo.volume === 0) {
      startIntroAudio();
    } else {
      introVideo.muted = true;
      if (introVolumeSlider) introVolumeSlider.value = "0";
      syncIntroAudioUi();
    }
  });
  introAudioToggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      introAudioToggle.click();
    }
  });
}

function setVinylState(playing) {
  isMusicPlaying = playing;
  if (vinylDisc) vinylDisc.classList.toggle("playing", playing);
  if (vinylWidget) vinylWidget.classList.toggle("paused", !playing);
  if (vinylStatus) vinylStatus.textContent = playing ? "Çalıyor" : "Duraklatıldı";
  if (mainPlayIcon) mainPlayIcon.textContent = playing ? "❚❚" : "▶";
}

function updateVolumeIcon(val) {
  if (!volumeIcon) return;
  if (val === 0) volumeIcon.textContent = "×";
  else if (val < 40) volumeIcon.textContent = "♪";
  else volumeIcon.textContent = "♫";
}

if (bgMusic && volumeSlider) {
  bgMusic.volume = Number(volumeSlider.value) / 100;
  updateVolumeIcon(Number(volumeSlider.value));

  volumeSlider.addEventListener("input", () => {
    const val = Number(volumeSlider.value);
    bgMusic.volume = val / 100;
    updateVolumeIcon(val);
    if (val > 0 && bgMusic.muted) bgMusic.muted = false;
  });
}

// 12 kalp yakalama oyunu
const TARGET_HEARTS = 12;
let caughtCount = 0;
let gameFinished = false;

function randomGamePosition() {
  const padX = 70;
  const padY = 70;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const box = introScreen ? introScreen.querySelector(".guns-card")?.getBoundingClientRect() : null;

  for (let i = 0; i < 25; i++) {
    const x = padX + Math.random() * Math.max(120, w - padX * 2);
    const y = padY + Math.random() * Math.max(120, h - padY * 2);
    const insideBox =
      box &&
      x > box.left - 35 &&
      x < box.right + 35 &&
      y > box.top - 35 &&
      y < box.bottom + 35;
    if (!insideBox) return { x, y };
  }
  return { x: padX, y: padY };
}

function updateGameHud() {
  if (gameScoreEl) gameScoreEl.textContent = `${caughtCount} / ${TARGET_HEARTS}`;
  if (gameBarFill) gameBarFill.style.width = `${(caughtCount / TARGET_HEARTS) * 100}%`;
}

function spawnCatchHeart() {
  if (!gameArena || gameFinished) return;
  const isBonus = (caughtCount + 1) % 4 === 0;
  const pos = randomGamePosition();
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = isBonus ? "catch-heart bonus" : "catch-heart";
  btn.setAttribute("aria-label", "Kalbi yakala");
  btn.textContent = isBonus ? "✦" : "♥";
  btn.style.left = `${pos.x}px`;
  btn.style.top = `${pos.y}px`;
  btn.style.animationDelay = `${(Math.random() * 1.4).toFixed(2)}s`;

  btn.addEventListener("click", (e) => {
    if (gameFinished || btn.classList.contains("caught")) return;
    btn.classList.add("caught");
    caughtCount += 1;
    updateGameHud();
    burstHearts(e.clientX, e.clientY, isBonus ? 14 : 7);

    setTimeout(() => btn.remove(), 260);

    if (caughtCount >= TARGET_HEARTS) {
      gameFinished = true;
      gameArena.innerHTML = "";
      if (enterBtn) {
        enterBtn.disabled = false;
        enterBtn.classList.remove("disabled");
        enterBtn.textContent = "Aç";
      }
    } else {
      spawnCatchHeart();
    }
  });

  gameArena.appendChild(btn);
}

if (introScreen && gameArena) {
  updateGameHud();
  for (let i = 0; i < 4; i++) {
    setTimeout(spawnCatchHeart, i * 220);
  }
}

if (enterBtn) {
  enterBtn.addEventListener("click", async (e) => {
    if (enterBtn.disabled) return;
    const rect = enterBtn.getBoundingClientRect();
    burstHearts(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 18);

    if (introVideo) {
      introVideo.muted = true;
      introVideo.pause();
      syncIntroAudioUi();
    }

    if (sceneTransition) sceneTransition.classList.add("active");

    if (introScreen) {
      introScreen.classList.add("fade-out");
      setTimeout(() => {
        introScreen.style.display = "none";
      }, 600);
    }

    setTimeout(async () => {
      if (mainSite) {
        mainSite.classList.remove("hidden");
        mainSite.classList.add("reveal-in");
      }
      if (vinylWidget) vinylWidget.classList.remove("hidden");

      if (bgMusic) {
        try {
          bgMusic.volume = volumeSlider ? Number(volumeSlider.value) / 100 : 0.45;
          await bgMusic.play();
          setVinylState(true);
        } catch (err) {
          setVinylState(false);
        }
      }

      setTimeout(() => {
        if (sceneTransition) sceneTransition.classList.remove("active");
      }, 520);
    }, 340);
  });
}

async function toggleMusic() {
  if (!bgMusic) return;
  if (isMusicPlaying) {
    bgMusic.pause();
    setVinylState(false);
  } else {
    try {
      await bgMusic.play();
      setVinylState(true);
    } catch (err) {
      setVinylState(false);
    }
  }
}

if (vinylToggle && bgMusic) {
  vinylToggle.addEventListener("click", toggleMusic);
  vinylToggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleMusic();
    }
  });
}

// 2. İLİŞKİ BAŞLANGIÇ TARİHİ (30 Aralık 2025, 15:00)
const startDate = new Date("2025-12-30T15:00:00+03:00");

function updateCounter() {
  const diff = Math.max(0, new Date() - startDate);
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  if (daysEl) daysEl.textContent = Math.floor(diff / 86400000);
  if (hoursEl) hoursEl.textContent = Math.floor((diff / 3600000) % 24);
  if (minutesEl) minutesEl.textContent = Math.floor((diff / 60000) % 60);
  if (secondsEl) secondsEl.textContent = Math.floor((diff / 1000) % 60);
}

updateCounter();
setInterval(updateCounter, 1000);

// 3. GİZLİ NOT
const noteBtn = document.getElementById("noteBtn");
const secretNote = document.getElementById("secretNote");

if (noteBtn && secretNote) {
  noteBtn.addEventListener("click", () => {
    secretNote.classList.toggle("hidden");
    noteBtn.textContent = secretNote.classList.contains("hidden")
      ? "Notu göster"
      : "Notu gizle";
  });
}

// 4. ŞİİR KİTABI ŞİFRESİ (3012) + TAM EKRAN OKUMA MODU
const BOOK_PASSWORD = "3012";
const totalPages = 200;

const bookLockSection = document.getElementById("bookLockSection");
const bookPasswordForm = document.getElementById("bookPasswordForm");
const bookPasswordInput = document.getElementById("bookPasswordInput");
const passwordError = document.getElementById("passwordError");

const flipbookSection = document.getElementById("flipbookSection");
const closeBookBtn = document.getElementById("closeBookBtn");
const bookEl = document.getElementById("book");
const indicator = document.getElementById("pageIndicator");

let pageFlip = null;
let bookInitialized = false;

function initFlipbook() {
  if (bookInitialized || !bookEl || typeof St === "undefined") return;

  for (let i = 1; i <= totalPages; i++) {
    const num = String(i).padStart(3, "0");
    const pageDiv = document.createElement("div");
    pageDiv.className = "page-item";
    pageDiv.innerHTML = `<img src="pages/sayfa-${num}.jpg" alt="Sayfa ${i}" loading="lazy">`;
    bookEl.appendChild(pageDiv);
  }

  pageFlip = new St.PageFlip(bookEl, {
    width: 580,
    height: 820,
    size: "stretch",
    minWidth: 320,
    maxWidth: 760,
    minHeight: 460,
    maxHeight: 1080,
    showCover: true,
    mobileScrollSupport: false
  });

  pageFlip.loadFromHTML(document.querySelectorAll(".page-item"));

  const updateIndicator = () => {
    if (indicator) {
      indicator.textContent = `${pageFlip.getCurrentPageIndex() + 1} / ${totalPages}`;
    }
  };

  pageFlip.on("flip", updateIndicator);
  updateIndicator();
  bookInitialized = true;
}

if (bookPasswordForm) {
  bookPasswordForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = bookPasswordInput ? bookPasswordInput.value.trim() : "";

    if (entered === BOOK_PASSWORD) {
      burstHearts(window.innerWidth / 2, window.innerHeight / 2, 22);
      if (passwordError) passwordError.classList.add("hidden");
      if (bookLockSection) bookLockSection.classList.add("hidden");
      if (flipbookSection) {
        flipbookSection.classList.remove("hidden");
        document.body.classList.add("book-open");
        initFlipbook();
        if (pageFlip) pageFlip.update();
      }
    } else {
      if (passwordError) passwordError.classList.remove("hidden");
      if (bookPasswordInput) {
        bookPasswordInput.value = "";
        bookPasswordInput.focus();
      }
    }
  });
}

if (closeBookBtn) {
  closeBookBtn.addEventListener("click", () => {
    if (flipbookSection) flipbookSection.classList.add("hidden");
    document.body.classList.remove("book-open");
    if (bookLockSection) {
      bookLockSection.classList.remove("hidden");
      bookLockSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

const prevPageBtn = document.getElementById("prevPage");
const nextPageBtn = document.getElementById("nextPage");

if (prevPageBtn) prevPageBtn.addEventListener("click", () => { if (pageFlip) pageFlip.flipPrev(); });
if (nextPageBtn) nextPageBtn.addEventListener("click", () => { if (pageFlip) pageFlip.flipNext(); });

// 5. ÖZEL İMLEÇ + İZ + ÇİFT TIK KALP BIRAKMA
const customCursor = document.createElement("div");
customCursor.className = "custom-cursor";
customCursor.setAttribute("aria-hidden", "true");
customCursor.textContent = "♥";
document.body.appendChild(customCursor);

let lastTrailTime = 0;

window.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  customCursor.style.left = `${e.clientX}px`;
  customCursor.style.top = `${e.clientY}px`;
  customCursor.classList.add("active");

  const now = performance.now();
  if (now - lastTrailTime > 75) {
    lastTrailTime = now;
    const trail = document.createElement("span");
    trail.className = "cursor-trail";
    trail.textContent = "♡";
    trail.style.left = `${e.clientX}px`;
    trail.style.top = `${e.clientY}px`;
    document.body.appendChild(trail);
    setTimeout(() => trail.remove(), 660);
  }
});

window.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse") customCursor.classList.add("clicking");
});

window.addEventListener("pointerup", () => {
  customCursor.classList.remove("clicking");
});

window.addEventListener("pointerleave", () => {
  customCursor.classList.remove("active");
});

document.addEventListener("dblclick", (e) => {
  if (e.target.closest("button, input, a, .spotify-card")) return;
  burstHearts(e.clientX, e.clientY, 10);
});