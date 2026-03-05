import { db } from "$lib/server/db";
import { sessions, users } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";

export async function handle({ event, resolve }) {
  const sid = event.cookies.get("sid");
  event.locals.user = null;

  if (sid) {
    try {
      const sessionRow = (await db.select().from(sessions).where(eq(sessions.id, sid)))[0];
      if (sessionRow) {
        const userRow = (await db.select().from(users).where(eq(users.id, sessionRow.userId)))[0];
        if (userRow) {
          event.locals.user = {
            id: userRow.id,
            email: userRow.email,
            name: userRow.name,
            role: userRow.role
          };
        }
      }
    } catch (e) {
      // если таблиц ещё нет — не валим весь сайт
      event.locals.user = null;
    }
  }

  return resolve(event);
}