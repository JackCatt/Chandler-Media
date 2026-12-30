/*
  Site-wide settings. Change contact details, ways to buy and the client list here,
  not in the page components. Anything marked CHECK still needs confirming.
*/

import type { Film } from "./film";

export type DeckItem = Film & {
  still: string;
  position: string;
  name: string;
  detail: string;
  title: string;
  /** Where to go if there is no film to play yet. */
  href?: string;
};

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

  // CHECK: the old link pointed at the LinkedIn admin dashboard, which visitors can't open.
  linkedinUrl: "https://www.linkedin.com/company/35681739/",

  // CHECK: company number for the footer.
  companyNumber: "",

  /*
    The fanned cards at the top of the homepage. The first one starts in the
    middle. "position" is which part of the still to keep in the tall crop.
  */
  deck: [
    { still: "/stills/showreel.jpg", position: "70% 50%", name: "Lightspeed", detail: "Fintech and payments", title: "Real customers, telling their own stories.", youtubeId: "BzWvN3N8Yjg", start: 11 },
    { still: "/stills/tenzo.jpg", position: "18% 50%", name: "Tenzo", detail: "Restaurant analytics", title: "Tenzo on film", vimeo: "1258648793" },
    // CHECK: this file is named "main draft 03" on Vimeo. Is it the final version?
    { still: "/stills/foodop.jpg", position: "50% 50%", name: "FoodOp", detail: "Food tech", title: "An introduction to FoodOp", vimeo: "1258646583" },
    { still: "/stills/company-watch.jpg", position: "58% 50%", name: "Company Watch", detail: "Financial services", title: "Thought leadership on film", youtubeId: "aGqoYMRGuCw", start: 0 },
    { still: "/stills/red-dog.jpg", position: "50% 50%", name: "Lightspeed", detail: "Red Dog Saloon", title: "Lightspeed at Red Dog Saloon", vimeo: "1258646103" },
    { still: "/stills/maven.jpg", position: "36% 50%", name: "Maven", detail: "Investment", title: "Putting investment to work", vimeo: "1258646599" },
  ] as DeckItem[],
};

/*
  Draft mode. Locally (SHOW_DRAFTS=1) and on Vercel preview builds, CHECK
  tags and unconfirmed copy are visible so nothing gets forgotten. On the live
  site they are hidden, along with anything that is still a placeholder.
*/
export const showDrafts =
  process.env.SHOW_DRAFTS === "1" || process.env.VERCEL_ENV === "preview";

/*
  Pages that exist. Links to anything else are hidden on the live site, so
  visitors never hit a 404. Add each page here as it's built.
*/
// "/case-studies" (the Work page) is hidden while it's being built. Add it back
// here to bring back the page and every link to it.
export const livePages = ["/", "/how-it-works"];

export const isLive = (href: string) =>
  showDrafts || livePages.some((p) => href === p || href.startsWith(p + "#") || href.startsWith(p + "?"));

/** The sector filter on /case-studies appears once there are this many films. */
export const MIN_CASE_STUDIES_FOR_FILTER = 6;

const allNav = [
  { href: "/case-studies", label: "Case studies" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/programmes", label: "Programmes" },
  { href: "/about", label: "About" },
];

export const nav = allNav.filter((item) => isLive(item.href));

/*
  Ways to buy. The site deliberately shows no prices: the call is where
  pricing is discussed.
*/
export const plans = [
  {
    id: "single",
    name: "Single case study",
    summary: "One customer story, with the full kit.",
    points: ["Everything in the spec", "A good way to start"],
    cta: "Start with one",
  },
  {
    id: "six",
    name: "6-month programme",
    summary: "Six case studies, one a month, billed monthly.",
    points: ["A steady flow of proof for sales", "A lower rate per case study"],
    cta: "Talk about a programme",
    featured: true,
  },
  {
    id: "twelve",
    name: "12-month programme",
    summary: "Twelve case studies, one a month, billed monthly.",
    points: ["A year of customer stories", "Our best rate per case study"],
    cta: "Talk about a programme",
  },
];

/* Reviews at the foot of the homepage, word for word as they were left.
   "highlights" are the phrases to light up: they must match the quote exactly. */
export const reviews = [
  {
    quote:
      "I previously worked with Chandler Media on a large corporate video project - I found the team dedicated, very friendly and incredibly talented. Was so happy with the result I\u2019ll be using them again very soon in my new role. Would 100% recommend for any business project.",
    name: "Rebecca Prince-Ward",
    highlights: ["dedicated, very friendly and incredibly talented", "Would 100% recommend"],
  },
  {
    quote:
      "Katie and her incredible team have provided us with numerous videos of our beautiful venue, parklands, and team videos for the past few years. The end product is always beautifully captured, well represented of what we have requested, and to an incredibly high standard. Always a quick turn around, and quick response over phone and email. We would highly recommend Chandler Media for all video content.",
    name: "Olivia Dibden",
    highlights: ["always beautifully captured", "an incredibly high standard", "Always a quick turn around"],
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
  { name: "FoodOp", logo: "/logos/foodop.png", width: 385 },
];
