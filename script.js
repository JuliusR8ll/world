/* ── Splash screen logic ───────────────────────── */
const splash   = document.getElementById('splash');
const mainApp  = document.getElementById('main-app');

// Spawn floating hearts randomly across the splash screen
const heartEmojis = ['💗','💖','💕','💓','🌍','✨','💞','🌸'];
for (let i = 0; i < 18; i++) {
  const h = document.createElement('span');
  h.classList.add('float-heart');
  h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  h.style.left     = Math.random() * 100 + 'vw';
  h.style.bottom   = '-2rem';
  h.style.fontSize = (1 + Math.random() * 1.2).toFixed(2) + 'rem';
  const dur  = (5 + Math.random() * 8).toFixed(2);
  const delay = (Math.random() * 8).toFixed(2);
  h.style.animationDuration = dur + 's';
  h.style.animationDelay   = delay + 's';
  splash.appendChild(h);
}

// On tap/click: fade splash out, show main app, start earth BGM
splash.addEventListener('click', () => {
  splash.classList.add('fade-out');
  setTimeout(() => { splash.style.display = 'none'; }, 800);
  mainApp.style.display = 'block';
  audioEarth.play();
  earthStarted = true;
});

/* ── Main app logic ─────────────────────────────── */
const qualitySelector = document.getElementById('quality-selector');
const mainTitle   = document.getElementById('main-title');
const loveNote    = document.getElementById('love-note');
const heartsCanvas = document.getElementById('hearts-canvas');

const revealHearts = ['💖','💗','💕','💓','💞','🌸','✨','💝','🌹','💫','🩷'];

// Spawn a rain of hearts across the screen
function startHeartRain() {
  heartsCanvas.innerHTML = ''; // clear any previous
  for (let i = 0; i < 35; i++) {
    const h = document.createElement('span');
    h.classList.add('rain-heart');
    h.textContent = revealHearts[Math.floor(Math.random() * revealHearts.length)];
    h.style.left      = (Math.random() * 100) + 'vw';
    h.style.fontSize  = (1 + Math.random() * 1.6).toFixed(2) + 'rem';
    const dur   = (3.5 + Math.random() * 5).toFixed(2);
    const delay = (Math.random() * 6).toFixed(2);
    h.style.animationDuration = dur + 's';
    h.style.animationDelay   = delay + 's';
    heartsCanvas.appendChild(h);
  }
}

function stopHeartRain() {
  heartsCanvas.innerHTML = '';
}
const earthImage = document.getElementById('earth-image');
const finalImage = document.getElementById('final-image');
const feedback = document.getElementById('feedback');

const audioEarth = new Audio('earth.mp3');
const audioLove = new Audio('lovee.mp3');
audioEarth.loop = true;
audioLove.loop = true;

let earthStarted = false; // set to true when splash is dismissed

qualitySelector.addEventListener('change', (event) => {
  const quality = event.target.value;

  if (quality === '1080') {
    earthImage.style.opacity = '0';
    earthImage.style.transform = 'scale(1.1)';
    finalImage.style.opacity = '1';
    finalImage.style.transform = 'scale(1)';

    // Pause earth BGM, start love song from beginning
    audioEarth.pause();
    audioLove.currentTime = 0;
    audioLove.play();

    // Romantic reveal effects
    feedback.textContent = "It's you 💖";
    feedback.classList.add('reveal');
    mainTitle.textContent = "Found You 🌹";
    mainTitle.classList.add('love-title');
    loveNote.textContent = "out of 8 billion people on this earth… i'm so glad it's you 💕";
    loveNote.style.display = 'block';
    startHeartRain();
  } else {
    const pixelation = getPixelation(quality);
    earthImage.style.filter = `blur(${pixelation}px)`;
    earthImage.style.opacity = '1';
    earthImage.style.transform = 'scale(1)';
    finalImage.style.opacity = '0';
    feedback.textContent = getFeedbackText(quality);
    feedback.classList.remove('reveal');
    mainTitle.textContent = "Select Quality ✨";
    mainTitle.classList.remove('love-title');
    loveNote.style.display = 'none';
    stopHeartRain();

    // Stop love song if coming back from 1080p, resume earth BGM where it left off
    if (!audioLove.paused) audioLove.pause();
    if (audioEarth.paused) audioEarth.play();
  }
});

function getPixelation(quality) {
  switch (quality) {
    case '144':
      return 8;
    case '240':
      return 6;
    case '360':
      return 4;
    case '480':
      return 2;
    case '720':
      return 1;
    default:
      return 0;
  }
}

function getFeedbackText(quality) {
  switch (quality) {
    case '144': return "hmm… something's there 👀";
    case '240': return "is that… a planet? 🌍";
    case '360': return "getting closer…";
    case '480': return "wait…";
    case '720': return "almost there… 👁️";
    default:    return "";
  }
}
