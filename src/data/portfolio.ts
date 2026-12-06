export interface FocusArea {
  index: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organisation: string;
  location: string;
  dates: string;
  bullets: string[];
  projectUrl?: string;
  previewImage?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  problem: string;
  contribution: string;
  tools: string[];
  outcome?: string;
  linkLabel?: string;
  linkUrl?: string;
  image?: string;
}

export interface EducationItem {
  id: string;
  qualification: string;
  institution: string;
  dates: string;
  details?: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
}

export interface PortfolioData {
  displayName: string;
  preferredName: string;
  nameLines: [string, string];
  headline: string;
  careerDirection: string;
  location: string;
  heroSummary: string;
  portraitCutoutSrc: string;
  portraitCutoutAlt: string;
  portraitFormalSrc: string;
  portraitFormalAlt: string;
  resumePdfUrl: string;
  skills: string[];
  aboutParagraphs: string[];
  focusAreas: FocusArea[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  languages: LanguageItem[];
  highlights: HighlightMetric[];
  recommendation?: {
    quote: string;
    attribution: string;
  };
  contact: {
    heading: string;
    invitation: string;
    email: string;
    phone: string;
    profiles: Array<{ label: string; href: string }>;
  };
}

export const portfolioData: PortfolioData = {
  displayName: 'Sarweshwaran R',
  preferredName: 'Sarweshwaran',
  nameLines: ['SARWESH', 'WARAN R'],
  headline: 'Accounts Executive',
  careerDirection: 'Finance & Accounts · IT Industry',
  location: 'Hosur, Tamil Nadu',
  heroSummary:
    'Accounts Executive with hands-on SAP transaction, GRN processing, and stock reconciliation experience at Ather Energy and Stellar TVS, pursuing finance and accounts roles in the IT industry.',
  portraitCutoutSrc: '/portrait-cutout.png',
  portraitCutoutAlt: 'Cut-out portrait of Sarweshwaran R',
  portraitFormalSrc: '/portrait-formal.jpg',
  portraitFormalAlt: 'Formal portrait of Sarweshwaran R in a black blazer',
  resumePdfUrl: '/Sarweshwaran_R_Resume.pdf',
  skills: [
    'SAP Data Entry (GRN)',
    'Inward & Outward Logistics',
    'Stock Reconciliation',
    'Perpetual Inventory',
    'Microsoft Excel',
    'Microsoft Word',
    'Audit Trail Documentation',
    'Putaway & Storage Control',
    'Bulk Order Processing',
    'Safety & Quality Compliance',
  ],
  aboutParagraphs: [
    'I am an Accounts Executive based in Hosur, Tamil Nadu, with a strong operational foundation in SAP system transactions, Goods Receipt Note (GRN) processing, stock reconciliation, and audit trail documentation across manufacturing and electric vehicle supply chains.',
    'Having managed high-volume inward/outward records at Ather Energy Pvt. Ltd. and inventory controls at Stellar TVS Parts Management while pursuing my B.Sc. in Computer Science, I am looking to bring that ledger-level accuracy and systems discipline to finance and accounts teams in the IT industry.',
  ],
  focusAreas: [
    {
      index: '01',
      title: 'SAP & Ledger Accuracy',
      description:
        'Execute high-volume SAP entries for GRN, inward, outward, DOL, and Non-DOL movements to keep real-time stock and transaction records consistent.',
    },
    {
      index: '02',
      title: 'Reconciliation & Audit Trails',
      description:
        'Maintain physical stock records, warehouse documentation, and audit trails using structured verification and Microsoft Excel & Word reporting.',
    },
    {
      index: '03',
      title: 'IT Finance & CS Foundation',
      description:
        'Pair practical accounts and inventory control discipline with ongoing B.Sc. Computer Science studies to support tech-enabled finance operations.',
    },
  ],
  experience: [
    {
      id: 'ather-energy',
      role: 'Warehouse Associate',
      organisation: 'Ather Energy Pvt. Ltd.',
      location: 'Hosur',
      dates: 'Dec 2024 – June 2025',
      bullets: [
        'Managed high-volume SAP system entries for GRN, inward, outward, DOL, and Non-DOL parts to maintain real-time inventory tracking.',
        'Executed systematic putaway strategies, maintained storage location records, and verified exact parts identification to mitigate picking errors.',
        'Handled bulk order processing, packing methodologies, and dispatch support while adhering to safety and quality protocols.',
      ],
    },
    {
      id: 'stellar-tvs',
      role: 'Warehouse & Parts Management Executive',
      organisation: 'Stellar TVS Parts Management',
      location: 'Hosur',
      dates: 'Apr 2024 – Nov 2024',
      bullets: [
        'Supported day-to-day warehouse operations and inventory control systems within a fast-paced manufacturing environment.',
        'Accurately received, stored, and issued materials across production and logistics streams.',
        'Maintained meticulous warehouse documentation, audit trails, and physical stock records.',
      ],
    },
  ],
  projects: [],
  education: [
    {
      id: 'bsc-cs',
      qualification: 'Bachelor of Science (B.Sc.) in Computer Science',
      institution: 'Periyar University – Centre for Distance and Online Education (Correspondence)',
      dates: 'Currently Pursuing – Second Year',
    },
    {
      id: 'hsc',
      qualification: 'Higher Secondary Certificate (HSC)',
      institution: 'Government Higher Secondary School, Mathigiri',
      dates: 'Score: 60%',
    },
  ],
  languages: [
    { language: 'Tamil', proficiency: 'Native / Fluent' },
    { language: 'English', proficiency: 'Professional Working Proficiency' },
    { language: 'Hindi', proficiency: 'Fluent' },
  ],
  highlights: [],
  contact: {
    heading: 'Let’s connect on finance & accounts roles.',
    invitation:
      'Currently working as an Accounts Executive and open to finance and accounts opportunities in the IT industry. Reach out directly by email or phone.',
    email: 'sarweshwaran07tech@gmail.com',
    phone: '+91 7603826428',
    profiles: [],
  },
};
