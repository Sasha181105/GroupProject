import { fail, redirect } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { users, sessions } from "$lib/server/db/schema";
import { hashPassword } from "$lib/server/auth/password";
import { eq } from "drizzle-orm";
import crypto from "crypto";

function randomId() {
  return crypto.randomBytes(24).toString("hex");
}

export const actions = {
  default: async ({ request, cookies }) => {
    const f = await request.formData();

    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim().toLowerCase();
    const password = String(f.get("password") ?? "");
    const confirm = String(f.get("confirm") ?? "");

    if (!name || !email || password.length < 6) {
      return fail(400, { error: "Please fill all fields (password 6+ chars)." });
    }

    if (confirm && password !== confirm) {
      return fail(400, { error: "Passwords do not match." });
    }

    // проверка уникальности email (без try/catch)
    const exists = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (exists.length) {
      return fail(400, { error: "Email already exists." });
    }

    // создаём пользователя
    const inserted = await db
      .insert(users)
      .values({
        name,
        email,
        passwordHash: hashPassword(password),
        role: "user"
      })
      .returning({ id: users.id });

    const userId = inserted?.[0]?.id;
    if (!userId) {
      return fail(500, { error: "Could not create user." });
    }

    // создаём сессию (ВАЖНО: cookie name = 'session')
    const sid = randomId();
    await db.insert(sessions).values({
      id: sid,
      userId,
      createdAt: Date.now()
    });

    cookies.set("session", sid, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 60 * 60 * 24 * 7
    });

    throw redirect(303, "/");
  }
};