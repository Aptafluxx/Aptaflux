export const serviceCatalog = {
  "conversion-engine": {
    slug: "conversion-engine",
    name: "Conversion Engine",
    tagline: "More inquiries and bookings",
    hubHash: "conversion-engine",
  },
  "business-automation": {
    slug: "business-automation",
    name: "Business Automation System",
    tagline: "Less repetitive work",
    hubHash: "business-automation",
  },
  "digital-platforms": {
    slug: "digital-platforms",
    name: "Digital Operations Platform",
    tagline: "One app or portal for operations",
    hubHash: "digital-operations",
  },
} as const;

export type ServiceSlug = keyof typeof serviceCatalog;

export const serviceCatalogItems = Object.values(serviceCatalog);