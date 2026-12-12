import { describe, it, expect, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "@/pages/Index";
import Achievements from "@/pages/Achievements";
import AchievementDetail from "@/pages/AchievementDetail";
import AchievementGallery from "@/pages/AchievementGallery";
import { achievementGalleryTimeline } from "@/data/achievements";

vi.mock("@/components/signal/SignalField", () => ({
  default: () => <div data-testid="signal-field-mock" />,
}));

beforeEach(() => {
  window.scrollTo = vi.fn();
  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

function renderAt(initialRoute) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/achievements-gallery" element={<AchievementGallery />} />
          <Route path="/achievements/:id" element={<AchievementDetail />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe("Achievements & Gallery integration", () => {
  it("renders the two compact achievement previews and Gallery nav link on the homepage", () => {
    renderAt("/");
    expect(screen.getAllByText(/Atlântia International STEM Olympiad/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Lumiere Scholars Essay Award/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Explore achievements/i })).toHaveAttribute("href", "/achievements");
    expect(screen.getByRole("link", { name: /Image gallery/i })).toHaveAttribute("href", "/achievements-gallery");
    expect(screen.getByRole("link", { name: /^Gallery$/i })).toHaveAttribute("href", "/achievements-gallery");
  });

  it("renders Recognition & Achievements with both new achievements and preserved older milestones", () => {
    renderAt("/achievements");
    expect(screen.getByText(/Gold Medal — Atlântia International STEM Olympiad 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/30% Merit Scholarship — Lumiere Scholars Essay Award/i)).toBeInTheDocument();
    expect(screen.getByText(/From National Runner-Up to/i)).toBeInTheDocument();
    expect(screen.getAllByText(/International Innovation Competition/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/World Sustainable Development Goals Challenge/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/FIDE Arena Candidate Master/i).length).toBeGreaterThan(0);
  });

  it("renders the Atlântia 2026 detail view with verified details and Bay Sentinel link", () => {
    renderAt("/achievements/atlantia-stem-olympiad-2026");
    expect(
      screen.getByRole("heading", { level: 1, name: /Gold Medal — Atlântia International STEM Olympiad 2026/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Russian House, Dhaka, Bangladesh/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/19 November 2026/i).length).toBeGreaterThan(0);
    const projectLink = screen.getByRole("link", { name: /Visit Bay Sentinel/i });
    expect(projectLink).toHaveAttribute("href", "https://baysentinel.pro.bd");
  });

  it("renders the Lumiere Scholars Essay Award detail view with reflection and verified quote", () => {
    renderAt("/achievements/lumiere-scholars-essay-2026");
    expect(
      screen.getByRole("heading", { level: 1, name: /30% Merit Scholarship — Lumiere Scholars Essay Award/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Cancer by 2050: Eliminated, or Manageable\?/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/What I Learned/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Humanity's greatest achievement may be less about making cancer disappear/i)
    ).toBeInTheDocument();
  });

  it("renders /achievements-gallery timeline with all 14 uploaded images and working year filters", () => {
    const { container } = renderAt("/achievements-gallery");
    expect(screen.getByRole("heading", { level: 1, name: /Certificates & event gallery/i })).toBeInTheDocument();

    // Verify year filter buttons exist
    const allBtn = screen.getByRole("button", { name: /^All$/i });
    const btn2026 = screen.getByRole("button", { name: /^2026$/i });
    const btn2025 = screen.getByRole("button", { name: /^2025$/i });
    expect(allBtn).toBeInTheDocument();
    expect(btn2026).toBeInTheDocument();
    expect(btn2025).toBeInTheDocument();

    // Verify all 20 gallery images render (14 existing + 4 olympiad + 2 Hi-Lingua redacted documents)
    const expectedImages = achievementGalleryTimeline
      .flatMap((group) => group.items)
      .map((item) => item.image)
      .filter(Boolean);
    expect(expectedImages).toHaveLength(20);
    expect(expectedImages).toContain("/assets/aistudio/Screenshot_20261122-171643_1_427a0c61.jpg");
    expect(expectedImages).toContain("/images/achievements/hi-lingua-2026-certificate.jpg");
    expect(expectedImages).toContain("/images/achievements/hi-lingua-2026-scorecard.jpg");
    expect(expectedImages).toContain("/images/achievements/neo-science-olympiad-2026-certificate.jpg");
    expect(expectedImages).toContain("/images/achievements/neo-science-olympiad-2026-scorecard.jpg");
    expect(expectedImages).toContain("/images/achievements/coding-olympiad-2026-certificate.jpg");
    expect(expectedImages).toContain("/images/achievements/coding-olympiad-2026-scorecard.jpg");
    expect(expectedImages).not.toContain("/assets/aistudio/photo_of_me_798e61e6.jpg");

    const renderedSrcs = Array.from(container.querySelectorAll("img")).map((img) =>
      img.getAttribute("src")
    );
    for (const src of expectedImages) {
      expect(renderedSrcs).toContain(src);
    }

    // Verify the removed IIC 2026 placeholder no longer renders in the gallery
    expect(screen.queryByText(/Image Placeholder/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/IIC 2026 Certificate \/ Photo Placeholder/i)).not.toBeInTheDocument();

    // Verify year filtering works cleanly
    fireEvent.click(btn2025);
    expect(screen.getByText(/FIDE Arena Candidate Master \(ACM\) — Official Diploma/i)).toBeInTheDocument();
    expect(screen.getByText(/Mymensingh DSO Interschool Rapid Rating Chess — Trophy/i)).toBeInTheDocument();
    expect(screen.getByText(/NHSPC 2025 Chess Competition — Stage Award/i)).toBeInTheDocument();
    expect(screen.getByText(/NHSPC 2025 Chess Event — Gold Medalists/i)).toBeInTheDocument();
    expect(screen.getByText(/Mymensingh Youth Chess Championship — Runners-Up \(U-16\)/i)).toBeInTheDocument();
    expect(
      screen.queryByText(/Atlântia International STEM Olympiad — Gold Medal Ceremony/i)
    ).not.toBeInTheDocument();

    fireEvent.click(btn2026);
    expect(
      screen.getByText(/Atlântia International STEM Olympiad — Gold Medal Ceremony/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/FIDE Arena Candidate Master \(ACM\) — Official Diploma/i)
    ).not.toBeInTheDocument();

    fireEvent.click(allBtn);
    expect(
      screen.getByText(/Atlântia International STEM Olympiad — Gold Medal Ceremony/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/FIDE Arena Candidate Master \(ACM\) — Official Diploma/i)).toBeInTheDocument();
  });

  it("renders NEO Science Olympiad and International Coding Olympiad cards with accurate metrics, lightbox zoom, and zero sensitive identifiers", async () => {
    const { container } = renderAt("/achievements");

    // Verify NEO Science Olympiad 2026-2027 verified fields
    expect(
      screen.getByText(/Gold Medal — 5th International NEO Science Olympiad 2026–2027/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText(/100\/100/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/16th \/ 285 Participants/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/25\/25 Correct Answers/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Invited to the 2027 USA Grand Final/i).length).toBeGreaterThan(0);

    // Verify International Coding Olympiad 2026-2027 verified fields
    expect(
      screen.getByText(/Gold Medal — International Coding Olympiad 2026–2027/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText(/90\/100/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/46th \/ 1,597 Participants/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Eligible for the 2027 Coding Grand Final/i).length).toBeGreaterThan(0);

    // Verify zero sensitive identifiers appear in the DOM
    const fullText = container.textContent || "";
    for (const secret of [
      "BDR1155",
      "7J700QT90Y",
      "Q9NJZRMVWZ",
      "78PNKOOX6P",
      "2T8LF0GLWS",
      "GFRWTU0WYI",
      "NME9C0E5YK",
      "my.hi-lingua.org",
    ]) {
      expect(fullText).not.toContain(secret);
    }

    // Verify interactive View Certificate & View Scorecard modal + zoom controls
    const certButtons = screen.getAllByRole("button", { name: /^View Certificate$/i });
    const scoreButtons = screen.getAllByRole("button", { name: /^View Scorecard$/i });
    expect(certButtons).toHaveLength(2);
    expect(scoreButtons).toHaveLength(2);

    fireEvent.click(certButtons[0]);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Zoom in/i }));
    expect(screen.getByText("125%")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Reset zoom/i }));
    expect(screen.getByText("100%")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("renders Hi-Lingua Language Competition 2026-2027 card with verified score, ranking, Barcelona Grand Final qualification, and both document lightboxes", async () => {
    const { container } = renderAt("/achievements");

    expect(
      screen.getByText(/Gold Medal — Hi-Lingua Language Competition 2026–2027/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText(/English Essay Writing/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/96\/100/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/17th \/ 1,134 Participants/i).length).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/Qualified for the Barcelona Grand Final \(8–13 April 2027\)/i).length
    ).toBeGreaterThan(0);

    const hiCertBtn = screen.getByRole("button", { name: /^View Gold Medal Certificate$/i });
    const hiScoreBtn = screen.getByRole("button", { name: /^View Official Essay Scorecard$/i });
    expect(hiCertBtn).toBeInTheDocument();
    expect(hiScoreBtn).toBeInTheDocument();

    // Open Gold Medal Certificate lightbox
    fireEvent.click(hiCertBtn);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByText(/5th Hi-Lingua Language Competition — Gold Medal Certificate/i)
    ).toBeInTheDocument();

    // Switch to Official Essay Scorecard tab inside lightbox
    fireEvent.click(screen.getByRole("tab", { name: /^Official Essay Scorecard$/i }));
    expect(
      screen.getByText(/5th Hi-Lingua Language Competition — Official Essay Scorecard/i)
    ).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    // Open directly via Official Essay Scorecard button
    fireEvent.click(hiScoreBtn);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByText(/5th Hi-Lingua Language Competition — Official Essay Scorecard/i)
    ).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    const fullText = container.textContent || "";
    expect(fullText).not.toContain("BDR1155");
    expect(fullText).not.toContain("GFRWTU0WYI");
    expect(fullText).not.toContain("NME9C0E5YK");
  });

  it("renders dedicated detail pages for Hi-Lingua, NEO Science Olympiad, and International Coding Olympiad", () => {
    renderAt("/achievements/neo-science-olympiad-2026");
    expect(
      screen.getByRole("heading", { level: 1, name: /5th International NEO Science Olympiad/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/29 November 2026/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /^View Certificate$/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^View Scorecard$/i })).toBeInTheDocument();

    renderAt("/achievements/hi-lingua-2026");
    expect(
      screen.getByRole("heading", { level: 1, name: /Gold Medal — Hi-Lingua Language Competition 2026–2027/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Afroz Khan Model School, Bangladesh/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /^View Gold Medal Certificate$/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^View Official Essay Scorecard$/i })).toBeInTheDocument();
  });
});

