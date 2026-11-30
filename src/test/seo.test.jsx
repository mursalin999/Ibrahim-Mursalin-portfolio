import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "@/pages/Index";
import ResearchPage from "@/pages/ResearchPage";
import NotFound from "@/pages/NotFound";
import { VERIFIED_SAME_AS, buildHomepageGraph } from "@/lib/seo";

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

describe("Technical SEO, Structured Data & Entity Integrity", () => {
  it("uses only verified external profile URLs and omits broken github.com/ibrahimmursalin", () => {
    expect(VERIFIED_SAME_AS).toContain("https://github.com/mursalin999");
    expect(VERIFIED_SAME_AS).toContain("https://baysentinel.pro.bd");
    expect(VERIFIED_SAME_AS).toContain("https://designlens-v1.vercel.app");
    expect(VERIFIED_SAME_AS).toContain("https://terra-flux.vercel.app");
    expect(VERIFIED_SAME_AS).toContain("https://doi.org/10.5281/zenodo.21738196");
    expect(VERIFIED_SAME_AS).not.toContain("https://github.com/ibrahimmursalin");

    const graph = buildHomepageGraph();
    expect(graph["@graph"].map((n) => n["@type"])).toEqual(["Person", "WebSite", "ProfilePage"]);
  });

  it("renders a single clean H1 'Ibrahim Mursalin' and homepage JSON-LD", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/"]}>
          <Routes>
            <Route path="/" element={<Index />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    );

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/^Ibrahim Mursalin$/i);

    await waitFor(() => {
      expect(document.title).toBe(
        "Ibrahim Mursalin | Student, Researcher, Designer & Innovator"
      );
      const canonical = document.querySelector('link[rel="canonical"]');
      expect(canonical?.getAttribute("href")).toBe("https://ibrahimmursalin.pro.bd/");
      const jsonLdScript = document.querySelector('script[type="application/ld+json"]');
      expect(jsonLdScript).toBeTruthy();
      const parsed = JSON.parse(jsonLdScript.textContent || "{}");
      expect(parsed["@graph"][0].name).toBe("Ibrahim Mursalin");
    });
  });

  it("renders ScholarlyArticle structured data and vercel DesignLens URL on /research", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/research"]}>
          <Routes>
            <Route path="/research" element={<ResearchPage />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByRole("link", { name: /DesignLens App/i })).toHaveAttribute(
      "href",
      "https://designlens-v1.vercel.app"
    );

    await waitFor(() => {
      const jsonLdScript = document.querySelector('script[type="application/ld+json"]');
      const parsed = JSON.parse(jsonLdScript?.textContent || "{}");
      const article = parsed["@graph"]?.find((node) => node["@type"] === "ScholarlyArticle");
      expect(article).toBeTruthy();
      expect(article.identifier).toBe("https://doi.org/10.5281/zenodo.21738196");
    });
  });

  it("marks 404 pages with noindex, nofollow", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/non-existent"]}>
          <Routes>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByRole("heading", { level: 1, name: /Page not found/i })).toBeInTheDocument();
    await waitFor(() => {
      const robots = document.querySelector('meta[name="robots"]');
      expect(robots?.getAttribute("content")).toBe("noindex, nofollow");
    });
  });
});
