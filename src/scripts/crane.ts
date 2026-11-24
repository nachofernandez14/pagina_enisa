import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PICK = 253;
const slots = [
  { id: '#slot-0', tx: 500, y: 191, box: '#c-gray' },
  { id: '#slot-1', tx: 560, y: 191, box: '#c-white' },
  { id: '#slot-2', tx: 620, y: 191, box: '#c-red' },
  { id: '#slot-3', tx: 560, y: 161, box: '#enisa-box' },
];

if (!reduceMotion) {
  gsap.from('#crane-scene', { opacity: 0, y: 40, duration: 1.2, ease: 'power3.out', delay: 0.4 });

  gsap.to('#layer-back', {
    y: -30,
    ease: 'none',
    scrollTrigger: { trigger: '#crane-scene', start: 'top bottom', end: 'bottom top', scrub: true },
  });
  gsap.to('#layer-front', {
    y: 18,
    ease: 'none',
    scrollTrigger: { trigger: '#crane-scene', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  gsap.to('#wave', { attr: { x: 40 }, duration: 1.2, ease: 'none', repeat: -1 });
  gsap.to('#ship', {
    y: -2.5,
    rotation: 0.5,
    transformOrigin: '50% 100%',
    duration: 2.4,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
  gsap.to('.blink', { opacity: 0.15, duration: 0.8, yoyo: true, repeat: -1, stagger: 0.4, ease: 'steps(1)' });
  gsap.fromTo(
    '.puff',
    { y: 0, x: 0, scale: 1, opacity: 0.55 },
    { y: -70, x: 18, scale: 3.2, opacity: 0, duration: 3.2, ease: 'power1.out', repeat: -1, stagger: 1.05 },
  );

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5, defaults: { ease: 'power2.inOut' } });

  const moveHook = (y: number, duration: number) => {
    tl.to('#hook', { y, duration }).to('#cable-l, #cable-r', { attr: { y2: 152 + y }, duration }, '<');
  };

  tl.set('[id^="slot-"]', { opacity: 0 })
    .set('#trolley', { x: 0 })
    .set('#hook', { y: 0 })
    .set('#cable-l, #cable-r', { attr: { y2: 152 } });

  slots.forEach((slot) => {
    tl.set('#box', { attr: { href: slot.box }, opacity: 1 });
    moveHook(PICK, 1.2);
    moveHook(0, 1);
    tl.to('#trolley', { x: slot.tx, duration: 1.8 });
    moveHook(slot.y, 1.2);
    tl.set(slot.id, { opacity: 1 }).set('#box', { opacity: 0 });
    moveHook(0, 0.9);
    tl.to('#trolley', { x: 0, duration: 1.4 });
  });
}
