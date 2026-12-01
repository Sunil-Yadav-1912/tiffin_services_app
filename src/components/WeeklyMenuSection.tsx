import { useState, useEffect } from "react";
import { CalendarDays, Download, Maximize2, X } from "lucide-react";

interface WeeklyMenuSectionProps {
  className?: string;
}

export function WeeklyMenuSection({ className = "" }: WeeklyMenuSectionProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen]);

  return (
    <>
      <div className={`glass-panel lift-card rounded-3xl p-6 sm:p-8 border border-border/50 bg-gradient-to-br from-emerald-500/5 via-background to-amber-500/5 shadow-xl ${className}`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold text-green-700 bg-green-500/10 shadow-sm">
              <span className="size-2 rounded-full bg-green-600" />
              100% Pure Veg • Monday to Sunday
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl flex items-center gap-2.5">
              <CalendarDays size={26} className="text-brand-deep shrink-0" />
              Weekly Mess Menu
            </h2>
            <p className="mt-1.5 text-sm text-foreground/70 max-w-xl">
              Fresh, rotating home-style Breakfast, Lunch, and Dinner served daily. Click the menu card to zoom in.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-deep px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-sm transition hover:bg-brand cursor-pointer"
            >
              <Maximize2 size={14} />
              <span>View Full Menu</span>
            </button>
            <a
              href="/menu.jpeg"
              download="Crownora-Weekly-Mess-Menu.jpeg"
              className="inline-flex items-center gap-1.5 rounded-xl bg-foreground/5 px-3.5 py-2 text-xs font-bold text-foreground/80 transition hover:bg-foreground/10"
            >
              <Download size={14} />
              <span>Download</span>
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="group relative block w-full overflow-hidden rounded-2xl border border-border/60 bg-background/60 shadow-md transition hover:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand-deep/50 cursor-zoom-in"
          aria-label="Open full-size weekly mess menu"
        >
          <img
            src="/menu.jpeg"
            alt="Weekly Veg Mess Menu from Monday to Sunday for Breakfast, Lunch and Dinner"
            loading="lazy"
            className="w-full h-auto object-contain transition duration-300 group-hover:scale-[1.01]"
          />
        </button>
      </div>

      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Full-size Weekly Mess Menu"
          onMouseDown={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-background/95 p-2 sm:p-3 shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-2 pb-2">
              <p className="text-sm font-bold text-foreground">Weekly Mess Menu (Veg)</p>
              <div className="flex items-center gap-2">
                <a
                  href="/menu.jpeg"
                  download="Crownora-Weekly-Mess-Menu.jpeg"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-foreground/5 px-3 py-1.5 text-xs font-bold text-foreground/80 transition hover:bg-foreground/10"
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="grid size-8 place-items-center rounded-full bg-foreground/10 text-foreground transition hover:bg-foreground/20 cursor-pointer"
                  aria-label="Close menu preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="max-h-[82vh] overflow-auto rounded-xl">
              <img
                src="/menu.jpeg"
                alt="Weekly Veg Mess Menu from Monday to Sunday for Breakfast, Lunch and Dinner"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
