export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconName:
    | 'Building2'
    | 'UserSquare2'
    | 'ShoppingBag'
    | 'LayoutTemplate'
    | 'Scissors'
    | 'Smartphone'
    | 'RefreshCw'
    | 'Briefcase'
    | 'Wrench'
    | 'Gauge';
}

export interface PricingPackage {
  id: string;
  code: string;
  name: string;
  price: string;
  numericPrice: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaLabel: string;
  whatsappMessage: string;
}

export type ProjectCategory =
  | 'All'
  | 'Business Websites'
  | 'Salon Websites'
  | 'Portfolio Websites'
  | 'E-commerce Websites'
  | 'Landing Pages';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  highlights: string[];
  image?: string;
  /** Replace with your real live website URL when available */
  liveUrl?: string;
  previewVariant?: 'landing-saas' | 'business-consult';
  isSamplePreview: boolean;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'Palette'
    | 'IndianRupee'
    | 'Smartphone'
    | 'Sparkles'
    | 'Zap'
    | 'MessageSquare'
    | 'MessageCircle'
    | 'TrendingUp';
}

export const BUSINESS_INFO = {
  brandName: 'DEVELOPER ANAND',
  brandTitle: 'Developer Anand',
  ownerName: 'Anand Raghavan',
  profession: 'Professional Website Developer',
  category: 'Website Development',
  locationShort: 'Shastri Nagar, Patna, Bihar',
  locationFull: 'Shastri Nagar, Patna, Bihar, India',
  phoneDisplay: '+91 7370979895',
  whatsappDigits: '917370979895',
  email: 'Anandmdp01@gmail.com',
  instagramHandle: 'life_original___',
  instagramUrl: 'https://www.instagram.com/life_original___?avpt=b2JvYXc2czB1NHQ1',
  heroPortrait: '/assets/aistudio/pic_20_84fb3170.jpeg',
  aboutImage: '/src/assets/images/about_developer_workspace_1798553558281.jpg',
} as const;

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Services', href: '#services'},
  {label: 'About Me', href: '#about'},
  {label: 'Projects', href: '#projects'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Pricing', href: '#pricing'},
  {label: 'Contact', href: '#contact'},
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-website',
    index: '01',
    title: 'Business Website Development',
    description:
      'Credible, conversion-focused company websites built to showcase your services and bring steady client inquiries.',
    iconName: 'Building2',
  },
  {
    id: 'portfolio-website',
    index: '02',
    title: 'Portfolio Website Development',
    description:
      'Clean visual showcases tailored for freelancers, photographers, agencies, and creative professionals.',
    iconName: 'UserSquare2',
  },
  {
    id: 'ecommerce-website',
    index: '03',
    title: 'E-commerce Website Development',
    description:
      'Smooth online storefronts with organized product catalogs, mobile checkout flows, and WhatsApp order links.',
    iconName: 'ShoppingBag',
  },
  {
    id: 'landing-page',
    index: '04',
    title: 'Landing Page Development',
    description:
      'Focused single-page websites engineered for ad campaigns, product launches, and direct lead generation.',
    iconName: 'LayoutTemplate',
  },
  {
    id: 'salon-beauty',
    index: '05',
    title: 'Salon & Beauty Website',
    description:
      'Elegant studio websites featuring service menus, style galleries, pricing lists, and one-tap appointment booking.',
    iconName: 'Scissors',
  },
  {
    id: 'responsive-design',
    index: '06',
    title: 'Responsive Website Design',
    description:
      'Layouts carefully crafted to stay sharp, balanced, and easy to navigate on Android phones, iPhones, tablets, and desktops.',
    iconName: 'Smartphone',
  },
  {
    id: 'website-redesign',
    index: '07',
    title: 'Website Redesign',
    description:
      'Transform outdated websites into modern, fast, and trustworthy digital experiences aligned with your brand.',
    iconName: 'RefreshCw',
  },
  {
    id: 'personal-portfolio',
    index: '08',
    title: 'Personal Portfolio Website',
    description:
      'Distinctive personal brand sites for entrepreneurs, consultants, students, and executives building authority online.',
    iconName: 'Briefcase',
  },
  {
    id: 'website-maintenance',
    index: '09',
    title: 'Website Maintenance',
    description:
      'Reliable content updates, layout fixes, security checks, and ongoing technical care so your site stays dependable.',
    iconName: 'Wrench',
  },
  {
    id: 'website-optimization',
    index: '10',
    title: 'Business Website Optimization',
    description:
      'Speed tuning, mobile usability improvements, and clean SEO structure to help visitors stay longer and convert faster.',
    iconName: 'Gauge',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter',
    code: 'PACKAGE 01',
    name: 'STARTER',
    price: '₹9,999',
    numericPrice: '9,999',
    description: 'Basic website development package.',
    features: [
      'Basic website development package',
      'Clean single-section starter layout',
      'Mobile-friendly viewing',
      'Direct WhatsApp contact button',
    ],
    ctaLabel: 'Get Started',
    whatsappMessage:
      'Hello Anand, I am interested in your Starter Website Package of ₹9,999. Please share more details.',
  },
  {
    id: 'basic',
    code: 'PACKAGE 02',
    name: 'BASIC',
    price: '₹13,999',
    numericPrice: '13,999',
    description: 'Ideal for small businesses getting started online with clarity.',
    features: [
      'Professional website design',
      'Responsive mobile-friendly layout',
      'Up to 5 pages',
      'Contact information section',
      'WhatsApp integration',
      'Basic SEO structure',
    ],
    ctaLabel: 'Get Started',
    whatsappMessage:
      'Hello Anand, I am interested in your Basic Website Package of ₹13,999. Please share more details.',
  },
  {
    id: 'professional',
    code: 'PACKAGE 03',
    name: 'PROFESSIONAL',
    price: '₹19,999',
    numericPrice: '19,999',
    description: 'Built for growing businesses that want custom design and stronger conversions.',
    popular: true,
    features: [
      'Premium custom website design',
      'Up to 10 pages',
      'Mobile and tablet responsive',
      'Professional animations',
      'WhatsApp integration',
      'Contact form',
      'SEO-friendly structure',
      'Social media integration',
      'Modern UI/UX',
    ],
    ctaLabel: 'Get Started',
    whatsappMessage:
      'Hello Anand, I am interested in your Professional Website Package of ₹19,999. Please share more details.',
  },
  {
    id: 'premium',
    code: 'PACKAGE 04',
    name: 'PREMIUM',
    price: '₹29,999',
    numericPrice: '29,999',
    description: 'Full-scale bespoke web presence designed for high-impact brands.',
    features: [
      'Advanced custom website design',
      'Up to 15 pages',
      'Premium UI/UX',
      'Advanced animations',
      'WhatsApp integration',
      'Advanced contact form',
      'SEO optimization',
      'Social media integration',
      'Performance optimization',
      'Premium business presentation',
    ],
    ctaLabel: 'Get Started',
    whatsappMessage:
      'Hello Anand, I am interested in your Premium Website Package of ₹29,999. Please share more details.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Business Websites',
  'Salon Websites',
  'Portfolio Websites',
  'E-commerce Websites',
  'Landing Pages',
];

/**
 * Sample project showcase items.
 * To add your real projects later, update `title`, `summary`, `image`,
 * `liveUrl`, and set `isSamplePreview: false`.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'sample-business-corp',
    title: 'Modern Corporate Business Concept',
    category: 'Business Websites',
    summary:
      'Sample corporate layout featuring bold hero messaging, structured services overview, and direct inquiry conversion paths.',
    highlights: ['Multi-section business layout', 'Mobile-first grid', 'WhatsApp lead CTA'],
    image: '/src/assets/images/project_business_site_1798553558233.jpg',
    liveUrl: '',
    isSamplePreview: true,
  },
  {
    id: 'sample-salon-studio',
    title: 'Luxury Salon & Beauty Studio Concept',
    category: 'Salon Websites',
    summary:
      'Sample salon showcase designed with editorial dark aesthetics, treatment galleries, and streamlined appointment booking flow.',
    highlights: ['Service & pricing menu', 'Gallery showcase', 'Quick booking callout'],
    image: '/src/assets/images/project_salon_site_1798553560094.jpg',
    liveUrl: '',
    isSamplePreview: true,
  },
  {
    id: 'sample-ecommerce-store',
    title: 'Minimal Product Storefront Concept',
    category: 'E-commerce Websites',
    summary:
      'Sample online store design built around crisp product photography, clean category navigation, and friction-free cart controls.',
    highlights: ['Product showcase grid', 'Fast browsing layout', 'Clear checkout actions'],
    image: '/src/assets/images/project_ecommerce_site_1798553560877.jpg',
    liveUrl: '',
    isSamplePreview: true,
  },
  {
    id: 'sample-creative-portfolio',
    title: 'Creative Personal Portfolio Concept',
    category: 'Portfolio Websites',
    summary:
      'Sample personal portfolio structured with asymmetric work grids, strong typography, and crisp dark-mode contrast.',
    highlights: ['Case study gallery', 'Minimal navigation', 'Social links integration'],
    image: '/src/assets/images/project_portfolio_site_1798553561382.jpg',
    liveUrl: '',
    isSamplePreview: true,
  },
  {
    id: 'sample-landing-campaign',
    title: 'High-Converting Product Landing Page',
    category: 'Landing Pages',
    summary:
      'Sample campaign landing page built for fast loading, clear benefit hierarchy, and direct WhatsApp or form conversion.',
    highlights: ['Focused hero funnel', 'Clear pricing bands', 'Mobile-optimized CTA'],
    previewVariant: 'landing-saas',
    liveUrl: '',
    isSamplePreview: true,
  },
  {
    id: 'sample-business-local',
    title: 'Local Service Business Showcase',
    category: 'Business Websites',
    summary:
      'Sample service-provider website emphasizing local credibility, transparent pricing cards, and direct phone and WhatsApp contact.',
    highlights: ['Local SEO structure', 'Clear contact details', 'Fast responsive UI'],
    previewVariant: 'business-consult',
    liveUrl: '',
    isSamplePreview: true,
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'premium-design',
    title: 'Premium Website Design',
    description: 'Clean, modern aesthetics tailored to elevate your brand credibility from the first glance.',
    iconName: 'Palette',
  },
  {
    id: 'affordable-pricing',
    title: 'Affordable Pricing',
    description: 'Transparent packages starting at ₹409 with clear deliverables and zero hidden surprises.',
    iconName: 'IndianRupee',
  },
  {
    id: 'mobile-responsive',
    title: 'Mobile Responsive Design',
    description: 'Smooth browsing across Android phones, iPhones, tablets, laptops, and large monitors.',
    iconName: 'Smartphone',
  },
  {
    id: 'modern-ui',
    title: 'Modern UI/UX',
    description: 'Thoughtful spacing, legible typography, and intuitive journeys that guide visitors to act.',
    iconName: 'Sparkles',
  },
  {
    id: 'fast-loading',
    title: 'Fast Loading Websites',
    description: 'Lean frontend code and optimized assets built to open quickly even on mobile data.',
    iconName: 'Zap',
  },
  {
    id: 'professional-comms',
    title: 'Professional Communication',
    description: 'Direct updates with the developer building your site—no middlemen or slow ticket queues.',
    iconName: 'MessageSquare',
  },
  {
    id: 'whatsapp-support',
    title: 'WhatsApp Support',
    description: 'Convenient direct support on WhatsApp for quick changes, guidance, and project feedback.',
    iconName: 'MessageCircle',
  },
  {
    id: 'business-focused',
    title: 'Business-Focused Solutions',
    description: 'Every layout is crafted to turn website visitors into genuine calls, messages, and orders.',
    iconName: 'TrendingUp',
  },
];
