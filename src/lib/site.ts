/*
  Site-wide settings. Change contact details, prices and the client list here,
  not in the page components. Anything marked CHECK still needs confirming.
*/

export const site = {
  name: "Chandler Media",
  url: "https://chandlermedia.co.uk",
  tagline: "The case study team for fintech, financial services and B2B tech.",
  description:
    "Case study films for fintech, financial services and B2B tech brands. One customer interview becomes a hero film, social cut-downs, sales snippets, stills and a written case study.",

  // CHECK: which address should enquiries go to? (The old site used both jack@ and katie@.)
  email: "jack@chandlermedia.co.uk",

  // CHECK: Calendly / Cal.com / HubSpot link for the 15-minute call.
  // Until it's set, "Book a call" buttons open an email.
  bookingUrl:
    "mailto:jack@chandlermedia.co.uk?subject=Booking%20a%2015-minute%20call%20with%20Chandler%20Media",

  // CHECK: set to true once the prices in `plans` are confirmed.
  // Until then, prices only show on local and preview builds, not the live site.
  pricesConfirmed: false,

  // CHECK: the old link pointed at the LinkedIn admin dashboard, which visitors can't open.
  linkedinUrl: "https://www.linkedin.com/company/35681739/",

  // CHECK: company number for the footer.
  companyNumber: "",

  // CHECK: the silent looping clip behind the homepage headline. Upload a short
  // MP4 (10-20 seconds, no sound, under 8 MB) to Cloudflare R2 and paste its URL
  // here. Until then the hero shows a slowly moving still.
  heroLoop: "" as string,
  heroPoster: "/stills/company-watch.jpg",

  showreel: {
    youtubeId: "BzWvN3N8Yjg",
    start: 11,
    // CHECK: a custom poster frame would look sharper than YouTube's thumbnail.
    poster: "/stills/showreel.jpg" as string | undefined,
  },
};

/*
  Draft mode. Locally (SHOW_DRAFTS=1) and on Vercel preview builds, CHECK
  tags and unconfirmed copy are visible so nothing gets forgotten. On the live
  site they are hidden, along with anything that is still a placeholder.
*/
export const showDrafts =
  process.env.SHOW_DRAFTS === "1" || process.env.VERCEL_ENV === "preview";

export const showPrices = site.pricesConfirmed || showDrafts;

/*
  Pages that exist. Links to anything else are hidden on the live site, so
  visitors never hit a 404. Add each page here as it's built.
*/
export const livePages = ["/", "/case-studies"];

export const isLive = (href: string) =>
  showDrafts || livePages.some((p) => href === p || href.startsWith(p + "#") || href.startsWith(p + "?"));

/** The sector filter on /case-studies appears once there are this many films. */
export const MIN_CASE_STUDIES_FOR_FILTER = 6;

const allNav = [
  { href: "/case-studies", label: "Case studies" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export const nav = allNav.filter((item) => isLive(item.href));

/*
  Prices are per case study, excluding VAT. CHECK: all prices are placeholders.
*/
export const plans = [
  {
    id: "single",
    kicker: "One take",
    name: "Single case study",
    price: 2750,
    unit: "per case study",
    films: 1,
    summary: "Try us with one customer story.",
    points: ["The full kit, start to finish", "One customer, one complete story"],
  },
  {
    id: "six",
    kicker: "The series",
    name: "6-month programme",
    price: 2400,
    unit: "per case study",
    films: 6,
    summary: "Six case studies, one a month, billed monthly.",
    points: ["A steady flow of proof for sales", "Save £350 on every case study"],
    featured: true,
  },
  {
    id: "twelve",
    kicker: "The full season",
    name: "12-month programme",
    price: 2200,
    unit: "per case study",
    films: 12,
    summary: "Twelve case studies, one a month, billed monthly.",
    points: ["A year of customer stories", "Save £550 on every case study"],
  },
];

/*
  Client logos. Files live in /public/logos and are single-colour PNGs.
  CHECK: logos still needed for CFA UK, Roma Finance and BuyAssociation.
  CHECK: should Tenzo, ClearCourse and Shopline stay?
*/
export const clients = [
  { name: "Company Watch", logo: "/logos/companywatch.png", width: 479 },
  { name: "Maven", logo: "/logos/maven.png", width: 411 },
  { name: "Lightspeed", logo: "/logos/lightspeed.png", width: 349 },
  { name: "Lanware", logo: "/logos/lanware.png", width: 301 },
  { name: "Tenzo", logo: "/logos/tenzo.png", width: 253 },
  { name: "ClearCourse", logo: "/logos/clearcourse.png", width: 457 },
  { name: "Shopline", logo: "/logos/shopline.png", width: 500 },
];

export const formatPrice = (n: number) =>
  "£" + n.toLocaleString("en-GB", { maximumFractionDigits: 0 });
