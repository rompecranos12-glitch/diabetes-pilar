"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Noticias() {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-24 bg-white" id="noticias">
      <h2 className="text-4xl font-extrabold text-[#0085d5] text-center mb-16 tracking-tight">Noticias y Novedades</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Noticia 1 */}
        <div className="flex flex-col md:flex-row bg-slate-50 rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-300 border border-slate-100">
          <div className="w-full md:w-1/3 relative h-48 md:h-auto overflow-hidden">
            <Image 
              src="/service-diabetologia.png" // placeholder real
              alt="Beneficios Nutridia"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col justify-center bg-white">
            <span className="text-[#6B9B37] font-bold text-xs uppercase tracking-widest mb-2 block">Institucional</span>
            <h3 className="font-bold text-xl mb-3 text-slate-800 group-hover:text-[#0085d5] transition-colors">
              Beneficios Club Nutridia
            </h3>
            <p className="text-slate-600 text-sm mb-4 line-clamp-2">
              Conoce todas las nuevas alianzas estratégicas que tenemos para brindarte una mejor calidad de vida.
            </p>
            <a className="text-[#0085d5] font-bold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all" href="#">
              Leer más <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Noticia 2 */}
        <div className="flex flex-col md:flex-row bg-slate-50 rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-300 border border-slate-100">
          <div className="w-full md:w-1/3 relative h-48 md:h-auto overflow-hidden">
            <Image 
              src="/service-cardiologia.png" // placeholder real
              alt="Chequeos"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col justify-center bg-white">
            <span className="text-[#6B9B37] font-bold text-xs uppercase tracking-widest mb-2 block">Salud</span>
            <h3 className="font-bold text-xl mb-3 text-slate-800 group-hover:text-[#0085d5] transition-colors">
              Chequeos Médicos Preventivos
            </h3>
            <p className="text-slate-600 text-sm mb-4 line-clamp-2">
              La prevención es la clave. Agendá tu chequeo anual integral con nuestro equipo de especialistas.
            </p>
            <a className="text-[#0085d5] font-bold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all" href="#">
              Leer más <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
