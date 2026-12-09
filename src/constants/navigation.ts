import {
  BadgeCheck,
  Building2,
  Calendar,
  LayoutGrid,
  ShieldCheck,
  Stethoscope,
  User,
  type LucideIcon,
} from "lucide-react";

export interface NavItemConfig {
  label: string;
  to:
    | "/dashboard"
    | "/patients"
    | "/doctors"
    | "/doctor-verification"
    | "/clinics"
    | "/clinic-verification"
    | "/calendar";
  icon: LucideIcon;
}

export const SIDEBAR_NAV_ITEMS: NavItemConfig[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: LayoutGrid,
  },
  {
    label: "Patient Management",
    to: "/patients",
    icon: User,
  },
  {
    label: "Doctor Management",
    to: "/doctors",
    icon: Stethoscope,
  },
  {
    label: "Doctor Verification",
    to: "/doctor-verification",
    icon: BadgeCheck,
  },
  {
    label: "Clinic Management",
    to: "/clinics",
    icon: Building2,
  },
  {
    label: "Clinic Verification",
    to: "/clinic-verification",
    icon: ShieldCheck,
  },
  {
    label: "Appointment Calendar",
    to: "/calendar",
    icon: Calendar,
  },
];
