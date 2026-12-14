import { LandingCtaFooter } from './LandingCtaFooter';
import { LandingHero } from './LandingHero';
import { LandingNarrativaScroll } from './LandingNarrativaScroll';
import { LandingTemas } from './LandingTemas';

interface LandingPageProps {
  onEmpezar: () => void;
}

export function LandingPage({ onEmpezar }: LandingPageProps) {
  return (
    <div
      className="min-h-screen bg-linear-to-b from-[#0B1F3A] via-[#60A5FA] via-40% to-[#F8FAFC] text-[#0F172A]"
      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
    >
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1F3A]/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-300 items-center justify-between px-6 py-4 sm:px-8">
          <span
            className="text-[18px] font-bold tracking-tight text-[#F5F9FF]"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            VoiceCode
          </span>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-8 text-sm font-medium text-[#BFDBFE] md:flex"
          >
            <a
              href="#como-funciona"
              className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
            >
              Cómo funciona
            </a>
            <a
              href="#temas"
              className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
            >
              Temas
            </a>
          </nav>

          <button
            type="button"
            onClick={onEmpezar}
            className="cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-medium text-[#0B1F3A] transition-colors hover:bg-[#EFF6FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
          >
            Abrir asistente
          </button>
        </div>
      </header>

      <main id="contenido-principal">
        <LandingHero onEmpezar={onEmpezar} />
        <LandingNarrativaScroll />
        <LandingTemas />
      </main>

      <LandingCtaFooter onEmpezar={onEmpezar} />
    </div>
  );
}
