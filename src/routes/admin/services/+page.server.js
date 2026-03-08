import { fail } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { services } from "$lib/server/db/schema";
import { desc, eq } from "drizzle-orm";

export async function load() {
  const rows = await db
    .select()
    .from(services)
    .orderBy(desc(services.id));

  return { services: rows };
}

export const actions = {
  create: async ({ request }) => {
    const f = await request.formData();

    const name = String(f.get("name") ?? "").trim();
    const durationMin = Number(f.get("durationMin"));
    const price = Number(f.get("price"));
    const image = String(f.get("image") ?? "").trim();
    const description = String(f.get("description") ?? "").trim();

    if (!name || !Number.isFinite(durationMin) || durationMin <= 0 || !Number.isFinite(price) || price < 0) {
      return fail(400, { error: "Please enter valid name, duration and price." });
    }

    await db.insert(services).values({
      name,
      durationMin,
      price,
      image: image || "",
      description: description || ""
    });

    return { ok: true };
  },

  update: async ({ request }) => {
    const f = await request.formData();

    const id = Number(f.get("id"));
    const name = String(f.get("name") ?? "").trim();
    const durationMin = Number(f.get("durationMin"));
    const price = Number(f.get("price"));
    const image = String(f.get("image") ?? "").trim();
    const description = String(f.get("description") ?? "").trim();

    if (!id) return fail(400, { error: "Missing id." });
    if (!name || !Number.isFinite(durationMin) || durationMin <= 0 || !Number.isFinite(price) || price < 0) {
      return fail(400, { error: "Please enter valid name, duration and price." });
    }

    await db
      .update(services)
      .set({
        name,
        durationMin,
        price,
        image: image || "",
        description: description || ""
      })
      .where(eq(services.id, id));

    return { ok: true };
  },

  remove: async ({ request }) => {
    const f = await request.formData();
    const id = Number(f.get("id"));
    if (!id) return fail(400, { error: "Missing id." });

    await db.delete(services).where(eq(services.id, id));
    return { ok: true };
  }
};