export const serviceCatalog = {
  "conversion-engine": {
    slug: "conversion-engine",
    name: "Website Design & Development",
    tagline: "Websites that bring inquiries",
    hubHash: "conversion-engine",
  },
  "business-automation": {
    slug: "business-automation",
    name: "Business Automation",
    tagline: "Less repetitive work",
    hubHash: "business-automation",
  },
  "digital-platforms": {
    slug: "digital-platforms",
    name: "Mobile Apps & Web Applications",
    tagline: "Apps built around your business",
    hubHash: "digital-operations",
  },
} as const;

export type ServiceSlug = keyof typeof serviceCatalog;

export const serviceCatalogItems = Object.values(serviceCatalog);