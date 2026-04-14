"use client";
import { MapPin } from "lucide-react";

export default function Sedes() {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-24 bg-white" id="sedes">
      <h2 className="text-4xl font-extrabold text-[#0085d5] text-center mb-16 tracking-tight">Nuestras Sedes</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        
        {/* Sede Pilar */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(27,28,28,0.08)] border border-slate-100 hover:shadow-xl transition-shadow duration-300">
          <div className="h-64 relative bg-slate-100 w-full overflow-hidden">
            {/* Fake map or real iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3289.4442220198086!2d-58.9190108!3d-34.4535359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bc9cca9b870fc3%3A0xe5a3bb6e9cc8e10b!2sV%C3%ADctor%20Vergani%20575%2C%20B1629%20Pilar%20Centro%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            />
          </div>
          <div className="p-8">
            <h3 className="font-bold text-2xl mb-3 text-slate-800 flex items-center gap-2">
              <MapPin className="text-[#0085d5]" /> Sede Pilar
            </h3>
            <p className="text-slate-600 mb-6 font-medium">
              Víctor Vergani 575, Pilar Centro, Buenos Aires.
            </p>
            <a 
              href="https://goo.gl/maps/xyz" 
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 border-2 border-[#0085d5] text-[#0085d5] text-center font-bold rounded-full hover:bg-[#0085d5] hover:text-white transition-colors"
            >
              Cómo llegar
            </a>
          </div>
        </div>

        {/* Sede San Miguel */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(27,28,28,0.08)] border border-slate-100 hover:shadow-xl transition-shadow duration-300">
          <div className="h-64 relative bg-slate-100 w-full overflow-hidden">
            {/* Fake map or real iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3286.0682220198086!2d-58.7190108!3d-34.5535359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcbdca9b870fc3%3A0xe5a3bb6e9cc8e10b!2sItalo%201894%2C%20San%20Miguel%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            />
          </div>
          <div className="p-8">
            <h3 className="font-bold text-2xl mb-3 text-slate-800 flex items-center gap-2">
              <MapPin className="text-[#0085d5]" /> Sede San Miguel
            </h3>
            <p className="text-slate-600 mb-6 font-medium">
              Ítalo 1894 Piso 2, San Miguel, Buenos Aires.
            </p>
            <a 
              href="https://goo.gl/maps/xyz" 
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 border-2 border-[#0085d5] text-[#0085d5] text-center font-bold rounded-full hover:bg-[#0085d5] hover:text-white transition-colors"
            >
              Cómo llegar
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
