import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText, Lock, ShieldCheck } from "lucide-react";

const title = "Privacy Policy — ConveyorGuard AI";
const description =
  "Privacy Policy for ConveyorGuard AI, detailing how Google OAuth user data, operator profiles, and conveyor telemetry are collected, used, and protected.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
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
          to="/terms"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-info hover:underline"
        >
          <FileText className="size-3.5" aria-hidden />
          View Terms of Service
        </Link>
      </div>

      <article className="rounded-xl border border-border bg-panel p-6 shadow-lg sm:p-10">
        <header className="border-b border-border/80 pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-info/30 bg-info-soft px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-info">
            <ShieldCheck className="size-3.5" aria-hidden />
            Legal &amp; Data Protection
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Privacy Policy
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
            <h2 className="text-lg font-bold text-info sm:text-xl">1. Introduction</h2>
            <p>
              Welcome to <strong>ConveyorGuard AI</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
              &ldquo;us&rdquo;). We respect your privacy and are committed to protecting your
              personal information. This Privacy Policy explains how we collect, use, store, and
              safeguard your data when you access or use our web application at{" "}
              <a
                href="https://conveyorguardai.vercel.app"
                className="text-info underline hover:text-info/80"
                target="_blank"
                rel="noreferrer"
              >
                https://conveyorguardai.vercel.app
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              2. Information We Collect
            </h2>
            <p>
              When you sign in and use ConveyorGuard AI, we collect only the minimum information
              necessary to authenticate operators and deliver monitoring features:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Google Account &amp; Identity Data:</strong> When you sign in using Google
                OAuth (scopes: <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">openid</code>,{" "}
                <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">email</code>, and{" "}
                <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">profile</code>), we
                receive your name, email address, Google account identifier, and profile picture URL.
              </li>
              <li>
                <strong>Verification &amp; Contact Data:</strong> Your email address is used to send
                one-time verification codes (OTP) during login and to deliver requested maintenance
                notifications.
              </li>
              <li>
                <strong>Operational &amp; Telemetry Data:</strong> Conveyor sensor readings, AI
                vision inspection diagnostics, alert logs, and maintenance work orders generated
                within the dashboard.
              </li>
              <li>
                <strong>Technical &amp; Session Data:</strong> Basic browser session state stored
                locally in your browser (<code className="rounded bg-secondary px-1.5 py-0.5 text-xs">localStorage</code>)
                to keep you signed in, along with standard server request logs (such as IP address
                and timestamps) for security and reliability.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              3. How We Use Your Information
            </h2>
            <p>We use the collected information strictly for the following purposes:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                To authenticate your identity securely via Google Sign-In and email OTP
                two-factor verification.
              </li>
              <li>
                To display your operator profile inside the ConveyorGuard AI control room
                dashboard.
              </li>
              <li>
                To send critical conveyor alerts, executive diagnostic reports, and maintenance work
                orders to your designated email address when triggered or requested.
              </li>
              <li>
                To maintain system security, prevent unauthorized access, and troubleshoot errors.
              </li>
            </ul>
          </section>

          <section className="space-y-3 rounded-lg border border-info/30 bg-info-soft/30 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-info">
              <Lock className="size-4 shrink-0" aria-hidden />
              <h2 className="text-lg font-bold sm:text-xl">
                4. Google API Services User Data Policy (Limited Use)
              </h2>
            </div>
            <p>
              ConveyorGuard AI&apos;s use and transfer to any other app of information received from
              Google APIs will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className="font-semibold text-info underline hover:text-info/80"
                target="_blank"
                rel="noreferrer"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <p className="text-sm text-muted-foreground">
              Specifically, we do not use Google user data for advertising, we do not sell Google
              user data to third parties, and we only access your basic profile and email to
              authenticate your operator session and deliver requested system notifications.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              5. Data Sharing &amp; Third-Party Services
            </h2>
            <p>
              We do <strong>not</strong> sell, rent, or trade your personal data. We only share
              information with trusted infrastructure providers strictly as required to operate the
              application:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Google Identity Services:</strong> For OAuth 2.0 user authentication.
              </li>
              <li>
                <strong>Cloud Hosting Providers (Vercel &amp; Render):</strong> To host the
                frontend web application, backend API, and email delivery services.
              </li>
              <li>
                <strong>Legal Compliance:</strong> If required by law, regulation, or valid legal
                process.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              6. Data Storage, Security &amp; Retention
            </h2>
            <p>
              We implement industry-standard technical safeguards, including HTTPS/TLS encryption
              in transit and two-step email verification, to protect your data from unauthorized
              access, alteration, or disclosure.
            </p>
            <p>
              Your active session profile is stored in your browser&apos;s local storage and is
              immediately cleared when you click &ldquo;Sign Out Operator.&rdquo; Verification OTP
              codes are short-lived and expire automatically after verification or timeout.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              7. Your Rights &amp; Data Deletion
            </h2>
            <p>You have full control over your personal data:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Revoke Google Access:</strong> You can revoke ConveyorGuard AI&apos;s access
                to your Google account at any time via your{" "}
                <a
                  href="https://myaccount.google.com/permissions"
                  className="text-info underline hover:text-info/80"
                  target="_blank"
                  rel="noreferrer"
                >
                  Google Account Permissions
                </a>{" "}
                page.
              </li>
              <li>
                <strong>Request Access or Deletion:</strong> You may request access to, correction
                of, or deletion of any personal data associated with your account by contacting us
                using the details below.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">
              8. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our
              practices or legal requirements. Any updates will be posted on this page with an
              updated effective date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-info sm:text-xl">9. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, our data practices, or wish to
              request data deletion, please reach out to the ConveyorGuard AI maintainers via our{" "}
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
