// Render the same landscape twice, once in pixels and once in glyphs.
// The slider and hover only change the seam between these cached layers.
function layer(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext('2d', { willReadFrequently: true })!;
}

function renderLayers(img: HTMLImageElement, w: number, h: number) {
  const dark = document.documentElement.dataset.theme === 'dark';
  const pic = layer(w, h);
  const type = layer(w, h);
  pic.drawImage(img, 0, 0, w, h);
  const raw = pic.getImageData(0, 0, w, h);
  const { data } = raw;
  const size = Math.max(14, Math.round(w / 96));
  const space = Math.ceil(size * 0.65);
  const letters = ' ..:+/<>!i1xvOXMH#%@';
  type.textAlign = 'center';
  type.textBaseline = 'middle';
  type.font = `600 ${size}px Menlo, monospace`;
  for (let y = 0; y < h; y += size) {
    for (let x = 0; x < w; x += space) {
      let n = 0;
      let value = 0;
      for (let j = y; j < Math.min(y + size, h); j += 3) {
        for (let i = x; i < Math.min(w, x + space); i += 3) {
          value += data[(w * j + i) * 4 + 1];
          n++;
        }
      }
      const shade = 1 - value / n / 255;
      if (shade < 0.025) continue;
      const index = Math.min(letters.length - 1, Math.round(shade ** 0.8 * (letters.length - 1) * 1.15));
      type.fillStyle = dark ? '#a8c8ff' : shade > 0.7 ? '#0b2882' : '#174bed';
      type.globalAlpha = Math.min(1, 0.45 + shade * 1.12);
      type.fillText(letters[index], x + space * 0.5, y + size * 0.5);
    }
  }
  if (dark) {
    for (let i = 0; i < data.length; i += 4) {
      const a = 1 - data[i + 1] / 255;
      data[i] = 110 + 70 * a;
      data[i + 1] = 149 + 63 * a;
      data[i + 2] = 255;
      data[i + 3] = Math.min(255, a * 380);
    }
    pic.putImageData(raw, 0, 0);
  }
  return { pic: pic.canvas, type: type.canvas, space, size };
}

export function mount(root: HTMLElement) {
  const img = root.querySelector('img')!;
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const range = root.querySelector('input');
  let layers: ReturnType<typeof renderLayers>;
  let position = Number(range?.value ?? 50) / 100;
  function draw(t: number) {
    if (!ctx || !layers) return;
    position = t;
    const { pic, type, size, space } = layers;
    const { width: w, height: h } = canvas;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(type, 0, 0);
    if (t === 1) return;
    ctx.save();
    ctx.beginPath();
    const variation = Math.sin(Math.PI * t);
    for (let j = 0; j < h; j += size) {
      const jitter = Math.sin(j * 37.69) * Math.cos(j * 213.35) * 0.085;
      const split = 1 - t + (0.12 + jitter + 0.035 * Math.sin(j * 0.01)) * variation;
      const end = t === 0 ? w : Math.round((split * w) / space) * space;
      ctx.rect(0, j, Math.max(0, end), size);
    }
    ctx.clip();
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(pic, 0, 0);
    ctx.restore();
  }

  function refresh() {
    if (!img.naturalWidth) return;
    canvas.hidden = false;
    img.hidden = true;
    const w = Math.min(2100, Math.round(canvas.clientWidth * 2.5));
    if (!w) return;
    canvas.width = w;
    canvas.height = Math.round((w * canvas.clientHeight) / canvas.clientWidth);
    layers = renderLayers(img, w, canvas.height);
    draw(position);
    const controls = root.querySelector<HTMLElement>('.art-controls');
    if (controls) controls.hidden = false;
  }
  let resizeFrame = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(refresh);
  }).observe(root.querySelector('.art')!);
  img.addEventListener('load', refresh, { once: true });
  window.addEventListener('themechange', refresh);

  if (range) {
    range.addEventListener('input', () => draw(range.valueAsNumber / 100));
  } else if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    let frame = 0;
    function tween(to: number) {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const from = position;
      function step(now: number) {
        const f = Math.max(0, Math.min(1, (now - start) / 330));
        draw(from + (to - from) * (1 - (1 - f) ** 3));
        if (f < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }
    root.addEventListener('pointerenter', () => tween(0.66));
    root.addEventListener('pointerleave', () => tween(0.5));
  }
}
