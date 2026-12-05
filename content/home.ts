import { site } from "@/content/site";

export const homeContent = {
  positioning: {
    tagline: "Digital solutions. Measurable business progress.",
    capabilities: "Websites · Mobile Applications · UI/UX · Business Systems",
  },
  metadataTitle: "Aptaflux",
  metadataDescription:
    "From high-converting websites to mobile applications and connected business systems, we build solutions that help your business attract customers, work smarter, and grow confidently.",
  hero: {
    eyebrow: "DIGITAL PARTNER FOR AMBITIOUS BUSINESSES",
    title: "We turn business challenges into digital opportunities.",
    intro:
      "From high-converting websites to mobile apps and connected business systems, we build solutions that help your business attract customers, work smarter and grow confidently.",
    primaryAction: site.callToAction,
    secondaryAction: "Explore our solutions",
    capabilities: [
      "Web development",
      "Mobile apps",
      "Product design",
      "Backend & integrations",
    ],
  },
  services: {
    eyebrow: "SOLUTIONS BUILT AROUND YOUR BUSINESS",
    title: "Different challenges. One digital partner.",
    intro:
      "Whether you need to win more customers, simplify operations, or build a complete digital product, we bring the strategy, design, and technology together.",
    solutions: [
      {
        slug: "conversion-engine",
        number: "01 /",
        name: "Conversion Engine",
        promise: "Turn your online presence into a customer acquisition channel.",
        shortDescription: "Turn website visits into more enquiries.",
        scope:
          "Websites, landing pages, SEO foundations, inquiry systems, and booking integrations.",
        bestFor: "Businesses that want more inquiries and bookings from their website.",
      },
      {
        slug: "business-automation",
        number: "02 /",
        name: "Business Automation System",
        promise: "Spend less time on repetitive tasks and more time growing your business.",
        shortDescription: "Automate repetitive work.",
        scope:
          "Workflow automation, API integrations, dashboards, and notifications.",
        bestFor: "Teams spending too much time on repetitive work.",
      },
      {
        slug: "digital-platforms",
        number: "03 /",
        name: "Digital Operations Platform",
        promise: "Bring your business operations into one connected digital ecosystem.",
        shortDescription: "Connect operations in one platform.",
        scope:
          "Mobile applications, web portals, admin dashboards, backend systems, and integrations.",
        bestFor: "Businesses ready to run operations through their own app or portal.",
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
    title: "Real projects. Practical thinking. Purposeful execution.",
    projectLink: "Explore project →",
  },
  process: {
    eyebrow: "FROM FIRST CONVERSATION TO LAUNCH",
    title: "A clear process. No unnecessary complexity.",
    steps: [
      {
        number: "01",
        title: "Discover",
        text: "We understand your business, challenges, customers, and goals.",
      },
      {
        number: "02",
        title: "Strategize",
        text: "We define the right solution, deliverables, timeline, and success measures.",
      },
      {
        number: "03",
        title: "Design & Build",
        text: "We turn the agreed strategy into a functional, polished digital solution.",
      },
      {
        number: "04",
        title: "Launch & Optimize",
        text: "We test, deploy, measure performance, and support continued improvements.",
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
    serviceLinks: [
      "Conversion Engine",
      "Business Automation System",
      "Digital Operations Platform",
    ],
    legalLinks: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
    legalNavigation: "Legal",
    copyright: "© 2026 Aptaflux. All rights reserved.",
  },
} as const;
