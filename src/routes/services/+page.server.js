import { db } from "$lib/server/db";
import { services } from "$lib/server/db/schema";
import { desc } from "drizzle-orm";
import { getCustomerLoyaltyDiscount } from "$lib/server/loyalty-store";

export async function load({ locals }) {
  const rows = await db
    .select()
    .from(services)
    .orderBy(desc(services.id));

  let loyaltyDiscount = 0;

  if (locals.user) {
    const loyalty = await getCustomerLoyaltyDiscount(locals.user.id);
    loyaltyDiscount = loyalty?.discount ?? 0;
  }

  return {
    services: rows,
    loyaltyDiscount
  };
}