import createGlobe from 'cobe';

const canvas = document.getElementById('globe') as HTMLCanvasElement | null;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas) {
  const MENDOZA: [number, number] = [-32.89, -68.83];
  const destinos: [number, number][] = [
    [-33.05, -71.62],
    [-23.96, -46.33],
    [51.92, 4.48],
    [31.23, 121.47],
    [40.71, -74.0],
  ];

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssSize = canvas.getBoundingClientRect().width || 520;
  const size = Math.round(cssSize * dpr);

  const globe = createGlobe(canvas, {
    devicePixelRatio: dpr,
    width: size,
    height: size,
    phi: 0,
    theta: 0.25,
    dark: 1,
    diffuse: 1.2,
    mapSamples: 24000,
    mapBrightness: 8,
    baseColor: [0.25, 0.25, 0.3],
    markerColor: [1, 0.2, 0.2],
    glowColor: [0.2, 0.05, 0.06],
    arcColor: [1, 0.35, 0.35],
    arcWidth: 1,
    arcHeight: 0.35,
    markers: [{ location: MENDOZA, size: 0.09 }],
    arcs: destinos.map((to) => ({ from: MENDOZA, to })),
    opacity: 0.95,
    context: { antialias: true, alpha: true },
  });

  let phi = 0;
  let visible = false;
  let frame = 0;

  const tick = () => {
    if (visible) {
      phi += 0.003;
      globe.update({ phi });
    }
    frame = requestAnimationFrame(tick);
  };

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(canvas);

  if (!reduceMotion) {
    tick();
  } else {
    globe.update({ phi: 0.5 });
  }

  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(frame);
    globe.destroy();
  });
}
