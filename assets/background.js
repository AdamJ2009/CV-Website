const GAP = 200;  // maximum distance between line ends, in pixels
const TIME = 500; // milliseconds per wave

const area = document.querySelector('.page-content');
const box = area && area.querySelector('.wrapper');

if (box) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;top:0;left:0;pointer-events:none';
  area.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let frame, lastSize;

  const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const length = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  function start() {
    const W = area.clientWidth, H = area.clientHeight;
    if (`${W},${H}` === lastSize) return;
    lastSize = `${W},${H}`;
    cancelAnimationFrame(frame);
    canvas.width = W;
    canvas.height = H;
    ctx.strokeStyle = '#adadad';

    const L = box.offsetLeft, T = box.offsetTop;
    const R = L + box.offsetWidth, B = T + box.offsetHeight;

    // box corner, then: edge midpoint, screen corner, edge midpoint
    const fans = [
        [[L, T], [[0, H], [0, H / 2], [0, 0], [W / 2, 0], [W, 0]]],
        [[R, T], [[0, 0], [W / 2, 0], [W, 0], [W, H / 2], [W, H]]],
        [[R, B], [[W, 0], [W, H / 2], [W, H], [W / 2, H], [0, H]]],
        [[L, B], [[W, H], [W / 2, H], [0, H], [0, H / 2], [0, 0]]]
      ].map(([from, ends]) => ({ from, ends }));
    const waves = [fans.flatMap(f => f.ends.map(end => [f.from, end]))];

    let more = true;
    while (more) {
      const wave = [];
      fans.forEach(f => {
        const ends = [f.ends[0]];
        for (let i = 1; i < f.ends.length; i++) {
          const a = f.ends[i - 1], b = f.ends[i];
          if (length(a, b) > GAP) {
            const m = middle(a, b);
            ends.push(m);
            wave.push([f.from, m]);
          }
          ends.push(b);
        }
        f.ends = ends;
      });
      more = wave.length > 0;
      if (more) waves.push(wave);
    }
    // join mirrored intermediate points across each half circle
    const chords = [];
    fans.forEach(({ ends }) => {
        const last = ends.length - 1;
        for (let i = 1; i <= last / 2; i++) {
        chords.push([ends[i], ends[last - i]]);
        }
    });
    waves.push(chords);

    let n = 0, begin;
    function animate(now) {
      begin ??= now;
      const t = Math.min(1, (now - begin) / TIME);
      ctx.clearRect(0, 0, W, H);
      ctx.beginPath();
      waves.slice(0, n + 1).forEach((wave, i) => {
        const p = i < n ? 1 : t;
        wave.forEach(([a, b]) => {
          ctx.moveTo(...a);
          ctx.lineTo(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p);
        });
      });
      ctx.stroke();
      if (t === 1) { n++; begin = undefined; }
      if (n < waves.length) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  new ResizeObserver(start).observe(area);
}