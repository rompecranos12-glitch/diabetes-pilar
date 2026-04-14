"use client";
import Image from "next/image";
import { Phone, Clock, MapPin, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative h-[600px] md:h-[870px] w-full flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <Image
            src="/hero-family.png"
            alt="Familia feliz y saludable"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-[#0085d5]/50 to-transparent" />
        
        <div className="relative container mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-8 tracking-tighter">
              Te ayudamos a tomar el <span className="text-[#33d4ff]">control</span> de tu diabetes
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-lg font-medium">
              Atención médica integral y personalizada desde la zona norte del GBA.
            </p>
            <a 
              href="https://wa.me/5491112345678"
              className="inline-flex items-center gap-2 bg-[#0085d5] text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:scale-95 border-b-4 border-blue-700"
            >
              <MessageCircle className="w-5 h-5" />
              Sacar Turno Online
            </a>
          </div>
        </div>
      </section>

      {/* 2. Quick Info Cards */}
      <section className="relative -mt-16 z-20 container mx-auto px-4 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white p-8 rounded-xl shadow-[0_8px_32px_rgba(27,28,28,0.06)] border-b-4 border-[#0085d5] hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4 mb-4 text-[#0085d5]">
              <Phone className="w-8 h-8" />
              <h3 className="font-bold text-xl text-slate-800">Turnos</h3>
            </div>
            <p className="text-slate-600 font-medium mb-1">WhatsApp: +54 9 11 2188-1818</p>
            <p className="text-slate-600 font-medium">Llamadas: +54 11 2470-8777</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-[0_8px_32px_rgba(27,28,28,0.06)] border-b-4 border-[#0085d5] hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4 mb-4 text-[#0085d5]">
              <Clock className="w-8 h-8" />
              <h3 className="font-bold text-xl text-slate-800">Horarios</h3>
            </div>
            <p className="text-slate-600 font-medium mb-1">Lun - Vie: 08:00 a 20:00</p>
            <p className="text-slate-600 font-medium tracking-tight">Sábados: 09:00 a 13:00</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-[0_8px_32px_rgba(27,28,28,0.06)] border-b-4 border-[#0085d5] hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4 mb-4 text-[#0085d5]">
              <MapPin className="w-8 h-8" />
              <h3 className="font-bold text-xl text-slate-800">Dirección</h3>
            </div>
            <p className="text-slate-600 font-medium mb-1"><span className="font-bold">San Miguel:</span> Ítalo 1894 Piso 2</p>
            <p className="text-slate-600 font-medium"><span className="font-bold">Pilar:</span> Víctor Vergani 575</p>
          </div>

        </div>

        {/* Banner de Particulares integrado al estilo limpio */}
        <div className="max-w-4xl mx-auto mt-6">
          <div className="bg-slate-50 rounded-xl px-6 py-4 text-center border-l-4 border-[#6B9B37] shadow-sm">
            <p className="text-sm font-semibold">
              <span className="text-[#6B9B37]">PARTICULARES:</span>{" "}
              <span className="text-slate-600">
                Arancel hospitalario - Consultar por Obras Sociales y Prepagas
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
