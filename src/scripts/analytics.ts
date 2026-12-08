import './motion';
import './contact-menu';
import './services';
import { trackEvent, type ConversionEvent } from './track';

const conversionEvents: ConversionEvent[] = ['click_whatsapp', 'click_telefono', 'click_email', 'envio_formulario'];

document.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLElement>('[data-track]');
  const name = link?.dataset.track as ConversionEvent | undefined;
  if (!link || !name || !conversionEvents.includes(name)) return;
  trackEvent(name, {
    link_location: link.dataset.location || 'sin_ubicacion',
    page_path: window.location.pathname,
  });
});

const attributionParams = ['utm_source', 'utm_medium', 'utm_campaign', 'gclid'];
const incomingParams = new URLSearchParams(window.location.search);
attributionParams.forEach((key) => {
  const value = incomingParams.get(key);
  if (value) sessionStorage.setItem(`enisa_${key}`, value);
});

const origin = sessionStorage.getItem('enisa_gclid')
  ? 'Google Ads'
  : [sessionStorage.getItem('enisa_utm_source'), sessionStorage.getItem('enisa_utm_campaign')].filter(Boolean).join(' / ');

if (origin) {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]').forEach((link) => {
    const url = new URL(link.href);
    url.searchParams.set('text', `${url.searchParams.get('text') ?? ''} (origen: ${origin})`);
    link.href = url.toString();
  });
}
