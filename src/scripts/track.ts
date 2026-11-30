export type ConversionEvent = 'click_whatsapp' | 'click_telefono' | 'envio_formulario';

export function trackEvent(name: ConversionEvent, parameters: Record<string, string> = {}) {
  const target = window as Window & { gtag?: (...args: unknown[]) => void };
  target.gtag?.('event', name, parameters);
}
