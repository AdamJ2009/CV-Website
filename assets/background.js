const canvas = document.createElement('canvas');
canvas.style.cssText =
  'position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;pointer-events:none';
document.body.prepend(canvas);

// Random shapes, chosen once per page load
const shapes = Array.from({ length: 5 }, () => {
  const points = Array.from({ length: 12 }, (_, i) =>
    (i + Math.random() * 0.6) * Math.PI / 6);
  const lines = [];
  points.forEach((a, i) => {
    lines.push([a, points[(i + 1) % 12]]);               // outline
    lines.push([a, points[Math.floor(Math.random() * 12)]]); // random chord
  });
  return { x: Math.random(), y: Math.random(), r: 0.2 + Math.random() * 0.25, lines };
});

function draw() {
  const w = window.innerWidth, h = window.innerHeight;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 1;

  shapes.forEach(s => {
    const r = s.r * Math.max(w, h);
    ctx.beginPath();
    s.lines.forEach(([a, b]) => {
      ctx.moveTo(s.x * w + r * Math.cos(a), s.y * h + r * Math.sin(a));
      ctx.lineTo(s.x * w + r * Math.cos(b), s.y * h + r * Math.sin(b));
    });
    ctx.stroke();
  });
}

draw();
window.addEventListener('resize', draw);