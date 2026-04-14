import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <footer className="bg-slate-900 text-white py-16" id="contacto">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <span className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">+</span>
              Diabetes Pilar
            </h3>
            <p className="text-slate-400">Atención médica integral, cálida y sin burocracia para que sólo te ocupes de estar bien.</p>
            <button className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-bold transition-colors">
              <MessageCircle className="w-5 h-5" />
              Escribinos al WhatsApp
            </button>
          </div>

          {/* Sede Pilar */}
          <div>
            <h4 className="text-lg font-bold text-slate-300 mb-6 uppercase tracking-wider">Sede Pilar</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Panamericana Km 50, Complejo Bureau. Buenos Aires.</span>
              </li>
              <li className="flex gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>0230 466-9999</span>
              </li>
            </ul>
          </div>

          {/* Sede San Miguel */}
          <div>
            <h4 className="text-lg font-bold text-slate-300 mb-6 uppercase tracking-wider">Sede San Miguel</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Av. Ricardo Balbín 1234, San Miguel Centro.</span>
              </li>
              <li className="flex gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>11 4455-8888</span>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
             <h4 className="text-lg font-bold text-slate-300 mb-6 uppercase tracking-wider">Contacto</h4>
             <ul className="space-y-4">
              <li className="flex gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>turnos@diabetespilar.com.ar</span>
              </li>
              <li className="mt-8">
                <button className="text-sm px-6 py-2 border border-slate-700 bg-slate-800 rounded-full hover:bg-slate-700 transition">Trabajá con nosotros</button>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between text-slate-500 text-sm">
          <p>© 2026 Diabetes Pilar. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary">Legales</a>
            <a href="#" className="hover:text-primary">Privacidad</a>
            <a href="#" className="hover:text-primary">Intranet Médicos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
