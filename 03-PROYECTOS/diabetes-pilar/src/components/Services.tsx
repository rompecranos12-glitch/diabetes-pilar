"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ServiceData {
  title: string;
  image: string;
  summary: string;
}

const services: ServiceData[] = [
  {
    title: "Diabetología",
    image: "/service-diabetologia.png",
    summary:
      "Diagnóstico, tratamiento y seguimiento integral de pacientes con Diabetes tipo 1 y tipo 2. Tecnología de monitoreo y bombas de insulina.",
  },
  {
    title: "Cardiología",
    image: "/service-cardiologia.png",
    summary:
      "Evaluación cardiovascular completa, estudios preventivos y tratamiento de patologías cardíacas con equipamiento de alta complejidad.",
  },
  {
    title: "Endocrinología",
    image: "/service-endocrinologia.png",
    summary:
      "Diagnóstico y tratamiento de trastornos hormonales: tiroides, suprarrenales, metabolismo óseo y abordaje integral del síndrome metabólico.",
  },
  {
    title: "Imágenes",
    image: "/service-imagenes.png",
    summary:
      "Centro de diagnóstico por imágenes de última generación. Ecografías, radiología digital y doppler con resultados inmediatos de alta calidad.",
  },
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="w-full relative mt-16" id="servicios">
      <div className="absolute top-10 left-0 w-full text-center pointer-events-none z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg">
          Nuestros Servicios
        </h2>
        <div className="w-20 h-1.5 bg-[#0085d5] mx-auto rounded-full mt-4 drop-shadow-md"></div>
      </div>

      <div className="flex flex-col md:flex-row w-full h-auto min-h-[800px] md:min-h-[600px] lg:h-[700px]">
        {services.map((service, idx) => {
          const isActive = hoveredIndex === idx;
          const isAnyHovered = hoveredIndex !== null;

          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col justify-end
                ${isActive ? "md:flex-[3_3_0%] shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" : 
                  isAnyHovered ? "md:flex-[1_1_0%]" : "md:flex-[1_1_0%]"}
                flex-[1_1_100%] border-b md:border-b-0 md:border-r border-white/20
              `}
            >
              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className={`object-cover transition-transform duration-1000 ${isActive ? 'scale-105' : 'scale-100'}`}
                />
              </div>

              {/* Overlay */}
              <div className={`absolute inset-0 transition-colors duration-500 ${isActive ? 'bg-black/30' : 'bg-black/60 hover:bg-black/50'}`} />

              {/* Bottom Gradient for text readability */}
              <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Content */}
              <div className="relative z-10 p-6 md:p-8 flex flex-col justify-end h-full">
                <div className="transform transition-transform duration-500">
                  <h3 className={`text-white font-extrabold pb-2 border-b-2 border-[#0085d5] inline-block uppercase tracking-wider transition-all duration-500
                    ${isActive ? 'text-3xl lg:text-4xl mb-4' : 'text-xl lg:text-2xl mb-0 md:-rotate-90 md:origin-left md:translate-y-full md:pb-0 md:border-b-0 md:border-l-2 md:pl-4 mb-4 md:mb-12 whitespace-nowrap'}
                  `}>
                    {service.title}
                  </h3>

                  <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-60 opacity-100 translate-y-0' : 'max-h-0 opacity-0 translate-y-4 md:max-h-0'}`}>
                    <p className="text-white/90 text-sm md:text-base mb-6 leading-relaxed max-w-lg">
                      {service.summary}
                    </p>
                    <button className="flex items-center gap-2 bg-[#0085d5] text-white px-6 py-2.5 rounded-full font-bold text-sm tracking-wide hover:bg-white hover:text-[#0085d5] transition-colors group">
                      Ver Más <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
