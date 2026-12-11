"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import { Streamdown } from "streamdown";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  FileText,
  Lock,
  Mail,
  Printer,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { auth } from "@/lib/firebase";
import {
  fetchDocsOverview,
  fetchDocsTelemetry,
  type DocsAccessInfo,
  type DocsBlockedErrorPayload,
  type DocsOverviewResponse,
} from "@/lib/api";

type ActiveView = "all" | "pitch" | "technical" | "telemetry" | "team";

const TECH_STACK = [
  {
    layer: "Frontend",
    technology: "Next.js 16.3.2 (Turbopack) + React 19.2.8",
    purpose: "App Router UI, static pre-rendering, /chat, /admin, /docs",
  },
  {
    layer: "Styling & Markdown",
    technology: "Tailwind CSS v4 + Lucide Icons + Streamdown 2.6.0",
    purpose: "Responsive UI, Markdown/table rendering, print/PDF styles",
  },
  {
    layer: "Client Auth & QR",
    technology: "Firebase JS SDK 12.18.0 + html5-qrcode 2.3.8",
    purpose: "User sign-in/JWT tokens and GS1 DataMatrix / QR decoding",
  },
  {
    layer: "Backend API",
    technology: "Django 6.1.3 + Django REST Framework 3.18.3 + Gunicorn 27.0.1",
    purpose: "REST APIs, rate limiting (5/min, 30/hr), role-gated admin audit",
  },
  {
    layer: "Database",
    technology: "PostgreSQL (psycopg 3.3.9)",
    purpose: "UserProfile, ChatInteraction, CatalogProduct, DocsSettings, PitchSection, TeamMember",
  },
  {
    layer: "AI & Evidence",
    technology: "google-genai 3.6.1 + openFDA + DGDA-aligned Catalogue",
    purpose: "Scope classification, multimodal label analysis, evidence-grounded answers",
  },
  {
    layer: "Image Processing",
    technology: "Pillow 13.0.0",
    purpose: "Server-side MIME/size validation and 400x400 WebP/JPEG avatar resizing",
  },
  {
    layer: "Edge / TLS",
    technology: "Caddy Reverse Proxy + Let's Encrypt",
    purpose: "Automatic HTTPS termination and /api/* + /static/* routing",
  },
];

function formatLocalTimestamp(iso: string | null | undefined): string {
  if (!iso) return "Not set";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

export default function MediGuardDocsPage() {
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [data, setData] = useState<DocsOverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshingTelemetry, setRefreshingTelemetry] = useState(false);
  const [blockedState, setBlockedState] = useState<{
    detail: string;
    access?: DocsAccessInfo;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>("all");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setCurrentUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadDocs = useCallback(async (user: User | null) => {
    setLoading(true);
    setError(null);
    setBlockedState(null);
    try {
      const res = await fetchDocsOverview(user);
      setData(res);
    } catch (err) {
      const typed = err as Error & Partial<DocsBlockedErrorPayload>;
      if (typed.blocked) {
        setBlockedState({
          detail: typed.detail || "Documentation is currently unavailable.",
          access: typed.access,
        });
        setData(null);
      } else {
        setError(typed.message || "Unable to load documentation.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    loadDocs(currentUser);
  }, [authReady, currentUser, loadDocs]);

  const refreshTelemetry = useCallback(async () => {
    if (!data || refreshingTelemetry) return;
    setRefreshingTelemetry(true);
    try {
      const res = await fetchDocsTelemetry(currentUser);
      setData((prev) =>
        prev
          ? {
              ...prev,
              access: res.access,
              system_telemetry: res.system_telemetry,
            }
          : prev
      );
    } catch {
      // keep last known telemetry on transient error
    } finally {
      setRefreshingTelemetry(false);
    }
  }, [data, currentUser, refreshingTelemetry]);

  // Auto-sync telemetry every 30s while page is open
  useEffect(() => {
    if (!data) return;
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        refreshTelemetry();
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [data, refreshTelemetry]);

  const handlePrintPdf = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-xs">
            <div className="size-5 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
            <span className="text-sm font-medium text-slate-600">
              Loading MediGuard AI Documentation &amp; Live Telemetry...
            </span>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (blockedState) {
    const status = blockedState.access?.status || "hidden";
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4 py-16">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
              {status === "scheduled" ? (
                <CalendarClock className="size-7 text-amber-600" />
              ) : (
                <Lock className="size-7 text-slate-600" />
              )}
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              {status === "scheduled"
                ? "Documentation Scheduled"
                : status === "expired"
                ? "Documentation Window Ended"
                : "Documentation Currently Private"}
            </h1>
            <p className="mt-2 text-sm text-slate-600">{blockedState.detail}</p>
            {status === "scheduled" && blockedState.access?.visible_from && (
              <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800">
                Opens at: {formatLocalTimestamp(blockedState.access.visible_from)}
              </p>
            )}
            {status === "expired" && blockedState.access?.visible_until && (
              <p className="mt-3 rounded-xl bg-slate-100 px-4 py-2 text-xs font-medium text-slate-700">
                Closed at: {formatLocalTimestamp(blockedState.access.visible_until)}
              </p>
            )}
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <ArrowLeft className="size-3.5" />
                Back to Home
              </Link>
              <Link
                href="/login?redirect=/docs"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Admin Sign In
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4 py-16">
          <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-6 text-center shadow-xs">
            <AlertTriangle className="mx-auto mb-3 size-8 text-rose-500" />
            <h1 className="text-lg font-bold text-slate-900">Unable to Load Docs</h1>
            <p className="mt-1 text-sm text-slate-600">{error || "Unknown error."}</p>
            <button
              type="button"
              onClick={() => loadDocs(currentUser)}
              className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Retry
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { access, pitch_sections, team, system_telemetry } = data;
  const counts = system_telemetry.database_counts;
  const health = system_telemetry.service_health;

  const showPitch = activeView === "all" || activeView === "pitch";
  const showTech = activeView === "all" || activeView === "technical";
  const showTelemetry = activeView === "all" || activeView === "telemetry";
  const showTeam = activeView === "all" || activeView === "team";

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />

      {/* Admin Preview Banner */}
      {access.is_admin_preview && (
        <div className="no-print border-b border-amber-300 bg-amber-50 px-4 py-2.5 text-center text-xs font-semibold text-amber-900">
          <span className="inline-flex items-center gap-1.5">
            <Eye className="size-3.5 text-amber-700" />
            Admin Preview Mode: Public visibility is currently{" "}
            <strong className="uppercase">{access.status}</strong>. Only authenticated admins can view this page.
          </span>
        </div>
      )}

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header Banner */}
          <header className="mb-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                  <BookOpen className="size-3.5" />
                  MediGuard AI · Pitch Deck, Technical Docs &amp; Live System
                </div>
                <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                  MediGuard AI Documentation
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                  Single source of truth for CloudCamp BD judges, partners, and engineers, combining
                  our strategic pitch, verified repository architecture, and live database telemetry.
                </p>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={refreshTelemetry}
                  disabled={refreshingTelemetry}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw className={`size-3.5 ${refreshingTelemetry ? "animate-spin" : ""}`} />
                  Sync Live Data
                </button>
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-slate-800"
                >
                  <Printer className="size-3.5" />
                  Export PDF
                </button>
              </div>
            </div>

            {/* Mobile / Desktop View Filter Tabs */}
            <div className="no-print mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
              {(
                [
                  { id: "all", label: "All Sections", icon: FileText },
                  { id: "pitch", label: `Pitch Deck (${pitch_sections.length})`, icon: BookOpen },
                  { id: "technical", label: "Technical Docs", icon: Cpu },
                  { id: "telemetry", label: "Live System", icon: Activity },
                  { id: "team", label: `Team (${team.length})`, icon: Users },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveView(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-teal-600 text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="size-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </header>

          {/* Main Grid: Sticky Sidebar TOC + Document Body */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
            {/* Sticky Desktop TOC */}
            <aside className="no-print hidden lg:block">
              <div className="sticky top-24 space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Sections
                  </p>
                  <ul className="mt-2.5 space-y-1 text-xs font-medium text-slate-600">
                    <li>
                      <a
                        href="#pitch-deck"
                        onClick={() => setActiveView("all")}
                        className="block rounded-lg px-2.5 py-1.5 hover:bg-slate-100 hover:text-slate-900"
                      >
                        I. YC-Style Pitch Deck
                      </a>
                    </li>
                    <li>
                      <a
                        href="#technical-docs"
                        onClick={() => setActiveView("all")}
                        className="block rounded-lg px-2.5 py-1.5 hover:bg-slate-100 hover:text-slate-900"
                      >
                        II. Technical Documentation
                      </a>
                    </li>
                    <li>
                      <a
                        href="#live-system"
                        onClick={() => setActiveView("all")}
                        className="block rounded-lg px-2.5 py-1.5 hover:bg-slate-100 hover:text-slate-900"
                      >
                        III. Live System Telemetry
                      </a>
                    </li>
                    <li>
                      <a
                        href="#team-showcase"
                        onClick={() => setActiveView("all")}
                        className="block rounded-lg px-2.5 py-1.5 hover:bg-slate-100 hover:text-slate-900"
                      >
                        IV. Team
                      </a>
                    </li>
                  </ul>
                </div>

                {showPitch && pitch_sections.length > 0 && (
                  <div className="border-t border-slate-100 pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Pitch Outline
                    </p>
                    <ul className="mt-2 space-y-1 text-[11px] text-slate-500">
                      {pitch_sections.map((s) => (
                        <li key={s.id}>
                          <a
                            href={`#pitch-${s.slug}`}
                            className="block truncate rounded-md px-2 py-1 hover:bg-slate-50 hover:text-teal-700"
                            title={s.title}
                          >
                            {s.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>

            {/* Main Content */}
            <div className="space-y-10">
              {/* SECTION I: PITCH DECK */}
              <section
                id="pitch-deck"
                className={`${showPitch ? "" : "hidden print:block"} space-y-5`}
              >
                  <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                        CloudCamp BD · Strategic Business &amp; Investment Pitch
                      </span>
                      <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                        MediGuard AI Pitch Deck
                      </h2>
                    </div>
                    <span className="text-xs text-slate-500">
                      {pitch_sections.length} active section{pitch_sections.length === 1 ? "" : "s"}
                    </span>
                  </div>

                  <div className="space-y-5">
                    {pitch_sections.map((section) => (
                      <article
                        key={section.id}
                        id={`pitch-${section.slug}`}
                        className="print-section rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
                      >
                        <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                          {section.title}
                        </h3>

                        <div className="prose prose-slate mt-3 max-w-none text-sm leading-relaxed text-slate-700 [&_table]:my-4 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-50 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-xs [&_th]:font-bold [&_td]:border [&_td]:border-slate-200 [&_td]:px-3 [&_td]:py-2 [&_td]:text-xs [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_blockquote]:border-l-4 [&_blockquote]:border-teal-500 [&_blockquote]:bg-teal-50/60 [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:italic [&_p]:my-2">
                          <Streamdown
                            mode="static"
                            skipHtml
                            rehypePlugins={[]}
                            allowedElements={[
                              "p",
                              "strong",
                              "em",
                              "ul",
                              "ol",
                              "li",
                              "h1",
                              "h2",
                              "h3",
                              "h4",
                              "blockquote",
                              "code",
                              "pre",
                              "br",
                              "hr",
                              "table",
                              "thead",
                              "tbody",
                              "tr",
                              "th",
                              "td",
                            ]}
                          >
                            {section.body}
                          </Streamdown>
                        </div>

                        {section.callout && (
                          <div className="mt-4 rounded-xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed font-medium text-amber-950">
                            {section.callout}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>

              {/* SECTION II: TECHNICAL DOCUMENTATION */}
              <section
                id="technical-docs"
                className={`${showTech ? "" : "hidden print:block"} space-y-6`}
              >
                  <div className="border-b border-slate-200 pb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                      Engineering Reference · Verified Against Repository
                    </span>
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                      Technical Documentation
                    </h2>
                  </div>

                  {/* Architecture Diagram */}
                  <div className="print-section rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                    <h3 className="text-base font-bold text-slate-900">
                      System Architecture Diagram
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Production topology running on Azure VM (Caddy TLS → Next.js &amp; Django/Gunicorn → PostgreSQL, Gemini, openFDA).
                    </p>
                    <div className="mt-4 overflow-x-auto">
                      <svg
                        viewBox="0 0 880 280"
                        className="w-full min-w-[640px] rounded-xl border border-slate-100 bg-slate-50/60"
                        role="img"
                        aria-label="MediGuard AI System Architecture"
                      >
                        <defs>
                          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e" />
                          </marker>
                        </defs>
                        {/* Client */}
                        <rect x="20" y="90" width="170" height="100" rx="12" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
                        <text x="105" y="120" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Browser Client</text>
                        <text x="105" y="140" textAnchor="middle" fontSize="11" fill="#475569">Next.js 16 + React 19</text>
                        <text x="105" y="157" textAnchor="middle" fontSize="11" fill="#475569">Firebase JS SDK</text>
                        <text x="105" y="174" textAnchor="middle" fontSize="11" fill="#475569">html5-qrcode</text>

                        {/* Caddy */}
                        <rect x="235" y="90" width="150" height="100" rx="12" fill="#ecfdf5" stroke="#0d9488" strokeWidth="1.5" />
                        <text x="310" y="120" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Caddy Proxy</text>
                        <text x="310" y="140" textAnchor="middle" fontSize="11" fill="#0f766e">Let&apos;s Encrypt TLS</text>
                        <text x="310" y="157" textAnchor="middle" fontSize="11" fill="#475569">/api/* → :8000</text>
                        <text x="310" y="174" textAnchor="middle" fontSize="11" fill="#475569">/* → :3000</text>

                        {/* Backend */}
                        <rect x="430" y="75" width="190" height="130" rx="12" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
                        <text x="525" y="105" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Django 6.1 + DRF</text>
                        <text x="525" y="124" textAnchor="middle" fontSize="11" fill="#475569">Gunicorn WSGI (:8000)</text>
                        <text x="525" y="143" textAnchor="middle" fontSize="11" fill="#475569">FirebaseAuthentication</text>
                        <text x="525" y="162" textAnchor="middle" fontSize="11" fill="#475569">accounts · medicines · docs</text>
                        <text x="525" y="181" textAnchor="middle" fontSize="11" fill="#0f766e">Rate Limits &amp; Guardrails</text>

                        {/* PostgreSQL */}
                        <rect x="670" y="20" width="190" height="72" rx="10" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
                        <text x="765" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">PostgreSQL</text>
                        <text x="765" y="65" textAnchor="middle" fontSize="10.5" fill="#475569">Users, Queries, 21k+ Catalog,</text>
                        <text x="765" y="80" textAnchor="middle" fontSize="10.5" fill="#475569">DocsSettings, Pitch, Team</text>

                        {/* Gemini */}
                        <rect x="670" y="105" width="190" height="70" rx="10" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
                        <text x="765" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Google GenAI SDK</text>
                        <text x="765" y="150" textAnchor="middle" fontSize="10.5" fill="#475569">Scope Classifier + Grounded</text>
                        <text x="765" y="165" textAnchor="middle" fontSize="10.5" fill="#475569">Text &amp; Image Q&amp;A</text>

                        {/* openFDA / Firebase */}
                        <rect x="670" y="190" width="190" height="70" rx="10" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
                        <text x="765" y="217" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">External Providers</text>
                        <text x="765" y="235" textAnchor="middle" fontSize="10.5" fill="#475569">openFDA Drug Labels</text>
                        <text x="765" y="250" textAnchor="middle" fontSize="10.5" fill="#475569">Firebase Auth Token Verify</text>

                        {/* Arrows */}
                        <line x1="190" y1="140" x2="233" y2="140" stroke="#0f766e" strokeWidth="2" markerEnd="url(#arrow)" />
                        <line x1="385" y1="140" x2="428" y2="140" stroke="#0f766e" strokeWidth="2" markerEnd="url(#arrow)" />
                        <line x1="620" y1="110" x2="668" y2="58" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#arrow)" />
                        <line x1="620" y1="140" x2="668" y2="140" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#arrow)" />
                        <line x1="620" y1="170" x2="668" y2="222" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#arrow)" />
                      </svg>
                    </div>
                  </div>

                  {/* Data Flow Diagram */}
                  <div className="print-section rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                    <h3 className="text-base font-bold text-slate-900">
                      Medicine Query &amp; Grounding Data Flow
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Request lifecycle inside <code className="rounded bg-slate-100 px-1 py-0.5">POST /api/chat/</code> from user input to audited response.
                    </p>
                    <div className="mt-4 overflow-x-auto">
                      <svg
                        viewBox="0 0 880 130"
                        className="w-full min-w-[640px] rounded-xl border border-slate-100 bg-slate-50/60"
                        role="img"
                        aria-label="MediGuard AI Data Flow Diagram"
                      >
                        <defs>
                          <marker id="arrow2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e" />
                          </marker>
                        </defs>
                        {[
                          { x: 16, title: "1. Input", sub: "Query / QR / Image" },
                          { x: 192, title: "2. Auth & Quota", sub: "Firebase JWT + Throttle" },
                          { x: 368, title: "3. Scope Check", sub: "classify_question()" },
                          { x: 544, title: "4. Grounding", sub: "Catalog + openFDA" },
                          { x: 720, title: "5. Answer & Audit", sub: "ask_gemini + DB Log" },
                        ].map((step, idx) => (
                          <g key={step.title}>
                            <rect
                              x={step.x}
                              y="25"
                              width="144"
                              height="80"
                              rx="10"
                              fill="#ffffff"
                              stroke={idx === 4 ? "#0d9488" : "#334155"}
                              strokeWidth="1.5"
                            />
                            <text x={step.x + 72} y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
                              {step.title}
                            </text>
                            <text x={step.x + 72} y="78" textAnchor="middle" fontSize="10.5" fill="#475569">
                              {step.sub}
                            </text>
                            {idx < 4 && (
                              <line
                                x1={step.x + 144}
                                y1="65"
                                x2={step.x + 174}
                                y2="65"
                                stroke="#0f766e"
                                strokeWidth="1.8"
                                markerEnd="url(#arrow2)"
                              />
                            )}
                          </g>
                        ))}
                      </svg>
                    </div>
                  </div>

                  {/* Verified Tech Stack */}
                  <div className="print-section rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                    <h3 className="text-base font-bold text-slate-900">
                      Verified Technology Stack
                    </h3>
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          <tr>
                            <th className="px-3 py-2.5">Layer</th>
                            <th className="px-3 py-2.5">Technology</th>
                            <th className="px-3 py-2.5">Role in Repository</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {TECH_STACK.map((row) => (
                            <tr key={row.layer}>
                              <td className="px-3 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                                {row.layer}
                              </td>
                              <td className="px-3 py-2.5 font-mono text-[11px] text-teal-700">
                                {row.technology}
                              </td>
                              <td className="px-3 py-2.5 text-slate-600">{row.purpose}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Live-Synced API Reference */}
                  <div className="print-section rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          Live-Synced Backend API Reference
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Introspected directly from Django&apos;s active URL resolver ({system_telemetry.api_endpoints.length} endpoints).
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          <tr>
                            <th className="px-3 py-2.5">Methods</th>
                            <th className="px-3 py-2.5">Endpoint</th>
                            <th className="px-3 py-2.5">Auth</th>
                            <th className="px-3 py-2.5">Description</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {system_telemetry.api_endpoints.map((ep) => (
                            <tr key={`${ep.path}-${ep.methods.join(",")}`}>
                              <td className="px-3 py-2.5 whitespace-nowrap">
                                <div className="flex flex-wrap gap-1">
                                  {ep.methods.map((m) => (
                                    <span
                                      key={m}
                                      className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                                    >
                                      {m}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td className="px-3 py-2.5 font-mono text-[11px] text-slate-900">
                                {ep.path}
                              </td>
                              <td className="px-3 py-2.5 whitespace-nowrap">
                                {ep.auth_required ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                                    <ShieldCheck className="size-3" /> Bearer JWT
                                  </span>
                                ) : (
                                  <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                                    Public / Gated
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5 text-slate-600">
                                {ep.summary || ep.name || "API endpoint"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>

              {/* SECTION III: LIVE SYSTEM TELEMETRY */}
              <section
                id="live-system"
                className={`${showTelemetry ? "" : "hidden print:block"} space-y-6`}
              >
                  <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                        Zero Mock Data · Direct PostgreSQL &amp; Runtime Introspection
                      </span>
                      <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                        Live System View
                      </h2>
                    </div>
                    <span className="text-xs text-slate-500">
                      Last synced: {formatLocalTimestamp(system_telemetry.recorded_at)}
                    </span>
                  </div>

                  {/* Real Database Counts */}
                  <div className="print-section grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { label: "Registered Users", value: counts.registered_users },
                      { label: "Active Users", value: counts.active_users },
                      { label: "Chat Queries Logged", value: counts.total_queries },
                      { label: "Catalogue Products", value: counts.catalog_products },
                      { label: "Catalogue Datasets", value: counts.catalog_datasets },
                      { label: "Import Batches", value: counts.catalog_import_batches },
                      { label: "Trusted Sources", value: counts.trusted_sources },
                      { label: "Evidence Records", value: counts.evidence_records },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          {stat.label}
                        </p>
                        <p className="mt-1.5 text-2xl font-black text-slate-900">
                          {stat.value.toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Service Health & Active Features */}
                  <div className="print-section grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                        <Server className="size-4 text-teal-600" />
                        Live Service Health
                      </h3>
                      <dl className="mt-4 space-y-2.5 text-xs">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <dt className="text-slate-600">PostgreSQL Database</dt>
                          <dd className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <CheckCircle2 className="size-3.5" />
                            {health.database}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <dt className="text-slate-600">Gemini AI Provider</dt>
                          <dd className="font-mono text-[11px] font-semibold text-slate-900">
                            {health.gemini_configured ? health.gemini_model || "Configured" : "Not configured"}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <dt className="text-slate-600">openFDA Connector</dt>
                          <dd className="font-semibold text-slate-900">
                            {health.openfda_configured ? "API Key Active" : "Public Rate Tier"}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between">
                          <dt className="text-slate-600">Firebase Authentication</dt>
                          <dd className="font-semibold text-emerald-700">
                            {health.firebase_auth_configured ? "Active" : "Disabled"}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                        <Database className="size-4 text-teal-600" />
                        Active Platform Capabilities
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-xs">
                        {system_telemetry.active_features.map((feat) => (
                          <li
                            key={feat.name}
                            className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                          >
                            <div>
                              <p className="font-semibold text-slate-900">{feat.name}</p>
                              <p className="text-[11px] text-slate-500">{feat.detail}</p>
                            </div>
                            <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                              {feat.status}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

              {/* SECTION IV: TEAM SHOWCASE */}
              <section
                id="team-showcase"
                className={`${showTeam ? "" : "hidden print:block"} space-y-6`}
              >
                  <div className="border-b border-slate-200 pb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                      Contributors &amp; Leadership
                    </span>
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                      Team
                    </h2>
                  </div>

                  {team.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                      No team members have been added yet. Administrators can add team profiles from the Admin Panel.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {team.map((member) => (
                        <div
                          key={member.id}
                          className="print-section flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs"
                        >
                          {member.avatar_data ? (
                            <img
                              src={member.avatar_data}
                              alt={member.name}
                              className="size-24 rounded-full border-2 border-slate-100 object-cover shadow-xs"
                            />
                          ) : (
                            <div className="flex size-24 items-center justify-center rounded-full bg-slate-900 text-2xl font-bold text-white uppercase">
                              {member.name?.[0] || "M"}
                            </div>
                          )}
                          <h3 className="mt-4 text-base font-bold text-slate-900">
                            {member.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-teal-700">
                            {member.role}
                          </p>
                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900"
                            >
                              <Mail className="size-3.5" />
                              {member.email}
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
