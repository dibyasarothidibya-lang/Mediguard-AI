"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import Image from "next/image";
import { Menu, X, ArrowRight, LogOut } from "lucide-react";

const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/howitworks", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/docs", label: "Docs" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      // Sign-out error fallback
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#DCDFE4] bg-white print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 outline-none">
          <Image
            src="/logo-icon.png"
            alt="MediGuard AI Logo"
            width={34}
            height={34}
            priority
            className="size-8.5 object-contain"
          />
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold tracking-tight text-[#1D1F23]">
              MediGuard<span className="text-[#0F172A]"> AI</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider text-[#6B7280] uppercase">
              Pharma Safety Engine
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors duration-150 ${
                  isActive
                    ? "font-semibold text-[#0F172A]"
                    : "font-medium text-[#3B4049] hover:text-[#1D1F23]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="hidden sm:flex items-center gap-2.5">
              <Link
                href="/chat"
                className="flex items-center gap-2 rounded-md border border-[#DCDFE4] bg-white px-3 py-1.5 text-xs font-medium text-[#1D1F23] transition-colors duration-150 hover:border-[#B8BEC8] hover:bg-[#F8F9FA]"
                title="Go to Chat"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-[#1D1F23] text-[10px] font-semibold text-white uppercase">
                  {user.displayName?.[0] || user.email?.[0] || "U"}
                </span>
                <span className="max-w-[110px] truncate">
                  {user.displayName || user.email?.split("@")[0] || "Account"}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DCDFE4] bg-white px-3 py-1.5 text-xs font-medium text-[#3B4049] transition-colors duration-150 hover:border-[#B8BEC8] hover:bg-[#F8F9FA] hover:text-[#1D1F23]"
                title="Sign Out"
              >
                <LogOut className="size-3.5" />
                <span>Sign Out</span>
              </button>

              <Link
                href="/chat"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E293B]"
              >
                <span>Launch Assistant</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2.5">
              <Link
                href="/login"
                className="rounded-md border border-[#DCDFE4] bg-white px-4 py-2 text-sm font-medium text-[#1D1F23] hover:border-[#0F172A] transition-colors duration-150 hover:bg-[#F8F9FA]"
              >
                Sign In
              </Link>
              <Link
                href="/login?redirect=/chat&required=true"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E293B]"
              >
                <span>Launch Assistant</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          )}

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-[#DCDFE4] text-[#3B4049] transition-colors duration-150 hover:border-[#B8BEC8] hover:text-[#1D1F23] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-b border-[#DCDFE4] bg-white px-4 py-5 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                  pathname === link.href
                    ? "bg-[#F8F9FA] font-semibold text-[#0F172A]"
                    : "text-[#3B4049] hover:bg-[#F8F9FA] hover:text-[#1D1F23]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <div className="mt-2 flex flex-col gap-2 border-t border-[#DCDFE4] pt-3">
                <div className="flex items-center justify-between px-1 py-1">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#1D1F23] text-xs font-semibold text-white uppercase">
                      {user.displayName?.[0] || user.email?.[0] || "U"}
                    </span>
                    <span className="max-w-[180px] truncate text-sm font-medium text-[#1D1F23]">
                      {user.displayName || user.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex items-center gap-1 text-xs font-medium text-[#3B4049] hover:text-[#1D1F23]"
                  >
                    <LogOut className="size-3.5" /> Sign Out
                  </button>
                </div>
                <Link
                  href="/chat"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-md bg-[#0F172A] py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E293B]"
                >
                  Launch Assistant
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ) : (
              <div className="mt-2 flex flex-col gap-2 border-t border-[#DCDFE4] pt-3">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md border border-[#DCDFE4] bg-white py-2.5 text-center text-sm font-medium text-[#1D1F23] hover:border-[#0F172A] transition-colors duration-150 hover:bg-[#F8F9FA]"
                >
                  Sign In / Create Account
                </Link>
                <Link
                  href="/login?redirect=/chat&required=true"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-md bg-[#0F172A] py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E293B]"
                >
                  Launch Assistant
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
