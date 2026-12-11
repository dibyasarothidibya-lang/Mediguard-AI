import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#DCDFE4] bg-[#F8F9FA]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo-icon.png"
                alt="MediGuard AI Logo"
                width={32}
                height={32}
                className="size-8 object-contain"
              />
              <span className="text-base font-semibold tracking-tight text-[#1D1F23]">
                MediGuard<span className="text-[#0F172A]"> AI</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#3B4049]">
              Multi-source optical verification and clinical intelligence platform built to verify pharmaceutical authenticity and protect patient well-being.
            </p>
          </div>

          {/* Col 2: Platform Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1D1F23]">
              Platform
            </h4>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link
                  href="/features"
                  className="text-[#3B4049] transition-colors duration-150 hover:text-[#1D1F23]"
                >
                  Features &amp; Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/howitworks"
                  className="text-[#3B4049] transition-colors duration-150 hover:text-[#1D1F23]"
                >
                  Verification Pipeline
                </Link>
              </li>
              <li>
                <Link
                  href="/chat"
                  className="text-[#3B4049] transition-colors duration-150 hover:text-[#1D1F23]"
                >
                  AI Medicine Assistant
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#3B4049] transition-colors duration-150 hover:text-[#1D1F23]"
                >
                  About &amp; Safety Notice
                </Link>
              </li>
              <li>
                <Link
                  href="/docs"
                  className="text-[#3B4049] transition-colors duration-150 hover:text-[#1D1F23]"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="font-medium text-[#0F172A] underline underline-offset-2 transition-colors duration-150 hover:text-[#334155]"
                >
                  Admin Audit Cockpit
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Evidence Sources */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1D1F23]">
              Evidence Sources
            </h4>
            <ul className="mt-4 space-y-2 text-xs text-[#3B4049]">
              <li>openFDA Drug Label API (Live)</li>
              <li>DGDA-Aligned Local Catalogue</li>
              <li>GS1 DataMatrix &amp; 2D Barcodes</li>
              <li>Controlled Citation Integrity</li>
              <li>Extensible Source Adapters</li>
            </ul>
          </div>

          {/* Col 4: Safety & Emergency */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1D1F23]">
              Medical Disclaimer
            </h4>
            <p className="mt-4 text-xs leading-relaxed text-[#3B4049]">
              MediGuard is an educational verification prototype. It does not provide medical diagnosis or replace licensed physicians or pharmacists.
            </p>
            <div className="mt-4 rounded-md border border-[#DCDFE4] bg-white p-3 text-[11px] leading-relaxed text-[#3B4049]">
              In a medical emergency or adverse reaction, immediately call your local emergency hotline.
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#DCDFE4] pt-6 sm:flex-row">
          <p className="text-xs text-[#6B7280]">
            &copy; {new Date().getFullYear()} MediGuard AI. Developed by Dibya Sarothi Simanta.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#6B7280]">
            <Link
              href="/about"
              className="transition-colors duration-150 hover:text-[#1D1F23]"
            >
              Terms &amp; Disclaimers
            </Link>
            <span>&middot;</span>
            <a
              href="https://github.com/dibyasarothidibya-lang/Mediguard-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[#1D1F23]"
            >
              GitHub Repository <ExternalLink className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
