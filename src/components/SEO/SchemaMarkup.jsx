// components/SEO/SchemaMarkup.jsx - Individual schema components
import Head from 'next/head';

export const OrganizationSchema = ({ schema }) => (
  <Head>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  </Head>
);

export const CourseSchema = ({ course }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": course.name,
    "description": course.description,
    "provider": {
      "@type": "Organization",
      "name": "OSH Trainings UK",
      "url": "https://www.oshtrainings.uk"
    },
    "educationalLevel": course.level || "Professional Development",
    "courseCode": course.code,
    "timeRequired": course.duration,
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": ["online", "in-person"],
      "instructor": {
        "@type": "Organization",
        "name": "OSH Trainings UK"
      }
    },
    "teaches": course.learningOutcomes || [],
    "coursePrerequisites": course.prerequisites || "None",
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "url": `https://www.oshtrainings.uk/qualifications/${course.slug}`
    }
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema)
        }}
      />
    </Head>
  );
};

export const BreadcrumbSchema = ({ breadcrumbs }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `https://www.oshtrainings.uk${item.url}`
    }))
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema)
        }}
      />
    </Head>
  );
};

export const FAQSchema = ({ faqs }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema)
        }}
      />
    </Head>
  );
};