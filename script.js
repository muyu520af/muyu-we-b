const button = document.getElementById("btn");
const message = document.getElementById("msg");

button.addEventListener("click", () => {
  message.textContent = "新年快乐！";
});

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const rockets = [];
const particles = [];
const colors = ["#ffef75", "#ffb627", "#ff5a5f", "#ffffff", "#ff8c42"];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function launchFirework() {
  const startX = window.innerWidth * (0.12 + Math.random() * 0.76);
  const targetX = startX + (Math.random() - 0.5) * 100;
  const targetY = window.innerHeight * (0.16 + Math.random() * 0.38);

  rockets.push({
    x: startX,
    y: window.innerHeight + 12,
    targetX,
    targetY,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: 7 + Math.random() * 3,
    trail: []
  });
}

function explode(x, y, color) {
  const count = 70 + Math.floor(Math.random() * 35);

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.12;
    const speed = 2 + Math.random() * 5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.055,
      drag: 0.985,
      life: 55 + Math.random() * 35,
      maxLife: 90,
      color: Math.random() > 0.25 ? color : "#fff7bf"
    });
  }
}

function animate() {
  ctx.fillStyle = "rgba(169, 15, 37, 0.16)";
  ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = rockets.length - 1; i >= 0; i--) {
    const rocket = rockets[i];
    rocket.trail.push({ x: rocket.x, y: rocket.y });
    if (rocket.trail.length > 8) rocket.trail.shift();

    const dx = rocket.targetX - rocket.x;
    const dy = rocket.targetY - rocket.y;
    const distance = Math.hypot(dx, dy);

    ctx.beginPath();
    ctx.moveTo(rocket.trail[0]?.x || rocket.x, rocket.trail[0]?.y || rocket.y);
    rocket.trail.forEach(point => ctx.lineTo(point.x, point.y));
    ctx.strokeStyle = rocket.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#fff7bf";
    ctx.fill();

    rocket.x += (dx / distance) * rocket.speed;
    rocket.y += (dy / distance) * rocket.speed;

    if (distance < rocket.speed) {
      explode(rocket.targetX, rocket.targetY, rocket.color);
      rockets.splice(i, 1);
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const particle = particles[i];
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vx *= particle.drag;
    particle.vy = particle.vy * particle.drag + particle.gravity;
    particle.life--;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = particle.color;
    ctx.globalAlpha = Math.max(particle.life / particle.maxLife, 0);
    ctx.fill();
    ctx.globalAlpha = 1;

    if (particle.life <= 0) particles.splice(i, 1);
  }

  requestAnimationFrame(animate);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let launchDelay = 450;
setInterval(() => {
  launchFirework();
  if (Math.random() > 0.55) setTimeout(launchFirework, 180);
}, launchDelay);

for (let i = 0; i < 3; i++) setTimeout(launchFirework, i * 220);
animate();