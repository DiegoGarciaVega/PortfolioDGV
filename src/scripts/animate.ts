/** Shared loop for the canvas figures: draws only while visible, and the reader can pause it. */
interface Figure {
  canvas: HTMLCanvasElement;
  button: HTMLButtonElement;
  /** Called when the canvas changes size. */
  resize: (width: number, height: number) => void;
  /** Advances `seconds` and draws. */
  frame: (seconds: number) => void;
  /** Called when the theme changes, before the next frame. */
  recolour: () => void;
}

export const context = (canvas: HTMLCanvasElement) => canvas.getContext('2d')!;

export const cssColour = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** The sequential ramp --q0…--q4, interpolated at 0…1. */
export const readRamp = () => {
  const stops = [0, 1, 2, 3, 4].map((i) => cssColour(`--q${i}`).match(/[\da-f]{2}/gi)!.map((hex) => parseInt(hex, 16)));
  return (value: number) => {
    const x = Math.min(Math.max(value, 0), 0.9999) * 4;
    const low = Math.floor(x);
    return stops[low].map((channel, i) => Math.round(channel + (stops[low + 1][i] - channel) * (x - low)));
  };
};

export const animate = ({ canvas, button, resize, frame, recolour }: Figure) => {
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let request = 0;
  let last = 0;

  const tick = (now: number) => {
    frame(Math.min((now - last) / 1000, 0.05));
    last = now;
    request = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(request);
    button.toggleAttribute('data-playing', playing);
    button.setAttribute('aria-label', (playing ? button.dataset.pause : button.dataset.play) ?? '');
    if (playing && visible) {
      last = performance.now();
      request = requestAnimationFrame(tick);
    }
  };

  button.addEventListener('click', () => {
    playing = !playing;
    update();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  new ResizeObserver(() => {
    const { width, height } = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context(canvas).scale(ratio, ratio);
    resize(width, height);
    frame(0);
  }).observe(canvas);
  new MutationObserver(() => {
    recolour();
    frame(0);
  }).observe(document.documentElement, { attributeFilter: ['class'] });

  /** Redraws a paused figure after the reader changes it. */
  return () => {
    if (!playing) frame(0);
  };
};
