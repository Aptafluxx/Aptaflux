import { site } from "@/content/site";
import type { ServiceSlug } from "@/content/serviceCatalog";

export type WorkArtKey = "EmberFig" | "ProjectCover";
export type ProjectSlug =
  | "ember-fig"
  | "madang"
  | "wristsync"
  | "silver-cedar"
  | "travel"
  | "gymnestic"
  | "leadflow";

type ProjectType = "portfolio" | "client";

export type WorkProject = {
  slug: ProjectSlug;
  name: string;
  type: ProjectType;
  client: string;
  featured: boolean;
  year?: string;
  typeLine?: string;
  platform: string;
  overview?: string;
  metadataTitle?: string;
  metadataDescription?: string;
  openGraphTitle?: string;
  sidebarCategory?: string;
  liveLinkLabel?: string;
  spotlight?: boolean;
  facts?: { value: string; label: string }[];
  sidebarFacts?: { value: string; label: string }[];
  kind: "website" | "mobile";
  solutionSlug: ServiceSlug;
  liveUrl?: string;
  services: string[];
  stack: string[];
  category: string;
  summary: string;
  challenge: string;
  approach: string;
  results: string[];
  story?: {
    challenge: { headline: string; points: string[] };
    approach: {
      headline: string;
      steps: { title: string; text: string }[];
    };
    outcome: { headline: string; points: string[] };
    note?: string;
  };
  features?: string[];
  storyTimeline?: { label: string; text?: string }[];
  storyCards?: (
    | { kind: "info"; headline: string; points: string[] }
    | {
      kind: "numbered";
      headline: string;
      items: { title: string; text: string }[];
    }
    | { kind: "check"; headline: string; points: string[] }
  )[];
  cover: WorkArtKey;
  images?: {
    cover?: string;
    mobile?: string;
    gallery?: string[];
    alt?: { cover: string; mobile?: string; gallery?: string[] };
  };
  galleryCaptions?: { title: string; text: string; description?: string }[];
  next: ProjectSlug;
};

export const workPageContent = {
  metadataTitle: "Portfolio: websites and mobile apps",
  introduction:
    "Websites and mobile apps we've designed and built, from restaurant reservations to Bluetooth wearables.",
  metadataDescription:
    "Websites and mobile apps we've designed and built, from restaurant ordering to Bluetooth wearables.",
  cta: {
    eyebrow: "LET'S BUILD SOMETHING",
    title: "Ready to make your business work smarter?",
    text: "Let's talk about what you want to build.",
    buttonLabel: site.callToAction,
    href: "/contact",
  },
  ariaLabels: {
    projects: "Selected projects",
    projectDetails: "Project details",
    projectStory: "Project story",
    projectGallery: "Project gallery",
  },
  projectLabels: {
    type: "Portfolio project",
    category: "Category",
    services: "Services",
    stack: "Technologies",
    projectLink: "Explore project →",
    challenge: "Challenge",
    approach: "Approach",
    results: "Outcome",
    nextProject: "Next project",
    portfolioProject: "Portfolio project",
    featuredProject: "Featured project",
    readCaseStudy: "Read the case study →",
    allWork: "All projects",
    projectOverview: "Project overview",
    servicesBehind: "Services behind this project",
    platform: "Platform",
    year: "Year",
    projectCover: "Project cover",
    projectStory: "Project story",
    liveDemo: "Live demo",
    moreWebsites: "More websites",
    moreMobileApps: "More mobile apps",
    moreProjects: "More projects",
    backToAllWork: "Back to all projects",
    keyFeatures: "Key features",
    whatWeBuilt: "What we built",
  },
  pageHeading: {
    badge: "Our portfolio",
    title: "Projects that speak",
    accent: "louder than words",
  },
  closing: {
    title: "Ready to make your business work smarter?",
    text: "Tell us what you want to build and we'll show you the best way to get there.",
    primaryLabel: site.callToAction,
    secondaryLabel: "Explore services",
    secondaryHref: "/services",
  },
} as const;

export const work: WorkProject[] = [
  {
    slug: "ember-fig",
    name: "Ember & Fig",
    metadataTitle: "Ember & Fig: restaurant website",
    type: "portfolio",
    client: "Portfolio project",
    featured: true,
    spotlight: true,
    platform: "Web",
    facts: [{ value: "4", label: "Pages" }],
    kind: "website",
    solutionSlug: "web-development",
    liveUrl: "https://ember-and-fig.vercel.app/",
    category: "Restaurant website",
    services: ["Web design", "Web development", "Reservation flow"],
    stack: ["Next.js", "React", "TypeScript"],
    summary: "A cinematic, editorial restaurant website with a seasonal menu and a reservation flow.",
    challenge: "A live-fire restaurant needs its atmosphere to come through before guests arrive, along with a menu they can browse and a simple way to request a table.",
    approach: "A cinematic, editorial landing page, a seasonal menu organized by course, a reservation form with validation and a clear confirmation, plus contact details and location. Metadata, sitemap and social previews are set up from the start.",
    results: ["A complete four-page restaurant website (home, menu, reservations, contact), responsive from phone to desktop.", "A portfolio project. The reservation form is a front-end demonstration."],
    story: {
      challenge: {
        headline: "A restaurant's atmosphere has to show up before guests do.",
        points: [
          "Atmosphere must come through online",
          "The menu needs to be easy to browse",
          "Requesting a table should take seconds",
        ],
      },
      approach: {
        headline: "An editorial site built around the table.",
        steps: [
          { title: "Brand-first landing page", text: "Cinematic, editorial typography." },
          { title: "Seasonal menu", text: "Dishes grouped by course and season." },
          { title: "Reservation flow", text: "Validated form with a clear confirmation." },
          { title: "Ready to be found", text: "SEO and social metadata, sitemap, robots." },
        ],
      },
      outcome: {
        headline: "A complete four-page restaurant website.",
        points: [
          "Home, menu, reservations and contact",
          "Responsive from phone to desktop",
          "Reveal animations and polished transitions",
        ],
      },
      note: "Portfolio project. The reservation form is a front-end demonstration.",
    },
    features: [
      "Cinematic landing page with editorial typography",
      "Seasonal menu organized by course",
      "Reservation form with validation and a clear confirmation",
      "Contact and location details",
      "SEO and social metadata, sitemap and robots",
      "Responsive navigation with reveal animations",
    ],
    cover: "EmberFig",
    next: "madang",
    images: {
      cover: "/work/ember-fig/cover.webp",
      mobile: "/work/ember-fig/mobile.webp",
      gallery: [
        "/work/ember-fig/gallery-1.webp",
        "/work/ember-fig/gallery-2.webp",
        "/work/ember-fig/gallery-3.webp",
      ],
    },
    galleryCaptions: [
      { title: "Seasonal menu", text: "Dishes grouped by course and season." },
      { title: "Reservation request", text: "A validated form with a clear confirmation." },
      { title: "Contact and location", text: "Address, hours and map details in one place." },
    ],
  },
  {
    slug: "madang",
    name: "Madang",
    metadataTitle: "Madang: restaurant ordering and booking app",
    metadataDescription:
      "A restaurant app for ordering food and booking tables. Portfolio project built with Flutter; payment is simulated.",
    type: "portfolio",
    client: "Portfolio project",
    featured: true,
    spotlight: true,
    platform: "Android and iOS",
    facts: [{ value: "2", label: "Platforms" }],
    kind: "mobile",
    solutionSlug: "mobile-app-development",
    category: "Restaurant ordering app",
    services: ["Mobile design", "Mobile development", "Authentication and data"],
    stack: ["Flutter", "GetX", "Firebase Auth", "Cloud Firestore"],
    summary: "A restaurant app for ordering food and booking tables.",
    challenge: "Restaurant guests want to browse the menu, order, and reserve a table without calling or queuing.",
    approach: "Email sign-in, onboarding and profiles, categories, recommendations and search, a cart with quantities, checkout with multiple payment options, order history and confirmation, and table browsing and booking. On-device preferences and cached images keep it fast.",
    results: ["A full ordering and table-booking journey for Android and iOS from one codebase, set up for signed Android release builds.", "A portfolio project. Ordering and table booking work end to end; payment is simulated because no payment gateway is connected."],
    story: {
      challenge: {
        headline: "Guests want to order and book without calling or queuing.",
        points: [
          "Browse the menu and order",
          "Reserve a table",
          "Keep track of past orders",
        ],
      },
      approach: {
        headline: "One app for ordering and table booking.",
        steps: [
          { title: "Sign in and profile", text: "Firebase email sign-in and onboarding." },
          { title: "Discover and order", text: "Categories, search, cart and checkout." },
          { title: "Book a table", text: "Browse tables and reserve one." },
          { title: "Stay informed", text: "Order history and confirmation." },
        ],
      },
      outcome: {
        headline: "A full ordering and table-booking journey.",
        points: [
          "Android and iOS from one codebase",
          "Cached images and saved preferences",
          "Set up for signed Android release builds",
        ],
      },
      note: "Portfolio project. Ordering and table booking work end to end; payment is simulated because no payment gateway is connected.",
    },
    features: [
      "Email and password sign-in with Firebase",
      "Onboarding and customer profile",
      "Food categories, recommendations and search",
      "Cart with quantity management",
      "Checkout with multiple payment options (payment simulated)",
      "Order history and order confirmation",
      "Table browsing and booking",
      "Cached images and saved preferences",
    ],
    cover: "ProjectCover",
    next: "wristsync",
    images: {
      cover: "/work/madang/screen-01.webp",
      gallery: [
        "/work/madang/screen-01.webp",
        "/work/madang/screen-02.webp",
        "/work/madang/screen-03.webp",
        "/work/madang/screen-04.webp",
        "/work/madang/screen-05.webp",
        "/work/madang/screen-06.webp",
        "/work/madang/screen-07.webp",
        "/work/madang/screen-08.webp",
        "/work/madang/screen-09.webp",
      ],
    },
    galleryCaptions: [
      {
        title: "Restaurant home",
        text: "Promotions, food and table shortcuts, categories, and recommendations.",
      },
      {
        title: "Browse the menu",
        text: "Search dishes and browse food cards by category.",
      },
      {
        title: "Choose a table",
        text: "Compare available table sizes, seating, and prices.",
      },
      {
        title: "Search results",
        text: "Find a dish by name and review its price and rating.",
      },
      {
        title: "Dish details",
        text: "Choose a meal, adjust its quantity, and add it to the cart.",
      },
      {
        title: "Table options",
        text: "Set a reservation duration and choose additional items.",
      },
      {
        title: "Review your cart",
        text: "Check food, table, extras, and the order total before continuing.",
      },
      {
        title: "Account and preferences",
        text: "Manage payment, cart, language, notifications, and account details.",
      },
      {
        title: "Recent orders",
        text: "Review past orders, their table details, and current status.",
      },
    ],
  },
  {
    slug: "wristsync",
    name: "WristSync",
    metadataTitle: "WristSync: smartwatch companion app",
    type: "portfolio",
    client: "Portfolio project",
    featured: false,
    platform: "Android",
    facts: [
      { value: "3", label: "Architecture layers" },
      { value: "2", label: "Device views" },
    ],
    kind: "mobile",
    solutionSlug: "mobile-app-development",
    category: "Smartwatch companion app",
    services: ["Mobile development", "Bluetooth integration"],
    stack: ["Flutter", "GetX", "flutter_blue_plus", "Clean Architecture"],
    summary: "A smartwatch companion app that handles the full Bluetooth pairing lifecycle.",
    challenge: "Pairing a wearable is where companion apps usually fail: confusing permissions, flaky scans and unclear connection states.",
    approach: "Permission handling for Android 12 and older versions, a live Bluetooth scan sorted by signal strength, device connection with fallback and disconnect monitoring, and two views of each device: name, connection and battery for users, and MAC address, packet size and services for diagnostics. The code is split into presentation, a persistent Bluetooth service and a shared design system.",
    results: ["A complete pairing lifecycle from first launch to disconnect. Bluetooth scanning requires a physical Android device.", "A portfolio project built to demonstrate our approach."],
    story: {
      challenge: {
        headline: "Pairing a wearable is where companion apps fail.",
        points: [
          "Confusing permission prompts",
          "Flaky Bluetooth scans",
          "Unclear connection states",
        ],
      },
      approach: {
        headline: "A complete pairing lifecycle, built to be reliable.",
        steps: [
          { title: "Permissions", text: "Android 12+ and older versions." },
          { title: "Live scan", text: "Devices sorted by signal strength." },
          { title: "Connection", text: "GATT with fallback and disconnect monitoring." },
          { title: "Two device views", text: "User info and system diagnostics." },
        ],
      },
      outcome: {
        headline: "From first launch to a clean disconnect.",
        points: [
          "Disconnect resets the app state safely",
          "Clean Architecture in three layers",
          "Shared design system of reusable components",
        ],
      },
      note: "Portfolio project. Bluetooth scanning requires a physical Android device.",
    },
    features: [
      "Splash and run-once onboarding",
      "Runtime permission handling for Android 12+ and older versions",
      "Live Bluetooth scanning sorted by signal strength",
      "GATT connection with fallback and disconnect monitoring",
      "User view: device name, connection badge and battery",
      "Diagnostics view: MAC address, packet size and services",
      "Clean disconnect that resets app state",
    ],
    cover: "ProjectCover",
    next: "silver-cedar",
    images: {
      cover: "/work/wrist-sync/screen-01.webp",
      gallery: [
        "/work/wrist-sync/screen-01.webp",
        "/work/wrist-sync/screen-02.webp",
        "/work/wrist-sync/screen-03.webp",
        "/work/wrist-sync/screen-04.webp",
        "/work/wrist-sync/screen-05.webp",
        "/work/wrist-sync/screen-06.webp",
        "/work/wrist-sync/screen-07.webp",
        "/work/wrist-sync/screen-08.webp",
        "/work/wrist-sync/screen-09.webp",
        "/work/wrist-sync/screen-10.webp",
      ],
    },
    galleryCaptions: [
      {
        title: "WristSync home",
        text: "Connection status, watch shortcuts, featured faces, and setup tips.",
      },
      {
        title: "Featured watch faces",
        text: "Preview watch-face styles and pairing-related features.",
      },
      {
        title: "Watch face gallery",
        text: "Browse five face designs, including Midnight, Aurora, and Orbit.",
      },
      {
        title: "Appearance settings",
        text: "Choose system, light, or dark appearance for the app.",
      },
      {
        title: "No watches paired",
        text: "An empty collection prompts the user to add a Bluetooth watch.",
      },
      {
        title: "Choose a watch type",
        text: "Select a WristSync, Huawei, or other Bluetooth watch to scan for.",
      },
      {
        title: "Nearby device scan",
        text: "View a discovered WAVE ELITE watch and its signal strength.",
      },
      {
        title: "Connected watch details",
        text: "Check connection and battery status, open diagnostics, or disconnect.",
      },
      {
        title: "Paired watch collection",
        text: "View the connected WAVE ELITE watch and open its details.",
      },
      {
        title: "WristSync launch screen",
        text: "The app splash screen shown while WristSync starts.",
      },
    ],
  },
  {
    slug: "silver-cedar",
    name: "Silver & Cedar",
    metadataTitle: "Silver & Cedar: barbershop website",
    type: "portfolio",
    client: "Portfolio project",
    featured: false,
    platform: "Web",
    facts: [{ value: "4", label: "Service offerings" }],
    kind: "website",
    solutionSlug: "web-development",
    liveUrl: "https://silver-and-cedar.vercel.app/",
    category: "Barbershop website",
    services: ["Web design", "Web development", "Booking experience"],
    stack: ["Next.js", "React", "TypeScript"],
    summary: "A premium barbershop website with transparent pricing and a booking flow.",
    challenge: "A neighborhood barbershop that competes on craft needs a site as considered as the shop itself, one that makes booking a chair easy.",
    approach: "An editorial brand identity, a clear service menu with transparent pricing, and a booking flow where guests choose a service, barber, date and time, with shop details and a contact form close by.",
    results: ["A polished single-page experience that moves visitors from first impression to a booking request.", "A portfolio project. Booking and contact are front-end demonstrations, ready to connect to a booking platform or backend."],
    story: {
      challenge: {
        headline: "A neighborhood barbershop that competes on craft.",
        points: [
          "A brand as considered as the shop",
          "Clear services and honest pricing",
          "Booking a chair without friction",
        ],
      },
      approach: {
        headline: "An editorial identity with booking built in.",
        steps: [
          { title: "Brand identity", text: "Premium, Brooklyn-inspired styling." },
          { title: "Service menu", text: "Haircut, beard trim, shave and bundles." },
          { title: "Transparent pricing", text: "A clean, editorial price list." },
          { title: "Booking dialog", text: "Pick service, barber, date and time." },
        ],
      },
      outcome: {
        headline: "One polished single-page experience.",
        points: [
          "From first impression to booking request",
          "Shop details and a contact form",
          "Responsive across devices",
        ],
      },
      note: "Portfolio project. Booking and contact are front-end demonstrations, ready to connect to a booking platform or backend.",
    },
    features: [
      "Hero with clear brand positioning and booking calls to action",
      "Service cards for haircut, beard trim, shave and bundles",
      "Transparent pricing list",
      "Booking modal: service, barber, date and time",
      "Shop details with address, hours and contact",
      "Contact form with a confirmation flow",
    ],
    cover: "ProjectCover",
    next: "travel",
    images: {
      cover: "/work/silver-cedar/cover.webp",
      mobile: "/work/silver-cedar/mobile.webp",
      gallery: [
        "/work/silver-cedar/gallery-1.webp",
        "/work/silver-cedar/gallery-2.webp",
        "/work/silver-cedar/gallery-3.webp",
      ],
    },
    galleryCaptions: [
      { title: "Services and pricing", text: "Transparent prices for every service." },
      { title: "Booking dialog", text: "Pick a service, barber, date and time." },
      { title: "Shop details", text: "Address, hours and a contact form." },
    ],
  },
  {
    slug: "travel",
    name: "Travel",
    metadataTitle: "Travel: travel booking website",
    type: "portfolio",
    client: "Portfolio project",
    featured: false,
    platform: "Web",
    facts: [
      { value: "8", label: "Destinations" },
      { value: "4", label: "Trip categories" },
    ],
    kind: "website",
    solutionSlug: "web-development",
    liveUrl: "https://aptaflux-travel.vercel.app/",
    category: "Travel website",
    services: ["Web design", "Web development", "Booking-request flow"],
    stack: ["Next.js", "React", "CSS"],
    summary: "A travel website that takes visitors from inspiration to a booking request.",
    challenge: "Travelers want inspiration and a clear next step: where to go, for how long, and roughly what it costs.",
    approach: "A full-width hero with destination, date and traveler search; eight destinations filterable by mountain, coast, city and jungle, with trip lengths and starting prices; and a booking-request dialog with date validation, a guest selector and an estimated total, followed by a confirmation summary. Journal and newsletter sections support discovery.",
    results: ["A complete discovery-to-request flow in one responsive site.", "A portfolio project. Requests are stored in the browser for demonstration; payments, availability and email would connect to booking services in production."],
    story: {
      challenge: {
        headline: "Travelers want inspiration and a clear next step.",
        points: [
          "Where to go",
          "For how long",
          "Roughly what it costs",
        ],
      },
      approach: {
        headline: "From search to a booking request in one flow.",
        steps: [
          { title: "Search hero", text: "Destination, date and traveler search." },
          { title: "Curated destinations", text: "Eight trips across four categories." },
          { title: "Booking request", text: "Dates, guests and an estimated total." },
          { title: "Confirmation", text: "A reference number and trip summary." },
        ],
      },
      outcome: {
        headline: "Discovery and request in a single site.",
        points: [
          "Filtering with date-range validation",
          "Journal and newsletter for inspiration",
          "Reveal animations with reduced-motion support",
        ],
      },
      note: "Portfolio project. Requests are stored in the browser for demonstration; payments, availability and email would connect to booking services in production.",
    },
    features: [
      "Full-width hero with destination, date and traveler search",
      "Eight curated destinations across mountain, coast, city and jungle",
      "Destination filtering with date-range validation",
      "Booking-request dialog with guest selector and estimated total",
      "Confirmation with a request reference and trip summary",
      "Experiences, journal and newsletter sections",
      "Reveal animations with reduced-motion support",
    ],
    cover: "ProjectCover",
    next: "gymnestic",
    images: {
      cover: "/work/travel/cover.webp",
      mobile: "/work/travel/mobile.webp",
      gallery: [
        "/work/travel/gallery-1.webp",
        "/work/travel/gallery-2.webp",
        "/work/travel/gallery-3.webp",
      ],
    },
    galleryCaptions: [
      { title: "Destination grid", text: "Eight destinations, filterable by category." },
      { title: "Booking request", text: "Dates, travelers and an estimated total." },
      { title: "Confirmation", text: "A reference number and trip summary." },
    ],
  },
  {
    slug: "gymnestic",
    name: "Gymnestic",
    metadataTitle: "Gymnestic: fitness app",
    metadataDescription:
      "A fitness app that keeps training, goals and progress in one place. Portfolio project built with Flutter.",
    type: "portfolio",
    client: "Portfolio project",
    featured: false,
    platform: "Android and iOS",
    facts: [
      { value: "8", label: "Feature modules" },
      { value: "3", label: "Account flows" },
    ],
    kind: "mobile",
    solutionSlug: "mobile-app-development",
    category: "Fitness app",
    services: ["Mobile design", "Mobile development", "Authentication and data"],
    stack: ["Flutter", "GetX", "Firebase Auth", "Cloud Firestore", "FL Chart"],
    summary: "A fitness app that keeps training, goals and progress in one place.",
    challenge: "Fitness apps lose people when tracking feels like work. Users need a clear plan for today and visible progress over time.",
    approach: "A guided first-run flow, sign-up, login and password reset, a personalized dashboard of programs, daily goal checklists, progress charts, a profile, and articles on healthier habits, all in a dark design with red accents.",
    results: ["A complete training companion in a single dark-mode experience, with accounts and data stored in Firebase.", "A portfolio project built to demonstrate our approach."],
    story: {
      challenge: {
        headline: "Tracking fitness shouldn't feel like work.",
        points: [
          "A clear plan for today",
          "Visible progress over time",
          "Habits that stick",
        ],
      },
      approach: {
        headline: "Plan, track and learn in one dark-mode app.",
        steps: [
          { title: "Guided onboarding", text: "A first-run flow for new users." },
          { title: "Daily plan", text: "Programs and goal checklists." },
          { title: "Progress insights", text: "Charts and weekly metrics." },
          { title: "Learn and improve", text: "Articles on healthier habits." },
        ],
      },
      outcome: {
        headline: "A training companion in a single app.",
        points: [
          "Login, sign-up and password reset",
          "Accounts and data stored in Firebase",
          "A custom dark design with red accents",
        ],
      },
      note: "Portfolio project built to demonstrate our approach.",
    },
    features: [
      "Guided onboarding for first-time users",
      "Sign-up, login and password reset with Firebase",
      "Personalized dashboard with programs",
      "Daily goal checklists and workout progress",
      "Performance insights with charts and weekly metrics",
      "Profile management",
      "Fitness articles for healthier habits",
      "Dark design system with red accents",
    ],
    cover: "ProjectCover",
    next: "ember-fig",
    images: {
      cover: "/work/gymnestic/screen-01.webp",
      gallery: [
        "/work/gymnestic/screen-01.webp",
        "/work/gymnestic/screen-02.webp",
        "/work/gymnestic/screen-03.webp",
        "/work/gymnestic/screen-04.webp",
        "/work/gymnestic/screen-05.webp",
        "/work/gymnestic/screen-06.webp",
        "/work/gymnestic/screen-07.webp",
        "/work/gymnestic/screen-08.webp",
      ],
    },
    galleryCaptions: [
      {
        title: "Fitness dashboard",
        text: "Review activity metrics and choose a training program.",
      },
      {
        title: "Welcome onboarding",
        text: "An introductory training message with a prompt to continue.",
      },
      {
        title: "Create an account",
        text: "Enter a name, email, and password to sign up.",
      },
      {
        title: "Daily training goals",
        text: "Track workout tasks and calorie targets for a training program.",
      },
      {
        title: "Fitness articles",
        text: "Browse recommended stories on training, health, and nutrition.",
      },
      {
        title: "Article detail",
        text: "Read a fitness story, save it, and see community reactions.",
      },
      {
        title: "Profile and skills",
        text: "Review profile information, skill tags, and completion progress.",
      },
      {
        title: "Building progress",
        text: "Track activity completion, calories, and weekly monitoring metrics.",
      },
    ],
  },
  {
    slug: "leadflow",
    name: "LeadFlow",
    type: "portfolio",
    client: "Portfolio project",
    featured: true,
    platform: "Web",
    kind: "website",
    solutionSlug: "business-automation",
    liveUrl: "https://aptaflux-lead-flow.vercel.app",
    liveLinkLabel: "Live demo",
    category: "Automation",
    sidebarCategory: "Business automation",
    services: [
      "Workflow automation",
      "Email notifications",
      "Pipeline dashboard",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Resend", "Vercel"],
    summary:
      "A business automation system that saves, routes and follows up every customer inquiry.",
    overview:
      "LeadFlow shows how a service business can stop losing inquiries. A customer sends a request through a simple form, and the system saves it, assigns it to the right person, emails them and follows up when nothing happens. We built it around a cleaning company to show the full flow.",
    challenge:
      "Small service businesses lose work in the gaps. An inquiry arrives, nobody owns it, and a quote goes unanswered.",
    approach:
      "Every inquiry gets an owner, a stage and a deadline, and the system watches the deadlines.",
    results: [
      "The form is live to try. The dashboard is private, so this page shows it in screenshots.",
    ],
    storyTimeline: [
      {
        label: "Problem",
      },
      {
        label: "Approach",
      },
      {
        label: "Build",
      },
      {
        label: "Outcome",
      },
    ],
    storyCards: [
      {
        kind: "info",
        headline: "Inquiries get lost between people.",
        points: [
          "Nobody is sure who owns an inquiry",
          "Quotes go unanswered",
          "Follow-ups depend on someone remembering",
        ],
      },
      {
        kind: "numbered",
        headline: "Every inquiry gets an owner and a deadline.",
        items: [
          { title: "Owner", text: "Each service has a named person" },
          { title: "Stage", text: "Five stages from New to Booked" },
          { title: "Deadline", text: "The system watches the clock" },
          {
            title: "Record",
            text: "Every email is logged, so nothing is sent twice",
          },
        ],
      },
      {
        kind: "numbered",
        headline: "A form, a pipeline and automatic emails.",
        items: [
          { title: "Public form", text: "Validated, with spam protection" },
          {
            title: "Private dashboard",
            text: "Password-protected pipeline board",
          },
          { title: "Database", text: "Supabase stores every inquiry" },
          {
            title: "Emails",
            text: "Resend sends them, a daily job follows up",
          },
        ],
      },
      {
        kind: "check",
        headline: "A working system you can try.",
        points: [
          "Live form anyone can submit",
          "Private dashboard, shown in screenshots",
          "Reminders and follow-ups sent only once",
        ],
      },
    ],
    features: [
      "Inquiry form with clear validation and spam protection",
      "Every inquiry saved and assigned to the right person",
      "Instant email to the team with a link to the inquiry",
      "Pipeline board from New to Booked",
      "Reminder when an inquiry waits more than 24 hours",
      "Automatic quote follow-up after 3 days",
    ],
    metadataTitle: "LeadFlow: inquiry follow-up automation",
    metadataDescription:
      "A business automation system that saves, routes and follows up every customer inquiry.",
    openGraphTitle: "LeadFlow",
    cover: "ProjectCover",
    next: "ember-fig",
    images: {
      cover: "/work/leadflow/cover.webp",
      mobile: "/work/leadflow/mobile.webp",
      gallery: [
        "/work/leadflow/gallery-1.webp",
        "/work/leadflow/gallery-2.webp",
        "/work/leadflow/gallery-3.webp",
      ],
      alt: {
        cover: "LeadFlow pipeline board showing inquiries by stage.",
        mobile: "LeadFlow inquiry form displayed on a mobile phone.",
        gallery: [
          "LeadFlow inquiry form for submitting a cleaning request.",
          "LeadFlow inquiry activity showing updates to a cleaning inquiry.",
          "LeadFlow confirmation screen after an inquiry is submitted.",
        ],
      },
    },
    galleryCaptions: [
      {
        title: "Inquiry form",
        text: "A customer inquiry form for Cedar & Co.",
      },
      {
        title: "Inquiry activity",
        text: "Activity history for an inquiry in the pipeline.",
      },
      {
        title: "Confirmation",
        text: "Confirmation after an inquiry is submitted.",
      },
    ],
  },
];
