import { db } from '$lib/server/db';
import { users, sessions } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { redirect, fail } from '@sveltejs/kit';
import { verifyPassword, randomId } from '$lib/server/auth/password';

export const actions = {
  default: async ({ request, cookies }) => {
    const form = await request.formData();
    const email = form.get('email');
    const password = form.get('password');

    if (!email || !password) return fail(400, { error: 'Missing email or password' });

    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    const user = result[0];
    if (!user) return fail(400, { error: 'Invalid email or password' });

    const valid = verifyPassword(password, user.passwordHash);
    if (!valid) return fail(400, { error: 'Invalid email or password' });

    // ✅ create session in DB
    const sessionId = randomId();
    await db.insert(sessions).values({
      id: sessionId,
      userId: user.id,
      createdAt: Date.now()
    });

    // ✅ store only sessionId in cookie
    cookies.set('session', sessionId, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax'
    });

    throw redirect(302, user.role === 'admin' ? '/admin' : '/');
  }
};