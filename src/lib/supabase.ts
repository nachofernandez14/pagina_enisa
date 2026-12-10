import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import type { AstroCookies } from 'astro';

const url = import.meta.env.PUBLIC_SUPABASE_URL ?? '';
const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? '';
const serviceKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY ?? '';

export const supabaseConfigured = Boolean(url && anonKey);

function readRequestCookies(request: Request): { name: string; value: string }[] {
  const header = request.headers.get('cookie') ?? '';
  return header
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const eq = part.indexOf('=');
      const name = eq === -1 ? part : part.slice(0, eq);
      const value = eq === -1 ? '' : part.slice(eq + 1);
      return { name, value: decodeURIComponent(value) };
    });
}

// Cliente con la sesión del usuario (cookies). Respeta RLS: solo lee el admin logueado.
export function supabaseForRequest(cookies: AstroCookies, request: Request) {
  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return readRequestCookies(request);
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          cookies.set(name, value, { ...(options as Parameters<AstroCookies['set']>[2]), path: '/' });
        }
      },
    },
  });
}

// Cliente de servicio: salta RLS. SOLO usar en código de servidor (API routes), nunca en el navegador.
export function supabaseService() {
  if (!url || !serviceKey) throw new Error('Falta PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY');
  return createClient(url, serviceKey, { auth: { persistSession: false } });
}
