
const area = document.querySelector('.page-content');
const box = area && area.querySelector('.wrapper');

if (box) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;top:0;left:0;pointer-events:none';
  area.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const BOUNCES = 8, SPEED = 6;
  let frame, lastSize;

  function start() {
    const W = area.clientWidth, H = area.clientHeight;
    const size = `${W},${H}`;
    if (size === lastSize) return;
    lastSize = size;
    cancelAnimationFrame(frame);
    canvas.width = W;
    canvas.height = H;
    ctx.strokeStyle = '#adadad';

    const L = box.offsetLeft, T = box.offsetTop;
    const R = L + box.offsetWidth, B = T + box.offsetHeight;

    // box corner, page corner, edge centre
    const lines = [
      [L, T, 0, 0, W / 2, 0],
      [R, T, W, 0, W, H / 2],
      [R, B, W, H, W / 2, H],
      [L, B, 0, H, 0, H / 2]
    ].flatMap(([x, y, cx, cy, mx, my]) => [
      { x, y, target: [cx, cy], left: BOUNCES },
      { x, y, target: [mx, my], left: BOUNCES }
    ]);

    function step(l) {
      let nx, ny;
      if (l.target) {
        const dx = l.target[0] - l.x, dy = l.target[1] - l.y;
        const d = Math.hypot(dx, dy);
        if (d <= SPEED) {
          [nx, ny] = l.target;
          l.target = null;
          const a = Math.random() * Math.PI * 2;
          l.vx = Math.cos(a) * SPEED;
          l.vy = Math.sin(a) * SPEED;
        } else {
          nx = l.x + dx / d * SPEED;
          ny = l.y + dy / d * SPEED;
        }
      } else {
        nx = l.x + l.vx;
        ny = l.y + l.vy;
        let hit = false;
        if (nx < 0 || nx > W) { l.vx *= -1; nx = Math.max(0, Math.min(W, nx)); hit = true; }
        if (ny < 0 || ny > H) { l.vy *= -1; ny = Math.max(0, Math.min(H, ny)); hit = true; }
        if (nx > L && nx < R && ny > T && ny < B) {
          if (l.x <= L || l.x >= R) { l.vx *= -1; nx = l.x; }
          else { l.vy *= -1; ny = l.y; }
          hit = true;
        }
        if (hit) l.left--;
      }
      ctx.beginPath();
      ctx.moveTo(l.x, l.y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      l.x = nx;
      l.y = ny;
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function animate() {
      const active = lines.filter(l => l.left > 0);
      active.forEach(step);
      if (active.length && !still) frame = requestAnimationFrame(animate);
      else if (active.length) animate();
    }
    animate();
  }

  new ResizeObserver(start).observe(area);
}