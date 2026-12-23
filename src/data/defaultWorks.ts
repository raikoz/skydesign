import type { ClientWork } from "@/types/works";

export const defaultWorks: ClientWork[] = [
  {
    id: "hevo-data",
    clientName: "Hevo Data",
    title: "Motion Graphics & Marketing Collaterals",
    category: "Motion & Video",
    services: ["Motion Graphics", "Marketing Collaterals"],
    summary:
      "Automated, no-code data pipeline & ELT platform enabling modern data teams to consolidate real-time data into cloud warehouses without engineering overhead.",
    websiteUrl: "https://hevodata.com",
    linkedinUrl: "https://www.linkedin.com/company/hevodata",
    gridSpan: 8,
    sortOrder: 1,
    showOnHome: true,
    isPublished: true,
    blocks: [
      {
        id: "hevo-b1",
        type: "metrics",
        title: "Engagement & Deliverables",
        metrics: [
          { label: "Scope", value: "Motion + Collaterals" },
          { label: "Domain", value: "B2B Data SaaS" },
        ],
      },
    ],
  },
  {
    id: "hykr-idea-labs",
    clientName: "Hykr Idea Labs",
    title: "Motion Graphics & AI Cinematography",
    category: "Motion & Video",
    services: ["Motion Graphics", "AI Cinematography"],
    summary:
      "India-first venture studio co-building startups across Deep Tech, AI agents, and specialized technology through its Idea Lab cohorts and EIR programs.",
    websiteUrl: "https://www.hykr.studio",
    linkedinUrl: "https://in.linkedin.com/company/hykr-venture-studio",
    gridSpan: 4,
    sortOrder: 2,
    showOnHome: true,
    isPublished: true,
    blocks: [
      {
        id: "hykr-b1",
        type: "metrics",
        title: "Production Focus",
        metrics: [
          { label: "Craft", value: "AI Cinematography" },
          { label: "Stage", value: "Venture Studio" },
        ],
      },
    ],
  },
  {
    id: "hb-plus",
    clientName: "HB+",
    title: "Website Experience",
    category: "Web & UI/UX",
    services: ["Website"],
    summary:
      "Holistic fitness, movement, and wellness brand built to make guided training and mindful physical health accessible through an energetic digital presence.",
    websiteUrl: "https://hopwithhb.com",
    linkedinUrl: "https://www.linkedin.com/company/hbplus",
    gridSpan: 4,
    sortOrder: 3,
    showOnHome: true,
    isPublished: true,
    blocks: [],
  },
  {
    id: "falcon-group-odisha",
    clientName: "Falcon Group (Odisha)",
    title: "Social Media Automation & Founder Branding",
    category: "Branding & Social",
    services: ["Social Media Automation", "Founder Branding"],
    summary:
      "Bhubaneswar-headquartered conglomerate spanning marine exports (Falcon Marine Exports), aqua feeds, retail (Chilika Fresh), and real estate across India.",
    websiteUrl: "https://falconmarine.co.in",
    linkedinUrl:
      "https://www.linkedin.com/search/results/companies/?keywords=Falcon%20Marine%20Exports%20Limited",
    gridSpan: 8,
    sortOrder: 4,
    showOnHome: true,
    isPublished: true,
    blocks: [
      {
        id: "falcon-b1",
        type: "metrics",
        title: "Brand System",
        metrics: [
          { label: "Automation", value: "Social Workflows" },
          { label: "Identity", value: "Founder Positioning" },
        ],
      },
    ],
  },
  {
    id: "rite-digital",
    clientName: "Rite.Digital",
    title: "Marketing Collaterals",
    category: "Marketing Collaterals",
    services: ["Marketing Collaterals"],
    summary:
      "Global IT consulting and Oracle Cloud ERP digital transformation partner with headquarters in Houston, Texas and delivery centers in Hyderabad, India.",
    websiteUrl: "https://rite.digital",
    linkedinUrl:
      "https://www.linkedin.com/search/results/companies/?keywords=Rite%20Digital%20Software",
    gridSpan: 4,
    sortOrder: 5,
    showOnHome: true,
    isPublished: true,
    blocks: [],
  },
  {
    id: "3frames-ai",
    clientName: "3frames.ai",
    title: "Marketing Collaterals",
    category: "Marketing Collaterals",
    services: ["Marketing Collaterals"],
    summary:
      "Enterprise AI, IoT, and intelligent process automation studio building modern AI architectures and industry platforms like Quality360 and Safe360.",
    websiteUrl: "https://3frames.ai",
    linkedinUrl:
      "https://www.linkedin.com/search/results/companies/?keywords=3Frames%20Software%20Labs",
    gridSpan: 4,
    sortOrder: 6,
    showOnHome: true,
    isPublished: true,
    blocks: [],
  },
  {
    id: "odisha-society-of-americas",
    clientName: "Odisha Society of Americas",
    title: "Website Redesign & Portal",
    category: "Web & UI/UX",
    services: ["Website"],
    summary:
      "Prominent socio-cultural non-profit organization uniting the Odia diaspora across the United States and Canada through community, culture, and heritage.",
    websiteUrl: "https://www.odishasociety.org",
    linkedinUrl:
      "https://www.linkedin.com/search/results/all/?keywords=Odisha%20Society%20of%20the%20Americas",
    gridSpan: 4,
    sortOrder: 7,
    showOnHome: true,
    isPublished: true,
    blocks: [],
  },
];
