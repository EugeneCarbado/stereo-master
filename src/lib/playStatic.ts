type Options = {
  /** Called once the static hides the page. */
  onCovered: () => void;
  /** Whether the next page is showing, so the static can clear. */
  isReady: () => boolean;
};

const FADE_IN = 90;
const COVERED = 110;
const SHORTEST = 260;
/** Clear the static after this long even if the next page is slow. */
const LONGEST = 1500;
const FADE_OUT = 200;
const STRENGTH = 0.92;

const runs = new WeakMap<HTMLCanvasElement, number>();

/** Shows a short burst of TV static on a canvas that covers the page. */
export function playStatic(canvas: HTMLCanvasElement, { onCovered, isReady }: Options) {
  const context = canvas.getContext("2d");
  if (!context) return onCovered();

  // A newer burst takes over from one that is still running.
  const run = (runs.get(canvas) ?? 0) + 1;
  runs.set(canvas, run);

  const start = performance.now();
  let covered = false;
  let clearing: number | null = null;
  let lastDraw = -Infinity;

  function frame(now: number) {
    if (runs.get(canvas) !== run) return;
    const time = now - start;

    if (time - lastDraw > 45) {
      lastDraw = time;
      drawNoise(context!, canvas.width, canvas.height);
    }
    if (!covered && time > COVERED) {
      covered = true;
      onCovered();
    }
    if (clearing === null && ((time > SHORTEST && isReady()) || time > LONGEST)) {
      clearing = time;
    }

    const opacity =
      clearing === null
        ? Math.min(1, Math.max(0, time) / FADE_IN)
        : Math.max(0, 1 - (time - clearing) / FADE_OUT);
    canvas.style.opacity = String(opacity * STRENGTH);
    if (clearing === null || opacity > 0) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

function drawNoise(context: CanvasRenderingContext2D, width: number, height: number) {
  const image = context.createImageData(width, height);
  for (let i = 0; i < image.data.length; i += 4) {
    const value = Math.random() * 115;
    image.data[i] = value;
    image.data[i + 1] = image.data[i + 2] = value * 0.82;
    image.data[i + 3] = 255;
  }
  context.putImageData(image, 0, 0);
}
