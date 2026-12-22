export interface DeveloperLogo {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
}

export interface ProjectCard {
  id: string;
  title: string;
  location: string;
  price: string;
  config: string;
  possession: string;
  score: string;
  scoreVariant: "outline" | "filled";
  tag: string;
  categories: string[];
  image: string;
  developerLogo: string;
  developerName: string;
  featuredAction?: boolean;
}

export interface MarketCity {
  id: string;
  name: string;
  avgPrice: string;
  cta: string;
  image: string;
}

export interface InsightArticle {
  id: string;
  badge: string;
  title: string;
  excerpt: string;
  image: string;
  publicationLogo: string;
  publicationName: string;
  publicationWidth: number;
  publicationHeight: number;
}

export interface AwardItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  publicationText?: string;
  publicationLogo?: string;
  publicationName?: string;
}

export interface WhyFeature {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  iconColor: string;
  iconKey: "verified" | "advisory" | "research" | "assistance";
}

export interface OfficeLocation {
  id: string;
  city: string;
  badge: "Head Office" | "Experience Centre";
  address: string;
  hours: string;
  phone: string;
  email: string;
  image: string;
  primaryMaps?: boolean;
}

export interface PresenceStat {
  id: string;
  value?: string;
  label: string;
  subtitle: string;
  iconKey: "building" | "advisors" | "meetings" | "panIndia";
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  image: string;
}

export interface EventItem {
  id: string;
  title: string;
  city: string;
  attendees: string;
  image: string;
  featured?: boolean;
}

export interface JourneyStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  iconKey: "select" | "expert" | "visit" | "loan" | "book" | "support";
  side: "right" | "left";
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  iconKey: "integrity" | "accountability" | "commitment" | "excellence";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DEVELOPER_LOGOS: DeveloperLogo[] = [
  { id: "dev-1", name: "Palm Olympia", src: "/images/dev-logo-1.svg", width: 88, height: 45 },
  { id: "dev-2", name: "M3M", src: "/images/dev-logo-2.svg", width: 67, height: 33 },
  { id: "dev-3", name: "Lodha", src: "/images/dev-logo-3.svg", width: 92, height: 15 },
  { id: "dev-4", name: "DLF", src: "/images/dev-logo-4.svg", width: 84, height: 30 },
  { id: "dev-5", name: "Sobha Realty", src: "/images/dev-logo-5.svg", width: 91, height: 33 },
  { id: "dev-6", name: "Omaxe", src: "/images/dev-logo-6.svg", width: 106, height: 31 },
  { id: "dev-7", name: "Emaar India", src: "/images/dev-logo-7.svg", width: 64, height: 25 },
];

export const PROJECT_FILTERS = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under Construction",
] as const;

export const FEATURED_PROJECTS: ProjectCard[] = [
  {
    id: "samsara-vilasa",
    title: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    price: "₹ 4.97 Cr*",
    config: "3, 4 BHK",
    possession: "Possession: Dec 2027",
    score: "9.2/10",
    scoreVariant: "outline",
    tag: "Luxury",
    categories: ["Newest", "Luxury", "Under Construction"],
    image: "/images/project-samsara.png",
    developerLogo: "/images/proj-dev-1.png",
    developerName: "Adani Realty",
    featuredAction: true,
  },
  {
    id: "ace-the-nest",
    title: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    price: "₹ 55 Lakhs*",
    config: "1 BHK residences",
    possession: "Possession: Dec 2026",
    score: "9.5/10",
    scoreVariant: "filled",
    tag: "New Launch",
    categories: ["Newest", "Highest ROI", "Under Construction"],
    image: "/images/project-ace.png",
    developerLogo: "/images/proj-dev-2.png",
    developerName: "ACE Group",
  },
  {
    id: "m3m-capital",
    title: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    price: "₹ 2.93 Cr*",
    config: "2, 4 BHK residences",
    possession: "Possession: Dec 2026",
    score: "9.8/10",
    scoreVariant: "outline",
    tag: "Premium",
    categories: ["Newest", "Highest ROI", "Luxury", "Ready To Move"],
    image: "/images/project-m3m.png",
    developerLogo: "/images/proj-dev-3.svg",
    developerName: "M3M India",
  },
  {
    id: "emaar-urban-oasis",
    title: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    price: "₹ 4 Cr*",
    config: "3, 4 BHK residences",
    possession: "Possession: Dec 2027",
    score: "9.5/10",
    scoreVariant: "outline",
    tag: "High ROI",
    categories: ["Newest", "Highest ROI", "Luxury", "Under Construction"],
    image: "/images/project-emaar.png",
    developerLogo: "/images/proj-dev-3.svg",
    developerName: "Emaar India",
  },
];

export const MARKET_CITIES: MarketCity[] = [
  {
    id: "gurgaon",
    name: "Gurgaon",
    avgPrice: "16,500",
    cta: "Explore Gurgaon",
    image: "/images/city-gurgaon.png",
  },
  {
    id: "noida",
    name: "Noida",
    avgPrice: "6,250",
    cta: "Explore Noida",
    image: "/images/city-noida.png",
  },
  {
    id: "pune",
    name: "Pune",
    avgPrice: "9,200",
    cta: "Explore Pune",
    image: "/images/city-pune.png",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    avgPrice: "27,000",
    cta: "Explore Mumbai",
    image: "/images/city-mumbai.png",
  },
  {
    id: "bangalore",
    name: "Bangalore",
    avgPrice: "11,000",
    cta: "Explore Bangalore",
    image: "/images/city-bangalore.png",
  },
];

export const MARKET_INSIGHTS: InsightArticle[] = [
  {
    id: "insight-1",
    badge: "Market Insights",
    title: "Regional Plan 2041: A New Era for NCR",
    excerpt: "Featured by United News of India.",
    image: "/images/insight-1.png",
    publicationLogo: "/images/pub-uni.png",
    publicationName: "United News of India",
    publicationWidth: 22,
    publicationHeight: 10,
  },
  {
    id: "insight-2",
    badge: "Market Insights",
    title: "What Really Determines Real Estate Returns Today",
    excerpt:
      "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
    image: "/images/insight-2.png",
    publicationLogo: "/images/pub-2.png",
    publicationName: "Economic Times",
    publicationWidth: 54,
    publicationHeight: 10,
  },
  {
    id: "insight-3",
    badge: "Market Insights",
    title:
      "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    excerpt:
      "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment destinations.",
    image: "/images/insight-3.png",
    publicationLogo: "/images/pub-3.png",
    publicationName: "News Publication",
    publicationWidth: 28,
    publicationHeight: 14,
  },
  {
    id: "insight-4",
    badge: "Market Insights",
    title: "North Chennai's New Momentum",
    excerpt:
      "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
    image: "/images/insight-4.png",
    publicationLogo: "/images/pub-4.png",
    publicationName: "Media Publication",
    publicationWidth: 96,
    publicationHeight: 10,
  },
];

export const AWARDS_LIST: AwardItem[] = [
  {
    id: "award-1",
    badge: "Award",
    title: "Excellent Iconic Real Estate Consultancy",
    description: "Awarded at ET Now Business Conclave & Awards",
    image: "/images/award-1.png",
    publicationText: "Economic Times",
  },
  {
    id: "award-2",
    badge: "Award",
    title: "Excellence in Real Estate Consultancy (2025)",
    description: "Awarded in ET Leadership Excellence Awards (North)",
    image: "/images/award-2.png",
    publicationText: "Media Coverage",
  },
  {
    id: "award-3",
    badge: "Award",
    title: "Emerging Proptech Brand of the Year",
    description: "Awarded at ET Young Industry Leaders Awards 2025",
    image: "/images/award-3.png",
    publicationText: "Economic Times",
  },
  {
    id: "award-4",
    badge: "Media Coverage",
    title: "Excellence in Real Estate Advisory Services (2024)",
    description: "Awarded in Times Realty & Infrastructure Conclave",
    image: "/images/award-4.png",
    publicationLogo: "/images/pub-times.png",
    publicationName: "Times Realty",
  },
];

export const WHY_FEATURES: WhyFeature[] = [
  {
    id: "verified-network",
    title: "Verified Network",
    description:
      "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    bgColor: "#FAE8F3",
    iconColor: "#C0267D",
    iconKey: "verified",
  },
  {
    id: "strategic-advisory",
    title: "Strategic Advisory",
    description:
      "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    bgColor: "#D8FFE4",
    iconColor: "#15803D",
    iconKey: "advisory",
  },
  {
    id: "research-led-insights",
    title: "Research-Led Insights",
    description:
      "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    bgColor: "#E8F8FF",
    iconColor: "#0284C7",
    iconKey: "research",
  },
  {
    id: "end-to-end-assistance",
    title: "End-to-End Assistance",
    description:
      "From property selection to post-sales support, we stay with you throughout your investment journey.",
    bgColor: "#FFF2DD",
    iconColor: "#D97706",
    iconKey: "assistance",
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "noida-hq",
    city: "Noida HQ",
    badge: "Head Office",
    address:
      "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-noida.png",
    primaryMaps: true,
  },
  {
    id: "gurgaon-office",
    city: "Gurgaon",
    badge: "Experience Centre",
    address:
      "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-gurgaon.png",
  },
  {
    id: "dubai-office",
    city: "Dubai",
    badge: "Experience Centre",
    address:
      "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-dubai.png",
  },
  {
    id: "mumbai-office",
    city: "Mumbai (Thane West)",
    badge: "Experience Centre",
    address:
      "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-mumbai.png",
  },
  {
    id: "pune-office",
    city: "Pune",
    badge: "Head Office",
    address:
      "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-pune.png",
  },
  {
    id: "bangalore-office",
    city: "Bangalore",
    badge: "Head Office",
    address:
      "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-bangalore.png",
  },
  {
    id: "hyderabad-office",
    city: "Hyderabad",
    badge: "Head Office",
    address:
      "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-hyderabad.png",
  },
  {
    id: "kolkata-office",
    city: "Kolkata",
    badge: "Head Office",
    address:
      "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-kolkata.png",
  },
];

export const PRESENCE_STATS: PresenceStat[] = [
  {
    id: "stat-centres",
    value: "8",
    label: "Experience Centres",
    subtitle: "Across India's key markets",
    iconKey: "building",
  },
  {
    id: "stat-advisors",
    value: "200+",
    label: "Investment Advisors",
    subtitle: "Certified real estate experts",
    iconKey: "advisors",
  },
  {
    id: "stat-meetings",
    value: "5,000+",
    label: "Client Meetings",
    subtitle: "Successful consultations",
    iconKey: "meetings",
  },
  {
    id: "stat-pan-india",
    label: "Pan India Presence",
    subtitle: "Strong footprint. Local expertise. National reach.",
    iconKey: "panIndia",
  },
];

export const VIDEO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "malhotra",
    name: "Rahul & Nisha Malhotra",
    role: "Homebuyers",
    city: "Noida",
    quote:
      "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.",
    image: "/images/testimonial-main.png",
  },
  {
    id: "vikram",
    name: "Vikram Mehta",
    role: "Investor",
    city: "Mumbai",
    quote:
      "Their market research on Thane and Mumbai micro-markets gave us real clarity on long-term appreciation before we committed our capital.",
    image: "/images/testimonial-1.png",
  },
  {
    id: "rahul-sharma",
    name: "Rahul Sharma",
    role: "Homebuyer",
    city: "Gurugram",
    quote:
      "From shortlisting verified luxury towers on Golf Course Extension to site visits and paperwork, the advisory team handled every detail effortlessly.",
    image: "/images/testimonial-2.png",
  },
  {
    id: "rajeev",
    name: "Rajeev Mehta",
    role: "Investor",
    city: "Pune",
    quote:
      "Transparent communication, honest developer comparisons, and seamless loan support made InvestoXpert our trusted partner for multiple properties.",
    image: "/images/testimonial-3.png",
  },
];

export const PAST_EVENTS: EventItem[] = [
  {
    id: "mappic-2025",
    title: "Mappic 2025",
    city: "Delhi",
    attendees: "150+ Attendees",
    image: "/images/event-1.png",
    featured: true,
  },
  {
    id: "property-expo",
    title: "InvestoXpert Property Expo",
    city: "Noida",
    attendees: "350+ Attendees",
    image: "/images/event-2.png",
  },
  {
    id: "maha-property-2024",
    title: "Maha Property Day 2024",
    city: "Noida",
    attendees: "500+ Attendees",
    image: "/images/event-3.png",
  },
  {
    id: "maha-property-day",
    title: "Maha Property Day",
    city: "Noida",
    attendees: "500+ Attendees",
    image: "/images/event-4.png",
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: "step-1",
    number: "01",
    title: "Select Property",
    subtitle: "Find Your Perfect Match",
    description:
      "Browse verified properties and choose the one that fits your needs and budget.",
    image: "/images/journey-step-1.png",
    iconKey: "select",
    side: "right",
  },
  {
    id: "step-2",
    number: "02",
    title: "Meet Our Expert",
    subtitle: "Guidance Every Step of the Way",
    description:
      "Get expert advice to help you make the right decision with confidence.",
    image: "/images/journey-step-2.png",
    iconKey: "expert",
    side: "left",
  },
  {
    id: "step-3",
    number: "03",
    title: "Visit Property",
    subtitle: "See It for Yourself",
    description:
      "Schedule a visit and experience the property firsthand before making your choice.",
    image: "/images/journey-step-3.png",
    iconKey: "visit",
    side: "right",
  },
  {
    id: "step-4",
    number: "04",
    title: "Loan Assistance",
    subtitle: "Easy Financing Options",
    description:
      "We help you find the right home loan with guidance throughout the process.",
    image: "/images/journey-step-4.png",
    iconKey: "loan",
    side: "left",
  },
  {
    id: "step-5",
    number: "05",
    title: "Book Your Home",
    subtitle: "Make It Yours",
    description:
      "Complete the paperwork with our support and book your new home.",
    image: "/images/journey-step-5.png",
    iconKey: "book",
    side: "right",
  },
  {
    id: "step-6",
    number: "06",
    title: "Customer Support",
    subtitle: "We're Here for You",
    description:
      "Even after your purchase, we're here to help with any questions or assistance you need.",
    image: "/images/journey-step-6.png",
    iconKey: "support",
    side: "left",
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: "integrity",
    title: "Integrity",
    description:
      "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
    iconKey: "integrity",
  },
  {
    id: "accountability",
    title: "Accountability",
    description:
      "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
    iconKey: "accountability",
  },
  {
    id: "client-commitment",
    title: "Client Commitment",
    description:
      "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    iconKey: "commitment",
  },
  {
    id: "excellence",
    title: "Excellence",
    description:
      "We continuously raise our standards and strive for exceptional execution in everything we do.",
    iconKey: "excellence",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How does InvestoXpert help me choose the right property?",
    answer:
      "Our certified advisors evaluate your goals, budget, and preferred location against RERA-verified Grade A developments, sharing ROI projections, site comparisons, and unbiased recommendations.",
  },
  {
    id: "faq-2",
    question: "Do you charge any fees for consultation?",
    answer:
      "No. Advisory sessions, property shortlisting, and guided site visits with InvestoXpert are completely complimentary for homebuyers and investors.",
  },
  {
    id: "faq-3",
    question: "Can I get expert guidance for NRI investments?",
    answer:
      "Yes. Our dedicated NRI desk and Dubai Experience Centre support virtual tours, FEMA-compliant documentation, power of attorney workflows, and end-to-end portfolio management.",
  },
  {
    id: "faq-4",
    question: "How do I schedule a site visit or consultation?",
    answer:
      "Click 'Schedule a Free Consultation' anywhere on this page or call us at +91 98800 83870. We can arrange an in-person experience centre meeting, virtual walkthrough, or guided site visit.",
  },
  {
    id: "faq-5",
    question: "What documents are required to book a property?",
    answer:
      "Typically you will need PAN card, Aadhaar/address proof, passport-size photographs, and an initial booking cheque or transfer. Our team guides you through every verification and loan document.",
  },
];
