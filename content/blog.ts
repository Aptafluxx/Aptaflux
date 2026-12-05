export type BlogCategory = "Websites" | "Apps" | "Process";

export type BlogBlock =
  | { type: "h2" | "h3" | "p" | "quote"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  date: string;
  updated?: string;
  solution: "conversion-engine" | "business-automation" | "digital-platforms";
  draft: boolean;
  blocks: BlogBlock[];
};

const allPosts: BlogPost[] = [
  {
    slug: "what-affects-the-cost-of-a-business-website",
    title: "What affects the cost of a business website",
    description:
      "The factors that move the price of a business website, from page count to integrations, and what to settle before you ask any agency for a quote.",
    category: "Websites",
    date: "2026-12-05",
    solution: "conversion-engine",
    draft: false,
    blocks: [
      {
        type: "p",
        text: "Two business websites can look alike and still cost very different amounts to build. The price follows the work behind the pages, not the number of screens you see. Knowing what drives that work helps you compare quotes fairly and decide what to include first.",
      },
      { type: "h2", text: "Why there is no single price" },
      {
        type: "p",
        text: "A website is a bundle of decisions: how many page types, how much custom design, what it connects to, who writes the content, and what support you want afterwards. Change any one of them and the effort changes with it. That is why we don’t publish a price without a scope. A number without a scope is a guess.",
      },
      {
        type: "p",
        text: "What we can do is show you the factors that move the price, so you can ask better questions and read any quote with confidence.",
      },
      { type: "h2", text: "The factors that move the price" },
      { type: "h3", text: "Pages and templates" },
      {
        type: "p",
        text: "Count templates, not pages. Ten service pages that share one layout are far less work than ten pages that each need their own design. When you plan, group your pages by type: home, service, article, contact, and so on.",
      },
      { type: "h3", text: "Content and images" },
      {
        type: "p",
        text: "Someone has to write the copy and supply the photos. If you provide them, the project is simpler. If we help with structure and wording, that is additional work to plan for. Late content is also the most common reason a project slips, so decide early who owns it.",
      },
      { type: "h3", text: "Design" },
      {
        type: "p",
        text: "A site built on a simple, proven layout is quicker than one with a fully custom visual identity, custom illustrations or unusual interactions. Neither is wrong. The question is how much the extra design will help your visitors do what you want them to do.",
      },
      { type: "h3", text: "Functionality and integrations" },
      {
        type: "p",
        text: "A contact form is simple. Online booking, payments, member areas, multiple languages or a connection to your CRM, calendar or email tool each add real work, because each one has to be built, connected and tested.",
      },
      { type: "h3", text: "Editing after launch" },
      {
        type: "p",
        text: "If you want to change text and images yourself, the site needs a way to do that. Setting it up well takes time, but it saves you from asking for help every time a price or an opening hour changes.",
      },
      { type: "h3", text: "Speed, accessibility and search basics" },
      {
        type: "p",
        text: "A fast, readable, well-structured site is better for visitors and easier for search engines to understand. We treat these as part of the build, not an extra. Be careful with anyone who promises search rankings: nobody can honestly guarantee them.",
      },
      { type: "h3", text: "Timeline and revisions" },
      {
        type: "p",
        text: "A tight deadline can raise the effort, and so can an open-ended number of revision rounds. Agreeing how many rounds are included keeps the project predictable for both sides.",
      },
      { type: "h3", text: "After launch" },
      {
        type: "p",
        text: "Hosting, domain renewals, updates and fixes continue after launch. Ask what is included and what is optional, so the cost of ownership is not a surprise.",
      },
      {
        type: "callout",
        title: "A low quote is not always a smaller scope",
        text: "If one quote is far below the others, compare what is left out: content, testing, analytics, revisions or support after launch. The difference is often in the scope, not the efficiency.",
      },
      { type: "h2", text: "What to settle before you ask for a quote" },
      {
        type: "ul",
        items: [
          "The goal of the site: more inquiries, bookings, sales, or something else.",
          "The page types you think you need, with one example you like for each.",
          "Who provides the text and images.",
          "What the site must connect to, such as a booking tool, payment provider or email list.",
          "Who will edit the site after launch.",
          "Your target launch date, and the reason behind it.",
        ],
      },
      { type: "h2", text: "How we handle it" },
      {
        type: "p",
        text: "We start with a written scope, so you know what is included before work begins. Anything outside it is agreed in writing before we do it. If you want to see how an engagement runs from the first call, our Conversion Engine solution explains the steps.",
      },
    ],
  },
  {
    slug: "restaurant-website-or-app",
    title: "Restaurant website or app: which do you actually need?",
    description:
      "A website, an app, or both? How to choose for a restaurant that wants online ordering or table booking, with Madang as a worked example.",
    category: "Apps",
    date: "2026-12-04",
    solution: "digital-platforms",
    draft: false,
    blocks: [
      {
        type: "p",
        text: "Restaurant owners often ask for an app when a website would do the job, and sometimes the reverse. The right answer depends on what your customers want to do and how often they come back.",
      },
      { type: "h2", text: "Start with what the customer wants to do" },
      {
        type: "p",
        text: "Before choosing a format, list the things people actually do with a restaurant online:",
      },
      {
        type: "ul",
        items: [
          "Find you: check the menu, opening hours and location.",
          "Book a table.",
          "Order food for pickup or delivery.",
          "Come back regularly and reorder their usual.",
        ],
      },
      {
        type: "p",
        text: "The first two work well on a website. The last one is where an app can start to earn its place.",
      },
      { type: "h2", text: "When a website is enough" },
      {
        type: "p",
        text: "Most first-time customers find a restaurant through search or a map, and they won’t download an app to read a menu. A website needs no installation, works on every phone, and can be shared with a single link. A site with a clear menu, opening hours, a booking form and an obvious way to contact you covers the needs of many small restaurants, and it is usually the quicker place to start.",
      },
      { type: "h2", text: "When an app makes sense" },
      {
        type: "p",
        text: "An app pays off when customers return often and want speed: saved orders, order status, notifications and loyalty features. It can also give your staff a better way to manage bookings and orders. The trade-off is that people have to install it, and you take on app store publishing and regular updates. If most of your customers are one-time visitors, that effort is hard to justify.",
      },
      { type: "h2", text: "A worked example: Madang" },
      {
        type: "p",
        text: "Madang is one of our portfolio projects, built to show how this can work. It is a Flutter mobile app for restaurant ordering and table booking. It is a portfolio project, not client work, and its payment step is simulated, while the ordering and booking flows are real.",
      },
      {
        type: "p",
        text: "What it shows is the value of keeping everything in one place. A customer can browse the menu, place an order and book a table without switching between tools, and the restaurant gets one flow to manage instead of three.",
      },
      { type: "h2", text: "A practical way to decide" },
      {
        type: "ol",
        items: [
          "Write down the three things your customers do most.",
          "Check whether each one can be done well on a website.",
          "If most can, build the website first.",
          "Add an app later, once repeat ordering shows it is worth it.",
        ],
      },
      {
        type: "callout",
        title: "Both is a valid answer",
        text: "Many restaurants start with a website that takes bookings, then add an app when regular customers justify it. Plan the menu and content so they can be reused instead of rebuilt.",
      },
      { type: "h2", text: "Questions to ask any agency" },
      {
        type: "ul",
        items: [
          "Who updates the menu and prices, and how?",
          "Where do orders and bookings arrive, and how will your team see them?",
          "Which payment provider is used, and what does it cost to run?",
          "Who owns the code, the domain and the app store accounts?",
          "What support is included after launch?",
        ],
      },
      { type: "h2", text: "Where to go from here" },
      {
        type: "p",
        text: "If you are weighing a website against an app for your own restaurant or business, tell us what your customers do most and we will help you choose a starting point. Our Digital Operations Platform solution covers apps and portals built around how your business runs.",
      },
    ],
  },
  {
    slug: "what-to-prepare-before-you-hire-a-web-agency",
    title: "What to prepare before you hire a web agency",
    description:
      "A checklist to complete before contacting a web agency: goals, content, examples, budget range and decision makers. Better briefs get better proposals.",
    category: "Process",
    date: "2026-12-03",
    solution: "conversion-engine",
    draft: false,
    blocks: [
      {
        type: "p",
        text: "The first conversation with an agency goes much better when you arrive with a few answers ready. You don’t need a formal brief. You need enough clarity for the agency to propose something realistic instead of guessing. This checklist covers what helps most.",
      },
      { type: "h2", text: "Decide what the site must achieve" },
      {
        type: "p",
        text: "Pick the one or two outcomes that matter most: more inquiries, more bookings, online sales, or clearer information for existing customers. Everything else in the project, from layout to features, should support those outcomes. If everything is a priority, the agency can’t tell what to protect when trade-offs come up.",
      },
      { type: "h2", text: "Gather what you already have" },
      {
        type: "ul",
        items: [
          "Your logo, brand colours and fonts, if you have them.",
          "Photos, product images and any existing copy.",
          "Access to your domain and current hosting, if you have a site already.",
          "Links to your social profiles and any listings you want to connect.",
        ],
      },
      { type: "h2", text: "Collect examples, and say why" },
      {
        type: "p",
        text: "Save three to five websites you like and one or two you don’t. For each, note what you like about it: the layout, the tone, how easy it is to find things. Reasons are more useful than links, because they tell the agency what you value rather than what you copied.",
      },
      { type: "h2", text: "Be honest about your budget range" },
      {
        type: "p",
        text: "Sharing a range is not a trap. It lets the agency propose something that fits instead of something you can’t afford. A good agency will tell you what is realistic in that range and what to leave for a later phase.",
      },
      { type: "h2", text: "Name the decision makers" },
      {
        type: "p",
        text: "Decide who gives the final yes, who gives feedback, and who is the main contact. Projects slow down when feedback arrives from five people who disagree. One point of contact with clear authority keeps things moving.",
      },
      { type: "h2", text: "Know your deadline and the reason for it" },
      {
        type: "p",
        text: "A launch date tied to a real event, such as an opening or a campaign, is useful information. A date chosen at random may be flexible. Telling the agency which one it is helps them plan the work honestly.",
      },
      { type: "h2", text: "Think about life after launch" },
      {
        type: "p",
        text: "Who will update the site, and how often? Do you want ongoing support, or will you handle it yourself? You don’t need final answers, but having an opinion makes the proposal more accurate.",
      },
      {
        type: "callout",
        title: "You don’t need all of it",
        text: "If all you have is a goal and a rough idea, that is enough to start a conversation. A good agency will help you fill in the rest. The checklist simply makes the first call faster and the proposal sharper.",
      },
      { type: "h2", text: "What a good agency should give you back" },
      {
        type: "ul",
        items: [
          "A written scope that says what is included and what is not.",
          "A clear list of what they need from you, and when.",
          "A way to preview the work while it is being built.",
          "Clarity on who owns the code, the domain and the accounts.",
          "An agreed way to handle changes along the way.",
        ],
      },
      { type: "h2", text: "Warning signs" },
      {
        type: "ul",
        items: [
          "A price with no scope behind it.",
          "A promise of guaranteed search rankings.",
          "No preview before launch.",
          "Vague answers about who owns what once the project is done.",
        ],
      },
      { type: "h2", text: "Ready to talk?" },
      {
        type: "p",
        text: "When you have even half of this ready, get in touch and we will take it from there. Our Conversion Engine solution is built for businesses that want a website that brings in more inquiries and bookings.",
      },
    ],
  },
];

export const posts = allPosts
  .filter((post) => !post.draft)
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export function getPost(slug: string) {
  return allPosts.find((post) => post.slug === slug);
}

export function getRelated(slug: string, count = 2) {
  return posts.filter((post) => post.slug !== slug).slice(0, count);
}

export function readingTime(post: BlogPost) {
  const text = post.blocks
    .map((block) => {
      if ("text" in block) {
        return "title" in block ? `${block.title} ${block.text}` : block.text;
      }

      return block.items.join(" ");
    })
    .join(" ");
  const wordCount = text.match(/\S+/g)?.length ?? 0;

  return Math.max(1, Math.ceil(wordCount / 200));
}
