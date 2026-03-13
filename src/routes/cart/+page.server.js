import { redirect } from "@sveltejs/kit";

export function load({ locals }) {
  if (!locals.user) {
    throw redirect(303, "/auth/login");
  }

  if (locals.user.role === "admin") {
    throw redirect(303, "/admin");
  }

  return {};
}
