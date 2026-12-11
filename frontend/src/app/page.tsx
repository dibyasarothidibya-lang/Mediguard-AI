import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import {
  ShieldCheck,
  QrCode,
  ScanText,
  Database,
  HeartPulse,
  ArrowRight,
  AlertTriangle,
  FileCheck,
  Zap,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1D1F23]">
      <Navbar />

      {/* Hero Section: Pure white, left-aligned, generous whitespace */}
      <section className="border-b border-[#DCDFE4] bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1D1F23] sm:text-[48px] lg:text-[54px]">
              Verify Your Medicines.
              <br />
              Stay Safer Every Day.
            </h1>

            <p className="mt-6 text-[16px] leading-[1.6] text-[#3B4049]">
              Multi-source evidence platform combining GS1 DataMatrix barcode decoding, a DGDA-aligned local catalogue, and openFDA retrieval to support safer medicine verification.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E293B]"
              >
                <span>Chat</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/howitworks"
                className="inline-flex items-center gap-2 rounded-md border border-[#DCDFE4] bg-white px-5 py-2.5 text-sm font-medium text-[#1D1F23] hover:border-[#0F172A] transition-colors duration-150 hover:bg-[#F8F9FA]"
              >
                See How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Telemetry & Evidence Pipeline Band */}
      <section className="border-b border-[#DCDFE4] bg-[#F8F9FA] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 transition-colors duration-150 hover:border-[#B8BEC8]">
              <Database className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                MULTI-SOURCE
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                Registry Coverage
              </p>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                DGDA-aligned local medicine records and openFDA public datasets
              </p>
            </div>

            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 transition-colors duration-150 hover:border-[#B8BEC8]">
              <Zap className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                FAST LOOKUP
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                Optimized medicine search, matching, and registry retrieval
              </p>
            </div>

            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 transition-colors duration-150 hover:border-[#B8BEC8]">
              <ShieldCheck className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                3-TIER
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                Medicine information, packaging analysis, and registry-based verification
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-lg border border-[#DCDFE4] bg-white px-6 py-4 sm:flex-row sm:items-center">
            <div className="text-xs leading-relaxed text-[#3B4049]">
              <strong className="font-semibold text-[#1D1F23]">Evidence-Grounded AI:</strong>{" "}
              Responses use retrieved medicine records and trusted source data where available.{" "}
              <span className="text-[#6B7280]">Automated outputs may still be incorrect.</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#6B7280]">
              <span>DGDA-Aligned Catalogue</span>
              <span>openFDA Live Connector</span>
              <span>GS1 DataMatrix &amp; Barcode</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Medication Safety Tools
            </p>
            <h2 className="mt-2 text-[26px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#1D1F23] sm:text-[34px]">
              Built to Support Safer Medicine Verification
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#3B4049]">
              From barcode parsing to evidence-grounded medicine explanations, MediGuard provides structured support for medicine transparency.
            </p>
            <Link
              href="/features"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A] underline underline-offset-4 transition-colors duration-150 hover:text-[#334155]"
            >
              <span>View full feature specifications</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 sm:p-8 transition-colors duration-150 hover:border-[#B8BEC8]">
              <QrCode className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                GS1 DataMatrix Scanning
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                Extracts GTIN, lot/batch numbers, serial numbers, and expiration dates across 2D DataMatrix and QR standards directly in the browser.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 sm:p-8 transition-colors duration-150 hover:border-[#B8BEC8]">
              <ScanText className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                Packaging OCR &amp; Anomaly Vision
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                Optical character recognition isolates brand names, active ingredients, dosage strengths, and regulatory registration numbers from foil blister packs.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 sm:p-8 transition-colors duration-150 hover:border-[#B8BEC8]">
              <Database className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                Regulatory Database Sync
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                Live verification against DGDA (Directorate General of Drug Administration) gazettes and the US FDA National Drug Code Directory.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 sm:p-8 transition-colors duration-150 hover:border-[#B8BEC8]">
              <AlertTriangle className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                Packaging &amp; Label Verification
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                Cross-references packaging details, manufacturer names, and active ingredients against structured pharmaceutical records.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 sm:p-8 transition-colors duration-150 hover:border-[#B8BEC8]">
              <HeartPulse className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                Active Ingredient &amp; Safety Guidance
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                Retrieves official openFDA drug label warnings, contraindications, and active ingredient details to support informed review.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-lg border border-[#DCDFE4] bg-white p-7 sm:p-8 transition-colors duration-150 hover:border-[#B8BEC8]">
              <FileCheck className="size-8 text-[#0F172A]" strokeWidth={1.5} />
              <h3 className="mt-6 text-[18px] font-semibold text-[#1D1F23]">
                Plain-Language Patient Guide
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#3B4049]">
                Converts dense pharmacological documentation into readable summaries with dosage directions, storage rules, and side effects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
