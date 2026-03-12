import { json } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { users, services, staff } from "$lib/server/db/schema";
import { hashPassword } from "$lib/server/auth/password";

// helpers: "insert if not exists" (простая проверка через select)
async function userExists(email) {
  const rows = await db.select().from(users);
  return rows.some((u) => u.email === email);
}

async function serviceExists(name) {
  const rows = await db.select().from(services);
  return rows.some((s) => s.name === name);
}

async function staffExists(name) {
  const rows = await db.select().from(staff);
  return rows.some((m) => m.name === name);
}

export async function GET() {
  const created = [];

  // ---- USERS ----
  const adminEmail = "admin@salon.com";
  const userEmail = "user@salon.com";

  if (!(await userExists(adminEmail))) {
    await db.insert(users).values({
      name: "Admin",
      email: adminEmail,
      passwordHash: hashPassword("admin123"),
      role: "admin"
    });
    created.push("admin user");
  }

  if (!(await userExists(userEmail))) {
    await db.insert(users).values({
      name: "User",
      email: userEmail,
      passwordHash: hashPassword("user1234"),
      role: "user"
    });
    created.push("normal user");
  }

  // ---- SERVICES ----
  const seedServices = [
    { name: "Haircut", durationMin: 45, price: 25, image: "/images/haircut.jpg", description: "" },
    { name: "Hair Coloring", durationMin: 90, price: 60, image: "/images/coloring.jpg", description: "" },
    { name: "Manicure", durationMin: 50, price: 30, image: "/images/manicure.jpeg", description: "" },
    { name: "Massage", durationMin: 60, price: 55, image: "/images/massage.jpeg", description: "" }
  ];

  for (const s of seedServices) {
    if (!(await serviceExists(s.name))) {
      await db.insert(services).values(s);
      created.push(`service:${s.name}`);
    }
  }

  // ---- STAFF ----
  const seedStaff = [
    { name: "Anna", title: "Stylist", isActive: 1 },
    { name: "Maria", title: "Colorist", isActive: 1 },
    { name: "Kate", title: "Nail Artist", isActive: 1 }
  ];

  for (const m of seedStaff) {
    if (!(await staffExists(m.name))) {
      await db.insert(staff).values(m);
      created.push(`staff:${m.name}`);
    }
  }

  return json({ ok: true, created });
}