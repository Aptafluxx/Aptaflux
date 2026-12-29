export const serviceCatalog = {
  "web-development": {
    slug: "web-development",
    name: "Website Development",
    tagline: "Websites that bring inquiries",
    hubHash: "web-development",
  },
  "business-automation": {
    slug: "business-automation",
    name: "Business Automation",
    tagline: "Less repetitive work",
    hubHash: "business-automation",
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    tagline: "Apps for Android and iOS",
    hubHash: "mobile-app-development",
  },
  "web-application": {
    slug: "web-application",
    name: "Web Application",
    tagline: "Portals and tools in the browser",
    hubHash: "web-application",
  },
} as const;

export type ServiceSlug = keyof typeof serviceCatalog;

export const serviceCatalogItems = Object.values(serviceCatalog);