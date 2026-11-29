import {
  LayoutDashboard,
  MousePointerClick,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { servicesContent } from "@/content/services";

type ServiceNavigationSlug =
  (typeof servicesContent.services)[number]["slug"];

const serviceNavigationDetails = {
  "conversion-engine": {
    tagline: "More inquiries and bookings",
    icon: MousePointerClick,
  },
  "business-automation": {
    tagline: "Less repetitive work",
    icon: Workflow,
  },
  "digital-platforms": {
    tagline: "One app or portal for operations",
    icon: LayoutDashboard,
  },
} satisfies Record<ServiceNavigationSlug, { tagline: string; icon: LucideIcon }>;

export const serviceNavigation = servicesContent.services.map(
  ({ name, slug }) => ({
    title: name,
    tagline: serviceNavigationDetails[slug].tagline,
    href: `/services/${slug}`,
    icon: serviceNavigationDetails[slug].icon,
  }),
);
