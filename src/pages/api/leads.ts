import type { APIRoute } from 'astro';
import { supabaseService } from '../../lib/supabase';

export const prerender = false;

const clean = (value: FormDataEntryValue | null, max = 500) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData();

  // Honeypot: los bots completan el campo oculto. Respondemos OK sin guardar.
  if (clean(form.get('website'))) {
    return Response.json({ ok: true });
  }

  const nombre = clean(form.get('nombre'), 120);
  const telefono = clean(form.get('telefono'), 40);
  if (nombre.length < 2 || telefono.length < 6) {
    return Response.json({ ok: false, error: 'Datos incompletos' }, { status: 400 });
  }

  const row = {
    nombre,
    telefono,
    operacion: clean(form.get('operacion'), 120) || null,
    mensaje: clean(form.get('mensaje'), 2000) || null,
    pagina: clean(form.get('pagina'), 60) || null,
    utm_source: clean(form.get('utm_source'), 120) || null,
    utm_medium: clean(form.get('utm_medium'), 120) || null,
    utm_campaign: clean(form.get('utm_campaign'), 120) || null,
    utm_term: clean(form.get('utm_term'), 120) || null,
    utm_content: clean(form.get('utm_content'), 120) || null,
    gclid: clean(form.get('gclid'), 200) || null,
    // Solo true si la persona tildó la casilla de novedades. Nunca por defecto.
    marketing_consent: form.get('novedades') === 'on',
  };

  try {
    const { error } = await supabaseService().from('leads').insert(row);
    if (error) throw error;
  } catch (err) {
    console.error('leads insert failed', err);
    return Response.json({ ok: false, error: 'No se pudo guardar' }, { status: 500 });
  }

  return Response.json({ ok: true });
};
