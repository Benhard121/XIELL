// Audio toggle
function setupAudio(audioId, btnId, autoPlay = false) {
    const bgMusic = document.getElementById(audioId);
    const btn = document.getElementById(btnId);
    if (!bgMusic || !btn) return;

    let isMuted = true;

    function toggleAudio() {
        if (isMuted) {
            bgMusic.play().catch(() => {});
            btn.classList.remove('muted');
            btn.querySelector('.audio-icon').textContent = '🔊';
        } else {
            bgMusic.pause();
            btn.classList.add('muted');
            btn.querySelector('.audio-icon').textContent = '🔇';
        }
        isMuted = !isMuted;
    }

    btn.addEventListener('click', toggleAudio);

    if (autoPlay) {
        isMuted = false;
        bgMusic.play().catch(() => {});
        btn.classList.remove('muted');
        btn.querySelector('.audio-icon').textContent = '🔊';
    }
}

setupAudio('bg-music', 'audio-toggle');
setupAudio('bg-music-2', 'audio-toggle-2', true);

// Particle system
function createParticles(containerId, count = 60) {
    const container = document.getElementById(containerId);
    if (!container) return;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.opacity = Math.random() * 0.6 + 0.2;

        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        particle.style.animation = `floatParticle ${duration}s linear ${delay}s infinite`;

        container.appendChild(particle);
    }
}

createParticles('particles-1', 50);
createParticles('particles-2', 50);

// Page 1: Enter to continue -> navigate to page2.html
const enterText = document.getElementById('enter-text');
if (enterText) {
    enterText.addEventListener('click', () => {
        enterText.classList.add('clicked');
        enterText.textContent = 'ENTERING...';

        setTimeout(() => {
            window.location.href = 'page2.html';
        }, 800);
    });
}

// Music player controls (only on page 2)
const pauseBtn = document.querySelector('.pause-btn');
const bgMusic2 = document.getElementById('bg-music-2');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');
const progressFill = document.querySelector('.progress-fill');

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
}

if (bgMusic2 && timeTotal) {
    bgMusic2.addEventListener('loadedmetadata', () => {
        timeTotal.textContent = formatTime(bgMusic2.duration);
    });
}

if (bgMusic2 && timeCurrent && progressFill) {
    bgMusic2.addEventListener('timeupdate', () => {
        timeCurrent.textContent = formatTime(bgMusic2.currentTime);
        const pct = bgMusic2.duration > 0 ? (bgMusic2.currentTime / bgMusic2.duration) * 100 : 0;
        progressFill.style.width = Math.min(pct, 100) + '%';
    });
}

if (pauseBtn && bgMusic2) {
    let isPlaying = true;

    pauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic2.pause();
            pauseBtn.textContent = '▶';
            pauseBtn.title = 'Play';
        } else {
            bgMusic2.play().catch(() => {});
            pauseBtn.textContent = '\u23F8';
            pauseBtn.title = 'Pause';
        }
        isPlaying = !isPlaying;
    });
}
