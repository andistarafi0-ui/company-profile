"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/about", label: "Tentang" },
    { href: "/services", label: "Layanan" },
    { href: "/pricing", label: "Harga" },
    { href: "/contact", label: "Kontak" },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-xl shadow-lg sticky top-0 z-50 border-b border-slate-100">
      <nav className="container-custom flex items-center justify-between py-5">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:shadow-lg transition-shadow">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <div>
            <div className="text-xl font-bold text-slate-900">Alfitara</div>
            <div className="text-xs text-blue-600 font-semibold">Jaya</div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-slate-700 hover:text-blue-600 transition-colors font-medium relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a href="tel:+62811760107" className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow font-semibold">
            Hubungi Kami
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span
            className={`h-1 w-6 bg-slate-900 rounded transition-all ${
              isOpen ? "rotate-45 translate-y-2.5" : ""
            }`}
          />
          <span
            className={`h-1 w-6 bg-slate-900 rounded transition-all ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-1 w-6 bg-slate-900 rounded transition-all ${
              isOpen ? "-rotate-45 -translate-y-2.5" : ""
            }`}
          />
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 md:hidden shadow-xl">
            <ul className="flex flex-col gap-2 p-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block px-4 py-2.5 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium rounded-lg"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="block px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
