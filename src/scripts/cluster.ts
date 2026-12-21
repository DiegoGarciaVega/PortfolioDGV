/**
 * Hero background: a simulated cluster seen from above. Each block is a node with 16 cores.
 * Jobs wait in a queue, take free cores or whole nodes, run for a while and leave.
 */
import { animate, context, cssColour, readRamp } from './animate';

const CORES = 4; // per side of a node
const CORE = 13;
const GAP = 3;
const NODE = CORES * (CORE + GAP) - GAP;
const PITCH = NODE + 13;

interface Job {
  /** Nodes wide and high, or 0 for a job that takes only some cores of one node. */
  w: number;
  h: number;
  cores: number;
  seconds: number;
  near?: { col: number; row: number };
}

export const startCluster = (hero: HTMLElement) => {
  const canvas = hero.querySelector('canvas')!;
  const ctx = context(canvas);
  const counters = ['running', 'waiting', 'finished'].map((name) => hero.querySelector(`[data-${name}]`)!);
  const random = (n: number) => Math.floor(Math.random() * n);

  let cols = 0;
  let rows = 0;
  let left = 0;
  let width = 0;
  let height = 0;
  let clock = 0;
  let finished = 0;
  let sinceCount = 1;
  let queue: Job[] = [];
  let running: { cells: number[]; end: number }[] = [];
  let busy = new Uint8Array();
  let light = new Float32Array();
  let tone = new Float32Array();
  let start = new Float32Array();
  let ramp = readRamp();
  let idle = cssColour('--cell');

  const newJob = (): Job => {
    const kind = Math.random();
    if (kind < 0.72) return { w: 0, h: 0, cores: [1, 2, 4, 4, 8][random(5)], seconds: 1.5 + Math.random() * 4 };
    const [w, h] = [[1, 1], [2, 1], [1, 2], [2, 2], [3, 2]][random(5)];
    return { w, h, cores: w * h * 16, seconds: 3 + Math.random() * 5 };
  };

  const freeCores = (node: number) => {
    const free = [];
    for (let core = node * 16; core < node * 16 + 16; core++) if (!busy[core]) free.push(core);
    return free;
  };

  /** Returns the cores the job would take, or nothing when there is no room yet. */
  const findRoom = ({ w, h, cores, near }: Job) => {
    for (let attempt = 0; attempt < 14; attempt++) {
      const spread = 1 + Math.floor(attempt / 4);
      const col = near ? near.col + random(spread * 2 + 1) - spread : random(cols - Math.max(w, 1) + 1);
      const row = near ? near.row + random(spread * 2 + 1) - spread : random(rows - Math.max(h, 1) + 1);
      if (col < 0 || row < 0 || col + Math.max(w, 1) > cols || row + Math.max(h, 1) > rows) continue;
      if (!w) {
        const free = freeCores(row * cols + col);
        if (free.length >= cores) return free.slice(0, cores);
        continue;
      }
      const cells = [];
      for (let y = row; y < row + h; y++) for (let x = col; x < col + w; x++) cells.push(...freeCores(y * cols + x));
      if (cells.length === cores) return cells;
    }
  };

  const schedule = () => {
    running = running.filter(({ cells, end }) => {
      if (end > clock) return true;
      for (const cell of cells) busy[cell] = 0;
      finished++;
      return false;
    });
    queue = queue.filter((job) => {
      const cells = findRoom(job);
      if (!cells) return true;
      cells.forEach((cell, i) => {
        busy[cell] = 1;
        tone[cell] = Math.log2(job.cores) / Math.log2(96);
        start[cell] = clock + (i / cells.length) * 0.35;
      });
      running.push({ cells, end: clock + job.seconds });
      return false;
    });
    // Keeps a short queue, so the cluster stays busy but never full.
    if (queue.length < 3 && Math.random() < cols * rows * 0.0035) queue.push(newJob());
  };

  const draw = (seconds: number) => {
    ctx.clearRect(0, 0, width, height);
    for (let cell = 0; cell < busy.length; cell++) {
      const lit = busy[cell] && clock >= start[cell];
      light[cell] += ((lit ? 1 : 0) - light[cell]) * Math.min(1, seconds * (lit ? 14 : 4));
      const node = Math.floor(cell / 16);
      const core = cell % 16;
      const x = left + (node % cols) * PITCH + (core % CORES) * (CORE + GAP);
      const y = Math.floor(node / cols) * PITCH + Math.floor(core / CORES) * (CORE + GAP);
      ctx.fillStyle = idle;
      ctx.fillRect(x, y, CORE, CORE);
      if (light[cell] < 0.02) continue;
      const [r, g, b] = ramp(tone[cell]);
      ctx.fillStyle = `rgb(${r} ${g} ${b} / ${light[cell]})`;
      ctx.fillRect(x, y, CORE, CORE);
    }
  };

  const advance = (seconds: number) => {
    clock += seconds;
    schedule();
  };

  const redraw = animate({
    canvas,
    button: hero.querySelector('button[data-pause]')!,
    recolour: () => {
      ramp = readRamp();
      idle = cssColour('--cell');
    },
    resize: (w, h) => {
      const size = [Math.max(3, Math.ceil(w / PITCH)), Math.max(2, Math.ceil(h / PITCH))];
      [width, height] = [w, h];
      left = w - size[0] * PITCH + (PITCH - NODE);
      if (size[0] === cols && size[1] === rows) return;
      [cols, rows] = size;
      const cells = cols * rows * 16;
      busy = new Uint8Array(cells);
      [light, tone, start] = [new Float32Array(cells), new Float32Array(cells), new Float32Array(cells)];
      [queue, running] = [[], []];
      // Starts with a cluster that has been working for a while.
      for (let i = 0; i < 400; i++) advance(0.03);
      finished = 0;
      busy.forEach((value, cell) => (light[cell] = value));
    },
    frame: (seconds) => {
      if (seconds) advance(seconds);
      draw(seconds);
      sinceCount += seconds;
      if (sinceCount < 0.4) return;
      sinceCount = 0;
      [running.length, queue.length, finished].forEach((value, i) => (counters[i].textContent = String(value)));
    },
  });

  const submit = (event: PointerEvent, jobs: number) => {
    const box = canvas.getBoundingClientRect();
    const near = { col: Math.floor((event.clientX - box.left - left) / PITCH), row: Math.floor((event.clientY - box.top) / PITCH) };
    for (let i = 0; i < jobs; i++) queue.push({ ...newJob(), near });
    if (queue.length > 60) queue.length = 60;
    redraw();
  };
  let lastMove = 0;
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || event.timeStamp - lastMove < 90) return;
    lastMove = event.timeStamp;
    submit(event, 1);
  });
  hero.addEventListener('pointerdown', (event) => {
    if (!(event.target as Element).closest('a, button')) submit(event, 14);
  });
};
