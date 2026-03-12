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
    const discount = Number(f.get("discount") ?? 0);
    const discountStart = String(f.get("discountStart") ?? "").trim();
    const discountEnd = String(f.get("discountEnd") ?? "").trim();

    if (!name || !Number.isFinite(durationMin) || durationMin <= 0 || !Number.isFinite(price) || price < 0) {
      return fail(400, { error: "Please enter valid name, duration and price." });
    }

    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      return fail(400, { error: "Discount must be between 0 and 100." });
    }

    await db.insert(services).values({
      name,
      durationMin,
      price,
      image: image || "",
      description: description || "",
      discount,
      discountStart: discount > 0 ? discountStart : "",
      discountEnd: discount > 0 ? discountEnd : ""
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
    const discount = Number(f.get("discount") ?? 0);
    const discountStart = String(f.get("discountStart") ?? "").trim();
    const discountEnd = String(f.get("discountEnd") ?? "").trim();

    if (!id) return fail(400, { error: "Missing id." });

    if (!name || !Number.isFinite(durationMin) || durationMin <= 0 || !Number.isFinite(price) || price < 0) {
      return fail(400, { error: "Please enter valid name, duration and price." });
    }

    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      return fail(400, { error: "Discount must be between 0 and 100." });
    }

    await db
      .update(services)
      .set({
        name,
        durationMin,
        price,
        image: image || "",
        description: description || "",
        discount,
        discountStart: discount > 0 ? discountStart : "",
        discountEnd: discount > 0 ? discountEnd : ""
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
  },

  removeDiscount: async ({ request }) => {
    const f = await request.formData();
    const id = Number(f.get("id"));

    if (!id) return fail(400, { error: "Missing id." });

    await db
      .update(services)
      .set({
        discount: 0,
        discountStart: "",
        discountEnd: ""
      })
      .where(eq(services.id, id));

    return { ok: true };
  }
};