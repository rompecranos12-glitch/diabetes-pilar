"use client";
import Image from "next/image";
import { Percent, CalendarCheck, Gift } from "lucide-react";

const nutridiaItems = [
  {
    icon: <Percent className="w-8 h-8 text-white mb-6" />,
    title: "Descuentos en Farmacias",
    description: "Hasta un 40% off en toda la red farmacéutica local adherida. Beneficios exclusivos en medicamentos preventivos.",
  },
  {
    icon: <CalendarCheck className="w-8 h-8 text-white mb-6" />,
    title: "Atención Prioritaria",
    description: "Overbooking habilitado y agenda preferencial. Acceso a turnos rápidos y trato diferencial exclusivo.",
  },
  {
    icon: <Gift className="w-8 h-8 text-white mb-6" />,
    title: "Talleres Gratuitos",
    description: "Participación sin cargo en clases y talleres de cocina saludable, así como encuentros periódicos de educación diabetológica.",
  },
];

export default function Nutridia() {
  return (
    <section className="relative py-24 text-white" id="club">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/nutridia-bg.jpg"
          alt="Nutridia background"
          fill
          className="object-cover"
        />
        {/* Slightly darken the background to ensure white text readability */}
        <div className="absolute inset-0 bg-[#6B9B37]/60" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-8 z-10">
        <div className="text-center mb-20 flex flex-col items-center">
          <p className="text-xl md:text-2xl text-white/90 font-medium mb-6 italic">
            Llevá tu bienestar al siguiente nivel
          </p>
          <div className="mb-6 relative w-[280px] h-[80px]">
            <Image
              src="/logo-nutridia-white.png"
              alt="Logo Nutridia"
              fill
              className="object-contain"
            />
          </div>
          <button className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-[#6B9B37] transition-all duration-300">
            Quiero Asociarme
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {nutridiaItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-lg p-10 rounded-2xl border border-white/20 hover:bg-white/20 hover:scale-[1.02] transition-all duration-300 group shadow-lg"
            >
              {item.icon}
              <h4 className="font-bold text-2xl mb-4 tracking-tight shadow-black/10 drop-shadow-sm">{item.title}</h4>
              <p className="text-white/90 text-[15px] leading-relaxed shadow-black/10 drop-shadow-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
