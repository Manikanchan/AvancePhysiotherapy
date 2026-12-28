/** Clinic config — edit these; no server required. */

export const clinic = {
  name: "Avance Physiotherapy",
  shortName: "AP",
  tagline: "Move better. Live stronger.",
  doctorPrimary: "Dr Aarti Thakur",
  email:
    process.env.NEXT_PUBLIC_CLINIC_EMAIL ?? "avancephysiotherapy@gmail.com",
  whatsapp: process.env.NEXT_PUBLIC_CLINIC_WHATSAPP ?? "919971337916",
  phoneDisplay:
    process.env.NEXT_PUBLIC_CLINIC_PHONE_DISPLAY ?? "+91 99713 37916",
  address:
    process.env.NEXT_PUBLIC_CLINIC_ADDRESS ?? "Devarachikannahalli",
  city:
    process.env.NEXT_PUBLIC_CLINIC_CITY ?? "Bengaluru - 560076",
  timezone: "Asia/Kolkata",
  hours: [
    { day: "Mon – Sat", time: "9:00 AM – 7:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],
  /** Booking requires staff/doctor confirmation (reduces no-shows). */
  bookingRequiresConfirmation: true,
  payAtClinicDefault: true,
} as const;

export const servicesSeed = [
  {
    id: "svc-assessment",
    name: "Initial Assessment",
    durationMin: 45,
    description: "Full evaluation, diagnosis discussion, and recovery roadmap.",
    priceInr: 800,
  },
  {
    id: "svc-session",
    name: "Physiotherapy Session",
    durationMin: 40,
    description: "Hands-on therapy, exercise progression, and pain management.",
    priceInr: 600,
  },
  {
    id: "svc-sports",
    name: "Sports Rehab",
    durationMin: 45,
    description: "Return-to-sport protocols for athletes and active adults.",
    priceInr: 900,
  },
  {
    id: "svc-neuro",
    name: "Neuro / Geriatric Care",
    durationMin: 45,
    description: "Balance, mobility, and neurological recovery support.",
    priceInr: 700,
  },
] as const;

export const doctorsSeed = [
  {
    id: "doc-aarti",
    name: "Dr Aarti Thakur",
    title: "Lead Physiotherapist",
    specialties: ["MSK", "Sports", "Women’s health", "Post-op rehab"],
    bio: "Dr Aarti Thakur leads Avance with a patient-first approach—precise assessment, clear plans, and movement that lasts beyond the clinic.",
    active: true,
  },
] as const;
