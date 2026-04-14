"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre Nosotros", href: "#nosotros" },
  { label: "Endocrinología", href: "#endocrinologia" },
  { label: "División Diabetes", href: "#diabetes" },
  { label: "Club Nutridia", href: "#club" },
  { label: "Contacto", href: "#contacto" },
  { label: "Noticias", href: "#noticias" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 shadow-[0_8px_32px_rgba(27,28,28,0.1)] h-20 px-4 md:px-8 flex justify-between items-center" style={{ backgroundColor: '#0085d5' }}>
      <div className="flex items-center gap-8">
        <Link href="/" className="flex shrink-0 items-center bg-white p-2 rounded-lg shadow-sm">
          <Image
            src="/logo-centro-medico.png"
            alt="Centro Médico Diabetes Pilar"
            width={160}
            height={40}
            className="object-contain" 
          />
        </Link>
        <div className="hidden xl:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/90 hover:text-white font-medium text-sm tracking-tight transition-all duration-200 hover:opacity-80"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <a
          href="tel:+541148461684"
          className="hidden lg:flex items-center gap-2 text-white/90 hover:text-white text-sm transition-colors"
        >
          <Phone className="w-5 h-5" />
          <span className="font-semibold">4846-1684</span>
        </a>
        <a
          href="https://wa.me/5491112345678"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center p-2 rounded-full hover:bg-white/10 transition-colors group"
        >
          <MessageCircle className="w-6 h-6 text-white group-hover:scale-105 transition-transform" />
        </a>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full xl:hidden border-t border-white/10 shadow-lg" style={{ backgroundColor: '#0085d5' }}>
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-white/85 hover:text-white hover:bg-white/10 px-4 py-3 rounded-lg transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
