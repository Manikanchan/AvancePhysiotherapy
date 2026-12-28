import { PortalShell } from "@/components/layout/PortalShell";

const nav = [
  { href: "/staff", label: "Appointments" },
  { href: "/staff/forms", label: "Forms" },
  { href: "/staff/exercises", label: "Exercises" },
  { href: "/staff/waitlist", label: "Waitlist" },
  { href: "/staff/reminders", label: "Reminders" },
];

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PortalShell title="Front desk" roleLabel="Staff portal" nav={nav}>
      {children}
    </PortalShell>
  );
}
