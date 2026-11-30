# Entrega — Refactor ENISA

## Resultado

Se conservó Astro sobre Vite y se refactorizó la home completa, con routing y HTML estático por ruta. No se migró de framework ni se agregaron librerías de animación.

### Commits por fase

1. `dabf291` — Hero orientado a conversión, foto real, CTA de WhatsApp, sello diferencial y franja de datos.
2. `c691ec2` — Nueva estructura de home, audiencias, PTM, proceso, flota, testimonio, FAQ y componente de logos oculto.
3. `a3775f8` — Cards tipo chapa de contenedor, layout asimétrico y detalle con apertura de puertas.
4. `5838b03` — Eliminación de GSAP/Lenis/Cobe, máscaras CSS, progreso, sello y mapa de ruta.
5. `2abaff0` — Formulario con UTM/gclid, validación, barra móvil y selector de contacto.
6. `f29b6a0` — Cuatro landings estáticas para campañas, sin navegación completa y con noindex.
7. `587664b` — Medición condicionada, SEO, sitemap, robots, JSON-LD, privacidad y pendientes.
8. Commit final de QA — contraste, carga unificada de scripts, documentación y verificación de interacciones.

## Lighthouse — home, mobile

Medición local sobre `pnpm preview`, build de producción, Lighthouse 13.6.0, mobile y throttling simulado.

| Métrica | Resultado |
|---|---:|
| Performance | **97** |
| Accesibilidad | **100** |
| Buenas prácticas | **100** |
| SEO | **100** |
| LCP | **2,0 s** |
| FCP | **0,9 s** |
| Speed Index | **0,9 s** |
| CLS | **0** |
| Total Blocking Time | **170 ms** |

El objetivo de LCP < 2,5 s en 4G simulado se cumple. No equivale a datos de usuarios reales (CrUX); conviene repetir la medición en el hosting definitivo.

## Peso de JavaScript

Build final completo de la home:

- **5,03 KB** sin comprimir.
- **2,27 KB gzip**.

Incluye menú, cards, sello, contacto desplegable, atribución y eventos. No hay dependencias pesadas de animación.

## Verificaciones realizadas

- `pnpm check`: 0 errores, 0 advertencias.
- `pnpm build`: 6 páginas/recursos estáticos generados correctamente.
- Respuestas HTTP 200 para home, cuatro landings, privacidad, sitemap, robots y OG image.
- Landings con `noindex, nofollow` y cuatro CTAs de WhatsApp cada una.
- Sin overflow horizontal a 390 px en home y landing de importación.
- Menú móvil y selector Contactar: abren y cierran correctamente.
- Cards: tap expande detalle, actualiza `aria-expanded` y muestra enlace.
- UTM y gclid: capturados y conservados en campos ocultos.
- Sin endpoint: el formulario informa expresamente que no se envió.
- Con respuesta 2xx simulada localmente: estado de éxito y sello DESPACHADO visibles.
- `prefers-reduced-motion`: contenido y sello visibles sin depender de movimiento.
- Emails: todos apuntan a direcciones `@enisa.com.ar`.
- Sin barco, grúa ilustrada, tranvía ni enlace de Acceso clientes en la interfaz.

## Pendiente antes de publicar

Ver `PENDIENTES.md`. Especialmente: validar servicios y beneficios, completar matrícula/datos/horarios, configurar endpoint e IDs reales, confirmar WhatsApp, conseguir fotos de mayor resolución y autorizar testimonios/logos.

[PENDIENTE: confirmar para qué sirve panel.enisa.com.ar. El enlace “Acceso clientes” no se incluyó.]
