/* eslint no-param-reassign: ["error", { "props": true, "ignorePropertyModificationsFor": ["canvas", "out"] }] */
import {
  resolveRippleSetting,
  rippleDefaults,
  type RippleSetting,
  type RippleSettings,
} from './rippleSettings';

export interface PaperPoint {
  x: number;
  y: number;
}

interface DirectionalFold extends PaperPoint {
  nx: number;
  ny: number;
}

interface ReleasedWave extends DirectionalFold {
  born: number;
  emittedAt: number;
  energy: number;
}

interface SurfaceFold extends DirectionalFold {
  height: number;
  du: number;
  dv: number;
}

export interface PaperRipple {
  configure: (settings?: Partial<RippleSettings>) => void;
  move: (clientX: number, clientY: number, tap?: boolean) => void;
  release: () => void;
  reset: () => void;
  dispose: () => void;
}

// Both the sample buffer and the canvas are reusable drawing destinations.
// Only the tiles touched by a fold are redrawn. The surrounding paper is always the native image.
const TILE = 64;
const STEP = 8;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const waveAge = (wave: ReleasedWave, now: number, settleScale: number) =>
  Math.max(0, (now - wave.born) / ((820 + 270 * wave.energy) * settleScale));
function ellipseAspect(ellipticity: number, normalAspect: number) {
  if (ellipticity <= 25) return 1 + (normalAspect - 1) * (ellipticity / 25);
  return normalAspect + (2 - normalAspect) * ((ellipticity - 25) / 75);
}

function readTexture(image: HTMLImageElement): ImageData | null {
  const source = document.createElement('canvas');
  const scale = Math.min(1, 2048 / Math.max(image.naturalWidth, image.naturalHeight));
  source.width = Math.max(1, Math.round(image.naturalWidth * scale));
  source.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const ctx = source.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  try {
    ctx.drawImage(image, 0, 0, source.width, source.height);
    return ctx.getImageData(0, 0, source.width, source.height);
  } catch {
    return null;
  } finally {
    source.width = 1;
    source.height = 1;
  }
}

// Each fold has elliptical contours. Height and slope reach zero at its edge.
// The height projects the ink towards the viewer. The slope tips the paper toward or away from the light.
function surfaceAt(x: number, y: number, folds: readonly SurfaceFold[], out: Float32Array) {
  let height = 0;
  let slopeX = 0;
  let slopeY = 0;
  let coverage = 0;
  for (let i = 0; i < folds.length; i += 1) {
    const f = folds[i];
    const dx = x - f.x;
    const dy = y - f.y;
    const u = dx * f.nx + dy * f.ny;
    const v = dy * f.nx - dx * f.ny;
    const falloff = 1 - u * u * f.du - v * v * f.dv;
    if (falloff > 0) {
      const squared = falloff * falloff;
      const derivative = -6 * f.height * squared;
      const along = u * f.du;
      const across = v * f.dv;
      height += f.height * squared * falloff;
      slopeX += derivative * (along * f.nx - across * f.ny);
      slopeY += derivative * (along * f.ny + across * f.nx);
      coverage += squared * Math.min(1, f.height / 4);
    }
  }
  out[0] = height * 0.32 - 6 * slopeX;
  out[1] = height * 0.87 - 6 * slopeY;
  out[2] = 1 + 0.27 * slopeX + 0.32 * slopeY;
  out[3] = Math.min(1, coverage * 3);
}

function objectOffset(token: string, freeSpace: number) {
  const amount = Number.parseFloat(token);
  if (token.endsWith('%')) return (freeSpace * amount) / 100;
  if (Number.isFinite(amount)) return amount;
  if (token === 'left' || token === 'top') return 0;
  if (token === 'right' || token === 'bottom') return freeSpace;
  return freeSpace / 2;
}

export function createPaperRipple(
  image: HTMLImageElement,
  canvas: HTMLCanvasElement,
): PaperRipple | null {
  const context = canvas.getContext('2d');
  if (!context || !canvas.parentElement || typeof ResizeObserver !== 'function') return null;
  const ctx = context;
  const texture = readTexture(image);
  if (!texture) return null;
  const { data: source, width: sw, height: sh } = texture;
  const tile = ctx.createImageData(TILE, TILE);
  const output = tile.data;
  const left = new Float32Array(4);
  const right = new Float32Array(4);
  const media = canvas.parentElement;
  // A local SVG coordinate system supplies the browser's own transform back from viewport space,
  // including rotated, scaled, or skewed ancestors and scrolling offsets.
  const space = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  space.setAttribute('width', '1');
  space.setAttribute('height', '1');
  space.setAttribute('focusable', 'false');
  space.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none';
  media.appendChild(space);

  let width = 0;
  let height = 0;
  let density = 1;
  let cover = 1;
  let cropX = 0;
  let cropY = 0;
  let size = 1;
  let frame = 0;
  let lastFrame = 0;
  let lastInput = 0;
  let lastRelease = 0;
  let point: PaperPoint | null = null;
  let hovering = false;
  let lift = 0;
  let ellipticity = rippleDefaults.rippleEllipticity;
  let travelScale = 1;
  let heightScale = 1;
  let radiusScale = 1;
  let settleScale = 1;
  let sensitivityScale = 1;
  let painted = new Set<number>();
  const waves: ReleasedWave[] = [];

  function reset() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
    point = null;
    hovering = false;
    lift = 0;
    waves.length = 0;
    if (painted.size) ctx.clearRect(0, 0, canvas.width, canvas.height);
    painted.clear();
  }

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35, 2400 / Math.max(w, h));
    const [ox, oy] = getComputedStyle(image).objectPosition.split(/\s+/);
    const nextCover = Math.max(w / sw, h / sh);
    const x = objectOffset(ox, w - sw * nextCover);
    const y = objectOffset(oy || '50%', h - sh * nextCover);
    if (w === width && h === height && dpr === density && x === cropX && y === cropY) return;
    reset();
    width = w;
    height = h;
    density = dpr;
    cover = nextCover;
    cropX = x;
    cropY = y;
    canvas.width = Math.max(1, Math.round(w * density));
    canvas.height = Math.max(1, Math.round(h * density));
    size = clamp(Math.min(w * 0.26, h * 0.38) / 120, 0.62, 1.16);
  }

  function paintTile(col: number, row: number, folds: readonly SurfaceFold[]) {
    output.fill(0);
    const originX = col * TILE;
    const originY = row * TILE;
    for (let j = 0; j < TILE; j += 1) {
      const py = (originY + j + 0.5) / density;
      surfaceAt((originX + 0.5) / density, py, folds, left);
      for (let i = 0; i < TILE; i += STEP) {
        const px = (originX + i + 0.5) / density;
        surfaceAt(px + STEP / density, py, folds, right);
        if (left[3] + right[3] > 0.003) {
          for (let k = 0; k < STEP; k += 1) {
            const t = k / STEP;
            const dx = left[0] + t * (right[0] - left[0]);
            const dy = left[1] + t * (right[1] - left[1]);
            const light = left[2] + t * (right[2] - left[2]);
            const alpha = left[3] + t * (right[3] - left[3]);
            const sx = clamp((px + k / density + dx - cropX) / cover - 0.5, 0, sw - 1);
            const sy = clamp((py + dy - cropY) / cover - 0.5, 0, sh - 1);
            const ix = Math.floor(sx);
            const iy = Math.floor(sy);
            const fx = sx - ix;
            const fy = sy - iy;
            const a = (iy * sw + ix) * 4;
            const b = ix + 1 < sw ? a + 4 : a;
            const down = iy + 1 < sh ? sw * 4 : 0;
            const dest = (j * TILE + i + k) * 4;
            for (let channel = 0; channel < 3; channel += 1) {
              const top = source[a + channel] * (1 - fx) + source[b + channel] * fx;
              const bottom =
                source[a + down + channel] * (1 - fx) + source[b + down + channel] * fx;
              output[dest + channel] = (top + (bottom - top) * fy) * light;
            }
            output[dest + 3] = alpha * 255;
          }
        }
        left.set(right);
      }
    }
    ctx.putImageData(tile, originX, originY);
  }

  function draw(now: number) {
    frame = 0;
    const dt = lastFrame ? Math.min(80, now - lastFrame) : 16;
    lastFrame = now;
    const goal = hovering ? 1 : 0;
    lift += (goal - lift) * (1 - Math.exp(-dt / (hovering ? 55 : 100 * settleScale)));
    if (Math.abs(goal - lift) < 0.008) lift = goal;
    for (let i = waves.length - 1; i >= 0; i -= 1) {
      if (waveAge(waves[i], now, settleScale) >= 1) waves.splice(i, 1);
    }
    const folds: SurfaceFold[] = [];
    const tiles = new Set<number>();
    const columns = Math.ceil(canvas.width / TILE);
    const addFold = (
      x: number,
      y: number,
      normalX: number,
      normalY: number,
      amplitude: number,
      alongRadius: number,
      acrossRadius: number,
    ) => {
      const a = alongRadius * size * radiusScale;
      const b = acrossRadius * size * radiusScale;
      folds.push({
        x,
        y,
        nx: normalX,
        ny: normalY,
        height: amplitude * size * heightScale,
        du: 1 / (a * a),
        dv: 1 / (b * b),
      });
      const rx = Math.hypot(normalX * a, normalY * b) + STEP / density;
      const ry = Math.hypot(normalY * a, normalX * b) + 1;
      const minCol = Math.max(0, Math.floor(((x - rx) * density) / TILE));
      const maxCol = Math.min(columns - 1, Math.floor(((x + rx) * density) / TILE));
      const minRow = Math.max(0, Math.floor(((y - ry) * density) / TILE));
      const maxRow = Math.min(
        Math.ceil(canvas.height / TILE) - 1,
        Math.floor(((y + ry) * density) / TILE),
      );
      for (let row = minRow; row <= maxRow; row += 1) {
        for (let col = minCol; col <= maxCol; col += 1) tiles.add(row * columns + col);
      }
    };
    if (point && lift) {
      const stretch = Math.sqrt(ellipseAspect(ellipticity, 100 / 81));
      addFold(point.x, point.y, 1, 0, 17 * lift, 90 * stretch, 90 / stretch);
    }
    waves.forEach((wave) => {
      const age = waveAge(wave, now, settleScale);
      const reach = (88 + 147.2 * wave.energy) * size;
      const travel = age * (1.58 - 0.58 * age) * reach * travelScale;
      // The paper rolls forward before the crest softens. Both ends meet the flat sheet gently.
      const fade = (1 - age) ** 2 * (1 + 2 * age);
      const rise = Math.min(1, age / 0.075);
      const radius = Math.sqrt((62 + 11 * age) * (70 + 11 * wave.energy + 13 * age));
      const stretch = Math.sqrt(ellipseAspect(ellipticity, 1.18 + 0.1 * wave.energy));
      addFold(
        wave.x + wave.nx * travel,
        wave.y + wave.ny * travel,
        wave.nx,
        wave.ny,
        (5 + 11 * wave.energy) * rise * fade,
        radius / stretch,
        radius * stretch,
      );
    });
    painted.forEach((key) => {
      if (!tiles.has(key))
        ctx.clearRect((key % columns) * TILE, Math.floor(key / columns) * TILE, TILE, TILE);
    });
    tiles.forEach((key) => paintTile(key % columns, Math.floor(key / columns), folds));
    painted = tiles;
    if (lift !== goal || waves.length) frame = window.requestAnimationFrame(draw);
    else {
      lastFrame = 0;
      if (!hovering) point = null;
    }
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(draw);
  }

  function configure(settings?: Partial<RippleSettings>) {
    const value = (key: RippleSetting) => resolveRippleSetting(key, settings?.[key]);
    ellipticity = value('rippleEllipticity');
    travelScale = value('rippleTravel') / 100;
    heightScale = value('rippleLiftHeight') / 100;
    radiusScale = value('rippleSize') / 100;
    sensitivityScale = value('rippleFlickSensitivity') / 100;
    const nextSettle = value('rippleSettleTime') / rippleDefaults.rippleSettleTime;
    if (nextSettle !== settleScale) {
      const now = performance.now();
      // Keep each crest at the same place along its path as its remaining time changes.
      for (let i = 0; i < waves.length; i += 1) {
        const wave = waves[i];
        wave.born = now - (now - wave.born) * (nextSettle / settleScale);
      }
      settleScale = nextSettle;
    }
    if (!heightScale) {
      reset();
      return;
    }
    if (!travelScale || !sensitivityScale) waves.length = 0;
    if (painted.size || lift || waves.length) schedule();
  }

  function move(clientX: number, clientY: number, tap = false) {
    if (!heightScale) return;
    resize();
    const matrix = space.getScreenCTM();
    if (!width || !matrix || Math.abs(matrix.a * matrix.d - matrix.b * matrix.c) < 1e-8) return;
    const local = new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse());
    const x = clamp(local.x, 0, width);
    const y = clamp(local.y, 0, height);
    const now = performance.now();
    const dx = point ? x - point.x : 0;
    const dy = point ? y - point.y : 0;
    const distance = Math.hypot(dx, dy);
    const travelX = distance ? dx / distance : 0.79;
    const travelY = distance ? dy / distance : -0.61;
    if (travelScale && sensitivityScale && (tap || distance)) {
      const speed = distance / clamp(now - lastInput, 6, 60);
      const energy = Math.min(1, (tap ? 0.55 : speed / 1.8) * sensitivityScale);
      const newest = waves.at(-1);
      // A flick often accelerates after the first event. Transfer that energy to the forming wave.
      if (
        !tap &&
        newest &&
        now - newest.emittedAt < 110 &&
        newest.nx * travelX + newest.ny * travelY > 0.6
      ) {
        newest.energy = Math.max(newest.energy, energy);
      } else if ((tap || now - lastRelease > 185) && waves.length < 3) {
        waves.push({ x, y, nx: travelX, ny: travelY, born: now, emittedAt: now, energy });
        lastRelease = now;
      }
    }
    lastInput = now;
    point = { x, y };
    hovering = !tap;
    if (tap) lift = 0.85;
    schedule();
  }

  function release() {
    hovering = false;
    if (lift || waves.length) schedule();
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(media);
  return {
    configure,
    move,
    release,
    reset,
    dispose() {
      observer.disconnect();
      reset();
      space.remove();
      canvas.width = 1;
      canvas.height = 1;
    },
  };
}
