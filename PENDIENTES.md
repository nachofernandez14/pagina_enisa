# Datos y validaciones pendientes — ENISA

No publicar como definitivos los textos marcados en el sitio hasta completar esta validación.

## [CONFIRMAR] Servicios y alcance

- Despacho de importación: alcance y descripción breve.
- Despacho de exportación: alcance y descripción breve.
- Operaciones en Zona Franca: tipos de operación, mercaderías y requisitos.
- Gestión en el PTM: alcance del servicio.
- Asesoramiento previo a la operación: alcance y requisitos de admisión.
- Coordinación logística con flota propia: recorridos, transportes y cobertura.
- Proceso de trabajo en cuatro pasos: validar que represente la operatoria real.

## [COMPLETAR] Contenido comercial

- Tres beneficios concretos y comprobables de tener oficinas dentro del PTM.
- Matrícula / habilitación del despachante.
- Tiempo de respuesta de WhatsApp, teléfono y formulario.
- Horarios de atención.
- Dirección postal completa para mostrar y para JSON-LD.
- Documentación general para importación, exportación y Zona Franca.
- Información real sobre plazos de despacho, sin prometer rangos no validados.
- Rutas, puertos y destinos reales para el mapa de conexiones.
- Nombre, apellido y cargo de la autora o el autor del testimonio de Mendohard S.A.
- Confirmar autorización para publicar el testimonio de Mendohard S.A.
- Fotos propias de mayor resolución del PTM, oficinas, Zona Franca, equipo y flota; reemplazar recortes provisionales cuando estén disponibles.
- Número de WhatsApp: el sitio conserva +54 261 652-4481 porque ya estaba en el proyecto, pero debe confirmarse que recibe WhatsApp.

## Logos de clientes

El componente `src/components/ClientLogos.astro` está oculto por defecto. Activarlo únicamente con archivos y autorizaciones. No se muestran logos de clientes ni de Global Value Partners.

## [COMPLETAR] Configuración técnica

Copiar `.env.example` a `.env` y configurar:

- `PUBLIC_FORM_ENDPOINT`: endpoint real del formulario; sin este valor el sitio informa que la consulta no fue enviada.
- Proveedor, ubicación de servidores y encargados de tratamiento para la política de privacidad.
- `PUBLIC_GA4_ID`: ID real de GA4.
- `PUBLIC_GOOGLE_ADS_ID`: ID real de Google Ads.
- `PUBLIC_ADS_WHATSAPP_LABEL`, `PUBLIC_ADS_PHONE_LABEL`, `PUBLIC_ADS_FORM_LABEL`: labels reales si se usan conversiones nativas de Ads.
- `PUBLIC_STREET_ADDRESS`: dirección postal para JSON-LD.
- `PUBLIC_OPENING_HOURS`: horarios en formato Schema.org.
- `PUBLIC_GOOGLE_BUSINESS_URL`: URL real de Google Business Profile para enlazarlo y usarlo como mapa.
- Plazo de conservación de datos y base/configuración de consentimiento aplicable.
- Revisión legal de la política de privacidad y datos legales del responsable.
- Importar las conversiones en GA4/Google Ads y probarlas en modo debug antes de campañas.

## SEO

- Las cuatro landings publicitarias tienen `noindex, nofollow` por compartir estructura y contenido. Revisar esta decisión si se las quiere posicionar orgánicamente.
- `sitemap.xml` incluye solo home y privacidad mientras las landings sean noindex.
- Actualizar `og-image.jpg` cuando haya una foto propia de mayor resolución.

## Acceso clientes

[PENDIENTE: confirmar para qué sirve https://panel.enisa.com.ar y si debe incluirse el enlace “Acceso clientes”. No se incluyó en la interfaz.]
