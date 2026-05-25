import {
  Mail,
  Phone,
  MapPin,
  User,
  CreditCard,
  Globe,
  Lock,
  Key,
  FileText,
  AtSign,
  Hash,
  ImageIcon,
  type LucideIcon,
} from "lucide-react";

export type Tool = {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: LucideIcon;
  gradient: string; // tailwind gradient classes
  category: "communication" | "identity" | "developer" | "location";
};

export const tools: Tool[] = [
  {
    slug: "temp-email",
    name: "Temporary Email",
    short: "Disposable inbox",
    description:
      "Throwaway email addresses with a real-time inbox. No signup, expires when you say so.",
    icon: Mail,
    gradient: "from-[#007AFF] to-[#5E5CE6]",
    category: "communication",
  },
  {
    slug: "temp-phone",
    name: "Temporary Phone",
    short: "Receive SMS online",
    description:
      "Public numbers across 50+ countries to receive verification codes without giving away yours.",
    icon: Phone,
    gradient: "from-[#34C759] to-[#00C7BE]",
    category: "communication",
  },
  {
    slug: "address",
    name: "Address Generator",
    short: "190+ countries",
    description:
      "Realistically formatted addresses for any country. Perfect for testing forms and shipping flows.",
    icon: MapPin,
    gradient: "from-[#FF9500] to-[#FF2D55]",
    category: "location",
  },
  {
    slug: "identity",
    name: "Identity Generator",
    short: "Full personas",
    description:
      "Names, dates of birth, gender, nationality and bio — generated in any locale.",
    icon: User,
    gradient: "from-[#AF52DE] to-[#FF2D55]",
    category: "identity",
  },
  {
    slug: "test-cards",
    name: "Test Card Numbers",
    short: "For dev sandboxes",
    description:
      "Luhn-valid Visa, Mastercard and Amex numbers for testing payment flows. Never real.",
    icon: CreditCard,
    gradient: "from-[#5E5CE6] to-[#32ADE6]",
    category: "developer",
  },
  {
    slug: "country-pack",
    name: "Country Info Pack",
    short: "Postal, dial, IBAN",
    description:
      "Postal code formats, dial codes, IBAN structures and ID patterns for every country.",
    icon: Globe,
    gradient: "from-[#30B0C7] to-[#007AFF]",
    category: "location",
  },
  {
    slug: "password",
    name: "Password Generator",
    short: "Cryptographically secure",
    description:
      "Strong, customizable passwords generated locally. Length, symbols, words — your call.",
    icon: Lock,
    gradient: "from-[#FF3B30] to-[#FF9500]",
    category: "developer",
  },
  {
    slug: "uuid",
    name: "UUID & Tokens",
    short: "Dev-grade randomness",
    description:
      "UUIDv4, nanoid, JWT samples and bcrypt hashes — copy-ready for every code path.",
    icon: Key,
    gradient: "from-[#FFCC00] to-[#FF9500]",
    category: "developer",
  },
  {
    slug: "lorem",
    name: "Lorem & Bio",
    short: "Realistic copy",
    description:
      "Lorem ipsum, but also believable bios, product copy and tweets for design mockups.",
    icon: FileText,
    gradient: "from-[#8E8E93] to-[#AF52DE]",
    category: "developer",
  },
  {
    slug: "username",
    name: "Username Generator",
    short: "Available-style handles",
    description:
      "Punchy, modern handles with availability checks across major platforms.",
    icon: AtSign,
    gradient: "from-[#5E5CE6] to-[#AF52DE]",
    category: "identity",
  },
  {
    slug: "iban",
    name: "IBAN & Routing",
    short: "Format-valid only",
    description:
      "Country-correct IBAN structures and US routing numbers for safe testing.",
    icon: Hash,
    gradient: "from-[#00C7BE] to-[#5E5CE6]",
    category: "developer",
  },
  {
    slug: "avatar",
    name: "Avatar Generator",
    short: "Initials & geometric",
    description:
      "Beautiful default avatars — initials, gradient blobs, or unique geometric identicons.",
    icon: ImageIcon,
    gradient: "from-[#FF2D55] to-[#5E5CE6]",
    category: "identity",
  },
];

export const getToolBySlug = (slug: string) =>
  tools.find((t) => t.slug === slug);
