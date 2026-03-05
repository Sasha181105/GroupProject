import { fail, redirect } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { users, sessions } from "$lib/server/db/schema";
import { hashPassword } from "$lib/server/db/auth/password";

export const actions = {
  default: async ({ request, cookies }) => {
    const f = await request.formData();
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim().toLowerCase();
    const password = String(f.get("password") ?? "");

    if (!name || !email || password.length < 6) {
      return fail(400, { error: "Please fill all fields (password 6+ chars)." });
    }

    try {
      const [created] = await db
        .insert(users)
        .values({ name, email, passwordHash: hashPassword(password), role: "user" })
        .returning();

      const sid = randomId();
      await db.insert(sessions).values({ id: sid, userId: created.id, createdAt: Date.now() });

      cookies.set("sid", sid, { path: "/", httpOnly: true, sameSite: "lax", secure: false, maxAge: 60 * 60 * 24 * 7 });
      throw redirect(303, "/");
    } catch {
      return fail(400, { error: "Email already exists." });
    }
  }
};