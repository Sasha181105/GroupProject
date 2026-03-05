import { redirect } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { sessions } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";

export async function GET({ cookies }) {
  const sid = cookies.get("sid");

  try {
    if (sid) {
      await db.delete(sessions).where(eq(sessions.id, sid));
    }
  } catch (e) {
    // даже если БД упадёт, cookie всё равно удалим
  }

  cookies.delete("sid", { path: "/" });
  throw redirect(303, "/");
}