import { site } from "@/content/site";
import { serviceCatalog } from "@/content/serviceCatalog";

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
  },
  services: {
    eyebrow: "SERVICES BUILT AROUND YOUR BUSINESS",
    title: "Start with the problem you need solved",
    intro:
      "Whether you need a website, less manual work or a custom application, we bring strategy, design and technology together.",
    solutions: [
      {
        ...serviceCatalog["conversion-engine"],
        number: "01 /",
        promise: "Websites that turn visitors into customers.",
        shortDescription: "Professional websites that bring inquiries and bookings.",
        scope:
          "Business sites, landing pages, e-commerce, booking sites, redesigns and UI/UX design.",
        bestFor: "Businesses that want a credible website.",
      },
      {
        ...serviceCatalog["business-automation"],
        number: "02 /",
        promise: "Automate repetitive work. Save valuable time.",
        shortDescription: "Connect your tools and cut manual tasks.",
        scope:
          "Workflows, inquiry management, email follow-ups, integrations and limited AI features.",
        bestFor: "Teams spending too much time on repetitive work.",
      },
      {
        ...serviceCatalog["digital-platforms"],
        number: "03 /",
        promise: "Custom applications built around your business.",
        shortDescription: "Mobile and web apps for customers and teams.",
        scope:
          "Android and iOS apps, web applications, portals, dashboards, backend and UI/UX design.",
        bestFor: "Businesses that need an app for customers or staff.",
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
