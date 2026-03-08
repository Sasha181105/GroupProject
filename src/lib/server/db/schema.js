import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

// USERS
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("user") // 'user' | 'admin'
});

// SESSIONS (cookie -> sessionId)
export const sessions = sqliteTable("sessions", {
  id: text("id").primaryKey(), // random string
  userId: integer("user_id").notNull(),
  createdAt: integer("created_at").notNull() // unix ms
});

// SERVICES
export const services = sqliteTable("services", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  durationMin: integer("duration_min").notNull(),
  price: integer("price").notNull(),
  image: text("image").notNull().default(""), // '/images/haircut.jpg'
  description: text("description").notNull().default("")
});

// STAFF
export const staff = sqliteTable("staff", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  title: text("title").notNull().default("Stylist"),
  isActive: integer("is_active").notNull().default(1)
});

// AVAILABILITY (часы работы по дням недели)
export const availability = sqliteTable("availability", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  staffId: integer("staff_id").notNull(),
  dayOfWeek: integer("day_of_week").notNull(), // 0=Sun ... 6=Sat
  startTime: text("start_time").notNull(),     // '09:00'
  endTime: text("end_time").notNull()          // '17:00'
});

// APPOINTMENTS
export const appointments = sqliteTable("appointments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id").notNull(),
  serviceId: integer("service_id").notNull(),
  staffId: integer("staff_id").notNull(),
  date: text("date").notNull(), // '2026-03-05'
  time: text("time").notNull(), // '14:30'
  status: text("status").notNull().default("pending") // pending/approved/cancelled
});