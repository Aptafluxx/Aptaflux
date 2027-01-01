import { homeContent } from "@/content/home";
import { serviceCatalog } from "@/content/serviceCatalog";
import { replyTimeText, site } from "@/content/site";

export const servicesPage = {
  header: {
    eyebrow: "Services built around your business",
    metaTitle: "Services: websites, automation and apps",
    metaDescription:
      "Website development, business automation, mobile app development and web applications. See what each includes and how we work.",
    titlePlain: "Services for",
    titleHighlight: "ambitious businesses",
    subtext:
      "Aptaflux designs and builds websites, automations, and applications that help businesses attract customers, reduce manual work, and streamline operations.",
  },

  solutionsIntro: {
    eyebrow: "What we do",
    title: "Start with the problem you need solved",
  },

  solutions: [
    {
      ...serviceCatalog["web-development"],
      number: "01",
      metaTitle: "Web design and development for businesses",
      metaDescription:
        "Web design and development for business websites, landing pages, online stores and booking sites that present your business and bring in inquiries.",
      headline: "Websites that turn visitors into customers.",
      closing: {
        title: "Ready to plan your website?",
        text: "Tell us what you offer and what you want visitors to do.",
      },
      problem: "Visitors to your website can't easily see what you offer or how to contact you.",
      problemTitle: "Is your website losing inquiries?",
      includes: [
        "UI/UX and web design for phones and desktops",
        "Business websites, landing pages, and restaurant and hospitality sites",
        "E-commerce, booking and inquiry websites",
        "Redesigns and custom website integrations",
      ],
      includesTitle: [
        "Web design",
        "Web development",
        "Selling and booking",
        "Redesigns and integrations",
      ],
      bestFor: "Businesses that want a credible website that brings in inquiries or bookings.",
      firstStep: "A discovery call and a review of your current website.",
      proofSlugs: ["ember-fig", "silver-cedar", "travel"],
      relatedPostSlugs: [
        "what-affects-the-cost-of-a-business-website",
        "do-i-need-a-website-if-i-have-instagram",
      ],
      signs: [
        "Visitors browse but few send an inquiry or booking request.",
        "Your contact form or booking link is hard to find.",
        "The site is slow or awkward on a phone.",
        "The site no longer reflects what your business offers today.",
      ],
      includesDetail: [
        "Page structure, user flows, wireframes and interface design for phones and desktops.",
        "We build the design into a fast, responsive website or landing page.",
        "Online stores, booking requests and inquiry forms shaped around how you sell.",
        "We improve an existing site or connect it to the tools you use.",
      ],
      firstStepDetail: {
        we: ["Review your current website and talk through your goals."],
        get: ["A clear recommendation: improve what you have or rebuild."],
        need: [
          "Access to your current site if there is one, your main goal, and examples you like.",
        ],
      },
      faqExtra: [
        {
          q: "Can you improve my existing website instead of rebuilding it?",
          a: "Often yes. We review the current site in the first step and tell you whether improving it or rebuilding it is the better route.",
        },
        {
          q: "Will the site show up on Google?",
          a: "We build the search foundations: structure, metadata and speed. Rankings depend on many factors, so we do not promise positions.",
        },
        {
          q: "Can visitors book online?",
          a: "We build booking request flows that reach your inbox. Payments and live calendars can be scoped if you need them.",
        },
        {
          q: "Can I hire you for the design only?",
          a: "Yes. UI/UX design is available on its own: user flows, wireframes, interface design, responsive layouts, prototypes and design handoff.",
        },
      ],
      journeyTitle: "How a visitor becomes an inquiry",
      journey: [
        {
          label: "Visit",
          text: "Someone finds you through search, a link or a referral.",
        },
        {
          label: "Understand",
          text: "A clear page shows what you offer and why to trust you.",
        },
        {
          label: "Act",
          text: "One obvious inquiry or booking request.",
        },
        {
          label: "Inbox",
          text: "It reaches you, with spam filtered out.",
        },
      ],
      after: [
        "Every page points to one clear action.",
        "Contact and booking sit where visitors expect them.",
        "Fast and comfortable on a phone.",
        "Your offer is current and clearly presented.",
      ],
    },
    {
      ...serviceCatalog["business-automation"],
      number: "02",
      metaTitle: "Business automation for repetitive work",
      metaDescription:
        "Workflow automation, inquiry management, email follow-ups and integrations that reduce manual work. See what is included and how we start.",
      headline: "Business automation for the tasks your team repeats.",
      closing: {
        title: "Which task should we take off your hands?",
        text: "Describe the work your team repeats and the tools you use today.",
      },
      problem:
        "Your team loses time retyping data between tools, chasing updates and remembering who to follow up with.",
      problemTitle: "Too much time on repeat work?",
      includes: [
        "Workflow automation and custom business workflows",
        "Lead and inquiry management, email notifications, follow-ups and reminders",
        "Third-party integrations and automated data processing",
        "AI chat assistants where they fit, scoped case by case",
      ],
      includesTitle: [
        "Workflows",
        "Inquiries and follow-ups",
        "Integrations and data",
        "AI assistance",
      ],
      bestFor: "Teams spending too much time on repetitive work.",
      firstStep: "A workflow review to find the tasks worth automating.",
      proofSlugs: ["leadflow"],
      relatedPostSlugs: ["what-to-prepare-before-you-hire-a-web-agency"],
      signs: [
        "Someone copies the same data between tools every week.",
        "New inquiries sit unanswered or get lost.",
        "Updates are chased by message or email.",
        "Tasks wait until one person remembers them.",
      ],
      includesDetail: [
        "We map how work moves and automate the steps worth automating.",
        "Inquiries are saved, assigned and followed up with notifications and reminders.",
        "Your tools pass data to each other, so it isn't retyped.",
        "A limited AI feature, such as a chat assistant, only where it suits the task.",
      ],
      firstStepDetail: {
        we: [
          "Walk through how your team works today and list the repetitive tasks.",
        ],
        get: ["A short list of what is worth automating, and what is not."],
        need: [
          "The tools you use, the process that costs you the most time, and someone who knows how it works today.",
        ],
      },
      faqExtra: [
        {
          q: "What can be automated?",
          a: "Repetitive, rule-based work such as moving data between tools and sending reminders. The workflow review shows what is worth it.",
        },
        {
          q: "Do I need to change my tools?",
          a: "No. We connect the tools you already use wherever they offer an API.",
        },
        {
          q: "What if a tool has no API?",
          a: "We tell you during the review and suggest alternatives where they exist.",
        },
        {
          q: "Do you build AI chatbots?",
          a: "We offer limited AI integrations, such as a chat assistant, when it suits the task. We confirm what is possible before agreeing the scope.",
        },
      ],
      journeyTitle: "How the work moves without you",
      journey: [
        {
          label: "Trigger",
          text: "Something happens: a form is sent, an order arrives, a date passes.",
        },
        {
          label: "Connect",
          text: "Your tools pass the data along.",
        },
        {
          label: "Act",
          text: "Rules handle the repetitive step: update, notify, create.",
        },
        {
          label: "Record",
          text: "The result is logged where your team can check it.",
        },
      ],
      after: [
        "Data moves between tools without retyping.",
        "Every inquiry has an owner and a next step.",
        "The right person is notified when something needs attention.",
        "It is documented, so it does not depend on one person's memory.",
      ],
    },
    {
      ...serviceCatalog["mobile-app-development"],
      number: "03",
      metaTitle: "Mobile app development for Android and iOS",
      metaDescription:
        "Android and iOS app development for booking, ordering, tracking and companion apps, with UI/UX design, backend and store publishing guidance.",
      headline: "Mobile apps built around your business.",
      closing: {
        title: "Have an app in mind?",
        text: "Tell us who will use it and what they need to do.",
      },
      problem:
        "Your customers or team need to book, order or track things on their phones, and ready-made apps don't do what you need.",
      problemTitle: "When ready-made apps don't fit",
      includes: [
        "Android and iOS apps",
        "Booking, ordering, tracking and companion apps",
        "UI/UX design and prototypes",
        "Backend, APIs and third-party integrations",
      ],
      includesTitle: [
        "Mobile apps",
        "App features",
        "App design",
        "Backend and integrations",
      ],
      bestFor: "Businesses whose customers or staff will use an app often on their phones.",
      firstStep: "A scoping session to map users, features and priorities.",
      proofSlugs: ["madang", "wristsync", "gymnestic"],
      relatedPostSlugs: [
        "flutter-or-native-for-your-first-app",
        "restaurant-website-or-app",
      ],
      signs: [
        "Customers have no easy way to book or order from their phone.",
        "Your team works away from a desk.",
        "You need phone features such as notifications or Bluetooth.",
        "Off-the-shelf apps do not fit your process.",
      ],
      includesDetail: [
        "Android and iOS apps installed on your users' phones.",
        "Booking, ordering, tracking, monitoring and device companion features.",
        "User flows, wireframes, interface design and prototypes before we build.",
        "The server, data and APIs behind the app, with agreed support after launch.",
      ],
      firstStepDetail: {
        we: ["Map users, features and priorities in a scoping session."],
        get: ["A written scope that says what is in the first version."],
        need: [
          "Who will use it, your current process (even if it lives in a spreadsheet), and any systems it must connect to.",
        ],
      },
      faqExtra: [
        {
          q: "Do I need a mobile app or a web application?",
          a: "Choose a mobile app if people will use it often on their phones or need device features. Choose a web application if they should open it in any browser without installing anything. We help you decide before scoping.",
        },
        {
          q: "Can the app go on the App Store and Google Play?",
          a: "Flutter apps can be published to both. Store accounts and review rules apply, and we guide you through them.",
        },
        {
          q: "What happens after launch?",
          a: "A maintenance plan covers fixes and updates, agreed before launch.",
        },
        {
          q: "Can I hire you for the design only?",
          a: "Yes. UI/UX design is available on its own: user flows, wireframes, interface design, responsive layouts, prototypes and design handoff.",
        },
      ],
      journeyTitle: "How the app fits together",
      journey: [
        {
          label: "Users",
          text: "Customers or staff open the app.",
        },
        {
          label: "App",
          text: "They do what they need on their phone.",
        },
        {
          label: "Backend",
          text: "Data and integrations run behind the scenes.",
        },
        {
          label: "Updates",
          text: "Fixes and improvements are released through the stores.",
        },
      ],
      after: [
        "Customers can book or order in the app.",
        "Your team can work from their phones.",
        "The app uses the phone features your product needs.",
        "It is built around your workflow.",
      ],
    },
    {
      ...serviceCatalog["web-application"],
      number: "04",
      metaTitle: "Custom web applications and portals",
      metaDescription:
        "Custom web applications: customer and employee portals, admin dashboards and business tools that run in the browser.",
      headline: "Web applications that run your work in the browser.",
      closing: {
        title: "What should your application handle?",
        text: "Tell us who will sign in and what they need to get done.",
      },
      problem:
        "Customer details, bookings and daily tasks are scattered across spreadsheets and chats, and ready-made software doesn't suit the way you work.",
      problemTitle: "Work scattered across too many tools?",
      includes: [
        "Custom web applications",
        "Customer and employee portals",
        "Admin dashboards and business management tools",
        "Backend, APIs and third-party integrations",
      ],
      includesTitle: [
        "Web applications",
        "Portals",
        "Design and dashboards",
        "Backend and integrations",
      ],
      bestFor: "Businesses that need a portal, dashboard or internal tool.",
      firstStep: "A scoping session to map users, features and priorities.",
      proofSlugs: ["leadflow"],
      relatedPostSlugs: ["what-to-prepare-before-you-hire-a-web-agency"],
      signs: [
        "Information is spread across spreadsheets and chats.",
        "Off-the-shelf tools do not fit your process.",
        "Your tools do not talk to each other.",
        "Customers or staff cannot check status themselves.",
      ],
      includesDetail: [
        "Business tools that run in a browser, with nothing to install.",
        "A place for customers or staff to sign in and get things done.",
        "User flows and interface design, plus dashboards to manage your data.",
        "The server, data and APIs behind the application, with agreed support after launch.",
      ],
      firstStepDetail: {
        we: ["Map users, features and priorities in a scoping session."],
        get: ["A written scope that says what is in the first version."],
        need: [
          "Who will use it, your current process (even if it lives in a spreadsheet), and any systems it must connect to.",
        ],
      },
      faqExtra: [
        {
          q: "Do I need a mobile app or a web application?",
          a: "Choose a mobile app if people will use it often on their phones or need device features. Choose a web application if they should open it in any browser without installing anything. We help you decide before scoping.",
        },
        {
          q: "What happens after launch?",
          a: "A maintenance plan covers fixes and updates, agreed before launch.",
        },
        {
          q: "Can I hire you for the design only?",
          a: "Yes. UI/UX design is available on its own: user flows, wireframes, interface design, responsive layouts, prototypes and design handoff.",
        },
      ],
      journeyTitle: "How the pieces fit together",
      journey: [
        {
          label: "Users",
          text: "Customers or staff sign in.",
        },
        {
          label: "Browser",
          text: "They do what they need on any device.",
        },
        {
          label: "Backend",
          text: "Data and integrations run behind the scenes.",
        },
        {
          label: "Admin",
          text: "Your team manages it from a dashboard.",
        },
      ],
      after: [
        "Information is managed in one application.",
        "It is built around your workflow.",
        "Your systems are connected.",
        "People can sign in and check for themselves.",
      ],
    },
  ],

  proofLabel: "See it in practice",

  process: {
    eyebrow: "How we work",
    title: "What working with us looks like",
    intro: "Four stages, with clear hand-offs, so you always know what happens next and what we need from you.",
    steps: [
      {
        number: "01",
        title: "Discover",
        summary: "We learn your business, customers and goals.",
        weDo: "Ask questions, review what you already have, and define what success looks like.",
        youGet: "A shared understanding of the problem and the goal.",
        weNeed: "Time with the people who know the business, plus any existing site, tools or brand assets.",
      },
      {
        number: "02",
        title: "Strategize",
        summary: "We define the right solution.",
        weDo: "Choose the approach, features and technology, and plan the work.",
        youGet: "A written scope with deliverables, timeline and investment.",
        weNeed: "Your decision on scope and priorities.",
      },
      {
        number: "03",
        title: "Design and build",
        summary: "We turn the agreed strategy into a working product.",
        weDo: "Design the interface, build it, and share previews as it takes shape.",
        youGet: "Preview links to review along the way.",
        weNeed: "Timely feedback, and the content and images for your pages.",
      },
      {
        number: "04",
        title: "Launch and optimize",
        summary: "We test, deploy, measure and support.",
        weDo: "Test on real devices, launch, check performance, and fix what needs fixing.",
        youGet: "A live product, handover notes, and a support plan.",
        weNeed: "Your sign-off, and one person we can contact after launch.",
      },
    ],
  },

  includes: {
    eyebrow: "Every project",
    title: "What you can count on, whichever service you choose",
    items: [
      { title: "Written scope first", text: "You see deliverables, timeline and investment in writing before any work starts." },
      { title: "Previews as we build", text: "You review working builds along the way, not just a finished product at the end." },
      { title: "Tested on real devices", text: "Responsive layouts and apps checked on phones and desktops before launch." },
      { title: "Search and speed basics", text: "Clean structure, metadata and fast loading built in from the start." },
      { title: "You own the work", text: "Code, accounts and content are handed over to you, with notes so another developer can pick it up." },
      { title: "Clear communication", text: replyTimeText },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions before you start",
    items: [
      {
        q: "How is a project priced?",
        id: "project-pricing",
        a: "Every project is different, so we scope it after a discovery call and send a proposal with deliverables, timeline and investment. We don't publish a price list because two projects with the same name can differ a lot in scope. There is no obligation to proceed.",
      },
      {
        q: "How long does a project take?",
        id: "project-timeline",
        a: "It depends on the scope. A focused website is quicker than a mobile app or a connected platform. The proposal breaks the timeline down by stage, so you know what to expect before you commit.",
      },
      {
        q: "Which service should I start with?",
        id: "solution-selection",
        a: "Start with the problem. For a website, choose Website Development. To cut manual work, choose Business Automation. For a phone app, choose Mobile App Development. For a portal or browser tool, choose Web Application. If you're unsure, tell us your goal.",
      },
      {
        q: "Can I combine services?",
        id: "combine-solutions",
        a: "Yes. Many projects start with one, such as a website, and add another later, such as a portal or integrations. We plan the first stage so the next one can build on it without starting over.",
      },
      {
        q: "What do you need from me to get started?",
        id: "getting-started",
        a: "A short description of what you want to achieve, who your customers are, and anything that already exists: a current website, brand assets, or examples you like. A message is enough. We cover the rest in the discovery call.",
      },
      {
        q: "Who owns the code and accounts?",
        id: "code-ownership",
        a: "You do. Where possible, hosting, domains and services are set up in your name, and we hand over the code with notes at launch.",
      },
      {
        q: "Can I hire you for the design only?",
        id: "design-only",
        a: "Yes. UI/UX design is available on its own: user flows, wireframes, interface design, responsive layouts, prototypes and design handoff.",
      },
    ],
  },

  closing: {
    title: "Not sure which service fits?",
    subtext: "Tell us what you are trying to achieve and we will recommend the right starting point.",
    primary: "Talk to us",
    secondary: "See our portfolio",
  },

  leadFlowSummary:
    "A password-protected dashboard that tracks inquiries by stage, with a detail page for each.",
};

const serviceDetails = homeContent.services.solutions.map((service) => {
  const solution = servicesPage.solutions.find(
    (item) => item.slug === service.slug,
  );

  if (!solution) {
    throw new Error(`Missing services page content for "${service.slug}".`);
  }

  return {
    ...service,
    headline: solution.headline,
    bestFor: solution.bestFor,
    goodFirstStep: solution.firstStep,
    deliverables: solution.includes,
    processLines: servicesPage.process.steps.map((step) => step.weDo),
    faq: servicesPage.faq.items.map(({ q, a }) => ({
      question: q,
      answer: a,
    })),
  };
});

export const servicesContent = {
  metadataTitle: `${servicesPage.header.titlePlain} ${servicesPage.header.titleHighlight}`,
  cta: {
    title: servicesPage.closing.title,
    text: servicesPage.closing.subtext,
    buttonLabel: site.callToAction,
  },
  services: serviceDetails,
};