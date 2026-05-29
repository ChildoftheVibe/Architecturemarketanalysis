import { useState } from "react";

const phases = [
  {
    id: 1, name: "Foundation", weeks: "1–4", color: "#0D9488",
    items: [
      { task: "Auth System (Supabase Auth + JWT + MFA)", hours: 60, notes: "Login, roles, sessions, multi-factor" },
      { task: "Multi-Tenant Database Schema", hours: 80, notes: "PostgreSQL + RLS isolation by org_id" },
      { task: "RBAC System (5 roles, API + DB enforcement)", hours: 70, notes: "Owner, Manager, Accounting, Tech, Read-Only" },
      { task: "UI Shell — Admin Portal (Next.js 14)", hours: 90, notes: "Layout, nav, dashboard skeleton, design system" },
      { task: "DevOps — Railway + Vercel + CI/CD", hours: 30, notes: "Deployment pipelines, env vars, SSL" },
      { task: "UI/UX Design — Wireframes + Design System", hours: 60, notes: "Figma designs, component library, tokens" },
    ],
  },
  {
    id: 2, name: "Core Operations", weeks: "5–8", color: "#2563EB",
    items: [
      { task: "Smart Work Order Builder (10-step flow)", hours: 100, notes: "Guided wizard, templates, recurring scheduling" },
      { task: "Asset Management System", hours: 80, notes: "Full lifecycle: identity, location, financial, warranty, maintenance" },
      { task: "Client & Project Management", hours: 50, notes: "CRUD, relationships, linking to QB Customer:Job" },
      { task: "Master Parts Catalog + Vendor SKU Mapping", hours: 70, notes: "Cross-vendor price comparison, multi-SKU table" },
      { task: "Photo Management + Supabase Storage", hours: 40, notes: "CDN, signed URLs, compression, galleries" },
      { task: "UI/UX — Core Module Screens", hours: 50, notes: "Work orders, assets, parts — responsive design" },
    ],
  },
  {
    id: 3, name: "QuickBooks Sync", weeks: "9–12", color: "#9333EA",
    items: [
      { task: "QBO OAuth 2.0 Integration", hours: 60, notes: "Token management, refresh, webhook listeners" },
      { task: "QBD Conductor SDK Integration", hours: 70, notes: "XML/SOAP abstraction, Web Connector polling" },
      { task: "Sync Adapter Factory (QBO/QBD switch)", hours: 40, notes: "Single qb_version field switches adapters" },
      { task: "BullMQ + Redis Job Queue", hours: 50, notes: "Retry logic, exponential backoff, dead letter queue" },
      { task: "Bidirectional Entity Sync (12 entity types)", hours: 120, notes: "Projects, WOs, POs, Invoices, Vendors, Inventory, etc." },
      { task: "Sync Dashboard + Audit Log (qb_sync_log)", hours: 50, notes: "Real-time sync status, error visibility, one-click retry" },
      { task: "Error Handling — 5 failure modes", hours: 40, notes: "OAuth expiry, rate limit, duplicates, timeout, schema" },
      { task: "Integration Testing w/ QB Sandbox", hours: 40, notes: "End-to-end with cloned TropiTech data" },
    ],
  },
  {
    id: 4, name: "Mobile + iOS App", weeks: "13–16", color: "#DC2626",
    items: [
      { task: "React Native + Expo Scaffolding", hours: 40, notes: "App skeleton, Expo config, EAS Build setup" },
      { task: "WatermelonDB Offline Sync Engine", hours: 100, notes: "Local SQLite, temp IDs, ordered sync queue" },
      { task: "MMKV Key-Value Store Integration", hours: 20, notes: "Fast app state: user profile, current WO, clock state" },
      { task: "Offline Work Order CRUD", hours: 60, notes: "Create/edit WOs offline, sync when connected" },
      { task: "GPS Clock-In / Clock-Out + Geofencing", hours: 70, notes: "CoreLocation, server-side coord verification" },
      { task: "Push Notifications (FCM + APNs via Expo)", hours: 30, notes: "WO assignments, alerts, dispatch" },
      { task: "PWA Service Worker (Next.js)", hours: 40, notes: "Android/web installable app, offline caching" },
      { task: "90-Day Cache System", hours: 30, notes: "Pre-load WOs, assets, parts for field use" },
      { task: "Conflict Resolution UI", hours: 30, notes: "Server-wins for structured; merge dialog for text" },
      { task: "App Store Submission + TestFlight", hours: 20, notes: "Apple review, beta testing with field techs" },
      { task: "Connectivity Simulation Testing", hours: 20, notes: "2G, 3G, airplane mode, intermittent signal" },
    ],
  },
  {
    id: 5, name: "Procurement + Finance", weeks: "17–20", color: "#EA580C",
    items: [
      { task: "Purchase Order Workflow + Approval Tiers", hours: 70, notes: "4-tier approval, API-enforced limits" },
      { task: "Auto-Reorder Rules Engine", hours: 50, notes: "Min qty triggers, scheduled orders, runtime-based" },
      { task: "Intelligent Inventory Demand Dashboard", hours: 60, notes: "Net demand calc, best vendor, batch PO generation" },
      { task: "Receipt Upload + Google Cloud Vision OCR", hours: 50, notes: "Photo → OCR → pre-filled expense report" },
      { task: "Expense Reporting → QB Bill/Expense Sync", hours: 40, notes: "Approved receipts auto-post to QuickBooks" },
      { task: "Workforce Timesheets + Payroll Export", hours: 40, notes: "Weekly timesheets, overtime alerts, CSV export" },
      { task: "Twilio SMS + SendGrid Email Integration", hours: 30, notes: "Critical alerts, PO approvals, WO summaries" },
    ],
  },
  {
    id: 6, name: "Polish + Go-Live", weeks: "21–24", color: "#059669",
    items: [
      { task: "Typesense Universal Search", hours: 50, notes: "Full-text fuzzy search across all record types" },
      { task: "Reporting & Analytics Dashboard", hours: 60, notes: "KPIs, charts, maintenance cost tracking, MTBF/MTTR" },
      { task: "Performance Tuning + USVI Hardening", hours: 40, notes: "Latency optimization, CDN edge caching, load testing" },
      { task: "Security Audit & Hardening", hours: 40, notes: "AES-256 tokens, TLS 1.3, signed URLs, penetration testing" },
      { task: "Sentry Error Monitoring + UptimeRobot", hours: 15, notes: "Frontend + backend error tracking, uptime alerts" },
      { task: "QA — Full Regression + UAT", hours: 80, notes: "Every feature, every role, every offline scenario" },
      { task: "Documentation + Training Materials", hours: 30, notes: "User guides, admin docs, video walkthroughs" },
      { task: "Go-Live Deployment + Data Migration", hours: 30, notes: "Production cutover, data import, monitoring" },
    ],
  },
];

const RATES = { us: 135, latam: 60, asia: 40 };

const fmt = (n) => "$" + Math.round(n).toLocaleString();

export default function GridWorkCostAnalysis() {
  const [expandedPhase, setExpandedPhase] = useState(null);
  const [region, setRegion] = useState("us");

  const rate = RATES[region];
  const regionLabel = region === "us" ? "U.S. Agency" : region === "latam" ? "Latin America" : "South Asia";
  const totalHours = phases.reduce((sum, p) => sum + p.items.reduce((s, i) => s + i.hours, 0), 0);
  const totalLow = totalHours * rate * 0.9;
  const totalHigh = totalHours * rate * 1.2;

  const breakeven = region === "us" ? "~10–14" : region === "latam" ? "~5–7" : "~3–5";

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif", background: "#0A0E17", color: "#E2E8F0", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#0F172A,#1E293B,#0F172A)", borderBottom: "1px solid rgba(99,102,241,0.2)", padding: "36px 24px 28px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22D3EE", boxShadow: "0 0 10px #22D3EE" }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: "#22D3EE", textTransform: "uppercase" }}>Market Rate Analysis</span>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, margin: "6px 0 4px", background: "linear-gradient(90deg,#F8FAFC,#94A3B8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            GridWork CMMS — Build Cost Estimate
          </h1>
          <p style={{ fontSize: 13, color: "#64748B", margin: 0 }}>TropiTech Solutions · Architecture v2.0 · 24-Week Build</p>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>

        {/* Region Toggle */}
        <div style={{ margin: "24px 0 20px", background: "#111827", border: "1px solid #1E293B", borderRadius: 12, padding: "18px 20px" }}>
          <p style={{ fontSize: 12, color: "#94A3B8", margin: "0 0 12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Select Dev Team Location — All Prices Update Below
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[
              { key: "us",    label: "🇺🇸 U.S. Agency",    desc: `$${RATES.us}/hr avg` },
              { key: "latam", label: "🌎 Latin America",   desc: `$${RATES.latam}/hr avg` },
              { key: "asia",  label: "🌏 South Asia",      desc: `$${RATES.asia}/hr avg` },
            ].map(r => (
              <button key={r.key} onClick={() => setRegion(r.key)} style={{
                flex: 1, minWidth: 110, padding: "11px 14px", borderRadius: 8,
                border: region === r.key ? "2px solid #6366F1" : "1px solid #1E293B",
                background: region === r.key ? "rgba(99,102,241,0.12)" : "#0D1117",
                color: region === r.key ? "#A5B4FC" : "#64748B",
                cursor: "pointer", textAlign: "left", transition: "all 0.15s",
              }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{r.label}</div>
                <div style={{ fontSize: 11, marginTop: 2, opacity: 0.8 }}>{r.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Total cost hero */}
        <div style={{
          background: "linear-gradient(135deg,rgba(99,102,241,0.09),rgba(34,211,238,0.05))",
          border: "1px solid rgba(99,102,241,0.22)", borderRadius: 16,
          padding: "28px 24px", textAlign: "center", marginBottom: 20,
        }}>
          <p style={{ fontSize: 11, color: "#94A3B8", margin: "0 0 4px", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>
            Estimated Total Build Cost — {regionLabel}
          </p>
          <div style={{ fontSize: 42, fontWeight: 800, margin: "8px 0", background: "linear-gradient(90deg,#818CF8,#22D3EE)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {fmt(totalLow)} – {fmt(totalHigh)}
          </div>
          <p style={{ fontSize: 13, color: "#64748B", margin: 0 }}>
            {totalHours.toLocaleString()} dev hours · ${rate}/hr avg blended rate · 24 weeks
          </p>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 28 }}>
          {[
            { label: "Total Hours", value: totalHours.toLocaleString(), sub: "across all phases" },
            { label: "Team Size",   value: "5–6",                       sub: "people needed" },
            { label: "Monthly Hosting", value: "$164–200",              sub: "after launch forever" },
          ].map((s, i) => (
            <div key={i} style={{ background: "#111827", border: "1px solid #1E293B", borderRadius: 10, padding: "14px 12px", textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#F1F5F9" }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#94A3B8", marginTop: 2, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
              <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Phase Breakdown */}
        <h2 style={{ fontSize: 17, fontWeight: 700, color: "#F1F5F9", margin: "0 0 12px" }}>Phase-by-Phase Breakdown</h2>

        {phases.map(phase => {
          const phaseHours = phase.items.reduce((s, i) => s + i.hours, 0);
          const phaseLow  = phaseHours * rate * 0.9;
          const phaseHigh = phaseHours * rate * 1.2;
          const isOpen = expandedPhase === phase.id;

          return (
            <div key={phase.id} style={{
              background: "#111827",
              border: `1px solid ${isOpen ? phase.color + "66" : "#1E293B"}`,
              borderRadius: 12, marginBottom: 8, overflow: "hidden", transition: "border-color 0.2s",
            }}>
              <button onClick={() => setExpandedPhase(isOpen ? null : phase.id)} style={{
                width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "15px 18px", background: "none", border: "none", color: "#E2E8F0",
                cursor: "pointer", gap: 12,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: phase.color, boxShadow: `0 0 7px ${phase.color}99`, flexShrink: 0 }} />
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>Phase {phase.id}: {phase.name}</div>
                    <div style={{ fontSize: 12, color: "#64748B", marginTop: 1 }}>Weeks {phase.weeks} · {phaseHours}h · {phase.items.length} deliverables</div>
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: phase.color }}>
                    {fmt(phaseLow)} – {fmt(phaseHigh)}
                  </div>
                  <div style={{ fontSize: 16, color: "#475569", display: "block", transition: "transform 0.2s", transform: isOpen ? "rotate(180deg)" : "none" }}>▾</div>
                </div>
              </button>

              {isOpen && (
                <div style={{ padding: "0 18px 14px" }}>
                  <div style={{ borderTop: "1px solid #1E293B", paddingTop: 10 }}>
                    {phase.items.map((item, i) => (
                      <div key={i} style={{
                        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                        padding: "9px 0", borderBottom: i < phase.items.length - 1 ? "1px solid rgba(30,41,59,0.5)" : "none", gap: 12,
                      }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 500, color: "#CBD5E1" }}>{item.task}</div>
                          <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>{item.notes}</div>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "#94A3B8" }}>{item.hours}h</div>
                          <div style={{ fontSize: 11, color: "#475569" }}>{fmt(item.hours * rate)}</div>
                        </div>
                      </div>
                    ))}
                    {/* Phase subtotal row */}
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 10, borderTop: `1px solid ${phase.color}33` }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#94A3B8" }}>Phase Subtotal</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: phase.color }}>{fmt(phaseLow)} – {fmt(phaseHigh)}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* SaaS Comparison */}
        <h2 style={{ fontSize: 17, fontWeight: 700, color: "#F1F5F9", margin: "32px 0 10px" }}>Why Build Custom? SaaS Comparison (20 users)</h2>
        <div style={{ background: "#111827", border: "1px solid #1E293B", borderRadius: 12, overflow: "hidden", marginBottom: 28 }}>
          {[
            { vendor: "UpKeep (SaaS)", monthly: "$1,500", annual: "$18,000", notes: "No QB sync, limited customization", highlight: false },
            { vendor: "Fiix Enterprise", monthly: "$1,700", annual: "$20,400", notes: "No offline, no custom features", highlight: false },
            { vendor: "eMaint Professional", monthly: "$1,700", annual: "$20,400", notes: "Per-seat, no USVI optimization", highlight: false },
            { vendor: "GridWork (custom build)", monthly: "$164–200", annual: "$1,968–2,400", notes: "Unlimited users · you own the code", highlight: true },
          ].map((c, i, arr) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "13px 18px", borderBottom: i < arr.length - 1 ? "1px solid #1E293B" : "none",
              background: c.highlight ? "rgba(34,211,238,0.05)" : "transparent",
              flexWrap: "wrap", gap: 8,
            }}>
              <div style={{ flex: 1, minWidth: 130 }}>
                <div style={{ fontSize: 14, fontWeight: c.highlight ? 700 : 500, color: c.highlight ? "#22D3EE" : "#CBD5E1" }}>{c.vendor}</div>
                <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>{c.notes}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: c.highlight ? "#22D3EE" : "#F87171" }}>{c.monthly}/mo</div>
                <div style={{ fontSize: 11, color: "#64748B" }}>{c.annual}/yr</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Line */}
        <div style={{ background: "linear-gradient(135deg,rgba(16,185,129,0.08),rgba(34,211,238,0.05))", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 16, padding: "22px 22px", marginBottom: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#10B981", margin: "0 0 10px" }}>💡 The Bottom Line</h3>
          <div style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.75 }}>
            <p style={{ margin: "0 0 8px" }}>
              <strong style={{ color: "#CBD5E1" }}>With a {regionLabel} team:</strong> You're looking at roughly <strong style={{ color: "#F1F5F9" }}>{fmt(totalLow)} – {fmt(totalHigh)}</strong> to build GridWork over 24 weeks at ${rate}/hr avg.
            </p>
            <p style={{ margin: "0 0 8px" }}>
              <strong style={{ color: "#CBD5E1" }}>Break-even vs SaaS:</strong> At UpKeep's $18K/year for 20 users, GridWork pays for itself in <strong style={{ color: "#F1F5F9" }}>{breakeven} years</strong> — and then it's only $164–200/mo forever.
            </p>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "#CBD5E1" }}>Ownership advantage:</strong> You own the code, you own the data, unlimited users, and features no off-the-shelf CMMS offers at any price.
            </p>
          </div>
        </div>

        {/* Risk Factors */}
        <div style={{ background: "#111827", border: "1px solid #1E293B", borderRadius: 12, padding: "18px 22px", marginBottom: 36 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#FBBF24", margin: "0 0 10px" }}>⚠️ Budget Can Increase If...</h3>
          {[
            "Scope creep — adding features mid-build (the #1 budget killer)",
            "QuickBooks Desktop hits unexpected XML/SOAP edge cases (common with QBD)",
            "Apple App Store rejects the initial submission — can add 1–3 weeks",
            "WatermelonDB offline sync conflicts are trickier than expected in field testing",
            "Custom reporting beyond the planned KPI dashboard is requested",
          ].map((risk, i) => (
            <div key={i} style={{ display: "flex", gap: 8, fontSize: 13, color: "#94A3B8", lineHeight: 1.6, marginBottom: 2 }}>
              <span style={{ color: "#FBBF24", flexShrink: 0 }}>•</span>
              <span>{risk}</span>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", paddingBottom: 36, color: "#334155", fontSize: 11 }}>
          GridWork Cost Analysis · 2026 Market Rates · Nano Tech Productions for TropiTech Solutions
        </div>
      </div>
    </div>
  );
}
