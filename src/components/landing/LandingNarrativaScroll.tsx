import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const BARRAS_DEMO = [32, 68, 96, 52, 100, 74, 88, 44, 80, 56, 92, 38];

export function LandingNarrativaScroll() {
  const contenedorRef = useRef<HTMLDivElement>(null);
  const prefiereReducido = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: contenedorRef,
    offset: ['start start', 'end end'],
  });

  // Fase 1: Pregunta (0 -> 0.38)
  const opacidadPregunta = useTransform(
    scrollYProgress,
    [0, 0.25, 0.42],
    [1, 1, 0.2],
  );
  const yPregunta = useTransform(scrollYProgress, [0, 0.42], [0, -16]);

  // Fase 2: Onda (0.28 -> 0.72)
  const opacidadOnda = useTransform(
    scrollYProgress,
    [0.2, 0.4, 0.65, 0.8],
    [0.2, 1, 1, 0.25],
  );
  const escalaOnda = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0.92, 1.08, 0.96]);

  // Fase 3: Código C++ (0.6 -> 1)
  const opacidadCodigo = useTransform(scrollYProgress, [0.55, 0.78, 1], [0.15, 1, 1]);
  const yCodigo = useTransform(scrollYProgress, [0.55, 0.8], [20, 0]);

  return (
    <section
      id="como-funciona"
      aria-labelledby="narrativa-titulo"
      className="mx-auto max-w-[1200px] px-6 py-12 sm:px-8"
    >
      <h2 id="narrativa-titulo" className="sr-only">
        Cómo tu voz se convierte en código C++
      </h2>

      {/* Versión móvil o prefers-reduced-motion: simplificada y sin sticky */}
      <div
        className={
          prefiereReducido
            ? 'block'
            : 'block md:hidden'
        }
      >
        <div className="space-y-6 rounded-3xl bg-white p-6 shadow-sm">
          <div className="border-b border-[#E2E8F0] pb-5">
            <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
              01 · PREGUNTA
            </span>
            <p className="mt-2 text-[20px] font-semibold text-[#0F172A]">
              &ldquo;¿Cómo imprimo un texto?&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-5">
            <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
              02 · ONDA
            </span>
            <div className="flex h-10 items-center gap-1.5" aria-hidden="true">
              {BARRAS_DEMO.map((altura, idx) => (
                <span
                  key={idx}
                  className="w-1.5 rounded-full bg-[#2563EB]"
                  style={{ height: `${Math.round((altura / 100) * 32)}px` }}
                />
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
              03 · CÓDIGO C++
            </span>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-[#0F172A] p-4 font-mono text-[16px] text-[#F8FAFC]">
              <code>std::cout &lt;&lt; &quot;Hola&quot;;</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Versión escritorio con sección fija ligada al scroll */}
      {!prefiereReducido && (
        <div ref={contenedorRef} className="relative hidden h-[210vh] md:block">
          <div className="sticky top-24 flex min-h-[70vh] items-center justify-center">
            <div className="w-full max-w-3xl rounded-3xl bg-white p-10 shadow-sm">
              <div className="grid gap-8">
                {/* 1. Pregunta */}
                <motion.div
                  style={{ opacity: opacidadPregunta, y: yPregunta }}
                  className="border-b border-[#E2E8F0] pb-6"
                >
                  <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
                    01 · PREGUNTA EN VOZ ALTA
                  </span>
                  <p className="mt-2 text-[28px] font-semibold text-[#0F172A]">
                    &ldquo;¿Cómo imprimo un texto?&rdquo;
                  </p>
                </motion.div>

                {/* 2. Onda */}
                <motion.div
                  style={{ opacity: opacidadOnda, scale: escalaOnda }}
                  className="flex items-center justify-between border-b border-[#E2E8F0] pb-6"
                  aria-hidden="true"
                >
                  <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
                    02 · PROCESANDO VOZ
                  </span>
                  <div className="flex h-14 items-center gap-2">
                    {BARRAS_DEMO.map((altura, idx) => (
                      <span
                        key={idx}
                        className="voice-wave-bar w-2 rounded-full bg-[#2563EB]"
                        style={{
                          height: `${Math.round((altura / 100) * 48)}px`,
                          animationDelay: `${idx * 80}ms`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs text-[#64748B]">es-MX</span>
                </motion.div>

                {/* 3. Código */}
                <motion.div style={{ opacity: opacidadCodigo, y: yCodigo }}>
                  <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
                    03 · EJEMPLO EN C++
                  </span>
                  <pre className="mt-3 overflow-x-auto rounded-2xl bg-[#0F172A] p-6 font-mono text-[22px] text-[#F8FAFC]">
                    <code>std::cout &lt;&lt; &quot;Hola&quot;;</code>
                  </pre>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
