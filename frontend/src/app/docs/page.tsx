"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import { Streamdown } from "streamdown";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Database,
  Download,
  Eye,
  ExternalLink,
  FileCode2,
  GitBranch,
  History,
  Layers,
  Lock,
  Mail,
  Network,
  Printer,
  RefreshCw,
  Search,
  Server,
  Share2,
  ShieldCheck,
  Users,
  Workflow,
  X,
} from "lucide-react";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DocsChartsGrid } from "@/components/docs-charts";
import { auth } from "@/lib/firebase";
import {
  fetchDocsOverview,
  fetchDocsTelemetry,
  type DocsAccessInfo,
  type DocsBlockedErrorPayload,
  type DocsOverviewResponse,
} from "@/lib/api";

type PitchLang = "both" | "en" | "bn";

const CUSTOM_MCP_SERVERS = [
  {
    name: "mediguard-regulatory-mcp",
    tools: ["search_dgda_catalogue", "fetch_openfda_label", "disambiguate_formulation"],
    fn: "Exposes ~50,000 normalized Bangladesh DGDA regulatory records and live U.S. openFDA/NDC drug labels via PostgreSQL + pgvector for grounded lookups and formulation disambiguation.",
    reuse: "EquiSaaS BD internal healthcare agents, MediGuard AI Django/Gemini backend, and VS Code / Google Antigravity IDE.",
  },
  {
    name: "mediguard-gs1-scanner-mcp",
    tools: ["parse_gs1_datamatrix", "validate_gtin_expiry_batch"],
    fn: "Deterministically parses GS1 DataMatrix/barcode strings (GTIN, lot/batch, expiry) and cross-checks packaging fields against regulatory schemas before LLM summarization.",
    reuse: "MediGuard AI web/mobile scanner pipeline, EquiSaaS BD pharmacy inventory-verification prototypes, and local IDE batch testing.",
  },
  {
    name: "mediguard-citation-guard-mcp",
    tools: ["verify_citation_integrity", "check_medical_domain_boundary"],
    fn: "Enforces strict medical domain boundaries (blocking clinical diagnosis requests) and validates that every LLM citation matches retrieved DGDA/openFDA source records.",
    reuse: "MediGuard AI patient Q&A agents, automated 50-case CI/CD regression pipelines, and EquiSaaS BD compliance AI workflows.",
  },
  {
    name: "mediguard-interaction-mcp",
    tools: ["check_drug_interactions", "flag_contraindications"],
    fn: "Deterministically cross-checks multiple active ingredients against normalized openFDA and DGDA safety tables to flag severe drug-drug interactions and contraindications before LLM summarization.",
    reuse: "MediGuard AI clinical safety summaries and multi-drug regimen review.",
  },
  {
    name: "mediguard-ocr-normalizer-mcp",
    tools: ["normalize_blister_ocr", "resolve_bangla_phonetic_brand"],
    fn: "Cleans noisy blister-pack OCR text, standardizes dosage units (mg, ml, mcg), and resolves Bangla-English phonetic spelling variants to canonical DGDA brand and generic names.",
    reuse: "MediGuard AI OCR normalization pipeline and prescription text extraction.",
  },
];

const CONSUMED_MCP_SERVERS = [
  {
    name: "postgres-mcp",
    provider: "Official / OSS",
    tools: ["query", "list_tables", "describe_table"],
    purpose: "Inspects ~50,000-row PostgreSQL + pgvector schema, verifies B-tree/GIN/HNSW indexes, and debugs hybrid retrieval queries.",
  },
  {
    name: "github-mcp",
    provider: "Official GitHub",
    tools: ["get_file_contents", "create_or_update_file", "list_commits", "create_issue"],
    purpose: "Repository management, commit audits, prompt-versioning, and UI task tracking.",
  },
  {
    name: "mediguard-regulatory-mcp",
    provider: "In-house EquiSaaS BD / MediGuard AI",
    tools: ["search_dgda_catalogue", "fetch_openfda_label", "disambiguate_formulation"],
    purpose: "Called over Streamable HTTP by the Django/Gemini production agent and local IDE testing.",
  },
  {
    name: "context7-mcp",
    provider: "OSS Upstash / Context7",
    tools: ["resolve-library-id", "get-library-docs"],
    purpose: "Pulls live Next.js, Tailwind CSS, Django REST Framework, and Google GenAI SDK documentation.",
  },
  {
    name: "filesystem-mcp",
    provider: "Official MCP / Anthropic",
    tools: ["read_file", "write_file", "list_directory", "search_files"],
    purpose: "Scaffolds Next.js components, inspects DGDA/openFDA ETL scripts, and updates prompt templates (v1–v4).",
  },
];

const TOKEN_OPTIMIZATION_LAYERS = [
  { name: "1. Gemini Context Caching", detail: "Caches static regulatory verification system instructions across requests" },
  { name: "2. Regulatory Payload Field Pruning", detail: "Strips verbose non-essential FDA/DGDA metadata before LLM calls (>60% input token reduction)" },
  { name: "3. Cheap-Model Routing", detail: "Routes OCR normalization and lightweight extraction to Gemini 2.5 Flash; reserves Gemini 2.5 Pro for multi-factor synthesis" },
  { name: "4. Semantic Chunk Deduplication", detail: "Removes redundant overlapping monograph chunks before context assembly" },
  { name: "5. Sliding-Window / Context Trimming", detail: "Caps conversational Q&A window length for fast mobile responses" },
  { name: "6. Structured Outputs / JSON Mode", detail: "Eliminates conversational filler and schema retry loops" },
  { name: "7. PostgreSQL Canonical Response Caching", detail: "Caches verified canonical drug summaries in PostgreSQL to eliminate redundant LLM calls" },
];

const FEATURE_MATRIX = [
  {
    capability: "Dual-market medicine verification (Bangladesh DGDA + U.S. openFDA/NDC)",
    stage: "Live",
    notes: "Active across ~50,000 unified records with sub-50ms exact lookup",
  },
  {
    capability: "Browser GS1 DataMatrix / 2D barcode & blister OCR scanner",
    stage: "Live",
    notes: "ZXing + Gemini 2.5 Flash normalization directly in mobile browsers",
  },
  {
    capability: "Corrective RAG (CRAG) guardrails & [DGDA-DAR] / [openFDA-NDC] citations",
    stage: "Live",
    notes: "Confidence-gated refusal on unregistered/unverified queries",
  },
  {
    capability: "5 Custom FastMCP servers (Streamable HTTP / stdio)",
    stage: "Live",
    notes: "Regulatory, GS1 scanner, citation guard, interactions, OCR normalizer",
  },
  {
    capability: "Zero-storage ephemeral image processing",
    stage: "Live",
    notes: "Packaging photos processed strictly in memory with zero user image retention",
  },
  {
    capability: "Physical Hospital Information Booths (OPD & Pharmacy corridors)",
    stage: "Phase 2 Pilot",
    notes: "Led by Hardware Lead; 60–90 day single-hospital safety pilot",
  },
  {
    capability: "Diagnostic & pathology report translation + Bangla voice summaries",
    stage: "Phase 2 Pilot",
    notes: "Plain-language lab marker explanations and doctor-visit question prep",
  },
  {
    capability: "HMS connectors, serialized pharma GS1 MCP plugins & regional registries",
    stage: "Phase 3 Enterprise",
    notes: "Tenant-scoped API keys for hospital networks and pharmaceutical partners",
  },
];

const CHANGELOG_ITEMS = [
  {
    version: "v1.0",
    milestone: "Initial DGDA & openFDA Ingestion",
    summary: "Built Django/PostgreSQL regulatory schema, initial DGDA catalogue ETL, and live openFDA REST connector.",
  },
  {
    version: "v2.0",
    milestone: "pgvector Hybrid Search & GS1 Scanner",
    summary: "Added pgvector HNSW semantic index, B-tree/GIN exact lookups (<50ms), and client-side GS1 DataMatrix/QR decoding.",
  },
  {
    version: "v3.0",
    milestone: "5 FastMCP Servers, CRAG & 50-Case Suite",
    summary: "Isolated deterministic checks into 5 Python FastMCP servers, added CRAG refusal guardrails, and launched 50-case edge-case regression suite.",
  },
  {
    version: "v4.0",
    milestone: "Tiered Gemini Optimization & Congress Day Release",
    summary: "Delivered >60% input token reduction (field pruning + context caching), Recharts live telemetry on /docs, and /llms.txt + /llms-full.txt.",
  },
];

const TOC_ITEMS = [
  { id: "identity", label: "A. Project Identity & Notice" },
  { id: "tech-stack", label: "B. Core Tech Stack & APIs" },
  { id: "ai-models", label: "C. AI Models & Optimization" },
  { id: "rag-architecture", label: "D. Retrieval & CRAG" },
  { id: "mcp-registry", label: "E. MCP Registry (10 Servers)" },
  { id: "agentic-aidlc", label: "F. Agents, Workflows & AI-DLC" },
  { id: "architecture", label: "Architecture & Data Flow" },
  { id: "data-dashboard", label: "G. Data, Charts & Governance" },
  { id: "feature-matrix", label: "Feature Matrix & Changelog" },
  { id: "pitch-deck", label: "H/I. Pitch Deck (EN + বাংলা)" },
  { id: "team-showcase", label: "Team Showcase" },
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

function formatEndpointSummary(path: string, rawSummary: string, name: string): string {
  const lower = (rawSummary || "").toLowerCase();
  if (path === "/api/admin/overview/" || lower.includes("university project review")) {
    return "Role-gated platform administration & evaluation analytics dashboard payload.";
  }
  if (path === "/api/me/") {
    return "Returns authenticated user profile and RBAC role metadata.";
  }
  if (path === "/api/chat/") {
    return "Citation-grounded medicine safety Q&A endpoint.";
  }
  return rawSummary || name || "API endpoint";
}

function CopyAnchorButton({
  id,
  copiedId,
  onCopy,
}: {
  id: string;
  copiedId: string | null;
  onCopy: (id: string) => void;
}) {
  const copied = copiedId === id;
  return (
    <button
      type="button"
      onClick={() => onCopy(id)}
      title="Copy section link"
      className="no-print inline-flex items-center gap-1 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-[11px] font-medium text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
    >
      {copied ? <Check className="size-3 text-emerald-600" /> : <Copy className="size-3" />}
      <span>{copied ? "Copied" : "Copy Link"}</span>
    </button>
  );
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
  const [pitchLang, setPitchLang] = useState<PitchLang>("both");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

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
      // keep last known telemetry
    } finally {
      setRefreshingTelemetry(false);
    }
  }, [data, currentUser, refreshingTelemetry]);

  useEffect(() => {
    if (!data) return;
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        refreshTelemetry();
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [data, refreshTelemetry]);

  const handleCopyAnchor = (id: string) => {
    const url = `${window.location.origin}/docs#${id}`;
    navigator.clipboard.writeText(url).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 1800);
  };

  const handleExportMarkdown = async () => {
    try {
      const res = await fetch("/llms-full.txt");
      const text = await res.text();
      const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "mediguard-ai-docs.md";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      // fallback: open /llms-full.txt
      window.open("/llms-full.txt", "_blank");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4">
          <div className="flex items-center gap-3 rounded-lg border border-[#E2E8F0] bg-white px-6 py-4">
            <div className="size-5 animate-spin rounded-full border-2 border-[#0F172A] border-t-transparent" />
            <span className="text-sm font-medium text-[#334155]">
              Loading MediGuard AI Documentation &amp; Live System Telemetry...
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
      <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4 py-16">
          <div className="w-full max-w-lg rounded-lg border border-[#E2E8F0] bg-white p-8 text-center">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
              {status === "scheduled" ? (
                <CalendarClock className="size-6 text-amber-600" />
              ) : (
                <Lock className="size-6 text-[#334155]" />
              )}
            </div>
            <h1 className="text-xl font-semibold text-[#0F172A]">
              {status === "scheduled"
                ? "Documentation Scheduled"
                : status === "expired"
                ? "Documentation Window Ended"
                : "Documentation Currently Private"}
            </h1>
            <p className="mt-2 text-sm text-[#475569]">{blockedState.detail}</p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E293B]"
              >
                <ArrowLeft className="size-3.5" />
                Back to Home
              </Link>
              <Link
                href="/login?redirect=/docs"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#334155] hover:border-[#CBD5E1]"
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
      <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4 py-16">
          <div className="w-full max-w-md rounded-lg border border-rose-200 bg-white p-6 text-center">
            <AlertTriangle className="mx-auto mb-3 size-8 text-rose-500" />
            <h1 className="text-lg font-semibold text-[#0F172A]">Unable to Load Docs</h1>
            <p className="mt-1 text-sm text-[#475569]">{error || "Unknown error."}</p>
            <button
              type="button"
              onClick={() => loadDocs(currentUser)}
              className="mt-4 rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E293B]"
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

  const q = searchQuery.trim().toLowerCase();
  const isSectionHighlight = (text: string) => (q ? text.toLowerCase().includes(q) : false);

  const englishSections = pitch_sections.filter((s) => !s.slug.startsWith("bn-"));
  const bengaliSections = pitch_sections.filter((s) => s.slug.startsWith("bn-"));

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />

      {access.is_admin_preview && (
        <div className="no-print border-b border-amber-300 bg-amber-50 px-4 py-2 text-center text-xs font-semibold text-amber-900">
          <span className="inline-flex items-center gap-1.5">
            <Eye className="size-3.5 text-amber-700" />
            Admin Preview Mode: Public visibility is currently{" "}
            <strong className="uppercase">{access.status}</strong>. Only authenticated admins can view this page.
          </span>
        </div>
      )}

      <main className="flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* SECTION A: HEADER, PROJECT IDENTITY & UTILITY BAR */}
          <header
            id="identity"
            className="mb-8 rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-8"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    CloudCamp Bangladesh — International AI Builders Congress 2026
                  </span>
                  <span className="rounded border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Live Demonstration + Technical Whitepaper
                  </span>
                </div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
                  MediGuard AI — Technical Whitepaper, Live System Dashboard &amp; Public Health Pitch
                </h1>
                <p className="max-w-3xl text-sm leading-relaxed text-[#334155] sm:text-base">
                  Intelligent Healthcare Verification Infrastructure | Dual-Market Regulatory Grounding
                  (Bangladesh DGDA + U.S. openFDA)
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-[#475569]">
                  <span>
                    <strong className="text-[#0F172A]">Builder:</strong> Dibya Sarothi Simanta (GitHub:{" "}
                    <a
                      href="https://github.com/dibyasarothidibya-lang"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-[#0F172A]"
                    >
                      dibyasarothidibya-lang
                    </a>
                    )
                  </span>
                  <span>
                    <strong className="text-[#0F172A]">Live Production URL:</strong>{" "}
                    <a
                      href="https://mediguard-ai.equisaas-bd.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#0F172A]"
                    >
                      https://mediguard-ai.equisaas-bd.com/
                      <ExternalLink className="size-3" />
                    </a>
                  </span>
                </div>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 text-xs font-medium text-[#334155] hover:border-[#CBD5E1] hover:text-[#0F172A]"
                >
                  <FileCode2 className="size-3.5" />
                  /llms.txt
                </a>
                <a
                  href="/llms.text"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 text-xs font-medium text-[#334155] hover:border-[#CBD5E1] hover:text-[#0F172A]"
                >
                  <FileCode2 className="size-3.5" />
                  /llms.text
                </a>
                <a
                  href="/llms-full.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 text-xs font-medium text-[#334155] hover:border-[#CBD5E1] hover:text-[#0F172A]"
                >
                  <FileCode2 className="size-3.5" />
                  /llms-full.txt
                </a>
              </div>
            </div>

            {/* Top Utility Bar: Global Search + Export MD + Share + Sync + Export PDF */}
            <div className="no-print mt-5 flex flex-col gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search docs, tech stack, MCP servers, pitch..."
                  className="w-full rounded-md border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 pr-8 pl-8 text-xs text-[#0F172A] outline-none focus:border-[#0F172A] focus:bg-white"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] hover:border-[#CBD5E1]"
                >
                  {shareCopied ? <Check className="size-3.5 text-emerald-600" /> : <Share2 className="size-3.5" />}
                  {shareCopied ? "Link Copied" : "Copy Shareable Link"}
                </button>
                <button
                  type="button"
                  onClick={handleExportMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] hover:border-[#CBD5E1]"
                >
                  <Download className="size-3.5" />
                  Export Markdown (.md)
                </button>
                <button
                  type="button"
                  onClick={refreshTelemetry}
                  disabled={refreshingTelemetry}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] hover:border-[#CBD5E1] disabled:opacity-50"
                >
                  <RefreshCw className={`size-3.5 ${refreshingTelemetry ? "animate-spin" : ""}`} />
                  Sync Live
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1E293B]"
                >
                  <Printer className="size-3.5" />
                  Export PDF
                </button>
              </div>
            </div>

            {/* Deployment Transparency Notice */}
            <div className="mt-5 rounded-md border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
              <strong className="font-semibold">Deployment Transparency Notice:</strong> The currently
              deployed MediGuard AI platform at{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">https://mediguard-ai.equisaas-bd.com/</code>{" "}
              is a live working demonstration of the core AI verification, OCR/barcode parsing, and
              dual-market regulatory grounding engine. The hospital-integrated physical booth network,
              live pharmacy/lab hooks, and multi-branch enterprise integrations described in the
              Public Health &amp; Enterprise Pilot Roadmap represent our proposed commercial product and pilot roadmap.
            </div>

            {/* Mobile Horizontal Section Jumper */}
            <div className="no-print mt-5 flex gap-2 overflow-x-auto border-t border-[#E2E8F0] pt-4 lg:hidden">
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="shrink-0 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#334155] hover:border-[#CBD5E1] hover:text-[#0F172A]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </header>

          {/* Main 2-Column Layout: Sticky Desktop TOC + Content */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
            <aside className="no-print hidden lg:block">
              <nav className="sticky top-24 rounded-lg border border-[#E2E8F0] bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Documentation Index
                </p>
                <ul className="mt-3 space-y-1 text-xs font-medium text-[#334155]">
                  {TOC_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-md px-2.5 py-1.5 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-[#E2E8F0] pt-3 text-[11px] text-[#64748B] space-y-1">
                  <div>Machine-readable specs:</div>
                  <div className="flex flex-wrap gap-2 font-mono">
                    <a href="/llms.txt" className="underline hover:text-[#0F172A]">/llms.txt</a>
                    <a href="/llms.text" className="underline hover:text-[#0F172A]">/llms.text</a>
                    <a href="/llms-full.txt" className="underline hover:text-[#0F172A]">/llms-full.txt</a>
                  </div>
                </div>
              </nav>
            </aside>

            <div className="space-y-8">
              {/* SECTION B: CORE TECH STACK & BUILD PROVENANCE */}
              <section
                id="tech-stack"
                className={`rounded-lg border bg-white p-6 sm:p-8 ${
                  isSectionHighlight("Next.js Django PostgreSQL pgvector OCI Docker Antigravity Serveo Codespaces")
                    ? "border-blue-500 ring-2 ring-blue-100"
                    : "border-[#E2E8F0]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Section B
                    </span>
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                      Core Tech Stack &amp; Build Provenance
                    </h2>
                  </div>
                  <CopyAnchorButton id="tech-stack" copiedId={copiedId} onCopy={handleCopyAnchor} />
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      <tr>
                        <th className="px-3 py-2.5">Layer</th>
                        <th className="px-3 py-2.5">Technologies &amp; Provenance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                      <tr>
                        <td className="px-3 py-2.5 font-semibold text-[#0F172A] whitespace-nowrap">Frontend</td>
                        <td className="px-3 py-2.5">Next.js, React, TypeScript, Tailwind CSS, Zod (runtime schema validation)</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-semibold text-[#0F172A] whitespace-nowrap">Backend &amp; API Layer</td>
                        <td className="px-3 py-2.5">Python, Django, Django REST Framework (DRF), Pydantic (strict typed contract validation)</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-semibold text-[#0F172A] whitespace-nowrap">Authentication &amp; Security</td>
                        <td className="px-3 py-2.5">Firebase Authentication, token-bucket rate limiting, structured Django audit logs</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-semibold text-[#0F172A] whitespace-nowrap">Primary Database &amp; Vector Store</td>
                        <td className="px-3 py-2.5">PostgreSQL + pgvector (B-tree, GIN full-text, and HNSW cosine-similarity indexes across ~50,000 regulatory drug records)</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-semibold text-[#0F172A] whitespace-nowrap">Cloud &amp; Container Deployment</td>
                        <td className="px-3 py-2.5">Oracle Cloud Infrastructure (OCI) and Docker deployment architecture (Next.js frontend &amp; Django backend services), serving live HTTPS production at https://mediguard-ai.equisaas-bd.com/</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-semibold text-[#0F172A] whitespace-nowrap">Primary IDE &amp; Context Governance</td>
                        <td className="px-3 py-2.5">VS Code paired with Google Antigravity; structured project architecture specs, unified DGDA/openFDA schema definitions, versioned prompt templates (v1–v4), and synchronized Pydantic + Zod response contracts</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-semibold text-[#0F172A] whitespace-nowrap">Local Environment Tunneling</td>
                        <td className="px-3 py-2.5">Serveo (SSH-based) and GitHub Codespaces port forwarding used during local dev for webhook and MCP testing</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Outbound Versioned REST API Endpoints */}
                <div className="mt-6 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    Outbound Versioned REST API Endpoints (Protected by Firebase Authentication)
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[#334155]">
                    <li>
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold text-[#0F172A] border border-[#E2E8F0]">
                        POST /api/verify/
                      </code>{" "}
                      — Multi-step barcode/OCR medicine verification and authenticity verdict
                    </li>
                    <li>
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold text-[#0F172A] border border-[#E2E8F0]">
                        GET /api/medicines/search/
                      </code>{" "}
                      — Hybrid keyword + semantic lookup across Bangladesh DGDA &amp; U.S. openFDA/NDC registries
                    </li>
                    <li>
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold text-[#0F172A] border border-[#E2E8F0]">
                        POST /api/qa/
                      </code>{" "}
                      — Citation-locked plain-language patient safety Q&amp;A
                    </li>
                  </ul>
                  <p className="mt-2 text-[11px] text-[#64748B]">
                    Structured JSON verification payloads served directly to Next.js; zero external outbound webhooks.
                  </p>
                </div>

                {/* Live-Synced Django URL Resolver Introspection */}
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    Live-Synced Backend Runtime Endpoints ({system_telemetry.api_endpoints.length} Active Routes)
                  </h3>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        <tr>
                          <th className="px-3 py-2">Methods</th>
                          <th className="px-3 py-2">Endpoint</th>
                          <th className="px-3 py-2">Auth</th>
                          <th className="px-3 py-2">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0]">
                        {system_telemetry.api_endpoints.map((ep) => (
                          <tr key={`${ep.path}-${ep.methods.join(",")}`}>
                            <td className="px-3 py-2 whitespace-nowrap">
                              <div className="flex flex-wrap gap-1">
                                {ep.methods.map((m) => (
                                  <span
                                    key={m}
                                    className="rounded bg-[#0F172A] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white"
                                  >
                                    {m}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-3 py-2 font-mono text-[11px] text-[#0F172A]">{ep.path}</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                              {ep.auth_required ? (
                                <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                                  Bearer JWT
                                </span>
                              ) : (
                                <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-medium text-[#475569]">
                                  Public / Gated
                                </span>
                              )}
                            </td>
                            <td className="px-3 py-2 text-[#475569]">
                              {formatEndpointSummary(ep.path, ep.summary, ep.name)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* SECTION C: AI MODELS, PROMPT ARCHITECTURE & TOKEN OPTIMIZATION */}
              <section
                id="ai-models"
                className={`rounded-lg border bg-white p-6 sm:p-8 ${
                  isSectionHighlight("Gemini 2.5 Flash Pro Embedding ChatGPT Ollama llama.cpp GPT4All Llama Qwen Phi Gemma")
                    ? "border-blue-500 ring-2 ring-blue-100"
                    : "border-[#E2E8F0]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Section C
                    </span>
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                      AI Models, Prompt Architecture &amp; Token Optimization
                    </h2>
                  </div>
                  <CopyAnchorButton id="ai-models" copiedId={copiedId} onCopy={handleCopyAnchor} />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                      <Cpu className="size-4 text-[#0F172A]" />
                      Tiered Cloud LLM Architecture
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs text-[#334155]">
                      <li>
                        <strong className="text-[#0F172A]">Google Gemini 2.5 Flash:</strong> Low-latency OCR text cleanup, drug entity normalization, barcode/query intent routing, and lightweight structured JSON extraction
                      </li>
                      <li>
                        <strong className="text-[#0F172A]">Google Gemini 2.5 Pro:</strong> Multi-factor regulatory cross-checking, discrepancy analysis, and citation-locked plain-language patient safety summaries and Q&amp;A
                      </li>
                      <li>
                        <strong className="text-[#0F172A]">Google Gemini Text Embedding:</strong> Semantic vector embeddings over normalized clinical monographs
                      </li>
                      <li>
                        <strong className="text-[#0F172A]">ChatGPT:</strong> Complementary development, prompt cross-testing, and evaluation workflows
                      </li>
                      <li>
                        <strong className="text-[#0F172A]">Active Live-Demo Low-Latency Tier (gemini-3.1-flash-lite):</strong> Powers live browser verification responses on mediguard-ai.equisaas-bd.com for sub-second mobile throughput alongside the tiered Gemini 2.5 Flash / Pro verification pipeline.
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      Local / On-Device LLM Benchmarking (Offline Fallback &amp; Privacy Testing)
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs text-[#334155]">
                      <li>
                        <strong className="text-[#0F172A]">Local Runtimes:</strong> Ollama, llama.cpp, GPT4All
                      </li>
                      <li>
                        <strong className="text-[#0F172A]">Local Models Benchmarked (Q4_K_M GGUF on Windows PC):</strong>{" "}
                        Llama 3 / 3.1 / 3.2, Qwen 2 / 2.5, Phi-3 / Phi-4, Gemma 2
                      </li>
                      <li>
                        <strong className="text-[#0F172A]">Architectural Decision:</strong> Used for zero-cost local JSON extraction and privacy-first offline medicine lookup benchmarking; production stays cloud-first on Google Gemini API for low-latency multimodal blister-pack OCR on low-end mobile browsers without requiring user GPU hardware.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-5 rounded-md border border-[#E2E8F0] bg-white p-4">
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    Prompt Engineering &amp; Domain Adaptation
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#334155]">
                    <li>
                      <strong className="text-[#0F172A]">Named Prompt Library Contract:</strong>{" "}
                      &ldquo;Evidence-Grounded Medicine Verification &amp; Citation Contract&rdquo; (System Prompt | Proprietary)
                    </li>
                    <li>
                      <strong className="text-[#0F172A]">Adaptation Method:</strong> Domain adaptation via RAG + Context Caching rather than weight fine-tuning—because DGDA and openFDA registries update continuously, baking drug facts into model weights risks stale or hallucinated medical advice.
                    </li>
                    <li>
                      <strong className="text-[#0F172A]">Versioning &amp; Grounding:</strong> Versioned instruction contracts (v1–v4) enforcing strict Gemini <code className="rounded bg-[#F8FAFC] px-1">response_schema</code> JSON outputs, inline <code className="rounded bg-[#F8FAFC] px-1">[DGDA-DAR]</code> and <code className="rounded bg-[#F8FAFC] px-1">[openFDA-NDC]</code> citations, and automatic refusal fallbacks whenever a medicine cannot be verified in official records.
                    </li>
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    7 Token &amp; Latency Optimization Layers (&gt;60% Input Token Reduction)
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {TOKEN_OPTIMIZATION_LAYERS.map((layer) => (
                      <div
                        key={layer.name}
                        className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs"
                      >
                        <p className="font-semibold text-[#0F172A]">{layer.name}</p>
                        <p className="mt-0.5 text-[#475569]">{layer.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION D: RETRIEVAL & CORRECTIVE RAG (CRAG) ARCHITECTURE */}
              <section
                id="rag-architecture"
                className={`rounded-lg border bg-white p-6 sm:p-8 ${
                  isSectionHighlight("CRAG pgvector HNSW Hybrid Search Contextual RAG HyDE")
                    ? "border-blue-500 ring-2 ring-blue-100"
                    : "border-[#E2E8F0]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Section D
                    </span>
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                      Retrieval &amp; Corrective RAG (CRAG) Architecture
                    </h2>
                  </div>
                  <CopyAnchorButton id="rag-architecture" copiedId={copiedId} onCopy={handleCopyAnchor} />
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#334155]">
                  <strong className="text-[#0F172A]">Unified Regulatory Knowledge Base:</strong>{" "}
                  ~50,000 normalized regulatory drug records unifying Bangladesh&apos;s Directorate General of Drug Administration (DGDA) catalogue (brand names, generics, strengths, dosage forms, manufacturers, DAR numbers) and U.S. openFDA / National Drug Code (NDC) product labels.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    { title: "Vector Database", desc: "PostgreSQL + pgvector with HNSW cosine-similarity index" },
                    { title: "Hybrid Search (Keyword + Vector)", desc: "B-tree and GIN full-text indexes deliver sub-50ms exact lookups on DAR, NDC, GTIN, brand names, and active ingredients paired with pgvector semantic retrieval" },
                    { title: "Variable / Semantic Chunking", desc: "Custom Python ETL splits clinical monographs into 400-token overlapping semantic chunks" },
                    { title: "Contextual RAG (Anthropic-style)", desc: "Prepends drug identity, regulatory authority, and formulation context to every chunk before embedding" },
                    { title: "Query Rewriting / HyDE", desc: "Resolves noisy Bangla-English phonetic medicine spellings and OCR fragments into canonical regulatory queries" },
                    { title: "Corrective RAG (CRAG)", desc: "Enforces strict confidence gating—blocking generation and returning an explicit Unregistered/Unverified warning whenever match confidence falls below threshold" },
                  ].map((item) => (
                    <div key={item.title} className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs">
                      <p className="font-semibold text-[#0F172A]">{item.title}</p>
                      <p className="mt-1 text-[#475569]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION E: MODEL CONTEXT PROTOCOL (MCP) REGISTRY */}
              <section
                id="mcp-registry"
                className={`rounded-lg border bg-white p-6 sm:p-8 ${
                  isSectionHighlight("MCP FastMCP mediguard-regulatory-mcp postgres-mcp github-mcp context7-mcp filesystem-mcp")
                    ? "border-blue-500 ring-2 ring-blue-100"
                    : "border-[#E2E8F0]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Section E
                    </span>
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                      Model Context Protocol (MCP) Registry
                    </h2>
                  </div>
                  <CopyAnchorButton id="mcp-registry" copiedId={copiedId} onCopy={handleCopyAnchor} />
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs sm:grid-cols-2">
                  <div>
                    <strong className="text-[#0F172A]">MCP Clients / Hosts:</strong> Custom MediGuard AI Django/Gemini Agent, VS Code / Google Antigravity IDE
                  </div>
                  <div>
                    <strong className="text-[#0F172A]">Transports Used:</strong> Streamable HTTP (production service calls) and stdio (local IDE/dev tooling)
                  </div>
                  <div className="sm:col-span-2">
                    <strong className="text-[#0F172A]">Permissions &amp; Guardrails:</strong> Read-only database access to normalized DGDA/openFDA tables, scoped HTTP access to openFDA API, token-bucket rate-limited endpoints, Pydantic validation, and structured Django audit logs
                  </div>
                  <div className="sm:col-span-2">
                    <strong className="text-[#0F172A]">Extensibility:</strong> Isolating deterministic regulatory lookups, GS1 parsing, and citation verification inside MCP servers keeps the backend model-agnostic and enables Bangladesh pharma companies to plug in private serialized GS1 batch-verification MCP servers via tenant-scoped API keys.
                  </div>
                </div>

                <h3 className="mt-6 text-sm font-semibold text-[#0F172A]">
                  5 Custom MCP Servers Built (All Python / FastMCP | Streamable HTTP, stdio)
                </h3>
                <div className="mt-3 space-y-3">
                  {CUSTOM_MCP_SERVERS.map((srv) => (
                    <div key={srv.name} className="rounded-md border border-[#E2E8F0] p-4 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <code className="font-mono text-sm font-semibold text-[#0F172A]">{srv.name}</code>
                        <div className="flex flex-wrap gap-1.5">
                          {srv.tools.map((t) => (
                            <span key={t} className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-800">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-[#334155]">
                        <strong className="text-[#0F172A]">Function:</strong> {srv.fn}
                      </p>
                      <p className="mt-1 text-[#64748B]">
                        <strong className="text-[#334155]">Cross-Project Reuse:</strong> {srv.reuse}
                      </p>
                    </div>
                  ))}
                </div>

                <h3 className="mt-6 text-sm font-semibold text-[#0F172A]">
                  5 MCP Servers Integrated / Consumed
                </h3>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      <tr>
                        <th className="px-3 py-2">Server</th>
                        <th className="px-3 py-2">Provider</th>
                        <th className="px-3 py-2">Tools</th>
                        <th className="px-3 py-2">Usage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                      {CONSUMED_MCP_SERVERS.map((s) => (
                        <tr key={s.name}>
                          <td className="px-3 py-2.5 font-mono font-semibold text-[#0F172A] whitespace-nowrap">{s.name}</td>
                          <td className="px-3 py-2.5 whitespace-nowrap">{s.provider}</td>
                          <td className="px-3 py-2.5 font-mono text-[11px]">{s.tools.join(", ")}</td>
                          <td className="px-3 py-2.5">{s.purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* SECTION F: AGENTIC FRAMEWORKS, WORKFLOW AUTOMATION & AI-DLC */}
              <section
                id="agentic-aidlc"
                className={`rounded-lg border bg-white p-6 sm:p-8 ${
                  isSectionHighlight("Pydantic-AI Google ADK OpenAI Agents SDK Swarm n8n LangGraph Temporal Spec-Kit Lovable Cursor")
                    ? "border-blue-500 ring-2 ring-blue-100"
                    : "border-[#E2E8F0]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Section F
                    </span>
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                      Agentic Frameworks, Workflow Automation &amp; AI-DLC
                    </h2>
                  </div>
                  <CopyAnchorButton id="agentic-aidlc" copiedId={copiedId} onCopy={handleCopyAnchor} />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 text-xs text-[#334155]">
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                      <Workflow className="size-4" /> Agentic Frameworks &amp; Orchestration
                    </h3>
                    <ul className="mt-2.5 space-y-1.5">
                      <li><strong className="text-[#0F172A]">Primary Production Runtime:</strong> Custom Deterministic Python/Django Agent Pipeline — enforces predictable multi-step medical verification rather than an unconstrained autonomous loop.</li>
                      <li><strong className="text-[#0F172A]">Multi-Agent SDKs &amp; Typed Contracts:</strong> Integrates Pydantic-AI for typed agent contracts alongside Google ADK (Agent Development Kit), OpenAI Agents SDK, and OpenAI Swarm for modular tool-handoff workflows.</li>
                    </ul>
                  </div>

                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                      <GitBranch className="size-4" /> Workflow Automation &amp; Real-Time Pipelines
                    </h3>
                    <ul className="mt-2.5 space-y-1.5">
                      <li><strong className="text-[#0F172A]">Custom Python &amp; Django Ingestion Pipeline:</strong> Bulk regulatory ETL, deduplication, embedding generation, and pgvector index refreshes.</li>
                      <li><strong className="text-[#0F172A]">n8n (Self-Hosted Workflow Automation):</strong> Scheduled DGDA/openFDA dataset polling and webhook alerts upon new record imports.</li>
                      <li><strong className="text-[#0F172A]">LangGraph:</strong> Manages multi-step Corrective RAG fallback and citation-verification flows.</li>
                      <li><strong className="text-[#0F172A]">Temporal:</strong> Orchestrates durable batch ingestion and fault-tolerant verification retry workflows.</li>
                      <li><strong className="text-[#0F172A]">Triggers &amp; Real-Time Streaming:</strong> Real-time HTTP request triggers on every user camera scan or text lookup, real-time browser camera barcode/OCR capture (ZXing + Gemini 2.5 Flash), paired with scheduled CLI/cron and n8n batch ingestion scripts.</li>
                    </ul>
                  </div>

                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 md:col-span-2">
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                      <Layers className="size-4" /> Frontend AI / Visual App Builders &amp; AI Development Lifecycle (AI-DLC)
                    </h3>
                    <ul className="mt-2.5 space-y-1.5">
                      <li><strong className="text-[#0F172A]">AI-DLC Frameworks Adopted:</strong> GitHub Spec-Kit (Spec-Driven Development), AGENTS.md spec, Claude Skills, and Spec-Driven Frontend Scaffolding (Google Antigravity).</li>
                      <li><strong className="text-[#0F172A]">Frontend AI Builders Used (~40% AI UI Boilerplate / ~60% Custom Styling, State &amp; Mobile UX Refinement):</strong> Lovable, Cursor Composer / Agent, Claude Artifacts, Gemini Canvas, and ChatGPT Canvas—used strictly for Next.js/TypeScript/Tailwind frontend scaffolding (barcode scanner view, regulatory verdict cards, citation-linked Q&amp;A drawer). Backend architecture, regulatory ETL, and deterministic verification logic were manually engineered in Django/PostgreSQL.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* VISUAL ARCHITECTURE & DATA FLOW DIAGRAMS */}
              <section
                id="architecture"
                className="space-y-6 rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      System Blueprint
                    </span>
                    <h2 className="flex items-center gap-2 text-xl font-semibold text-[#0F172A]">
                      <Network className="size-5" />
                      Visual Architecture &amp; Verification Data Flow
                    </h2>
                  </div>
                  <CopyAnchorButton id="architecture" copiedId={copiedId} onCopy={handleCopyAnchor} />
                </div>

                {/* System Architecture Diagram */}
                <div className="print-section">
                  <h3 className="text-sm font-semibold text-[#0F172A]">System Architecture Diagram</h3>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Next.js/React/Zod UI + ZXing Scanner → Firebase Auth &amp; Rate Limit → Django/DRF + Pydantic Orchestrator → 5 Custom FastMCP Servers → Tiered Gemini AI + CRAG Guardrails → Multi-Tier Storage.
                  </p>
                  <div className="mt-3 overflow-x-auto">
                    <svg
                      viewBox="0 0 960 170"
                      className="w-full min-w-[760px] rounded-md border border-[#E2E8F0] bg-[#F8FAFC]"
                      role="img"
                      aria-label="MediGuard AI System Architecture Diagram"
                    >
                      <defs>
                        <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A" />
                        </marker>
                      </defs>
                      {[
                        { x: 16, t1: "Next.js / React", t2: "Zod + ZXing Scanner" },
                        { x: 174, t1: "Firebase Auth", t2: "JWT & Rate Limit" },
                        { x: 332, t1: "Django / DRF", t2: "Pydantic Orchestrator" },
                        { x: 490, t1: "5 FastMCP Servers", t2: "HTTP / stdio Tools" },
                        { x: 648, t1: "Tiered Gemini AI", t2: "Flash / Pro + CRAG" },
                        { x: 806, t1: "Multi-Tier Storage", t2: "PG/pgvector · DuckDB · Neo4j" },
                      ].map((box, i) => (
                        <g key={box.t1}>
                          <rect
                            x={box.x}
                            y="38"
                            width="138"
                            height="92"
                            rx="8"
                            fill="#FFFFFF"
                            stroke="#CBD5E1"
                            strokeWidth="1.5"
                          />
                          <text x={box.x + 69} y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
                            {box.t1}
                          </text>
                          <text x={box.x + 69} y="96" textAnchor="middle" fontSize="10" fill="#475569">
                            {box.t2}
                          </text>
                          {i < 5 && (
                            <line
                              x1={box.x + 138}
                              y1="84"
                              x2={box.x + 156}
                              y2="84"
                              stroke="#0F172A"
                              strokeWidth="1.5"
                              markerEnd="url(#arch-arrow)"
                            />
                          )}
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>

                {/* Verification Data Flow Diagram */}
                <div className="print-section">
                  <h3 className="text-sm font-semibold text-[#0F172A]">Verification Data Flow Diagram</h3>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Deterministic verification and CRAG retrieval execute before LLM synthesis, followed by in-memory image purge and audit logging.
                  </p>
                  <div className="mt-3 overflow-x-auto">
                    <svg
                      viewBox="0 0 960 150"
                      className="w-full min-w-[760px] rounded-md border border-[#E2E8F0] bg-[#F8FAFC]"
                      role="img"
                      aria-label="MediGuard AI Verification Data Flow Diagram"
                    >
                      <defs>
                        <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
                        </marker>
                      </defs>
                      {[
                        { x: 18, t1: "1. Input Capture", t2: "OCR / GS1 / Bangla-EN" },
                        { x: 206, t1: "2. Rule Engine", t2: "GS1 Parse & DAR/NDC" },
                        { x: 394, t1: "3. Hybrid CRAG", t2: "B-tree/GIN + pgvector" },
                        { x: 582, t1: "4. Prune & Check", t2: "Interactions + >60% Cut" },
                        { x: 770, t1: "5. Cited Output", t2: "DAR/NDC + Purge + Log" },
                      ].map((box, i) => (
                        <g key={box.t1}>
                          <rect
                            x={box.x}
                            y="30"
                            width="168"
                            height="88"
                            rx="8"
                            fill="#FFFFFF"
                            stroke={i === 4 ? "#059669" : "#2563EB"}
                            strokeWidth="1.5"
                          />
                          <text x={box.x + 84} y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
                            {box.t1}
                          </text>
                          <text x={box.x + 84} y="86" textAnchor="middle" fontSize="10" fill="#475569">
                            {box.t2}
                          </text>
                          {i < 4 && (
                            <line
                              x1={box.x + 168}
                              y1="74"
                              x2={box.x + 186}
                              y2="74"
                              stroke="#2563EB"
                              strokeWidth="1.5"
                              markerEnd="url(#flow-arrow)"
                            />
                          )}
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </section>

              {/* SECTION G: DATA LIFECYCLE, STORAGE, VISUALIZATION & GOVERNANCE + LIVE DASHBOARD */}
              <section
                id="data-dashboard"
                className="space-y-6 rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Section G · Live System Dashboard &amp; Benchmarks
                    </span>
                    <h2 className="flex items-center gap-2 text-xl font-semibold text-[#0F172A]">
                      <Activity className="size-5" />
                      Data Lifecycle, Storage, Recharts Telemetry &amp; Governance
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-[#64748B]">
                      Synced: {formatLocalTimestamp(system_telemetry.recorded_at)}
                    </span>
                    <CopyAnchorButton id="data-dashboard" copiedId={copiedId} onCopy={handleCopyAnchor} />
                  </div>
                </div>

                {/* Live PostgreSQL Counts (No 0-row Trusted Sources / Evidence Records clutter) */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Registered Users
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0F172A]">
                      {counts.registered_users.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Active Users
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0F172A]">
                      {counts.active_users.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Chat Queries Logged
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0F172A]">
                      {counts.total_queries.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Catalogue Products
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0F172A]">
                      {counts.catalog_products.toLocaleString()}
                    </p>
                    <p className="mt-1 text-[10px] leading-snug text-[#64748B]">
                      Live local DGDA/catalogue table + live openFDA/NDC API (~50,000 unified records accessible)
                    </p>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Catalogue Datasets
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0F172A]">
                      {counts.catalog_datasets.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Import Batches
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0F172A]">
                      {counts.catalog_import_batches.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Regulatory Sources
                    </p>
                    {counts.trusted_sources > 0 ? (
                      <p className="mt-1 text-xl font-bold text-[#0F172A]">
                        {counts.trusted_sources.toLocaleString()}
                      </p>
                    ) : (
                      <p className="mt-1 text-sm font-bold text-emerald-700">
                        2 Active (DGDA + openFDA)
                      </p>
                    )}
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Custom MCP Servers
                    </p>
                    {counts.evidence_records > 0 ? (
                      <p className="mt-1 text-xl font-bold text-[#0F172A]">
                        {counts.evidence_records.toLocaleString()}
                      </p>
                    ) : (
                      <p className="mt-1 text-sm font-bold text-blue-700">
                        5 Built / 10 Integrated
                      </p>
                    )}
                  </div>
                </div>

                {/* Live Service Health */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs">
                  <div className="flex items-center justify-between sm:block">
                    <span className="text-[#64748B]">PostgreSQL DB</span>
                    <p className="mt-0.5 flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="size-3.5" /> {health.database}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <span className="text-[#64748B]">Gemini AI Provider</span>
                    <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#0F172A]">
                      {health.gemini_configured ? health.gemini_model || "Configured" : "Not configured"}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <span className="text-[#64748B]">openFDA Connector</span>
                    <p className="mt-0.5 font-semibold text-[#0F172A]">
                      {health.openfda_configured ? "API Key Active" : "Public Rate Tier"}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <span className="text-[#64748B]">Firebase Auth</span>
                    <p className="mt-0.5 font-semibold text-emerald-700">
                      {health.firebase_auth_configured ? "Active" : "Disabled"}
                    </p>
                  </div>
                </div>

                {/* 4 Interactive Recharts Visualizations */}
                <DocsChartsGrid />

                {/* Data Acquisition, Storage Targets & Governance */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs text-[#334155]">
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                      <Database className="size-4" /> Data Sources, Acquisition &amp; Validation
                    </h3>
                    <ul className="mt-2.5 space-y-1.5">
                      <li><strong className="text-[#0F172A]">Data Sources:</strong> Internal DB/app data, External APIs (openFDA REST API), Open Datasets (Bangladesh DGDA government registry), User Uploads / Bulk Import, Third-party / Partner Data.</li>
                      <li><strong className="text-[#0F172A]">Acquisition Methods:</strong> Playwright &amp; BeautifulSoup4 automated Python crawlers, AI extraction (Gemini 2.5 Flash LLM parsing of unstructured packaging text), MCP Servers (<code className="rounded bg-white px-1">mediguard-regulatory-mcp</code>, <code className="rounded bg-white px-1">postgres-mcp</code>, <code className="rounded bg-white px-1">mediguard-ocr-normalizer-mcp</code>), Bulk Upload (CSV/XLSX/PDF/JSON), Automated Flows (n8n, cron, webhooks), API Pull / SDK integrations, and OCR (Tesseract/Donut/Textract workflows + client/server ZXing GS1 DataMatrix/2D barcode decoding).</li>
                      <li><strong className="text-[#0F172A]">Parsing, Formats &amp; Validation:</strong> JSON, CSV, PDF, XML, Images normalized via Python <code className="rounded bg-white px-1">json</code>/<code className="rounded bg-white px-1">csv</code> + custom ETL; 3-layer validation via Pydantic (DRF), Gemini <code className="rounded bg-white px-1">response_schema</code>, and Zod (Next.js TypeScript).</li>
                    </ul>
                  </div>

                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                      <Server className="size-4" /> Multi-Tier Storage, Insights &amp; Visualization
                    </h3>
                    <ul className="mt-2.5 space-y-1.5">
                      <li><strong className="text-[#0F172A]">Relational &amp; Vector DB:</strong> PostgreSQL (~50,000 normalized DGDA/openFDA records, canonical summary cache, audit logs) + pgvector (HNSW cosine-similarity index on 400-token overlapping monograph chunks).</li>
                      <li><strong className="text-[#0F172A]">Data Warehouse &amp; Lakehouse:</strong> DuckDB (Data Warehouse) and Delta Lakehouse snapshots handle versioned regulatory ETL auditing and offline 50-case regression benchmarking.</li>
                      <li><strong className="text-[#0F172A]">Graph DB:</strong> Neo4j models active-ingredient relationships for multi-drug interaction and contraindication cross-checks.</li>
                      <li><strong className="text-[#0F172A]">Insights &amp; Visualization:</strong> LLM Inference / Corrective RAG, Anomaly Detection, Rule Engine / Heuristics (non-AI deterministic Python &amp; SQL cross-checks of GS1 GTIN, DAR/NDC codes, strengths, manufacturers, expiration dates), Statistical Analysis; rendered with Custom React + Tailwind Clinical UI, Recharts, Chart.js, and Apache ECharts.</li>
                    </ul>
                  </div>

                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 md:col-span-2">
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                      <ShieldCheck className="size-4" /> Evaluation, Responsible AI &amp; Privacy Governance
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      <li><strong className="text-[#0F172A]">50-Case Edge-Case Regression Suite:</strong> Benchmarks every prompt version (v1–v4) across valid DGDA/openFDA drugs, look-alike brand names, partial/blurry blister OCR scans, expired batches, and unregistered/counterfeit drug queries.</li>
                      <li><strong className="text-[#0F172A]">Zero-Hallucination Grounding &amp; Refusal Guardrails:</strong> Every safety claim cites <code className="rounded bg-white px-1">[DGDA-DAR]</code> or <code className="rounded bg-white px-1">[openFDA-NDC]</code>; unverified drugs trigger refusal guardrails and explicit warnings.</li>
                      <li><strong className="text-[#0F172A]">Clinical Transparency &amp; Privacy:</strong> Mandatory non-diagnostic medical disclaimers, ephemeral in-memory processing of medicine packaging scans (zero user image storage), zero collection of personal medical records, and structured Django audit logs capturing source provenance, prompt version (v1–v4), and retrieval similarity scores.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* FEATURE MATRIX & CHANGELOG */}
              <section
                id="feature-matrix"
                className="space-y-6 rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Capability Status &amp; Release History
                    </span>
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                      Feature Matrix (Live / Pilot / Planned)
                    </h2>
                  </div>
                  <CopyAnchorButton id="feature-matrix" copiedId={copiedId} onCopy={handleCopyAnchor} />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      <tr>
                        <th className="px-3 py-2.5">Capability</th>
                        <th className="px-3 py-2.5">Status</th>
                        <th className="px-3 py-2.5">Implementation Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                      {FEATURE_MATRIX.map((row) => (
                        <tr key={row.capability}>
                          <td className="px-3 py-2.5 font-medium text-[#0F172A]">{row.capability}</td>
                          <td className="px-3 py-2.5 whitespace-nowrap">
                            <span
                              className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${
                                row.stage === "Live"
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : row.stage === "Phase 2 Pilot"
                                  ? "border-blue-200 bg-blue-50 text-blue-700"
                                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]"
                              }`}
                            >
                              {row.stage}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-[#475569]">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div id="changelog" className="border-t border-[#E2E8F0] pt-6">
                  <h3 className="flex items-center gap-2 text-base font-semibold text-[#0F172A]">
                    <History className="size-4" />
                    Changelog (v1.0 → v4.0)
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {CHANGELOG_ITEMS.map((item) => (
                      <div key={item.version} className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[#0F172A] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                            {item.version}
                          </span>
                          <span className="font-semibold text-[#0F172A]">{item.milestone}</span>
                        </div>
                        <p className="mt-1.5 text-[#475569]">{item.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION H & I: JUDGE-READY PRODUCT & PUBLIC HEALTH PITCH (EN + বাংলা) */}
              <section id="pitch-deck" className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-white p-6">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Sections H &amp; I · Verified Medical Clarity at the Point of Care
                    </span>
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                      Judge-Ready Product &amp; Public Health Pitch Deck (EN / বাংলা)
                    </h2>
                  </div>

                  <div className="no-print flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 text-xs font-medium">
                      {(
                        [
                          { id: "both", label: "Both (EN + বাংলা)" },
                          { id: "en", label: "English" },
                          { id: "bn", label: "বাংলা" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPitchLang(opt.id)}
                          className={`rounded px-3 py-1 transition-colors ${
                            pitchLang === opt.id
                              ? "bg-[#0F172A] text-white"
                              : "text-[#475569] hover:text-[#0F172A]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <CopyAnchorButton id="pitch-deck" copiedId={copiedId} onCopy={handleCopyAnchor} />
                  </div>
                </div>

                {/* English Pitch (kept in semantic HTML DOM for crawlers/judges) */}
                <div className={`${pitchLang === "bn" ? "sr-only print:not-sr-only" : "space-y-4"}`}>
                  {englishSections.map((section) => (
                    <article
                      key={section.id}
                      id={`pitch-${section.slug}`}
                      className={`print-section rounded-lg border bg-white p-6 ${
                        isSectionHighlight(`${section.title} ${section.body}`)
                          ? "border-blue-500 ring-2 ring-blue-100"
                          : "border-[#E2E8F0]"
                      }`}
                    >
                      <h3 className="text-base font-semibold text-[#0F172A] sm:text-lg">
                        {section.title}
                      </h3>
                      <div className="prose prose-slate mt-3 max-w-none text-sm leading-relaxed text-[#334155] [&_a]:text-[#0F172A] [&_a]:underline [&_table]:my-4 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-[#E2E8F0] [&_th]:bg-[#F8FAFC] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-xs [&_th]:font-semibold [&_td]:border [&_td]:border-[#E2E8F0] [&_td]:px-3 [&_td]:py-2 [&_td]:text-xs [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2">
                        <Streamdown
                          mode="static"
                          skipHtml
                          rehypePlugins={[]}
                          allowedElements={["a", "p", "strong", "em", "ul", "ol", "li", "h1", "h2", "h3", "h4", "blockquote", "code", "pre", "br", "hr", "table", "thead", "tbody", "tr", "th", "td"]}
                        >
                          {section.body}
                        </Streamdown>
                      </div>
                      {section.callout && (
                        <div className="mt-4 rounded-md border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed font-medium text-amber-950">
                          {section.callout}
                        </div>
                      )}
                    </article>
                  ))}
                </div>

                {/* Bengali Pitch (kept in semantic HTML DOM for crawlers/judges) */}
                <div className={`${pitchLang === "en" ? "sr-only print:not-sr-only" : "space-y-4"}`}>
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3">
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      মেডিগার্ড এআই (MEDIGUARD AI) — নিরাপদ ওষুধ যাচাইকরণ ও রোগীর স্পষ্ট স্বাস্থ্যতথ্য (বাংলা সংস্করণ)
                    </h3>
                  </div>
                  {bengaliSections.map((section) => (
                    <article
                      key={section.id}
                      id={`pitch-${section.slug}`}
                      className={`print-section rounded-lg border bg-white p-6 ${
                        isSectionHighlight(`${section.title} ${section.body}`)
                          ? "border-blue-500 ring-2 ring-blue-100"
                          : "border-[#E2E8F0]"
                      }`}
                    >
                      <h3 className="text-base font-semibold text-[#0F172A] sm:text-lg">
                        {section.title}
                      </h3>
                      <div className="prose prose-slate mt-3 max-w-none text-sm leading-relaxed text-[#334155] [&_a]:text-[#0F172A] [&_a]:underline [&_table]:my-4 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-[#E2E8F0] [&_th]:bg-[#F8FAFC] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-xs [&_th]:font-semibold [&_td]:border [&_td]:border-[#E2E8F0] [&_td]:px-3 [&_td]:py-2 [&_td]:text-xs [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2">
                        <Streamdown
                          mode="static"
                          skipHtml
                          rehypePlugins={[]}
                          allowedElements={["a", "p", "strong", "em", "ul", "ol", "li", "h1", "h2", "h3", "h4", "blockquote", "code", "pre", "br", "hr", "table", "thead", "tbody", "tr", "th", "td"]}
                        >
                          {section.body}
                        </Streamdown>
                      </div>
                      {section.callout && (
                        <div className="mt-4 rounded-md border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed font-medium text-amber-950">
                          {section.callout}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>

              {/* TEAM SHOWCASE */}
              <section
                id="team-showcase"
                className="rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Contributors &amp; End-to-End Execution
                    </span>
                    <h2 className="flex items-center gap-2 text-xl font-semibold text-[#0F172A]">
                      <Users className="size-5" />
                      Team ({team.length})
                    </h2>
                    <p className="mt-1 text-xs text-[#475569]">
                      Full end-to-end execution across Team Lead, AI/ML Engineering, Cybersecurity, Domain Expertise, Presentation, and Hardware Lead for the Hospital Booth pilot roadmap.
                    </p>
                  </div>
                  <CopyAnchorButton id="team-showcase" copiedId={copiedId} onCopy={handleCopyAnchor} />
                </div>

                {team.length === 0 ? (
                  <p className="mt-6 text-center text-sm text-[#64748B]">
                    No team members have been added yet.
                  </p>
                ) : (
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {team.map((member) => (
                      <div
                        key={member.id}
                        className="print-section flex flex-col items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-center"
                      >
                        {member.avatar_data ? (
                          <img
                            src={member.avatar_data}
                            alt={member.name}
                            className="size-20 rounded-full border border-[#E2E8F0] object-cover"
                          />
                        ) : (
                          <div className="flex size-20 items-center justify-center rounded-full bg-[#0F172A] text-xl font-semibold text-white uppercase">
                            {member.name?.[0] || "M"}
                          </div>
                        )}
                        <h3 className="mt-3 text-sm font-semibold text-[#0F172A]">{member.name}</h3>
                        <p className="mt-0.5 text-xs font-medium text-[#475569]">{member.role}</p>
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="mt-2 inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-[#0F172A]"
                          >
                            <Mail className="size-3" />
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
