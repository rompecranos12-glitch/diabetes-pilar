export default function About() {
  return (
    <section className="py-24 bg-white" id="nosotros">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Nuestra Historia</h2>
          <p className="text-lg text-slate-600">Fundada en 2010 con un propósito claro: acompañarte siempre.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-secondary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-2xl font-semibold text-slate-800 mb-3">Misión</h3>
              <p className="text-slate-600 leading-relaxed">
                Brindar una atención médica de vanguardia y personalizada. No tratamos enfermedades, tratamos personas. Buscamos siempre el equilibrio físico y emocional.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              </div>
              <h3 className="text-2xl font-semibold text-slate-800 mb-3">Visión</h3>
              <p className="text-slate-600 leading-relaxed">
                Ser el centro interdisciplinario de referencia en la región, democratizando el acceso a la salud preventiva y al tratamiento avanzado con calidez humana.
              </p>
            </div>
          </div>
          
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-xl">
             {/* A stylized placeholder since we don't have a generated image for the clinic, but it looks premium with tailwind gradients */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-light to-secondary-light opacity-90"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-24 h-24 mb-6 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
               <h3 className="text-3xl font-bold mb-4">Instalaciones de Primer Nivel</h3>
               <p className="text-lg opacity-90">Un espacio pensado para tu confort y bienestar desde que cruzás la puerta.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
