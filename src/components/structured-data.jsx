import globals from '/globals.json';

/**
 * Site-wide LocalBusiness (Plumber) structured data.
 *
 * Rendered on the server so it is in the initial HTML. It used to be injected
 * from a useEffect, which meant crawlers only saw it if they executed the
 * page's JavaScript.
 */
const schema = {
      "@context": "https://schema.org",
      "@type": "Plumber",
      "@id": "https://meyersplumbing.net/#business",
      "name": globals.business_name,
      "image": "https://meyersplumbing.net/images/redesign/van-home.webp",
      "logo": "https://meyersplumbing.net/logo/mmp-logo.png",
      "telephone": `+${globals.business_phone}`,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": globals.business_address,
        "addressLocality": globals.business_city,
        "addressRegion": globals.business_state,
        "postalCode": globals.business_zip,
        "addressCountry": "US"
      },
      "url": "https://meyersplumbing.net",
      "sameAs": [globals.google_business_url, globals.facebook_url],
      "hasMap": globals.google_business_url,
      "email": globals.business_email,
      "description": "Professional plumbing services serving the greater Pittsburgh area. Licensed Master Plumber with 20+ years of experience. Regular hours Mon-Fri 8AM-6PM, with 24/7 emergency plumbing service available.",
      "priceRange": "$$",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "08:00",
          "closes": "18:00"
        }
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Oakdale",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Pittsburgh",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Moon Township",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Robinson Township",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Sewickley",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Coraopolis",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Carnegie",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Bridgeville",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Mt. Lebanon",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Upper St. Clair",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Peters Township",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "McMurray",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Canonsburg",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Bethel Park",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Dormont",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Imperial",
          "addressRegion": "PA"
        },
        {
          "@type": "City",
          "name": "Findlay Township",
          "addressRegion": "PA"
        }
      ],
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "license",
          "name": "Pennsylvania Plumbing License",
          "recognizedBy": {
            "@type": "Organization",
            "name": "Commonwealth of Pennsylvania"
          },
          "identifier": "PA202254"
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certification",
          "name": "Master Plumber"
        }
      ],
      "founder": {
        "@type": "Person",
        "name": "Matt Meyers",
        "jobTitle": "Licensed Master Plumber"
      },
      "serviceType": [
        "Emergency Plumbing",
        "Residential Plumbing",
        "Commercial Plumbing",
        "Water Heater Repair",
        "Water Heater Installation",
        "Drain Cleaning",
        "Leak Detection",
        "Gas Line Services",
        "Hydro Jetting",
        "Trenchless Pipe Repair",
        "Sewer Camera Inspection",
        "Backflow Testing",
        "Excavation Services"
      ]
    };

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
