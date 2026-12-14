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
  return (
    <div aria-live="polite">
      {noEncontrado ? (
        <section>
          <h3 className="text-balance font-serif text-xl leading-snug">
            No encontré ese tema
          </h3>
          <p className="mt-2 text-[13px] leading-6 text-muted">
            No tengo una lección para &ldquo;{ultimaConsulta}&rdquo;. Prueba con
            variables, tipos de datos, ciclos, condicionales o funciones.
          </p>
        </section>
      ) : !leccion ? (
        <section>
          <h3 className="text-balance font-serif text-xl leading-snug">
            Empieza con una duda
          </h3>
          <p className="mt-2 text-[13px] leading-6 text-muted">
            Habla por el micrófono, escribe lo que quieres entender o elige un
            tema. El ejemplo se carga en el editor para que puedas probarlo.
          </p>
        </section>
      ) : (
        <article>
          <div key={leccion.id} className="entrada">
            <h3 className="text-balance font-serif text-xl leading-snug sm:text-2xl">
              {leccion.titulo}
            </h3>

            <p className="mt-2 text-[13px] leading-6 text-muted">
              {leccion.voz}
            </p>

            <p className="mt-3 font-mono text-[10px] text-faint">
              ejemplo cargado en el editor <span aria-hidden="true">→</span>
            </p>
          </div>
        </article>
      )}
    </div>
  );
}
