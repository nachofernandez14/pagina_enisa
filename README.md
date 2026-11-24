# Enisa - Rediseño de la landing

Proyecto para rediseñar la web institucional de **Enisa Soluciones Aduaneras** (Mendoza, Argentina) y dejarla a la altura de una empresa con 30 años de trayectoria.

- Web actual: https://enisa.com.ar/
- Panel de clientes (existente, fuera de alcance por ahora): https://panel.enisa.com.ar/

## 1. Objetivo

Que un cliente potencial (importador o exportador de Mendoza y alrededores) entre a la web, en menos de 30 segundos sienta que es una empresa seria, con experiencia y presencia real en la provincia, y diga: **"Con esta empresa quiero importar/exportar"**.

Objetivos concretos:

1. Comunicar **trayectoria** (30 años, oficinas en el PTM y la Zona Franca).
2. Mostrar **presencia real** (flota, oficinas, operaciones) con fotos propias.
3. Explicar los **servicios** de forma clara.
4. Generar **contacto** (formulario y WhatsApp).
5. Dar una experiencia **moderna y animada**, sin que las animaciones tapen el contenido.

## 2. Diagnóstico de la web actual

### Lo que funciona
- Fotos reales de la flota (vehículos con logo Enisa), contenedores, grúas y el tranvía de Mendoza.
- Marca reconocible: rojo fuerte, logo claro.
- Dato diferencial bien real: **+30 años** y **único despachante con oficinas dentro del PTM y la Zona Franca**.
- Testimonio de cliente (Mendohard S.A.).
- Alianza con Global Value Partners (ENAGLOBALTRADE / METINATRADE).
- WhatsApp flotante y contacto por área (importaciones, exportaciones, administración).
- Metadatos básicos de SEO y datos estructurados.

### Lo que no funciona
- **Hero con foto de stock** de un buque Hamburg Süd en un puerto europeo. No tiene nada que ver con Mendoza.
- Diseño genérico, con mucho espacio vacío entre secciones.
- Copy genérico ("Soluciones efectivas para su comercio exterior confiable") y algunos textos con errores o poco claros ("Optimización de procesos aduaneros a través de nuestra flota de vehículos").
- El dato más fuerte (+30 años, PTM, Zona Franca) está escondido o diluido.
- Flechas (→) sueltas en las tarjetas de "Proyectos Destacados" que no llevan a ningún lado.
- Sección "Socio comercial" con un solo logo que ocupa mucho espacio.
- Formulario de contacto mal armado: placeholder "Ingrese su correo electrónico aquí" y botón "Enviar consulta aduanera", sin campos de nombre, empresa o mensaje.
- Botón **Login** que apunta a `enisa.com.ar/login` y da **404**. Por ahora no se incluye en la nueva landing.
- Favicon vacío y `og:image` vacía (al compartir el link no sale imagen).
- Footer con "© 2025" (estamos en 2026).
- Sitio hecho con Hostinger AI Builder, lo que limita el control de animaciones, performance y SEO.

### Panel de clientes (referencia)
- Pantalla de ingreso "Gestión de Declaraciones" (email + contraseña). Bootstrap 5.2.1, fondo rojo `#db0000`.
- No se conoce el contenido interno. Pendiente de confirmar con el equipo de Enisa.

## 3. Identidad y datos a usar

| Dato | Valor |
|---|---|
| Nombre | Enisa - Soluciones Aduaneras |
| Antigüedad | +30 años en el rubro |
| Ubicación | Oficinas en cada punto operativo de Mendoza. Único despachante dentro del Puerto Terrestre Mendoza (PTM) y la Zona Franca |
| Teléfono | +54 261 652-4481 |
| Mails | administracion@enisa.com.ar, lrivarola@enisa.com.ar, importaciones@enisa.com.ar, exportaciones@enisa.com.ar |
| Servicios | Consultoría aduanera, logística internacional, soluciones efectivas, gestión aduanera, soluciones logísticas, cumplimiento normativo, consultoría especializada |
| Alianza | Global Value Partners (ENAGLOBALTRADE / METINATRADE), consultoría integral |
| Testimonio | Mendohard S.A., 5 estrellas |
| Redes | Facebook |

**Colores de marca:** rojo Enisa (aprox. `#db0000` / `#c1000f`), blanco, gris oscuro y negro para texto.
**Tipografía actual:** Roboto (a definir si mantenemos o cambiamos).

**No inventar datos.** Cualquier número (operaciones por año, países, toneladas, clientes) tiene que venir de Enisa.

## 4. Propuesta de la nueva landing

### Estructura de secciones

1. **Header fijo** con logo y navegación (Servicios, Trayectoria, Proceso, Contacto). Sin botón de Login por ahora.
2. **Hero** con animación de entrada, titular fuerte y acceso rápido al contacto.
   - Titular propuesto: *"30 años despachando en Mendoza"* (a validar con el cliente).
   - Escena animada: globo 3D con rutas que salen de Mendoza, o grúa animada moviendo contenedores (ver sección 5).
3. **Trayectoria** con contadores animados: +30 años, oficinas en PTM y Zona Franca, servicios, etc.
4. **Servicios** en tarjetas con las fotos reales, animación escalonada al aparecer y detalle al hacer hover.
5. **Flota y presencia**: galería con los vehículos y camiones con logo, con scroll horizontal o parallax.
6. **Proceso**: línea de tiempo animada de una operación, desde la consulta hasta el despacho.
7. **Prueba social**: testimonio de Mendohard, alianza con Global Value Partners, logos de clientes (cuando los tengamos).
8. **Contacto**: formulario con nombre, empresa, tipo de operación (importación/exportación/consulta), mensaje. Botón de WhatsApp destacado y mails por área.
9. **Footer** con datos de contacto, redes y año actualizado.

### Tono y mensaje
- Serio, profesional y cercano. Nada de frases vacías.
- Mensajes clave: **experiencia**, **presencia local real**, **cumplimiento**, **acompañamiento de principio a fin**.

## 5. Animaciones previstas

Ideas priorizadas por impacto y viabilidad:

| # | Animación | Dónde | Cómo | Dificultad |
|---|---|---|---|---|
| 1 | Grúa que mueve un contenedor (scroll-driven) | Hero o sección de proceso | SVG dibujado a mano + GSAP ScrollTrigger. Opcional: modelo 3D con Three.js | Media |
| 2 | Globo 3D con rutas que salen de Mendoza | Hero o trayectoria | Three.js / React Three Fiber con arcos animados | Media-alta |
| 3 | Contadores que suben al aparecer | Trayectoria | GSAP / script de conteo con ScrollTrigger | Baja |
| 4 | Texto que aparece palabra por palabra | Titulares | GSAP SplitText o clases con delay | Baja |
| 5 | Scroll suave | Toda la página | Lenis | Baja |
| 6 | Tarjetas que entran escalonadas | Servicios, flota | GSAP ScrollTrigger (stagger) | Baja |
| 7 | Línea de tiempo que se dibuja al bajar | Proceso | SVG + GSAP | Media |
| 8 | Parallax en fotos de la flota | Flota | GSAP ScrollTrigger | Baja |
| 9 | Hover con transiciones en tarjetas y botones | Global | CSS / Motion | Baja |
| 10 | Loader corto con logo | Carga inicial | GSAP | Baja |

**Importante:** las animaciones tienen que sentirse rápidas. Sin bloqueos, respetar `prefers-reduced-motion` y que la página funcione sin JavaScript para el contenido principal.

## 6. Stack técnico

| Capa | Tecnología | Motivo |
|---|---|---|
| Framework | **Astro** | Landing estática, rápida, SEO excelente, poco JavaScript |
| Estilos | **Tailwind CSS** | Diseño consistente y rápido |
| Animaciones | **GSAP + ScrollTrigger** | Animaciones de scroll potentes y estables |
| Scroll suave | **Lenis** | Scroll premium |
| 3D (opcional) | **Three.js** (o React Three Fiber si se usa React en islas) | Globo y escena 3D |
| Formulario | Endpoint simple (Formspree, Resend o backend propio) | Envío de consultas a los mails de Enisa |
| Hosting | **Vercel** o **Netlify** | Deploy automático, dominio propio |
| Panel (fuera de este proyecto) | **Next.js** | Portal de clientes con login |

Ambos proyectos (landing en Astro y panel en Next) pueden compartir tokens de diseño: colores, tipografía y componentes base.

## 7. Plan de trabajo

### Fase 0 - Preparación (1-2 días)
- [ ] Confirmar con Enisa: textos oficiales, servicios exactos, datos de contacto, permiso para usar fotos.
- [ ] Pedir fotos propias de alta resolución (oficinas, flota, PTM, Zona Franca, equipo).
- [ ] Pedir logo en formato vectorial (SVG o AI).
- [ ] Definir dominio y dónde se va a hostear.

### Fase 1 - Diseño (3-5 días)
- [ ] Moodboard y referencias (sitios de logística y comercio exterior con buen diseño).
- [ ] Wireframe de la home (desktop y mobile).
- [ ] Diseño visual en Figma o similar: paleta, tipografía, componentes, secciones.
- [ ] Definir la escena principal (grúa o globo) y bocetar la animación.
- [ ] Validar el diseño con Enisa antes de programar.

### Fase 2 - Desarrollo base (3-4 días)
- [ ] Crear proyecto Astro + Tailwind.
- [ ] Layout base, header, footer y sistema de componentes.
- [ ] Secciones estáticas con el contenido final.
- [ ] Responsive (mobile primero).

### Fase 3 - Animaciones (3-5 días)
- [ ] Integrar GSAP, ScrollTrigger y Lenis.
- [ ] Animaciones de entrada y contadores.
- [ ] Escena principal (grúa SVG o globo 3D).
- [ ] Línea de tiempo del proceso.
- [ ] Revisar `prefers-reduced-motion` y rendimiento.

### Fase 4 - Contacto y SEO (2 días)
- [ ] Formulario funcional con envío a los mails de Enisa.
- [ ] WhatsApp flotante y link de contacto.
- [ ] Meta tags, Open Graph con imagen propia, favicon, sitemap y robots.
- [ ] Datos estructurados (Organization / LocalBusiness).
- [ ] Google Business Profile (recomendado, si no lo tienen).

### Fase 5 - Pruebas y lanzamiento (2 días)
- [ ] Pruebas en Chrome, Firefox, Safari y mobile.
- [ ] Medir performance (Lighthouse) y ajustar.
- [ ] Revisión de textos y ortografía con Enisa.
- [ ] Deploy, configuración de dominio y redirección desde la web actual.
- [ ] Monitoreo básico (Analytics o Plausible).

## 8. Preguntas abiertas para Enisa

1. ¿Los textos de la nueva web pueden ser reescritos? ¿Hay una persona de contacto para validarlos?
2. ¿Tienen fotos propias de oficinas, PTM, Zona Franca y equipo?
3. ¿Cuántas operaciones por año, países con los que operan, clientes destacados? (solo si quieren mostrarlos)
4. ¿Tienen certificaciones, premios o reconocimientos que mostrar?
5. ¿El panel de clientes se va a rediseñar o queda como está?
6. ¿Quién recibe las consultas del formulario y con qué frecuencia?
7. ¿Hay presupuesto para hosting, dominio y herramientas (Figma, Formspree, etc.)?

## 9. Próximos pasos inmediatos

1. Validar este README con tu hermano y el jefe.
2. Enviar la lista de preguntas abiertas y pedir fotos y logo vectorial.
3. Armar el moodboard y el wireframe de la home.
4. Crear el proyecto Astro y arrancar con el boceto de la landing.
