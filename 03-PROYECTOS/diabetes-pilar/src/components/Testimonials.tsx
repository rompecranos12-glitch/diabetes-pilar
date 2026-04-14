import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "María Fernández",
      role: "Paciente de Endocrinología",
      p: "Desde que pisé la clínica sentí que no era un número más. Las doctoras se tomaron 40 minutos para explicarme cómo manejar mis tiroides. Un nivel humano altísimo.",
      bg: "bg-blue-50/50",
    },
    {
      name: "Javier Cappa",
      role: "Deportista con Diabetes T1",
      p: "Llevo 15 años de DT1 y acá aprendí a sincronizar el deporte con el monitoreo. Gracias al equipo de nutrición hoy rindo mejor que nunca y mis métricas son impecables.",
      bg: "bg-white",
    },
    {
      name: "Elena Rodríguez",
      role: "Atención Cardiológica",
      p: "Los turnos son rápidos y llegas y te atienden a horario. Los estudios me los hicieron todos en el mismo día. Sumamente recomendables, ya traje a toda mi familia.",
      bg: "bg-green-50/50",
    }
  ];

  return (
    <section className="py-24 bg-slate-50" id="testimonios">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Historias que inspiran</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Nuestro mayor orgullo no son las instalaciones, sino lo que dicen quienes confían en nosotros todos los días.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
             <div key={idx} className={`p-10 rounded-3xl border border-slate-100 shadow-sm relative ${t.bg}`}>
                <Quote className="w-12 h-12 text-primary/20 absolute top-8 right-8" />
                <div className="mt-8 mb-8 text-slate-700 text-lg leading-relaxed font-medium italic">
                  &quot;{t.p}&quot;
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}
