import type { UserRole } from "@/types/database";

export const roleHome: Record<UserRole, string> = {
  admin: "/admin",
  staff: "/staff",
  doctor: "/doctor",
  patient: "/patient",
};

export function isUserRole(value: string | null | undefined): value is UserRole {
  return (
    value === "admin" ||
    value === "staff" ||
    value === "doctor" ||
    value === "patient"
  );
}
