"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const TABS = [
  { href: "/", label: "Home" },
  { href: "/profiles", label: "Profiles" },
  { href: "/pathfinder", label: "Pathfinder" },
  { href: "/talent", label: "Talent Shaping" },
  { href: "/leadership", label: "Leadership" },
  { href: "/outcome", label: "Outcome Engine" },
  { href: "/employer", label: "Employer View" },
  { href: "/approach", label: "Approach" },
];

const LANGS = ["EN", "हिं", "मरा", "ಕನ್"];

export default function Header() {
  const pathname = usePathname();
  const [activeLang, setActiveLang] = useState("EN");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{ background: "#0B2E4F", position: "sticky", top: 0, zIndex: 50 }}
      className="shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 min-h-[62px] flex-wrap py-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 7,
                background: "linear-gradient(135deg,#2EC4B6,#0f9e90)",
                position: "relative",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 7,
                  top: 7,
                  width: 14,
                  height: 14,
                  border: "3px solid #06324a",
                  borderRadius: "50%",
                  borderRightColor: "transparent",
                  transform: "rotate(35deg)",
                }}
              />
            </div>
            <span
              style={{ color: "#fff", fontWeight: 700, fontSize: 17 }}
              className="whitespace-nowrap"
            >
              TrustedNextStep
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-1 ml-auto flex-wrap">
            {TABS.map((t) => {
              const isActive =
                t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  style={{
                    background: isActive ? "#2EC4B6" : "transparent",
                    color: isActive ? "#0B2E4F" : "#cfe6ea",
                    border: "none",
                    padding: "7px 11px",
                    borderRadius: 8,
                    fontWeight: 600,
                    fontSize: 13,
                    textDecoration: "none",
                    transition: "background 0.15s",
                  }}
                  className="hover:bg-white/10"
                >
                  {t.label}
                </Link>
              );
            })}
          </nav>

          {/* Language selector */}
          <div
            className="flex gap-1 rounded-lg p-1 ml-2"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setActiveLang(l)}
                style={{
                  background: activeLang === l ? "#fff" : "transparent",
                  color: activeLang === l ? "#0B2E4F" : "#cfe6ea",
                  border: "none",
                  padding: "4px 7px",
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: activeLang === l ? 700 : 400,
                  cursor: "pointer",
                }}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden ml-2"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "transparent", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-3 flex flex-col gap-1">
            {TABS.map((t) => {
              const isActive =
                t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    background: isActive ? "#2EC4B6" : "rgba(255,255,255,0.05)",
                    color: isActive ? "#0B2E4F" : "#cfe6ea",
                    padding: "10px 14px",
                    borderRadius: 8,
                    fontWeight: 600,
                    fontSize: 14,
                    textDecoration: "none",
                  }}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
