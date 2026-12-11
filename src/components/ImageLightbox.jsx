import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

const ImageLightbox = ({
  open,
  src,
  alt,
  title,
  subtitle,
  documents,
  activeIndex = 0,
  onSelectDocument,
  onClose,
}) => {
  const [zoom, setZoom] = useState(1);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  const activeDoc =
    Array.isArray(documents) && documents.length > 0
      ? documents[activeIndex] || documents[0]
      : null;

  const displaySrc = activeDoc?.src || src;
  const displayAlt = activeDoc?.alt || alt || activeDoc?.label || title || "Portfolio preview";
  const displayTitle = activeDoc?.title || title;
  const displaySubtitle = activeDoc?.subtitle || subtitle;

  useEffect(() => {
    setZoom(1);
  }, [open, displaySrc]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
      } else if (e.key === "-") {
        e.preventDefault();
        setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
      } else if (e.key === "0") {
        e.preventDefault();
        setZoom(1);
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  const handleZoomOut = () =>
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const handleZoomIn = () =>
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const handleResetZoom = () => setZoom(1);

  return (
    <AnimatePresence>
      {open && displaySrc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-background/95 backdrop-blur-md p-3 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={displayTitle || "Document and image preview"}
        >
          {/* Top bar */}
          <div
            className="relative z-10 mx-auto w-full max-w-6xl flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex-1">
              {displayTitle && (
                <p className="font-heading text-sm sm:text-base font-semibold text-foreground truncate">
                  {displayTitle}
                </p>
              )}
              {displaySubtitle && (
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground truncate mt-0.5">
                  {displaySubtitle}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {Array.isArray(documents) && documents.length > 1 && (
                <div
                  className="inline-flex items-center rounded-md border border-border/70 bg-card/80 p-0.5"
                  role="tablist"
                  aria-label="Switch preview document"
                >
                  {documents.map((doc, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={doc.id || doc.label || idx}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onSelectDocument?.(idx)}
                        className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {doc.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <div
                className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-card/80 px-1.5 py-1"
                role="group"
                aria-label="Zoom controls"
              >
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out"
                  className="p-1.5 rounded text-foreground hover:bg-primary/15 hover:text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <ZoomOut size={15} />
                </button>
                <span
                  className="min-w-[44px] text-center font-mono text-[11px] text-foreground/90 select-none"
                  aria-live="polite"
                >
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in"
                  className="p-1.5 rounded text-foreground hover:bg-primary/15 hover:text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <ZoomIn size={15} />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  disabled={zoom === 1}
                  aria-label="Reset zoom"
                  className="p-1.5 rounded text-muted-foreground hover:bg-primary/15 hover:text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <RotateCcw size={14} />
                </button>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="p-2 rounded-full bg-card/85 border border-border text-foreground hover:bg-primary hover:text-primary-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Scrollable zoomable viewport */}
          <div
            className="flex-1 overflow-auto flex items-center justify-center py-4"
            onClick={onClose}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={displaySrc}
                  alt={displayAlt}
                  onClick={() => setZoom((z) => (z === 1 ? 1.5 : 1))}
                  className={`mx-auto rounded-lg shadow-2xl border border-border/50 select-none bg-white/5 object-contain transition-all duration-200 ${
                    zoom === 1
                      ? "max-w-[92vw] max-h-[76vh] w-auto h-auto cursor-zoom-in"
                      : "h-auto cursor-zoom-out"
                  }`}
                  style={
                    zoom > 1
                      ? {
                          width: `${Math.round(zoom * 65)}vw`,
                          maxWidth: `${Math.round(zoom * 950)}px`,
                          maxHeight: "none",
                        }
                      : undefined
                  }
                  draggable={false}
                />
                <span className="pointer-events-none select-none absolute bottom-3 right-3 text-[11px] sm:text-xs font-medium tracking-wider uppercase text-white/70 mix-blend-overlay drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] font-mono">
                  © Ibrahim Mursalin
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageLightbox;

