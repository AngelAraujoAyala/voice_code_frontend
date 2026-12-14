const PASOS = [
  {
    numero: '01',
    titulo: 'Pregunta con tu voz',
    descripcion:
      'Activa el micrófono cuando quieras y di el tema que necesitas repasar, por ejemplo: "ciclo for" o "operadores".',
  },
  {
    numero: '02',
    titulo: 'Escucha la explicación',
    descripcion:
      'El asistente te responde en voz alta en español claro, sin leer símbolos de código uno por uno. Puedes detener la lectura en cualquier momento.',
  },
  {
    numero: '03',
    titulo: 'Revisa el ejemplo en C++',
    descripcion:
      'En pantalla aparece un fragmento compilable con std:: listo para leer y entender la sintaxis paso a paso.',
  },
];

export function LandingComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="border-t border-[#344B63]/70 bg-[#142D4E]/35"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2
            id="como-funciona-titulo"
            className="text-2xl font-bold tracking-tight text-[#F5F9FF] sm:text-3xl"
          >
            Cómo funciona
          </h2>
          <p className="mt-3 text-base text-[#BFDBFE]">
            Tres pasos directos para consultar sintaxis de C++ sin perder el
            ritmo.
          </p>
        </div>

        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {PASOS.map((paso) => (
            <li
              key={paso.numero}
              className="relative border-l-2 border-[#2563EB] pl-5 md:border-t-2 md:border-l-0 md:pt-5 md:pl-0"
            >
              <span className="font-mono text-sm font-semibold text-[#60A5FA]">
                {paso.numero}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[#F5F9FF]">
                {paso.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#DBEAFE]">
                {paso.descripcion}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
