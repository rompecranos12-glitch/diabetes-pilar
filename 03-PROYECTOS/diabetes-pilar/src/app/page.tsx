import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Nutridia from "@/components/Nutridia";
import Noticias from "@/components/Noticias";
import Sedes from "@/components/Sedes";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col w-full">
        <Hero />
        <Services />
        <Nutridia />
        <Noticias />
        <Sedes />
      </main>
      <Footer />
    </>
  );
}
