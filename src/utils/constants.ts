import { Service, Project, TeamMember } from "@/types";

export const COMPANY_INFO = {
  name: "Serox Tradings (Pty) Ltd",
  tagline: "Reliable Electrical & Solar Solutions",
  description:
    "Serox Tradings specializes in electrical and solar support services with hands-on expertise in industrial and renewable energy environments.",
  phone: "0740575637",
  email: "seroxtrading@gmail.com",
  address: "123 Business Street, City, Country",
};

export const SERVICES: Service[] = [
  // Solar & Renewable Energy Works
  {
    id: "solar-1",
    title: "Inverter Termination",
    description: "Professional termination of solar inverter systems",
    features: ["High-voltage termination", "Safety compliance", "Performance optimization"],
    icon: "⚡",
  },
  {
    id: "solar-2",
    title: "Lightning Protection Installation",
    description: "Complete lightning protection and grounding systems",
    features: ["System design", "Professional installation", "Certification"],
    icon: "🌩️",
  },
  {
    id: "solar-3",
    title: "Earthing Solutions",
    description: "Earthing installation for inverters, fences, and tracker piles",
    features: ["Inverter earthing", "Fence earthing", "Tracker pile grounding"],
    icon: "🔌",
  },

  // Civil Support Works
  {
    id: "civil-1",
    title: "Trench Backfilling",
    description: "Professional backfilling and compaction of trenches",
    features: ["Proper compaction", "Quality control", "Safety standards"],
    icon: "🏗️",
  },
  {
    id: "civil-2",
    title: "Barricading & Safety",
    description: "On-site barricading and safety management services",
    features: ["Safety planning", "Barricade installation", "Site management"],
    icon: "🚧",
  },

  // Electrical & Power Systems
  {
    id: "electrical-1",
    title: "Cable Jointing",
    description: "Expert cable jointing and termination services",
    features: ["LV cables", "MV cables", "HV cables"],
    icon: "🔗",
  },
  {
    id: "electrical-2",
    title: "Panel Construction",
    description: "Design and construction of electrical control panels",
    features: ["Schematic design", "Assembly", "Testing & certification"],
    icon: "📦",
  },
  {
    id: "electrical-3",
    title: "Fault Finding",
    description: "Diagnostics for low and medium voltage systems",
    features: ["LV fault finding", "MV fault finding", "Troubleshooting"],
    icon: "🔍",
  },
  {
    id: "electrical-4",
    title: "Mini-Substation Maintenance",
    description: "Maintenance and support for mini-substations",
    features: ["Preventive maintenance", "Repairs", "Upgrades"],
    icon: "🏢",
  },
  {
    id: "electrical-5",
    title: "Lighting Installation",
    description: "Professional lighting system installation and maintenance",
    features: ["Interior lighting", "Exterior lighting", "Industrial lighting"],
    icon: "💡",
  },
  {
    id: "electrical-6",
    title: "Voltage Testing",
    description: "Comprehensive voltage and electrical testing services",
    features: ["Under-load testing", "No-load testing", "Safety certification"],
    icon: "📊",
  },
  {
    id: "electrical-7",
    title: "Power Failure Correction",
    description: "Emergency response and power failure resolution",
    features: ["24/7 response", "Rapid diagnostics", "System restoration"],
    icon: "🚨",
  },

  // Transformer Services
  {
    id: "transformer-1",
    title: "Transformer Testing",
    description: "Testing for transformers 400V to 22kV",
    features: ["Under-load testing", "Insulation resistance", "Oil analysis"],
    icon: "⚙️",
  },
  {
    id: "transformer-2",
    title: "Transformer Assembly/Disassembly",
    description: "Professional assembly and disassembly services",
    features: ["Careful handling", "Inspection", "Documentation"],
    icon: "🔧",
  },
  {
    id: "transformer-3",
    title: "Refurbishment & Rewinding",
    description: "Transformer refurbishment and rewinding services",
    features: ["Core inspection", "Winding replacement", "Reassembly"],
    icon: "🔄",
  },

  // Additional Services
  {
    id: "additional-1",
    title: "Diesel Generator Maintenance",
    description: "Complete maintenance for diesel power generators",
    features: ["Preventive maintenance", "Repairs", "Load testing"],
    icon: "⛽",
  },
];

export const SERVICE_CATEGORIES = [
  {
    name: "Solar & Renewable Energy Works",
    description: "Expert services for solar and renewable energy systems",
    services: ["solar-1", "solar-2", "solar-3"],
    color: "from-yellow-600 to-orange-600",
  },
  {
    name: "Civil Support Works",
    description: "Construction support and site management services",
    services: ["civil-1", "civil-2"],
    color: "from-orange-600 to-red-600",
  },
  {
    name: "Electrical & Power Systems",
    description: "Comprehensive electrical and power system solutions",
    services: ["electrical-1", "electrical-2", "electrical-3", "electrical-4", "electrical-5", "electrical-6", "electrical-7"],
    color: "from-blue-600 to-purple-600",
  },
  {
    name: "Transformer Services",
    description: "Specialized transformer testing and maintenance",
    services: ["transformer-1", "transformer-2", "transformer-3"],
    color: "from-indigo-600 to-blue-600",
  },
  {
    name: "Additional Services",
    description: "Additional specialized services",
    services: ["additional-1"],
    color: "from-purple-600 to-pink-600",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Solar Farm Installation - Northern Province",
    description: "Complete solar farm setup including inverter termination, earthing, and lightning protection for a 500kW solar installation.",
    category: "Solar & Renewable Energy",
    services: ["Inverter Termination", "Earthing Solutions", "Lightning Protection"],
    image: "/images/placeholder-project-1.jpg",
    year: 2024,
  },
  {
    id: "2",
    title: "Industrial Substation Maintenance",
    description: "Comprehensive maintenance and testing of a 22kV mini-substation serving an industrial manufacturing facility.",
    category: "Electrical & Power Systems",
    services: ["Transformer Testing", "Mini-Substation Maintenance", "Fault Finding"],
    image: "/images/placeholder-project-2.jpg",
    year: 2024,
  },
  {
    id: "3",
    title: "Distribution Network Cable Jointing",
    description: "Cable jointing and termination for new medium voltage distribution network expansion.",
    category: "Electrical & Power Systems",
    services: ["Cable Jointing", "Panel Construction"],
    image: "/images/placeholder-project-3.jpg",
    year: 2023,
  },
  {
    id: "4",
    title: "Emergency Power Failure Resolution",
    description: "Rapid fault diagnostics and resolution for critical industrial facility power failure, including panel reconstruction.",
    category: "Electrical & Power Systems",
    services: ["Fault Finding", "Power Failure Correction", "Panel Construction"],
    image: "/images/placeholder-project-4.jpg",
    year: 2023,
  },
  {
    id: "5",
    title: "Transformer Refurbishment",
    description: "Complete refurbishment and rewinding of aged distribution transformers for extended operational life.",
    category: "Transformer Services",
    services: ["Refurbishment & Rewinding", "Transformer Testing"],
    image: "/images/placeholder-project-5.jpg",
    year: 2023,
  },
  {
    id: "6",
    title: "Civil Works - Trench Backfilling & Site Management",
    description: "Comprehensive trench backfilling and barricading for major utility installation project.",
    category: "Civil Support Works",
    services: ["Trench Backfilling", "Barricading & Safety"],
    image: "/images/placeholder-project-6.jpg",
    year: 2023,
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "director-1",
    name: "Kgaugelo Serobatse",
    role: "Technical Director & Founder",
    bio: "With over 20 years of experience in electrical engineering and solar solutions, our director leads Serox Tradings with a commitment to technical excellence and safety compliance.",
    strengths: [
      "Industrial electrical systems design",
      "Solar renewable energy expertise",
      "High-voltage system management",
      "Team leadership and compliance",
    ],
    image: "/images/placeholder-director.jpg",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Safety First",
    description: "All work adheres to SANS standards and international safety protocols.",
  },
  {
    title: "Hands-On Expertise",
    description: "Direct involvement from experienced technical professionals on every project.",
  },
  {
    title: "Compliance Assured",
    description: "Full certification and compliance documentation for all electrical work.",
  },
  {
    title: "Proven Track Record",
    description: "Successful projects across industrial, renewable, and commercial sectors.",
  },
  {
    title: "24/7 Support",
    description: "Emergency response available for critical power system issues.",
  },
  {
    title: "Technical Excellence",
    description: "Latest equipment and techniques for optimal system performance.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "What areas do you service?",
    answer: "We provide services throughout South Africa with specialized focus on industrial and renewable energy sectors.",
  },
  {
    question: "Are you certified and compliant?",
    answer: "Yes, all our work meets SANS standards and relevant electrical compliance requirements.",
  },
  {
    question: "Do you offer emergency services?",
    answer: "Yes, we provide 24/7 emergency response for critical power failures and electrical issues.",
  },
  {
    question: "Can you handle large-scale projects?",
    answer: "Absolutely. We have experience with projects ranging from small installations to large industrial systems.",
  },
  {
    question: "What is your warranty policy?",
    answer: "We offer comprehensive warranties on all work performed. Details are provided in project quotations.",
  },
];
