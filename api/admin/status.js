import { db, reply, isAdmin } from "../../lib/db.js";

export async function POST(request) {
  if (!isAdmin(request)) return reply("Wrong password.", 401);
  const { id, status } = await request.json();
  if (!["approved", "rejected"].includes(status)) return reply("Bad status.", 400);
  const { error } = await db().from("registrations").update({ status }).eq("id", id);
  return error ? reply(error.message, 500) : reply("OK");
}
