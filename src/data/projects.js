import { BookOpenCheck, Flame, Sparkles, Waves } from "lucide-react";

export const appImages = {
  baySentinelIcon: "/images/apps/baysentinel-icon.jpg",
  designLensIcon: "/images/apps/designlens-icon.jpg",
  baySentinelLiveMap: "/images/projects/baysentinel-live-map.jpg",
  baySentinelHome: "/images/projects/baysentinel-home.jpg",
  baySentinelReport: "/images/projects/baysentinel-report.jpg",
  baySentinelImpact: "/images/projects/baysentinel-impact.jpg",
  baySentinelAbout: "/images/projects/baysentinel-about.jpg",
  designLensCritique: "/images/projects/designlens-critique.jpg",
  designLensScoreDashboard: "/images/projects/designlens-score-dashboard.jpg",
  designLensResearchAbout: "/images/projects/designlens-research-about.jpg",
  terraFluxHero: "/assets/aistudio/Screenshot_20261122-173501_1_fd51f7d8.jpg",
  terraFluxCalendarMatrix: "/assets/aistudio/Screenshot_20261122-173748_1_a6d2cc54.jpg",
  terraFluxExploreHeatmap: "/assets/aistudio/Screenshot_20261122-173706_1_a6a71378.jpg",
  terraFluxExploreTimeline: "/assets/aistudio/Screenshot_20261122-173719_1_a42f19df.jpg",
  terraFluxDivergence: "/assets/aistudio/Screenshot_20261122-173923_1_f0d3645d.jpg",
  terraFluxGridSensitivity: "/assets/aistudio/Screenshot_20261122-173933_1_d1cda467.jpg",
  terraFluxMethodology: "/assets/aistudio/Screenshot_20261122-173950_1_22ae4a8f.jpg",
  terraFluxAbout: "/assets/aistudio/Screenshot_20261122-174007_1_22394a9a.jpg",
};

export const projects = [
  {
    id: "baysentinel",
    eyebrow: "01 · Climate · SDG 13 & 14",
    category: "Climate · SDG 13 & 14",
    name: "BaySentinel",
    seoTitle: "Bay Sentinel by Ibrahim Mursalin — Bilingual Coastal Conservation Platform (Bangladesh)",
    seoDescription:
      "Explore Bay Sentinel by Ibrahim Mursalin, an AI-powered bilingual coastal conservation platform focused on marine pollution, ghost fishing gear and citizen participation in Bangladesh.",
    schemaType: "SoftwareApplication",
    applicationCategory: "EnvironmentalApplication",
    tagline:
      "An AI-powered bilingual coastal conservation platform focused on marine pollution, ghost fishing gear and citizen participation in Bangladesh.",
    description:
      "Mapping ghost fishing gear and coastal ecosystem vulnerabilities across the Bay of Bengal and Bangladesh's coastline.",
    problem:
      "Ghost fishing gear silently kills marine life across the Bay of Bengal, but there is no accessible public map of where it accumulates, who reports it, or how it correlates with tide, storm and fleet activity along Bangladesh's coastline. Environmental agencies and volunteer cleanup teams work blind.",
    approach:
      "An open-access dashboard that ingests community-reported sightings, overlays them onto coastal geography, and surfaces spatial patterns for conservation crews. Built as a live intervention aligned with UN SDG 13 (climate action) and SDG 14 (life below water) — not a research prototype.",
    personalContribution:
      "Conceived, designed, and built the bilingual web platform, low-bandwidth citizen reporting flow, spatial dashboard UI, and community outreach architecture as a solo student innovator in Bangladesh.",
    methodology:
      "Citizen-science sighting submission (no account required), geo-tagged and timestamped coastal incident mapping, and lightweight spatial visualization optimized for low-bandwidth coastal connections.",
    developmentStatus: "Live Public Deployment · Open for Evaluation",
    stack: [
      "React",
      "JavaScript",
      "Interactive Maps",
      "Spatial Data Visualization",
      "Ecosystem Monitoring",
      "Tailwind CSS",
    ],
    outcome: [
      "Public dashboard live and open for evaluation",
      "Structured for volunteer-submitted incident reports",
      "Framework portable to other coastal regions in South Asia",
    ],
    live: "https://baysentinel.pro.bd",
    icon: Waves,
    logo: appImages.baySentinelIcon,
    accent: "primary",
    screenshots: [
      {
        src: appImages.baySentinelLiveMap,
        title: "Bay Sentinel Live Ghost-Gear Map dashboard for the Bay of Bengal",
        ratio: "portrait",
      },
      {
        src: appImages.baySentinelHome,
        title: "Bay Sentinel Home — Making the invisible ocean crisis visible",
        ratio: "portrait",
      },
      {
        src: appImages.baySentinelReport,
        title: "Bay Sentinel Report Ghost Gear — zero-friction citizen reporting",
        ratio: "portrait",
      },
      {
        src: appImages.baySentinelImpact,
        title: "Bay Sentinel Impact — The Ghost-Gear Crisis coastal explainer",
        ratio: "portrait",
      },
      {
        src: appImages.baySentinelAbout,
        title: "Bay Sentinel About — Bilingual conservation mission and context",
        ratio: "portrait",
      },
    ],
    extended: {
      whyBangladesh:
        "Bangladesh has one of the world's most productive but least-monitored coastlines. Millions of livelihoods depend on the Bay of Bengal, yet ghost-gear accumulation is largely undocumented and public marine data is scarce.",
      prototype:
        "A lightweight, low-bandwidth citizen-science web app: fishermen, students and NGO volunteers can submit a ghost-gear sighting in under a minute, no account required. Reports are geo-tagged, timestamped and rendered onto a public map.",
      limits:
        "Reports are currently self-verified — no field validation yet. Classification of gear type relies on the reporter. Coverage is thin outside major coastal districts.",
      futureResearch:
        "ML-assisted gear-type classification from submitted imagery; correlation with tidal and storm data; a longitudinal study measuring whether public visibility changes cleanup frequency.",
      collaboration:
        "Actively looking to partner with marine biologists, coastal-NGO field teams and HCI researchers working on citizen-science interfaces for the Global South.",
    },
  },
  {
    id: "designlens",
    eyebrow: "02 · AI · HCI · Education",
    category: "AI · HCI · Education",
    name: "DesignLens",
    version: "V2",
    seoTitle: "DesignLens by Ibrahim Mursalin — AI Design Critique & Mentorship Platform",
    seoDescription:
      "DesignLens by Ibrahim Mursalin is an AI-powered graphic design critique platform exploring accessible design mentorship and human-centred feedback for junior designers.",
    schemaType: "SoftwareApplication",
    applicationCategory: "EducationalApplication",
    tagline:
      "An AI-powered graphic design critique platform exploring accessible design mentorship and human-centred feedback for junior designers.",
    description:
      "AI-powered design critique that stands in for scarce human mentorship — backed by a peer-archived research thesis.",
    problem:
      "Junior and self-taught designers in low-resource contexts rarely get access to experienced mentors. Generic AI feedback is shallow. There was no persona-driven, formatively-grounded critique tool built specifically for them.",
    approach:
      "A vision-LLM orchestration pipeline translating computer vision into deterministic, persona-driven critique protocols — the Mentor, the Art Director and the UX Reviewer — each scaffolded by formative assessment theory. Product decisions are directly informed by an empirical study conducted in Bangladesh.",
    personalContribution:
      "Designed the product architecture, authored the three-persona vision-LLM prompt pipeline, built the web application, and conducted the 12-participant mixed-methods user study in Bangladesh archived on Zenodo.",
    methodology:
      "Formative-assessment scaffolding combined with multi-persona vision-LLM critique (Mentor, Art Director, UX Reviewer) and blind senior-designer rubric grading.",
    developmentStatus: "Live Public Deployment · Backed by Zenodo Preprint",
    stack: [
      "Vision-LLM API",
      "React",
      "Tailwind CSS",
      "Formative Assessment Architecture",
      "Prompt Orchestration",
    ],
    outcome: [
      "+25.6 pts mean improvement on a 100-point design rubric (n=12)",
      "Thesis archived on Zenodo — CERN's open research repository",
      "Live deployment openly evaluable online",
    ],
    live: "https://designlens-v1.vercel.app",
    relatedUrls: ["https://designlens-v2.lovable.app"],
    icon: Sparkles,
    logo: appImages.designLensIcon,
    accent: "secondary",
    screenshots: [
      {
        src: appImages.designLensCritique,
        title: "DesignLens AI graphic design critique workspace by Ibrahim Mursalin",
        ratio: "portrait",
      },
      {
        src: appImages.designLensScoreDashboard,
        title: "DesignLens Score Dashboard — formative rubric tracking over time",
        ratio: "portrait",
      },
      {
        src: appImages.designLensResearchAbout,
        title: "DesignLens Research page — Bangladesh HCI study methodology and context",
        ratio: "portrait",
      },
    ],
  },
  {
    id: "terraflux",
    eyebrow: "03 · Environmental Technology · NASA Space Apps Challenge",
    category: "Environmental Technology · NASA Space Apps Challenge",
    name: "TerraFlux",
    seoTitle: "TerraFlux by Ibrahim Mursalin — NASA Space Apps Challenge Satellite Fire Visualization",
    seoDescription:
      "TerraFlux is an environmental data visualization project developed by Ibrahim Mursalin for NASA Space Apps Challenge 2026, combining MODIS and VIIRS active fire observations.",
    schemaType: "WebApplication",
    applicationCategory: "ScienceApplication",
    tagline:
      "An environmental data visualization project developed for NASA Space Apps Challenge 2026, exploring NASA fire-related satellite datasets.",
    description:
      "TerraFlux is an environmental data visualization project developed for the NASA Space Apps Challenge. It brings satellite-based active fire observations from NASA's FIRMS datasets into a unified format, helping users explore fire activity across different satellite sources. Its core concept also includes a Burning Activity Calendar to make temporal fire patterns easier to understand and explore.",
    problem:
      "Active fire records from NASA's MODIS (1 km) and VIIRS (375 m, NOAA-20) satellite instruments use different spatial resolutions, formats, and overpass schedules, making cross-sensor comparison and seasonal pattern analysis difficult for students, researchers, and local analysts.",
    approach:
      "TerraFlux brings NASA FIRMS satellite-based active fire observations from MODIS and VIIRS (NOAA-20) into a unified analytical interface with a 3D globe and 2D map explorer, cross-sensor agreement analysis, and a Burning Activity Calendar for exploring temporal fire patterns clearly.",
    personalContribution:
      "Developed independently as Team Emberline (Mymensingh, Bangladesh) for NASA Space Apps Challenge 2026 — spanning NASA FIRMS data harmonization design, 3D/2D spatial UI, Burning Activity Calendar matrix, and scientific framing.",
    methodology:
      "Equal-angle 0.15° spatial grid harmonization, UTC overpass temporal alignment, cross-sensor resolution comparison (1 km MODIS vs. 375 m VIIRS NOAA-20), and transparent radiometric boundaries.",
    developmentStatus: "Live Web Application · NASA Space Apps Challenge 2026 Project",
    stack: [
      "NASA FIRMS",
      "MODIS & VIIRS (NOAA-20)",
      "React",
      "Three.js / react-globe.gl",
      "Leaflet",
      "Recharts",
      "Supabase",
    ],
    keyFeatures: [
      "Integration of MODIS and VIIRS (NOAA-20) active fire observations.",
      "Unified presentation of satellite fire detection data.",
      "Burning Activity Calendar for exploring fire activity over time.",
      "Accessible visualization of environmental satellite data.",
    ],
    outcome: [
      "Integration of MODIS and VIIRS (NOAA-20) active fire observations",
      "Unified presentation of satellite fire detection data",
      "Burning Activity Calendar for exploring fire activity over time",
      "Accessible visualization of environmental satellite data",
    ],
    live: "https://terra-flux.vercel.app",
    icon: Flame,
    accent: "secondary",
    screenshots: [
      {
        src: appImages.terraFluxHero,
        title: "TerraFlux overview screen — Two satellites, one analytical view of NASA FIRMS datasets",
        ratio: "portrait",
      },
      {
        src: appImages.terraFluxCalendarMatrix,
        title: "TerraFlux Burning Activity Calendar — Monthly thermal observation matrix",
        ratio: "portrait",
      },
      {
        src: appImages.terraFluxExploreHeatmap,
        title: "TerraFlux Explore Workspace — 3D Globe and calendar heatmap",
        ratio: "portrait",
      },
      {
        src: appImages.terraFluxExploreTimeline,
        title: "TerraFlux Explore Workspace — 3D Globe and thermal activity timeline",
        ratio: "portrait",
      },
      {
        src: appImages.terraFluxDivergence,
        title: "TerraFlux Cross-Sensor Resolution — MODIS vs VIIRS instrument divergence analysis",
        ratio: "portrait",
      },
      {
        src: appImages.terraFluxGridSensitivity,
        title: "TerraFlux Grid Sensitivity and daily satellite fire detections",
        ratio: "portrait",
      },
      {
        src: appImages.terraFluxMethodology,
        title: "TerraFlux Methodology — Harmonization workflow and epistemic boundaries",
        ratio: "portrait",
      },
      {
        src: appImages.terraFluxAbout,
        title: "About TerraFlux — NASA Space Apps Challenge 2026 provenance and FIRMS attribution",
        ratio: "portrait",
      },
    ],
    extended: {
      coreConcept:
        "TerraFlux brings NASA FIRMS satellite detections from MODIS and VIIRS (NOAA-20) into a unified analytical framework so users can inspect spatial distributions, compare cross-sensor agreement, and track temporal patterns without learning two separate data formats.",
      burningCalendar:
        "The Burning Activity Calendar organizes monthly and daily satellite thermal anomaly counts across 2020–2026 into an accessible visual matrix, making seasonal cycles and unusual spikes easier to explore.",
      scientificBoundaries:
        "Designed strictly as an environmental data visualization and exploratory tool grounded in stored NASA FIRMS records — clearly distinguishing satellite thermal anomalies from confirmed ground fires.",
    },
  },
  {
    id: "studybuddy",
    eyebrow: "04 · AI in Education · Accessible Learning",
    category: "AI in Education · Accessible Learning",
    name: "StudyBuddy",
    seoTitle: "StudyBuddy by Ibrahim Mursalin — AI-Assisted Accessible Learning Platform Concept",
    seoDescription:
      "StudyBuddy by Ibrahim Mursalin is an AI-assisted learning platform concept focused on making study support, summarization, and self-quizzing more accessible for students.",
    schemaType: "CreativeWork",
    applicationCategory: "EducationalApplication",
    tagline:
      "An AI-assisted learning platform concept focused on making learning more accessible.",
    description:
      "Built in 2024 as Ibrahim Mursalin's first end-to-end AI web application — a lightweight study companion designed to help secondary-school and self-taught students summarize material, quiz themselves, and stay organized.",
    problem:
      "Students in low-resource learning environments often rely on dense textbooks or scattered notes without personalized study support or interactive practice tools tailored to their pace and curriculum.",
    approach:
      "Designed a minimal, low-friction web interface enabling students to condense study material into clear summaries, generate quick self-check quizzes, and maintain consistent study accountability.",
    personalContribution:
      "Conceived the product concept, designed the interface flows from Figma wireframes, and built the initial full-stack web application in 2024 — serving as the practical stepping stone toward DesignLens.",
    methodology:
      "Human-centred interface simplification paired with structured LLM prompting for study summaries and formative self-quizzing.",
    developmentStatus: "Concept & Early Full-Stack Prototype (2024)",
    stack: [
      "React",
      "JavaScript",
      "LLM Study Workflows",
      "Figma",
      "Responsive Web Design",
    ],
    keyFeatures: [
      "Accessible, low-clutter interface tailored for students.",
      "Concept-focused summarization to break down dense study topics.",
      "Interactive self-quizzing workflows for active recall practice.",
      "Foundational exploration that directly informed later HCI research on DesignLens.",
    ],
    outcome: [
      "First full-stack AI software project moving from Figma concepts to functional code",
      "Demonstrated strong student demand for accessible, locally relevant learning interfaces",
      "Laid the product and UX foundation for the DesignLens HCI thesis",
    ],
    icon: BookOpenCheck,
    accent: "primary",
    screenshots: [],
    extended: {
      prototype:
        "StudyBuddy translated classroom pain points observed directly as a student in Mymensingh into an accessible browser-based study flow focused on clarity over visual clutter.",
      futureResearch:
        "Findings from building StudyBuddy shaped the deeper research question explored in DesignLens: how structured AI personas can scaffold learners rather than simply giving generic answers.",
    },
  },
];

export function getProjectById(id) {
  return projects.find((p) => p.id === id);
}
