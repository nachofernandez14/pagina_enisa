# ENISA — Sitio institucional y landings

Sitio estático orientado a consultas por WhatsApp, teléfono y formulario para ENISA Soluciones Aduaneras (Mendoza).

## Stack

- **Astro 7 sobre Vite**, conservado del proyecto original.
- Componentes `.astro` y TypeScript.
- Tailwind CSS 4 para utilidades base + estilos locales por componente.
- Prerender estático nativo de Astro: cada página genera su propio HTML en `dist/`.
- Sin GSAP, Lenis, Cobe ni librerías de animación. Las interacciones usan JavaScript propio y CSS scroll-driven animations con fallback estático.

## Desarrollo

```bash
pnpm install
pnpm dev
pnpm check
pnpm build
pnpm preview
```

El resultado de producción queda en `dist/` y puede publicarse en hosting estático.

## Configuración

Copiá `.env.example` a `.env` y completá únicamente valores reales:

- Endpoint del formulario.
- IDs de GA4 y Google Ads.
- Labels de conversiones de Ads, si se utilizan.
- Dirección, horarios y URL de Google Business Profile.

Sin IDs de analítica no se carga `gtag`. Sin endpoint, el formulario informa que la consulta **no fue enviada** y ofrece los canales alternativos; nunca muestra un éxito falso.

## Rutas

- `/`
- `/despachante-aduana-mendoza` — noindex
- `/importacion-mendoza` — noindex
- `/exportacion-mendoza` — noindex
- `/zona-franca-mendoza` — noindex
- `/politica-de-privacidad`
- `/sitemap.xml`
- `/robots.txt`

## Organización

- `src/components/`: home, landings, formulario y componentes de conversión.
- `src/layouts/Layout.astro`: metadatos, canonical, Open Graph, JSON-LD y carga condicional de medición.
- `src/scripts/`: interacciones livianas, atribución y eventos.
- `src/config/site.ts`: teléfonos, emails y mensajes de WhatsApp.
- `public/`: fotos propias, favicon y Open Graph de 1200×630.

## Contenido pendiente y entrega

- `PENDIENTES.md`: lista completa de `[COMPLETAR]`, `[CONFIRMAR]` y el acceso a clientes pendiente.
- `ENTREGA.md`: cambios por fase, commits y resultados de Lighthouse.
- `CONTENIDO.md`: referencia del contenido extraído del sitio anterior.

No activar logos de clientes sin autorización. `ClientLogos.astro` permanece oculto por defecto.
