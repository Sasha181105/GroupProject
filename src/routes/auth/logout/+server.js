import { redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { sessions } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

export async function GET({ cookies }) {
  const sessionId = cookies.get('session') || cookies.get('sid');

  if (sessionId) {
    await db.delete(sessions).where(eq(sessions.id, sessionId));
  }

  cookies.delete('session', { path: '/' });
  cookies.delete('sid', { path: '/' });

  throw redirect(302, '/');
}