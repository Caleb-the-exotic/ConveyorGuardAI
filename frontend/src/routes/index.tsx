import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Box,
  BrainCircuit,
  FlaskConical,
  ScanEye,
} from "lucide-react";
import { Hero } from "@/components/conveyor/Hero";

const title = "ConveyorGuard AI — Live Conveyor Health Dashboard";
const description =
  "Real-time conveyor belt monitoring with AI vision defect detection, sensor telemetry, alerts and maintenance work orders.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES = [
  {
    icon: ScanEye,
    title: "AI Vision Defect Detection",
    subtitle: "LIVE VISION & DEFECT SCANNING",
    description:
      "Analyzes live camera feeds with computer vision to detect surface cracks, edge fraying, splice separation, and misalignment—delivering instant alerts before wear escalates.",
    ctaLabel: "Open Live Inspection",
    to: "/inspection" as const,
  },
  {
    icon: Box,
    title: "3D Digital Twin & Joint Tracking",
    subtitle: "3D BELT & SPLICE JOINT MAPPING",
    description:
      "Interactive 3D conveyor visualization mapping real-time wear, stress hotspots, and vulcanized splice integrity across every segment to pinpoint exact fault coordinates.",
    ctaLabel: "Inspect 3D Digital Twin",
    to: "/inspection" as const,
  },
  {
    icon: Activity,
    title: "Live Sensor Telemetry",
    subtitle: "VIBRATION, THERMAL & TENSION",
    description:
      "Streams synchronized vibration, thermal signatures, belt tension, and Arduino edge readings into time-series charts—helping operators spot abnormal drift during operation.",
    ctaLabel: "View Sensor Telemetry",
    to: "/inspection" as const,
  },
  {
    icon: BellRing,
    title: "Predictive Alerts & Work Orders",
    subtitle: "24H RUPTURE ALERTS & DISPATCH",
    description:
      "Forecasts splice rupture risks up to 24 hours ahead of downtime. When thresholds are breached, it raises prioritized alerts and emails work orders to on-site teams.",
    ctaLabel: "View Alert & Health Hub",
    to: "/inspection" as const,
  },
  {
    icon: FlaskConical,
    title: "Interactive Simulation Lab",
    subtitle: "FAULT & WEAR PHYSICS SANDBOX",
    description:
      "Safely test load spikes, belt wear, thermal runaway, and splice fault scenarios inside a real-time physics sandbox—validating thresholds without risking live equipment.",
    ctaLabel: "Launch Simulation Lab",
    to: "/simulation" as const,
  },
  {
    icon: BrainCircuit,
    title: "Executive Diagnostic Reports",
    subtitle: "AI ROOT-CAUSE & SHIFT REPORTS",
    description:
      "Synthesizes sensor anomalies, vision detections, and joint degradation into plain-language root-cause reports with prioritized maintenance actions and life estimates.",
    ctaLabel: "Explore AI Insights",
    to: "/ai-insights" as const,
  },
];

function Index() {
  const [featureBatch, setFeatureBatch] = useState<0 | 1>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFeatureBatch((prev) => (prev === 0 ? 1 : 0));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="mx-auto w-full max-w-[1800px] space-y-20 px-4 py-4 pb-16 sm:px-6 sm:py-6">
      <h1 className="sr-only">ConveyorGuard AI — conveyor belt health monitoring dashboard</h1>

      {/* Hero section */}
      <Hero />

      {/* Key Features Section */}
      <section
        id="features-section"
        aria-labelledby="features-heading"
        className="scroll-mt-24 space-y-10"
      >
        <div className="flex flex-col items-center text-center">
          <h2
            id="features-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Key <span className="text-info">Features</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Core capabilities of the ConveyorGuard AI platform
          </p>
        </div>

        <div className="grid">
          {[0, 1].map((batchIndex) => {
            const batchFeatures = batchIndex === 0 ? FEATURES.slice(0, 3) : FEATURES.slice(3, 6);
            const isActive = featureBatch === batchIndex;
            return (
              <div
                key={batchIndex}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 grid gap-6 md:grid-cols-3 transition-all duration-700 ease-in-out ${
                  isActive
                    ? "opacity-100 translate-y-0 pointer-events-auto z-10"
                    : "opacity-0 translate-y-1 pointer-events-none z-0"
                }`}
              >
                {batchFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <Link
                      key={feature.title}
                      to={feature.to}
                      tabIndex={isActive ? 0 : -1}
                      className="group flex flex-col rounded-2xl border border-border/80 bg-panel/90 p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-orange-500/75 hover:shadow-[0_0_28px_-8px_rgba(249,115,22,0.3)] sm:p-8"
                    >
                      <div>
                        <div className="flex items-start gap-4">
                          <Icon className="mt-0.5 size-7 shrink-0 text-white" strokeWidth={1.75} aria-hidden />
                          <div className="min-w-0">
                            <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-info">
                              {feature.title}
                            </h3>
                            <p className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                              {feature.subtitle}
                            </p>
                          </div>
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {feature.description}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-border/70 pt-4">
                        <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-info">
                          <span>{feature.ctaLabel}</span>
                          <ArrowUpRight
                            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about-section"
        aria-labelledby="about-heading"
        className="relative overflow-hidden py-8 sm:py-12"
      >
        {/* Ambient background glows matching Hero */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-16 size-[36rem] rounded-full bg-info/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-16 size-[36rem] rounded-full bg-warning/5 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[40rem] rounded-full bg-normal/5 blur-3xl"
        />

        <div className="relative z-10">
          <div className="mb-10 flex flex-col items-center text-center">
            <h2
              id="about-heading"
              className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              About <span className="text-info">Us</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Intelligent conveyor monitoring built for industrial reliability
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Industrial conveyor belts are mission-critical assets across mining, logistics, and
                bulk-handling operations—where a single undetected vulcanized splice failure or
                edge tear can halt an entire plant, damage downstream machinery, and create serious
                safety risks.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                ConveyorGuard AI replaces manual walk-around checks with continuous automation,
                unifying high-frame-rate computer vision, Arduino-connected sensor telemetry, and
                interactive 3D digital-twin tracking into one cohesive control-room platform for
                plant operators.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Whether monitoring live hardware, stress-testing faults in our simulation lab, or
                reviewing AI diagnostic reports, engineering teams gain clear visibility into belt
                wear, thermal drift, and splice life—catching degradation early to dispatch work
                orders before downtime.
              </p>

              <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap">
                <Link
                  to="/inspection"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Go to Inspection
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
                <Link
                  to="/simulation"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-secondary/50 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-secondary"
                >
                  Try Simulation
                </Link>
                <Link
                  to="/ai-insights"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-secondary/50 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-secondary"
                >
                  AI Insights
                </Link>
              </div>
            </div>

            {/* Designed ConveyorGuard AI visual */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-border/80 bg-panel/60 shadow-lg">
                <img
                  src="/Website.png"
                  alt="ConveyorGuard AI platform visual"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
