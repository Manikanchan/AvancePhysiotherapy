import { PortalShell } from "@/components/layout/PortalShell";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/doctors", label: "Doctors" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/packages", label: "Packages" },
  { href: "/admin/analytics", label: "Analytics" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PortalShell title="Clinic admin" roleLabel="Admin" nav={nav}>
      {children}
    </PortalShell>
  );
}
