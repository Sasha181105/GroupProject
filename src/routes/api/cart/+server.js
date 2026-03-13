import { json } from "@sveltejs/kit";
import { and, desc, eq } from "drizzle-orm";
import { db } from "$lib/server/db";
import { cartItems } from "$lib/server/db/schema";

function mapCartRows(rows) {
  return rows.map((item) => ({
    id: item.productId,
    slug: item.slug,
    name: item.name,
    category: item.category,
    price: item.price,
    image: item.image,
    quantity: item.quantity
  }));
}

async function getUserCart(userId) {
  const rows = await db
    .select()
    .from(cartItems)
    .where(eq(cartItems.userId, userId))
    .orderBy(desc(cartItems.id));

  return mapCartRows(rows);
}

function deny(status = 401, message = "Unauthorized") {
  return json({ error: message, items: [] }, { status });
}

export async function GET({ locals }) {
  const user = locals.user;

  if (!user) {
    return deny(401, "Login required");
  }

  if (user.role === "admin") {
    return deny(403, "Admins do not use cart");
  }

  const items = await getUserCart(user.id);
  return json({ items });
}

export async function POST({ request, locals }) {
  const user = locals.user;

  if (!user) {
    return deny(401, "Login required");
  }

  if (user.role === "admin") {
    return deny(403, "Admins do not use cart");
  }

  const body = await request.json().catch(() => null);

  if (!body?.action) {
    return json({ error: "Invalid request", items: [] }, { status: 400 });
  }

  if (body.action === "add") {
    const product = body.product;

    if (
      !product ||
      typeof product.id !== "number" ||
      !product.slug ||
      !product.name ||
      !product.category ||
      typeof product.price !== "number"
    ) {
      return json({ error: "Invalid product data", items: [] }, { status: 400 });
    }

    const existing = await db
      .select()
      .from(cartItems)
      .where(
        and(
          eq(cartItems.userId, user.id),
          eq(cartItems.productId, product.id)
        )
      )
      .limit(1);

    if (existing[0]) {
      await db
        .update(cartItems)
        .set({
          quantity: existing[0].quantity + 1
        })
        .where(eq(cartItems.id, existing[0].id));
    } else {
      await db.insert(cartItems).values({
        userId: user.id,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image ?? "",
        quantity: 1,
        createdAt: Date.now()
      });
    }

    const items = await getUserCart(user.id);
    return json({ items });
  }

  if (typeof body.id !== "number") {
    return json({ error: "Invalid item id", items: [] }, { status: 400 });
  }

  const existing = await db
    .select()
    .from(cartItems)
    .where(
      and(
        eq(cartItems.userId, user.id),
        eq(cartItems.productId, body.id)
      )
    )
    .limit(1);

  if (!existing[0]) {
    const items = await getUserCart(user.id);
    return json({ items });
  }

  const currentItem = existing[0];

  if (body.action === "increase") {
    await db
      .update(cartItems)
      .set({
        quantity: currentItem.quantity + 1
      })
      .where(eq(cartItems.id, currentItem.id));
  } else if (body.action === "decrease") {
    if (currentItem.quantity <= 1) {
      await db.delete(cartItems).where(eq(cartItems.id, currentItem.id));
    } else {
      await db
        .update(cartItems)
        .set({
          quantity: currentItem.quantity - 1
        })
        .where(eq(cartItems.id, currentItem.id));
    }
  } else if (body.action === "remove") {
    await db.delete(cartItems).where(eq(cartItems.id, currentItem.id));
  } else {
    return json({ error: "Unknown action", items: [] }, { status: 400 });
  }

  const items = await getUserCart(user.id);
  return json({ items });
}

export async function DELETE({ locals }) {
  const user = locals.user;

  if (!user) {
    return deny(401, "Login required");
  }

  if (user.role === "admin") {
    return deny(403, "Admins do not use cart");
  }

  await db.delete(cartItems).where(eq(cartItems.userId, user.id));

  return json({ items: [] });
}
