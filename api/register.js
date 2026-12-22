import { db, reply } from "../lib/db.js";

export async function POST(request) {
  const form = await request.formData();
  const name = String(form.get("name") || "").trim();
  // accept Arabic digits too
  const phone = String(form.get("phone") || "").trim()
    .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660);
  const file = form.get("screenshot");
  if (!name || name.length > 100) return reply("Please enter your name.", 400);
  if (!/^01\d{9}$/.test(phone)) return reply("Phone must be 11 digits starting with 01.", 400);
  if (!file || typeof file === "string" || file.size > 4e6 ||
      !["image/jpeg", "image/png", "image/webp"].includes(file.type))
    return reply("Screenshot must be a JPG, PNG or WEBP under 4 MB.", 400);

  const supabase = db();
  const bucket = supabase.storage.from("screenshots");
  const key = crypto.randomUUID();
  const upload = await bucket.upload(key, file, { contentType: file.type });
  if (upload.error) {
    console.error(upload.error);
    return reply("Could not save. Please try again.", 500);
  }
  const { error } = await supabase.from("registrations").insert({ name, phone, screenshot: key });
  if (error) {
    console.error(error);
    await bucket.remove([key]);
    return reply("Could not save. Please try again.", 500);
  }
  return reply("Received! We will check your payment and contact you.");
}
