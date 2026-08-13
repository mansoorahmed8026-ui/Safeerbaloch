import { SiteConfig, Appointment } from '../types';

export const defaultConfig: SiteConfig = {
  doctorName: "Dr SAFEER MENGAL",
  clinicName: "Dr SAFEER MENGAL clinic",
  professionalTitle: "Speech Therapist / Speech-Language Pathologist",
  doctorPhoto: "/src/assets/images/doctor_portrait_exact_1786559003755.jpg",
  clinicHeroImage: "/src/assets/images/clinic_hero_bg_1786550635788.jpg",
  clinicLogo: "/src/assets/images/clinic_logo_1786550669226.jpg",

  qualifications: "Bs in SLP",
  specialization: "Speech-Language Pathology & Communication Disorders",
  experienceYears: "4",
  registration: "Khabar clinic university peshawar",
  languages: "Urdu and English",
  bio: "Dr. Safeer Mengal is a dedicated Speech-Language Pathologist with 4 years of clinical experience specializing in pediatric and adult communication challenges. Committed to providing compassionate, evidence-based speech, articulation, fluency, and voice therapy tailored to every individual's unique communication journey in Mansehra and surrounding KPK regions.",

  expertiseAreas: [
    "Speech Development",
    "Language Development",
    "Articulation",
    "Fluency & Stuttering",
    "Voice Therapy",
    "Communication Skills",
    "Pediatric Speech Therapy",
    "Adult Speech Therapy"
  ],

  trustStats: [
    { id: "stat-1", label: "Years Experience", value: "4 Years" },
    { id: "stat-2", label: "Patients Supported", value: "1000+" },
    { id: "stat-3", label: "SLP Certification", value: "BS in SLP" }
  ],

  phone: "03313296955",
  whatsapp: "+92 3313296955",
  email: "safeermengal0019@gmail.com",
  address: "Pakistan kpk mansehra",
  city: "Mansehra",
  province: "KPK",
  country: "Pakistan",
  googleMapsUrl: "https://maps.google.com/?q=Mansehra+KPK+Pakistan",
  openingHoursNotice: "4pm to 12pm",

  schedule: [
    { day: "Monday", timeSlot: "4pm to 12pm", status: "open" },
    { day: "Tuesday", timeSlot: "4pm to 12pm", status: "open" },
    { day: "Wednesday", timeSlot: "4pm to 12pm", status: "open" },
    { day: "Thursday", timeSlot: "4pm to 12pm", status: "open" },
    { day: "Friday", timeSlot: "4pm to 12pm", status: "open" },
    { day: "Saturday", timeSlot: "4pm to 12pm", status: "open" },
    { day: "Sunday", timeSlot: "Closed / 4pm to 12pm", status: "closed" }
  ],

  services: [
    {
      id: "srv-1",
      name: "Speech Delay Therapy",
      shortDescription: "Specialized intervention for children experiencing delays in speaking first words or sentences.",
      detailedDescription: "Designed for toddlers and young children who are behind expected developmental milestones in speech production. Through playful, engaging activities, we help stimulate vocalization and speech output.",
      suitableAgeGroup: "Children (1.5 to 7 years)",
      sessionDuration: "45 Minutes",
      price: "Contact the team about fees.",
      priceNote: "Flexible scheduling and personalized therapy plan",
      imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800",
      category: "Pediatric Therapy",
      isActive: true
    },
    {
      id: "srv-2",
      name: "Language Delay Therapy",
      shortDescription: "Comprehensive support for understanding (receptive) and expressing (expressive) thoughts clearly.",
      detailedDescription: "Focuses on sentence formation, vocabulary acquisition, understanding instructions, and expressing ideas accurately for school readiness and daily interaction.",
      suitableAgeGroup: "Children & Teens (2 to 16 years)",
      sessionDuration: "45 Minutes",
      price: "Contact the team about fees.",
      priceNote: "Individualized communication goals",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
      category: "Pediatric Therapy",
      isActive: true
    },
    {
      id: "srv-3",
      name: "Articulation Therapy",
      shortDescription: "Targeting speech sound clarity, pronunciation accuracy, and phonological corrections.",
      detailedDescription: "Helps children and adults accurately produce specific speech sounds (e.g. 'R', 'S', 'L', 'TH' sounds) to eliminate lisping or unclear speech.",
      suitableAgeGroup: "All Ages (3+ years)",
      sessionDuration: "40 Minutes",
      price: "Contact the team about fees.",
      priceNote: "Includes home practice exercises",
      imageUrl: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800",
      category: "Speech & Sound",
      isActive: true
    },
    {
      id: "srv-4",
      name: "Stuttering / Fluency Support",
      shortDescription: "Techniques to reduce stammering, manage speech blocks, and build natural fluency.",
      detailedDescription: "Evidence-based fluency shaping and stuttering modification techniques designed to build confidence, reduce speech anxiety, and smooth out speech flow.",
      suitableAgeGroup: "Children, Teens & Adults",
      sessionDuration: "50 Minutes",
      price: "Contact the team about fees.",
      priceNote: "Includes breathing and pacing strategies",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
      category: "Fluency & Voice",
      isActive: true
    },
    {
      id: "srv-5",
      name: "Voice Therapy",
      shortDescription: "Treatment for hoarseness, vocal strain, pitch issues, and vocal cord hygiene.",
      detailedDescription: "Rehabilitation for singers, teachers, speakers, or individuals experiencing chronic vocal fatigue, hoarseness, or pitch modulation difficulties.",
      suitableAgeGroup: "Teens & Adults",
      sessionDuration: "45 Minutes",
      price: "Contact the team about fees.",
      priceNote: "Vocal health evaluation included",
      imageUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800",
      category: "Fluency & Voice",
      isActive: true
    },
    {
      id: "srv-6",
      name: "Pronunciation Therapy",
      shortDescription: "Focused training to improve clarity, accent modification, and articulate speaking.",
      detailedDescription: "Helps individuals refine speech clarity for professional presentations, school recitations, or everyday social confidence.",
      suitableAgeGroup: "All Ages",
      sessionDuration: "40 Minutes",
      price: "Contact the team about fees.",
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
      category: "Speech & Sound",
      isActive: true
    },
    {
      id: "srv-7",
      name: "Pediatric Speech Therapy",
      shortDescription: "Early intervention and play-based speech sessions tailored for young children.",
      detailedDescription: "Creates a joyful learning atmosphere where children learn speech sounds, word combinations, and conversational social skills through structured play.",
      suitableAgeGroup: "Toddlers & Young Children (1 to 10 years)",
      sessionDuration: "45 Minutes",
      price: "Contact the team about fees.",
      imageUrl: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800",
      category: "Pediatric Therapy",
      isActive: true
    },
    {
      id: "srv-8",
      name: "Adult Speech & Language Therapy",
      shortDescription: "Rehabilitation for post-stroke, neurological condition, or adult communication challenges.",
      detailedDescription: "Restorative therapy for adults experiencing aphasia, dysarthria, or speech difficulties following illness, injury, or neurological conditions.",
      suitableAgeGroup: "Adults & Seniors (18+ years)",
      sessionDuration: "50 Minutes",
      price: "Contact the team about fees.",
      imageUrl: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=800",
      category: "Adult Rehab",
      isActive: true
    },
    {
      id: "srv-9",
      name: "Communication Skills Support",
      shortDescription: "Social communication skills, eye contact, pragmatic language, and conversational confidence.",
      detailedDescription: "Assists children and adults in developing pragmatic language, turn-taking in conversation, understanding social cues, and active listening.",
      suitableAgeGroup: "All Ages",
      sessionDuration: "45 Minutes",
      price: "Contact the team about fees.",
      imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
      category: "Social Communication",
      isActive: true
    },
    {
      id: "srv-10",
      name: "Feeding / Swallowing Support",
      shortDescription: "Assessment and guidance for picky eating, chewing difficulties, and swallowing safety.",
      detailedDescription: "Pediatric and adult oral-motor evaluation, safe swallowing techniques, and sensory feeding guidance offered upon clinical assessment.",
      suitableAgeGroup: "Infants, Children & Adults",
      sessionDuration: "45 Minutes",
      price: "Contact the team about fees.",
      imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
      category: "Specialized Care",
      isActive: true
    }
  ],

  conditions: [
    {
      id: "cond-1",
      title: "Speech Delay",
      simpleExplanation: "When a child speaks fewer words than expected for their chronological age group.",
      commonSigns: [
        "Fewer than 10 words by 18-20 months",
        "Difficulty combining 2 words by age 2",
        "Relying mainly on gestures instead of speech to express needs",
        "Struggling to imitate sounds"
      ],
      whenToConsider: "If your child is over 18 months and shows minimal vocalizations or gestures, early assessment is recommended.",
      iconName: "Baby"
    },
    {
      id: "cond-2",
      title: "Language Delay",
      simpleExplanation: "Difficulty understanding what others say (receptive) or expressing thoughts verbally (expressive).",
      commonSigns: [
        "Difficulty following simple 2-step instructions",
        "Limited vocabulary for age group",
        "Short or grammatically incomplete sentences",
        "Frustration when attempting to explain thoughts"
      ],
      whenToConsider: "If a child struggles to answer simple questions or make sentence connections by age 3.",
      iconName: "MessageSquareText"
    },
    {
      id: "cond-3",
      title: "Difficulty Pronouncing Sounds (Articulation)",
      simpleExplanation: "Substituting, omitting, or distorting specific speech sounds resulting in unclear speech.",
      commonSigns: [
        "Replacing 'R' with 'W' or 'TH' with 'F'",
        "Slurred or muffled pronunciation",
        "Family or teachers finding speech difficult to understand",
        "Lisps or persistent sound distortions"
      ],
      whenToConsider: "If speech remains unclear to unfamiliar listeners past age 4.",
      iconName: "Volume2"
    },
    {
      id: "cond-4",
      title: "Stuttering / Stammering",
      simpleExplanation: "Disruption in the flow of speech characterized by repetitions, prolongations, or silent blocks.",
      commonSigns: [
        "Repeating initial sounds (e.g. 'c-c-cat')",
        "Stretching out sounds (e.g. 's---un')",
        "Physical tension or facial tightness while trying to talk",
        "Avoiding speaking situations due to fear"
      ],
      whenToConsider: "If stuttering persists for more than 6 months or causes emotional distress to the individual.",
      iconName: "Sparkles"
    },
    {
      id: "cond-5",
      title: "Voice Problems",
      simpleExplanation: "Changes in vocal quality, pitch, loudness, or persistent hoarseness and vocal fatigue.",
      commonSigns: [
        "Chronic raspy or hoarse voice",
        "Vocal pain or loss of voice after speaking",
        "Unusually high or low vocal pitch",
        "Loss of vocal volume or breathy speech"
      ],
      whenToConsider: "If hoarseness lasts longer than 2 weeks without a cold or infection.",
      iconName: "Mic"
    },
    {
      id: "cond-6",
      title: "Social Communication Difficulties",
      simpleExplanation: "Challenges using verbal and non-verbal language appropriately in social interactions.",
      commonSigns: [
        "Difficulty initiating or maintaining conversations",
        "Struggling with eye contact or conversational turn-taking",
        "Literal interpretation of idioms or humor",
        "Difficulty expressing feelings to peers"
      ],
      whenToConsider: "When social interactions with peers at school or workplace are significantly impacted.",
      iconName: "Users"
    },
    {
      id: "cond-7",
      title: "Post-Stroke / Adult Communication Difficulties",
      simpleExplanation: "Speech or language impairment following stroke, brain injury, or neurological condition.",
      commonSigns: [
        "Difficulty recalling words (Aphasia)",
        "Slurred speech due to muscle weakness (Dysarthria)",
        "Struggling to comprehend spoken or written sentences",
        "Inability to organize speech thoughts logically"
      ],
      whenToConsider: "Early speech rehabilitation immediately following medical stabilization yields best outcomes.",
      iconName: "Activity"
    }
  ],

  fees: [
    {
      id: "fee-1",
      title: "Initial Speech & Language Assessment",
      description: "Detailed diagnostic evaluation of speech, articulation, fluency, and language milestones.",
      priceText: "Contact the team about fees.",
      notes: "Includes clinical observation and personalized consultation plan"
    },
    {
      id: "fee-2",
      title: "Individual Speech Therapy Session",
      description: "One-on-one therapy session tailored to the client's treatment goals.",
      priceText: "Contact the team about fees.",
      notes: "Duration: 40-50 minutes with home exercise guidance"
    },
    {
      id: "fee-3",
      title: "Online Video Consultation",
      description: "Remote tele-therapy or parental guidance session via secure video call.",
      priceText: "Contact the team about fees.",
      notes: "Convenient for patients outside Mansehra"
    },
    {
      id: "fee-4",
      title: "Follow-up & Progress Review Session",
      description: "Periodic progress measurement, goal adjustment, and parent/caregiver counseling.",
      priceText: "Contact the team about fees.",
      notes: "Recommended every 4 to 6 sessions"
    }
  ],

  testimonials: [
    {
      id: "test-1",
      displayName: "Parent of 5-year-old patient",
      relation: "Mother (Mansehra)",
      review: "Dr. Safeer Mengal's patient and encouraging method transformed my son's confidence. His speech delay improved remarkably within 3 months of regular sessions.",
      rating: 5,
      date: "2026-06-15"
    },
    {
      id: "test-2",
      displayName: "Ahmad K.",
      relation: "Adult Fluency Client",
      review: "I struggled with stuttering during job interviews. The breathing and fluency techniques taught by Dr. Safeer gave me real control over my speech.",
      rating: 5,
      date: "2026-07-02"
    },
    {
      id: "test-3",
      displayName: "Family of Pediatric Client",
      relation: "Parent (KPK)",
      review: "Very professional clinic environment in Mansehra. Dr. Safeer is highly knowledgeable in speech pathology and explains every step clearly.",
      rating: 5,
      date: "2026-07-28"
    }
  ],

  faqs: [
    {
      id: "faq-1",
      question: "What does a speech therapist / SLP do?",
      answer: "A Speech-Language Pathologist (SLP) evaluates, diagnoses, and treats speech sound disorders, language delays, stuttering, voice issues, and communication difficulties in children and adults.",
      category: "General"
    },
    {
      id: "faq-2",
      question: "At what age can a child receive speech therapy?",
      answer: "Children can be assessed as early as 18 months if parents notice a delay in vocalizing, words, or gestures. Early intervention leads to the best communication outcomes.",
      category: "Pediatric"
    },
    {
      id: "faq-3",
      question: "How long is a therapy session?",
      answer: "A standard speech therapy session typically lasts 40 to 50 minutes, depending on the patient's age, attention span, and clinical requirement.",
      category: "Sessions"
    },
    {
      id: "faq-4",
      question: "How frequently are speech sessions recommended?",
      answer: "Most patients benefit from 1 to 2 sessions per week, along with simple daily home practice routines guided by the clinician.",
      category: "Sessions"
    },
    {
      id: "faq-5",
      question: "Do you offer online consultations?",
      answer: "Yes! Online video consultation and tele-therapy options are available for patients unable to visit the Mansehra clinic in person.",
      category: "Consultations"
    },
    {
      id: "faq-6",
      question: "What happens during the first assessment?",
      answer: "During the initial assessment, Dr. Safeer conducts informal observations, speech sound tests, language evaluations, and discusses goals with the patient or parents to build a custom therapy plan.",
      category: "Assessment"
    },
    {
      id: "faq-7",
      question: "How can I book an appointment?",
      answer: "You can easily book through the 'Book Appointment' button on this website, or directly send a message on WhatsApp (+92 3313296955) or call 03313296955.",
      category: "Booking"
    },
    {
      id: "faq-8",
      question: "What are the consultation fees?",
      answer: "Standard sessions average around Rs. 1500, but fees may vary depending on assessment type and individual clinical requirements. Contact team on WhatsApp (+92 3313296955) to confirm.",
      category: "Fees"
    }
  ],

  gallery: [
    {
      id: "gal-1",
      title: "Doctor Consultation Room",
      imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      altText: "Clean medical consultation room at Dr Safeer Mengal Clinic",
      category: "Clinic"
    },
    {
      id: "gal-2",
      title: "Pediatric Speech Therapy Setup",
      imageUrl: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800",
      altText: "Child friendly learning cards and play therapy area",
      category: "Therapy Room"
    },
    {
      id: "gal-3",
      title: "Speech & Articulation Tools",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
      altText: "Educational developmental toys and sound articulation charts",
      category: "Equipment"
    },
    {
      id: "gal-4",
      title: "Reception & Waiting Area",
      imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      altText: "Comfortable and serene waiting lounge for families in Mansehra",
      category: "Clinic"
    }
  ],

  paymentSettings: {
    instructions: "Contact the team on WhatsApp for payment and deal with them later. Team WhatsApp number: +92 3313296955",
    whatsappNumber: "+92 3313296955",
    allowDirectInquiry: true
  },

  seo: {
    pageTitle: "Dr SAFEER MENGAL Clinic - Speech Therapy & SLP in Mansehra, KPK",
    metaDescription: "Book speech & language therapy with Dr Safeer Mengal (Bs SLP) in Mansehra, KPK, Pakistan. Expert therapy for speech delay, stuttering, voice & articulation disorders.",
    keywords: "Speech Therapist, Speech Therapy Clinic Mansehra, Dr Safeer Mengal, SLP Mansehra, Speech Delay Therapy KPK, Stuttering Specialist",
    openGraphImage: "/src/assets/images/clinic_hero_bg_1786550635788.jpg"
  },

  socialMedia: {
    whatsapp: "+92 3313296955",
    facebook: "",
    instagram: "",
    youtube: ""
  },

  disclaimerText: "The information provided on this website is for general educational purposes and does not replace professional medical evaluation, diagnosis or treatment. Please consult a qualified healthcare professional regarding your individual needs.",
  emergencyNotice: "In case of an urgent medical emergency, contact your local emergency service or seek immediate medical care."
};

export const defaultAppointments: Appointment[] = [
  {
    id: "SLP-2026-101",
    patientName: "Zain Ali",
    parentGuardianName: "Tariq Ali",
    age: "4.5 years",
    phone: "03313296955",
    whatsapp: "+92 3313296955",
    email: "tariq@example.com",
    city: "Mansehra",
    preferredDate: "2026-08-15",
    preferredTime: "05:00 PM",
    patientType: "New Patient",
    consultationType: "In-Person",
    serviceRequired: "Speech Delay Therapy",
    preferredLanguage: "Urdu",
    additionalMessage: "Child struggles to form 2-word sentences.",
    status: "Confirmed",
    createdAt: "2026-08-10T14:30:00Z",
    adminNotes: "Confirmed for Saturday 5pm in clinic."
  },
  {
    id: "SLP-2026-102",
    patientName: "Haris Mengal",
    age: "22 years",
    phone: "03001234567",
    whatsapp: "+92 3001234567",
    email: "haris@example.com",
    city: "Abbottabad",
    preferredDate: "2026-08-16",
    preferredTime: "06:30 PM",
    patientType: "New Patient",
    consultationType: "Online Consultation",
    serviceRequired: "Stuttering / Fluency Support",
    preferredLanguage: "English",
    additionalMessage: "Interested in online sessions for stuttering reduction.",
    status: "Pending",
    createdAt: "2026-08-11T09:15:00Z",
    adminNotes: "Pending confirmation via WhatsApp."
  }
];
