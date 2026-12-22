import { createClient } from "@supabase/supabase-js";

// Server only: the secret key must never reach the browser
export const db = () =>
  createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
    auth: { persistSession: false },
  });

export const reply = (text, status = 200) => new Response(text, { status });

export const isAdmin = (request) =>
  !!process.env.ADMIN_PASSWORD &&
  request.headers.get("authorization") === process.env.ADMIN_PASSWORD;
