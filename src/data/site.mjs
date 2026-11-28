// Central site configuration. Fill the tracking IDs below to switch on analytics and ads tracking.
// Leave a value empty ('') to keep that tag off. Nothing is loaded until it has an ID.

export const site = {
  url: 'https://leegtech.in',
  name: 'Leegtech',
  legalName: 'Leegtech Private Limited',
  tagline: 'Protecting Innovation, Empowering Growth.',
  slogan: 'Build Bold, Protect Smart.',
  description: 'Leegtech provides end-to-end patent, trademark, copyright, design, business registration, compliance and legal drafting services across India, with international filing support.',
  founder: { name: 'Anmol Shrivastava', role: 'Founder & CEO' },
  // Leadership shown on /about/. Text supplied by the owner (Nov 2026), edited for the site's plain, non-promotional style.
  team: [
    {
      id: 'founder', name: 'Anmol Shrivastava', role: 'Founder & CEO', image: 'founder', w: 501, h: 516,
      bio: [
        'Anmol Shrivastava founded Leegtech to help innovators protect and manage their intellectual property. His work covers patents, industrial designs, trademarks and copyright, including prior art analysis, patent drafting, design documentation and technology commercialisation.',
        'He works with researchers, academic institutions, startups, MSMEs and individual inventors, and delivers expert lectures, webinars, workshops, Faculty Development Programmes (FDPs) and IPR awareness sessions for universities, research organisations and incubation centres. His sessions cover patent drafting, design protection, trademark and copyright fundamentals, research commercialisation and the role of intellectual property in innovation and entrepreneurship.',
        'His aim is to give faculty, students, researchers and entrepreneurs a practical understanding of how to identify, protect and commercialise their ideas.'
      ],
      focus: ['Patents and prior art', 'Patent and design drafting', 'Trademarks and copyright', 'Technology commercialisation', 'IPR training and FDPs']
    },
    {
      id: 'neenu-jain', name: 'Dr. Neenu Jain', honorific: 'Dr.', givenName: 'Neenu', familyName: 'Jain', role: 'Head of Strategy & Operations', image: 'neenu-jain', w: 600, h: 600,
      credentials: 'MBBS, MD (Community Medicine)',
      bio: [
        'Dr. Neenu Jain is a medical doctor, with an MBBS and an MD in Community Medicine, who leads business strategy and operations at Leegtech.',
        'She shapes how the firm plans and runs its work, manages client relationships, and builds the processes that keep operations simple and dependable. Her training in community medicine, a field centred on planning, systems and outcomes, brings a structured approach to how Leegtech serves its clients.'
      ],
      focus: ['Business strategy', 'Operations and processes', 'Client management', 'Planning and delivery']
    }
  ],
  phone: '+918982346105',
  phoneDisplay: '+91 89823 46105',
  whatsapp: '918982346105',
  whatsappText: 'Hi Leegtech! I need help with IP/Legal services. Please get in touch.',
  email: 'info@leegtech.in',
  address: {
    street: 'Gincube Center, Smart City Office, Moti Mahal',
    city: 'Gwalior',
    region: 'Madhya Pradesh',
    postalCode: '474001',
    country: 'IN',
    display: 'Gincube Center, Smart City Office, Moti Mahal, Gwalior, Madhya Pradesh 474001'
  },
  registeredAddress: '97 Tansen Nagar, Gwalior, Madhya Pradesh 474003, India',
  areaServed: 'India',
  // Office hours (used on the site and in structured data).
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '18:30' },
  hoursDisplay: 'Monday to Friday, 10:00 AM – 6:30 PM',
  // Add your public profiles here (used in structured data "sameAs" and the footer).
  social: {
    linkedin: 'https://www.linkedin.com/company/anm-research-solutions/',
    instagram: 'https://www.instagram.com/leegtech/',
    facebook: '',
    youtube: '',
    x: '',
    googleBusiness: ''
  },
  tracking: {
    gtmId: '',            // e.g. 'GTM-XXXXXXX' (recommended: manage GA4, Ads and Meta inside GTM)
    ga4Id: '',            // e.g. 'G-XXXXXXXXXX' (used only if gtmId is empty)
    googleAdsId: 'AW-18540840111', // used only if gtmId is empty
    googleAdsLeadLabel: '', // conversion label for the lead conversion
    metaPixelId: '581662101445392',
    googleSiteVerification: '',
    bingSiteVerification: '',
    facebookDomainVerification: ''
  },
  lastReviewed: '2026-11-21'
};
