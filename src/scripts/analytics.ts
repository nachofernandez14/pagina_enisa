import './motion';
import './contact-menu';
import './services';
import './hero-globe';
import { trackEvent, type ConversionEvent } from './track';

const conversionEvents: ConversionEvent[] = ['click_whatsapp', 'click_telefono', 'envio_formulario'];

document.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLElement>('[data-track]');
  const name = link?.dataset.track as ConversionEvent | undefined;
  if (!link || !name || !conversionEvents.includes(name)) return;
  trackEvent(name, {
    link_location: link.dataset.location || 'sin_ubicacion',
    page_path: window.location.pathname,
  });
});
