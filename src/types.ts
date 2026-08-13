export interface ServiceItem {
  id: string;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  suitableAgeGroup: string;
  sessionDuration: string;
  price: string;
  priceNote?: string;
  imageUrl: string;
  category: string;
  isActive: boolean;
}

export interface ConditionItem {
  id: string;
  title: string;
  simpleExplanation: string;
  commonSigns: string[];
  whenToConsider: string;
  iconName: string;
}

export interface FeeItem {
  id: string;
  title: string;
  description: string;
  priceText: string;
  notes?: string;
}

export interface ScheduleDay {
  day: string;
  timeSlot: string;
  status: 'open' | 'closed' | 'holiday';
}

export interface TestimonialItem {
  id: string;
  displayName: string;
  relation: string; // e.g. "Parent of 6yo child"
  review: string;
  rating: number;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  altText: string;
  category: string;
}

export interface TrustStat {
  id: string;
  label: string;
  value: string;
}

export interface SiteConfig {
  // Doctor Profile
  doctorName: string;
  clinicName: string;
  professionalTitle: string;
  doctorPhoto: string;
  qualifications: string;
  specialization: string;
  experienceYears: string;
  registration: string; // e.g. Khabar clinic university peshawar
  languages: string;
  bio: string;
  expertiseAreas: string[];
  trustStats: TrustStat[];

  // Clinic Location & Contact
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  province: string;
  country: string;
  googleMapsUrl: string;
  openingHoursNotice: string;
  schedule: ScheduleDay[];

  // Visual Assets
  clinicHeroImage: string;
  clinicLogo: string;

  // Content Arrays
  services: ServiceItem[];
  conditions: ConditionItem[];
  fees: FeeItem[];
  testimonials: TestimonialItem[];
  faqs: FAQItem[];
  gallery: GalleryItem[];

  // Payment Settings
  paymentSettings: {
    instructions: string;
    whatsappNumber: string;
    allowDirectInquiry: boolean;
  };

  // SEO & Meta
  seo: {
    pageTitle: string;
    metaDescription: string;
    keywords: string;
    openGraphImage: string;
  };

  // Social Links
  socialMedia: {
    whatsapp: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };

  // Disclaimers
  disclaimerText: string;
  emergencyNotice: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  parentGuardianName?: string;
  age: string;
  phone: string;
  whatsapp: string;
  email?: string;
  city: string;
  preferredDate: string;
  preferredTime: string;
  patientType: 'New Patient' | 'Existing Patient';
  consultationType: 'In-Person' | 'Online Consultation';
  serviceRequired: string;
  preferredLanguage: string;
  additionalMessage?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Rescheduled';
  createdAt: string;
  adminNotes?: string;
}
