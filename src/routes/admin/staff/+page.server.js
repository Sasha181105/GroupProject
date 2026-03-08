import { db } from "$lib/server/db";
import { staff } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";

export async function load() {
  const rows = await db.select().from(staff);
  return { staff: rows };
}

export const actions = {
  add: async ({ request }) => {
    const f = await request.formData();
    const name = String(f.get("name") ?? "").trim();
    const title = String(f.get("title") ?? "Stylist").trim();
    if (!name) return { ok: false };

    await db.insert(staff).values({ name, title, isActive: 1 });
    return { ok: true };
  },

  toggle: async ({ request }) => {
    const f = await request.formData();
    const id = Number(f.get("id"));
    const current = Number(f.get("isActive"));
    await db.update(staff).set({ isActive: current ? 0 : 1 }).where(eq(staff.id, id));
    return { ok: true };
  }
};