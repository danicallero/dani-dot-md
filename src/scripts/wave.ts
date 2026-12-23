/** Bars that dance on their own, jump where the pointer goes and take the mood of the playlist you point at, drawn like the icons: a fat line and its grey out of register. */
export function setupWave() {
  const canvas = document.querySelector<HTMLCanvasElement>('.wave');
  const pen = canvas?.getContext('2d');
  if (!canvas || !pen) return;

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const BAR = 5;
  const STEP = 12;
  let width = 0;
  let height = 0;
  let pointer = -1e3;
  let pull = 0;
  let frame = 0;
  let last = 0;
  let beatTime = 0;
  const mood = { speed: 1, energy: 1 };
  let wanted = { speed: 1, energy: 1 };

  const draw = (time: number) => {
    // A clock of its own, so that changing the speed doesn't make the bars jump.
    mood.speed += (wanted.speed - mood.speed) * 0.06;
    mood.energy += (wanted.energy - mood.energy) * 0.06;
    beatTime += (Math.min(time - last, 50) / 1000) * mood.speed;
    last = time;
    const t = beatTime;
    const { color, stroke } = getComputedStyle(canvas);
    const bars = Math.floor((width - BAR) / STEP);
    const left = (width - bars * STEP) / 2;
    pull += ((pointer > -1e3 ? 1 : 0) - pull) * 0.08;
    pen.clearRect(0, 0, width, height);
    pen.lineWidth = BAR;
    pen.lineCap = 'round';
    const heights = Array.from({ length: bars + 1 }, (_, i) => {
      // A beat over slower waves. The numbers don't line up, so it never repeats in front of you.
      const beat = Math.pow(Math.abs(Math.sin(t * 2.1 + Math.sin(i * 1.7) * 1.3)), 2);
      const slow = 0.5 + 0.5 * Math.sin(i * 0.42 - t * 1.3) * Math.sin(i * 0.13 + t * 0.7);
      const near = Math.exp(-(((left + i * STEP - pointer) / 70) ** 2)) * pull;
      return Math.min(1, 0.08 + (0.3 * slow + 0.35 * beat * slow) * mood.energy + 0.55 * near * (0.6 + 0.4 * beat));
    });
    for (const [style, off] of [[stroke, 3], [color, 0]] as const) {
      pen.strokeStyle = style;
      pen.beginPath();
      heights.forEach((h, i) => {
        const x = left + i * STEP + off;
        const half = (h * (height - BAR - 6)) / 2;
        pen.moveTo(x, height / 2 - half + off);
        pen.lineTo(x, height / 2 + half + off);
      });
      pen.stroke();
    }
  };

  const loop = (time: number) => {
    draw(time);
    frame = requestAnimationFrame(loop);
  };

  const size = () => {
    const ratio = Math.min(devicePixelRatio, 2);
    ({ clientWidth: width, clientHeight: height } = canvas);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    pen.scale(ratio, ratio);
    draw(performance.now());
  };
  new ResizeObserver(size).observe(canvas);

  // Nobody pays for it while it's off the screen.
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting && !calm.matches) frame = requestAnimationFrame(loop);
  }).observe(canvas);

  canvas.addEventListener('pointermove', (e) => (pointer = e.offsetX));
  canvas.addEventListener('pointerleave', () => (pointer = -1e3));

  for (const playlist of document.querySelectorAll<HTMLElement>('.playlists a')) {
    const { speed, energy } = playlist.dataset;
    const join = () => (wanted = { speed: Number(speed), energy: Number(energy) });
    const leave = () => (wanted = { speed: 1, energy: 1 });
    playlist.addEventListener('pointerenter', join);
    playlist.addEventListener('focus', join);
    playlist.addEventListener('pointerleave', leave);
    playlist.addEventListener('blur', leave);
  }
}
