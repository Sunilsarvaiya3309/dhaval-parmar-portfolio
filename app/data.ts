export const profile = {
  name: "Dhaval Parmar",
  firstName: "Dhaval",
  lastName: "Parmar",
  role: "Sr. Graphic Designer & Social Media Manager",
  experience: "2+ Years",
  clientsStat: "1300+",
  clientsLabel: "Clients in Logo Design",
  location: "Ahmedabad, Gujarat",
  phone: "+91 8780826085",
  phoneHref: "tel:+918780826085",
  whatsappHref: "https://wa.me/918780826085",
  email: "parmardhaval0626@gmail.com",
  emailHref: "mailto:parmardhaval0626@gmail.com",
  description:
    "I create bold visual identities, memorable designs and engaging social media experiences that help brands stand out.",
};

export const socialLinks = [
  { name: "Instagram", href: "#", handle: "@yourhandle" },
  { name: "Behance", href: "#", handle: "yourhandle" },
  { name: "Dribbble", href: "#", handle: "yourhandle" },
  { name: "LinkedIn", href: "#", handle: "yourhandle" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 1300, suffix: "+", label: "Logo Design Clients" },
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 1000, suffix: "+", label: "Designs Delivered" },
  { value: 100, suffix: "%", label: "Creative Focus" },
];

export const skills = [
  {
    name: "Adobe Illustrator",
    level: 95,
    tag: "AI",
    note: "Logos, vector illustration, brand marks",
  },
  {
    name: "Adobe Photoshop",
    level: 95,
    tag: "PS",
    note: "Retouching, composites, social creatives",
  },
  {
    name: "Adobe InDesign",
    level: 85,
    tag: "ID",
    note: "Brochures, layouts, print-ready files",
  },
  {
    name: "Figma",
    level: 90,
    tag: "FG",
    note: "UI screens, prototyping, collaboration",
  },
  {
    name: "Canva",
    level: 95,
    tag: "CV",
    note: "Fast-turnaround social media content",
  },
  {
    name: "AI Tools",
    level: 90,
    tag: "AI+",
    note: "AI-assisted concepting and production",
  },
];

export const marqueeWords = [
  "GRAPHIC DESIGN",
  "BRANDING",
  "SOCIAL MEDIA",
  "VISUAL IDENTITY",
  "LOGO DESIGN",
  "AI TOOLS",
];

export const services = [
  {
    number: "01",
    title: "Logo Design",
    description:
      "Distinctive, versatile logo marks built to hold up across every touchpoint — from a business card to a billboard.",
  },
  {
    number: "02",
    title: "Brand Identity",
    description:
      "Full visual systems — color, type, and imagery — that give a brand a consistent, memorable presence.",
  },
  {
    number: "03",
    title: "Social Media Design",
    description:
      "Scroll-stopping post templates, campaign creatives and content systems built for consistent posting.",
  },
  {
    number: "04",
    title: "Marketing Creatives",
    description:
      "Ad creatives, banners and promotional assets designed to convert across digital and print.",
  },
  {
    number: "05",
    title: "Poster & Banner Design",
    description:
      "High-impact posters and banners for launches, offers and events — from concept to print-ready file.",
  },
  {
    number: "06",
    title: "AI-Assisted Creative Design",
    description:
      "Faster concepting and production using AI tools layered into a hand-crafted design process.",
  },
];

export const experience = [
  {
    role: "Graphic Designer, Social Media Manager, Content Writer",
    company: "Adwenza Digital Marketing Agency",
    duration: "December — Present",
    description:
      "Handling design, social media management and content writing for agency clients — covering social creatives, campaign assets and written content alongside day-to-day brand design work.",
    tags: ["Social Media Design", "Content Writing", "Brand Design"],
  },
  {
    role: "Graphic Designer",
    company: "Visual Pioneer Studio",
    duration: "Oct 2024 — Oct 2025",
    description:
      "Designed unique, impactful logos that capture a brand's essence and stand out — timeless, versatile and audience-focused work across a high volume of client projects.",
    tags: ["Logo Design", "Brand Identity", "Client Work"],
  },
];

export const education = [
  {
    course: "Digital Content Creation",
    school: "Arena Animation, C.G. Road, Ahmedabad",
    grade: "",
    year: "2024 / 2025",
  },
  {
    course: "B.C.A",
    school: "L.P. Savani Satuababa B.C.A College, Palitana",
    grade: "59%",
    year: "2021 / 2024",
  },
  {
    course: "12th",
    school: "Shree Gyanguru Vidhyapeeth",
    grade: "75%",
    year: "2020 / 21",
  },
  {
    course: "10th",
    school: "Shree Lok Vidhyalay, Valukad",
    grade: "67%",
    year: "2018 / 19",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
};

export const projectCategories = [
  "All",
  "Logo Design",
  "Branding",
  "Social Media",
  "Posters",
  "Marketing",
];

export const projects: Project[] = [
  {
    slug: "logo-collection",
    title: "Logo Design Collection",
    category: "Logo Design",
    year: "2025",
    description:
      "A collection of logo marks designed for a range of clients — from real estate and resorts to gaming and events.",
    image: "/images/projects/logo-collection.jpg",
  },
  {
    slug: "velvet-walk-branding-01",
    title: "Velvet Walk — Brand Identity",
    category: "Branding",
    year: "2025",
    description:
      "Logo application and stationery design for footwear brand Velvet Walk, from signage to business cards.",
    image: "/images/projects/branding-velvetwalk-01.jpg",
  },
  {
    slug: "velvet-walk-branding-02",
    title: "Velvet Walk — Brand Collateral",
    category: "Branding",
    year: "2025",
    description:
      "ID cards and tote bag merchandise design extending the Velvet Walk identity across physical collateral.",
    image: "/images/projects/branding-velvetwalk-02.jpg",
  },
  {
    slug: "velvet-walk-poster",
    title: "Velvet Walk — Poster Design",
    category: "Posters",
    year: "2025",
    description:
      "Product-led poster design highlighting comfort, fit and durability for a footwear launch.",
    image: "/images/projects/poster-velvetwalk.jpg",
  },
  {
    slug: "shoe-social-campaign",
    title: "Social Campaign — Footwear",
    category: "Social Media",
    year: "2025",
    description:
      "Instagram-ready social creatives built for an exclusive collection drop and new-arrival campaign.",
    image: "/images/projects/social-media-shoes.jpg",
  },
  {
    slug: "visiting-cards",
    title: "Visiting Card Collection",
    category: "Marketing",
    year: "2025",
    description:
      "Business card designs across real estate, construction and landscaping clients.",
    image: "/images/projects/visiting-cards.jpg",
  },
  {
    slug: "thala-poster",
    title: "Thala — Restaurant Poster",
    category: "Posters",
    year: "2025",
    description:
      "Signage-style poster design for an authentic South Indian restaurant brand.",
    image: "/images/projects/poster-thala.jpg",
  },
  {
    slug: "velvet-walk-brochure",
    title: "Velvet Walk — Brochure",
    category: "Marketing",
    year: "2025",
    description:
      "Tri-fold brochure layout showcasing the footwear product range and brand story.",
    image: "/images/projects/brochure-velvetwalk.jpg",
  },
  {
    slug: "magazine-covers",
    title: "Magazine Cover Concepts",
    category: "Marketing",
    year: "2025",
    description:
      "Editorial magazine cover concepts exploring type-led and photo-led cover design.",
    image: "/images/projects/magazine-covers.jpg",
  },
  {
    slug: "velvet-walk-web",
    title: "Velvet Walk — Web Layout",
    category: "Branding",
    year: "2025",
    description:
      "Landing page layout design extending the Velvet Walk brand identity to the web.",
    image: "/images/projects/web-layout-velvetwalk.jpg",
  },
  {
    slug: "fitness-app-ui",
    title: "Fitness App — UI Design",
    category: "Social Media",
    year: "2025",
    description:
      "Mobile app screen designs for a fitness tracking concept, from onboarding to activity tracking.",
    image: "/images/projects/ui-design-fitness.jpg",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understanding the brand, the audience and the goal of the project before a single pixel is placed.",
  },
  {
    number: "02",
    title: "Ideate",
    description:
      "Exploring directions and concepts, sketching options and narrowing in on what fits.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Building the chosen direction out in full — refined typography, color and composition.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Iterating on feedback until the design is tight, consistent and ready to use.",
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "Handing over production-ready files in every format the brand needs.",
  },
];

export const testimonials = [
  {
    quote: "Add real client feedback here.",
    name: "Client name",
    role: "Role / Company",
  },
  {
    quote: "Add real client feedback here.",
    name: "Client name",
    role: "Role / Company",
  },
  {
    quote: "Add real client feedback here.",
    name: "Client name",
    role: "Role / Company",
  },
];
