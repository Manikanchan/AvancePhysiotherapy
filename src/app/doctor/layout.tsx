import { PortalShell } from "@/components/layout/PortalShell";

const nav = [
  { href: "/doctor", label: "Schedule" },
  { href: "/doctor/forms", label: "Forms" },
  { href: "/doctor/plans", label: "Plans" },
  { href: "/doctor/exercises", label: "Exercises" },
  { href: "/doctor/photos", label: "Photos" },
  { href: "/doctor/notes", label: "Visit notes" },
];

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PortalShell title="Dr Aarti Thakur" roleLabel="Doctor portal" nav={nav}>
      {children}
    </PortalShell>
  );
}
