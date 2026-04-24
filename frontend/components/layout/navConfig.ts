import type { Role } from "@/types";
import {
  Bookmark,
  FileText,
  LayoutDashboard,
  MapPin,
  type LucideIcon,
  ShieldCheck,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  roles: Role[];
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["BUSINESS", "ADMIN"] },
  { href: "/plots", label: "Plots", icon: MapPin, roles: ["BUSINESS", "ADMIN"] },
  { href: "/shortlist", label: "Shortlist", icon: Bookmark, roles: ["BUSINESS"] },
  { href: "/enquiries", label: "Enquiries", icon: FileText, roles: ["BUSINESS"] },
  { href: "/admin", label: "Admin", icon: ShieldCheck, roles: ["ADMIN"] },
];

export function getPageMeta(pathname: string) {
  if (pathname.startsWith("/dashboard")) {
    return {
      kicker: "Overview",
      title: "Dashboard",
      description: "Track your plots, enquiries, and saved opportunities in one place.",
    };
  }

  if (pathname.startsWith("/plots/")) {
    return {
      kicker: "Plot Details",
      title: "Property Overview",
      description: "Review pricing, location details, and send enquiries with a cleaner workflow.",
    };
  }

  if (pathname.startsWith("/plots")) {
    return {
      kicker: "Inventory",
      title: "Plots",
      description: "Browse available inventory with lightweight filters and clearer comparison cards.",
    };
  }

  if (pathname.startsWith("/shortlist")) {
    return {
      kicker: "Saved",
      title: "Shortlist",
      description: "Keep your priority plots organized and easy to revisit.",
    };
  }

  if (pathname.startsWith("/enquiries")) {
    return {
      kicker: "Pipeline",
      title: "Enquiries",
      description: "Monitor every enquiry with readable timelines and clearer status updates.",
    };
  }

  if (pathname.startsWith("/admin")) {
    return {
      kicker: "Control Room",
      title: "Admin",
      description: "Manage plots and follow up on enquiries from a streamlined admin workspace.",
    };
  }

  return {
    kicker: "Workspace",
    title: "Plots Platform",
    description: "A light, modern dashboard for managing plot inventory and customer activity.",
  };
}
