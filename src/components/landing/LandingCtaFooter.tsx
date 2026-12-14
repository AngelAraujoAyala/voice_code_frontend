interface LandingCtaFooterProps {
  onEmpezar: () => void;
}

export function LandingCtaFooter({ onEmpezar }: LandingCtaFooterProps) {
  return (
    <>
      <section
        aria-labelledby="cta-titulo"
        className="mx-auto max-w-300 px-6 py-20 text-center sm:px-8 lg:py-28"
      >
        <h2
          id="cta-titulo"
          className="mx-auto max-w-xl text-[32px] leading-tight font-bold tracking-tight text-[#0F172A] sm:text-[44px]"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          Practica C++ con tu voz.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[18px] text-[#334155]">
          Abre el asistente y consulta cualquier tema usando tu micrófono o
          los botones en pantalla.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={onEmpezar}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#2563EB] px-8 py-4 text-[18px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
          >
            Empezar a aprender
          </button>
        </div>
      </section>

      <footer className="border-t border-[#CBD5E1]/80">
        <div className="mx-auto flex max-w-300 flex-col gap-3 px-6 py-8 text-sm text-[#475569] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-medium text-[#0F172A]">
            VoiceCode · Fundamentos de C++
          </p>
          <p>Web Speech API (es-MX) y uso con teclado o botones</p>
        </div>
      </footer>
    </>
  );
}
