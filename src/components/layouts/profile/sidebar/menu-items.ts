import { Home, User, FileText, FileCheck } from "lucide-react";

export const MENU_ITEMS = [
  {
    href: "/profile",
    labelKey: "profile.sidebar.dashboard",
    icon: Home,
  },
  {
    href: "/profile/personal-info",
    labelKey: "profile.sidebar.personalInfo",
    icon: User,
  },
  {
    href: "/profile/my-applications",
    labelKey: "profile.sidebar.myApplications",
    icon: FileText,
  },
  {
    href: "/profile/published",
    labelKey: "profile.sidebar.published",
    icon: FileCheck,
  },
] as const;
