import {
  LayoutDashboard,
  MousePointerClick,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { serviceCatalogItems } from "@/content/serviceCatalog";
import type { ServiceSlug } from "@/content/serviceCatalog";

const serviceNavigationDetails: Record<ServiceSlug, { icon: LucideIcon }> = {
  "conversion-engine": {
    icon: MousePointerClick,
  },
  "business-automation": {
    icon: Workflow,
  },
  "digital-platforms": {
    icon: LayoutDashboard,
  },
};

export const serviceNavigation = serviceCatalogItems.map(
  ({ name, slug, tagline }) => ({
    slug,
    title: name,
    tagline,
    href: `/services/${slug}`,
    icon: serviceNavigationDetails[slug].icon,
  }),
);
