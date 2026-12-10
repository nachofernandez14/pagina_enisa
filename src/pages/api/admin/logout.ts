import type { APIRoute } from 'astro';
import { supabaseForRequest } from '../../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request, redirect }) => {
  await supabaseForRequest(cookies, request).auth.signOut();
  return redirect('/admin/login');
};
