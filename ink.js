// One line of ink that writes itself down the page as you scroll. Like the wave in the logo it is
// drawn with a broad nib: thin along the nib's angle and thick across it.

const NIB = -0.62; // the nib's angle
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

// What the line writes between sections, around a center point: x away from the phone, y down.
const { PI } = Math;
const loop = (r, from, turns, cx = 0, cy = 0) => Array.from({ length: Math.round(Math.abs(turns) * 12) + 1 }, (_, i) => {
  const a = from + Math.sign(turns) * i * (PI / 6);
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
});
const SHAPES = [
  // a line of handwriting
  Array.from({ length: 45 }, (_, i) => { const a = PI / 2 + i / 44 * PI * 8.5; return [-1.5 + i / 44 * 3.3 - 0.42 * Math.sin(a), 0.1 - 0.55 * Math.cos(a)]; }),
  // a tick, never mirrored
  [[-1.1, 0.05], [-0.35, 0.85], [0.1, 0.2], [0.75, -0.7], [1.35, -1.25]],
  // one round loop, like a magnifier
  [...loop(0.8, PI * 0.78, -1.17), [0.95, 0.72], [1.7, 0.35]],
  // a knot of two loops
  [...loop(0.42, PI * 0.78, -1.17, -0.75, 0.15), ...loop(0.66, PI * 0.8, -1.3, 0.45, -0.05), [1.75, -0.55]],
  // a turn that goes back the way it came
  [[-1.2, -0.95], ...loop(0.8, -PI / 2, 1.5, 0.2), [-0.7, 0.95]],
  // the wave of the logo
  [[-1.7, -0.7], [-1.1, 0.05], [-0.4, 0.2], [0.4, -0.2], [1.1, -0.3], [1.8, 0]],
];

export function startInk(path, chapters, end) {
  const svg = path.closest("svg");
  let half = 0; // half the nib's width
  let pts = []; // x, y, and the lowest point reached so far
  let at = 0;
  let goal = 0;
  let running = false;

  function route() {
    const rtl = document.documentElement.dir === "rtl";
    const W = document.documentElement.clientWidth;
    const wide = W >= 900;
    const story = chapters[0].parentElement.getBoundingClientRect();
    const top = story.top + scrollY;
    // u runs from the start edge of the text to the far edge of the phone's column.
    const X = (u) => (rtl ? story.right - u * story.width : story.left + u * story.width);
    const unit = wide ? Math.min(120, W * 0.085) : Math.min(46, W * 0.115);
    const knots = wide ? [[X(0.56), top - 40], [X(0.485), top + innerHeight * 0.3]] : [[X(1.02), top - 40]];
    chapters.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const y = r.bottom + scrollY;
      if (!wide) knots.push([X(1.045), y - r.height + 130], [X(1.04), y - r.height * 0.55], [X(0.72), y - r.height * 0.3], [X(0.5), y - 150]);
      if (i === chapters.length - 1) { if (wide) knots.push([X(0.62), y - 300]); return; }
      const cx = wide ? X(0.2) : X(0.5);
      const side = rtl || i === 1 ? 1 : -1;
      const drawn = SHAPES[i].map(([a, b]) => [cx + a * side * unit, y + b * unit]);
      if (!wide) { knots.push(...drawn); return; }
      const first = drawn[0];
      const last = drawn[drawn.length - 1];
      // Comes in from the gap by the phone, swinging round when the shape starts on the far side.
      const far = Math.abs(first[0] - X(0.5)) > Math.abs(last[0] - X(0.5));
      knots.push([X(0.6), y - unit * 3.2], [X(0.47), y - unit * 1.9]);
      if (far) knots.push([cx, y - unit * 1.75], [first[0] + (first[0] - cx) * 0.45, y - unit * 0.8]);
      knots.push(...drawn);
      if (!far) knots.push([last[0] + (last[0] - cx) * 0.5, last[1] + unit * 0.9], [cx, y + unit * 1.9]);
      knots.push([X(0.46), y + unit * 1.6], [X(0.64), y + unit * 2.6], [X(0.86), y + unit * 4]);
    });
    const bottom = end.getBoundingClientRect().top + scrollY;
    knots.push([X(1.045), bottom - innerHeight], [X(1.05), bottom - 300], [W / 2, bottom + 60]);

    // A smooth curve through the points, sampled evenly.
    half = wide ? Math.min(17, W * 0.0125) : 6.5;
    pts = [];
    let low = -Infinity;
    for (let i = 0; i < knots.length - 1; i++) {
      const [a, b, c, d] = [knots[i - 1] || knots[i], knots[i], knots[i + 1], knots[i + 2] || knots[i + 1]];
      const steps = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 7));
      for (let k = 0; k < steps; k++) {
        const t = k / steps;
        const f = (n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t);
        low = Math.max(low, f(1));
        pts.push([f(0), f(1), low]);
      }
    }
    svg.style.height = `${bottom + 80}px`;
    aim();
    at = REDUCED ? goal : Math.min(at, pts.length);
    draw();
    wake();
  }

  function aim() {
    if (REDUCED) { goal = pts.length; return; }
    const y = scrollY + innerHeight * 0.74;
    let a = 0;
    let b = pts.length;
    while (a < b) { const m = (a + b) >> 1; if (pts[m][2] <= y) a = m + 1; else b = m; }
    goal = a;
  }

  // Only the part near the window is put on the page.
  function draw() {
    const from = scrollY - innerHeight * 0.6;
    const to = scrollY + innerHeight * 1.6;
    const n = Math.floor(at);
    let d = "";
    for (let i = 1; i < n; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      if (y1 < from || y1 > to) continue;
      // Each piece is wound the same way, so crossings stay filled.
      const side = (x1 - x0) * Math.sin(NIB) - (y1 - y0) * Math.cos(NIB) > 0 ? 1 : -1;
      const w = half * side * Math.min(1, (n - i) / 22, i / 22);
      const X = Math.cos(NIB) * w;
      const Y = Math.sin(NIB) * w;
      d += `M${(x0 + X).toFixed(1)} ${(y0 + Y).toFixed(1)}L${(x1 + X).toFixed(1)} ${(y1 + Y).toFixed(1)}L${(x1 - X).toFixed(1)} ${(y1 - Y).toFixed(1)}L${(x0 - X).toFixed(1)} ${(y0 - Y).toFixed(1)}Z`;
    }
    path.setAttribute("d", d);
  }

  function frame() {
    const gap = goal - at;
    if (Math.abs(gap) < 0.6) { at = goal; running = false; draw(); return; }
    // A long jump is not written out stroke by stroke.
    at = Math.abs(gap) > 900 ? goal - Math.sign(gap) * 300 : at + gap * 0.075 + Math.sign(gap) * 0.5;
    draw();
    requestAnimationFrame(frame);
  }
  function wake() { if (!running && !REDUCED) { running = true; requestAnimationFrame(frame); } }

  let timer;
  const later = () => { clearTimeout(timer); timer = setTimeout(route, 120); };
  new ResizeObserver(later).observe(document.body);
  addEventListener("resize", later);
  addEventListener("scroll", () => { aim(); if (REDUCED) draw(); else wake(); }, { passive: true });
  route();
}
