import { fail } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { users } from "$lib/server/db/schema";
import { eq, desc } from "drizzle-orm";
import {
  getAllLoyaltyDiscounts,
  saveCustomerLoyaltyDiscount,
  removeCustomerLoyaltyDiscount
} from "$lib/server/loyalty-store";

export async function load() {
  const rows = await db
    .select()
    .from(users)
    .where(eq(users.role, "user"))
    .orderBy(desc(users.id));

  const loyalty = await getAllLoyaltyDiscounts();

  const customers = rows.map((user) => {
    const loyaltyItem = loyalty.find((x) => x.userId === user.id);

    return {
      ...user,
      loyaltyDiscount: loyaltyItem?.discount ?? 0
    };
  });

  return { customers };
}

export const actions = {
  saveLoyalty: async ({ request }) => {
    const f = await request.formData();

    const userId = Number(f.get("userId"));
    const discount = Number(f.get("discount"));

    if (!userId) {
      return fail(400, { error: "Missing user id." });
    }

    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      return fail(400, { error: "Discount must be between 0 and 100." });
    }

    await saveCustomerLoyaltyDiscount(userId, discount);

    return { ok: true };
  },

  removeLoyalty: async ({ request }) => {
    const f = await request.formData();
    const userId = Number(f.get("userId"));

    if (!userId) {
      return fail(400, { error: "Missing user id." });
    }

    await removeCustomerLoyaltyDiscount(userId);

    return { ok: true };
  }
};