import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-white pt-16 pb-8 bg-[#0085d5]" id="contacto">
      {/* Main Footer Content */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 lg:px-12 max-w-7xl mx-auto mb-16">
          
          {/* Logo & Intro */}
          <div className="col-span-1 md:col-span-1 space-y-6">
            <Link href="/" className="inline-block bg-white p-3 rounded-xl shadow-sm">
              <Image
                src="/logo-centro-medico.png"
                alt="Logo Centro Médico Diabetes Pilar"
                width={180}
                height={45}
                className="object-contain"
              />
            </Link>
            <p className="text-white/90 text-sm leading-relaxed pr-4">
              Atención médica integral, cálida y sin burocracia para que sólo te ocupes de estar bien. Contamos con tecnología de avanzada y el mejor equipo médico.
            </p>
          </div>

          {/* Navegación */}
          <div className="lg:pl-8">
            <h4 className="text-base font-bold text-white mb-6 uppercase tracking-wider relative inline-block">
              Navegación
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-white/40 rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Inicio", href: "#inicio" },
                { label: "Servicios", href: "#servicios" },
                { label: "Sobre Nosotros", href: "#nosotros" },
                { label: "Endocrinología", href: "#endocrinologia" },
                { label: "División Diabetes", href: "#diabetes" },
                { label: "Club Nutridia", href: "#club" },
                { label: "Contacto", href: "#contacto" },
                { label: "Noticias", href: "#noticias" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-white/80 hover:text-white text-[15px] font-medium transition-colors hover:translate-x-1 inline-block transform duration-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legales */}
          <div>
            <h4 className="text-base font-bold text-white mb-6 uppercase tracking-wider relative inline-block">
              Legales
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-white/40 rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Términos y Condiciones", href: "#" },
                { label: "Políticas de Privacidad", href: "#" },
                { label: "Trabajá con Nosotros", href: "#" },
                { label: "Intranet Médicos", href: "#" },
                { label: "Obras Sociales", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-white/80 hover:text-white text-[15px] font-medium transition-colors hover:translate-x-1 inline-block transform duration-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-base font-bold text-white mb-6 uppercase tracking-wider relative inline-block">
              Contacto
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-white/40 rounded-full"></span>
            </h4>
            <ul className="space-y-5">
              <li>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-[15px] mb-1">WhatsApp Turnos</p>
                    <p className="text-white/80 text-sm mb-0.5">+54 9 11 2188-1818</p>
                    <p className="text-white/80 text-sm">+54 11 2470-8777</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-[15px] mb-1">Teléfono Central</p>
                    <p className="text-white/80 text-sm">0230 466-9999</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-[15px] mb-1">Sedes</p>
                    <p className="text-white/80 text-sm mb-0.5"><span className="font-bold text-white">Pilar:</span> Víctor Vergani 575</p>
                    <p className="text-white/80 text-sm"><span className="font-bold text-white">San Miguel:</span> Ítalo 1894 Piso 2</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 pt-8 pb-4 text-center text-white/70 text-xs font-medium leading-relaxed max-w-7xl mx-auto w-full">
        © {new Date().getFullYear()} Centro Médico Diabetes Pilar. Todos los derechos reservados. | Diseño y Desarrollo Web
      </div>
    </footer>
  );
}
