import { useEffect, useRef } from 'react';

// The same flame simulation uses a palette matched to the page theme.
const preset = { fps: 46, intensity: 8, wind: 3, decay: 1, turbulence: 8, fuelRows: 8 };
const glyphs = ' .:-=+*#%@';
const palettes = {
  dark: ['', '#13339b', '#1543d7', '#0057ff', '#007eff', '#00aaff', '#00cdff', '#12e1ff', '#48ecff', '#94fcff'],
  light: ['', '#ff8500', '#ff7600', '#ff6500', '#ff5100', '#ff3b0a', '#ff2912', '#ff2018', '#f91b18', '#f5151b'],
};

// Interpolate between random samples so neighboring cells rise in plumes.
const samples = Float32Array.from({ length: 4096 }, () => Math.random() * 2 - 1);
function noise(x: number, y: number) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const k = i + j * 131;
  const dx = x - i;
  const dy = y - j;
  const a = samples[k & 4095] * (1 - dx) + samples[(k + 1) & 4095] * dx;
  const b = samples[(k + 131) & 4095] * (1 - dx) + samples[(k + 132) & 4095] * dx;
  return a + (b - a) * dy;
}

export default function AsciiFire({ theme }: { theme: 'light' | 'dark' }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const surface = canvas.current!;
    const ctx = surface.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const atlas = document.createElement('canvas');
    const ink = atlas.getContext('2d')!;
    const { fps, intensity, wind, decay, turbulence, fuelRows } = preset;
    const palette = palettes[theme];
    let cellWidth = 0;
    let cellHeight = 0;
    let frame = 0;
    let last = 0;
    let next = 0;

    const draw = () => {
      if (!cellWidth) return;
      const { width, height } = surface;
      const cols = Math.ceil(width / cellWidth);
      const rows = Math.ceil(height / cellHeight);
      const time = elapsed.current;
      ctx.clearRect(0, 0, width, height);
      for (let row = 0; row < rows; row++) {
        const y = height - (row + 1) * cellHeight;
        const fuel = Math.max(0, 1 - row / fuelRows);
        const base = intensity * (.75 - decay * row / rows) + fuel * .6;
        const rise = row - time * 9;
        const drift = wind * time + noise(0, rise / 6) * turbulence * .4;
        for (let col = 0; col < cols; col++) {
          const x = col - drift;
          const plume = noise(x / 9, rise / 5) + .7 * noise(x / 4, rise / 1.4)
            + .42 * noise(x, rise);
          const level = Math.min(glyphs.length - 1, Math.round(base + turbulence * .25 * plume));
          if (level > 0) {
            ctx.drawImage(atlas, level * cellWidth, 0, cellWidth, cellHeight,
              col * cellWidth, y, cellWidth, cellHeight);
          }
        }
      }

      // Embers share the current flame palette.
      for (let i = 0; i < Math.max(6, cols / 10); i++) {
        const age = (time * (.12 + i % 3 * .03) + i * .618) % 1;
        // Keep the highlights away from the heading and copy.
        const edge = (i % 2 ? .83 : .01) + (i * .057 % .12);
        const x = edge * cols + age * wind + Math.sin(time * 2 + i);
        ctx.globalAlpha = Math.min(1, Math.sin(age * Math.PI) * 2) * (.82 + .18 * Math.sin(time * 5 + i));
        ctx.drawImage(atlas, (glyphs.length + i % 2) * cellWidth, 0, cellWidth, cellHeight,
          Math.round(x * cellWidth), Math.round(height * (1 - age)), cellWidth, cellHeight);
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const scale = Math.min(devicePixelRatio, 2);
      surface.width = Math.round(surface.clientWidth * scale);
      surface.height = Math.round(surface.clientHeight * scale);
      cellWidth = Math.round((surface.clientWidth < 768 ? 8 : 11) * scale);
      cellHeight = Math.round(cellWidth * 2);
      // Rasterize each symbol once at the display resolution.
      atlas.width = (glyphs.length + 2) * cellWidth;
      atlas.height = cellHeight;
      ink.font = 'bold ' + Math.floor(cellWidth * 1.6) + 'px monospace';
      ink.textAlign = 'center';
      ink.textBaseline = 'middle';
      [...glyphs, '*', "'"].forEach((glyph, i) => {
        ink.fillStyle = palette[i] || (theme === 'light' ? '#ff7200' : '#94fcff');
        if (i >= glyphs.length) {
          ink.shadowColor = theme === 'light' ? '#ff5100' : '#00aaff';
          ink.shadowBlur = 3 * scale;
        }
        ink.fillText(glyph, (i + .5) * cellWidth, cellHeight / 2);
      });
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now < next) return;
      elapsed.current += Math.min(now - last, 100) / 1000;
      last = now;
      next = Math.max(next + 1000 / fps, now);
      draw();
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !motion.matches) {
        last = next = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const size = new ResizeObserver(resize);
    size.observe(surface);
    sync();
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [theme]);

  return <canvas className="ascii-fire" ref={canvas} aria-hidden="true" />;
}
