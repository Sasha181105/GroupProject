import { db } from "$lib/server/db";
import { appointments, services } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { getAllLoyaltyDiscounts } from "$lib/server/loyalty-store";
import { getEffectivePrice } from "$lib/server/pricing";

export async function load() {
  const rows = await db
    .select({
      id: appointments.id,
      userId: appointments.userId,
      date: appointments.date,
      status: appointments.status,
      serviceName: services.name,
      price: services.price,
      discount: services.discount,
      discountStart: services.discountStart,
      discountEnd: services.discountEnd
    })
    .from(appointments)
    .leftJoin(services, eq(services.id, appointments.serviceId))
    .where(eq(appointments.status, "approved"));

  const loyaltyItems = await getAllLoyaltyDiscounts();
  const loyaltyMap = new Map(loyaltyItems.map((x) => [x.userId, x.discount]));

  const enriched = rows.map((row) => {
    const loyaltyDiscount = loyaltyMap.get(row.userId) ?? 0;

    const service = {
      price: row.price ?? 0,
      discount: row.discount ?? 0,
      discountStart: row.discountStart ?? "",
      discountEnd: row.discountEnd ?? ""
    };

    const finalPrice = getEffectivePrice(service, loyaltyDiscount, row.date);

    return {
      ...row,
      finalPrice
    };
  });

  const revenue = Number(
    enriched.reduce((sum, row) => sum + row.finalPrice, 0).toFixed(2)
  );

  const serviceMap = new Map();

  for (const row of enriched) {
    const key = row.serviceName || "Unknown service";

    if (!serviceMap.has(key)) {
      serviceMap.set(key, {
        name: key,
        count: 0,
        revenue: 0
      });
    }

    const item = serviceMap.get(key);
    item.count += 1;
    item.revenue = Number((item.revenue + row.finalPrice).toFixed(2));
  }

  const topServices = Array.from(serviceMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    revenue,
    approvedCount: enriched.length,
    topServices
  };
}