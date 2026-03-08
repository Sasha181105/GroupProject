import { redirect, error } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { appointments, services, staff } from '$lib/server/db/schema';
import { eq, and } from 'drizzle-orm';

export async function load({ locals, params }) {
  if (!locals.user) throw redirect(302, '/auth/login');

  const uid = Number(locals.user.id);
  const id = Number(params.id);
  if (!id) throw error(404, 'Not found');

  // Берём только своё бронирование
  const rows = await db
    .select()
    .from(appointments)
    .where(and(eq(appointments.id, id), eq(appointments.userId, uid)))
    .limit(1);

  const a = rows[0];
  if (!a) throw error(404, 'Not found');

  // Подтягиваем сервис и мастера
  const svc = await db.select().from(services).where(eq(services.id, a.serviceId)).limit(1);
  const stf = await db.select().from(staff).where(eq(staff.id, a.staffId)).limit(1);

  return {
    user: locals.user,
    appointment: {
      ...a,
      serviceName: svc[0]?.name ?? `Service #${a.serviceId}`,
      staffName: stf[0]?.name ?? `Staff #${a.staffId}`
    }
  };
}

export const actions = {
  cancel: async ({ locals, params }) => {
    if (!locals.user) throw redirect(302, '/auth/login');

    const uid = Number(locals.user.id);
    const id = Number(params.id);

    // Отменяем только своё
    await db
      .update(appointments)
      .set({ status: 'cancelled' })
      .where(and(eq(appointments.id, id), eq(appointments.userId, uid)));

    throw redirect(302, '/my');
  }
};