import { db } from "$lib/server/db";
import { cartItems } from "$lib/server/db/schema";
import { desc, eq } from "drizzle-orm";

/** @type {import('./$types').LayoutServerLoad} */
export async function load({ locals }) {
  const user = locals.user;

  if (!user || user.role === "admin") {
    return {
      user,
      cartItems: []
    };
  }

  const rows = await db
    .select()
    .from(cartItems)
    .where(eq(cartItems.userId, user.id))
    .orderBy(desc(cartItems.id));

  return {
    user,
    cartItems: rows.map((item) => ({
      id: item.productId,
      slug: item.slug,
      name: item.name,
      category: item.category,
      price: item.price,
      image: item.image,
      quantity: item.quantity
    }))
  };
}
