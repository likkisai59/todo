const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

let x = 50;
let speed = 2;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(x, 200, 30, 0, Math.PI * 2);
  ctx.fillStyle = "blue";
  ctx.fill();
  x += speed;

  if (x > canvas.width - 30 || x < 30) {
    speed = -speed;
  }

  requestAnimationFrame(draw);
}

draw();
