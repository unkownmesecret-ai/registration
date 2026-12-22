import { db, reply, isAdmin } from "../../lib/db.js";

export async function GET(request) {
  if (!isAdmin(request)) return reply("Wrong password.", 401);
  const supabase = db();
  const id = new URL(request.url).searchParams.get("id");
  const { data: row } = await supabase.from("registrations")
    .select("screenshot").eq("id", id).single();
  if (!row) return reply("Not found.", 404);
  const { data: file, error } = await supabase.storage.from("screenshots").download(row.screenshot);
  if (error) return reply("Not found.", 404);
  return new Response(file, { headers: { "Content-Type": file.type, "Cache-Control": "no-store" } });
}
