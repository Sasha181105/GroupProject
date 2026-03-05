import { fail, redirect } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { users, sessions } from "$lib/server/db/schema";
import { verifyPassword, randomId } from "$lib/server/db/auth/password";
import { eq } from "drizzle-orm";

export const actions = {
  default: async ({ request, cookies }) => {
    const f = await request.formData();
    const email = String(f.get("email") ?? "").trim().toLowerCase();
    const password = String(f.get("password") ?? "");

    const u = (await db.select().from(users).where(eq(users.email, email)))[0];
    if (!u || !verifyPassword(password, u.passwordHash)) {
      return fail(400, { error: "Invalid email or password." });
    }

    const sid = randomId();
    await db.insert(sessions).values({ id: sid, userId: u.id, createdAt: Date.now() });
    cookies.set("sid", sid, { path: "/", httpOnly: true, sameSite: "lax", secure: false, maxAge: 60 * 60 * 24 * 7 });

    throw redirect(303, u.role === "admin" ? "/admin" : "/my");
  }
};