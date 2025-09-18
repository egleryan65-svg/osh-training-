// config/seo.js - Core SEO configuration without external packages
export const siteConfig = {
  name: 'OSH Trainings UK',
  description: 'Leading provider of workplace safety training and certifications in the UK. OSHA compliance, fire safety, first aid, construction safety, and occupational health qualifications.',
  url: 'https://www.oshtrainings.uk',
  ogImage: 'https://www.oshtrainings.uk/images/og-image.jpg',
  author: 'OSH Trainings UK',
  keywords: 'safety training UK, OSHA certification, workplace safety courses, occupational health training, fire safety training, first aid certification, construction safety, HSE training',
  twitterHandle: '@OSHTrainingsUK',
  phone: '+44 7851 345866',
  email: 'info@oshtraining.uk',
  address: {
    street: 'SE13 7JA, Ladywell Road London',
    city: 'Rafford',
    country: 'United Kingdom',
    postalCode: 'IV36 2RU',
    coordinates: {
      lat: '57.5985',
      lng: '-3.2531'
    }
  }
};

// Page-specific SEO configurations
export const pagesSEO = {
  home: {
    title: 'Professional Safety Training & Certifications | OSH Trainings UK',
    description: 'Leading UK provider of workplace safety training, OSHA certifications, fire safety, first aid, and occupational health courses. Globally recognized qualifications for all industries.',
    keywords: 'safety training UK, OSHA certification UK, workplace safety courses, occupational health training, professional safety qualifications',
    path: '/'
  },
  qualifications: {
    title: 'Safety Training Qualifications & Certifications | OSH Trainings UK',
    description: 'Comprehensive range of safety qualifications from Level 1 to Level 6. OSHA training, construction safety, fire safety, first aid, oil & gas safety, and ISO management systems.',
    keywords: 'safety qualifications UK, OSHA certification levels, construction safety training, fire safety courses, first aid certification, HSE qualifications',
    path: '/qualifications'
  },
  aboutUs: {
    title: 'About OSH Trainings - Leading Safety Training Provider | OSH Trainings UK',
    description: 'Learn about OSH Trainings UK, a globally recognized safety training provider since 2023. Our mission, vision, and commitment to workplace safety excellence.',
    keywords: 'about OSH trainings, safety training company UK, workplace safety provider, occupational health training organization',
    path: '/aboutUs'
  },
  contact: {
    title: 'Contact OSH Trainings - Get Safety Training Quote | OSH Trainings UK',
    description: 'Contact OSH Trainings UK for safety training enquiries. Located in Rafford, UK. Call +44 7851 345866 or email info@oshtraining.uk for professional safety courses.',
    keywords: 'contact safety training UK, OSH trainings contact, safety course enquiry, workplace safety training quote',
    path: '/contact'
  },
  verification: {
    title: 'Certificate Verification - Validate Safety Qualifications | OSH Trainings UK',
    description: 'Verify OSH Trainings certificates and qualifications. Employers and institutions can confirm the authenticity of safety training certifications and prevent fraud.',
    keywords: 'certificate verification, safety qualification verification, OSH certificate validation, training certificate authenticity',
    path: '/verification'
  }
};

// Structured Data Schemas
export const schemas = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteConfig.name,
    "alternateName": "OSH Training",
    "url": siteConfig.url,
    "logo": `${siteConfig.url}/images/logo.png`,
    "description": siteConfig.description,
    "foundingDate": "2023",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address.street,
      "addressLocality": siteConfig.address.city,
      "addressCountry": "GB",
      "postalCode": siteConfig.address.postalCode
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": siteConfig.phone,
      "contactType": "customer service",
      "email": siteConfig.email,
      "availableLanguage": "English"
    },
    "sameAs": [
      "https://www.linkedin.com/company/osh-trainings-uk",
      "https://twitter.com/OSHTrainingsUK",
      "https://www.facebook.com/OSHTrainingsUK"
    ],
    "areaServed": {
      "@type": "Country",
      "name": "United Kingdom"
    }
  },

  localBusiness: {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#business`,
    "name": siteConfig.name,
    "description": siteConfig.description,
    "url": siteConfig.url,
    "telephone": siteConfig.phone,
    "email": siteConfig.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address.street,
      "addressLocality": siteConfig.address.city,
      "addressCountry": "GB",
      "postalCode": siteConfig.address.postalCode
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": siteConfig.address.coordinates.lat,
      "longitude": siteConfig.address.coordinates.lng
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "17:00"
      }
    ],
    "serviceType": [
      "Safety Training",
      "Occupational Health Training", 
      "OSHA Certification",
      "Fire Safety Training",
      "First Aid Training",
      "Construction Safety Training"
    ]
  },

  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteConfig.name,
    "url": siteConfig.url,
    "description": siteConfig.description,
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.name
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${siteConfig.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  }
};

// SEO Keywords by category
export const keywordCategories = {
  primary: [
    'safety training UK',
    'OSHA certification',
    'workplace safety courses',
    'occupational health training',
    'fire safety training',
    'first aid certification',
    'construction safety training',
    'HSE training',
    'health and safety qualifications'
  ],
  secondary: [
    'safety management courses',
    'risk assessment training',
    'manual handling training',
    'COSHH training',
    'confined space safety',
    'work at height training',
    'electrical safety training',
    'process safety management',
    'scaffold safety training',
    'lifting and rigging safety'
  ],
  location: [
    'safety training London',
    'safety courses Manchester',
    'OSHA training Birmingham',
    'safety certification Scotland',
    'workplace safety Wales',
    'occupational health Northern Ireland'
  ],
  industry: [
    'oil and gas safety training',
    'construction safety standards',
    'manufacturing safety courses',
    'hospitality safety training',
    'food safety certification',
    'environmental management training',
    'ISO management systems'
  ]
};

// Utility functions
export const generateTitle = (pageTitle, includeCompany = true) => {
  if (!includeCompany) return pageTitle;
  return pageTitle.includes(siteConfig.name) ? pageTitle : `${pageTitle} | ${siteConfig.name}`;
};

export const generateDescription = (description) => {
  const maxLength = 160;
  return description.length > maxLength 
    ? description.slice(0, maxLength - 3) + '...' 
    : description;
};

export const generateKeywords = (primary, secondary = [], location = 'UK') => {
  const baseKeywords = Array.isArray(primary) ? primary : [primary];
  const locationVariants = baseKeywords.map(keyword => `${keyword} ${location}`);
  return [...baseKeywords, ...secondary, ...locationVariants].join(', ');
};

export const generateCanonical = (path) => {
  return `${siteConfig.url}${path}`;
};

export default siteConfig;