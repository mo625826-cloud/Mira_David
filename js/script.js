// Initialize AOS for animations
AOS.init({ duration: 800, once: true });

// Heart pool for performance (reuses 20 hearts instead of creating new ones)
const heartPool = [];
const maxHearts = 20;
const colors = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb'];
let heartIndex = 0;

for (let i = 0; i < maxHearts; i++) {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '💖';
  heart.style.display = 'none';
  document.body.appendChild(heart);
  heartPool.push(heart);
}

function createHeart() {
  const heart = heartPool[heartIndex];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = Math.random() * 18 + 10 + 'px';
  heart.style.color = colors[Math.floor(Math.random() * colors.length)];
  heart.style.display = 'block';
  heart.style.animation = 'floatUp 5s linear forwards';
  setTimeout(() => {
    heart.style.display = 'none';
  }, 5000);
  heartIndex = (heartIndex + 1) % maxHearts;
}

// Start creating hearts every 600ms
setInterval(createHeart, 600);

// Love counter function (updates every minute for accuracy)
function updateLove() {
  const start = new Date(2022, 5, 28); // June 28, 2022 (months are 0-indexed)
  const now = new Date();
  const days = Math.floor((now - start) / (1000 * 60 * 60 * 24));
  document.getElementById('loveCounter').textContent = days + " days 💕";
}

// Initialize counter and update every minute
updateLove();
setInterval(updateLove, 1000 * 60);

// Music control with error handling
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
bgMusic.volume = 0.3;

musicToggle.addEventListener('click', async () => {
  try {
    if (bgMusic.paused) {
      await bgMusic.play();
      musicToggle.textContent = '🔊';
    } else {
      bgMusic.pause();
      musicToggle.textContent = '🔇';
    }
  } catch (error) {
    console.warn('Audio play failed:', error);
    alert('Unable to play music. Please check your browser settings.');
  }
});

// Welcome screen fade-out
const welcomeScreen = document.getElementById('welcomeScreen');
document.getElementById('startBtn').addEventListener('click', () => {
  welcomeScreen.classList.add('animate__fadeOut');
  setTimeout(() => {
    welcomeScreen.style.display = 'none';
  }, 700);
  // Start music only after user interaction
  bgMusic.play().catch(() => {}); // Ignore autoplay errors
});

// Timeline pause/play button
const timelineTrack = document.getElementById('timelineTrack');
const pauseBtn = document.getElementById('pauseTimeline');
let isPaused = false;

pauseBtn.addEventListener('click', () => {
  if (isPaused) {
    timelineTrack.style.animationPlayState = 'running';
    pauseBtn.textContent = '⏸️';
  } else {
    timelineTrack.style.animationPlayState = 'paused';
    pauseBtn.textContent = '▶️';
  }
  isPaused = !isPaused;
  // Scroll to top button
const scrollBtn = document.getElementById('scrollToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.add('show');
  } else {
    scrollBtn.classList.remove('show');
  }
});
scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
});
