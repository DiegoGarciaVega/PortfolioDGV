/**
 * pLazyQML figure: simulated jobs flow from the queue into CPU cores and a shared GPU worker.
 * The durations are invented for the drawing. Only the idea is real: time and memory grow with the qubits.
 */
import { animate, context, cssColour, readRamp } from './animate';

const SPEED = 58; // pixels per second
const GPU_SLOTS = 3;
const GPU_FROM = 18; // qubits

interface Job {
  name: string;
  qubits: number;
  seconds: number;
  gpu: boolean;
  lane: number;
  start: number;
}

export const startScheduler = (figure: HTMLElement) => {
  const canvas = figure.querySelector('canvas')!;
  const ctx = context(canvas);
  const tip = figure.querySelector<HTMLElement>('[data-tip]')!;
  const cores = figure.querySelector<HTMLInputElement>('input[type="range"]')!;
  const gpu = figure.querySelector<HTMLInputElement>('input[type="checkbox"]')!;
  const output = figure.querySelector('output')!;
  const counters = ['waiting', 'finished'].map((name) => figure.querySelector(`[data-${name}]`)!);
  const words = JSON.parse(figure.dataset.words!) as Record<'qubits' | 'core' | 'waiting', string>;

  // A fixed seed, so every visit starts from the same schedule.
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const oneOf = <T>(items: T[]) => items[Math.floor(random() * items.length)];

  let width = 0;
  let height = 0;
  let clock = 0;
  let finished = 0;
  let lanes = Number(cores.value);
  let queue: Job[] = [];
  let jobs: Job[] = [];
  let pointer: { x: number; y: number } | undefined;
  let ramp = readRamp();
  let colours = { ink: '', bg: '' };
  const cpuFree = new Array<number>(16).fill(0);
  const gpuFree = new Array<number>(GPU_SLOTS).fill(0);

  const recolour = () => {
    ramp = readRamp();
    colours = { ink: cssColour('--ink'), bg: cssColour('--surface') };
  };
  recolour();

  const onGpu = ({ qubits }: Job) => gpu.checked && qubits >= GPU_FROM;

  const newJob = (): Job => {
    const qubits = 4 + Math.floor(random() ** 1.35 * 17);
    const seconds = 0.5 * 1.21 ** (qubits - 4) * (0.8 + random() * 0.5);
    return { name: `${oneOf(['QSVM', 'QNN'])} ${oneOf(['RX', 'RY', 'RZ', 'Amplitude'])}`, qubits, seconds, gpu: false, lane: 0, start: 0 };
  };

  const advance = (seconds: number) => {
    clock += seconds;
    // Always some work for the cores, and never a long line for the GPU.
    while (queue.filter((job) => !onGpu(job)).length < 10) {
      const job = newJob();
      if (!onGpu(job) || queue.filter(onGpu).length < 5) queue.push(job);
    }
    // Fewer cores, longer queue.
    if (queue.length < 60 && Math.random() < (16 - Number(cores.value)) * seconds * 0.35) queue.push(newJob());
    queue = queue.filter((job) => {
      job.gpu = onGpu(job);
      const free = job.gpu ? gpuFree : cpuFree;
      const lane = free.findIndex((time, i) => time <= clock && (job.gpu || i < Number(cores.value)));
      if (lane < 0) return true;
      if (job.gpu) job.seconds *= 0.55;
      jobs.push({ ...job, lane, start: clock });
      free[lane] = clock + job.seconds + 0.04;
      return false;
    });
    jobs = jobs.filter((job) => {
      const end = job.start + job.seconds;
      if (end <= clock && end > clock - seconds) finished++;
      return end > clock - width / SPEED;
    });
  };

  const draw = (seconds: number) => {
    ctx.clearRect(0, 0, width, height);
    // A paused figure jumps straight to the new number of cores.
    lanes += (Number(cores.value) - lanes) * (seconds ? 0.14 : 1);
    const narrow = width < 640;
    const now = width * (narrow ? 0.76 : 0.86);
    const gpuHeight = gpu.checked ? Math.max(60, height * 0.18) : 0;
    const cpuHeight = height - gpuHeight - (gpuHeight && 12);
    const laneHeight = cpuHeight / lanes;
    let hovered: Job | undefined;

    ctx.textBaseline = 'middle';
    for (const job of jobs) {
      const slot = job.gpu ? gpuHeight / GPU_SLOTS : laneHeight;
      const y = job.gpu ? height - gpuHeight + job.lane * slot : job.lane * slot;
      const x = Math.max(now - (clock - job.start) * SPEED, -20);
      const right = now - (clock - Math.min(job.start + job.seconds, clock)) * SPEED;
      if (right < 0 || right - x < 1 || (job.gpu && !gpuHeight) || (!job.gpu && y >= cpuHeight - 1)) continue;
      const h = Math.min(slot, (job.gpu ? height : cpuHeight) - y) - 2;
      const inside = pointer && pointer.x >= x && pointer.x <= right && pointer.y >= y && pointer.y <= y + slot;
      if (inside) hovered = job;
      const [r, g, b] = ramp((job.qubits - 4) / 16);
      ctx.fillStyle = inside ? colours.ink : `rgb(${r} ${g} ${b})`;
      ctx.beginPath();
      ctx.roundRect(x, y + 1, Math.max(right - x - 2, 1), h, 3);
      ctx.fill();

      const label = `${job.name} ${job.qubits} ${words.qubits}`;
      ctx.font = `600 ${Math.min(h * 0.62, 14)}px "Onest Variable", sans-serif`;
      if (h < 15 || ctx.measureText(label).width > right - Math.max(x, 0) - 18) continue;
      const luminance = (r ** 2.2 * 0.2126 + g ** 2.2 * 0.7152 + b ** 2.2 * 0.0722) / 255 ** 2.2;
      ctx.fillStyle = inside ? colours.bg : luminance > 0.179 ? '#000000' : '#ffffff';
      ctx.fillText(label, Math.max(x, 0) + 9, y + 1 + h / 2);
    }

    ctx.fillStyle = colours.ink;
    ctx.fillRect(now, 0, 2, height);
    ctx.font = '600 14px "Onest Variable", sans-serif';
    ctx.fillText(words.waiting, now + 14, 10);
    if (gpuHeight) ctx.fillText('GPU', now + 14, height - gpuHeight + 10);
    const perRow = Math.max(3, Math.floor((width - now - 14) / 16));
    queue.slice(0, Math.floor((cpuHeight - 24) / 16) * perRow).forEach((job, i) => {
      const [r, g, b] = ramp((job.qubits - 4) / 16);
      ctx.fillStyle = `rgb(${r} ${g} ${b})`;
      ctx.beginPath();
      ctx.roundRect(now + 14 + (i % perRow) * 16, 26 + Math.floor(i / perRow) * 16, 12, 12, 2);
      ctx.fill();
    });

    tip.hidden = !hovered;
    if (hovered && pointer) {
      tip.textContent = `${hovered.name}, ${hovered.qubits} ${words.qubits}: ${hovered.gpu ? 'GPU' : `${words.core} ${hovered.lane + 1}`}`;
      tip.style.left = `${Math.min(pointer.x + 14, width - tip.offsetWidth - 4)}px`;
      tip.style.top = `${Math.max(pointer.y - 42, 4)}px`;
    }
    [queue.length, finished].forEach((value, i) => (counters[i].textContent = String(value)));
  };

  const redraw = animate({
    canvas,
    button: figure.querySelector('button[data-pause]')!,
    recolour,
    resize: (w, h) => {
      const first = !width;
      [width, height] = [w, h];
      if (first) for (let i = 0; i < 1200; i++) advance(1 / 30);
    },
    frame: (seconds) => {
      if (seconds) advance(seconds);
      draw(seconds);
    },
  });

  cores.addEventListener('input', () => {
    output.textContent = cores.value;
    redraw();
  });
  gpu.addEventListener('change', redraw);
  canvas.addEventListener('pointermove', ({ offsetX, offsetY }) => {
    pointer = { x: offsetX, y: offsetY };
    redraw();
  });
  canvas.addEventListener('pointerleave', () => {
    pointer = undefined;
    redraw();
  });
  document.fonts.ready.then(redraw);
};
