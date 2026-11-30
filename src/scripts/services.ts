document.querySelectorAll<HTMLButtonElement>('[data-service-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest<HTMLElement>('[data-service-card]');
    const open = card?.classList.toggle('is-open') ?? false;
    button.setAttribute('aria-expanded', String(open));
    const label = button.querySelector<HTMLElement>('[data-service-label]');
    if (label) label.textContent = open ? 'Cerrar detalle' : 'Ver detalle';
  });

  button.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    button.closest<HTMLElement>('[data-service-card]')?.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    const label = button.querySelector<HTMLElement>('[data-service-label]');
    if (label) label.textContent = 'Ver detalle';
  });
});
