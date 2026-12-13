import type { Leccion } from '../types/leccion';

type VisorLeccionProps = {
  leccion: Leccion | null;
  noEncontrado: boolean;
  ultimaConsulta: string;
};

export function VisorLeccion({
  leccion,
  noEncontrado,
  ultimaConsulta,
}: VisorLeccionProps) {
  if (noEncontrado) {
    return (
      <div aria-live="polite">
        <section>
          <h2 className="text-balance font-serif text-2xl leading-tight sm:text-3xl">
            No encontré ese tema
          </h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-7 text-muted">
            No tengo una lección para &ldquo;{ultimaConsulta}&rdquo;. Prueba con
            variables, tipos de datos, ciclos, condicionales o funciones.
          </p>
        </section>
      </div>
    );
  }

  if (!leccion) {
    return (
      <div aria-live="polite">
        <section>
          <h2 className="text-balance font-serif text-2xl leading-tight sm:text-3xl">
            Empieza con una duda
          </h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-7 text-muted">
            Habla por el micrófono, escribe lo que quieres entender o elige un
            tema de la lista. Cada lección trae una explicación breve y un
            ejemplo de C++ listo para estudiar.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div aria-live="polite">
      <article>
        <div key={leccion.id} className="entrada">
          <h2 className="text-balance font-serif text-[1.7rem] leading-tight sm:text-4xl">
            {leccion.titulo}
          </h2>

          <p className="mt-4 max-w-[62ch] text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
            {leccion.voz}
          </p>

          <figure className="mt-7 w-full overflow-hidden rounded-sm border border-line bg-surface">
            <figcaption className="flex items-center justify-between gap-4 border-b border-line px-4 py-2 font-mono text-[11px] text-faint">
              <span translate="no">ejemplo.cpp</span>
              <span className="text-signal" translate="no">
                C++
              </span>
            </figcaption>
            <pre
              tabIndex={0}
              className="overflow-x-auto p-4 text-[13px] leading-6 text-ink sm:p-5"
            >
              <code translate="no">{leccion.codigo}</code>
            </pre>
          </figure>
        </div>
      </article>
    </div>
  );
}
