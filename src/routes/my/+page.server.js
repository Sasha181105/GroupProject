import { redirect, fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { appointments, services, staff } from '$lib/server/db/schema';
import { eq, and, desc } from 'drizzle-orm';

export async function load({ locals }) {
  if (!locals.user) throw redirect(302, '/auth/login');

  const uid = Number(locals.user.id);

  // Бронирования пользователя
  const base = await db
    .select()
    .from(appointments)
    .where(eq(appointments.userId, uid))
    .orderBy(desc(appointments.id));

  // Карта сервисов id -> name
  const serviceMap = new Map(
    (await db.select().from(services)).map((s) => [s.id, s.name])
  );

  // Карта мастеров id -> name
  const staffMap = new Map(
    (await db.select().from(staff)).map((m) => [m.id, m.name])
  );

  // Готовим данные под UI
  const rows = base.map((a) => ({
    id: a.id,
    userId: a.userId,
    serviceId: a.serviceId,
    staffId: a.staffId,
    date: a.date,
    time: a.time,
    status: a.status,
    serviceName: serviceMap.get(a.serviceId) ?? `Service #${a.serviceId}`,
    staffName: staffMap.get(a.staffId) ?? `Staff #${a.staffId}`
  }));

  return {
    user: locals.user,
    appointments: rows
  };
}

export const actions = {
  cancel: async ({ request, locals }) => {
    if (!locals.user) throw redirect(302, '/auth/login');

    const uid = Number(locals.user.id);
    const form = await request.formData();
    const id = Number(form.get('id'));

    if (!id) return fail(400, { message: 'Missing booking id' });

    // Отменяем только СВОЁ бронирование
    await db
      .update(appointments)
      .set({ status: 'cancelled' })
      .where(and(eq(appointments.id, id), eq(appointments.userId, uid)));

    return { ok: true };
  }
};