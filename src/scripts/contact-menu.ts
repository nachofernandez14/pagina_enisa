const menus = document.querySelectorAll<HTMLElement>('[data-contact-menu]');

function closeMenu(menu: HTMLElement) {
  const trigger = menu.querySelector<HTMLButtonElement>('[data-contact-trigger]');
  const options = menu.querySelector<HTMLElement>('.contact-menu__options');
  if (!trigger || !options) return;
  trigger.setAttribute('aria-expanded', 'false');
  options.hidden = true;
}

menus.forEach((menu) => {
  const trigger = menu.querySelector<HTMLButtonElement>('[data-contact-trigger]');
  const options = menu.querySelector<HTMLElement>('.contact-menu__options');
  if (!trigger || !options) return;

  trigger.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') !== 'true';
    menus.forEach(closeMenu);
    trigger.setAttribute('aria-expanded', String(open));
    options.hidden = !open;
  });

  options.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu(menu)));
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeMenu(menu);
    trigger.focus();
  });
});

document.addEventListener('click', (event) => {
  menus.forEach((menu) => {
    if (!menu.contains(event.target as Node)) closeMenu(menu);
  });
});
