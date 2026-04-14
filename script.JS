// ===== BOLHAS PÁGINA 1 =====
const bubbleContainer = document.getElementById('bubbles');
for (let i = 0; i < 18; i++) {
  const b = document.createElement('div');
  b.className = 'bubble';
  const size = 20 + Math.random() * 60;
  b.style.cssText = `
    width:${size}px; height:${size}px;
    left:${Math.random()*100}%;
    animation-duration:${7 + Math.random()*10}s;
    animation-delay:${Math.random()*8}s;
  `;
  bubbleContainer.appendChild(b);
}

// ===== ESTRELAS PÁGINA 2 =====
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 80; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = 1 + Math.random() * 3;
  s.style.cssText = `
    width:${size}px; height:${size}px;
    top:${Math.random()*100}%;
    left:${Math.random()*100}%;
    animation-duration:${1.2 + Math.random()*3}s;
    animation-delay:${Math.random()*4}s;
  `;
  starsContainer.appendChild(s);
}

// ===== FOGOS DE ARTIFÍCIO =====
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let particles = [];
let fwInterval = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.6;
  const colors = ['#FFD93D','#FF6BA8','#C77DFF','#74C0FC','#FF8C42','#fff'];
  const color = colors[Math.floor(Math.random()*colors.length)];
  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * Math.PI * 2;
    const speed = 2 + Math.random() * 4;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color,
      size: 2 + Math.random() * 3
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.alpha -= 0.018;
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  particles = particles.filter(p => p.alpha > 0);
  if (document.getElementById('page2').classList.contains('active')) {
    requestAnimationFrame(animateFireworks);
  }
}

function startFireworks() {
  fwInterval = setInterval(createFirework, 400);
  animateFireworks();
}

function stopFireworks() {
  clearInterval(fwInterval);
  particles = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// ===== MÚSICA =====
const audio = document.getElementById('musicPlayer');
let playing = false;

// Tenta carregar do YouTube via proxy público (fallback)
// Usamos uma URL do arquivo OGG da Wikipédia (domínio público)
audio.src = 'Xuxa - Parabéns da Xuxa (Xou da Xuxa - Áudio Oficial) [P52crWWUnOw].mp3';

function toggleMusic() {
  const btn = document.getElementById('btnPlay');
  const icon = document.getElementById('musicIcon');
  if (!playing) {
    audio.play().catch(() => {});
    btn.textContent = '⏸ Pausar Música';
    icon.textContent = '♪';
    icon.classList.add('playing');
    playing = true;
  } else {
    audio.pause();
    btn.textContent = '▶ Tocar Música';
    icon.textContent = '▶';
    icon.classList.remove('playing');
    playing = false;
  }
}

// ===== NAVEGAÇÃO =====
function goToPage2() {
  document.getElementById('page1').classList.remove('active');
  const p2 = document.getElementById('page2');
  p2.classList.add('active');
  setTimeout(startFireworks, 300);
}

function goToPage1() {
  stopFireworks();
  if (playing) toggleMusic();
  document.getElementById('page2').classList.remove('active');
  document.getElementById('page1').classList.add('active');
}