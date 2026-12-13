"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, House } from "lucide-react";

const links = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Harga", href: "/harga" },
  { label: "Cara Pesan", href: "/cara-pesan" },
  { label: "Tentang Kami", href: "/tentang" },
  { label: "Kontak", href: "/kontak" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="rounded-xl bg-green-600 p-2 text-white">
            <House size={25} />
          </span>
          <span className="text-xl font-extrabold text-green-800">
            Bersih<span className="text-green-500">Rumah</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-green-600"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/mitra/login"
            className="rounded-full border border-green-600 px-5 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
          >
            Login Mitra
          </Link>

          <Link
            href="/pesan"
            className="rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
          >
            Pesan Sekarang
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-green-800 lg:hidden"
          aria-label="Buka menu navigasi"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-green-100 bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-gray-700 hover:text-green-600"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/mitra/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-green-600 px-5 py-3 text-center font-bold text-green-700"
            >
              Login Mitra
            </Link>

            <Link
              href="/pesan"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-green-600 px-5 py-3 text-center font-bold text-white"
            >
              Pesan Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
