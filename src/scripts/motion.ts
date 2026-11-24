import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const menuBtn = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');
menuBtn?.addEventListener('click', () => {
  const open = mobileNav?.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
});

const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header?.classList.toggle('shadow-md', window.scrollY > 10);
}, { passive: true });

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav?.classList.add('hidden');
    menuBtn?.setAttribute('aria-expanded', 'false');
  });
});

if (!reduceMotion) {
  const lenis = new Lenis({ duration: 1.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    const id = link.getAttribute('href');
    const target = id && id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
    if (!target) return;
    link.addEventListener('click', (event) => {
      event.preventDefault();
      lenis.scrollTo(target, { offset: -110 });
    });
  });

  const hero = gsap.timeline({ defaults: { ease: 'power3.out' } });
  hero
    .from('[data-hero="eyebrow"]', { y: 20, opacity: 0, duration: 0.6 })
    .from('[data-hero="title"]', { y: 60, opacity: 0, duration: 1 }, '-=0.3')
    .from('[data-hero="text"]', { y: 30, opacity: 0, duration: 0.8 }, '-=0.6')
    .from('[data-hero="cta"]', { y: 30, opacity: 0, duration: 0.8 }, '-=0.6')
    .from('[data-hero="badge"]', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6');

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
    gsap.from(group.children, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: { trigger: group, start: 'top 80%' },
    });
  });

  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const counter = { value: 0 };
    gsap.to(counter, {
      value: target,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(counter.value));
      },
    });
  });
}
