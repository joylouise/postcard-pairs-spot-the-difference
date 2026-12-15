// Postcard Pairs — input: pointer picking on either postcard, hover
// magnifier tracking, and the keyboard reticle.
import { SCENE_W, SCENE_H, clamp } from './config.js';

// Convert a pointer event on a panel canvas into scene coordinates.
export function scenePoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * SCENE_W;
  const y = ((event.clientY - box.top) / box.height) * SCENE_H;
  return { x: clamp(x, 0, SCENE_W), y: clamp(y, 0, SCENE_H) };
}

export function bindPanel(canvas, side, handlers) {
  canvas.addEventListener('pointermove', (event) => {
    handlers.onHover(side, scenePoint(canvas, event));
  });
  canvas.addEventListener('pointerleave', () => handlers.onHover(side, null));
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    handlers.onPick(side, scenePoint(canvas, event));
  });
}

export const RETICLE_STEP = 26;
export const RETICLE_STEP_FINE = 7;

// Move the reticle with arrows/WASD; returns true when the key was handled.
export function moveReticle(reticle, key, fine) {
  const step = fine ? RETICLE_STEP_FINE : RETICLE_STEP;
  switch (key) {
    case 'ArrowLeft': case 'a': reticle.x -= step; break;
    case 'ArrowRight': case 'd': reticle.x += step; break;
    case 'ArrowUp': case 'w': reticle.y -= step; break;
    case 'ArrowDown': case 's': reticle.y += step; break;
    default: return false;
  }
  reticle.x = clamp(reticle.x, 8, SCENE_W - 8);
  reticle.y = clamp(reticle.y, 8, SCENE_H - 8);
  return true;
}
