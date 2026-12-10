import { defineMiddleware } from 'astro:middleware';
import { supabaseConfigured, supabaseForRequest } from './lib/supabase';

// Protege todo /admin y /api/admin. El login (/admin/login y su API) queda abierto.
const PUBLIC_ADMIN_PATHS = new Set(['/admin/login', '/api/admin/login']);

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const isAdmin = pathname.startsWith('/admin') || pathname.startsWith('/api/admin');
  if (!isAdmin || PUBLIC_ADMIN_PATHS.has(pathname)) return next();

  if (!supabaseConfigured) {
    return new Response('Admin no configurado: faltan variables de Supabase.', { status: 503 });
  }

  const supabase = supabaseForRequest(context.cookies, context.request);
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    if (pathname.startsWith('/api/')) return new Response('No autorizado', { status: 401 });
    return context.redirect('/admin/login');
  }
  context.locals.userEmail = data.user.email ?? '';
  return next();
});
