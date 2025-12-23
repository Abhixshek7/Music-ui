const audioSrc =
  "https://www.kumeiwp.com/wj/143804/2023/04/03/f2b63c15f04d2a7c6fa5618d0abb7c87.mp3";

let isPlaying = false;
let duration = 0;

const sound = new Howl({
  src: [audioSrc],
  html5: true,
  onload: () => {
    duration = sound.duration();
    document.getElementById("duration").innerText = formatTime(duration);
  },
  onend: () => {
    isPlaying = false;
    updateIcon();
  }
});

const playPauseBtn = document.getElementById("playPause");
const progressEl = document.getElementById("progress");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
    sound.pause();
  } else {
    sound.play();
    startProgress();
  }
  isPlaying = !isPlaying;
  updateIcon();
});

document.getElementById("forward").addEventListener("click", () => {
  sound.seek(Math.min(sound.seek() + 10, duration));
});

document.getElementById("backward").addEventListener("click", () => {
  sound.seek(Math.max(sound.seek() - 10, 0));
});

progressBar.addEventListener("click", (e) => {
  const rect = progressBar.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  const seekTime = percent * duration;
  sound.seek(seekTime);
});

function startProgress() {
  setInterval(() => {
    if (!isPlaying) return;
    const seek = sound.seek() || 0;
    progressEl.style.width = `${(seek / duration) * 100}%`;
    currentTimeEl.innerText = formatTime(seek);
  }, 1000);
}

function updateIcon() {
  playPauseBtn.innerHTML = isPlaying
    ? '<i data-lucide="pause-circle"></i>'
    : '<i data-lucide="play-circle"></i>';
  lucide.createIcons();
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}
