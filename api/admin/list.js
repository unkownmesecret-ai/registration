import { db, reply, isAdmin } from "../../lib/db.js";

export async function GET(request) {
  if (!isAdmin(request)) return reply("Wrong password.", 401);
  const { data, error } = await db().from("registrations")
    .select("id, name, phone, status, created_at")
    .order("id", { ascending: false });
  if (error) return reply(error.message, 500);
  return Response.json(data);
}
