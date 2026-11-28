// ============================================================
// PROJECTS DATA — G A Palve and Company Infrastructure Portfolio
// ============================================================

export interface Project {
  id: string;
  title: string;
  location: string;
  category: string;
  categorySlug: string;
  year?: string;
  shortDescription: string;
  overview: string;
  scope: string[];
  status: string;
  coverImage: string;
  gallery: string[];
  featured: boolean;
  metrics?: {
    label: string;
    value: string;
  }[];
}

export const projectCategories = [
  { label: "All Projects", slug: "all" },
  { label: "Highways & Roads", slug: "roads" },
  { label: "Civil & Infrastructure", slug: "civil" },
  { label: "Buildings & Towers", slug: "buildings" },
  { label: "Water & Utilities", slug: "water" },
  { label: "Solar & Clean Energy", slug: "solar" },
  { label: "Land Development", slug: "land" },
];

export const projects: Project[] = [
  {
    id: "national-highway-expansion",
    title: "Arterial Highway 4-Lane Expansion Corridor",
    location: "Pune, Maharashtra",
    category: "Highways & Roads",
    categorySlug: "roads",
    year: "2024",
    shortDescription:
      "28-kilometer heavy-duty highway widening and asphalt resurfacing with cross-drainage culverts and grade separators.",
    overview:
      "This flagship highway development involved upgrading a congested 2-lane roadway into an engineered 4-lane divided carriageway. The scope included extensive earthwork, dense bituminous macadam (DBM) paving, construction of 14 box culverts, high-visibility signage, and anti-crash barriers meeting national highway safety specifications.",
    scope: [
      "4-lane highway geometric widening across 28 km",
      "Excavation, embankment compaction & sub-base grading",
      "Dense bituminous macadam & bituminous concrete wearing coat",
      "Construction of 14 reinforced concrete box culverts",
      "Solar-powered highway lighting & retro-reflective signage",
    ],
    status: "Successfully Completed",
    coverImage: "/images/hero/road-construction.jpg",
    gallery: [
      "/images/hero/road-construction.jpg",
      "/images/hero/highway.jpg",
      "/images/hero/jcb-earthmoving.jpg",
    ],
    featured: true,
    metrics: [
      { label: "Total Length", value: "28 Kilometers" },
      { label: "Culverts Built", value: "14 Structures" },
      { label: "Execution Time", value: "14 Months" },
    ],
  },
  {
    id: "potable-water-transmission",
    title: "Regional Bulk Water Supply & Reservoir Network",
    location: "Baramati, Pune District, Maharashtra",
    category: "Water & Utilities",
    categorySlug: "water",
    year: "2024",
    shortDescription:
      "45 km ductile iron water pipeline network with 2 high-capacity pump houses and 3 elevated service reservoirs.",
    overview:
      "A transformative public utility infrastructure project delivering drinking water to over 75,000 residents across rural and semi-urban clusters. Included raw water intake pump stations, underground ductile iron (DI K9) pipeline laying, electro-mechanical pump installations, automated SCADA monitoring, and elevated water storage tanks.",
    scope: [
      "45 km DI K9 pipeline excavation, laying & hydrostatic pressure testing",
      "Construction of 3 elevated service reservoirs (total 3.5 ML capacity)",
      "High-head raw and clear water pumping stations",
      "Valve chambers, surge protection & pressure relief valves",
      "SCADA-integrated flow meters and remote monitoring station",
    ],
    status: "Operational / Handed Over",
    coverImage: "/images/hero/water-supply-pipeline.jpg",
    gallery: [
      "/images/hero/water-supply-pipeline.jpg",
      "/images/hero/water-infrastructure.jpg",
      "/images/hero/well-excavation.jpg",
    ],
    featured: true,
    metrics: [
      { label: "Pipeline Span", value: "45 Kilometers" },
      { label: "Storage Capacity", value: "3.5 Million Liters" },
      { label: "Beneficiaries", value: "75,000+ Citizens" },
    ],
  },
  {
    id: "rural-well-development",
    title: "Rural Well Construction & Water Resource Development",
    location: "Karjat, Ahilyanagar District, Maharashtra",
    category: "Water & Utilities",
    categorySlug: "water",
    year: "2023",
    shortDescription:
      "Community well construction, borehole development and source augmentation for rural water supply schemes.",
    overview:
      "A public water resource development programme executed for rural clusters with limited year-round access to safe water. Works included well excavation, structural lining, aquifer-based borehole development, pump installations and a community operated distribution network.",
    scope: [
      "Site survey, aquifer assessment & source selection",
      "Open well excavation, lining & safety parapets",
      "Borehole drilling, casing development & pump installation",
      "Water quality testing and commissioning support",
      "Community training for operation and routine maintenance",
    ],
    status: "Handed Over to Local Bodies",
    coverImage: "/images/hero/well-excavation.jpg",
    gallery: [
      "/images/hero/well-excavation.jpg",
      "/images/hero/water-supply-pipeline.jpg",
    ],
    featured: false,
    metrics: [
      { label: "Wells Developed", value: "18 Sources" },
      { label: "Beneficiary Villages", value: "7 Villages" },
      { label: "Execution Period", value: "9 Months" },
    ],
  },
  {
    id: "rcc-road-over-bridge",
    title: "RCC Road Over Bridge & Approach Works",
    location: "Pune, Maharashtra",
    category: "Civil & Infrastructure",
    categorySlug: "civil",
    year: "2024",
    shortDescription:
      "Reinforced concrete road over bridge with pile foundations, abutments and approach embankments for uninterrupted traffic movement.",
    overview:
      "A grade-separated road over bridge executed to remove a busy railway-level crossing and improve corridor safety. Works included bored pile foundations, RCC abutments and pier caps, precast deck girders, bearing installations, retaining walls and approach road paving with drainage and crash barriers.",
    scope: [
      "Bored pile foundations and pile cap construction",
      "RCC abutments, piers and deck girder erection",
      "Bearing, expansion joint and wearing coat installation",
      "Approach embankments with RET retaining walls",
      "Crash barriers, road markings and drainage works",
    ],
    status: "Completed & Handed Over",
    coverImage: "/images/hero/bridge-construction.jpg",
    gallery: [
      "/images/hero/bridge-construction.jpg",
      "/images/hero/tower-cranes.jpg",
      "/images/hero/construction.jpg",
    ],
    featured: true,
    metrics: [
      { label: "Structure", value: "RCC Road Over Bridge" },
      { label: "Approach Works", value: "1.2 Kilometers" },
      { label: "Execution Time", value: "12 Months" },
    ],
  },
  {
    id: "solar-power-farm",
    title: "Ground-Mounted Solar Power Farm",
    location: "Ahilyanagar, Maharashtra",
    category: "Solar & Clean Energy",
    categorySlug: "solar",
    year: "2024",
    shortDescription:
      "Ground-mounted photovoltaic solar farm with module mounting structures, inverters and grid connectivity.",
    overview:
      "A clean-energy installation developed on prepared land to supply reliable daytime power to nearby community and irrigation loads. The scope covered site grading, pile-driven module mounting structures, PV module installation, inverter and transformer rooms, earthing, cabling and grid interconnection.",
    scope: [
      "Site survey, grading and boundary development",
      "Hot-dip galvanized module mounting structures",
      "PV module mounting, cabling and string testing",
      "Inverter, transformer and control room installation",
      "Earthing, lightning protection and grid connection",
    ],
    status: "Commissioned & Operational",
    coverImage: "/images/hero/solar-farm.jpg",
    gallery: [
      "/images/hero/solar-farm.jpg",
      "/images/hero/land-development.jpg",
    ],
    featured: true,
    metrics: [
      { label: "Plant Type", value: "Ground-Mounted PV" },
      { label: "Commissioned", value: "2024" },
      { label: "Connectivity", value: "Grid-Tied" },
    ],
  },
  {
    id: "industrial-land-development",
    title: "Industrial Land Development & Site Grading",
    location: "Satara, Maharashtra",
    category: "Land Development",
    categorySlug: "land",
    year: "2023",
    shortDescription:
      "Large-scale land leveling, earthwork, internal roads and drainage for industrial plot development.",
    overview:
      "A greenfield land development package converting uneven terrain into serviced, plot-ready land. Works included surveying and setting out, cutting and filling with controlled compaction, internal asphalt roads, storm-water drainage, boundary walls and water and power infrastructure corridors.",
    scope: [
      "Topographic survey, setting out and site clearance",
      "Cut-and-fill earthwork with layered compaction",
      "Internal road network and storm-water drains",
      "Boundary wall, fence and site entry works",
      "Water supply and utility trenching support",
    ],
    status: "Successfully Completed",
    coverImage: "/images/hero/land-development.jpg",
    gallery: [
      "/images/hero/land-development.jpg",
      "/images/hero/jcb-earthmoving.jpg",
      "/images/hero/construction.jpg",
    ],
    featured: false,
    metrics: [
      { label: "Developed Area", value: "45 Acres" },
      { label: "Earthwork", value: "2.1 Lakh Cu.m." },
      { label: "Execution Time", value: "10 Months" },
    ],
  },
  {
    id: "local-road-improvement",
    title: "Local Road Improvement Works",
    location: "Nashik, Maharashtra",
    category: "Highways & Roads",
    categorySlug: "roads",
    year: "2024",
    shortDescription:
      "Completed road surfacing, shoulder repairs and drainage improvements for local access roads.",
    overview:
      "Local road improvement works focused on repairing road surfaces and upgrading roadside drainage to support safer, more dependable access for nearby communities.",
    scope: [
      "Road surface repairs and resurfacing",
      "Road shoulder grading",
      "Roadside drainage improvements",
      "Final finishing and site clean-up",
    ],
    status: "Successfully Completed",
    coverImage: "/images/hero/road-construction.jpg",
    gallery: [
      "/images/hero/road-construction.jpg",
      "/images/hero/highway.jpg",
      "/images/hero/jcb-earthmoving.jpg",
    ],
    featured: false,
  },
];
