import type { IconName } from "./icons";

/**
 * Starter content. Anything saved in the admin dashboard overrides it.
 * It also keeps the public site readable if the database is unreachable.
 */

export const settingsDefaults = {
  businessName: "Performance Graphics Ink Inc.",
  brandName: "PG INK",
  phone: "647-227-7677",
  email: "pginktoronto@gmail.com",
  website: "https://pgink.ca",
  serviceArea: "Mobile and out-of-town installation available by arrangement.",
  logo: "/logo.svg",
  logoLight: "/logo-light.svg",
  favicon: "/favicon.svg",
  facebook: "",
  instagram: "",
  linkedin: "",
  youtube: "",
  mobileBar: true,
  footerText:
    "Canadian sign manufacturing, printing and professional installation. 23 years of industry experience and a 3M Preferred Installer.",
  seoSuffix: "PG INK",
  seoDescription:
    "Fleet lettering, wall murals, storefront graphics, window films, wide-format printing and professional installation from Performance Graphics Ink Inc.",
  seoImage: "/images/og-image.jpg",
  /** Private: removed before settings reach public pages. */
  notificationEmail: "",
  sendAcknowledgement: false,
};
export type SettingsValues = typeof settingsDefaults;
export type PublicSettings = Omit<SettingsValues, "notificationEmail" | "sendAcknowledgement">;

const icon = (name: IconName): string => name;

const home = {
  hero: {
    heading: "Graphics That Make an Impact.",
    highlight: "Impact.",
    text: "Fleet lettering, wall murals, wide-format printing and professional installation.",
    primaryLabel: "Request a Quote",
    secondaryLabel: "Explore Services",
    trust: ["23 Years of Experience", "3M Preferred Installer"],
    imageDesktop: "/images/hero-desktop.webp",
    imageMobile: "/images/hero-mobile.webp",
    imageAlt:
      "White commercial van with cyan, magenta, yellow and black vinyl graphics inside a printing workshop",
  },
  trust: {
    visible: true,
    items: [
      {
        icon: icon("calendar"),
        title: "23 Years of Experience",
        text: "Extensive industry experience delivering professional graphics and signage solutions.",
      },
      {
        icon: icon("truck"),
        title: "Mobile Service Available",
        text: "Professional installation services at your location, including out-of-town projects.",
      },
      {
        icon: icon("layers"),
        title: "Professional Installation",
        text: "Attention to detail, precision and quality workmanship.",
      },
    ],
  },
  featured: {
    visible: true,
    heading: "Built to Make Your Brand Stand Out",
    highlight: "Stand Out",
    text: "Custom graphic solutions for vehicles, interiors, storefronts and more.",
    buttonLabel: "View All Services",
  },
  about: {
    visible: true,
    heading: "Precision. Experience. Performance.",
    text: "Performance Graphics Ink Inc. is a Canadian sign manufacturing, printing and installation company with 23 years of industry experience. We specialize in fleet vehicle lettering, interior wall murals, storefront graphics and professional installation services.\n\nAs a 3M Preferred Installer, we work with direct customers, trade partners and out-of-town businesses requiring experienced installation support.",
    buttonLabel: "Learn More About Us",
    image: "/images/about-installer.webp",
    imageAlt: "Installer smoothing cyan and magenta vinyl onto a white van with a squeegee",
  },
  solutions: {
    visible: true,
    heading: "Complete Graphics Solutions",
    highlight: "Graphics Solutions",
    text: "From the printer to the finished install, one team handles the work.",
    items: [
      {
        icon: icon("printer"),
        title: "Wide-format printing",
        text: "Large-format graphics for businesses, sign companies and trade clients.",
        serviceSlug: "wide-format-printing",
      },
      {
        icon: icon("layers"),
        title: "Trade printing and laminating",
        text: "Production support when your shop needs extra capacity.",
        serviceSlug: "trade-printing-laminating",
      },
      {
        icon: icon("sun"),
        title: "Residential and commercial window tinting",
        text: "Options for privacy, glare reduction and light control.",
        serviceSlug: "window-tinting",
      },
      {
        icon: icon("shield"),
        title: "Security film",
        text: "Professionally applied film for residential and commercial glass.",
        serviceSlug: "security-film",
      },
      {
        icon: icon("frame"),
        title: "Decorative window frosting",
        text: "Privacy and branding for partitions, doors and meeting rooms.",
        serviceSlug: "window-frosting",
      },
      {
        icon: icon("map-pin"),
        title: "Mobile and out-of-town installation",
        text: "We come to your site and travel for suitable projects.",
        serviceSlug: "mobile-installation",
      },
    ],
  },
  why: {
    visible: true,
    heading: "Why Choose PG INK?",
    highlight: "PG INK?",
    text: "For customers and sign companies who need the finished result to look right.",
    statValue: "23",
    statLabel: "years of industry experience",
    items: [
      { title: "3M Preferred Installer", text: "Experienced application of vehicle, wall and window films." },
      { title: "Professional workmanship", text: "Careful preparation, clean edges and accurate placement." },
      { title: "Mobile installation", text: "We install at your shop, office, storefront or yard." },
      { title: "Direct and trade support", text: "We work for end customers and alongside other sign companies." },
      { title: "Out-of-town availability", text: "We travel for suitable projects, by arrangement." },
      { title: "Custom graphics and printing", text: "Printed and prepared to suit your surface, space and brand." },
    ],
  },
  showcase: {
    visible: true,
    heading: "Project Showcase",
    highlight: "Showcase",
    text: "A look at the types of graphics we produce and install.",
  },
  process: {
    visible: true,
    heading: "Our Process",
    highlight: "Process",
    text: "Four steps from first message to finished install.",
    items: [
      {
        icon: icon("clipboard"),
        title: "Request a Quote",
        text: "Send us the basics: what you need, where it goes and any reference images.",
      },
      {
        icon: icon("message"),
        title: "Discuss Your Requirements",
        text: "We review sizes, surfaces, materials and timing with you.",
      },
      {
        icon: icon("printer"),
        title: "Graphics Production and Preparation",
        text: "Your graphics are printed, finished and prepared for installation.",
      },
      {
        icon: icon("wrench"),
        title: "Professional Installation",
        text: "We install on site or at an agreed location and review the result with you.",
      },
    ],
  },
  testimonials: {
    visible: true,
    heading: "What Customers Say",
    highlight: "Customers Say",
    buttonLabel: "View All Testimonials",
    emptyHeading: "Worked with us?",
    emptyText: "We would like to hear how your project went. Reviews are published after approval.",
    emptyButtonLabel: "Share Your Experience",
  },
  cta: {
    visible: true,
    heading: "Ready to Bring Your Brand to Life?",
    text: "Get a custom quote for your graphics, signage or installation project.",
    buttonLabel: "Request a Quote",
  },
};

const about = {
  banner: {
    heading: "About Performance Graphics Ink Inc.",
    text: "Sign manufacturing, printing and professional installation.",
    image: "/images/about-banner.webp",
  },
  intro: {
    visible: true,
    heading: "Independently owned. Hands-on for 23 years.",
    highlight: "Hands-on for 23 years.",
    text: "Performance Graphics Ink Inc. is an independently owned sign manufacturing and installation business with 23 years of experience.\n\nWe specialize in fleet vehicle lettering, interior wall murals, trade printing and professional installation. Some customers come to us with a finished design, others with a vehicle and an idea. We help both get to a clean, professional result.\n\nSign and printing companies can also bring us in when they need an experienced installer, including for projects outside their area.",
    image: "/images/about-workshop.webp",
    imageAlt: "Bright print workshop with a wide-format printer, work tables and shelves of coloured vinyl",
  },
  expertise: {
    visible: true,
    heading: "Experience and Expertise",
    highlight: "Expertise",
    items: [
      { icon: icon("calendar"), title: "23 years in the industry", text: "Long experience with vehicles, walls, windows and storefronts." },
      { icon: icon("award"), title: "3M Preferred Installer", text: "Experienced installation support for customers and trade partners." },
      { icon: icon("building"), title: "Commercial and residential", text: "Graphics and films for workplaces, retail spaces and homes." },
      { icon: icon("handshake"), title: "Direct and trade services", text: "Work with us directly or bring us in as your install team." },
      { icon: icon("truck"), title: "Mobile installation", text: "We bring the tools and the team to your location." },
      { icon: icon("map-pin"), title: "Out-of-town projects", text: "Travel is available for suitable projects, by arrangement." },
    ],
  },
  clients: {
    visible: true,
    heading: "Who We Work With",
    highlight: "Work With",
    text: "One vehicle or a full fleet, a single window or a complete interior.",
    items: [
      "Small businesses",
      "Commercial fleets",
      "Retail businesses",
      "Offices",
      "Residential customers",
      "Sign companies",
      "Printing companies",
      "Out-of-town trade partners",
    ],
  },
  cta: {
    visible: true,
    heading: "Let's Bring Your Next Project to Life.",
    text: "Tell us what you have in mind and we will prepare a custom quote.",
    buttonLabel: "Request a Quote",
  },
};

const services = {
  banner: {
    heading: "Graphics, Printing and Installation Services",
    text: "Vehicles, walls, windows and storefronts, produced and installed by one experienced team.",
    image: "/images/services-banner.webp",
  },
  cta: {
    visible: true,
    heading: "Tell Us What You Need",
    text: "Choose a service and your quote request will open with it already filled in.",
    buttonLabel: "Start My Quote",
  },
};

const testimonials = {
  banner: {
    heading: "Customer Testimonials",
    text: "Feedback from customers and trade partners we have worked with.",
    image: "/images/testimonials-banner.webp",
  },
  list: {
    emptyHeading: "No reviews published yet",
    emptyText: "We only publish genuine, approved feedback. If we have completed work for you, please leave the first review.",
  },
  form: {
    visible: true,
    heading: "Submit a Review",
    highlight: "Review",
    text: "Your feedback helps other businesses choose with confidence. Every review is read and approved before it appears here.",
  },
};

const contact = {
  banner: {
    heading: "Request a Quote",
    text: "Share a few details about your project and we will get back to you.",
    image: "/images/contact-banner.webp",
  },
  details: {
    heading: "Talk to PG INK",
    text: "Prefer to talk it through? Call or email us directly.",
  },
  form: {
    heading: "Project details",
    text: "Fields marked with an asterisk are required.",
    successHeading: "Thank you. Your request has been received.",
    successText: "We will review the details and contact you using your preferred method.",
  },
};

const privacy = {
  banner: {
    heading: "Privacy Policy",
    text: "How we handle the information you share with us.",
  },
  body: {
    items: [
      {
        title: "Information we collect",
        text: "When you request a quote we collect your name, company name if provided, email address, phone number, project location, project description and any reference image you attach. When you submit a review we collect your name, email address, review and any optional details you include.",
      },
      {
        title: "How we use it",
        text: "We use quote details to respond to you, prepare a quote and carry out requested work. Reviews are read by our team and published only after approval. Your email address is never published with a review. We do not sell personal information.",
      },
      {
        title: "Where it is stored",
        text: "Information is stored in a hosted database and may be processed by our website hosting and email providers, which may operate outside your province or country. Reference images attached to a quote request are private and available only to authorized staff.",
      },
      {
        title: "Cookies",
        text: "This website does not use advertising or analytics cookies. A secure sign-in cookie is used only for staff who access the administration area. To prevent abuse, we keep a temporary, scrambled record of the network address used to submit a form.",
      },
      {
        title: "Your choices",
        text: "You can ask to see, correct or delete the personal information we hold about you by contacting us using the details on our Contact page.",
      },
    ],
  },
};

export const pageDefaults = { home, about, services, testimonials, contact, privacy };
export type PageContent = typeof pageDefaults;
export type PageSlug = keyof PageContent;

export const seoDefaults: Record<PageSlug, { title: string; description: string }> = {
  home: {
    title: "Vehicle Lettering, Wall Murals, Signs and Installation",
    description:
      "Performance Graphics Ink Inc. delivers fleet lettering, wall murals, storefront graphics, window films and printing. 23 years of experience. 3M Preferred Installer.",
  },
  about: {
    title: "About Performance Graphics Ink Inc.",
    description:
      "An independently owned Canadian sign manufacturing and installation company with 23 years of experience in fleet lettering, wall murals and trade printing.",
  },
  services: {
    title: "Fleet Graphics, Murals, Window Film and Printing",
    description:
      "Fleet vehicle lettering, interior wall murals, storefront lettering, window tinting, frosting, security film, wide-format printing and mobile installation.",
  },
  testimonials: {
    title: "Customer Testimonials",
    description: "Read approved customer reviews of PG INK graphics, printing and installation, or submit your own.",
  },
  contact: {
    title: "Contact and Quote Requests",
    description:
      "Request a custom quote from PG INK for vehicle graphics, wall murals, signage, window film or installation. Call 647-227-7677.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How Performance Graphics Ink Inc. collects, uses and protects the information you submit on this website.",
  },
};

export type ServiceItem = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  benefitsHeading: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  cardTitle: string;
  order: number;
  published: boolean;
  featured: boolean;
};

type ServiceSeed = Omit<ServiceItem, "order" | "published" | "featured" | "cardTitle" | "benefitsHeading"> &
  Partial<ServiceItem>;
const service = (order: number, s: ServiceSeed): ServiceItem => ({
  order,
  published: true,
  featured: false,
  cardTitle: "",
  benefitsHeading: "Included",
  ...s,
});

export const serviceDefaults: ServiceItem[] = [
  service(1, {
    slug: "fleet-vehicle-lettering",
    title: "Fleet Vehicle Lettering",
    summary: "Professional, durable graphics that turn your vehicles into moving brand assets.",
    description:
      "Professional commercial vehicle lettering and fleet graphics designed to increase brand visibility. We keep logos, contact details and colours consistent from the first vehicle to the last, so your fleet reads as one company on the road.",
    benefitsHeading: "Suitable for",
    benefits: ["Commercial vans", "Trucks", "Company vehicles", "Fleet branding", "Vehicle decals and lettering"],
    image: "/images/fleet-lettering.webp",
    imageAlt: "Three white cargo vans with matching cyan, magenta and yellow graphics",
    featured: true,
  }),
  service(2, {
    slug: "interior-wall-murals",
    title: "Interior Wall Murals",
    summary: "Custom-printed murals that bring your space and brand to life.",
    description:
      "Custom printed graphics that transform commercial and residential interior spaces. Use a full wall to welcome visitors, define a department or give a plain room some character.",
    benefitsHeading: "Popular uses",
    benefits: ["Office wall murals", "Retail wall graphics", "Branded interiors", "Decorative wall graphics"],
    image: "/images/wall-murals.webp",
    imageAlt: "Reception lounge with a full-wall printed mural of a city skyline and bold colour shapes",
    featured: true,
  }),
  service(3, {
    slug: "storefront-lettering",
    title: "Storefront Lettering",
    summary: "Bold, professional branding for your business location.",
    description:
      "Professional storefront graphics that help businesses improve visibility and present a consistent brand identity. Make it easy for customers to find you, recognize you and know when you have something new to offer.",
    benefits: ["Storefront lettering", "Window graphics", "Business branding", "Promotional graphics"],
    image: "/images/storefront-lettering.webp",
    imageAlt: "Dark storefront with a dimensional sign and colourful window graphics",
    featured: true,
  }),
  service(4, {
    slug: "window-frosting",
    title: "Decorative Window Frosting",
    cardTitle: "Window Films",
    summary: "Privacy, branding and light control solutions for any space.",
    description:
      "Custom decorative and privacy frosting that lets in natural light while softening the view. Choose full coverage, bands, patterns or cut-out logos.",
    benefitsHeading: "Suitable for",
    benefits: ["Office partitions", "Glass doors", "Meeting rooms", "Commercial windows", "Residential glass"],
    image: "/images/window-frosting.webp",
    imageAlt: "Glass meeting room with diagonal bands of frosted privacy film",
    featured: true,
  }),
  service(5, {
    slug: "window-tinting",
    title: "Residential and Commercial Window Tinting",
    summary: "Window tinting for homes and commercial properties.",
    description:
      "Window tinting solutions for homes and commercial properties, with options for privacy, glare reduction and light control. We help you choose a film that suits the glass, the room and the look you want.",
    benefitsHeading: "Key benefits",
    benefits: ["Privacy options", "Glare reduction", "Light control", "Homes, offices and retail"],
    image: "/images/window-tinting.webp",
    imageAlt: "Installer applying tinted film to an office window with a squeegee",
  }),
  service(6, {
    slug: "security-film",
    title: "Security Film",
    summary: "Professional application of security window films.",
    description:
      "Professional application of security window films on residential and commercial glass. Film selection depends on your glass, frames and goals, so we review the site and explain the options before quoting.",
    benefitsHeading: "What to expect",
    benefits: ["Glass and site review", "Film options explained", "Professional application", "Residential and commercial glass"],
    image: "/images/security-film.webp",
    imageAlt: "Installer applying clear security film to a glass entrance door",
  }),
  service(7, {
    slug: "wide-format-printing",
    title: "Wide-Format Printing",
    summary: "Large-format printing for businesses, sign companies and trade clients.",
    description:
      "Professional large-format printing for businesses, signage companies and trade clients. Send print-ready artwork or talk to us about what the finished piece needs to do.",
    benefitsHeading: "Common projects",
    benefits: ["Vehicle graphics", "Wall graphics", "Window graphics", "Signs and promotional graphics"],
    image: "/images/wide-format-printing.webp",
    imageAlt: "Wide-format printer producing a colourful graphic",
  }),
  service(8, {
    slug: "trade-printing-laminating",
    title: "Trade Printing and Laminating",
    summary: "Printing and laminating support for trade partners.",
    description:
      "Printing and laminating services for trade partners and businesses requiring graphics production support. Use us for overflow work, larger jobs or finishing you would rather not handle in-house.",
    benefitsHeading: "Key benefits",
    benefits: ["Production support for sign companies", "Printing and laminating together", "Graphics prepared for installation", "Installation available"],
    image: "/images/trade-laminating.webp",
    imageAlt: "Laminating machine applying clear film to a colourful print",
  }),
  service(9, {
    slug: "mobile-installation",
    title: "Mobile and Out-of-Town Installation",
    summary: "Installation at your location, with travel for suitable projects.",
    description:
      "PG INK offers mobile installation and is willing to travel out of town for suitable projects. If your company is looking for a 3M Preferred Installer, we can support you on location, whether you supply the graphics or need us to produce them.",
    benefitsHeading: "Key benefits",
    benefits: ["On-site installation", "Out-of-town travel by arrangement", "Support for sign and print companies", "3M Preferred Installer"],
    image: "/images/mobile-installation.webp",
    imageAlt: "Installer applying vinyl graphics to a pickup truck outside a commercial building",
  }),
];

export type GalleryEntry = {
  title: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  illustrative: boolean;
  order: number;
  published: boolean;
};

const gallery = (
  order: number,
  title: string,
  category: string,
  image: string,
  imageAlt: string,
  description: string,
): GalleryEntry => ({ order, title, category, image, imageAlt, description, illustrative: true, published: true });

export const galleryDefaults: GalleryEntry[] = [
  gallery(1, "Van graphics detail", "Commercial vehicle lettering", "/images/gallery-vinyl.webp", "Close view of cyan, magenta and yellow vinyl on a white van", "Colour vinyl following the curves of the bodywork."),
  gallery(2, "Skyline feature wall", "Interior wall murals", "/images/wall-murals.webp", "Printed skyline mural in a reception lounge", "Full-wall printed mural for a reception area."),
  gallery(3, "Storefront sign and windows", "Storefront signage", "/images/storefront-lettering.webp", "Dark storefront with a dimensional sign and colourful window graphics", "Dimensional sign with matching window graphics."),
  gallery(4, "Frosted meeting room", "Window frosting", "/images/window-frosting.webp", "Diagonal frosted film bands on meeting room glass", "Decorative privacy film on interior glass."),
  gallery(5, "Fleet branding package", "Fleet graphics", "/images/fleet-lettering.webp", "Three white vans with matching colour graphics", "Consistent graphics designed to repeat across a fleet."),
  gallery(6, "Large-format prints", "Wide-format printing", "/images/gallery-print.webp", "Colourful geometric prints on a cutting table", "Full-colour prints ready for trimming."),
  gallery(7, "Retail window graphics", "Storefront signage", "/images/gallery-window-graphics.webp", "Vinyl lettering on a retail window", "Promotional lettering applied to storefront glass."),
  gallery(8, "Vinyl film application", "Commercial vehicle lettering", "/images/mobile-installation.webp", "Installer applying vinyl graphics to a pickup truck", "Graphics applied on site at a commercial property."),
  gallery(9, "Vinyl and print media", "Wide-format printing", "/images/gallery-roll.webp", "Rolls of cyan, magenta, yellow, black and white vinyl", "Colour and white media ready for production."),
];
