import type { APIRoute } from 'astro';
import { supabaseService } from '../../../lib/supabase';
import { parseGoogleAdsCsv } from '../../../lib/gads-csv';

export const prerender = false;

const MAX_BYTES = 5 * 1024 * 1024;

export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();
  const file = form.get('csv');
  if (!(file instanceof File) || file.size === 0) {
    return redirect('/admin/importar?error=' + encodeURIComponent('Elegí un archivo CSV.'));
  }
  if (file.size > MAX_BYTES) {
    return redirect('/admin/importar?error=' + encodeURIComponent('El archivo supera 5 MB.'));
  }

  const { rows, errors } = parseGoogleAdsCsv(await file.arrayBuffer());
  if (rows.length === 0) {
    return redirect('/admin/importar?error=' + encodeURIComponent(errors[0] ?? 'Sin datos válidos.'));
  }

  const db = supabaseService();

  // Campañas (upsert por id)
  const campaigns = [...new Map(rows.map((r) => [r.campaignId, { id: r.campaignId, name: r.campaignName, updated_at: new Date().toISOString() }])).values()];
  const { error: campErr } = await db.from('campaigns').upsert(campaigns, { onConflict: 'id' });
  if (campErr) {
    console.error('campaigns upsert failed', campErr);
    return redirect('/admin/importar?error=' + encodeURIComponent('No se pudieron guardar las campañas.'));
  }

  // Métricas diarias (upsert por campaña + día, en lotes)
  const metrics = rows.map((r) => ({
    campaign_id: r.campaignId,
    day: r.day,
    impressions: r.impressions,
    clicks: r.clicks,
    cost: r.cost,
    conversions: r.conversions,
  }));
  for (let i = 0; i < metrics.length; i += 500) {
    const { error } = await db.from('campaign_metrics').upsert(metrics.slice(i, i + 500), { onConflict: 'campaign_id,day' });
    if (error) {
      console.error('metrics upsert failed', error);
      return redirect('/admin/importar?error=' + encodeURIComponent('Error al guardar las métricas.'));
    }
  }

  const msg = `Se importaron ${metrics.length} filas de ${campaigns.length} campañas.`;
  return redirect('/admin/importar?ok=' + encodeURIComponent(msg));
};
