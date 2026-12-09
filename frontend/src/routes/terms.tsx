import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText, ShieldCheck } from "lucide-react";

const title = "Terms of Service — ConveyorGuard AI";
const description =
  "Terms of Service governing the use of ConveyorGuard AI, real-time conveyor belt monitoring, AI diagnostics, and operator accounts.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TermsOfService,
});

function TermsOfService() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12 text-foreground/90">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary/50 px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Back to Dashboard
        </Link>

        <Link
          to="/privacy"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-info hover:underline"
        >
          <ShieldCheck className="size-3.5" aria-hidden />
          View Privacy Policy
        </Link>
      </div>

      <article className="rounded-xl border border-border bg-panel p-6 shadow-lg sm:p-10">
        <header className="border-b border-border/80 pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-info/30 bg-info-soft px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-info">
            <FileText className="size-3.5" aria-hidden />
            Terms &amp; Conditions
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Effective Date: December 9, 2026 &middot; Application:{" "}
            <a
              href="https://conveyorguardai.vercel.app"
              className="text-info hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              conveyorguardai.vercel.app
            </a>
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-foreground/90 sm:text-base">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">1. Acceptance of Terms</h2>
            <p>
              By accessing or using <strong>ConveyorGuard AI</strong> at{" "}
              <a
                href="https://conveyorguardai.vercel.app"
                className="text-info underline hover:text-info/80"
                target="_blank"
                rel="noreferrer"
              >
                https://conveyorguardai.vercel.app
              </a>
              , you agree to be bound by these Terms of Service and our{" "}
              <Link to="/privacy" className="text-info underline hover:text-info/80">
                Privacy Policy
              </Link>
              . If you do not agree to these terms, please do not use the service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">2. Description of Service</h2>
            <p>
              ConveyorGuard AI provides real-time conveyor belt health monitoring, predictive
              maintenance analytics, simulation tools, AI vision defect detection, and work order
              notification workflows. The platform integrates with compatible sensor hardware and
              camera feeds to surface operational insights.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              3. User Accounts &amp; Authentication
            </h2>
            <p>
              Certain features—such as operator dashboards, diagnostic reports, and work order
              dispatch—require authentication via Google OAuth and email verification (OTP). You
              agree to provide accurate account information and are responsible for maintaining the
              security of your Google account and active browser sessions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">4. Acceptable Use</h2>
            <p>You agree not to misuse ConveyorGuard AI. Specifically, you will not:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Use the service for any unlawful, fraudulent, or unauthorized purpose.
              </li>
              <li>
                Attempt to probe, scan, disrupt, or bypass authentication, APIs, or security
                controls.
              </li>
              <li>
                Interfere with the normal operation or availability of the platform for other users.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              5. Intellectual Property
            </h2>
            <p>
              All software, interface designs, AI diagnostic workflows, and documentation
              associated with ConveyorGuard AI are owned by the project maintainers and licensed
              contributors. These Terms do not grant you ownership of any intellectual property
              rights in the service.
            </p>
          </section>

          <section className="space-y-3 rounded-lg border border-warning/30 bg-warning-soft/25 p-4 sm:p-5">
            <h2 className="text-lg font-bold text-warning sm:text-xl">
              6. Industrial Safety &amp; Disclaimer of Warranties
            </h2>
            <p>
              ConveyorGuard AI is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
              basis without warranties of any kind, whether express or implied. While we strive for
              high accuracy in our AI vision and predictive maintenance models, diagnostic reports
              and alerts are intended strictly as decision-support tools.
            </p>
            <p className="text-sm text-muted-foreground">
              Always verify critical safety alerts, belt shutdowns, and mechanical inspections with
              qualified on-site engineering and safety personnel before taking operational action.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              7. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, ConveyorGuard AI and its
              maintainers shall not be liable for any indirect, incidental, special, consequential, or
              punitive damages, or any loss of profits, data, or equipment downtime resulting from
              your use of or inability to use the service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              8. Suspension &amp; Termination
            </h2>
            <p>
              We reserve the right to suspend or terminate access to the service at any time,
              without prior notice, if we reasonably believe you have violated these Terms or if
              necessary to protect the security and integrity of the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              9. Changes to Terms &amp; Contact
            </h2>
            <p>
              We may revise these Terms of Service at any time by updating this page. Your continued
              use of ConveyorGuard AI after any changes constitutes your acceptance of the revised
              terms.
            </p>
            <p>
              For questions regarding these Terms, please contact the maintainers via our{" "}
              <a
                href="https://github.com/Caleb-the-exotic/ConveyorGuardAI/issues"
                className="text-info underline hover:text-info/80"
                target="_blank"
                rel="noreferrer"
              >
                GitHub repository
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
