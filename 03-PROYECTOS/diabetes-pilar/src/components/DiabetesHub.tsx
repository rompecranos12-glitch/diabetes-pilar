"use client";
import { useState } from "react";
import { ChevronDown, Droplet, Tablets, ActivitySquare } from "lucide-react";

export default function DiabetesHub() {
  const [openSection, setOpenSection] = useState<number | null>(0);

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  const sections = [
    {
      title: "¿Cómo se diagnostica la Diabetes?",
      icon: <Droplet className="w-6 h-6 text-primary" />,
      content: "El diagnóstico de la diabetes se realiza mediante pruebas de sangre. Contamos con laboratorio de análisis clínicos y pruebas de hemoglobina glucosilada (HbA1c). Te acompañamos a cada paso para que entiendas tus resultados.",
    },
    {
      title: "Opciones de Tratamiento Moderno",
      icon: <ActivitySquare className="w-6 h-6 text-primary" />,
      content: "Abordamos la diabetes desde múltiples disciplinas: desde el control con nuevas insulinas hasta terapias con bombas infusas y monitores continuos. Evitamos soluciones genéricas; tu tratamiento es 100% tuyo.",
    },
    {
      title: "Guía de Medicación Educativa",
      icon: <Tablets className="w-6 h-6 text-primary" />,
      content: "La educación diabetológica es nuestro pilar. Nuestro equipo te enseña a manejar tus aplicaciones, contabilizar carbohidratos, y ajustar tus dosis para mantener tus niveles de energía en su punto óptimo.",
    },
  ];

  return (
    <section className="py-24 bg-white" id="hub">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <div className="lg:w-1/3 sticky top-10">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                Centro Educativo
             </div>
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
               Hub de Diabetes: Todo lo que necesitás saber
             </h2>
             <p className="text-lg text-slate-600 mb-8">
               Aprender sobre tu condición es el primer paso para dominarla. Acá resolvemos las dudas más frecuentes con aval médico y cero palabras difíciles.
             </p>
             <button className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-dark text-white rounded-full font-semibold transition-colors flex justify-center items-center gap-2">
               Reserva una Consulta Explicativa
             </button>
          </div>

          <div className="lg:w-2/3 w-full space-y-4">
             {sections.map((sec, i) => (
                <div key={i} className="border border-slate-200 rounded-3xl overflow-hidden transition-all duration-300">
                   <button 
                     onClick={() => toggleSection(i)}
                     className={`w-full text-left px-8 py-6 flex items-center justify-between focus:outline-none transition-colors ${openSection === i ? 'bg-slate-50' : 'bg-white hover:bg-slate-50'}`}
                   >
                     <div className="flex items-center gap-4">
                       <div className="p-2 bg-primary/10 rounded-xl">
                          {sec.icon}
                       </div>
                       <span className="text-xl font-semibold text-slate-800">{sec.title}</span>
                     </div>
                     <ChevronDown className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${openSection === i ? 'rotate-180' : ''}`} />
                   </button>
                   
                   <div 
                     className={`transition-all duration-500 ease-in-out ${openSection === i ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}
                   >
                     <div className="px-8 pb-8 pt-2 text-slate-600 text-lg leading-relaxed bg-slate-50">
                        {sec.content}
                     </div>
                   </div>
                </div>
             ))}
          </div>

        </div>
      </div>
    </section>
  );
}
