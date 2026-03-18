const button = document.getElementById('magicBtn');
const message = document.getElementById('message');
const imagesDiv = document.getElementById('images');
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

button.addEventListener('click', () => {
  message.style.display = 'block';
  message.textContent = "You are amazing, Alyssa! 🌟💖";
  createHearts();
  createImages();
});

musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
});

// Heart effect
const canvas = document.getElementById('hearts');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function createHearts() {
  for (let i = 0; i < 50; i++) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;
    let size = Math.random() * 5 + 5;
    let color = 'rgba(255,0,100,' + Math.random() + ')';
    drawHeart(x, y, size, color);
  }
}

function drawHeart(x, y, size, color) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x, y - size, x - size, y - size, x - size, y);
  ctx.bezierCurveTo(x - size, y + size, x, y + size, x, y);
  ctx.bezierCurveTo(x, y + size, x + size, y + size, x + size, y);
  ctx.bezierCurveTo(x + size, y - size, x, y - size, x, y);
  ctx.fillStyle = color;
  ctx.fill();
}

// Add animated images
function createImages() {
  const gifs = [
    "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
    "https://media.giphy.com/media/3o7TKP1O5N5E7hcAys/giphy.gif"
  ];

  imagesDiv.innerHTML = "";
  gifs.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    imagesDiv.appendChild(img);
  });
}