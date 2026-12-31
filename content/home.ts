import { site } from "@/content/site";
import { serviceCatalog, type ServiceSlug } from "@/content/serviceCatalog";

export type HeroFlowItem = {
  slug: ServiceSlug;
  label: string;
  problem: string;
};

export const homeContent = {
  positioning: {
    tagline: "Digital solutions. Measurable business progress.",
    capabilities: "Websites · Mobile Applications · UI/UX · Business Systems",
  },
  metadataTitle: "Aptaflux",
  metadataDescription:
    "Aptaflux designs and builds websites, automations, and applications that help businesses attract customers, reduce manual work, and streamline operations.",
  hero: {
    eyebrow: "DIGITAL PARTNER FOR AMBITIOUS BUSINESSES",
    title: "We turn business challenges into digital opportunities.",
    intro:
      "Aptaflux designs and builds websites, automations, and applications that help businesses attract customers, reduce manual work, and streamline operations.",
    primaryAction: site.callToAction,
    secondaryAction: "Explore our services",
    capabilities: [
      "Web development",
      "Mobile apps",
      "Product design",
      "Backend & integrations",
    ],
    flow: [
      {
        slug: "web-development",
        label: "Websites",
        problem: "Few inquiries",
      },
      {
        slug: "business-automation",
        label: "Automation",
        problem: "Repetitive work",
      },
      {
        slug: "mobile-app-development",
        label: "Mobile apps",
        problem: "Customers on the go",
      },
      {
        slug: "web-application",
        label: "Web apps",
        problem: "Scattered records",
      },
    ] satisfies readonly HeroFlowItem[],
  },
  services: {
    eyebrow: "SERVICES BUILT AROUND YOUR BUSINESS",
    title: "Start with the problem you need solved",
    intro:
      "Whether you need a website, less manual work or a custom application, we bring strategy, design and technology together.",
    cardAction: "Learn more",
    allAction: "See all services",
    solutions: [
      {
        ...serviceCatalog["web-development"],
        promise: "Websites that turn visitors into customers.",
        shortDescription: "Professional websites that bring inquiries and bookings.",
        points: [
          "Web design",
          "Business sites and landing pages",
          "Booking and e-commerce",
        ],
        scope:
          "Business sites, landing pages, e-commerce, booking sites, redesigns and UI/UX design.",
        bestFor: "Businesses that want a credible website.",
      },
      {
        ...serviceCatalog["business-automation"],
        promise: "Automate repetitive work. Save valuable time.",
        shortDescription: "Connect your tools and cut manual tasks.",
        points: [
          "Custom workflows",
          "Follow-ups and reminders",
          "Tool integrations",
        ],
        scope:
          "Workflows, inquiry management, email follow-ups, integrations and limited AI features.",
        bestFor: "Teams spending too much time on repetitive work.",
      },
      {
        ...serviceCatalog["mobile-app-development"],
        promise: "Mobile apps built around your business.",
        shortDescription: "Android and iOS apps for customers and teams.",
        points: [
          "Android and iOS apps",
          "Booking and ordering apps",
          "UI/UX design",
        ],
        scope:
          "Booking, ordering, tracking and companion apps, with UI/UX design and backend.",
        bestFor: "Businesses that need an app on their users' phones.",
      },
      {
        ...serviceCatalog["web-application"],
        promise: "Web applications that run your work in the browser.",
        shortDescription: "Portals, dashboards and business tools.",
        points: [
          "Customer and staff portals",
          "Admin dashboards",
          "Backend and integrations",
        ],
        scope:
          "Customer and staff portals, admin dashboards, backend and integrations.",
        bestFor: "Businesses that need a shared online tool.",
      },
    ],
    bestForLabel: "Best for",
  },
  technologies: {
    title: "Technologies we work with",
    names: [
      "Flutter",
      "Dart",
      "Next.js",
      "React",
      "TypeScript",
      "Firebase",
    ],
  },
  work: {
    eyebrow: "IDEAS TURNED INTO DIGITAL PRODUCTS",
    title: "Websites and apps we've built",
    projectLink: "Explore project →",
  },
  process: {
    eyebrow: "FROM FIRST CONVERSATION TO LAUNCH",
    title: "How a project runs, start to finish",
    steps: [
      {
        number: "01",
        title: "Discover",
        text: "We understand your business, challenges, customers, and goals.",
      },
      {
        number: "02",
        title: "Strategize",
        text: "We define the right solution, deliverables and timeline.",
      },
      {
        number: "03",
        title: "Design & Build",
        text: "We turn the agreed strategy into a functional, polished digital solution.",
      },
      {
        number: "04",
        title: "Launch & Optimize",
        text: "We test, deploy and support continued improvements.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions before you start",
    items: [
      {
        question: "How much does a project cost?",
        answer:
          "Every project is different, so we scope it after a discovery call and send a clear proposal with deliverables and investment. There's no obligation.",
      },
      {
        question: "How long does a project take?",
        answer:
          "A focused website may take several weeks. Automation systems and custom applications generally require more time. We provide a timeline after discovery and scope definition.",
      },
      {
        question: "Can you improve an existing website or app?",
        answer:
          "Yes. We can audit an existing product, identify usability or technical issues, and recommend improvements before starting development.",
      },
      {
        question: "Do you provide ongoing support?",
        answer:
          "Yes. Maintenance, monitoring, bug fixes, and agreed feature improvements can be arranged through a monthly support agreement.",
      },
    ],
  },
  cta: {
    eyebrow: "Let's build something",
    title: "Ready to make your business work smarter?",
    intro:
      "Tell us what you want to build and we'll show you the best way to get there.",
    action: site.callToAction,
    secondaryAction: "Explore services",
  },
  footer: {
    wordmark: "APTAFLUX.",
    blurb: "Building digital solutions for businesses ready to move forward.",
    explore: "Explore",
    services: "Services",
    contact: "Contact",
    legalLinks: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
    legalNavigation: "Legal",
    copyright: "© 2026 Aptaflux. All rights reserved.",
  },
} as const;
