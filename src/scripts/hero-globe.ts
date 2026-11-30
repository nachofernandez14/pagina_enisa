import createGlobe from 'cobe';

const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-globe]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && canvas.getBoundingClientRect().width > 0) {
  const MENDOZA: [number, number] = [-32.89, -68.83];
  const destinos: [number, number][] = [
    [-33.45, -70.67],
    [31.23, 121.47],
    [-23.55, -46.63],
    [51.92, 4.48],
    [40.71, -74.0],
    [-34.6, -58.38],
  ];

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = Math.round(canvas.getBoundingClientRect().width * dpr);

  const globe = createGlobe(canvas, {
    devicePixelRatio: dpr,
    width: size,
    height: size,
    phi: 1.2,
    theta: 0.18,
    dark: 1,
    diffuse: 1.4,
    mapSamples: 22000,
    mapBrightness: 6,
    baseColor: [0.16, 0.18, 0.2],
    markerColor: [1, 0.22, 0.25],
    glowColor: [0.12, 0.04, 0.05],
    arcColor: [1, 0.25, 0.28],
    arcWidth: 0.9,
    arcHeight: 0.3,
    markers: [{ location: MENDOZA, size: 0.085 }, ...destinos.map((location) => ({ location, size: 0.04 }))],
    arcs: destinos.map((to) => ({ from: MENDOZA, to })),
    opacity: 0.95,
    context: { antialias: true, alpha: true },
  });

  let phi = 1.2;
  let visible = false;
  let frame = 0;

  const tick = () => {
    if (visible) {
      phi += 0.0025;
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
    globe.update({ phi: 1.2 });
  }

  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(frame);
    globe.destroy();
  });
}
