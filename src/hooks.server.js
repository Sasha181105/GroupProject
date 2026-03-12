import { db } from '$lib/server/db';
import { sessions, users } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

export async function handle({ event, resolve }) {
  const sessionId = event.cookies.get('session') || event.cookies.get('sid');

  event.locals.user = null;

  if (sessionId) {
    const rows = await db
      .select({ user: users })
      .from(sessions)
      .innerJoin(users, eq(users.id, sessions.userId))
      .where(eq(sessions.id, sessionId))
      .limit(1);

    if (rows[0]) {
      event.locals.user = rows[0].user;
    }
  }

  return resolve(event);
}