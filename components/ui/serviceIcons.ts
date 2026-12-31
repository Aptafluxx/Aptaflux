import {
  AppWindow,
  LayoutDashboard,
  RefreshCw,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { ServiceSlug } from "@/content/serviceCatalog";

export const serviceIcons = {
  "web-development": AppWindow,
  "business-automation": RefreshCw,
  "mobile-app-development": Smartphone,
  "web-application": LayoutDashboard,
} satisfies Record<ServiceSlug, LucideIcon>;
