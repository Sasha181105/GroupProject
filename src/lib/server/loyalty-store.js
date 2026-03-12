import fs from "node:fs/promises";
import path from "node:path";

const filePath = path.resolve("src/lib/server/data/loyalty-discounts.json");

async function ensureFile() {
  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, "[]", "utf-8");
  }
}

export async function getAllLoyaltyDiscounts() {
  await ensureFile();
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw);
}

export async function getCustomerLoyaltyDiscount(userId) {
  const items = await getAllLoyaltyDiscounts();
  return items.find((x) => x.userId === userId) ?? null;
}

export async function saveCustomerLoyaltyDiscount(userId, discount) {
  const items = await getAllLoyaltyDiscounts();
  const filtered = items.filter((x) => x.userId !== userId);

  filtered.push({
    userId,
    discount
  });

  await fs.writeFile(filePath, JSON.stringify(filtered, null, 2), "utf-8");
}

export async function removeCustomerLoyaltyDiscount(userId) {
  const items = await getAllLoyaltyDiscounts();
  const filtered = items.filter((x) => x.userId !== userId);
  await fs.writeFile(filePath, JSON.stringify(filtered, null, 2), "utf-8");
}