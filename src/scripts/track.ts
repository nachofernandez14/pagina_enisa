export type ConversionEvent = 'click_whatsapp' | 'click_telefono' | 'click_email' | 'envio_formulario';

const conversionLabels: Record<ConversionEvent, string> = {
  click_whatsapp: import.meta.env.PUBLIC_ADS_WHATSAPP_LABEL || '',
  click_telefono: import.meta.env.PUBLIC_ADS_PHONE_LABEL || '',
  click_email: import.meta.env.PUBLIC_ADS_EMAIL_LABEL || '',
  envio_formulario: import.meta.env.PUBLIC_ADS_FORM_LABEL || '',
};

export function trackEvent(name: ConversionEvent, parameters: Record<string, string> = {}) {
  const target = window as Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };

  if (import.meta.env.PUBLIC_GTM_ID) {
    target.dataLayer = target.dataLayer || [];
    target.dataLayer.push({ event: name, ...parameters });
    return;
  }

  if (!target.gtag) return;

  target.gtag('event', name, parameters);
  const adsId = import.meta.env.PUBLIC_GOOGLE_ADS_ID || '';
  const label = conversionLabels[name];
  if (adsId && label) {
    target.gtag('event', 'conversion', { send_to: `${adsId}/${label}`, ...parameters });
  }
}
