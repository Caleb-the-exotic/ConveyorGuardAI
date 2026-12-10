import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="print:hidden border-t border-border/80 bg-panel-raised/90 text-muted-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Left: App Logo, Name & Summary */}
          <div className="space-y-4 md:col-span-6">
            <Link
              to="/"
              className="inline-flex items-center gap-3 transition-opacity hover:opacity-90"
            >
              <img
                src="/logo.png"
                alt="ConveyorGuard AI logo"
                className="size-10 shrink-0 rounded-lg object-contain"
              />
              <span className="text-xl font-extrabold tracking-[0.04em] text-foreground">
                ConveyorGuard AI
              </span>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
              Real-time conveyor belt health monitoring — combining AI vision defect detection,
              live sensor telemetry, and predictive splice diagnostics.
            </p>
          </div>

          {/* Right: Navigate & Legal Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-info">
                Navigate
              </p>
              <nav aria-label="Footer Page Navigation" className="flex flex-col space-y-3">
                <Link
                  to="/"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-base"
                >
                  Home
                </Link>
                <Link
                  to="/inspection"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-base"
                >
                  Inspection
                </Link>
                <Link
                  to="/simulation"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-base"
                >
                  Simulation
                </Link>
                <Link
                  to="/ai-insights"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-base"
                >
                  AI Insights
                </Link>
              </nav>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-info">
                Legal
              </p>
              <nav aria-label="Legal Navigation" className="flex flex-col space-y-3">
                <Link
                  to="/privacy"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-base"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-base"
                >
                  Terms of Service
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Centered Copyright Bar */}
      <div className="border-t border-border/60 px-4 py-5 text-center sm:px-6">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground/75 sm:text-xs">
          &copy; 2026 ConveyorGuard AI &middot; Real-Time Conveyor Health Monitoring
        </p>
      </div>
    </footer>
  );
}
