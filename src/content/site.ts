import createxc from "@/assets/world-createxc.jpg";
import craftx from "@/assets/world-craftx.jpg";
import naturenesto from "@/assets/world-naturenesto.jpg";
import nextx from "@/assets/world-nextx.jpg";
import craftxLogo from "@/assets/craftx-logo.svg";
import natureNestoLogo from "@/assets/nature-nesto-logo.svg";
import createxcLogo from "@/assets/createxc-logo.svg";

// Editable site content. Items marked placeholder: true are not yet verified and say so on screen.

export const NAV = [
  { id: "home", label: "Home" },
  { id: "journey", label: "Journey" },
  { id: "universe", label: "Universe" },
  { id: "philosophy", label: "Philosophy" },
  { id: "mentorship", label: "Mentorship" },
  { id: "journal", label: "Journal" },
  { id: "connect", label: "Connect" },
] as const;

export type Venture = {
  slug: string;
  index: string;
  name: string;
  theme: string;
  description: string;
  focus: string[];
  image: string;
  imageAlt: string;
  logo?: string;
};

export const VENTURES: Venture[] = [
  {
    slug: "createxc",
    index: "01",
    name: "CreatExc",
    logo: createxcLogo,
    theme: "Creativity, technology and innovation",
    description:
      "Turning ideas into meaningful digital experiences through creativity, technology, strategy and innovation.",
    focus: ["Creative solutions", "Branding and identity", "UI/UX design", "Website and mobile development", "Digital transformation", "Technology and innovation"],
    image: createxc,
    imageAlt: "Glass geometric forms floating in dark space, crossed by fine lines of gold light",
  },
  {
    slug: "craftx",
    index: "02",
    name: "CraftX",
    logo: craftxLogo,
    theme: "Art, culture and creative expression",
    description: "Empowering Pakistani artists and connecting their creativity with the wider world.",
    focus: ["Artist empowerment", "Art discovery", "Creative communities", "Cultural expression", "Global exposure for Pakistani artists"],
    image: craftx,
    imageAlt: "Vivid truck-art and calligraphy paintings under warm gallery spotlights",
  },
  {
    slug: "nature-nesto",
    index: "03",
    name: "Nature Nesto",
    logo: natureNestoLogo,
    theme: "Nature, greenery and living environments",
    description:
      "Bringing nature closer to everyday life by transforming commercial and residential spaces into greener, more inspiring environments.",
    focus: ["Indoor greenery", "Office plants", "Commercial landscaping", "Residential greenery", "Plantation and natural environments", "Nature-inspired spaces"],
    image: naturenesto,
    imageAlt: "Sunlit architectural interior filled with lush green foliage",
  },
  {
    slug: "nextx",
    index: "04",
    name: "NextX",
    theme: "Mentorship, learning and future possibilities",
    description:
      "Helping students and young people explore technology, innovation and career opportunities with greater confidence and direction.",
    focus: ["Student mentorship", "Career guidance", "Technology learning", "Innovation awareness", "Personal development", "Future readiness"],
    image: nextx,
    imageAlt: "A glowing golden path winding toward a bright horizon beneath the stars",
  },
];

export const JOURNEY = [
  { title: "The Beginning", text: "An early belief in possibilities." },
  { title: "The Creative Journey", text: "The beginning of CreatExc." },
  { title: "Empowering Artists", text: "The vision behind CraftX." },
  { title: "Bringing Nature Closer", text: "The vision behind Nature Nesto." },
  { title: "Guiding the Next Generation", text: "The purpose behind NextX." },
  { title: "The Journey Ahead", text: "New dreams, new possibilities and continued growth." },
];

export const PILLARS = [
  { n: "01", title: "Dream", text: "Every meaningful journey begins with the courage to imagine something beyond the present." },
  { n: "02", title: "Create", text: "Ideas become meaningful when imagination meets action, creativity and innovation." },
  { n: "03", title: "Elevate", text: "Growth becomes more valuable when we help others discover their potential." },
  { n: "04", title: "Inspire", text: "The true impact of a dream is reflected in the possibilities it creates for others." },
];

export const FOOTPRINTS = [
  "Digital Experiences",
  "Branding and Identity",
  "Technology and Innovation",
  "Creative Projects",
  "Nature-Inspired Spaces",
  "Community and Mentorship",
];

export const JOURNAL = [
  { title: "Why Every Dream Needs a Direction", category: "Purpose" },
  { title: "The Courage to Begin", category: "Courage" },
  { title: "Creativity as a Way of Thinking", category: "Creativity" },
  { title: "Why Mentorship Matters", category: "Mentorship" },
  { title: "Technology and the Possibilities of Tomorrow", category: "Technology" },
  { title: "Finding Purpose Beyond Success", category: "Reflection" },
];

export const INQUIRY_TYPES = [
  "General inquiry",
  "Business collaboration",
  "Creative partnership",
  "Mentorship inquiry",
  "Speaking and opportunities",
];

// Fill these in with verified details; empty values render as "coming soon" placeholders.
export const CONTACT = {
  email: "",
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
  ],
};
