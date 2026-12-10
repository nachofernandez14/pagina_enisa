import type { APIRoute } from 'astro';
import { supabaseForRequest } from '../../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const form = await request.formData();
  const email = String(form.get('email') ?? '').trim();
  const password = String(form.get('password') ?? '');

  const supabase = supabaseForRequest(cookies, request);
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return redirect('/admin/login?error=1');

  return redirect('/admin');
};
