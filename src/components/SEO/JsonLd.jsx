// components/SEO/JsonLd.jsx - Structured data component
import Head from 'next/head';

export const JsonLd = ({ data }) => (
  <Head>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data)
      }}
    />
  </Head>
);

// Pre-built schema generators
export const generateArticleSchema = (article) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": article.title,
  "description": article.description,
  "image": article.image,
  "author": {
    "@type": "Organization",
    "name": "OSH Trainings UK"
  },
  "publisher": {
    "@type": "Organization",
    "name": "OSH Trainings UK",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.oshtrainings.uk/images/logo.png"
    }
  },
  "datePublished": article.publishedAt,
  "dateModified": article.updatedAt || article.publishedAt
});

export const generateLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "OSH Trainings UK",
  "image": "https://www.oshtrainings.uk/images/logo.png",
  "telephone": "+44 7851 345866",
  "email": "info@oshtraining.uk",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "SE13 7JA, Ladywell Road London",
    "addressLocality": "Rafford",
    "addressCountry": "GB",
    "postalCode": "IV36 2RU"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 57.5985,
    "longitude": -3.2531
  },
  "url": "https://www.oshtrainings.uk",
  "priceRange": "££",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "17:00"
    }
  ]
});