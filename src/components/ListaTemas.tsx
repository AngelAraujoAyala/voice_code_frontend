import type { Leccion } from '../types/leccion';

type ListaTemasProps = {
  lecciones: Leccion[];
  leccionActivaId: string | null;
  onSeleccionar: (leccion: Leccion) => void;
};

export function ListaTemas({
  lecciones,
  leccionActivaId,
  onSeleccionar,
}: ListaTemasProps) {
  return (
    <nav
      aria-label="Temas disponibles"
      className="min-w-0 lg:sticky lg:top-12 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start"
    >
      <div className="flex items-baseline justify-between border-b border-line pb-3">
        <h2 className="font-mono text-xs text-faint">Temas</h2>
        <span className="tabular-nums font-mono text-[11px] text-faint">
          {lecciones.length}
        </span>
      </div>

      <ul className="mt-3 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:mt-0 lg:block lg:gap-0 lg:overflow-visible lg:border-l lg:border-line lg:px-0 lg:pb-0">
        {lecciones.map((leccion) => {
          const activa = leccionActivaId === leccion.id;
          return (
            <li key={leccion.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onSeleccionar(leccion)}
                aria-current={activa ? 'true' : undefined}
                className={`w-auto border px-3 py-3 text-left text-sm whitespace-nowrap transition-colors lg:-ml-px lg:w-full lg:border-y-0 lg:border-r-0 lg:border-l-2 lg:px-4 lg:py-2 lg:whitespace-normal ${
                  activa
                    ? 'border-signal text-signal lg:border-signal'
                    : 'border-line-strong text-muted hover:border-muted hover:text-ink lg:hover:border-signal/60'
                }`}
              >
                {leccion.titulo}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
