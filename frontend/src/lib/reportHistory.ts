export interface WebCitation {
  title?: string;
  url?: string;
  snippet?: string;
}

export interface AIReportData {
  report?: string;
  report_markdown?: string;
  ocr?: string;
  ocr_text?: string;
  citations?: WebCitation[];
  web_citations?: WebCitation[];
  metadata?: Record<string, unknown>;
  timestamp?: string;
  telemetry?: Record<string, unknown>;
  anomalies?: unknown[];
}

export interface SavedUserReport {
  id: string;
  userEmail: string;
  userName: string;
  createdAt: string;
  status: string;
  health: number | null;
  risk: number | null;
  report: AIReportData;
}

function getStorageKey(email: string): string {
  return `conveyorguard_user_reports_${email.trim().toLowerCase()}`;
}

export function getUserReports(email?: string | null): SavedUserReport[] {
  if (!email || typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(getStorageKey(email));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUserReport(
  user: { email: string; name: string },
  report: AIReportData
): SavedUserReport[] {
  if (!user?.email || typeof window === "undefined") return [];
  const existing = getUserReports(user.email);
  const telemetry = (report.telemetry ?? {}) as Record<string, unknown>;
  const entry: SavedUserReport = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    userEmail: user.email,
    userName: user.name,
    createdAt: report.timestamp || new Date().toLocaleString(),
    status: typeof telemetry.status === "string" ? telemetry.status : "DIAGNOSTIC AUDIT",
    health: typeof telemetry.health === "number" ? telemetry.health : null,
    risk: typeof telemetry.risk === "number" ? telemetry.risk : null,
    report,
  };
  const updated = [entry, ...existing].slice(0, 20);
  try {
    localStorage.setItem(getStorageKey(user.email), JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function markdownToSimpleHtml(md: string): string {
  return md
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "<div style='height:8px'></div>";
      if (trimmed.startsWith("### ")) {
        return `<h3 style="margin:14px 0 6px;font-size:14px;font-weight:700;color:#111827;">${escapeHtml(trimmed.slice(4))}</h3>`;
      }
      if (trimmed.startsWith("## ")) {
        return `<h2 style="margin:18px 0 8px;font-size:16px;font-weight:800;color:#111827;border-bottom:1px solid #e5e7eb;padding-bottom:4px;">${escapeHtml(trimmed.slice(3))}</h2>`;
      }
      if (trimmed.startsWith("# ")) {
        return `<h1 style="margin:18px 0 8px;font-size:18px;font-weight:800;color:#111827;">${escapeHtml(trimmed.slice(2))}</h1>`;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return `<p style="margin:4px 0 4px 16px;color:#1f2937;">&bull; ${escapeHtml(trimmed.slice(2)).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</p>`;
      }
      return `<p style="margin:6px 0;color:#1f2937;">${escapeHtml(trimmed).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</p>`;
    })
    .join("\n");
}

export function printSavedReport(saved: SavedUserReport): void {
  if (typeof window === "undefined") return;

  const logoUrl = `${window.location.origin}/logo.png`;
  const rawMarkdown = saved.report.report_markdown || saved.report.report || "No report text available.";
  const bodyHtml = markdownToSimpleHtml(rawMarkdown);
  const telemetry = (saved.report.telemetry ?? {}) as Record<string, unknown>;

  const telemetryRows = [
    ["Status", saved.status],
    ["Belt Health", saved.health != null ? `${saved.health}%` : "N/A"],
    ["Failure Risk", saved.risk != null ? `${saved.risk}%` : "N/A"],
    ["Temperature", telemetry.temperature != null ? `${telemetry.temperature} °C` : "N/A"],
    ["Vibration", telemetry.vibration != null ? `${telemetry.vibration} mm/s` : "N/A"],
    ["Tension", telemetry.tension != null ? `${telemetry.tension} kN` : "N/A"],
  ]
    .map(
      ([label, val]) =>
        `<div style="border:1px solid #e5e7eb;border-radius:6px;padding:8px 10px;">
          <div style="font-size:10px;text-transform:uppercase;color:#4b5563;font-weight:700;">${escapeHtml(String(label))}</div>
          <div style="font-size:13px;font-weight:700;color:#111827;margin-top:2px;">${escapeHtml(String(val))}</div>
        </div>`
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>ConveyorGuard AI — Diagnostic Report</title>
    <style>
      @page { margin: 16mm; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        background: #ffffff;
        color: #111827;
        line-height: 1.5;
        margin: 0;
        padding: 0;
      }
      * { color: #111827; }
    </style>
  </head>
  <body>
    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #e5e7eb;padding-bottom:14px;margin-bottom:18px;">
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="${logoUrl}" alt="ConveyorGuard AI Logo" style="width:42px;height:42px;object-fit:contain;border-radius:6px;" />
        <div>
          <div style="font-size:18px;font-weight:800;letter-spacing:0.04em;color:#111827;">CONVEYORGUARD AI</div>
          <div style="font-size:12px;color:#4b5563;">Executive Diagnostic &amp; Compliance Report</div>
        </div>
      </div>
      <div style="text-align:right;font-size:11px;color:#374151;">
        <div><strong>Operator:</strong> ${escapeHtml(saved.userName)} (${escapeHtml(saved.userEmail)})</div>
        <div><strong>Generated:</strong> ${escapeHtml(saved.createdAt)}</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:20px;">
      ${telemetryRows}
    </div>

    <div style="font-size:13px;color:#111827;">
      ${bodyHtml}
    </div>
  </body>
</html>`;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }

  doc.open();
  doc.write(html);
  doc.close();

  const triggerPrint = () => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 1000);
  };

  const img = doc.querySelector("img");
  if (img && !img.complete) {
    img.onload = triggerPrint;
    img.onerror = triggerPrint;
  } else {
    setTimeout(triggerPrint, 150);
  }
}
