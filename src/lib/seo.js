export const SITE_URL = "https://ibrahimmursalin.pro.bd";
export const SITE_NAME = "Ibrahim Mursalin";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const DEFAULT_OG_IMAGE_ALT =
  "Portrait of Ibrahim Mursalin, student, independent researcher, and designer from Bangladesh";

export const VERIFIED_SAME_AS = [
  "https://www.linkedin.com/in/ibrahimmursalin",
  "https://github.com/mursalin999",
  "https://baysentinel.pro.bd",
  "https://designlens-v2.lovable.app",
  "https://designlens-v1.vercel.app",
  "https://terra-flux.vercel.app",
  "https://doi.org/10.5281/zenodo.21738196",
  "https://www.behance.net/ibrahimmursalin",
  "https://ratings.fide.com/profile/532020775",
];

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Ibrahim Mursalin",
  alternateName: "I. Mursalin",
  url: `${SITE_URL}/`,
  image: {
    "@type": "ImageObject",
    url: DEFAULT_OG_IMAGE,
    width: 1080,
    height: 1350,
    caption: DEFAULT_OG_IMAGE_ALT,
  },
  description:
    "A Bangladeshi student and independent researcher interested in Human-Computer Interaction, Artificial Intelligence, accessible design and environmental technology.",
  jobTitle: "Student, Independent Researcher & Designer",
  email: "mailto:ibrahimmursalin766@gmail.com",
  nationality: {
    "@type": "Country",
    name: "Bangladesh",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mymensingh",
    addressCountry: "Bangladesh",
  },
  knowsAbout: [
    "Human-Computer Interaction",
    "Artificial Intelligence",
    "UI/UX Design",
    "Graphic Design",
    "Environmental Technology",
    "Citizen Science",
    "Accessible Innovation",
    "Chess",
  ],
  sameAs: VERIFIED_SAME_AS,
};

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Ibrahim Mursalin",
  description:
    "Official personal website and portfolio of Ibrahim Mursalin — student, independent researcher, designer, and innovator from Bangladesh.",
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
  author: { "@id": PERSON_ID },
};

export function buildCanonicalUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function buildBreadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildHomepageGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      PERSON_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: "Ibrahim Mursalin | Student, Researcher, Designer & Innovator",
        description:
          "Discover Ibrahim Mursalin, a Bangladeshi student and independent researcher interested in Human-Computer Interaction, Artificial Intelligence, accessible design and environmental technology.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
      },
    ],
  };
}

export function buildWebPageGraph({
  path,
  title,
  description,
  pageType = "WebPage",
  breadcrumbs,
  extraEntities = [],
}) {
  const url = buildCanonicalUrl(path);
  const graph = [
    PERSON_SCHEMA,
    WEBSITE_SCHEMA,
    {
      "@type": pageType,
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
    },
    ...extraEntities,
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(breadcrumbs));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
