import { db } from "$lib/server/db";
import { appointments, services } from "$lib/server/db/schema";
import { eq, sql } from "drizzle-orm";

export async function load() {
  // Total revenue for approved bookings
  const total = await db
    .select({
      revenue: sql`COALESCE(SUM(${services.price}), 0)`.mapWith(Number),
      count: sql`COUNT(*)`.mapWith(Number)
    })
    .from(appointments)
    .leftJoin(services, eq(services.id, appointments.serviceId))
    .where(eq(appointments.status, "approved"));

  const topServices = await db
    .select({
      name: services.name,
      count: sql`COUNT(*)`.mapWith(Number),
      revenue: sql`COALESCE(SUM(${services.price}), 0)`.mapWith(Number)
    })
    .from(appointments)
    .leftJoin(services, eq(services.id, appointments.serviceId))
    .where(eq(appointments.status, "approved"))
    .groupBy(services.name)
    .orderBy(sql`COUNT(*) DESC`)
    .limit(6);

  return {
    revenue: total[0]?.revenue ?? 0,
    approvedCount: total[0]?.count ?? 0,
    topServices
  };
}