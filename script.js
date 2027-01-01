function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');
}

async function loadTextFile(filePath, targetId, fallbackMessage) {
  const container = document.getElementById(targetId);
  try {
    const res = await fetch(filePath, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Failed to load ${filePath}`);
    const text = await res.text();
    const paragraphs = text
      .split(/\r?\n\s*\r?\n/)
      .map(p => p.trim())
      .filter(Boolean);

    container.innerHTML = paragraphs.length
      ? paragraphs.map(p => `<p>${p.replace(/\r?\n/g, '<br>')}</p>`).join('')
      : `<p>Empty ${filePath}</p>`;
  } catch (err) {
    container.innerHTML = `<p>${fallbackMessage}</p>`;
  }
}

loadTextFile(
  'letter.txt',
  'letter-content',
  'Hindi ma-load ang <strong>letter.txt</strong>. Buksan ito gamit ang Live Server o GitHub Pages.'
);

loadTextFile(
  'song-note.txt',
  'song-note-content',
  'Hindi ma-load ang <strong>song-note.txt</strong>. Buksan ito gamit ang Live Server o GitHub Pages.'
);

// Audio Player
const audio = document.getElementById('bg-audio');
const playBtn = document.getElementById('play-btn');
const vinyl = document.getElementById('vinyl');
const progressBar = document.getElementById('progress-bar');
const songCaption = document.querySelector('.song-caption');

function setAudioSrc(src) {
  if (!audio) return;
  audio.src = src;
  audio.load();
}

async function toggleAudio() {
  if (!audio) return;
  if (audio.paused) {
    try {
      await audio.play();
      playBtn.textContent = '⏸';
      vinyl.classList.add('spinning');
    } catch (err) {
      playBtn.textContent = '▶';
      vinyl.classList.remove('spinning');
    }
  } else {
    audio.pause();
    playBtn.textContent = '▶';
    vinyl.classList.remove('spinning');
  }
}

audio.addEventListener('error', () => {
  songCaption.textContent = 'Tahanan — Adie (hindi ma-load ang tahanan.mp3)';
  playBtn.textContent = '▶';
  vinyl.classList.remove('spinning');
});

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
  }
});

audio.addEventListener('ended', () => {
  playBtn.textContent = '▶';
  vinyl.classList.remove('spinning');
  progressBar.value = 0;
});

function seekAudio() {
  if (audio.duration) {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
  }
}

// Question Sequence
const questionSteps = [
  "A question still remains unanswered...",
  "May",
  "I",
  "court",
  "you...?"
];

let qIndex = 0;

function startQuestion() {
  qIndex = 0;
  document.getElementById('q-text').textContent = questionSteps[qIndex];
  goTo('screen-question');
}

function nextWord() {
  qIndex++;
  if (qIndex < questionSteps.length) {
    document.getElementById('q-text').textContent = questionSteps[qIndex];
  } else {
    goTo('screen-answer');
  }
}

function showResult(text) {
  document.getElementById('result-title').textContent = text;
  goTo('screen-result');
}
