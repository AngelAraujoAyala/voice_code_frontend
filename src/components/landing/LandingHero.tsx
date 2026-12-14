import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface LandingHeroProps {
  onEmpezar: () => void;
}

const BARRAS_ONDA = [28, 56, 92, 48, 100, 68, 88, 36, 76, 52, 94, 40];

export function LandingHero({ onEmpezar }: LandingHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const prefiereReducido = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const escalaOnda = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const opacidadOnda = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-titulo"
      className="mx-auto max-w-300 px-6 pt-16 pb-20 text-center sm:px-8 lg:pt-24 lg:pb-28"
    >

      <h1
        id="hero-titulo"
        className="mx-auto mt-8 max-w-3xl text-[42px] leading-[1.06] font-bold tracking-tight text-[#F5F9FF] sm:text-[64px] lg:text-[72px]"
        style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
      >
        Pregunta en voz alta. Aprende C++.
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-[18px] leading-[1.6] text-[#DBEAFE]">
        Consulta sintaxis básica en español, escucha la explicación al instante
        y revisa ejemplos compilables en pantalla.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <button
          type="button"
          onClick={onEmpezar}
          className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#2563EB] px-8 py-3.5 text-[16px] font-semibold text-white shadow-sm transition-colors hover:bg-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] sm:w-auto"
        >
          Empezar a aprender
        </button>
        <a
          href="#como-funciona"
          className="inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-3.5 text-[16px] font-medium text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#EFF6FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] sm:w-auto"
        >
          Ver cómo funciona
        </a>
      </div>

      {/* Onda de voz que reacciona suavemente al scroll */}
      <motion.div
        style={
          prefiereReducido
            ? undefined
            : { scale: escalaOnda, opacity: opacidadOnda }
        }
        className="mx-auto mt-14 flex h-16 max-w-xs items-center justify-center gap-2"
        aria-hidden="true"
      >
        {BARRAS_ONDA.map((altura, index) => (
          <span
            key={index}
            className="voice-wave-bar w-1.5 rounded-full bg-[#60A5FA]"
            style={{
              height: `${Math.round((altura / 100) * 52)}px`,
              animationDelay: `${index * 95}ms`,
            }}
          />
        ))}
      </motion.div>
    </section>
  );
}
