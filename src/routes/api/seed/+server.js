import { json } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { users } from "$lib/server/db/schema";
import { hashPassword } from "$lib/server/db/auth/password";

// helper: "insert if not exists" for sqlite (простая проверка)
async function userExists(email) {
  const rows = await db.select().from(users);
  return rows.some((u) => u.email === email);
}

export async function GET() {
  const adminEmail = "admin@salon.com";
  const userEmail = "user@salon.com";

  if (!(await userExists(adminEmail))) {
    await db.insert(users).values({
      name: "Admin",
      email: adminEmail,
      passwordHash: hashPassword("admin123"),
      role: "admin"
    });
  }

  if (!(await userExists(userEmail))) {
    await db.insert(users).values({
      name: "User",
      email: userEmail,
      passwordHash: hashPassword("user1234"),
      role: "user"
    });
  }

  return json({ ok: true, created: ["admin@salon.com", "user@salon.com"] });
}