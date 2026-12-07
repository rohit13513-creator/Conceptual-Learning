import { THREE, dispose, V } from './kit3d';

// Runs one 3D animation scene in a canvas: draws it sharply for the screen (up to 2x pixels), loops it, pauses it when it is
// off screen, lets the learner drag to look around, and tells the page the time so the caption can follow. No sound, no files.

export interface Caption { from: number; to: number; text: string }
export interface Kit3 { scene: THREE.Group; camera: THREE.PerspectiveCamera; THREE: typeof THREE }
export interface SceneDef {
  title: string;
  duration: number; // seconds, then it starts again
  captions: Caption[];
  background: number;
  camera: { pos: [number, number, number]; look: [number, number, number] };
  /** builds the objects once and returns the function that poses everything for a time t */
  build: (k: Kit3) => (t: number) => void;
}
export interface Controller { dispose(): void; play(): void; pause(): void; seek(t: number): void; playing(): boolean }

// the horizontal view stays the same when the box is narrower (a phone), so nothing is cut off
const H_FOV = 2 * Math.atan(Math.tan((50 * Math.PI) / 360) * (16 / 9));

export function mountScene(host: HTMLElement, def: SceneDef, onTime: (t: number, playing: boolean) => void, startPaused = false): Controller {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(def.background);
  renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab;border-radius:inherit';
  host.appendChild(renderer.domElement);

  const root = new THREE.Group();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(def.background);
  scene.add(root);
  const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 200);
  const pose = def.build({ scene: root, camera, THREE });

  const look = V(...def.camera.look);
  const start = V(...def.camera.pos).sub(look);
  const radius = start.length();
  const az0 = Math.atan2(start.x, start.z);
  const el0 = Math.asin(start.y / radius);
  let dAz = 0, dEl = 0, touched = false, dragging = false, px = 0, py = 0;
  const place = (t: number) => {
    const sway = touched ? 0 : Math.sin(t * 0.35) * 0.1;
    const az = az0 + dAz + sway, el = Math.min(1.25, Math.max(-0.05, el0 + dEl));
    camera.position.set(look.x + radius * Math.cos(el) * Math.sin(az), look.y + radius * Math.sin(el), look.z + radius * Math.cos(el) * Math.cos(az));
    camera.lookAt(look);
  };
  const down = (e: PointerEvent) => { dragging = true; touched = true; px = e.clientX; py = e.clientY; renderer.domElement.setPointerCapture(e.pointerId); renderer.domElement.style.cursor = 'grabbing'; };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    dAz = Math.max(-0.9, Math.min(0.9, dAz - (e.clientX - px) * 0.006));
    dEl = Math.max(-0.3, Math.min(0.6, dEl + (e.clientY - py) * 0.004));
    px = e.clientX; py = e.clientY; draw();
  };
  const up = () => { dragging = false; renderer.domElement.style.cursor = 'grab'; };
  renderer.domElement.addEventListener('pointerdown', down);
  renderer.domElement.addEventListener('pointermove', move);
  renderer.domElement.addEventListener('pointerup', up);
  renderer.domElement.addEventListener('pointercancel', up);

  let t = startPaused ? def.duration * 0.5 : 0, isPlaying = !startPaused, visible = true, raf = 0, last = 0, lastReport = 0;
  const resize = () => {
    const w = host.clientWidth || 640, h = host.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = (2 * Math.atan(Math.tan(H_FOV / 2) / camera.aspect) * 180) / Math.PI;
    // on a wide screen the caption lies over the bottom of the picture, so the scene is lifted a little to stay clear of it
    if (w / h > 1.5) camera.setViewOffset(w, h, 0, Math.round(h * 0.1), w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    // labels: letters of 11 to 15 pixels, whatever the distance
    const letter = Math.min(15, Math.max(10.5, w / 58)), unit = (2 * Math.tan((camera.fov * Math.PI) / 360)) / h;
    root.traverse((o) => { const em = o.userData.em; if (em) o.scale.set(em.w * letter * unit, em.h * letter * unit, 1); });
    draw();
  };
  function draw() { pose(t); place(t); renderer.render(scene, camera); }
  const loop = (now: number) => {
    raf = 0;
    if (!visible || !isPlaying) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    t = (t + dt) % def.duration;
    draw();
    if (now - lastReport > 90) { lastReport = now; onTime(t, isPlaying); }
    raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf && visible && isPlaying) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  const io = new IntersectionObserver((es) => { visible = es[0]?.isIntersecting ?? true; if (visible) { draw(); kick(); } }, { threshold: 0.05 });
  io.observe(host);
  resize();
  onTime(t, isPlaying);
  kick();

  return {
    dispose() {
      cancelAnimationFrame(raf); isPlaying = false;
      ro.disconnect(); io.disconnect();
      renderer.domElement.removeEventListener('pointerdown', down);
      renderer.domElement.removeEventListener('pointermove', move);
      renderer.domElement.removeEventListener('pointerup', up);
      renderer.domElement.removeEventListener('pointercancel', up);
      dispose(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
    play() { isPlaying = true; onTime(t, true); kick(); },
    pause() { isPlaying = false; onTime(t, false); },
    seek(x: number) { t = Math.max(0, Math.min(def.duration - 0.001, x)); draw(); onTime(t, isPlaying); },
    playing: () => isPlaying,
  };
}
