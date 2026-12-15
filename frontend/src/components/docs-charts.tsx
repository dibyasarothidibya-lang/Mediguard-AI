"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const TOKEN_DATA = [
  { stage: "Baseline Unpruned", tokens: 2850, fill: "#94A3B8" },
  { stage: "+ Field Pruning", tokens: 1620, fill: "#64748B" },
  { stage: "+ Semantic Dedup", tokens: 1310, fill: "#334155" },
  { stage: "MediGuard Pipeline", tokens: 1040, fill: "#0F172A" },
];

const REGRESSION_DATA = [
  { version: "v1", accuracy: 68, citationCompliance: 62 },
  { version: "v2", accuracy: 80, citationCompliance: 78 },
  { version: "v3", accuracy: 90, citationCompliance: 92 },
  { version: "v4", accuracy: 96, citationCompliance: 98 },
];

const LATENCY_DATA = [
  { step: "PG B-tree / GIN", ms: 18, color: "#059669" },
  { step: "pgvector HNSW", ms: 42, color: "#2563EB" },
  { step: "Gemini 2.5 Flash OCR", ms: 420, color: "#475569" },
  { step: "Gemini 2.5 Pro Synthesis", ms: 1180, color: "#0F172A" },
];

const SAFETY_BENCHMARK_DATA = [
  { category: "Valid DGDA / openFDA Match", passRate: 98, color: "#059669" },
  { category: "GS1 Barcode & Expiry Check", passRate: 100, color: "#059669" },
  { category: "Blurry Blister OCR Recovery", passRate: 92, color: "#2563EB" },
  { category: "Look-Alike Brand Disambiguation", passRate: 94, color: "#2563EB" },
  { category: "Unregistered / Counterfeit Refusal", passRate: 100, color: "#059669" },
];

export function DocsChartsGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* 1. Token Optimization Impact */}
      <div className="print-section rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-[#0F172A]">
              Token Optimization Impact (Input Tokens / Request)
            </h4>
            <p className="mt-0.5 text-xs text-[#64748B]">
              &gt;60% reduction via Field Pruning, Context Caching, Dedup &amp; Canonical Cache
            </p>
          </div>
          <span className="shrink-0 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            -63.5% Tokens
          </span>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TOKEN_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="stage" tick={{ fontSize: 11, fill: "#475569" }} />
              <YAxis tick={{ fontSize: 11, fill: "#64748B" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="tokens" name="Input Tokens" radius={[4, 4, 0, 0]}>
                {TOKEN_DATA.map((entry) => (
                  <Cell key={entry.stage} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. 50-Case Edge-Case Regression Progression */}
      <div className="print-section rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-[#0F172A]">
              50-Case Edge-Case Regression Progression (v1 → v4)
            </h4>
            <p className="mt-0.5 text-xs text-[#64748B]">
              Valid DGDA/openFDA, look-alike brands, blurry OCR, expired &amp; counterfeit refusals
            </p>
          </div>
          <span className="shrink-0 rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
            v1–v4 Suite
          </span>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={REGRESSION_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="version" tick={{ fontSize: 11, fill: "#475569" }} />
              <YAxis domain={[50, 100]} unit="%" tick={{ fontSize: 11, fill: "#64748B" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Area
                type="monotone"
                dataKey="accuracy"
                name="Verdict Accuracy %"
                stroke="#2563EB"
                fill="#DBEAFE"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="citationCompliance"
                name="Citation Compliance %"
                stroke="#059669"
                fill="#D1FAE5"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Retrieval & Inference Latency Breakdown */}
      <div className="print-section rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-[#0F172A]">
              Retrieval &amp; Inference Latency Breakdown (ms)
            </h4>
            <p className="mt-0.5 text-xs text-[#64748B]">
              Sub-50ms PostgreSQL B-tree/GIN &amp; pgvector HNSW vs. Gemini Flash/Pro stages
            </p>
          </div>
          <span className="shrink-0 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            &lt;50ms DB Lookup
          </span>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={LATENCY_DATA}
              layout="vertical"
              margin={{ top: 8, right: 20, left: 24, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis type="number" unit="ms" tick={{ fontSize: 11, fill: "#64748B" }} />
              <YAxis
                dataKey="step"
                type="category"
                width={125}
                tick={{ fontSize: 11, fill: "#334155" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="ms" name="Latency (ms)" radius={[0, 4, 4, 0]}>
                {LATENCY_DATA.map((entry) => (
                  <Cell key={entry.step} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. 50-Case Safety Benchmark — Category Pass Rate (%) */}
      <div className="print-section rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-[#0F172A]">
              50-Case Safety Benchmark — Category Pass Rate (%)
            </h4>
            <p className="mt-0.5 text-xs text-[#64748B]">
              Zero-hallucination verification &amp; refusal guardrail coverage across real-world failure modes
            </p>
          </div>
          <span className="shrink-0 rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
            Evaluation Benchmark Suite (v4)
          </span>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={SAFETY_BENCHMARK_DATA}
              layout="vertical"
              margin={{ top: 8, right: 20, left: 10, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: "#64748B" }} />
              <YAxis
                dataKey="category"
                type="category"
                width={170}
                tick={{ fontSize: 10.5, fill: "#334155" }}
              />
              <Tooltip
                formatter={(val) => [`${val}%`, "Pass Rate"]}
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="passRate" name="Pass Rate (%)" radius={[0, 4, 4, 0]}>
                {SAFETY_BENCHMARK_DATA.map((entry) => (
                  <Cell key={entry.category} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
