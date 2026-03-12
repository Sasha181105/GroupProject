import { db } from "$lib/server/db";
import { services } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { fail } from "@sveltejs/kit";

export async function load() {
  const rows = await db.select().from(services);
  return { services: rows };
}

export const actions = {
  savePromotion: async ({ request }) => {
    const f = await request.formData();

    const serviceId = Number(f.get("serviceId"));
    const discount = Number(f.get("discount"));
    const startDate = String(f.get("startDate") ?? "").trim();
    const endDate = String(f.get("endDate") ?? "").trim();

    if (!serviceId) {
      return fail(400, { error: "Missing service id." });
    }

    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      return fail(400, { error: "Discount must be between 0 and 100." });
    }

    await db
      .update(services)
      .set({
        discount,
        discountStart: discount > 0 ? startDate : "",
        discountEnd: discount > 0 ? endDate : ""
      })
      .where(eq(services.id, serviceId));

    return { ok: true };
  },

  removePromotion: async ({ request }) => {
    const f = await request.formData();
    const serviceId = Number(f.get("serviceId"));

    if (!serviceId) {
      return fail(400, { error: "Missing service id." });
    }

    await db
      .update(services)
      .set({
        discount: 0,
        discountStart: "",
        discountEnd: ""
      })
      .where(eq(services.id, serviceId));

    return { ok: true };
  }
};