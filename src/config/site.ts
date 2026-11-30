export const site = {
  name: 'ENISA',
  fullName: 'ENISA Soluciones Aduaneras',
  url: 'https://enisa.com.ar',
  phoneDisplay: '+54 261 652-4481',
  phoneHref: 'tel:+542616524481',
  whatsappNumber: '5492616524481',
  email: 'administracion@enisa.com.ar',
  importEmail: 'importaciones@enisa.com.ar',
  exportEmail: 'exportaciones@enisa.com.ar',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Enisa+Soluciones+Aduaneras+Mendoza',
};

export function whatsappUrl(operation = 'una operación de comercio exterior') {
  const message = `Hola ENISA, quiero consultar por ${operation}.`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
