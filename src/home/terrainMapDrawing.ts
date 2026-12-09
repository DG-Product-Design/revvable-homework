/* eslint no-param-reassign: ["error", { "props": true, "ignorePropertyModificationsFor": ["canvas"] }] -- The canvas owns its drawing buffer dimensions. */
const mapWidth = 1000;
const mapHeight = 445;
const cellSize = 8;
const reliefRadius = 136;

const paper = '#f6f3e9';
const trailInk = '#b64929';
const trailPath = 'M684 457 C696 429 726 419 717 400 S672 382 695 366 S740 353 738 336 S721 316 737 302 S777 304 790 282 S785 258 803 238 S833 235 842 221 S834 197 847 182 S880 171 878 155 S854 141 869 121';

// Marching squares. Each pair lists the cell edges crossed by one contour segment.
const crossings = [[], [3, 0], [0, 1], [3, 1], [1, 2], [3, 2, 0, 1], [0, 2], [3, 2],
  [2, 3], [0, 2], [0, 3, 1, 2], [1, 2], [1, 3], [0, 1], [3, 0], []];
const edges = [[0, 1], [1, 2], [3, 2], [0, 3]];
const corners = [[0, 0], [1, 0], [1, 1], [0, 1]];

// The large ridges occupy the right of the print, leaving open paper on the left.
function elevation(x: number, y: number) {
  const wx = x + 23 * Math.sin(y / 61 + x / 167) + 8 * Math.sin((x - y) / 36);
  const wy = y + 24 * Math.sin(x / 84 - y / 151) + 8 * Math.cos((x + y) / 38);
  const hill = (cx: number, cy: number, rx: number, ry: number) => Math.exp(-(((wx - cx) / rx) ** 2 + ((wy - cy) / ry) ** 2));
  return 12 + 43 * hill(752, 250, 258, 230) + 47 * hill(812, 75, 129, 143)
    + 24 * hill(565, 327, 128, 122) + 60 * hill(1092, 423, 168, 184)
    - 24 * hill(714, 221, 110, 92) + 26 * hill(385, -76, 139, 99) + 30 * hill(358, 532, 246, 134);
}

interface ContourBand<Points> {
  color: string;
  weight: number;
  points: Points;
  path: Path2D;
}

interface TerrainArtwork {
  bands: ContourBand<Float32Array>[];
  trail: Path2D;
}

interface ReliefPointer {
  x: number;
  y: number;
  lift: number;
}

let artwork: TerrainArtwork | undefined;
function getArtwork() {
  if (artwork) return artwork;
  // Bleed one cell past each edge so displaced lines still reach the edge of the paper.
  const cols = Math.ceil(mapWidth / cellSize) + 3;
  const rows = Math.ceil(mapHeight / cellSize) + 3;
  const height = Float32Array.from({ length: rows * cols }, (_, index) =>
    elevation(((index % cols) - 1) * cellSize, (Math.floor(index / cols) - 1) * cellSize));
  const bands: ContourBand<number[]>[] = [
    { color: '#afb29e', weight: .72, points: [], path: new Path2D() },
    { color: '#8a8d7c', weight: 1.2, points: [], path: new Path2D() },
  ];
  for (let number = 0, level = 16; level < 100; number += 1, level += 2.6) {
    const band = bands[number % 5 === 0 ? 1 : 0];
    for (let row = 0; row < rows - 1; row += 1) {
      for (let col = 0; col < cols - 1; col += 1) {
        const i = row * cols + col;
        const values = [height[i], height[i + 1], height[i + cols + 1], height[i + cols]];
        const code = Number(values[0] >= level) + 2 * Number(values[1] >= level)
          + 4 * Number(values[2] >= level) + 8 * Number(values[3] >= level);
        crossings[code].forEach((edge, end) => {
          const [a, b] = edges[edge];
          const t = (level - values[a]) / (values[b] - values[a]);
          const x = (col - 1 + corners[a][0] + (corners[b][0] - corners[a][0]) * t) * cellSize;
          const y = (row - 1 + corners[a][1] + (corners[b][1] - corners[a][1]) * t) * cellSize;
          band.points.push(x, y);
          if (end % 2 === 0) band.path.moveTo(x, y);
          else band.path.lineTo(x, y);
        });
      }
    }
  }
  artwork = {
    bands: bands.map(band => ({ ...band, points: new Float32Array(band.points) })),
    trail: new Path2D(trailPath),
  };
  return artwork;
}

function drawRelief(ctx: CanvasRenderingContext2D, points: Float32Array, pointer: ReliefPointer) {
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 2) {
    let x = points[i]; let y = points[i + 1];
    const dx = x - pointer.x; const dy = y - pointer.y;
    const distanceSquared = dx * dx + dy * dy;
    if (distanceSquared < reliefRadius ** 2) {
      const falloff = 1 - distanceSquared / reliefRadius ** 2;
      const lift = pointer.lift * falloff * falloff;
      x += lift * 3.8;
      y -= lift * 6.8;
    }
    if (i % 4 === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

export function mountTerrainMap(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  const host = canvas.parentElement;
  if (!ctx || !host) return undefined;
  const { bands, trail } = getArtwork();
  const motion = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
  const pointer = { x: 0, y: 0, lift: 0 };
  const target = { ...pointer };
  let scale = 1; let offsetX = 0; let offsetY = 0; let density = 1;
  let frame = 0;

  const draw = () => {
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(density * scale, 0, 0, density * scale, density * offsetX, density * offsetY);
    ctx.lineCap = 'round';
    bands.forEach(band => {
      ctx.strokeStyle = band.color;
      ctx.lineWidth = band.weight / Math.sqrt(scale);
      if (pointer.lift > 0) drawRelief(ctx, band.points, pointer);
      else ctx.stroke(band.path);
    });
    ctx.strokeStyle = trailInk;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5.8, 4.2]);
    ctx.stroke(trail);
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(869, 121, 6, 0, Math.PI * 2);
    ctx.fillStyle = paper;
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(869, 121, 2.1, 0, Math.PI * 2);
    ctx.fillStyle = trailInk;
    ctx.fill();
  }

  function resize() {
    const width = canvas.clientWidth; const height = canvas.clientHeight;
    if (!width || !height) return;
    // Cover the box, retaining the trailhead in narrow portrait crops.
    scale = Math.max(width / mapWidth, height / mapHeight);
    offsetX = (width - mapWidth * scale) * .87;
    offsetY = (height - mapHeight * scale) / 2;
    density = Math.min(window.devicePixelRatio || 1, 2, 4096 / Math.max(width, height));
    const pixelWidth = Math.max(1, Math.round(width * density));
    const pixelHeight = Math.max(1, Math.round(height * density));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    draw();
  }

  function animate() {
    frame = 0;
    pointer.x += (target.x - pointer.x) * .24;
    pointer.y += (target.y - pointer.y) * .24;
    pointer.lift += (target.lift - pointer.lift) * .22;
    const settled = Math.abs(target.lift - pointer.lift) < .005 && (target.lift === 0 ||
      Math.abs(target.x - pointer.x) + Math.abs(target.y - pointer.y) < .35);
    if (settled) Object.assign(pointer, target);
    draw();
    if (!settled) frame = requestAnimationFrame(animate);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(animate);
  }
  function move(event: PointerEvent) {
    if (!motion.matches || event.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    // A caller may scale the div with CSS; convert back to its local content space.
    target.x = ((event.clientX - rect.left) * canvas.clientWidth / rect.width - offsetX) / scale;
    target.y = ((event.clientY - rect.top) * canvas.clientHeight / rect.height - offsetY) / scale;
    if (!pointer.lift) { pointer.x = target.x; pointer.y = target.y; }
    target.lift = 1;
    schedule();
  }
  function leave() {
    if (!target.lift) return;
    target.lift = 0;
    schedule();
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    target.lift = 0;
    pointer.lift = 0;
    draw();
  }
  function visibilityChange() {
    if (document.hidden) reset();
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  host.addEventListener('pointermove', move, { passive: true });
  host.addEventListener('pointerleave', leave);
  host.addEventListener('pointercancel', leave);
  motion.addEventListener('change', reset);
  document.addEventListener('visibilitychange', visibilityChange);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerleave', leave);
    host.removeEventListener('pointercancel', leave);
    motion.removeEventListener('change', reset);
    document.removeEventListener('visibilitychange', visibilityChange);
  };
}
