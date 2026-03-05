import { db } from "$lib/server/db";
import { appointments } from "$lib/server/db/schema";

export const actions = {
  create: async ({ request }) => {
    const form = await request.formData();

    await db.insert(appointments).values({
      serviceId: Number(form.get("serviceId")),
      staffName: String(form.get("staffName")),
      customerName: String(form.get("customerName")),
      customerEmail: String(form.get("customerEmail")),
      date: String(form.get("date")),
      time: String(form.get("time")),
      status: "pending"
    });

    return { ok: true };
  }
};