import { Suspense, lazy, useEffect, useState } from "react";

const SignalCanvas = lazy(() => import("./SignalCanvas"));

function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return m;
}

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setR(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return r;
}

function StaticSignalBackdrop({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background:
          "radial-gradient(ellipse at 30% 40%, rgba(69,232,184,0.10), transparent 60%), radial-gradient(ellipse at 75% 65%, rgba(255,143,94,0.06), transparent 55%)",
      }}
    />
  );
}

export default function SignalField({ variant = "hero", className = "" }) {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id =
      typeof window !== "undefined" && "requestIdleCallback" in window
        ? window.requestIdleCallback(() => setMounted(true), { timeout: 300 })
        : window.setTimeout(() => setMounted(true), 60);
    return () => {
      if (typeof window !== "undefined" && "cancelIdleCallback" in window && typeof id === "number") {
        window.cancelIdleCallback(id);
      } else {
        window.clearTimeout(id);
      }
    };
  }, []);

  if (reduced || !mounted) {
    return <StaticSignalBackdrop className={className} />;
  }

  const count = isMobile ? (variant === "ambient" ? 16 : 34) : variant === "ambient" ? 45 : 95;

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <Suspense fallback={<StaticSignalBackdrop />}>
        <SignalCanvas count={count} variant={variant} />
      </Suspense>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(10,16,20,0.85) 90%)",
        }}
      />
    </div>
  );
}
