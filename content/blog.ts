import type { ServiceSlug } from "@/content/serviceCatalog";

export type BlogCategory = "Websites" | "Apps" | "Process";

export type BlogBlock =
  | { type: "h2" | "h3" | "p" | "quote"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  category: BlogCategory;
  date: string;
  updated?: string;
  solution: ServiceSlug;
  draft: boolean;
  blocks: BlogBlock[];
};

const allPosts: BlogPost[] = [
  {
    slug: "restaurant-website-or-app",
    title: "Restaurant website or app: which do you actually need?",
    seoTitle: "Restaurant website or app: which do you need?",
    description:
      "A website, an app, or both? How to choose for a restaurant that wants online ordering or table booking, with Madang as a worked example.",
    category: "Apps",
    date: "2026-12-06",
    solution: "mobile-app-development",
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
        text: "Many first-time customers find a restaurant through search or a map, and they won’t download an app just to read a menu. A website needs no installation, works on every phone and can be shared with a single link. A site with a clear menu, opening hours, a booking form and an obvious way to contact you covers the needs of many small restaurants, and it is usually the quicker place to start.",
      },
      { type: "h2", text: "When an app makes sense" },
      {
        type: "p",
        text: "An app pays off when customers return often and want speed: saved orders, order status, notifications and loyalty features. It can also give your staff a better way to manage bookings and orders. The trade-off is that people have to install it, and you take on app store publishing and regular updates. If most of your customers are one-time visitors, that effort is hard to justify.",
      },
      { type: "h2", text: "A worked example: Madang" },
      {
        type: "p",
        text: "Madang is one of our portfolio projects, built to show how this can work. It is a Flutter mobile app for restaurant ordering and table booking. It is a portfolio project, not client work. Its payment step is simulated, while the ordering and booking flows are real.",
      },
      {
        type: "p",
        text: "What it shows is how much simpler things get when ordering and booking live in one app. A customer can place an order and book a table without switching between separate tools.",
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
        text: "If you are weighing a website against an app for your own restaurant or business, tell us what your customers do most and we will talk through a sensible starting point. Our Mobile App Development service covers apps built around how your business runs.",
      },
    ],
  },
  {
    slug: "what-to-prepare-before-you-hire-a-web-agency",
    title: "What to prepare before you hire a web agency",
    description:
      "A checklist to complete before contacting a web agency: goals, content, examples, budget range and decision makers. Better briefs get better proposals.",
    category: "Process",
    date: "2026-12-06",
    solution: "web-development",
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
          "Your logo, brand colors and fonts, if you have them.",
          "Photos, product images and any existing text.",
          "Access to your domain and current hosting, if you already have a site.",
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
        text: "Decide who gives the final yes, who gives feedback and who is the main contact. Projects slow down when feedback arrives from five people who disagree. One point of contact with clear authority keeps things moving.",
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
        text: "If all you have is a goal and a rough idea, that is enough to start a conversation. The checklist simply makes the first call faster and the proposal sharper.",
      },
      { type: "h2", text: "What a good agency should give you back" },
      {
        type: "ul",
        items: [
          "A written scope that says what is included and what is not.",
          "A clear list of what they need from you, and when.",
          "Preview links, so you can see the work while it is being built.",
          "Clarity on who owns the code, the domain and the accounts.",
          "An agreed way to handle changes along the way, in writing.",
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
        text: "When you have even half of this ready, get in touch and we will take it from there. Everything in the list above is how we work. To see how an engagement runs, read about our Website Development service, which is built for businesses that want a website that brings in more inquiries and bookings.",
      },
    ],
  },
  {
    slug: "what-affects-the-cost-of-a-business-website",
    title: "What affects the cost of a business website",
    description:
      "What moves the price of a business website, from pages and content to integrations, and what to settle before you ask any agency for a quote.",
    category: "Websites",
    date: "2026-12-07",
    solution: "web-development",
    draft: false,
    blocks: [
      {
        type: "p",
        text: "Two business websites can look alike and still cost very different amounts to build. The price follows the work behind the pages, not the number of screens you see. Once you know what drives that work, you can compare quotes fairly and decide what to include first.",
      },
      { type: "h2", text: "Why there is no single price" },
      {
        type: "p",
        text: "A website is a bundle of decisions: how many page types, how much custom design, what it connects to, who provides the content, and what support you want afterwards. Change one and the effort changes with it. That is why we don’t publish a price without a scope. A number without a scope is a guess.",
      },
      {
        type: "p",
        text: "What we can do is show you the factors that move the price, so you can ask better questions and read any quote with confidence.",
      },
      { type: "h2", text: "The factors that move the price" },
      { type: "h3", text: "Pages and templates" },
      {
        type: "p",
        text: "Count templates, not pages. Ten service pages that share one layout are far less work than ten pages that each need their own design. When you plan, group your pages by type: home, service, article, contact and so on.",
      },
      { type: "h3", text: "Content and images" },
      {
        type: "p",
        text: "Someone has to write the text and supply the photos. If you have them ready, the project moves faster. Late content is the most common reason a project slips, so decide early who owns it and by when.",
      },
      { type: "h3", text: "Design" },
      {
        type: "p",
        text: "A site built on a simple, proven layout is quicker than one with a fully custom visual identity, custom illustrations or unusual interactions. Neither is wrong. The question is whether the extra design helps your visitors do what you want them to do.",
      },
      { type: "h3", text: "Functionality and integrations" },
      {
        type: "p",
        text: "A contact form is simple. Online booking, payments, member areas, several languages or a connection to your calendar or email tool each add real work, because each one has to be built, connected and tested.",
      },
      { type: "h3", text: "Editing after launch" },
      {
        type: "p",
        text: "If you want to change text and images yourself, ask how that will work before the build starts. Whether you edit it yourself or ask for help changes how the site is built, so it belongs in the scope.",
      },
      { type: "h3", text: "Speed, accessibility and search basics" },
      {
        type: "p",
        text: "A fast, readable, well-structured site is better for visitors and easier for search engines to understand. We treat these as part of the build, not an extra. Be careful with anyone who promises search rankings: nobody can honestly guarantee them.",
      },
      { type: "h3", text: "Timeline and revisions" },
      {
        type: "p",
        text: "A tight deadline can raise the effort, and so can an open-ended number of revision rounds. Ask how many rounds a quote includes, so the project stays predictable for both sides.",
      },
      { type: "h3", text: "After launch" },
      {
        type: "p",
        text: "Hosting, domain renewals, updates and fixes continue after launch. Ask what is included and what is optional, so the cost of ownership is not a surprise.",
      },
      {
        type: "callout",
        title: "A low quote is not always a smaller scope",
        text: "If one quote is far below the others, compare what is left out: content, testing, revisions, handover or support after launch. The difference is often in the scope, not the efficiency.",
      },
      { type: "h2", text: "What to settle before you ask for a quote" },
      {
        type: "ul",
        items: [
          "The goal of the site: more inquiries, bookings, sales or something else.",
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
        text: "We start with a written scope, so you know what is included before work begins. Anything outside it is agreed in writing before we do it. You get preview links while we build, and you keep the code and accounts when we hand over. To see how an engagement runs from the first call, read about our Website Development service.",
      },
    ],
  },
  {
    slug: "do-i-need-a-website-if-i-have-instagram",
    title: "Do you still need a website if your business is on Instagram?",
    seoTitle: "Do you need a website if you have Instagram?",
    description:
      "Social media is a good start, but a website gives you something you own. Here is what each one does for a business, and when a simple site is enough.",
    category: "Websites",
    date: "2026-12-09",
    solution: "web-development",
    draft: false,
    blocks: [
      {
        type: "p",
        text: "Many small businesses start on Instagram or Facebook, and for good reason: it is free, quick and full of people. So when someone suggests a website, the fair question is whether you really need one. The short answer is that social media and a website do different jobs, and the strongest setup uses both.",
      },
      { type: "h2", text: "What social media does well" },
      {
        type: "p",
        text: "Social platforms are the easiest place to start. You can post in minutes, show your day-to-day work, answer questions and stay in front of people who already follow you. For many businesses, this is where customers first notice them.",
      },
      { type: "h2", text: "Where social media falls short" },
      {
        type: "ul",
        items: [
          "You don’t own the audience. The platform decides who sees your posts, and it can change its rules or limit your account at any time.",
          "It is harder to find. Someone searching for a service in your area will often land on a website before a social profile.",
          "Information gets buried. Prices, opening hours, the address and how to book end up scattered across old posts and comments.",
          "Booking and inquiries are clumsy. Direct messages are easy to miss and hard to organise.",
          "It can be a weaker first impression for careful buyers, who often want a proper place to check details before they get in touch.",
        ],
      },
      { type: "h2", text: "What a website gives you" },
      {
        type: "p",
        text: "A website is a place that belongs to you. It has one address that doesn’t change, shows your services and contact details clearly, and can take inquiries or bookings straight into your inbox. It is also the one place where you decide what visitors see first.",
      },
      { type: "h2", text: "You don’t need a big website" },
      {
        type: "p",
        text: "Many businesses only need one well-built page to begin with: who you are, what you offer, where you are, and how to contact or book you. You can add pages later as the business grows. Starting small is better than waiting until everything is perfect.",
      },
      {
        type: "callout",
        title: "Use both, and connect them",
        text: "Let social media attract attention and show your work. Let the website be the home base that everything points to, and link each one to the other.",
      },
      { type: "h2", text: "What to put on a first website" },
      {
        type: "ul",
        items: [
          "One clear sentence on what you do and who it is for.",
          "Your main services, in plain words.",
          "Where you are and when you are open, if that applies.",
          "Real photos of your work, not generic ones.",
          "A simple way to get in touch or book.",
          "Links to your social profiles.",
          "A short list of answers to the questions customers ask most.",
        ],
      },
      { type: "h2", text: "Where to go from here" },
      {
        type: "p",
        text: "If you are not sure what your first website should include, tell us what you sell and how customers find you today, and we will suggest a starting point. Our Website Development service is built around turning visitors into inquiries and bookings.",
      },
    ],
  },
  {
    slug: "flutter-or-native-for-your-first-app",
    title: "Flutter or native: which should you choose for your first app?",
    seoTitle: "Flutter or native for your first app?",
    description:
      "Cross-platform or native? A plain-language comparison of Flutter and native iOS and Android apps, and how to choose for a first business app.",
    category: "Apps",
    date: "2026-12-28",
    solution: "mobile-app-development",
    draft: false,
    blocks: [
      {
        type: "p",
        text: "If you are planning a mobile app, someone will soon ask whether you want it “native” or “cross-platform”. The words sound technical, but the decision is practical: it affects how much you build, how fast you can launch and how easy the app is to maintain.",
      },
      { type: "h2", text: "What the words mean" },
      {
        type: "p",
        text: "A native app is written separately for each platform: one version for iPhone and iPad, another for Android. A cross-platform app is built once and runs on both. Flutter is a popular cross-platform framework from Google, and it is what we use for our mobile projects.",
      },
      { type: "h2", text: "When Flutter is a good fit" },
      {
        type: "ul",
        items: [
          "You want your app on both iPhone and Android.",
          "You want to launch and learn from real users before investing more.",
          "Your app is mostly screens, forms, lists, bookings, orders, accounts and notifications.",
          "You would rather maintain one codebase than two.",
        ],
      },
      {
        type: "p",
        text: "Because the app is built once, new features and fixes reach both platforms together. That keeps the app consistent and makes later changes simpler to plan.",
      },
      { type: "h2", text: "When native is worth considering" },
      {
        type: "ul",
        items: [
          "Your app depends heavily on the newest features of one platform.",
          "You need very specialised hardware or system-level access.",
          "You are building something where the last bit of platform-specific polish is the whole point, such as a demanding game or a camera tool.",
        ],
      },
      {
        type: "p",
        text: "For these cases, writing for one platform can give you more direct control. The cost is that supporting both platforms means building and maintaining two apps.",
      },
      { type: "h2", text: "What most business apps actually need" },
      {
        type: "p",
        text: "Most first business apps are ordering, booking, customer account or internal tools. They need clear screens, reliable data and good notifications, not exotic hardware. For that kind of app, a cross-platform approach is usually a sensible default.",
      },
      {
        type: "callout",
        title: "Start from the user, not the tool",
        text: "The framework is a means, not a goal. Decide what people must be able to do in the app first, then pick the approach that delivers it with the least complexity.",
      },
      { type: "h2", text: "A worked example: WristSync" },
      {
        type: "p",
        text: "WristSync is one of our portfolio projects, built in Flutter. It is a companion app for a Bluetooth smartwatch, so it has to talk to a device over Bluetooth Low Energy. It is a portfolio project, not client work, and it shows that Flutter can handle device connections as well as ordinary screens.",
      },
      { type: "h2", text: "Questions to ask before you decide" },
      {
        type: "ul",
        items: [
          "Which platforms do your customers use, and do you need both from day one?",
          "Does the app need anything beyond standard phone features?",
          "Who will maintain the app after launch, and how often will it change?",
          "Who owns the code and the App Store and Google Play accounts?",
          "What happens when the platforms release new versions?",
        ],
      },
      { type: "h2", text: "Where to go from here" },
      {
        type: "p",
        text: "Publishing to the App Store and Google Play also involves developer accounts and review steps on both platforms. If you are weighing a first app, tell us what it needs to do and we will help you choose a starting approach. Our Mobile App Development service covers apps built around how your business runs.",
      },
    ],
  },
  {
    slug: "wordpress-or-custom-website",
    title: "WordPress or a custom-built website: how to choose",
    description:
      "WordPress and custom-coded websites both work well in the right situation. Here is how to decide based on your content, your team and your plans.",
    category: "Websites",
    date: "2026-11-30",
    solution: "web-development",
    draft: true,
    blocks: [
      {
        type: "p",
        text: "“Should I use WordPress?” is one of the most common questions people ask before building a site. It is a fair question, because WordPress is widely used and well known. The honest answer is that it depends on what you need, and neither option is better for everyone.",
      },
      { type: "h2", text: "What each option is" },
      {
        type: "p",
        text: "WordPress is a content management system. You install it, choose a theme, add plugins for features, and edit your pages through an admin area. A custom-built website is written in code for your specific needs, usually with a modern framework, and content is managed in whatever way is set up for you.",
      },
      { type: "h2", text: "When WordPress is a good choice" },
      {
        type: "ul",
        items: [
          "You publish a lot of content, such as articles, news or listings, and several people will edit it.",
          "You want to start quickly using an existing theme.",
          "The features you need are common ones that plugins already cover.",
          "You have someone who is comfortable looking after updates.",
        ],
      },
      { type: "h2", text: "When a custom build is a good choice" },
      {
        type: "ul",
        items: [
          "You want a specific design and behaviour that a theme would fight against.",
          "You need features built around your own process, such as a custom booking flow or an account area.",
          "You want to keep the site lean, with only the code it actually needs.",
          "You would rather not manage a growing set of plugins.",
        ],
      },
      { type: "h2", text: "The costs people forget" },
      {
        type: "p",
        text: "With WordPress, the software, theme and plugins all need regular updates, and an out-of-date plugin is a common weak point. Someone has to own that routine. With a custom build, there are fewer moving parts to update, but changes to the design or features go through a developer, so the cost shows up there instead.",
      },
      {
        type: "callout",
        title: "Neither is better in general",
        text: "A well-built WordPress site beats a rushed custom one, and the other way round. What matters is the fit between the tool, your content and the people who will look after the site.",
      },
      { type: "h2", text: "Questions that decide it" },
      {
        type: "ol",
        items: [
          "Who will edit the content, and how often?",
          "Do you need anything a standard plugin can’t reasonably do?",
          "Who will handle updates and backups after launch?",
          "How important is it that the site is fast and tightly controlled?",
          "Where do you expect the site to be in two years?",
        ],
      },
      { type: "h2", text: "How we think about it" },
      {
        type: "p",
        text: "We build custom-coded sites, so we are not neutral on this one. But the right answer for you is the one that fits your situation. If a content-heavy site run by a large team is what you need, say so when you contact us and we will tell you honestly whether a custom build makes sense. Our Website Development service is the one for sites built to bring in inquiries and bookings.",
      },
    ],
  },
  {
    slug: "domain-hosting-and-dns-explained",
    title: "Domain, hosting and DNS explained in plain language",
    description:
      "What a domain, hosting and DNS each do, how they fit together, and the one thing every business owner should check: who owns the domain.",
    category: "Websites",
    date: "2026-11-29",
    solution: "web-development",
    draft: true,
    blocks: [
      {
        type: "p",
        text: "When you set up a website, three technical words come up almost immediately: domain, hosting and DNS. They are easy to mix up, and mixing them up can cost you control of your own website. Here is what each one means and how they fit together.",
      },
      { type: "h2", text: "The domain: your address" },
      {
        type: "p",
        text: "A domain is the address people type to reach you, like yourbusiness.com. You don’t buy it forever. You register it through a company called a registrar, usually for a year at a time, and you renew it to keep it.",
      },
      { type: "h2", text: "Hosting: where the site lives" },
      {
        type: "p",
        text: "Hosting is the service that stores your website’s files and delivers them to visitors. If the domain is the street address, hosting is the building. You can change your hosting without changing your domain, and the other way round.",
      },
      { type: "h2", text: "DNS: the directory that connects them" },
      {
        type: "p",
        text: "DNS stands for Domain Name System. It is a directory that tells the internet which host to send a visitor to when they type your domain. It also holds the settings that direct your email. You usually only touch it when you connect a domain to a new host or set up business email.",
      },
      { type: "h2", text: "What about the padlock and https?" },
      {
        type: "p",
        text: "The padlock in the browser means the connection is encrypted, which uses a certificate. Most modern hosts provide this automatically. Visitors expect it, and browsers warn people away from sites without it, so it is a basic requirement, not an extra.",
      },
      { type: "h2", text: "The one thing to check: who owns the domain" },
      {
        type: "p",
        text: "The domain should be registered in your name, with your email address as the owner contact. If a designer or agency registers it in their own account and later disappears, getting it back can be slow and stressful. It is a simple thing to check at the start and a painful thing to fix later.",
      },
      {
        type: "callout",
        title: "Keep a list of your accounts",
        text: "Write down where your domain is registered, where the site is hosted, and which email is on each account. Keep it somewhere safe, and make sure the logins are yours.",
      },
      { type: "h2", text: "A short checklist" },
      {
        type: "ul",
        items: [
          "Domain registered in your name, with your own contact email.",
          "Auto-renew on, and a payment method that won’t expire unnoticed.",
          "Hosting account in your name, or a clear written agreement about who owns it.",
          "Business email set up on your domain, not a free address.",
          "Logins stored safely, not just in one person’s head.",
        ],
      },
      { type: "h2", text: "How we handle it" },
      {
        type: "p",
        text: "We believe you should own your code and your accounts. When we build a site, we set things up so that the domain and hosting belong to you, and we explain each step as we go. Our Website Development service describes how a project starts, including what we need from you.",
      },
    ],
  },
  {
    slug: "why-is-my-website-slow",
    title: "Why is my website slow? Common causes and what to check",
    description:
      "A slow website loses visitors. Here are the most common causes, a free way to test your site, and what to fix first.",
    category: "Websites",
    date: "2026-11-28",
    solution: "web-development",
    draft: true,
    blocks: [
      {
        type: "p",
        text: "If your website feels slow, visitors notice it too, and many won’t wait. Speed also shapes how professional the site feels. The good news is that slow sites usually have a small number of common causes, and many of them can be found with a free test.",
      },
      { type: "h2", text: "First, measure it" },
      {
        type: "p",
        text: "Run your address through Google’s free PageSpeed Insights tool. It tests your page on a simulated phone and on desktop, and lists the specific things slowing it down. Test on your phone too, using mobile data rather than your office Wi-Fi, because that is how many of your visitors will see it.",
      },
      { type: "h2", text: "The most common causes" },
      { type: "h3", text: "Images that are too large" },
      {
        type: "p",
        text: "This is the most frequent cause. A photo straight from a camera or phone can be many times larger than it needs to be. Resizing images to the size they are shown at, and using a modern format such as WebP, often makes the biggest difference for the least work.",
      },
      { type: "h3", text: "Too many plugins or scripts" },
      {
        type: "p",
        text: "Each plugin, tracking script, chat widget or font adds something the browser has to download and run. Over time, sites collect more than they need. Remove anything you no longer use, and question whether each remaining one is worth its weight.",
      },
      { type: "h3", text: "Slow or crowded hosting" },
      {
        type: "p",
        text: "Very cheap hosting can mean your site shares limited resources with many others. If your pages respond slowly even when they are light, the host may be the bottleneck.",
      },
      { type: "h3", text: "No caching or content delivery" },
      {
        type: "p",
        text: "Caching stores ready-made copies of pages so they don’t need to be rebuilt for every visitor. A content delivery network serves your files from locations closer to the visitor. Many hosts offer both, but they are not always switched on.",
      },
      { type: "h3", text: "Heavy design features" },
      {
        type: "p",
        text: "Large background videos, sliders, animations and many different fonts all add weight. They are worth it only if they help your visitors do something.",
      },
      {
        type: "callout",
        title: "Fix the biggest thing first",
        text: "PageSpeed Insights ranks what to fix. Start at the top of the list. One oversized image or script is often worth more than a dozen small tweaks.",
      },
      { type: "h2", text: "What speed will and won’t do" },
      {
        type: "p",
        text: "A faster site is better for visitors, and search engines consider the experience a page provides as one signal among many. But speed alone won’t fix unclear content, and no one can honestly promise search rankings. Treat speed as part of doing the basics well.",
      },
      { type: "h2", text: "A quick checklist" },
      {
        type: "ol",
        items: [
          "Test your page in PageSpeed Insights.",
          "Resize and compress your images.",
          "Remove plugins and scripts you don’t use.",
          "Check that caching is turned on.",
          "Re-test and compare.",
        ],
      },
      { type: "h2", text: "When to rebuild rather than patch" },
      {
        type: "p",
        text: "Sometimes a site is slow because of how it was built, and patching only goes so far. If you have fixed the obvious problems and it is still slow, it may be time to talk about a rebuild. We treat speed and search basics as part of every build, and our Website Development service explains how we approach it.",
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
