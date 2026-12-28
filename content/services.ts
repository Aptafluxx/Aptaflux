import { homeContent } from "@/content/home";
import { serviceCatalog } from "@/content/serviceCatalog";
import { replyTimeText, site } from "@/content/site";

export const servicesPage = {
  header: {
    eyebrow: "Solutions built around your business",
    metaTitle: "Services: websites, automation and apps",
    metaDescription:
      "Websites, business automation and custom apps for growing businesses. Explore our three solutions and see how we work from first call to launch.",
    titlePlain: "Solutions for",
    titleHighlight: "ambitious businesses",
    subtext:
      "Whether you need to win more customers, simplify operations, or build a complete digital product, we bring strategy, design and technology together.",
  },

  solutionsIntro: {
    eyebrow: "What we do",
    title: "Start with the problem you need solved",
  },

  solutions: [
    {
      ...serviceCatalog["conversion-engine"],
      number: "01",
      metaDescription:
        "A website built to turn visitors into inquiries and bookings. See what is included, how we start and the projects we have built.",
      headline: "Turn your online presence into a customer acquisition channel.",
      problem:
        "Your website looks fine, but visitors leave without sending an inquiry or booking.",
      includes: [
        "A website or landing pages built around one goal: inquiries or bookings",
        "Search-ready foundations: page structure, metadata and fast loading",
        "Inquiry and booking flows that reach your inbox, with spam protection",
        "Website code and accounts handed over",
      ],
      includesTitle: [
        "Focused pages",
        "Search-ready foundations",
        "Inquiry and booking flows",
        "Code and accounts",
      ],
      bestFor: "Businesses that want more inquiries and bookings from their website.",
      firstStep: "A discovery call and a review of your current website.",
      proofSlugs: ["ember-fig", "silver-cedar", "travel"],
      signs: [
        "Visitors browse but few send an inquiry or booking request.",
        "Your contact form or booking link is hard to find.",
        "The site is slow or awkward on a phone.",
        "You cannot tell which pages bring people in.",
      ],
      includesDetail: [
        "Every page leads to one action: send an inquiry or book. We cut what distracts from it.",
        "Clear page structure, proper metadata and fast loading, so people and search engines can find you.",
        "Forms and booking requests land in your inbox, with spam protection so you only see real messages.",
        "Your website code and accounts are handed over to you.",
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
        "You keep the website code and accounts after handover.",
      ],
    },
    {
      ...serviceCatalog["business-automation"],
      number: "02",
      metaDescription:
        "Cut repetitive work by connecting your forms, messages and tools. See what is included and how we start.",
      headline: "Spend less time on repetitive tasks and more time growing your business.",
      problem:
        "Your team repeats the same manual steps: copying data between tools, chasing updates, building reports by hand.",
      includes: [
        "A workflow review to find the tasks worth automating",
        "Integrations between the tools you already use, through their APIs",
        "A written scope for the agreed automation work",
        "Notifications and handover documentation, so your team can run it",
      ],
      includesTitle: [
        "Workflow review",
        "Tool integrations",
        "Written scope",
        "Alerts and documentation",
      ],
      bestFor: "Teams spending too much time on repetitive work.",
      firstStep: "A workflow review to find the tasks worth automating.",
      proofSlugs: ["leadflow"],
      signs: [
        "Someone copies the same data between tools every week.",
        "Reports are built by hand in spreadsheets.",
        "Updates are chased by message or email.",
        "Tasks wait until one person remembers them.",
      ],
      includesDetail: [
        "We map how work moves through your team and pick the tasks worth automating first.",
        "We connect the tools you already use through their APIs, so data stops being copied by hand.",
        "Before we build, you get a written scope of what is included and what is not.",
        "Alerts when something needs attention, and written documentation so your team can run it.",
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
          label: "Report",
          text: "The result shows on a dashboard your team checks.",
        },
      ],
      after: [
        "Data moves between tools without retyping.",
        "Automations connect the tools you already use.",
        "The right person is notified when something needs attention.",
        "It is documented, so it does not depend on one person's memory.",
      ],
    },
    {
      ...serviceCatalog["digital-platforms"],
      number: "03",
      metaDescription:
        "One app or portal to run your daily operations, built for web and mobile. See what is included and how we start.",
      headline: "Bring your business operations into one connected digital ecosystem.",
      problem:
        "Orders, bookings, customers and staff live in different places, and you want one app or portal to run it all.",
      includes: [
        "A mobile app (Flutter, for iOS and Android) and/or a web portal",
        "An admin dashboard so your team can manage everything",
        "Backend and database, with integrations to the services you rely on",
        "A maintenance plan, so the product keeps working after launch",
      ],
      includesTitle: [
        "App or portal",
        "Admin dashboard",
        "Backend and integrations",
        "Maintenance plan",
      ],
      bestFor: "Businesses ready to run operations through their own app or portal.",
      firstStep: "A scoping session to map users, features and priorities.",
      proofSlugs: ["madang", "wristsync", "gymnestic"],
      signs: [
        "Operations run on spreadsheets, chat threads and memory.",
        "Off-the-shelf tools do not fit your process.",
        "Your tools do not talk to each other.",
        "A manual process limits how many customers you can serve.",
      ],
      includesDetail: [
        "A Flutter mobile app for iOS and Android, a web portal, or both, shaped around how your users work.",
        "A back office where your team manages content, bookings or users without calling a developer.",
        "The server, data and integrations behind the product, connected to the services you already rely on.",
        "Agreed support after launch, so fixes and updates do not depend on luck.",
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
          q: "Do I need a mobile app, a web portal, or both?",
          a: "It depends on who uses it and where. We recommend one in the scoping session.",
        },
        {
          q: "Can the app go on the App Store and Google Play?",
          a: "Flutter apps can be published to both. Store accounts and review rules apply, and we guide you through them.",
        },
        {
          q: "What happens after launch?",
          a: "A maintenance plan covers fixes and updates, agreed before launch.",
        },
      ],
      journeyTitle: "How the pieces fit together",
      journey: [
        {
          label: "Users",
          text: "Customers or staff open the app or portal.",
        },
        {
          label: "App",
          text: "They do what they need in one place.",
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
        "One place for your process, not spreadsheets and chat threads.",
        "Built around your workflow, not a generic tool's.",
        "Your systems connected instead of separate.",
        "Room to grow without adding manual steps.",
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
    title: "What you can count on, whichever solution you choose",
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
        q: "Which solution should I start with?",
        id: "solution-selection",
        a: "Start with the problem. If you need more inquiries, begin with a Conversion Engine. If your team loses time to manual work, begin with a workflow review. If you want your own app or portal, begin with a scoping session. Tell us your goal and we will recommend the starting point.",
      },
      {
        q: "Can I combine solutions?",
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
    ],
  },

  closing: {
    title: "Not sure which solution fits?",
    subtext: "Tell us what you are trying to achieve and we will recommend the right starting point.",
    primary: "Talk to us",
    secondary: "See our portfolio",
  },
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