import { redirect, fail } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { appointments } from "$lib/server/db/schema";

export async function load({ locals }) {
  // запрет для гостя
  if (!locals.user) {
    throw redirect(302, "/auth/login");
  }

  return { user: locals.user };
}

export const actions = {
  default: async ({ request, locals }) => {
    // защита на POST тоже
    if (!locals.user) {
      throw redirect(302, "/auth/login");
    }

    const form = await request.formData();

    const serviceId = Number(form.get("serviceId"));
    const staffId = Number(form.get("staffId"));
    const date = String(form.get("date") || "");
    const time = String(form.get("time") || "");

    // минимальная валидация
    if (!serviceId || !staffId || !date || !time) {
      return fail(400, { message: "Please fill all fields." });
    }

    await db.insert(appointments).values({
      userId: locals.user.id,
      serviceId,
      staffId,
      date,
      time,
      status: "pending"
    });

    throw redirect(302, "/my");
  }
};