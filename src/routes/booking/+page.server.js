import { redirect, fail } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { appointments } from "$lib/server/db/schema";

export const actions = {
  default: async ({ request, locals }) => {
    console.log("BOOKING ACTION HIT ✅");

    if (!locals.user) {
      console.log("NO USER IN LOCALS ❌");
      throw redirect(302, "/auth/login");
    }

    const form = await request.formData();
    console.log("FORM:", Object.fromEntries(form));

    try {
      await db.insert(appointments).values({
        userId: locals.user.id,
        serviceId: Number(form.get("serviceId")),
        staffId: Number(form.get("staffId")),
        date: String(form.get("date")),
        time: String(form.get("time")),
        status: "pending"
      });

      console.log("INSERT OK ✅");
    } catch (e) {
      console.log("INSERT ERROR ❌", e);
      return fail(500, { message: "Insert failed" });
    }

    throw redirect(302, "/my");
  }
};