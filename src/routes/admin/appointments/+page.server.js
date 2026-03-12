import { fail } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { appointments, users, services, staff } from "$lib/server/db/schema";
import { desc, eq } from "drizzle-orm";

export async function load() {
  const rows = await db
    .select({
      id: appointments.id,
      date: appointments.date,
      time: appointments.time,
      status: appointments.status,

      userName: users.name,
      userEmail: users.email,

      serviceId: appointments.serviceId,
      serviceName: services.name,
      price: services.price,
      discount: services.discount,
      discountStart: services.discountStart,
      discountEnd: services.discountEnd,

      staffId: appointments.staffId,
      staffName: staff.name
    })
    .from(appointments)
    .leftJoin(users, eq(users.id, appointments.userId))
    .leftJoin(services, eq(services.id, appointments.serviceId))
    .leftJoin(staff, eq(staff.id, appointments.staffId))
    .orderBy(desc(appointments.id));

  return { appointments: rows };
}

export const actions = {
  approve: async ({ request }) => {
    const f = await request.formData();
    const id = Number(f.get("id"));
    if (!id) return fail(400, { error: "Missing id" });

    await db.update(appointments).set({ status: "approved" }).where(eq(appointments.id, id));
    return { ok: true };
  },

  cancel: async ({ request }) => {
    const f = await request.formData();
    const id = Number(f.get("id"));
    if (!id) return fail(400, { error: "Missing id" });

    await db.update(appointments).set({ status: "cancelled" }).where(eq(appointments.id, id));
    return { ok: true };
  },

  editTime: async ({ request }) => {
    const f = await request.formData();
    const id = Number(f.get("id"));
    const date = String(f.get("date") || "");
    const time = String(f.get("time") || "");

    if (!id || !date || !time) return fail(400, { error: "Missing fields" });

    await db.update(appointments).set({ date, time }).where(eq(appointments.id, id));
    return { ok: true };
  }
};