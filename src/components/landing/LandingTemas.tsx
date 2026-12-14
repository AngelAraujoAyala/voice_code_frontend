import { motion, useReducedMotion } from 'motion/react';

const TEMAS = [
  {
    numero: '01',
    nombre: 'Variables',
    sintaxis: 'int edad = 20;',
  },
  {
    numero: '02',
    nombre: 'Tipos de datos',
    sintaxis: 'double precio = 19.99; bool activo = true;',
  },
  {
    numero: '03',
    nombre: 'cout / cin',
    sintaxis: 'std::cin >> nombre; std::cout << nombre;',
  },
  {
    numero: '04',
    nombre: 'Operadores',
    sintaxis: 'int suma = a + b; bool mayor = a > b;',
  },
  {
    numero: '05',
    nombre: 'Condicional if',
    sintaxis: 'if (nota >= 70) { std::cout << "Aprobado"; }',
  },
  {
    numero: '06',
    nombre: 'Ciclos',
    sintaxis: 'for (int i = 0; i < 5; i++) { ... }',
  },
  {
    numero: '07',
    nombre: 'Funciones',
    sintaxis: 'int sumar(int a, int b) { return a + b; }',
  },
];

export function LandingTemas() {
  const prefiereReducido = useReducedMotion();

  return (
    <section
      id="temas"
      aria-labelledby="temas-titulo"
      className="mx-auto max-w-[1200px] px-6 py-20 sm:px-8 lg:py-28"
    >
      <div className="max-w-xl">
        <h2
          id="temas-titulo"
          className="text-[32px] leading-tight font-bold tracking-tight text-[#0F172A] sm:text-[40px]"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          Índice del curso
        </h2>
        <p className="mt-3 text-[18px] text-[#334155]">
          Los fundamentos esenciales de C++ listos para consultar por voz.
        </p>
      </div>

      <ol className="mt-10 divide-y divide-[#CBD5E1] rounded-3xl bg-white px-6 shadow-sm sm:px-8">
        {TEMAS.map((tema, index) => (
          <motion.li
            key={tema.numero}
            initial={prefiereReducido ? false : { opacity: 0, y: 18 }}
            whileInView={prefiereReducido ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{
              duration: 0.35,
              delay: prefiereReducido ? 0 : Math.min(index * 0.04, 0.2),
              ease: 'easeOut',
            }}
            className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
          >
            <div className="flex items-baseline gap-5">
              <span className="font-mono text-sm font-semibold text-[#2563EB]">
                {tema.numero}
              </span>
              <span className="text-[18px] font-medium text-[#0F172A]">
                {tema.nombre}
              </span>
            </div>
            <code className="overflow-x-auto pl-9 font-mono text-sm text-[#475569] sm:pl-0">
              {tema.sintaxis}
            </code>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
