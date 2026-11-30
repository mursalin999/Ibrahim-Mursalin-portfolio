import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import AppNav from "@/components/AppNav";
import AppFooter from "@/components/AppFooter";
import SeoHead from "@/components/SeoHead";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SeoHead
        title="404 — Page Not Found | Ibrahim Mursalin"
        description="The requested page could not be found on Ibrahim Mursalin's official portfolio."
        path="/404"
        noindex
      />
      <AppNav />
      <main className="flex-1 flex items-center justify-center px-5 pt-28 pb-20">
        <div className="panel rounded-3xl p-8 md:p-12 max-w-lg w-full text-center">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-primary mb-3">
            404 · Not Found
          </p>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
            Page not found
          </h1>
          <p className="mb-8 text-sm md:text-base text-muted-foreground leading-relaxed">
            The URL you visited does not exist on ibrahimmursalin.pro.bd. Return to the homepage or browse projects, research, and achievements.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center px-5 py-3 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Return to Home
            </Link>
            <Link
              to="/development"
              className="inline-flex items-center px-5 py-3 rounded-md border border-border/70 text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
            >
              View Projects
            </Link>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
};

export default NotFound;
