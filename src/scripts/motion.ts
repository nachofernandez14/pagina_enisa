const menuButton = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');

function setMenu(open: boolean) {
  if (!menuButton || !mobileNav) return;
  mobileNav.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

menuButton?.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll<HTMLElement>('main .section .eyebrow, main .section .section-title, main .section .section-intro');
if (!reduceMotion && 'IntersectionObserver' in window && revealTargets.length) {
  document.documentElement.classList.add('js-reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -5% 0px' });
  revealTargets.forEach((target) => revealObserver.observe(target));
}

const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
const siteHeader = document.getElementById('header');
let scrollScheduled = false;
const updateScroll = () => {
  const maximum = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maximum > 0 ? Math.min(window.scrollY / maximum, 1) : 0;
  progressBar?.style.setProperty('--progress', progress.toFixed(4));
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 40);
  scrollScheduled = false;
};
window.addEventListener('scroll', () => {
  if (scrollScheduled) return;
  scrollScheduled = true;
  requestAnimationFrame(updateScroll);
}, { passive: true });
updateScroll();

const processSteps = document.querySelectorAll<HTMLElement>('[data-process-step]');
if (!reduceMotion && 'IntersectionObserver' in window && processSteps.length) {
  const processObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-active', entry.isIntersecting);
    });
  }, { threshold: 0.45, rootMargin: '-8% 0px -8% 0px' });
  processSteps.forEach((step) => processObserver.observe(step));
}


