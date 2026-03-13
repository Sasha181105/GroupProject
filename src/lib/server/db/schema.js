import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

// USERS
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("user"),
  loyaltyDiscount: integer("loyalty_discount").notNull().default(0),
  loyaltyTier: text("loyalty_tier").notNull().default("Standard")
});

// SESSIONS
export const sessions = sqliteTable("sessions", {
  id: text("id").primaryKey(),
  userId: integer("user_id").notNull(),
  createdAt: integer("created_at").notNull()
});

// SERVICES
export const services = sqliteTable("services", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  durationMin: integer("duration_min").notNull(),
  price: integer("price").notNull(),
  image: text("image").notNull().default(""),
  description: text("description").notNull().default(""),
  discount: integer("discount").notNull().default(0),
  discountStart: text("discount_start").notNull().default(""),
  discountEnd: text("discount_end").notNull().default("")
});

// STAFF
export const staff = sqliteTable("staff", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  title: text("title").notNull().default("Stylist"),
  isActive: integer("is_active").notNull().default(1)
});

// AVAILABILITY
export const availability = sqliteTable("availability", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  staffId: integer("staff_id").notNull(),
  dayOfWeek: integer("day_of_week").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull()
});

// APPOINTMENTS
export const appointments = sqliteTable("appointments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id").notNull(),
  serviceId: integer("service_id").notNull(),
  staffId: integer("staff_id").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  status: text("status").notNull().default("pending")
});

// CART ITEMS
export const cartItems = sqliteTable("cart_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id").notNull(),
  productId: integer("product_id").notNull(),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  price: integer("price").notNull(),
  image: text("image").notNull().default(""),
  quantity: integer("quantity").notNull().default(1),
  createdAt: integer("created_at").notNull()
});
