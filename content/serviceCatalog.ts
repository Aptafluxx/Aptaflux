export const serviceCatalog = {
  "website-design": {
    slug: "website-design",
    name: "Website Design & Development",
    tagline: "Websites that bring inquiries",
    hubHash: "website-design",
  },
  "business-automation": {
    slug: "business-automation",
    name: "Business Automation",
    tagline: "Less repetitive work",
    hubHash: "business-automation",
  },
  "mobile-web-apps": {
    slug: "mobile-web-apps",
    name: "Mobile Apps & Web Applications",
    tagline: "Apps built around your business",
    hubHash: "mobile-web-apps",
  },
} as const;

export type ServiceSlug = keyof typeof serviceCatalog;

export const serviceCatalogItems = Object.values(serviceCatalog);