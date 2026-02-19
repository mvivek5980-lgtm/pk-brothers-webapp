// ─── Types ───────────────────────────────────────────────────────────────────
export interface Product {
  id: string
  name: string
  slug: string
  casNumber: string | null
  category: string
  description: string | null
  hsnCode: string | null
  isActive: boolean
  sortOrder: number
}

export interface Category {
  id: string
  name: string
  slug: string
  productCount: number
}

export interface CompanyInfo {
  companyName: string
  tagline: string
  aboutText: string
  gstin: string
  email: string
  phone: string
  whatsappNumber: string
  address: string
  city: string
  state: string
  pincode: string
  servedRegions: string[]
  yearEstablished: number
}

export interface Inquiry {
  id: string
  name: string
  email: string
  phone: string | null
  company: string | null
  message: string
  productId: string | null
  productName: string | null
  status: "NEW" | "READ" | "REPLIED" | "CLOSED"
  adminNotes: string | null
  createdAt: string
}

// ─── Dummy Data ──────────────────────────────────────────────────────────────

export const companyInfo: CompanyInfo = {
  companyName: "P.K. Brothers",
  tagline: "Reliable Industrial Chemical Supplier Serving Power Plants & Contractors Since 2004",
  aboutText:
    "P.K. Brothers is a private industrial chemical supplier based in Obra, Sonbhadra, Uttar Pradesh. Since 2004, we have been supplying essential industrial chemicals and materials to thermal power plants and private industrial contractors across Uttar Pradesh, Madhya Pradesh, Bihar, and Chhattisgarh. We are actively associated with supply requirements for Obra Thermal Power Station, Anpara Thermal Power Plant, and Paricha Thermal Power Plant. Our core focus is supplying high-quality industrial chemicals for power plants, ash handling systems, water treatment, and other industrial applications. We are also open to agricultural and private industrial contracts.",
  gstin: "09AJYPM5052D1ZU",
  email: "pkbrothersobra@gmail.com",
  phone: "8604703000",
  whatsappNumber: "918604703000",
  address: "19/115, VIP Road, Obra Parsoi",
  city: "Sonbhadra",
  state: "Uttar Pradesh",
  pincode: "231219",
  servedRegions: [
    "Uttar Pradesh",
    "Madhya Pradesh",
    "Bihar",
    "Chhattisgarh",
  ],
  yearEstablished: 2004,
}

export const categories: Category[] = [
  { id: "1", name: "Water Treatment Chemicals", slug: "water-treatment-chemicals", productCount: 12 },
  { id: "2", name: "Industrial Chemicals", slug: "industrial-chemicals", productCount: 11 },
  { id: "3", name: "Lab Equipment & Reagents", slug: "lab-equipment-reagents", productCount: 3 },
]

export const products: Product[] = [
  // ── Water Treatment Chemicals ──────────────────────────────────────────────
  {
    id: "1",
    name: "Ferric Alum",
    slug: "ferric-alum",
    casNumber: "10138-04-2",
    category: "Water Treatment Chemicals",
    description: "Ferric alum used as a coagulant in water purification and effluent treatment plants.",
    hsnCode: null,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: "2",
    name: "Non-Ferric Alum",
    slug: "non-ferric-alum",
    casNumber: "10043-01-3",
    category: "Water Treatment Chemicals",
    description: "Aluminium sulphate used as a coagulant in drinking water treatment without iron impurities.",
    hsnCode: null,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: "3",
    name: "Ammonia Alum",
    slug: "ammonia-alum",
    casNumber: "7784-26-1",
    category: "Water Treatment Chemicals",
    description: "Ammonium aluminium sulphate used in water treatment and industrial purification processes.",
    hsnCode: null,
    isActive: true,
    sortOrder: 3,
  },
  {
    id: "4",
    name: "Hydrated Lime",
    slug: "hydrated-lime",
    casNumber: "1305-62-0",
    category: "Water Treatment Chemicals",
    description: "Calcium hydroxide used in water softening, pH adjustment, and flue gas desulphurisation.",
    hsnCode: null,
    isActive: true,
    sortOrder: 4,
  },
  {
    id: "5",
    name: "Bleaching Powder",
    slug: "bleaching-powder",
    casNumber: "7778-54-3",
    category: "Water Treatment Chemicals",
    description: "Calcium hypochlorite-based powder used for water disinfection and industrial sanitation.",
    hsnCode: null,
    isActive: true,
    sortOrder: 5,
  },
  {
    id: "6",
    name: "Sodium Hypochlorite",
    slug: "sodium-hypochlorite",
    casNumber: "7681-52-9",
    category: "Water Treatment Chemicals",
    description: "Liquid disinfectant used for water chlorination, sanitation, and industrial cleaning.",
    hsnCode: null,
    isActive: true,
    sortOrder: 6,
  },
  {
    id: "7",
    name: "Poly Aluminium Chloride",
    slug: "poly-aluminium-chloride",
    casNumber: "1327-41-9",
    category: "Water Treatment Chemicals",
    description: "High-performance coagulant for turbidity removal in water and wastewater treatment plants.",
    hsnCode: null,
    isActive: true,
    sortOrder: 7,
  },
  {
    id: "8",
    name: "Antiscalant",
    slug: "antiscalant",
    casNumber: null,
    category: "Water Treatment Chemicals",
    description: "Prevents scale deposition in reverse osmosis membranes, cooling towers, and boiler systems.",
    hsnCode: null,
    isActive: true,
    sortOrder: 8,
  },
  {
    id: "9",
    name: "Poly Electrolyte",
    slug: "poly-electrolyte",
    casNumber: null,
    category: "Water Treatment Chemicals",
    description: "Polymeric flocculant used to enhance solid-liquid separation in water and effluent treatment.",
    hsnCode: null,
    isActive: true,
    sortOrder: 9,
  },
  {
    id: "10",
    name: "Scale Inhibitor",
    slug: "scale-inhibitor",
    casNumber: null,
    category: "Water Treatment Chemicals",
    description: "Prevents scale formation in boilers, cooling towers, and heat exchangers to improve efficiency.",
    hsnCode: null,
    isActive: true,
    sortOrder: 10,
  },
  {
    id: "11",
    name: "Corrosion Inhibitor",
    slug: "corrosion-inhibitor",
    casNumber: null,
    category: "Water Treatment Chemicals",
    description: "Protects metal surfaces in water circuits, pipelines, and boiler systems from corrosion damage.",
    hsnCode: null,
    isActive: true,
    sortOrder: 11,
  },
  {
    id: "12",
    name: "Biocide Dispersant",
    slug: "biocide-dispersant",
    casNumber: null,
    category: "Water Treatment Chemicals",
    description: "Controls microbiological growth and disperses biofilm in cooling towers and industrial water systems.",
    hsnCode: null,
    isActive: true,
    sortOrder: 12,
  },
  // ── Industrial Chemicals ───────────────────────────────────────────────────
  {
    id: "13",
    name: "Sulphuric Acid",
    slug: "sulphuric-acid",
    casNumber: "7664-93-9",
    category: "Industrial Chemicals",
    description: "Industrial-grade sulphuric acid used in pH control, chemical synthesis, and battery manufacturing.",
    hsnCode: null,
    isActive: true,
    sortOrder: 13,
  },
  {
    id: "14",
    name: "Caustic Soda LYE",
    slug: "caustic-soda-lye",
    casNumber: "1310-73-2",
    category: "Industrial Chemicals",
    description: "Sodium hydroxide solution used in water treatment, chemical processing, and industrial cleaning.",
    hsnCode: null,
    isActive: true,
    sortOrder: 14,
  },
  {
    id: "15",
    name: "Caustic Soda Flakes",
    slug: "caustic-soda-flakes",
    casNumber: "1310-73-2",
    category: "Industrial Chemicals",
    description: "Solid sodium hydroxide flakes for pH adjustment, saponification, and industrial applications.",
    hsnCode: null,
    isActive: true,
    sortOrder: 15,
  },
  {
    id: "16",
    name: "Hydrochloric Acid",
    slug: "hydrochloric-acid",
    casNumber: "7647-01-0",
    category: "Industrial Chemicals",
    description: "Industrial hydrochloric acid for pH correction, metal pickling, and chemical manufacturing.",
    hsnCode: null,
    isActive: true,
    sortOrder: 16,
  },
  {
    id: "17",
    name: "Liquid Ammonia",
    slug: "liquid-ammonia",
    casNumber: "7664-41-7",
    category: "Industrial Chemicals",
    description: "Industrial-grade liquid ammonia for thermal power plant conditioning and refrigeration systems.",
    hsnCode: null,
    isActive: true,
    sortOrder: 17,
  },
  {
    id: "18",
    name: "Hydrazine Hydrate",
    slug: "hydrazine-hydrate",
    casNumber: "7803-57-8",
    category: "Industrial Chemicals",
    description: "Used as an oxygen scavenger in high-pressure boiler water treatment in thermal power plants.",
    hsnCode: null,
    isActive: true,
    sortOrder: 18,
  },
  {
    id: "19",
    name: "Tri Sodium Phosphate",
    slug: "tri-sodium-phosphate",
    casNumber: "7601-54-9",
    category: "Industrial Chemicals",
    description: "Used for boiler water conditioning, scale prevention, and heavy-duty industrial cleaning.",
    hsnCode: null,
    isActive: true,
    sortOrder: 19,
  },
  {
    id: "20",
    name: "Di Sodium Phosphate",
    slug: "di-sodium-phosphate",
    casNumber: "7558-79-4",
    category: "Industrial Chemicals",
    description: "Buffering agent and corrosion inhibitor used in boiler water treatment and industrial processes.",
    hsnCode: null,
    isActive: true,
    sortOrder: 20,
  },
  {
    id: "21",
    name: "Silica Gel",
    slug: "silica-gel",
    casNumber: "7631-86-9",
    category: "Industrial Chemicals",
    description: "Amorphous silica desiccant used in transformer breathers and industrial moisture control.",
    hsnCode: null,
    isActive: true,
    sortOrder: 21,
  },
  {
    id: "22",
    name: "Activated Alumina",
    slug: "activated-alumina",
    casNumber: "1344-28-1",
    category: "Industrial Chemicals",
    description: "Highly porous aluminium oxide used for fluoride removal, defluoridation, and water purification.",
    hsnCode: null,
    isActive: true,
    sortOrder: 22,
  },
  {
    id: "23",
    name: "Sodium Silicate",
    slug: "sodium-silicate",
    casNumber: "1344-09-8",
    category: "Industrial Chemicals",
    description: "Water glass used as a corrosion inhibitor, binder, and sealing agent in industrial processes.",
    hsnCode: null,
    isActive: true,
    sortOrder: 23,
  },
  // ── Lab Equipment & Reagents ───────────────────────────────────────────────
  {
    id: "24",
    name: "Water Chemistry Lab Equipment",
    slug: "water-chemistry-lab-equipment",
    casNumber: null,
    category: "Lab Equipment & Reagents",
    description: "Comprehensive laboratory equipment for water quality analysis in power plants and treatment facilities.",
    hsnCode: null,
    isActive: true,
    sortOrder: 24,
  },
  {
    id: "25",
    name: "Instruments & Reagents",
    slug: "instruments-reagents",
    casNumber: null,
    category: "Lab Equipment & Reagents",
    description: "Precision lab instruments and chemical reagents for industrial quality testing and compliance.",
    hsnCode: null,
    isActive: true,
    sortOrder: 25,
  },
  {
    id: "26",
    name: "Coal Lab Equipment",
    slug: "coal-lab-equipment",
    casNumber: null,
    category: "Lab Equipment & Reagents",
    description: "Specialised equipment for coal quality testing including calorific value, ash content, and moisture analysis.",
    hsnCode: null,
    isActive: true,
    sortOrder: 26,
  },
]

export const inquiries: Inquiry[] = [
  {
    id: "1",
    name: "Ramesh Verma",
    email: "ramesh@powercontractors.in",
    phone: "+91 94151 11111",
    company: "Verma Power Contractors",
    message: "We need bulk supply of Bleaching Powder and Caustic Soda for our water treatment contract at a thermal power plant. Please share your best rates.",
    productId: "1",
    productName: "Bleaching Powder",
    status: "NEW",
    adminNotes: null,
    createdAt: "2026-02-18T10:30:00Z",
  },
  {
    id: "2",
    name: "Sunil Tiwari",
    email: "sunil.tiwari@industrialworks.com",
    phone: "+91 99887 22222",
    company: "Industrial Works MP",
    message: "Looking for a regular supplier of Ferric Alum and Lime for our water purification unit in Madhya Pradesh. Monthly requirement: 2 tonnes each.",
    productId: "3",
    productName: "Ferric Alum",
    status: "READ",
    adminNotes: "Sent pricing sheet via email",
    createdAt: "2026-02-16T14:15:00Z",
  },
  {
    id: "3",
    name: "Arvind Singh",
    email: "arvind@boilerservices.co.in",
    phone: null,
    company: "Boiler Services Bihar",
    message: "Please provide a quotation for Hydrazine and Liquid Ammonia for boiler water treatment. We service multiple power plants in Bihar.",
    productId: "4",
    productName: "Hydrazine",
    status: "REPLIED",
    adminNotes: "Sent quotation with delivery terms. Follow up scheduled for next week.",
    createdAt: "2026-02-14T09:00:00Z",
  },
  {
    id: "4",
    name: "Meena Gupta",
    email: "meena@watertreatment.in",
    phone: "+91 87654 33333",
    company: "Gupta Water Treatment",
    message: "Need Non-Ferric Alum and Bleaching Powder for a municipal water treatment project in Chhattisgarh. Please share availability and rates.",
    productId: "7",
    productName: "Non-Ferric Alum",
    status: "CLOSED",
    adminNotes: "Order fulfilled. Customer satisfied with quality.",
    createdAt: "2026-02-10T16:45:00Z",
  },
]
