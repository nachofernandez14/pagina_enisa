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
const seals = document.querySelectorAll<HTMLElement>('[data-seal]');

if (!reduceMotion && 'IntersectionObserver' in window && seals.length) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-stamped');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.55 });
  seals.forEach((seal) => observer.observe(seal));
}

const processSteps = document.querySelectorAll<HTMLElement>('[data-process-step]');
if (!reduceMotion && 'IntersectionObserver' in window && processSteps.length) {
  const processObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-active', entry.isIntersecting);
    });
  }, { threshold: 0.45, rootMargin: '-8% 0px -8% 0px' });
  processSteps.forEach((step) => processObserver.observe(step));
}

const route = document.querySelector<HTMLElement>('[data-route-progress]');
if (route) {
  const stops = Array.from(route.querySelectorAll<HTMLElement>('[data-route-stop]'));
  const current = route.querySelector<HTMLElement>('[data-route-current]');
  let scheduled = false;

  const updateRoute = () => {
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maximum > 0 ? Math.min(Math.max(window.scrollY / maximum, 0), 1) : 0;
    route.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.7);
    const activeIndex = Math.min(stops.length - 1, Math.floor(progress * stops.length));

    route.style.setProperty('--route-progress', progress.toFixed(4));
    route.style.setProperty('--route-offset', `${(progress * 88).toFixed(2)}%`);
    stops.forEach((stop, index) => stop.classList.toggle('is-active', index === activeIndex));
    if (current) current.textContent = String(activeIndex + 1).padStart(2, '0');
    scheduled = false;
  };

  const requestUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateRoute);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateRoute();
}
