export type PageType =
  | "home"
  | "about"
  | "catalog"
  | "gallery"
  | "testimonials"
  | "faq"
  | "contact"
  | "blog";

export const PAGE_TYPE_LABELS: Record<PageType, string> = {
  home: "Home",
  about: "About",
  catalog: "Menu / Products / Catalog",
  gallery: "Gallery",
  testimonials: "Testimonials / Reviews",
  faq: "FAQ",
  contact: "Contact",
  blog: "Blog / News",
};

export const PAGE_TYPE_DESCRIPTIONS: Record<PageType, string> = {
  home: "Hero with logo/tagline and highlights",
  about: "Your long-form story or mission",
  catalog: "Grid or list of all your items, filterable by category",
  gallery: "Photo grid (interior shots, lifestyle photos, etc.)",
  testimonials: "Customer quotes and ratings",
  faq: "Frequently asked questions",
  contact: "Contact form, map, and hours",
  blog: "Ongoing updates and news posts",
};

export type FontStyle = "modern" | "classic" | "playful" | "editorial";

export const FONT_STYLE_LABELS: Record<FontStyle, string> = {
  modern: "Modern / Sans",
  classic: "Classic / Serif",
  playful: "Playful",
  editorial: "Editorial",
};

export type BusinessTypeKey =
  | "candle_shop"
  | "restaurant"
  | "bookstore"
  | "salon_spa"
  | "clothing_store"
  | "consultant_agency"
  | "other";

export interface BusinessTypePreset {
  key: BusinessTypeKey;
  label: string;
  itemLabel: string;
  itemLabelPlural: string;
  attributeLabels: string[];
}

export const BUSINESS_TYPE_PRESETS: BusinessTypePreset[] = [
  {
    key: "candle_shop",
    label: "Candle Shop",
    itemLabel: "Product",
    itemLabelPlural: "Products",
    attributeLabels: ["Scent", "Burn time", "Size", "Wax type"],
  },
  {
    key: "restaurant",
    label: "Restaurant",
    itemLabel: "Dish",
    itemLabelPlural: "Menu",
    attributeLabels: ["Ingredients", "Spice level", "Dietary tags", "Calories"],
  },
  {
    key: "bookstore",
    label: "Bookstore",
    itemLabel: "Book",
    itemLabelPlural: "Books",
    attributeLabels: ["Author", "Genre", "ISBN", "Format"],
  },
  {
    key: "salon_spa",
    label: "Salon / Spa",
    itemLabel: "Service",
    itemLabelPlural: "Services",
    attributeLabels: ["Duration", "Performed by", "Booking link"],
  },
  {
    key: "clothing_store",
    label: "Clothing Store",
    itemLabel: "Product",
    itemLabelPlural: "Products",
    attributeLabels: ["Sizes available", "Color variants", "Material"],
  },
  {
    key: "consultant_agency",
    label: "Consultant / Agency",
    itemLabel: "Package",
    itemLabelPlural: "Services",
    attributeLabels: ["Deliverables", "Timeline", "Tier"],
  },
  {
    key: "other",
    label: "Other",
    itemLabel: "Item",
    itemLabelPlural: "Items",
    attributeLabels: [],
  },
];

export interface CustomAttribute {
  id: string;
  key: string;
  value: string;
}

export interface Item {
  id: string;
  name: string;
  photoDataUrl?: string;
  price: string;
  description: string;
  category: string;
  customAttributes: CustomAttribute[];
  inStock: boolean;
  featured: boolean;
}

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export const DAYS_OF_WEEK: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export interface OpeningHour {
  day: DayOfWeek;
  open: string;
  close: string;
  closed: boolean;
}

export type SocialPlatform =
  | "Instagram"
  | "Facebook"
  | "TikTok"
  | "WhatsApp"
  | "X"
  | "YouTube"
  | "Other";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  photoDataUrl?: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  body: string;
  photoDataUrl?: string;
}

export interface BusinessData {
  // Business identity
  businessName: string;
  logoDataUrl?: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  fontStyle: FontStyle;
  aboutText: string;

  // Contact & location
  isOnlineOnly: boolean;
  address: string;
  phone: string;
  email: string;
  hours: OpeningHour[];
  socials: SocialLink[];
  mapEmbedUrl?: string;

  // Structure
  businessType: BusinessTypeKey;
  pageTypes: PageType[];

  // Gallery photos (data URLs)
  galleryPhotos: string[];

  // Items
  items: Item[];

  // Extras
  testimonials: Testimonial[];
  faqs: FaqEntry[];
  blogPosts: BlogPost[];
}

export function createEmptyBusinessData(): BusinessData {
  return {
    businessName: "",
    logoDataUrl: undefined,
    tagline: "",
    primaryColor: "#2563eb",
    secondaryColor: "#0f172a",
    fontStyle: "modern",
    aboutText: "",

    isOnlineOnly: false,
    address: "",
    phone: "",
    email: "",
    hours: DAYS_OF_WEEK.map((day) => ({
      day,
      open: "09:00",
      close: "17:00",
      closed: day === "Sunday",
    })),
    socials: [],
    mapEmbedUrl: undefined,

    businessType: "other",
    pageTypes: ["home", "about", "catalog", "contact"],

    galleryPhotos: [],

    items: [],

    testimonials: [],
    faqs: [],
    blogPosts: [],
  };
}

export function getBusinessTypePreset(key: BusinessTypeKey): BusinessTypePreset {
  return BUSINESS_TYPE_PRESETS.find((p) => p.key === key) ?? BUSINESS_TYPE_PRESETS[BUSINESS_TYPE_PRESETS.length - 1];
}
