// Parser de los CSV que exporta Google Ads (Informes > Descargar).
// Soporta UTF-8 o UTF-16 (que exporta Google Ads a veces), separador coma o tab,
// filas de título antes del encabezado y encabezados en español o inglés.

export interface MetricRow {
  campaignId: string;
  campaignName: string;
  day: string; // YYYY-MM-DD
  impressions: number;
  clicks: number;
  cost: number;
  conversions: number;
}

const COLUMNS = {
  day: ['día', 'dia', 'day'],
  campaign: ['campaña', 'campana', 'campaign'],
  campaignId: ['id de campaña', 'id de campana', 'campaign id'],
  impressions: ['impresiones', 'impressions'],
  clicks: ['clics', 'clicks'],
  cost: ['coste', 'costo', 'cost', 'costo (ars)', 'cost (ars)'],
  conversions: ['conversiones', 'conversions'],
};

function decode(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes.slice(2));
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes.slice(2));
  return new TextDecoder('utf-8').decode(bytes).replace(/^﻿/, '');
}

function splitLine(line: string, delimiter: string): string[] {
  const out: string[] = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else quoted = !quoted;
    } else if (ch === delimiter && !quoted) {
      out.push(cur);
      cur = '';
    } else cur += ch;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

// Convierte "1.234,56", "1,234.56", "$ 12,5" o "12.5" a número.
function toNumber(raw: string | undefined): number {
  if (!raw) return 0;
  let s = raw.replace(/[^\d,.\-]/g, '');
  if (!s) return 0;
  const lastComma = s.lastIndexOf(',');
  const lastDot = s.lastIndexOf('.');
  if (lastComma > -1 && lastDot > -1) {
    s = lastComma > lastDot ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  } else if (lastComma > -1) {
    s = s.replace(',', '.');
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) {
    // "1.200" o "12.345.678": separador de miles (formato es-AR)
    s = s.replace(/\./g, '');
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}

function normalizeDay(raw: string): string | null {
  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const dmy = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
  return null;
}

export function parseGoogleAdsCsv(buffer: ArrayBuffer): { rows: MetricRow[]; errors: string[] } {
  const text = decode(buffer);
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== '');
  const errors: string[] = [];

  const headerIndex = lines.findIndex((l) => {
    const lower = l.toLowerCase();
    return COLUMNS.day.some((c) => lower.includes(c)) && COLUMNS.campaign.some((c) => lower.includes(c));
  });
  if (headerIndex === -1) {
    return { rows: [], errors: ['No encontré el encabezado. Debe tener columnas de Día y Campaña.'] };
  }

  const delimiter = lines[headerIndex].includes('\t') ? '\t' : ',';
  const headers = splitLine(lines[headerIndex], delimiter).map((h) => h.toLowerCase());
  const find = (names: string[]) => headers.findIndex((h) => names.includes(h));
  const idx = {
    day: find(COLUMNS.day),
    campaign: find(COLUMNS.campaign),
    campaignId: find(COLUMNS.campaignId),
    impressions: find(COLUMNS.impressions),
    clicks: find(COLUMNS.clicks),
    cost: find(COLUMNS.cost),
    conversions: find(COLUMNS.conversions),
  };
  if (idx.day === -1 || idx.campaign === -1) {
    return { rows: [], errors: ['Faltan las columnas Día o Campaña.'] };
  }

  const rows: MetricRow[] = [];
  for (const line of lines.slice(headerIndex + 1)) {
    const cells = splitLine(line, delimiter);
    const day = normalizeDay(cells[idx.day] ?? '');
    const campaignName = cells[idx.campaign] ?? '';
    // Descarta filas de total y filas sin fecha válida
    if (!day || !campaignName || /^total/i.test(campaignName)) continue;
    const campaignId = (idx.campaignId !== -1 ? cells[idx.campaignId] : '') || campaignName;
    rows.push({
      campaignId,
      campaignName,
      day,
      impressions: Math.round(toNumber(cells[idx.impressions])),
      clicks: Math.round(toNumber(cells[idx.clicks])),
      cost: toNumber(cells[idx.cost]),
      conversions: toNumber(cells[idx.conversions]),
    });
  }
  if (rows.length === 0) errors.push('El archivo no tiene filas con datos válidos.');
  return { rows, errors };
}
