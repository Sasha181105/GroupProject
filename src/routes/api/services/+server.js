import { json } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { services } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  const rows = await db.select().from(services);
  return json(rows);
}

export async function POST({ request }) {
  const body = await request.json();

  const [created] = await db
    .insert(services)
    .values({
      name: body.name,
      durationMin: Number(body.durationMin),
      price: Number(body.price),
      description: body.description ?? ""
    })
    .returning();

  return json(created, { status: 201 });
}