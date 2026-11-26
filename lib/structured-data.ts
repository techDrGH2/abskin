import { doctor, hours, locations, site } from "./site";

const orgId = `${site.url}/#organization`;

function postalAddress(address: string, locality: string) {
  return {
    "@type": "PostalAddress",
    streetAddress: address,
    addressLocality: locality,
    addressRegion: "Telangana",
    addressCountry: "IN",
  };
}

const openingHours = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "13:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "18:00",
    closes: "20:30",
  },
];

export function clinicGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: site.url,
        email: site.email,
        logo: `${site.url}/images/logo/ab-skin-clinic-logo.png`,
        sameAs: [site.instagram, site.facebook, site.youtube],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": orgId },
      },
      ...locations.map((location) => ({
        "@type": "MedicalClinic",
        "@id": `${site.url}/#${location.id}`,
        name: location.name,
        url: `${site.url}/contact`,
        image: `${site.url}/images/logo/ab-skin-clinic-logo.png`,
        telephone: location.phoneTel,
        email: site.email,
        address: postalAddress(location.address, "Hyderabad"),
        openingHoursSpecification: openingHours,
        parentOrganization: { "@id": orgId },
        medicalSpecialty: "Dermatology",
        hasMap: location.maps,
      })),
    ],
  };
}

export function physicianData() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    url: `${site.url}/doctor`,
    image: `${site.url}${doctor.image}`,
    medicalSpecialty: "Dermatologic",
    description: doctor.qualifications,
    worksFor: { "@id": orgId },
    hospitalAffiliation: locations.map((location) => ({ "@id": `${site.url}/#${location.id}` })),
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "ASRAM Medical College, Eluru" },
      { "@type": "CollegeOrUniversity", name: "Guntur Medical College" },
    ],
  };
}

export function breadcrumbData(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function serviceData(input: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${site.url}${input.path}`,
    provider: { "@id": orgId },
    areaServed: { "@type": "City", name: "Hyderabad" },
    serviceType: "Dermatology consultation",
  };
}

export function articleData(input: {
  title: string;
  description: string;
  path: string;
  date: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    datePublished: input.date,
    dateModified: input.date,
    image: `${site.url}${input.image}`,
    author: {
      "@type": "Person",
      name: doctor.name,
      jobTitle: doctor.role,
      url: `${site.url}/doctor`,
      worksFor: { "@id": orgId },
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${site.url}/images/logo/ab-skin-clinic-logo.png` },
    },
    mainEntityOfPage: `${site.url}${input.path}`,
  };
}

export function faqData(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export const publishedHours = hours;
