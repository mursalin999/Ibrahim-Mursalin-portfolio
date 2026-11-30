import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  PERSON_ID,
  SITE_NAME,
  SITE_URL,
  buildCanonicalUrl,
  buildHomepageGraph,
  buildWebPageGraph,
} from "../src/lib/seo.js";
import { allAchievements } from "../src/data/achievements.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  console.error("[prerender-seo] dist/index.html not found. Run `vite build` first.");
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, "utf8");

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const projectSpecs = [
  {
    id: "baysentinel",
    name: "BaySentinel",
    category: "Climate · SDG 13 & 14",
    seoTitle: "Bay Sentinel by Ibrahim Mursalin — Bilingual Coastal Conservation Platform (Bangladesh)",
    seoDescription:
      "Explore Bay Sentinel by Ibrahim Mursalin, an AI-powered bilingual coastal conservation platform focused on marine pollution, ghost fishing gear and citizen participation in Bangladesh.",
    schemaType: "SoftwareApplication",
    applicationCategory: "EnvironmentalApplication",
    live: "https://baysentinel.pro.bd",
    tagline:
      "An AI-powered bilingual coastal conservation platform focused on marine pollution, ghost fishing gear and citizen participation in Bangladesh.",
    problem:
      "Ghost fishing gear silently kills marine life across the Bay of Bengal, but there is no accessible public map of where it accumulates along Bangladesh's coastline.",
    personalContribution:
      "Conceived, designed, and built the bilingual web platform, low-bandwidth citizen reporting flow, spatial dashboard UI, and community outreach architecture as a solo student innovator in Bangladesh.",
    methodology:
      "Citizen-science sighting submission (no account required), geo-tagged coastal incident mapping, and lightweight spatial visualization optimized for low-bandwidth coastal connections.",
    developmentStatus: "Live Public Deployment · Open for Evaluation",
  },
  {
    id: "designlens",
    name: "DesignLens",
    category: "AI · HCI · Education",
    seoTitle: "DesignLens by Ibrahim Mursalin — AI Design Critique & Mentorship Platform",
    seoDescription:
      "DesignLens by Ibrahim Mursalin is an AI-powered graphic design critique platform exploring accessible design mentorship and human-centred feedback for junior designers.",
    schemaType: "SoftwareApplication",
    applicationCategory: "EducationalApplication",
    live: "https://designlens-v1.vercel.app",
    relatedUrls: ["https://designlens-v2.lovable.app"],
    tagline:
      "An AI-powered graphic design critique platform exploring accessible design mentorship and human-centred feedback for junior designers.",
    problem:
      "Junior and self-taught designers in low-resource contexts rarely get access to experienced mentors, while generic AI feedback lacks pedagogical structure.",
    personalContribution:
      "Designed the product architecture, authored the three-persona vision-LLM prompt pipeline, built the web application, and conducted the 12-participant mixed-methods user study in Bangladesh archived on Zenodo.",
    methodology:
      "Formative-assessment scaffolding combined with multi-persona vision-LLM critique (Mentor, Art Director, UX Reviewer) and blind senior-designer rubric grading.",
    developmentStatus: "Live Public Deployment · Backed by Zenodo Preprint",
  },
  {
    id: "terraflux",
    name: "TerraFlux",
    category: "Environmental Technology · NASA Space Apps Challenge",
    seoTitle:
      "TerraFlux by Ibrahim Mursalin — NASA Space Apps Challenge Satellite Fire Visualization",
    seoDescription:
      "TerraFlux is an environmental data visualization project developed by Ibrahim Mursalin for NASA Space Apps Challenge 2026, combining MODIS and VIIRS active fire observations.",
    schemaType: "WebApplication",
    applicationCategory: "ScienceApplication",
    live: "https://terra-flux.vercel.app",
    tagline:
      "An environmental data visualization project developed for NASA Space Apps Challenge 2026, exploring NASA fire-related satellite datasets.",
    problem:
      "Active fire records from NASA's MODIS (1 km) and VIIRS (375 m, NOAA-20) satellite instruments use different spatial resolutions and formats, making cross-sensor comparison difficult.",
    personalContribution:
      "Developed independently as Team Emberline (Mymensingh, Bangladesh) for NASA Space Apps Challenge 2026 — spanning NASA FIRMS harmonization design, 3D/2D spatial UI, and the Burning Activity Calendar.",
    methodology:
      "Equal-angle 0.15° spatial grid harmonization, UTC overpass temporal alignment, and cross-sensor resolution comparison across 2020–2026.",
    developmentStatus: "Live Web Application · NASA Space Apps Challenge 2026 Project",
  },
  {
    id: "studybuddy",
    name: "StudyBuddy",
    category: "AI in Education · Accessible Learning",
    seoTitle: "StudyBuddy by Ibrahim Mursalin — AI-Assisted Accessible Learning Platform Concept",
    seoDescription:
      "StudyBuddy by Ibrahim Mursalin is an AI-assisted learning platform concept focused on making study support, summarization, and self-quizzing more accessible for students.",
    schemaType: "CreativeWork",
    applicationCategory: "EducationalApplication",
    live: null,
    tagline:
      "An AI-assisted learning platform concept focused on making learning more accessible.",
    problem:
      "Students in low-resource learning environments often rely on dense textbooks without personalized study support or interactive practice workflows.",
    personalContribution:
      "Conceived the product concept, designed the interface flows from Figma wireframes, and built the initial full-stack web application in 2024 as the stepping stone toward DesignLens.",
    methodology:
      "Human-centred interface simplification paired with structured LLM prompting for study summaries and formative self-quizzing.",
    developmentStatus: "Concept & Early Full-Stack Prototype (2024)",
  },
];

const paperHeadline =
  "Bridging the Mentorship Gap: An Exploratory Study of AI-Powered Design Critique for Self-Taught Junior Designers in Low-Resource Contexts";
const paperAbstract =
  "A vision-LLM orchestration pipeline delivers structured design critique through three pedagogical persona models — the Mentor, the Art Director and the UX Reviewer — each grounded in formative assessment theory to scaffold junior designers toward expert-level visual reasoning. Empirical evaluation conducted in Bangladesh with 12 self-taught junior designers.";

function renderFallbackShell({ h1, subtitle, lead, sections = [] }) {
  const navLinks = [
    ["Home", "/"],
    ["Journey", "/journey"],
    ["Projects & Apps", "/development"],
    ["Research", "/research"],
    ["Achievements", "/achievements"],
    ["Gallery", "/achievements-gallery"],
    ["Portfolio", "/portfolio"],
  ]
    .map(
      ([label, href]) =>
        `<a href="${href}" style="color:#45E8B8;text-decoration:none;margin-right:16px;font-size:14px;">${escapeHtml(
          label
        )}</a>`
    )
    .join("");

  const sectionHtml = sections
    .map(
      (s) =>
        `<section style="margin-top:24px;"><h2 style="font-size:20px;margin:0 0 8px;color:#F8FAFC;">${escapeHtml(
          s.heading
        )}</h2><p style="margin:0;color:#94A3B8;line-height:1.6;">${escapeHtml(s.body)}</p>${
          s.href
            ? `<p style="margin:8px 0 0;"><a href="${escapeHtml(
                s.href
              )}" style="color:#45E8B8;">${escapeHtml(s.linkLabel || s.href)}</a></p>`
            : ""
        }</section>`
    )
    .join("");

  return `<div style="min-height:100vh;background:#0A1014;color:#E2E8F0;font-family:Inter,system-ui,sans-serif;padding:32px 24px;max-width:960px;margin:0 auto;">
  <header style="border-bottom:1px solid #1E293B;padding-bottom:16px;margin-bottom:32px;">
    <nav aria-label="Primary navigation">${navLinks}</nav>
  </header>
  <main>
    <p style="font-family:monospace;font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#45E8B8;margin:0 0 12px;">${escapeHtml(
      subtitle
    )}</p>
    <h1 style="font-family:'Space Grotesk',system-ui,sans-serif;font-size:40px;line-height:1.1;margin:0 0 16px;color:#F8FAFC;">${escapeHtml(
      h1
    )}</h1>
    <p style="font-size:18px;line-height:1.6;color:#CBD5E1;margin:0;">${escapeHtml(lead)}</p>
    ${sectionHtml}
  </main>
  <footer style="margin-top:48px;border-top:1px solid #1E293B;padding-top:16px;font-size:13px;color:#94A3B8;">
    Ibrahim Mursalin · Mymensingh, Bangladesh · <a href="mailto:ibrahimmursalin766@gmail.com" style="color:#45E8B8;">ibrahimmursalin766@gmail.com</a>
  </footer>
</div>`;
}

const routes = [
  {
    path: "/",
    title: "Ibrahim Mursalin | Student, Researcher, Designer & Innovator",
    description:
      "Discover Ibrahim Mursalin, a Bangladeshi student and independent researcher interested in Human-Computer Interaction, Artificial Intelligence, accessible design and environmental technology.",
    jsonLd: buildHomepageGraph(),
    fallbackHtml: renderFallbackShell({
      h1: "Ibrahim Mursalin",
      subtitle: "Student, Independent Researcher & Designer · Bangladesh",
      lead: "Ibrahim Mursalin is a secondary-school student, independent Human-Computer Interaction (HCI) researcher, UI/UX & graphic designer, and environmental technology innovator in Mymensingh, Bangladesh.",
      sections: [
        {
          heading: "Featured Projects & Web Apps",
          body: "Creator of Bay Sentinel (AI-powered bilingual coastal conservation platform for the Bay of Bengal), DesignLens (AI design critique platform backed by a Zenodo HCI preprint), TerraFlux (NASA Space Apps Challenge 2026 fire visualization), and StudyBuddy.",
          href: "/development",
          linkLabel: "Explore all projects & case studies",
        },
        {
          heading: "Independent HCI Research (Zenodo, CERN)",
          body: "Author of Bridging the Mentorship Gap: An Exploratory Study of AI-Powered Design Critique for Self-Taught Junior Designers in Low-Resource Contexts (+25.6 pts mean improvement, n=12, DOI 10.5281/zenodo.21738196).",
          href: "/research",
          linkLabel: "Read research & preprints",
        },
        {
          heading: "Recognition & Achievements",
          body: "Gold Medal at Atlântia International STEM Olympiad Bangladesh National Round 2026, 30% Merit Scholarship at Lumiere Scholars Essay Award, BOCE 2026 Runner-Up, IIC 2026 National Winner, WSDG 2026 First Runner-Up, and FIDE Arena Candidate Master (ACM).",
          href: "/achievements",
          linkLabel: "View all achievements",
        },
      ],
    }),
  },
  {
    path: "/portfolio",
    title: "Graphic Design Portfolio | Ibrahim Mursalin — Logos, Posters & Branding",
    description:
      "Selected graphic design work by Ibrahim Mursalin: logos, brand identity, t-shirt graphics, book covers, social media posters, YouTube thumbnails & motion graphics.",
    jsonLd: buildWebPageGraph({
      path: "/portfolio",
      title: "Graphic Design Portfolio | Ibrahim Mursalin — Logos, Posters & Branding",
      description:
        "Selected graphic design work by Ibrahim Mursalin: logos, brand identity, t-shirt graphics, book covers, social media posters, YouTube thumbnails & motion graphics.",
      pageType: "CollectionPage",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Graphic Design Portfolio", path: "/portfolio" },
      ],
    }),
    fallbackHtml: renderFallbackShell({
      h1: "Marks, posters & motion.",
      subtitle: "Graphic Design Portfolio · Ibrahim Mursalin",
      lead: "Selected graphic design portfolio by Ibrahim Mursalin — custom brand logos, social media campaign posters, print-ready t-shirt graphics, Amazon KDP book covers, YouTube thumbnails, and motion graphics.",
      sections: [
        {
          heading: "Categories",
          body: "Social Media Posters & Product Ads, Video Editing & Motion Graphics, Logo Design & Brand Marks, T-Shirt & Apparel Design, Ebook & Book Cover Design, and YouTube Thumbnail Design.",
          href: "/portfolio",
          linkLabel: "Browse visual gallery",
        },
      ],
    }),
  },
  {
    path: "/development",
    title:
      "Projects & Web Apps | Ibrahim Mursalin — Bay Sentinel, DesignLens, TerraFlux & StudyBuddy",
    description:
      "Explore software projects by Ibrahim Mursalin in Bangladesh: Bay Sentinel (coastal conservation), DesignLens (AI design critique), TerraFlux (NASA Space Apps), and StudyBuddy.",
    jsonLd: buildWebPageGraph({
      path: "/development",
      title:
        "Projects & Web Apps | Ibrahim Mursalin — Bay Sentinel, DesignLens, TerraFlux & StudyBuddy",
      description:
        "Explore software projects by Ibrahim Mursalin in Bangladesh: Bay Sentinel (coastal conservation), DesignLens (AI design critique), TerraFlux (NASA Space Apps), and StudyBuddy.",
      pageType: "CollectionPage",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects & Web Apps", path: "/development" },
      ],
      extraEntities: [
        {
          "@type": "ItemList",
          name: "Projects & Web Applications by Ibrahim Mursalin",
          itemListElement: projectSpecs.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            url: `${SITE_URL}/development/${p.id}`,
          })),
        },
      ],
    }),
    fallbackHtml: renderFallbackShell({
      h1: "Projects & Web Applications.",
      subtitle: "Engineering & Environmental Tech · Ibrahim Mursalin",
      lead: "Human-centred software and environmental technology projects built by Ibrahim Mursalin in Bangladesh.",
      sections: projectSpecs.map((p) => ({
        heading: `${p.name} — ${p.category}`,
        body: p.tagline,
        href: `/development/${p.id}`,
        linkLabel: `Explore ${p.name} project details`,
      })),
    }),
  },
  ...projectSpecs.map((p) => ({
    path: `/development/${p.id}`,
    title: p.seoTitle,
    description: p.seoDescription,
    jsonLd: buildWebPageGraph({
      path: `/development/${p.id}`,
      title: p.seoTitle,
      description: p.seoDescription,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects & Web Apps", path: "/development" },
        { name: p.name, path: `/development/${p.id}` },
      ],
      extraEntities: [
        {
          "@type": p.schemaType,
          "@id": `${SITE_URL}/development/${p.id}#project`,
          name: p.name,
          description: p.seoDescription,
          url: p.live || `${SITE_URL}/development/${p.id}`,
          applicationCategory: p.applicationCategory,
          author: { "@id": PERSON_ID },
          creator: { "@id": PERSON_ID },
          ...(p.relatedUrls ? { sameAs: p.relatedUrls } : {}),
        },
      ],
    }),
    fallbackHtml: renderFallbackShell({
      h1: p.name,
      subtitle: p.category,
      lead: p.tagline,
      sections: [
        { heading: "Problem Statement", body: p.problem },
        { heading: "Personal Contribution", body: p.personalContribution },
        { heading: "Technology & Methodology", body: p.methodology },
        {
          heading: "Development Status",
          body: p.developmentStatus,
          href: p.live || "/development",
          linkLabel: p.live ? `Visit ${p.name} live` : "Back to Projects",
        },
      ],
    }),
  })),
  {
    path: "/research",
    title: "Research & Preprints | Ibrahim Mursalin — DesignLens HCI Study (Zenodo)",
    description:
      "Peer-archived independent HCI research by Ibrahim Mursalin on AI-mediated design critique for self-taught junior designers in low-resource contexts. Archived on Zenodo (CERN), +25.6 pts mean improvement (n=12).",
    jsonLd: buildWebPageGraph({
      path: "/research",
      title: "Research & Preprints | Ibrahim Mursalin — DesignLens HCI Study (Zenodo)",
      description:
        "Peer-archived independent HCI research by Ibrahim Mursalin on AI-mediated design critique for self-taught junior designers in low-resource contexts.",
      pageType: "CollectionPage",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Research & Preprints", path: "/research" },
      ],
      extraEntities: [
        {
          "@type": "ScholarlyArticle",
          "@id": `${SITE_URL}/research#designlens-paper`,
          headline: paperHeadline,
          author: { "@id": PERSON_ID },
          datePublished: "2026",
          publisher: { "@type": "Organization", name: "Zenodo (CERN Open Repository)" },
          identifier: "https://doi.org/10.5281/zenodo.21738196",
          sameAs: "https://doi.org/10.5281/zenodo.21738196",
          url: `${SITE_URL}/research`,
          inLanguage: "en",
          abstract: paperAbstract,
          about: [
            "Human-Computer Interaction",
            "Artificial Intelligence in Education",
            "AI-Powered Design Critique",
            "Formative Assessment",
          ],
          isBasedOn: "https://designlens-v1.vercel.app",
        },
      ],
    }),
    fallbackHtml: renderFallbackShell({
      h1: "Empirical work, publicly archived.",
      subtitle: "Research & Preprints · Ibrahim Mursalin",
      lead: paperHeadline,
      sections: [
        {
          heading: "Abstract & Empirical Findings",
          body: `${paperAbstract} Mean improvement: +25.6 pts on a 100-point rubric (n=12).`,
          href: "https://doi.org/10.5281/zenodo.21738196",
          linkLabel: "Read preprint on Zenodo (DOI 10.5281/zenodo.21738196)",
        },
      ],
    }),
  },
  {
    path: "/journey",
    title: "Journey & Milestones | Ibrahim Mursalin — From Design to HCI Research",
    description:
      "From self-taught graphic designer in Mymensingh, Bangladesh to independent HCI researcher archived on Zenodo and creator of Bay Sentinel, DesignLens, and TerraFlux.",
    jsonLd: buildWebPageGraph({
      path: "/journey",
      title: "Journey & Milestones | Ibrahim Mursalin — From Design to HCI Research",
      description:
        "From self-taught graphic designer in Mymensingh, Bangladesh to independent HCI researcher archived on Zenodo and creator of Bay Sentinel, DesignLens, and TerraFlux.",
      pageType: "ProfilePage",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Journey", path: "/journey" },
      ],
    }),
    fallbackHtml: renderFallbackShell({
      h1: "The long road from Photoshop to peer archive.",
      subtitle: "Journey & Milestones · Ibrahim Mursalin",
      lead: "Twelve milestones tracing Ibrahim Mursalin's progression from self-taught graphic design in Mymensingh, Bangladesh to independent AI & HCI research on Zenodo, Bay Sentinel, and national STEM recognition.",
    }),
  },
  {
    path: "/achievements",
    title: "Recognition & Achievements | Ibrahim Mursalin — STEM Olympiads, Scholarships & Chess",
    description:
      "Achievements of Ibrahim Mursalin: Atlântia International STEM Olympiad 2026 Gold Medal, Lumiere Scholars Essay Award 30% Merit Scholarship, BOCE 2026, IIC 2026, WSDG 2026, and FIDE Arena Candidate Master.",
    jsonLd: buildWebPageGraph({
      path: "/achievements",
      title:
        "Recognition & Achievements | Ibrahim Mursalin — STEM Olympiads, Scholarships & Chess",
      description:
        "Achievements of Ibrahim Mursalin: Atlântia International STEM Olympiad 2026 Gold Medal, Lumiere Scholars Essay Award 30% Merit Scholarship, BOCE 2026, IIC 2026, WSDG 2026, and FIDE Arena Candidate Master.",
      pageType: "CollectionPage",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Achievements", path: "/achievements" },
      ],
      extraEntities: [
        {
          "@type": "ItemList",
          name: "Recognition & Achievements of Ibrahim Mursalin",
          itemListElement: allAchievements.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.title,
            url: `${SITE_URL}/achievements/${item.id}`,
          })),
        },
      ],
    }),
    fallbackHtml: renderFallbackShell({
      h1: "Recognition & Achievements.",
      subtitle: "Milestones · Ibrahim Mursalin",
      lead: "Scientific olympiads, environmental innovation awards, independent research essay scholarships, and competitive FIDE chess titles.",
      sections: allAchievements.map((a) => ({
        heading: a.title,
        body: a.description,
        href: `/achievements/${a.id}`,
        linkLabel: "View achievement details",
      })),
    }),
  },
  {
    path: "/achievements-gallery",
    title: "Achievements & Certificates Gallery | Ibrahim Mursalin",
    description:
      "Chronological gallery of official certificates, scholarship confirmations, and award ceremony photographs for Ibrahim Mursalin across STEM olympiads, essay scholarships, and FIDE chess.",
    jsonLd: buildWebPageGraph({
      path: "/achievements-gallery",
      title: "Achievements & Certificates Gallery | Ibrahim Mursalin",
      description:
        "Chronological gallery of official certificates, scholarship confirmations, and award ceremony photographs for Ibrahim Mursalin across STEM olympiads, essay scholarships, and FIDE chess.",
      pageType: "CollectionPage",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Achievements", path: "/achievements" },
        { name: "Achievements Gallery", path: "/achievements-gallery" },
      ],
    }),
    fallbackHtml: renderFallbackShell({
      h1: "Certificates & event gallery.",
      subtitle: "Achievements Timeline · Ibrahim Mursalin",
      lead: "Chronological timeline of official certificates, scholarship confirmations, and award ceremony photographs across 2025–2026.",
    }),
  },
  ...allAchievements.map((a) => ({
    path: `/achievements/${a.id}`,
    title: `${a.title} | Ibrahim Mursalin`,
    description: a.description,
    jsonLd: buildWebPageGraph({
      path: `/achievements/${a.id}`,
      title: `${a.title} | Ibrahim Mursalin`,
      description: a.description,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Achievements", path: "/achievements" },
        { name: a.shortTitle || a.title, path: `/achievements/${a.id}` },
      ],
    }),
    fallbackHtml: renderFallbackShell({
      h1: a.title,
      subtitle: `${a.organization} · ${a.date}`,
      lead: a.description,
      sections: [
        {
          heading: "Details",
          body: a.detailedDescription || a.description,
          href: `/achievements-gallery#${a.id}`,
          linkLabel: "View certificates & photos in gallery",
        },
      ],
    }),
  })),
];

function applyRouteMeta(html, route) {
  const canonical = buildCanonicalUrl(route.path);
  const robots = route.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  let out = html;
  out = out.replace(
    /<title[^>]*>[\s\S]*?<\/title>/i,
    `<title data-rh="true">${escapeHtml(route.title)}</title>`
  );
  out = out.replace(
    /<meta[^>]*name="description"[^>]*>/i,
    `<meta data-rh="true" name="description" content="${escapeHtml(route.description)}" />`
  );
  out = out.replace(
    /<meta[^>]*name="robots"[^>]*>/i,
    `<meta data-rh="true" name="robots" content="${robots}" />`
  );
  out = out.replace(
    /<link[^>]*rel="canonical"[^>]*>/i,
    route.noindex ? "" : `<link data-rh="true" rel="canonical" href="${canonical}" />`
  );
  out = out.replace(
    /<meta[^>]*property="og:url"[^>]*>/i,
    route.noindex ? "" : `<meta data-rh="true" property="og:url" content="${canonical}" />`
  );
  out = out.replace(
    /<meta[^>]*property="og:title"[^>]*>/i,
    `<meta data-rh="true" property="og:title" content="${escapeHtml(route.title)}" />`
  );
  out = out.replace(
    /<meta[^>]*property="og:description"[^>]*>/i,
    `<meta data-rh="true" property="og:description" content="${escapeHtml(route.description)}" />`
  );
  out = out.replace(
    /<meta[^>]*property="og:image"[^>]*>/i,
    `<meta data-rh="true" property="og:image" content="${DEFAULT_OG_IMAGE}" />`
  );
  out = out.replace(
    /<meta[^>]*property="og:image:alt"[^>]*>/i,
    `<meta data-rh="true" property="og:image:alt" content="${escapeHtml(DEFAULT_OG_IMAGE_ALT)}" />`
  );
  out = out.replace(
    /<meta[^>]*name="twitter:title"[^>]*>/i,
    `<meta data-rh="true" name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  out = out.replace(
    /<meta[^>]*name="twitter:description"[^>]*>/i,
    `<meta data-rh="true" name="twitter:description" content="${escapeHtml(route.description)}" />`
  );
  out = out.replace(
    /<meta[^>]*name="twitter:image"[^>]*>/i,
    `<meta data-rh="true" name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`
  );
  out = out.replace(
    /<meta[^>]*name="twitter:image:alt"[^>]*>/i,
    `<meta data-rh="true" name="twitter:image:alt" content="${escapeHtml(DEFAULT_OG_IMAGE_ALT)}" />`
  );
  out = out.replace(
    /<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i,
    route.jsonLd
      ? `<script data-rh="true" type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>`
      : ""
  );
  out = out.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${route.fallbackHtml}</div>`
  );

  // Validate JSON-LD if present
  if (route.jsonLd) {
    JSON.parse(JSON.stringify(route.jsonLd));
  }

  return out;
}

let count = 0;
for (const route of routes) {
  const html = applyRouteMeta(templateHtml, route);
  const targetFile =
    route.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.path.replace(/^\//, ""), "index.html");
  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, html, "utf8");
  count++;
}

// Generate 404.html with noindex
const notFoundHtml = applyRouteMeta(templateHtml, {
  path: "/404",
  title: `404 — Page Not Found | ${SITE_NAME}`,
  description: "The requested page could not be found on Ibrahim Mursalin's official portfolio.",
  noindex: true,
  jsonLd: null,
  fallbackHtml: renderFallbackShell({
    h1: "Page not found",
    subtitle: "404 · Not Found",
    lead: "The requested URL does not exist on ibrahimmursalin.pro.bd.",
  }),
});
fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

// Validate sitemap.xml and robots.txt in dist
const sitemapPath = path.join(distDir, "sitemap.xml");
const robotsPath = path.join(distDir, "robots.txt");
if (!fs.existsSync(sitemapPath) || !fs.existsSync(robotsPath)) {
  console.error("[prerender-seo] Missing dist/sitemap.xml or dist/robots.txt");
  process.exit(1);
}
const sitemapContent = fs.readFileSync(sitemapPath, "utf8");
for (const route of routes) {
  const expectedLoc = buildCanonicalUrl(route.path);
  if (!sitemapContent.includes(`<loc>${expectedLoc}</loc>`)) {
    console.error(`[prerender-seo] sitemap.xml is missing canonical URL: ${expectedLoc}`);
    process.exit(1);
  }
}

console.log(
  `[prerender-seo] Prerendered ${count} canonical routes + 404.html and verified sitemap.xml & robots.txt.`
);
